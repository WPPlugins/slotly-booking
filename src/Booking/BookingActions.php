<?php

declare(strict_types=1);

namespace Brandiv\Booking\Booking;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Data\BookingWriter;
use Brandiv\Booking\Data\SlotGuard;
use Brandiv\Booking\Data\WpdbSource;
use Brandiv\Booking\Domain\Slot;
use Brandiv\Booking\Engine\SlotEngine;
use Brandiv\Booking\Engine\SystemClock;
use Brandiv\Booking\Installer;
use Brandiv\Booking\Booking\PriceCalculator;
use Brandiv\Booking\Plugin;
use Brandiv\Booking\Settings\Settings;
use Brandiv\Booking\Support\Cache;
use Brandiv\Booking\Support\Phone;
use DateTimeImmutable;
use DateTimeZone;

/**
 * Staff actions on bookings. Every change is a guarded UPDATE (WHERE status = ...)
 * and is written to the booking timeline. Nothing is deleted.
 *
 * Each method returns ['ok' => bool, 'error' => string, 'status' => http status, ...].
 */
final class BookingActions {
	/**
	 * @return array<string,mixed>
	 */
	public static function setStatus( object $b, string $to ): array {
		global $wpdb;
		if ( ! BookingRules::canSetStatus( (string) $b->status, $to ) ) {
			return self::fail( __( 'That change is not possible for this booking now. Refresh the page.', 'slotly-booking' ), 409 );
		}
		$t   = Installer::tables();
		$now = gmdate( 'Y-m-d H:i:s' );
		// attended_at is set on "attended" and cleared (real NULL) on undo.
		$done = $wpdb->query( $wpdb->prepare( "UPDATE %i SET status = %s, attended_at = IF( %s = 'attended', %s, NULL ), updated_at = %s WHERE id = %d AND status = %s", $t['bookings'], $to, $to, $now, $now, (int) $b->id, $b->status ) );
		if ( 1 !== $done ) {
			return self::fail( __( 'Someone else changed this booking. Refresh the page.', 'slotly-booking' ), 409 );
		}
		BookingEvents::add( (int) $b->id, 'status', array( 'from' => $b->status, 'to' => $to ) );
		if ( 'attended' === $to ) {
			\Brandiv\Booking\Mail\EmailLog::convert( array( 'reminder', 'confirmation' ), (int) $b->id );
		}
		return array( 'ok' => true, 'status' => $to );
	}

	/**
	 * @return array<string,mixed>
	 */
	public static function cancel( object $b, string $refundMode, ?int $refundPence, bool $notify, string $reason, string $by = 'staff' ): array {
		global $wpdb;
		if ( ! BookingRules::canCancel( (string) $b->status ) ) {
			return self::fail( __( 'This booking cannot be cancelled now. Refresh the page.', 'slotly-booking' ), 409 );
		}
		$refund = BookingRules::refundAmount( $refundMode, $refundPence, (int) $b->paid_pence, (int) $b->refunded_pence );
		if ( ! $refund['ok'] ) {
			return self::fail( $refund['error'], 422, array( 'refund' => $refund['error'] ) );
		}
		// Patients cancelling online within the policy get their refund (checked by the caller).
		if ( $refund['amount'] > 0 && 'patient' !== $by && ! current_user_can( 'bdvb_refund' ) ) {
			return self::fail( __( 'You can cancel this booking, but a refund needs a manager.', 'slotly-booking' ), 403 );
		}

		// Refund first: if Stripe refuses, nothing changes.
		if ( $refund['amount'] > 0 ) {
			$result = self::refund( $b, $refund['amount'] );
			if ( true !== $result ) {
				return self::fail( $result, 502 );
			}
		}

		$t   = Installer::tables();
		$now = gmdate( 'Y-m-d H:i:s' );
		$done = $wpdb->query( $wpdb->prepare( "UPDATE %i SET status = 'cancelled', cancel_reason = %s, slot_lock = NULL, cancelled_at = %s, updated_at = %s WHERE id = %d AND status = %s", $t['bookings'], 'patient' === $by ? 'patient' : 'staff', $now, $now, (int) $b->id, $b->status ) );
		if ( 1 !== $done ) {
			return self::fail( __( 'Someone else changed this booking. Refresh the page.', 'slotly-booking' ), 409 );
		}
		BookingEvents::add( (int) $b->id, 'cancelled', array( 'by' => 'patient' === $by ? 'patient' : 'staff', 'reason' => mb_substr( $reason, 0, 190 ), 'refund_pence' => $refund['amount'] ) );
		// Still waiting for payment: stop the payment, so the patient cannot pay for a cancelled booking.
		// If it already went through, BookingConfirmer refunds it when the webhook arrives.
		if ( 'pending_payment' === $b->status && $b->stripe_pi ) {
			self::cancelIntent( (string) $b->stripe_pi );
		}
		Cache::bump();
		if ( $notify ) {
			Emails::sendCancellation( (int) $b->id, $refund['amount'] );
		}
		return array( 'ok' => true, 'refunded' => $refund['amount'] );
	}

