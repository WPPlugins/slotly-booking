<?php

declare(strict_types=1);

namespace Brandiv\Booking\Booking;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Edition;
use Brandiv\Booking\Data\BookingWriter;
use Brandiv\Booking\Data\FormRepository;
use Brandiv\Booking\Data\HoldService;
use Brandiv\Booking\Data\WpdbSource;
use Brandiv\Booking\Domain\Clinic;
use Brandiv\Booking\Domain\Clinician;
use Brandiv\Booking\Domain\PayChoice;
use Brandiv\Booking\Domain\ServiceOption;
use Brandiv\Booking\Domain\Service;
use Brandiv\Booking\Engine\SlotEngine;
use Brandiv\Booking\Engine\SystemClock;
use Brandiv\Booking\Installer;
use Brandiv\Booking\Plugin;
use Brandiv\Booking\Settings\Settings;
use Brandiv\Booking\Support\Cache;
use Brandiv\Booking\Support\Log;
use DateTimeImmutable;
use DateTimeZone;

/**
 * Turns a held slot plus details into a booking.
 *
 * - Prices are calculated here, never taken from the browser.
 * - The booking row (status pending_payment) takes over the slot from the hold;
 *   its unique slot_lock is the final double-booking guard.
 * - Nothing to pay online: confirmed straight away.
 * - Otherwise a Stripe PaymentIntent is created; only the webhook confirms.
 * - Pressing Pay again for the same slot reuses the same booking and intent.
 */
final class CheckoutService {
	/** A different mobile typed by a returning customer, for the booking's history. */
	private static ?string $phoneGiven = null;

