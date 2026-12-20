<?php

declare(strict_types=1);

namespace Brandiv\Booking\Booking;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Domain\ServiceOption;
use Brandiv\Booking\Installer;
use Brandiv\Booking\Plugin;
use Brandiv\Booking\Settings\Settings;
use DateTimeImmutable;
use DateTimeZone;

/**
 * Reads bookings with their service, clinic and customer for the
 * confirmation screen and emails.
 */
final class BookingRepository {
	public static function byRef( string $ref ): ?object {
		global $wpdb;
		$t = Installer::tables();
		$row = $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM %i WHERE ref = %s', $t['bookings'], $ref ) );
		return $row ?: null;
	}

	public static function byId( int $id ): ?object {
		global $wpdb;
		$t = Installer::tables();
		$row = $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM %i WHERE id = %d', $t['bookings'], $id ) );
		return $row ?: null;
	}

	public static function customer( int $id ): ?object {
		global $wpdb;
		$t = Installer::tables();
		$row = $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM %i WHERE id = %d', $t['customers'], $id ) );
		return $row ?: null;
	}

	/**
	 * Public summary for the visitor who made the booking. No personal data
	 * except a masked email (so they know where the confirmation went).
	 *
	 * @return array<string,mixed>
	 */
	public static function summary( object $b ): array {
		$source   = Plugin::engine()->source();
		$service  = $source->services()[ (int) $b->service_id ] ?? null;
		$clinic   = $source->clinics()[ (int) $b->clinic_id ] ?? null;
		$customer = $b->customer_id ? self::customer( (int) $b->customer_id ) : null;
		$tz       = Settings::rules()->tz();
		$start    = ( new DateTimeImmutable( $b->start_utc, new DateTimeZone( 'UTC' ) ) )->setTimezone( $tz );
		$end      = ( new DateTimeImmutable( $b->end_utc, new DateTimeZone( 'UTC' ) ) )->setTimezone( $tz );

		$option = (string) ( $b->option_name ?? '' );
		$person = null;
		if ( ! empty( $b->clinician_chosen ) ) {
			$p      = $source->clinicians()[ (int) $b->clinician_id ] ?? null;
			$person = $p ? array( 'slug' => $p->slug, 'name' => $p->name, 'title' => $p->title ) : null;
		}

		return array(
			'ref'          => $b->ref,
			'status'       => $b->status,
			// name includes the option ("Massage (90 min)") so every email and screen shows it.
			'service'      => $service ? array( 'slug' => $service->slug, 'name' => ServiceOption::label( $service->name, $option ), 'base_name' => $service->name, 'what_to_bring' => $service->whatToBring ) : null,
			'option'       => '' !== $option ? array( 'slug' => self::optionSlug( $b ), 'name' => $option ) : null,
			'person'       => $person,
			'clinic'       => $clinic ? array( 'slug' => $clinic->slug, 'name' => $clinic->name, 'address' => $clinic->address, 'postcode' => $clinic->postcode, 'lat' => $clinic->lat, 'lng' => $clinic->lng, 'directions' => $clinic->directions() ) : null,
			'start'        => $start->format( DATE_ATOM ),
			'end'          => $end->format( DATE_ATOM ),
			'date'         => $start->format( 'Y-m-d' ),
			'time'         => $start->format( 'H:i' ),
			'currency'     => $b->currency,
			'total_pence'  => (int) $b->price_pence,
			'paid_pence'   => (int) $b->paid_pence,
			'clinic_pence' => (int) $b->pay_clinic_pence,
			'credit_pence' => (int) ( $b->credit_pence ?? 0 ),
			'addons'       => json_decode( (string) $b->addons, true ) ?: array(),
			'email_masked' => $customer ? self::mask( (string) $customer->email ) : '',
		);
	}

	/** The option's slug for a booking (for re-listing times with the same length), or ''. */
	private static function optionSlug( object $b ): string {
		// Active options only: a switched-off option is listed with the service's default (the move keeps the booking's own length).
		foreach ( \Brandiv\Booking\Data\OptionRepository::activeFor( (int) $b->service_id ) as $o ) {
			if ( $o->id === (int) ( $b->option_id ?? 0 ) ) {
				return $o->slug;
			}
		}
		return '';
	}

	public static function mask( string $email ): string {
		[ $user, $domain ] = array_pad( explode( '@', $email, 2 ), 2, '' );
		if ( '' === $domain ) {
			return '';
		}
		return mb_substr( $user, 0, 1 ) . str_repeat( '*', max( 2, min( 6, mb_strlen( $user ) - 1 ) ) ) . '@' . $domain;
	}
}
