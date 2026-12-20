<?php

declare(strict_types=1);

namespace Brandiv\Booking\Data;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Domain\Service;
use Brandiv\Booking\Domain\Slot;
use Brandiv\Booking\Installer;
use Brandiv\Booking\Support\Cache;
use DateTimeZone;
use RuntimeException;

/**
 * Minimal booking insert. In step 1 only `wp bdvb seed --bookings=N` uses it
 * (fake bookings for testing). The unique slot_lock index rejects a second
 * booking for the same clinician and start time.
 */
final class BookingWriter {
	/**
	 * @param array{first_name:string,last_name:string,email:string,phone:string,dob:string} $customer
	 * @return array{id:int,ref:string}
	 */
	public static function create( Service $service, int $clinicId, Slot $slot, array $customer, string $status = 'confirmed' ): array {
		global $wpdb;
		$t   = Installer::tables();
		$utc = new DateTimeZone( 'UTC' );

		$wpdb->insert(
			$t['customers'],
			array(
				'first_name' => $customer['first_name'],
				'last_name'  => $customer['last_name'],
				'email'      => $customer['email'],
				'phone'      => $customer['phone'],
				'dob'        => $customer['dob'],
			)
		);
		$customerId = (int) $wpdb->insert_id;

		$start = $slot->start->setTimezone( $utc )->format( 'Y-m-d H:i:s' );
		$ref   = self::newRef();
		$ok    = $wpdb->insert(
			$t['bookings'],
			array(
				'ref'          => $ref,
				'customer_id'  => $customerId,
				'service_id'   => $service->id,
				'clinic_id'    => $clinicId,
				'clinician_id' => $slot->clinicianId,
				'start_utc'    => $start,
				'end_utc'      => $slot->end->setTimezone( $utc )->format( 'Y-m-d H:i:s' ),
				'status'       => $status,
				'price_pence'  => $service->pricePence,
				'answers'      => '{}',
				'slot_lock'    => 'cancelled' === $status ? null : $slot->clinicianId . '|' . $start,
			)
		);
		if ( false === $ok ) {
			throw new RuntimeException( 'That time was just booked.' );
		}
		Cache::bump();
		return array( 'id' => (int) $wpdb->insert_id, 'ref' => $ref );
	}

	public static function newRef(): string {
		$alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O, 1/I
		$ref      = 'BD';
		for ( $i = 0; $i < 6; $i++ ) {
			$ref .= $alphabet[ random_int( 0, strlen( $alphabet ) - 1 ) ];
		}
		return $ref;
	}
}