	/**
	 * $service is the service as booked: with an option, its length and price are the option's.
	 * $person is the person the visitor chose (null: anyone free, assigned as before).
	 *
	 * @param array<string,mixed> $in
	 * @return array{code:string,status:int,data:array<string,mixed>}
	 */
	public static function checkout( string $visitor, Service $service, Clinic $clinic, DateTimeImmutable $start, array $in, ?ServiceOption $option = null, ?Clinician $person = null ): array {
		global $wpdb;
		$t   = Installer::tables();
		$utc = new DateTimeZone( 'UTC' );

		BookingConfirmer::expirePending();

		$fields = FormRepository::fieldsFor( $service->id );
		// Add-ons that add time are booked on the group form only (it holds the longer visit).
		$addons = self::untimed( FormRepository::addonsFor( $service->id ) );
		$check  = DetailsValidator::validate(
			(array) ( $in['details'] ?? array() ),
			$fields,
			array_map( static fn( $a ) => $a->slug, $addons ),
			(string) Settings::get( 'business.country', 'GB' ),
			new DateTimeImmutable( 'today', Settings::rules()->tz() )
		);
		if ( ! $check['ok'] ) {
			return self::result( 'bdvb_invalid_details', 422, array( 'fields' => array_keys( $check['errors'] ) ) );
		}
		$d = $check['data'];

		// "Needs [service] first": the answer is required and checked against the client's bookings.
		$gate = null;
		$gateAnswer = is_scalar( $in['gate'] ?? null ) ? (string) $in['gate'] : '';

		// A booking this visitor is paying again still holds its credit; it does not count against itself.
		$pendingId = (int) $wpdb->get_var( $wpdb->prepare( "SELECT id FROM %i WHERE visitor_id = %s AND status = 'pending_payment' ORDER BY id DESC LIMIT 1", $t['bookings'], $visitor ) );
		$priced    = self::priced( $visitor, $service, $addons, $d, $in, $start, $pendingId );
		if ( isset( $priced['error'] ) ) {
			return self::result( $priced['error'], 409, array() );
		}
		$price  = $priced['price'];
		if ( $price['now'] > 0 ) {
			$stripe = null;
			if ( null === $stripe || ! $stripe->ready() ) {
				Log::write( 'payments', 'Checkout refused: ' . ( $stripe ? (string) $stripe->problem() : 'no online payments' ) );
				return self::result( 'bdvb_payments_unavailable', 503, array() );
			}
		}

		$startUtc = $start->setTimezone( $utc )->format( 'Y-m-d H:i:s' );

		// Same visitor pressing Pay again for the same time: reuse the booking.
		$existing = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM %i WHERE visitor_id = %s AND status = 'pending_payment' ORDER BY id DESC LIMIT 1", $t['bookings'], $visitor ) );
		if ( $existing && ( (int) $existing->service_id !== $service->id || (int) $existing->clinic_id !== $clinic->id || $existing->start_utc !== $startUtc
			|| (int) $existing->option_id !== (int) $option?->id || ( null !== $person && (int) $existing->clinician_id !== $person->id ) || (int) $existing->clinician_chosen !== ( null !== $person ? 1 : 0 ) ) ) {
			BookingConfirmer::cancel( (int) $existing->id, 'replaced', true );
			$existing = null;
		}

		$customerId = self::upsertCustomer( $d, $in );
		$attr       = array();
		$row        = array(
			'customer_id'      => $customerId,
			'price_pence'      => $price['total'],
			'pay_now_pence'    => $price['now'],
			'pay_clinic_pence' => $price['clinic'],
			'credit_pence'     => $priced['credit_pence'],
			'gate_answer'      => $gate ? $gateAnswer : null,
			'plan_id'          => $priced['plan'] ? (int) $priced['plan']->id : null,
			'currency'         => strtoupper( (string) Settings::get( 'business.currency', 'GBP' ) ),
			'addons'           => (string) wp_json_encode( $price['addons'] ),
			'answers'          => (string) wp_json_encode( $d['answers'] ),
			'attribution'      => $attr ? (string) wp_json_encode( $attr ) : null,
			'channel'          => null,
			'updated_at'       => gmdate( 'Y-m-d H:i:s' ),
		);

		if ( $existing ) {
			$wpdb->update( $t['bookings'], $row, array( 'id' => (int) $existing->id ) );
			$bookingId = (int) $existing->id;
			$ref       = (string) $existing->ref;
		} else {
			$slot = self::freeSlot( $visitor, $service, $clinic, $start, $person?->id );
			if ( null === $slot ) {
				return self::taken( $visitor, $service, $clinic, $start, $person?->id );
			}
			$ref    = BookingWriter::newRef();
			$endUtc = $slot->end->setTimezone( $utc )->format( 'Y-m-d H:i:s' );
			$ok     = \Brandiv\Booking\Data\SlotGuard::run(
				$slot->clinicianId,
				$startUtc,
				$endUtc,
				static function () use ( $wpdb, $t, $row, $ref, $visitor, $service, $clinic, $slot, $startUtc, $endUtc, $option, $person ) {
					$quiet = $wpdb->suppress_errors( true );
					$ok    = $wpdb->insert(
						$t['bookings'],
						$row + array(
							'ref'          => $ref,
							'visitor_id'   => $visitor,
							'service_id'   => $service->id,
							'option_id'    => $option?->id,
							'option_name'  => $option?->name,
							'clinic_id'    => $clinic->id,
							'clinician_id' => $slot->clinicianId,
							'clinician_chosen' => null !== $person ? 1 : 0,
							'start_utc'    => $startUtc,
							'end_utc'      => $endUtc,
							'status'       => 'pending_payment',
							'slot_lock'    => $slot->clinicianId . '|' . $startUtc,
						)
					);
					$wpdb->suppress_errors( $quiet );
					return false === $ok ? 0 : (int) $wpdb->insert_id;
				},
				null,
				$visitor
			);
			if ( ! $ok ) {
				return self::taken( $visitor, $service, $clinic, $start, $person?->id );
			}
			$bookingId = (int) $ok;
			BookingEvents::add( $bookingId, 'created', array( 'source' => 'online', 'pay_now_pence' => $price['now'] ), 0 );
			if ( null !== self::$phoneGiven ) {
				// A different mobile than the one on file: kept here for staff to check, not written over the record.
				BookingEvents::add( $bookingId, 'phone_given', array( 'phone' => self::$phoneGiven ), 0 );
			}
			HoldService::release( $visitor );
		}
		Cache::bump();

		if ( 0 === $price['now'] ) {
			BookingConfirmer::confirm( $bookingId, 0, null );
			return self::result( 'ok', 200, array( 'ref' => $ref, 'status' => 'confirmed' ) );
		}
        return self::result( 'bdvb_payments_unavailable', 503, array() );
	}

	/**
	 * The amounts for a booking, with any credit the visitor chose ($in['use'],
	 * an id from the credit list they were shown after their one-time code).
	 * Credit is only taken when the email and mobile being booked with are the
	 * ones that were proven.
	 *
	 * @param \Brandiv\Booking\Domain\Addon[] $addons
	 * @param array<string,mixed> $d  validated details (email, phone, addons)
	 * @param array<string,mixed> $in raw input
	 * @return array{price:array<string,mixed>,credit:?array<string,mixed>,credit_pence:int,credit_sessions:int,label:string}|array{error:string}
	 */
	public static function priced( string $visitor, Service $service, array $addons, array $d, array $in, DateTimeImmutable $start, int $ignoreBooking = 0 ): array {
		$full  = false;
		$price = PriceCalculator::totals( $service, $addons, (array) $d['addons'], $full );
		$use   = is_scalar( $in['use'] ?? null ) ? (string) $in['use'] : '';
		$out   = array( 'price' => $price, 'credit' => null, 'credit_pence' => 0, 'credit_sessions' => 0, 'label' => '', 'plan' => null, 'cash' => false );
		$typed = is_scalar( $in['voucher'] ?? null ) ? (string) $in['voucher'] : '';
        return $out;
	}

