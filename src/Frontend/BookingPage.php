<?php

declare(strict_types=1);

namespace Brandiv\Booking\Frontend;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Settings\Settings;

/**
 * Where the booking form lives: Settings > Links > Main booking page, else the
 * first published page with the booking form, else the home page.
 */
final class BookingPage {
	public static function url(): string {
		$page = (string) Settings::get( 'links.booking_url', '' );
		if ( '' !== $page ) {
			return $page;
		}
		$found = get_transient( 'bdvb_booking_page' );
		if ( false === $found ) {
			global $wpdb;
			// phpcs:ignore WordPress.DB.DirectDatabaseQuery
			$id    = (int) $wpdb->get_var( $wpdb->prepare( "SELECT ID FROM %i WHERE post_status = 'publish' AND post_type = 'page' AND post_content LIKE %s ORDER BY ID LIMIT 1", $wpdb->posts, '%' . $wpdb->esc_like( '[bdvb_booking' ) . '%' ) );
			$found = $id ? (string) get_permalink( $id ) : '';
			set_transient( 'bdvb_booking_page', $found, HOUR_IN_SECONDS );
		}
		return '' !== $found ? $found : home_url( '/' );
	}
}