	/**
	 * Take a test booking out of everything staff see (lists, Today, Overview,
	 * reports, exports, customers). Still nothing is deleted: a live booking is
	 * cancelled first with no email and any card payment refunded in full, then
	 * test_at is set. $test = false puts it back (it stays cancelled).
	 *
	 * @return array<string,mixed>
	 */
	public static function markTest( object $b, bool $test ): array {
		global $wpdb;
		$t   = Installer::tables();
		$now = gmdate( 'Y-m-d H:i:s' );
		if ( ! $test ) {
			$done = $wpdb->query( $wpdb->prepare( 'UPDATE %i SET test_at = NULL, updated_at = %s WHERE id = %d AND test_at IS NOT NULL', $t['bookings'], $now, (int) $b->id ) );
			if ( 1 !== $done ) {
				return self::fail( __( 'Someone else changed this booking. Refresh the page.', 'slotly-booking' ), 409 );
			}
			BookingEvents::add( (int) $b->id, 'test_undone', array() );
			\Brandiv\Booking\Support\TestData::leadsOfBooking( $b, false );
			Cache::bump();
			return array( 'ok' => true, 'test' => false );
		}
		if ( ! BookingRules::canMarkTest( (string) $b->status ) ) {
			return self::fail( __( 'Undo the attended status first, then remove the test booking.', 'slotly-booking' ), 409 );
		}
		if ( ! empty( $b->test_at ) ) {
			return self::fail( __( 'This test booking is already removed. Refresh the page.', 'slotly-booking' ), 409 );
		}
		$refunded = 0;
		if ( 'cancelled' !== $b->status ) {
			$left = $b->stripe_pi ? max( 0, (int) $b->paid_pence - (int) $b->refunded_pence ) : 0;
			$r    = self::cancel( $b, $left > 0 ? 'full' : 'none', null, false, __( 'Test booking', 'slotly-booking' ) );
			if ( ! $r['ok'] ) {
				return $r;
			}
			$refunded = (int) $r['refunded'];
		}
		$done = $wpdb->query( $wpdb->prepare( 'UPDATE %i SET test_at = %s, updated_at = %s WHERE id = %d AND test_at IS NULL', $t['bookings'], $now, $now, (int) $b->id ) );
		if ( 1 !== $done ) {
			return self::fail( __( 'Someone else changed this booking. Refresh the page.', 'slotly-booking' ), 409 );
		}
		BookingEvents::add( (int) $b->id, 'test', array( 'refund_pence' => $refunded ) );
		\Brandiv\Booking\Support\TestData::leadsOfBooking( $b, true );
		Cache::bump();
		return array( 'ok' => true, 'test' => true, 'refunded' => $refunded );
	}

