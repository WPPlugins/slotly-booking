<?php
/**
 * Uninstall Slotly Booking.
 *
 * Bookings, customers, services and settings are kept, unless the owner ticked
 * "Remove all booking data when Slotly Booking is deleted" (Slotly Booking ›
 * Settings › Data on uninstall). They are always kept while the full Slotly
 * plugin is installed, because it uses the same data.
 *
 * @package slotly-booking
 */

if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

// Runs once when the plugin is deleted, inside a closure so nothing is left in the global scope.
( static function (): void {
	global $wpdb;
	wp_clear_scheduled_hook( 'bdvb_expire_pending' );
	delete_option( 'bdvb_cache_gen' );
	delete_transient( 'bdvb_booking_page' );

	$settings = get_option( 'bdvb_settings', array() );
	$remove   = is_array( $settings ) && ! empty( $settings['uninstall']['remove_data'] );

	if ( ! $remove || file_exists( WP_PLUGIN_DIR . '/slotly/slotly.php' ) ) {
		return;
	}

	$tables = array( 'categories', 'services', 'clinics', 'clinicians', 'clinician_services', 'sessions', 'session_services', 'closures', 'fields', 'service_fields', 'addons', 'service_addons', 'service_options', 'customers', 'bookings', 'booking_events', 'holds', 'leads', 'lead_events', 'events', 'email_log', 'calendar_links', 'calendar_busy', 'customer_passes', 'credit_ledger', 'plans', 'packages', 'vouchers', 'booking_groups' );
	foreach ( $tables as $table ) {
		$wpdb->query( $wpdb->prepare( 'DROP TABLE IF EXISTS %i', $wpdb->prefix . 'bdvb_' . $table ) ); // phpcs:ignore WordPress.DB.DirectDatabaseQuery, WordPress.DB.DirectDatabaseQuery.SchemaChange -- the owner asked for the data to be removed; table names are fixed.
	}
	foreach ( array( 'bdvb_settings', 'bdvb_db_version', 'bdvb_edition', 'bdvb_restore_points', 'bdvb_setup_done', 'bdvb_mail', 'bdvb_payments', 'bdvb_whatsapp', 'bdvb_licence', 'bdvb_stripe_last_webhook' ) as $option ) {
		delete_option( $option );
	}
	$admin = get_role( 'administrator' );
	if ( $admin ) {
		foreach ( array( 'bdvb_view_today', 'bdvb_manage_bookings', 'bdvb_view_money', 'bdvb_manage_settings', 'bdvb_refund', 'bdvb_recovery' ) as $cap ) {
			$admin->remove_cap( $cap );
		}
	}
	remove_role( 'bdvb_support' );
} )();
