<?php

declare(strict_types=1);

namespace Brandiv\Booking\Booking;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Installer;

/**
 * Booking timeline (guidelines: every change is logged, who, what, when).
 * Detail is amounts, times, references and status names only.
 */
final class BookingEvents {
	/**
	 * @param array<string,scalar|null> $detail
	 */
	public static function add( int $bookingId, string $type, array $detail = array(), ?int $userId = null ): void {
		global $wpdb;
		$wpdb->insert(
			Installer::tables()['booking_events'],
			array(
				'booking_id' => $bookingId,
				'type'       => substr( $type, 0, 40 ),
				'detail'     => $detail ? (string) wp_json_encode( $detail ) : null,
				'user_id'    => $userId ?? ( function_exists( 'get_current_user_id' ) && get_current_user_id() ? get_current_user_id() : null ),
				'created_at' => gmdate( 'Y-m-d H:i:s' ),
			)
		);
		if ( function_exists( 'do_action' ) ) {
			do_action( 'bdvb_booking_event', $bookingId, $type ); // Google Calendar sync listens here.
		}
	}

	/**
	 * @return array<int,array{type:string,detail:array<string,mixed>,by:string,at:string}>
	 */
	public static function for( int $bookingId ): array {
		global $wpdb;
		$t = Installer::tables();
		$rows = $wpdb->get_results( $wpdb->prepare( 'SELECT * FROM %i WHERE booking_id = %d ORDER BY id', $t['booking_events'], $bookingId ) );
		$out  = array();
		foreach ( (array) $rows as $r ) {
			$user  = $r->user_id ? get_userdata( (int) $r->user_id ) : null;
			$out[] = array(
				'type'   => (string) $r->type,
				'detail' => json_decode( (string) $r->detail, true ) ?: array(),
				'by'     => $user ? (string) $user->display_name : '',
				'at'     => (string) $r->created_at,
			);
		}
		return $out;
	}
}