	/**
	 * Refund without cancelling (for example a goodwill part refund).
	 *
	 * @return array<string,mixed>
	 */
	public static function refundOnly( object $b, string $mode, ?int $pence ): array {
		$refund = BookingRules::refundAmount( $mode, $pence, (int) $b->paid_pence, (int) $b->refunded_pence );
		if ( ! $refund['ok'] || 0 === $refund['amount'] ) {
			return self::fail( $refund['error'] ?: __( 'Choose an amount to refund.', 'slotly-booking' ), 422, array( 'refund' => $refund['error'] ) );
		}
		$result = self::refund( $b, $refund['amount'] );
		return true === $result ? array( 'ok' => true, 'refunded' => $refund['amount'] ) : self::fail( $result, 502 );
	}

	/**
	 * @return array<string,mixed>
	 */
	/**
	 * $anyTime (staff only): any date and time, today or earlier included, outside
	 * the rota, for a patient who walks in on another day. Keeps the booking's
	 * length; never on top of another booking or hold for that clinician
	 * (SlotGuard). $clinicianId: who sees them (default: the same person).
	 *
	 * @return array<string,mixed>
	 */
	public static function reschedule( object $b, int $clinicId, DateTimeImmutable $start, bool $notify, bool $byPatient = false, bool $anyTime = false, ?int $clinicianId = null ): array {
		global $wpdb;
		if ( ! BookingRules::canReschedule( (string) $b->status ) ) {
			return self::fail( __( 'Only confirmed bookings can be moved.', 'slotly-booking' ), 409 );
		}
		$t   = Installer::tables();
		$utc = new DateTimeZone( 'UTC' );
		if ( $anyTime && ! $byPatient ) {
			$who = $clinicianId ?: (int) $b->clinician_id;
			if ( ! $who || ! $wpdb->get_var( $wpdb->prepare( 'SELECT id FROM %i WHERE id = %d', $t['clinicians'], $who ) ) ) {
				return self::fail( __( 'Choose who will see them.', 'slotly-booking' ), 422 );
			}
			if ( ! $wpdb->get_var( $wpdb->prepare( 'SELECT id FROM %i WHERE id = %d', $t['clinics'], $clinicId ) ) ) {
				return self::fail( __( 'Choose a clinic.', 'slotly-booking' ), 422 );
			}
			$minutes = max( 5, (int) round( ( strtotime( (string) $b->end_utc ) - strtotime( (string) $b->start_utc ) ) / 60 ) );
			$newStart = $start;
			$newEnd   = $start->modify( "+{$minutes} minutes" );
			$who      = (int) $who;
		} else {
			// A booking made with an option keeps its length; one made with a chosen person stays with them.
			$length = ! empty( $b->option_id ) ? (int) round( ( strtotime( (string) $b->end_utc ) - strtotime( (string) $b->start_utc ) ) / 60 ) : null;
			$slot   = self::freeSlot( (int) $b->service_id, $clinicId, $start, (int) $b->id, $byPatient, $length, ! empty( $b->clinician_chosen ) ? (int) $b->clinician_id : null );
			if ( null === $slot ) {
				return self::fail( __( 'That time is no longer free. Choose another time.', 'slotly-booking' ), 409 );
			}
			$newStart = $slot->start;
			$newEnd   = $slot->end;
			$who      = (int) $slot->clinicianId;
		}
		$oldWhen  = Emails::when( BookingRepository::summary( $b ) );
		$startUtc = $newStart->setTimezone( $utc )->format( 'Y-m-d H:i:s' );
		$endUtc   = $newEnd->setTimezone( $utc )->format( 'Y-m-d H:i:s' );
		$done     = SlotGuard::run(
			$who,
			$startUtc,
			$endUtc,
			static function () use ( $wpdb, $t, $clinicId, $who, $newStart, $startUtc, $endUtc, $b ) {
				$quiet = $wpdb->suppress_errors( true );
				// A new time starts the reminders again; points already passed for the new
				// time count as used (they have just had the change email).
				$done = $wpdb->query(
					$wpdb->prepare(
						"UPDATE %i SET clinic_id = %d, clinician_id = %d, start_utc = %s, end_utc = %s, slot_lock = %s, reminder_sent_at = NULL, reminders_sent = %d, updated_at = %s WHERE id = %d AND status = 'confirmed'",
						$t['bookings'],
						$clinicId,
						$who,
						$startUtc,
						$endUtc,
						$who . '|' . $startUtc,
						\Brandiv\Booking\Domain\ReminderPlan::passed( $newStart->getTimestamp(), time(), \Brandiv\Booking\Domain\ReminderPlan::points( (array) \Brandiv\Booking\Settings\Settings::get( 'reminders.before_minutes', \Brandiv\Booking\Domain\ReminderPlan::DEFAULT_MINUTES ) ) ),
						gmdate( 'Y-m-d H:i:s' ),
						(int) $b->id
					)
				);
				$wpdb->suppress_errors( $quiet );
				return $done;
			},
			(int) $b->id
		);
		if ( 1 !== $done ) {
			return self::fail( $anyTime ? __( 'Someone is already booked with them at that time. Choose another time or person.', 'slotly-booking' ) : __( 'That time was just taken. Choose another time.', 'slotly-booking' ), 409 );
		}
		BookingEvents::add( (int) $b->id, 'rescheduled', array( 'from' => $b->start_utc, 'to' => $startUtc, 'from_clinic' => (int) $b->clinic_id, 'to_clinic' => $clinicId ) + ( $anyTime ? array( 'any_time' => true ) : array() ) );
		Cache::bump();
		if ( $notify ) {
			Emails::sendReschedule( (int) $b->id, $oldWhen );
		}
		return array( 'ok' => true );
	}

