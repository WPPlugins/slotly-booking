<?php

declare(strict_types=1);

namespace Brandiv\Booking\Admin;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Brandiv\Booking\Rest\RestController;
use Brandiv\Booking\Settings\Settings;

/**
 * WordPress admin > Slotly: one full-width app page (hash routed), shortcuts into
 * its main sections, and Payments and Status as separate screens in the same menu.
 */
final class AdminApp {
	public const SLUG = 'bdvb';

	/**
	 * Slotly outline mark from the brand kit (wordpress/admin-menu-icon.svg): one fill,
	 * so WordPress recolours it to match each admin colour scheme.
	 */
	private const MENU_ICON = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgdmlld0JveD0iMCAwIDY0IDY0Ij48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9ImJsYWNrIiBkPSJNNDUuOTYgMjYuODYgTDQ2LjY4IDI2LjY4IEw0Ny4zNyAyNi40MyBMNDguMDQgMjYuMTEgTDQ4LjY3IDI1Ljc0IEw0OS4yNiAyNS4zMCBMNDkuODAgMjQuODAgTDUwLjMwIDI0LjI2IEw1MC43NCAyMy42NyBMNTEuMTEgMjMuMDQgTDUxLjQzIDIyLjM3IEw1MS42OCAyMS42OCBMNTEuODYgMjAuOTYgTDUxLjk2IDIwLjI0IEw1Mi4wMCAxOS41MCBMNTEuOTYgMTguNzYgTDUxLjg2IDE4LjA0IEw1MS42OCAxNy4zMiBMNTEuNDMgMTYuNjMgTDUxLjExIDE1Ljk2IEw1MC43NCAxNS4zMyBMNTAuMzAgMTQuNzQgTDQ5LjgwIDE0LjIwIEw0OS4yNiAxMy43MCBMNDguNjcgMTMuMjYgTDQ4LjA0IDEyLjg5IEw0Ny4zNyAxMi41NyBMNDYuNjggMTIuMzIgTDQ1Ljk2IDEyLjE0IEw0NS4yNCAxMi4wNCBMNDQuNTAgMTIuMDAgTDE5LjUwIDEyLjAwIEwxOC43NiAxMi4wNCBMMTguMDQgMTIuMTQgTDE3LjMyIDEyLjMyIEwxNi42MyAxMi41NyBMMTUuOTYgMTIuODkgTDE1LjMzIDEzLjI2IEwxNC43NCAxMy43MCBMMTQuMjAgMTQuMjAgTDEzLjcwIDE0Ljc0IEwxMy4yNiAxNS4zMyBMMTIuODkgMTUuOTYgTDEyLjU3IDE2LjYzIEwxMi4zMiAxNy4zMiBMMTIuMTQgMTguMDQgTDEyLjA0IDE4Ljc2IEwxMi4wMCAxOS41MCBMMTIuMDQgMjAuMjQgTDEyLjE0IDIwLjk2IEwxMi4zMiAyMS42OCBMMTIuNTcgMjIuMzcgTDEyLjg5IDIzLjA0IEwxMy4yNiAyMy42NyBMMTMuNzAgMjQuMjYgTDE0LjIwIDI0LjgwIEwxNC43NCAyNS4zMCBMMTUuMzMgMjUuNzQgTDE1Ljk2IDI2LjExIEwxNi42MyAyNi40MyBMMTcuMzIgMjYuNjggTDE4LjA0IDI2Ljg2IEwxOC43NiAyNi45NiBMMTkuNTAgMjcuMDAgTDQ0LjUwIDI3LjAwIEw0NS4yNCAyNi45NlpNMTkuMTIgMjMuMzggTDE4Ljc0IDIzLjMzIEwxOC4zNyAyMy4yMyBMMTguMDEgMjMuMTAgTDE3LjY2IDIyLjk0IEwxNy4zMyAyMi43NCBMMTcuMDMgMjIuNTEgTDE2Ljc0IDIyLjI2IEwxNi40OSAyMS45NyBMMTYuMjYgMjEuNjcgTDE2LjA2IDIxLjM0IEwxNS45MCAyMC45OSBMMTUuNzcgMjAuNjMgTDE1LjY3IDIwLjI2IEwxNS42MiAxOS44OCBMMTUuNjAgMTkuNTAgTDE1LjYyIDE5LjEyIEwxNS42NyAxOC43NCBMMTUuNzcgMTguMzcgTDE1LjkwIDE4LjAxIEwxNi4wNiAxNy42NiBMMTYuMjYgMTcuMzMgTDE2LjQ5IDE3LjAzIEwxNi43NCAxNi43NCBMMTcuMDMgMTYuNDkgTDE3LjMzIDE2LjI2IEwxNy42NiAxNi4wNiBMMTguMDEgMTUuOTAgTDE4LjM3IDE1Ljc3IEwxOC43NCAxNS42NyBMMTkuMTIgMTUuNjIgTDE5LjUwIDE1LjYwIEw0NC41MCAxNS42MCBMNDQuODggMTUuNjIgTDQ1LjI2IDE1LjY3IEw0NS42MyAxNS43NyBMNDUuOTkgMTUuOTAgTDQ2LjM0IDE2LjA2IEw0Ni42NyAxNi4yNiBMNDYuOTcgMTYuNDkgTDQ3LjI2IDE2Ljc0IEw0Ny41MSAxNy4wMyBMNDcuNzQgMTcuMzMgTDQ3Ljk0IDE3LjY2IEw0OC4xMCAxOC4wMSBMNDguMjMgMTguMzcgTDQ4LjMzIDE4Ljc0IEw0OC4zOCAxOS4xMiBMNDguNDAgMTkuNTAgTDQ4LjM4IDE5Ljg4IEw0OC4zMyAyMC4yNiBMNDguMjMgMjAuNjMgTDQ4LjEwIDIwLjk5IEw0Ny45NCAyMS4zNCBMNDcuNzQgMjEuNjcgTDQ3LjUxIDIxLjk3IEw0Ny4yNiAyMi4yNiBMNDYuOTcgMjIuNTEgTDQ2LjY3IDIyLjc0IEw0Ni4zNCAyMi45NCBMNDUuOTkgMjMuMTAgTDQ1LjYzIDIzLjIzIEw0NS4yNiAyMy4zMyBMNDQuODggMjMuMzggTDQ0LjUwIDIzLjQwIEwxOS41MCAyMy40MFpNNDQuMzUgNTEuODIgTDQ1LjI2IDUxLjU5IEw0Ni4xNCA1MS4yOCBMNDYuOTggNTAuODggTDQ3Ljc4IDUwLjQwIEw0OC41MyA0OS44NCBMNDkuMjIgNDkuMjIgTDQ5Ljg0IDQ4LjUzIEw1MC40MCA0Ny43OCBMNTAuODggNDYuOTggTDUxLjI4IDQ2LjE0IEw1MS41OSA0NS4yNiBMNTEuODIgNDQuMzUgTDUxLjk1IDQzLjQzIEw1Mi4wMCA0Mi41MCBMNTEuOTUgNDEuNTcgTDUxLjgyIDQwLjY1IEw1MS41OSAzOS43NCBMNTEuMjggMzguODYgTDUwLjg4IDM4LjAyIEw1MC40MCAzNy4yMiBMNDkuODQgMzYuNDcgTDQ5LjIyIDM1Ljc4IEw0OC41MyAzNS4xNiBMNDcuNzggMzQuNjAgTDQ2Ljk4IDM0LjEyIEw0Ni4xNCAzMy43MiBMNDUuMjYgMzMuNDEgTDQ0LjM1IDMzLjE4IEw0My40MyAzMy4wNSBMNDIuNTAgMzMuMDAgTDIxLjUwIDMzLjAwIEwyMC41NyAzMy4wNSBMMTkuNjUgMzMuMTggTDE4Ljc0IDMzLjQxIEwxNy44NiAzMy43MiBMMTcuMDIgMzQuMTIgTDE2LjIyIDM0LjYwIEwxNS40NyAzNS4xNiBMMTQuNzggMzUuNzggTDE0LjE2IDM2LjQ3IEwxMy42MCAzNy4yMiBMMTMuMTIgMzguMDIgTDEyLjcyIDM4Ljg2IEwxMi40MSAzOS43NCBMMTIuMTggNDAuNjUgTDEyLjA1IDQxLjU3IEwxMi4wMCA0Mi41MCBMMTIuMDUgNDMuNDMgTDEyLjE4IDQ0LjM1IEwxMi40MSA0NS4yNiBMMTIuNzIgNDYuMTQgTDEzLjEyIDQ2Ljk4IEwxMy42MCA0Ny43OCBMMTQuMTYgNDguNTMgTDE0Ljc4IDQ5LjIyIEwxNS40NyA0OS44NCBMMTYuMjIgNTAuNDAgTDE3LjAyIDUwLjg4IEwxNy44NiA1MS4yOCBMMTguNzQgNTEuNTkgTDE5LjY1IDUxLjgyIEwyMC41NyA1MS45NSBMMjEuNTAgNTIuMDAgTDQyLjUwIDUyLjAwIEw0My40MyA1MS45NVpNMjIuMjkgNDQuMTQgTDIyLjExIDQzLjkxIEwyMS45NSA0My42NSBMMjEuODMgNDMuMzcgTDIxLjc1IDQzLjA4IEwyMS43MSA0Mi43OCBMMjEuNzAgNDIuNDggTDIxLjc0IDQyLjE4IEwyMS44MSA0MS44OSBMMjEuOTIgNDEuNjEgTDIyLjA3IDQxLjM1IEwyMi4yNSA0MS4xMSBMMjIuNDYgNDAuODkgTDIyLjY5IDQwLjcxIEwyMi45NSA0MC41NSBMMjMuMjMgNDAuNDMgTDIzLjUyIDQwLjM1IEwyMy44MiA0MC4zMSBMMjQuMTIgNDAuMzAgTDI0LjQyIDQwLjM0IEwyNC43MSA0MC40MSBMMjQuOTkgNDAuNTIgTDI1LjI1IDQwLjY3IEwyNS40OSA0MC44NSBMMjkuNDEgNDQuMTkgTDM4LjkyIDM2LjI0IEwzOS4xNyAzNi4wNiBMMzkuNDMgMzUuOTEgTDM5LjcxIDM1LjgxIEw0MC4wMCAzNS43MyBMNDAuMzAgMzUuNzAgTDQwLjYwIDM1LjcxIEw0MC45MCAzNS43NiBMNDEuMTkgMzUuODQgTDQxLjQ3IDM1Ljk2IEw0MS43MiAzNi4xMiBMNDEuOTYgMzYuMzEgTDQyLjE2IDM2LjUyIEw0Mi4zNCAzNi43NyBMNDIuNDkgMzcuMDMgTDQyLjU5IDM3LjMxIEw0Mi42NyAzNy42MCBMNDIuNzAgMzcuOTAgTDQyLjY5IDM4LjIwIEw0Mi42NCAzOC41MCBMNDIuNTYgMzguNzkgTDQyLjQ0IDM5LjA3IEw0Mi4yOCAzOS4zMiBMNDIuMDkgMzkuNTYgTDQxLjg4IDM5Ljc2IEwzMC44OCA0OC45NiBMMzAuNjQgNDkuMTQgTDMwLjM4IDQ5LjI4IEwzMC4xMSA0OS4zOSBMMjkuODMgNDkuNDYgTDI5LjU0IDQ5LjUwIEwyOS4yNCA0OS40OSBMMjguOTUgNDkuNDYgTDI4LjY3IDQ5LjM4IEwyOC40MCA0OS4yNyBMMjguMTQgNDkuMTMgTDI3LjkxIDQ4Ljk1IEwyMi41MSA0NC4zNVoiLz48L3N2Zz4=';

