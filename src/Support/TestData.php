<?php

declare(strict_types=1);

namespace Brandiv\Booking\Support;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Installer;

/**
 * Test runs staff removed (bookings.test_at, leads.test_at) are left out of
 * every count: funnel events of that browser (Reports\RealVisitors), its
 * leads and the emails sent for them.
 */
final class TestData {
	/**
	 * Marks (or unmarks) the leads that came from a test booking: the same
	 * browser or the lead it closed. Their recovery emails stop.
	 */
	public static function leadsOfBooking( object $b, bool $test ): void {
		global $wpdb;
		$t   = Installer::tables();
		$now = gmdate( 'Y-m-d H:i:s' );
		if ( $test ) {
			$wpdb->query( $wpdb->prepare( "UPDATE %i SET test_at = %s WHERE test_at IS NULL AND ( booking_id = %d OR ( visitor_id <> '' AND visitor_id = %s ) )", $t['leads'], $now, (int) $b->id, (string) $b->visitor_id ) );
		} else {
			$wpdb->query( $wpdb->prepare( "UPDATE %i SET test_at = NULL WHERE test_at IS NOT NULL AND ( booking_id = %d OR ( visitor_id <> '' AND visitor_id = %s ) )", $t['leads'], (int) $b->id, (string) $b->visitor_id ) );
		}
	}
}