	/**
	 * Booking made by staff (phone or walk-in). Paid at the clinic.
	 *
	 * @param array<string,mixed> $in
	 * @return array<string,mixed>
	 */
	public static function createByStaff( array $in ): array {
		global $wpdb;
		$source  = Plugin::engine()->source();
		$service = $source->services()[ (int) ( $in['service_id'] ?? 0 ) ] ?? null;
		$clinic  = $source->clinics()[ (int) ( $in['clinic_id'] ?? 0 ) ] ?? null;
		$errors  = array();
		$option  = null;
		if ( ! $service ) {
			$errors['service_id'] = __( 'Choose a service.', 'slotly-booking' );
		} else {
			// A service with options is booked as one of them (the first unless staff chose another).
			$resolved = \Brandiv\Booking\Data\OptionRepository::resolve( $service, is_scalar( $in['option'] ?? null ) ? (string) $in['option'] : '' );
			if ( ! $resolved['ok'] ) {
				$errors['option'] = __( 'Choose an option for this service.', 'slotly-booking' );
			}
			$service = $resolved['service'];
			$option  = $resolved['option'];
		}
		if ( ! $clinic ) {
			$errors['clinic_id'] = __( 'Choose a clinic.', 'slotly-booking' );
		}
		$first = trim( wp_strip_all_tags( (string) ( $in['first_name'] ?? '' ) ) );
		$last  = trim( wp_strip_all_tags( (string) ( $in['last_name'] ?? '' ) ) );
		$email = strtolower( trim( (string) ( $in['email'] ?? '' ) ) );
		$phone = Phone::toE164( (string) ( $in['phone'] ?? '' ), (string) Settings::get( 'business.country', 'GB' ) );
		if ( '' === $first ) {
			$errors['first_name'] = __( 'Enter a first name.', 'slotly-booking' );
		}
		if ( '' === $last ) {
			$errors['last_name'] = __( 'Enter a last name.', 'slotly-booking' );
		}
		if ( null === $phone ) {
			$errors['phone'] = __( 'Enter a mobile number, like 07700 900123.', 'slotly-booking' );
		}
		if ( '' !== $email && ! is_email( $email ) ) {
			$errors['email'] = __( 'Enter a valid email address, or leave it empty.', 'slotly-booking' );
		}
		try {
			$start = new DateTimeImmutable( (string) ( $in['start'] ?? '' ) );
		} catch ( \Exception $e ) {
			$start            = null;
			$errors['start'] = __( 'Choose a time.', 'slotly-booking' );
		}
		// Payment: at the clinic, or a "pay online" link by email.
		$byLink = 'link' === ( $in['payment'] ?? 'clinic' );
		$price  = $service ? PriceCalculator::totals( $service, array(), array() ) : array( 'now' => 0, 'clinic' => 0, 'total' => 0 );
		if ($byLink) {
            $errors['payment'] = __( 'Payment links are part of Slotly. In Slotly Booking, clients pay at the clinic.', 'slotly-booking' );
        }
		if ( $errors ) {
			return self::fail( __( 'Check the highlighted fields.', 'slotly-booking' ), 422, $errors );
		}

		$slot = self::freeSlot( $service->id, $clinic->id, $start, null, false, $service->durationMin );
		if ( null === $slot ) {
			return self::fail( __( 'That time is no longer free. Choose another time.', 'slotly-booking' ), 409, array( 'start' => __( 'That time is no longer free.', 'slotly-booking' ) ) );
		}

		$t = Installer::tables();
		// Reuse the customer record when the email matches.
		$customerId = 0;
		if ( '' !== $email ) {
			$customerId = (int) $wpdb->get_var( $wpdb->prepare( 'SELECT id FROM %i WHERE email = %s ORDER BY id DESC LIMIT 1', $t['customers'], $email ) );
		}
		$customer = array( 'first_name' => $first, 'last_name' => $last, 'email' => $email, 'phone' => $phone, 'updated_at' => gmdate( 'Y-m-d H:i:s' ) );
		if ( $customerId ) {
			$wpdb->update( $t['customers'], $customer, array( 'id' => $customerId ) );
		} else {
			$wpdb->insert( $t['customers'], $customer + array( 'first_source' => 'phone' ) );
			$customerId = (int) $wpdb->insert_id;
		}

		$utc      = new DateTimeZone( 'UTC' );
		$startUtc = $slot->start->setTimezone( $utc )->format( 'Y-m-d H:i:s' );
		$ref      = BookingWriter::newRef();
		$endUtc   = $slot->end->setTimezone( $utc )->format( 'Y-m-d H:i:s' );
		$row      = array(
			'ref'              => $ref,
			'customer_id'      => $customerId,
			'service_id'       => $service->id,
			'option_id'        => $option?->id,
			'option_name'      => $option?->name,
			'clinic_id'        => $clinic->id,
			'clinician_id'     => $slot->clinicianId,
			'start_utc'        => $startUtc,
			'end_utc'          => $endUtc,
			'status'           => 'pending_payment',
			'source'           => 'staff',
			'channel'          => 'phone',
			'price_pence'      => $service->pricePence,
			'pay_now_pence'    => $byLink ? $price['now'] : 0,
			'pay_clinic_pence' => $byLink ? $price['clinic'] : $service->pricePence,
			'currency'         => strtoupper( (string) Settings::get( 'business.currency', 'GBP' ) ),
			'addons'           => '[]',
			'answers'          => '{}',
			'notes'            => mb_substr( wp_strip_all_tags( (string) ( $in['notes'] ?? '' ) ), 0, 2000 ) ?: null,
			'slot_lock'        => $slot->clinicianId . '|' . $startUtc,
		);
		$ok       = SlotGuard::run(
			$slot->clinicianId,
			$startUtc,
			$endUtc,
			static function () use ( $wpdb, $t, $row ) {
				$quiet = $wpdb->suppress_errors( true );
				$ok    = $wpdb->insert( $t['bookings'], $row );
				$wpdb->suppress_errors( $quiet );
				return false === $ok ? 0 : (int) $wpdb->insert_id;
			}
		);
		if ( ! $ok ) {
			return self::fail( __( 'That time was just taken. Choose another time.', 'slotly-booking' ), 409, array( 'start' => __( 'That time was just taken.', 'slotly-booking' ) ) );
		}
		$id = (int) $ok;
		BookingEvents::add( $id, 'created', array( 'source' => 'staff', 'pay' => 'at_clinic' ) );
		$notify = ! empty( $in['notify'] ) && '' !== $email;
		BookingConfirmer::confirm( $id, 0, null, $notify );
		return array( 'ok' => true, 'ref' => $ref );
	}

