<?php

declare(strict_types=1);

namespace Brandiv\Booking\Data;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Edition;
use Brandiv\Booking\Installer;

/**
 * Stops two bookings for one clinician from overlapping.
 *
 * The unique slot_lock / hold_lock keys only catch an identical start time.
 * Every write that takes a slot runs inside SlotGuard::run(), which holds a
 * per-clinician database lock and re-checks for any overlapping booking or
 * live hold before the write happens.
 */
final class SlotGuard {
	/**
	 * Runs $write while holding the clinician's lock, if nothing overlaps.
	 *
	 * @template T
	 * @param callable():T $write
	 * @return T|null null when the time overlaps another booking or hold (or the lock timed out)
	 */
	public static function run( int $clinicianId, string $startUtc, string $endUtc, callable $write, ?int $ignoreBooking = null, ?string $ignoreVisitor = null ) {
		global $wpdb;
		$name = substr( $wpdb->prefix . 'bdvb_clin_' . $clinicianId, 0, 64 );
		if ( 1 !== (int) $wpdb->get_var( $wpdb->prepare( 'SELECT GET_LOCK(%s, 5)', $name ) ) ) {
			return null;
		}
		try {
			if ( self::overlaps( $clinicianId, $startUtc, $endUtc, $ignoreBooking, $ignoreVisitor ) ) {
				return null;
			}
			return $write();
		} finally {
			$wpdb->query( $wpdb->prepare( 'SELECT RELEASE_LOCK(%s)', $name ) );
		}
	}

	public static function overlaps( int $clinicianId, string $startUtc, string $endUtc, ?int $ignoreBooking = null, ?string $ignoreVisitor = null ): bool {
		global $wpdb;
		$t    = Installer::tables();
		$booking = (int) $wpdb->get_var( $wpdb->prepare( 'SELECT COUNT(*) FROM %i WHERE clinician_id = %d AND start_utc < %s AND end_utc > %s AND NOT FIND_IN_SET( status, %s ) AND id <> %d', $t['bookings'], $clinicianId, $endUtc, $startUtc, implode( ',', WpdbSource::FREE_STATUSES ), (int) $ignoreBooking ) );
		if ( $booking > 0 ) {
			return true;
		}
		[ $ignoreId, $ignoreParty ] = HoldKey::split( $ignoreVisitor );
		$holds = (int) $wpdb->get_var( $wpdb->prepare( 'SELECT COUNT(*) FROM %i WHERE clinician_id = %d AND start_utc < %s AND end_utc > %s AND expires_at > %s AND NOT ( visitor_id = %s AND party = %d )', $t['holds'], $clinicianId, $endUtc, $startUtc, gmdate( 'Y-m-d H:i:s' ), $ignoreId, $ignoreParty ) );
		if ( $holds > 0 ) {
			return true;
		}
		// An Amelia appointment for the same clinician (sites running Amelia beside Slotly).
		return false;
	}
}