	public static function register(): void {
		// The menu opens for whichever right the user has; the support team only has the recovery desk.
		$cap  = current_user_can( 'bdvb_manage_settings' ) ? 'bdvb_manage_settings' : ( current_user_can( 'bdvb_manage_bookings' ) ? 'bdvb_manage_bookings' : 'bdvb_recovery' );
		// White label (Agency plans): the client's product name and a plain calendar icon instead of the Slotly mark.
		$white = \Brandiv\Booking\Branding\WhiteLabel::active();
		$name  = \Brandiv\Booking\Branding\WhiteLabel::name();
		$hook  = add_menu_page( $name, $name, $cap, self::SLUG, array( self::class, 'render' ), $white ? 'dashicons-calendar-alt' : self::MENU_ICON, 26 );
		add_submenu_page( self::SLUG, $name, __( 'Dashboard', 'slotly-booking' ), $cap, self::SLUG, array( self::class, 'render' ) );
		// Shortcuts straight into sections of the app, each only for people with the right for it.
		$shortcuts = array(
			'today'     => array( __( 'Today', 'slotly-booking' ), 'bdvb_manage_bookings' ),
			'bookings'  => array( __( 'Bookings', 'slotly-booking' ), 'bdvb_manage_bookings' ),
			'customers' => array( __( 'Customers', 'slotly-booking' ), 'bdvb_manage_bookings' ),
			'recovery'  => array( __( 'Recovery desk', 'slotly-booking' ), 'bdvb_recovery' ),
			'reports'   => array( __( 'Reports', 'slotly-booking' ), 'bdvb_view_money' ),
			'settings'  => array( __( 'Settings', 'slotly-booking' ), 'bdvb_manage_settings' ),
		);
        unset( $shortcuts['recovery'], $shortcuts['reports'] );
        $shortcuts['upgrade'] = array( __( 'Upgrade', 'slotly-booking' ), 'bdvb_manage_settings' );
		foreach ( $shortcuts as $route => $item ) {
			add_submenu_page( self::SLUG, $item[0], $item[0], $item[1], 'admin.php?page=' . self::SLUG . '#/' . $route );
		}
		StatusPage::register( self::SLUG );

		AdminAssets::forPage( (string) $hook );
		add_action(
			'admin_enqueue_scripts',
			static function ( string $current ) use ( $hook ): void {
				if ( $current !== $hook ) {
					return;
				}
				wp_enqueue_media(); // clinician photos
				$file = BDVB_DIR . 'assets/dist/admin-app.js';
				wp_enqueue_script( 'bdvb-admin-app', plugins_url( 'assets/dist/admin-app.js', BDVB_FILE ), array( 'wp-i18n' ), is_file( $file ) ? (string) filemtime( $file ) : BDVB_VERSION, true );
				wp_set_script_translations( 'bdvb-admin-app', 'slotly-booking', BDVB_DIR . 'languages' );
				wp_add_inline_script( 'bdvb-admin-app', 'window.BDVB_ADMIN=' . wp_json_encode( self::config() ) . ';', 'before' );
			}
		);
	}