	/**
	 * @return true|string true or a plain error message
	 */
	private static function refund( object $b, int $amount ): bool|string {
		global $wpdb;
        return __( 'Refunds through Stripe are part of Slotly. Refund this payment in your Stripe account.', 'slotly-booking' );
	}

	private static function freeSlot( int $serviceId, int $clinicId, DateTimeImmutable $start, ?int $ignoreBooking, bool $byPatient = false, ?int $durationMin = null, ?int $clinicianId = null ): ?Slot {
		$rules = Settings::rules();
		// Staff may book inside the minimum notice period and further ahead.
		// Patients (Manage my booking) get exactly the public booking rules.
		$use    = $byPatient ? $rules : new \Brandiv\Booking\Domain\BookingRules( $rules->slotStepMin, 0, max( $rules->windowDays, 365 ), $rules->timezone, $rules->holdMinutes );
		$engine = new SlotEngine( new WpdbSource( $use, null, $ignoreBooking ), new SystemClock() );
		$date   = $start->setTimezone( $rules->tz() )->format( 'Y-m-d' );
		foreach ( $engine->slots( $serviceId, $clinicId, $date, $date, $durationMin, $clinicianId )[ $date ] ?? array() as $slot ) {
			if ( $slot->start->getTimestamp() === $start->getTimestamp() ) {
				return $slot;
			}
		}
		return null;
	}

