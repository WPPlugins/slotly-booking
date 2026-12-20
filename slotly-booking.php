<?php
/**
 * Plugin Name:       Slotly Booking
 * Plugin URI:        https://tryslotly.co/
 * Description:       Appointment booking for clinics, salons and studios: a fast booking form, booking calendar, staff schedules and email reminders.
 * Version:           1.0.0
 * Requires at least: 6.4
 * Requires PHP:      8.1
 * Author:            Brandiv Labs LLC
 * License:           GPLv2 or later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       slotly-booking
 *
 * @package slotly-booking
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Slotly (the full plugin, folder "slotly") includes everything in Slotly
// Booking and uses the same tables and settings. While Slotly is active,
// Slotly Booking loads nothing (no hooks, menus or routes) and says so once on
// the Plugins screen. It never switches any plugin on or off. Nothing is deleted.
if ( defined( 'BDVB_FILE' )
	|| in_array( 'slotly/slotly.php', (array) get_option( 'active_plugins', array() ), true )
	|| ( is_multisite() && array_key_exists( 'slotly/slotly.php', (array) get_site_option( 'active_sitewide_plugins', array() ) ) )
) {
	// The notice stays dismissed for that user (user meta, set through a
	// nonce-checked admin-post request; the close button calls the same URL).
	(
		static function (): void {
			add_action(
				'admin_post_slotly_booking_dismiss',
				static function (): void {
					check_admin_referer( 'slotly_booking_dismiss' );
					if ( current_user_can( 'activate_plugins' ) ) {
						update_user_meta( get_current_user_id(), 'slotly_booking_notice_dismissed', 1 );
					}
					wp_safe_redirect( admin_url( 'plugins.php' ) );
					exit;
				}
			);
			$show = static function (): bool {
				$screen = function_exists( 'get_current_screen' ) ? get_current_screen() : null;
				return $screen && 'plugins' === $screen->id && current_user_can( 'activate_plugins' )
					&& ! get_user_meta( get_current_user_id(), 'slotly_booking_notice_dismissed', true );
			};
			$url = static function (): string {
				return add_query_arg( array( 'action' => 'slotly_booking_dismiss', '_wpnonce' => wp_create_nonce( 'slotly_booking_dismiss' ) ), admin_url( 'admin-post.php' ) );
			};
			add_action(
				'admin_enqueue_scripts',
				static function () use ( $show, $url ): void {
					if ( ! $show() ) {
						return;
					}
					wp_add_inline_script(
						'common',
						'document.addEventListener("click",function(e){var b=e.target.closest(".slotly-booking-notice .notice-dismiss");if(b){fetch(' . wp_json_encode( $url() ) . ',{credentials:"same-origin"});}});'
					);
				}
			);
			add_action(
				'admin_notices',
				static function () use ( $show, $url ): void {
					if ( ! $show() ) {
						return;
					}
					echo '<div class="notice notice-info is-dismissible slotly-booking-notice"><p>' . esc_html__( 'Slotly is active, so Slotly Booking is not running. Slotly includes everything in Slotly Booking and uses the same bookings, services and settings, so you can deactivate and delete Slotly Booking. Your data stays.', 'slotly-booking' ) . ' <a href="' . esc_url( $url() ) . '">' . esc_html__( 'Do not show this again', 'slotly-booking' ) . '</a></p></div>';
				}
			);
		}
	)();
	return;
}

define( 'BDVB_EDITION', 'lite' );
define( 'BDVB_VERSION', '1.0.0' );
define( 'BDVB_FILE', __FILE__ );
define( 'BDVB_DIR', __DIR__ . '/' );

require_once BDVB_DIR . 'src/autoload.php';

register_activation_hook( __FILE__, array( \Brandiv\Booking\Installer::class, 'activateEdition' ) );

\Brandiv\Booking\Plugin::boot();