	/**
	 * @return array<string,mixed>
	 */
	private static function config(): array {
		$user   = wp_get_current_user();
		$config = array(
			'rest'     => esc_url_raw( rest_url( RestController::NS . '/' ) ),
			'nonce'    => wp_create_nonce( 'wp_rest' ),
			'caps'     => array(
				'settings' => current_user_can( 'bdvb_manage_settings' ),
				'bookings' => current_user_can( 'bdvb_manage_bookings' ),
				'money'    => current_user_can( 'bdvb_view_money' ),
				'recovery' => current_user_can( 'bdvb_recovery' ),
			),
			'user_id'  => (int) $user->ID,
			'user'     => $user->display_name,
			'business' => (string) Settings::get( 'business.name', '' ),
			// The business's words; lib.js swaps them into the app's text like PHP does.
			'terms'    => \Brandiv\Booking\Settings\Terminology::current(),
			'type'     => (string) Settings::get( 'terminology.type', 'clinic' ),
			'setup'    => \Brandiv\Booking\Rest\Admin\SetupRoutes::needed(),
			'logo'     => esc_url_raw( (string) Settings::get( 'branding.logo_url', '' ) ),
			'version'  => BDVB_VERSION,
			'product'  => self::product(),
			'currency' => (string) Settings::get( 'business.currency', 'GBP' ),
			'timezone' => Settings::timezone(),
			'urls'     => array(
				'status'   => admin_url( 'admin.php?page=' . StatusPage::SLUG ),
				'site'     => home_url( '/' ),
				'icon'     => plugins_url( 'assets/brand/slotly-icon.svg', BDVB_FILE ),
				'preview'  => add_query_arg( 'bdvb_preview', '1', home_url( '/' ) ),
				'booking'  => \Brandiv\Booking\Frontend\BookingPage::url(),
				'embed'    => add_query_arg( 'bdvb_embed', '1', home_url( '/' ) ),
				'embedJs'  => add_query_arg( 'bdvb_embed_js', '1', home_url( '/' ) ),
			),
		);
        // The free edition: an Upgrade page inside the app (no notices elsewhere in wp-admin).
        $config['edition'] = 'lite';
        $config['upgrade'] = array(
				'url'  => 'https://tryslotly.co/pricing?ref=lite',
				'code' => 'LITE20',
			);
        return $config;
	}