	private static function cancelIntent(string $paymentIntent): void
    {
        return;
    }

	/**
	 * Staff change the patient's details on a booking: name, mobile, email,
	 * date of birth and the answers to the service's questions. Uses the
	 * booking form's own checks (DetailsValidator), except that email may be
	 * left empty (phone bookings). The name, mobile, email and date of birth
	 * live on the customer, so they change on that person's other bookings
	 * too. The history records which fields changed, never the values.
	 *
	 * @param array<string,mixed> $in {first_name,last_name,phone,email,dob,answers:{slug:value}}
	 * @return array<string,mixed>
	 */
	public static function editDetails( object $b, array $in ): array {
		global $wpdb;
		$t = Installer::tables();
		if ( ! $b->customer_id ) {
			return self::fail( __( 'This booking has no patient record to change.', 'slotly-booking' ), 409 );
		}
		$customer = BookingRepository::customer( (int) $b->customer_id );
		if ( ! $customer ) {
			return self::fail( __( 'This booking has no patient record to change.', 'slotly-booking' ), 409 );
		}
		$fields  = \Brandiv\Booking\Data\FormRepository::fieldsFor( (int) $b->service_id );
		$country = (string) Settings::get( 'business.country', 'GB' );
		$today   = new DateTimeImmutable( 'today', Settings::rules()->tz() );
		$check   = DetailsValidator::validate( $in, $fields, array(), $country, $today, true );
		$errors  = $check['errors'];
		$data    = $check['data'];
		// Staff may leave a question blank (a phone booking often has no answers); what they fill in is still checked.
		$given = is_array( $in['answers'] ?? null ) ? $in['answers'] : array();
		foreach ( $fields as $f ) {
			$v = $given[ $f->slug ] ?? null;
			if ( isset( $errors[ $f->slug ] ) && ( null === $v || false === $v || '' === ( is_scalar( $v ) ? trim( (string) $v ) : '' ) ) ) {
				unset( $errors[ $f->slug ] );
			}
		}
		if ( '' === $data['phone'] ) {
			$errors['phone'] = 'invalid';
		}
		// Date of birth: from the form's date of birth question, or its own box when the service has none.
		$dob = $data['dob'];
		if ( null === $dob && array_key_exists( 'dob', $in ) ) {
			$given = trim( (string) $in['dob'] );
			$dob   = '' === $given ? null : DetailsValidator::dob( $given, $today );
			if ( '' !== $given && null === $dob ) {
				$errors['dob'] = 'invalid';
			}
		} elseif ( null === $dob ) {
			$dob = $customer->dob;
		}
		if ( $errors ) {
			$messages = array(
				'first_name' => __( 'Enter a first name.', 'slotly-booking' ),
				'last_name'  => __( 'Enter a last name.', 'slotly-booking' ),
				'phone'      => __( 'Enter a mobile number, like 07700 900123.', 'slotly-booking' ),
				'email'      => __( 'Enter a valid email address, or leave it empty.', 'slotly-booking' ),
				'dob'        => __( 'Enter a real date of birth.', 'slotly-booking' ),
			);
			$out = array();
			foreach ( $errors as $k => $code ) {
				$out[ $k ] = $messages[ $k ] ?? ( 'required' === $code ? __( 'This answer is needed.', 'slotly-booking' ) : __( 'Check this answer.', 'slotly-booking' ) );
			}
			return self::fail( __( 'Check the highlighted fields.', 'slotly-booking' ), 422, $out );
		}

		$before  = array(
			'first_name' => (string) $customer->first_name,
			'last_name'  => (string) $customer->last_name,
			'phone'      => (string) $customer->phone,
			'email'      => (string) $customer->email,
			'dob'        => $customer->dob ? (string) $customer->dob : null,
		);
		$after   = array(
			'first_name' => $data['first_name'],
			'last_name'  => $data['last_name'],
			'phone'      => $data['phone'],
			'email'      => $data['email'],
			'dob'        => $dob,
		);
		$changed = array_keys( array_diff_assoc( array_map( 'strval', $after ), array_map( 'strval', $before ) ) );

		// Answers: questions the service still asks are replaced; older answers are kept.
		$oldAnswers = json_decode( (string) $b->answers, true ) ?: array();
		$answers    = $oldAnswers;
		foreach ( $fields as $f ) {
			if ( 'notice' === $f->type ) {
				continue;
			}
			if ( array_key_exists( $f->slug, $data['answers'] ) ) {
				$answers[ $f->slug ] = $data['answers'][ $f->slug ];
			} else {
				unset( $answers[ $f->slug ] );
			}
		}
		foreach ( array_keys( $answers + $oldAnswers ) as $k ) {
			if ( ( $answers[ $k ] ?? null ) !== ( $oldAnswers[ $k ] ?? null ) ) {
				$changed[] = 'answer:' . $k;
			}
		}
		if ( ! $changed ) {
			return array(
				'ok'      => true,
				'changed' => array(),
			);
		}

		$now = gmdate( 'Y-m-d H:i:s' );
		$wpdb->update( $t['customers'], $after + array( 'updated_at' => $now ), array( 'id' => (int) $customer->id ) );
		$wpdb->update( $t['bookings'], array( 'answers' => wp_json_encode( (object) $answers ), 'updated_at' => $now ), array( 'id' => (int) $b->id ) );
		BookingEvents::add( (int) $b->id, 'details_changed', array( 'fields' => array_values( array_unique( $changed ) ) ), get_current_user_id() ?: null );
		return array(
			'ok'      => true,
			'changed' => array_values( array_unique( $changed ) ),
		);
	}

	/**
	 * @param array<string,string> $errors
	 * @return array<string,mixed>
	 */
	private static function fail( string $message, int $status, array $errors = array() ): array {
		return array(
			'ok'     => false,
			'error'  => $message,
			'status' => $status,
			'errors' => $errors,
		);
	}
}