	/**
	 * @param array<string,mixed> $d  validated details
	 * @param array<string,mixed> $in raw input (for marketing consent)
	 */
	private static function upsertCustomer( array $d, array $in ): int {
		global $wpdb;
		self::$phoneGiven = null;
		$t   = Installer::tables();
		$row = array(
			'first_name'   => $d['first_name'],
			'last_name'    => $d['last_name'],
			'email'        => $d['email'],
			'phone'        => $d['phone'],
			'dob'          => $d['dob'],
			'marketing_ok' => ! empty( $in['marketing_ok'] ) ? 1 : 0,
			'updated_at'   => gmdate( 'Y-m-d H:i:s' ),
		);
		// Reuse a record only when it is the same person (email, name and date of birth),
		// and never overwrite their stored details from a public form. See CustomerMatch.
		$found = $wpdb->get_results( $wpdb->prepare( 'SELECT id, first_name, last_name, dob, phone, marketing_ok FROM %i WHERE email = %s ORDER BY id DESC LIMIT 20', $t['customers'], $d['email'] ) );
		foreach ( (array) $found as $c ) {
			if ( CustomerMatch::same( (string) $c->first_name, (string) $c->last_name, $c->dob ? (string) $c->dob : null, $d ) ) {
				$changes = CustomerMatch::updates( $c->dob ? (string) $c->dob : null, (int) $c->marketing_ok, array( 'dob' => $d['dob'], 'marketing_ok' => (int) $row['marketing_ok'] ) );
				self::$phoneGiven = CustomerMatch::phoneGiven( (string) $c->phone, (string) $d['phone'] );
				$wpdb->update( $t['customers'], $changes + array( 'updated_at' => $row['updated_at'] ), array( 'id' => (int) $c->id ) );
				return (int) $c->id;
			}
		}
		$attr                = array();
		$row['first_source'] = (string) ( $attr['utm_source'] ?? ( isset( $attr['gclid'] ) ? 'google_ads' : ( $attr['referrer'] ?? 'direct' ) ) );
		$wpdb->insert( $t['customers'], array_filter( $row, static fn( $v ) => null !== $v ) );
		return (int) $wpdb->insert_id;
	}

	private static function freeSlot( string $visitor, Service $service, Clinic $clinic, DateTimeImmutable $start, ?int $clinicianId ): ?\Brandiv\Booking\Domain\Slot {
		$rules  = Settings::rules();
		$engine = new SlotEngine( new WpdbSource( $rules, $visitor ), new SystemClock() );
		$date   = $start->setTimezone( $rules->tz() )->format( 'Y-m-d' );
		foreach ( $engine->slots( $service->id, $clinic->id, $date, $date, $service->durationMin, $clinicianId )[ $date ] ?? array() as $slot ) {
			if ( $slot->start->getTimestamp() === $start->getTimestamp() ) {
				return $slot;
			}
		}
		return null;
	}

	/**
	 * @return array{code:string,status:int,data:array<string,mixed>}
	 */
	private static function taken( string $visitor, Service $service, Clinic $clinic, DateTimeImmutable $start, ?int $clinicianId = null ): array {
		$engine = new SlotEngine( new WpdbSource( Settings::rules(), $visitor ), new SystemClock() );
		$alts   = HoldService::alternatives( $engine, $service, $clinic, $start, 3, $clinicianId );
		return self::result( 'bdvb_slot_taken', 409, array( 'alternatives' => array_map( array( \Brandiv\Booking\Rest\Presenter::class, 'slot' ), $alts ) ) );
	}

	/**
	 * @param array<string,mixed> $data
	 * @return array{code:string,status:int,data:array<string,mixed>}
	 */
	private static function result( string $code, int $status, array $data ): array {
		return array(
			'code'   => $code,
			'status' => $status,
			'data'   => $data,
		);
	}

	/**
	 * @param \Brandiv\Booking\Domain\Addon[] $addons
	 * @return \Brandiv\Booking\Domain\Addon[]
	 */
	private static function untimed( array $addons ): array {
		return array_values( array_filter( $addons, static fn( $a ) => 0 === $a->minutes ) );
	}
}