	/**
	 * Product name, mark and help link for the app's sidebar. With white label on,
	 * the Slotly mark and version give way to the client's name (and logo, if set).
	 *
	 * @return array<string,mixed>
	 */
	private static function product(): array {
		$wl = \Brandiv\Booking\Branding\WhiteLabel::active();
		$s  = \Brandiv\Booking\Branding\WhiteLabel::settings();
		return array(
			'name'         => \Brandiv\Booking\Branding\WhiteLabel::name(),
			'white_label'  => $wl,
			'mark'         => $wl ? esc_url_raw( (string) Settings::get( 'branding.logo_url', '' ) ) : plugins_url( 'assets/brand/slotly-icon.svg', BDVB_FILE ),
			'support_url'  => $wl ? (string) ( $s['support_url'] ?? '' ) : '',
			'hide_licence' => $wl && ! empty( $s['hide_licence'] ),
		);
	}

	public static function render(): void {
		if ( ! current_user_can( 'bdvb_manage_settings' ) && ! current_user_can( 'bdvb_manage_bookings' ) && ! current_user_can( 'bdvb_recovery' ) ) {
			wp_die( esc_html__( "You don't have access to this. Ask your clinic owner.", 'slotly-booking' ) );
		}
		echo '<div class="wrap bdvb-admin bdvb-admin-app"><div id="bdvb-admin-root"><p class="bdvb-hint">' . esc_html__( 'Loading', 'slotly-booking' ) . '</p></div>'
			. '<noscript><p>' . esc_html__( 'The booking admin needs JavaScript.', 'slotly-booking' ) . '</p></noscript></div>';
	}
}
