<?php

declare(strict_types=1);

namespace Brandiv\Booking\Booking;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Installer;
use Brandiv\Booking\Mail\EmailLog;
use Brandiv\Booking\Plugin;
use Brandiv\Booking\Rest\RestController;
use Brandiv\Booking\Security\RateLimit;
use Brandiv\Booking\Settings\Settings;
use DateTimeImmutable;
use WP_Error;
use WP_REST_Request;
use WP_REST_Response;
use WP_REST_Server;

/**
 * "Manage my booking" for patients: a private link (?bdvb_manage=<token>) in
 * every booking email. Shows the booking, add to calendar and directions,
 * and lets the patient change the time or cancel up to the notice set in
 * Settings > Booking rules. Inside the notice they are asked to call.
 * The token is the credential: long, random, never logged.
 */
final class Manage {
	public static function token( int $bookingId ): string {
		global $wpdb;
		$t = Installer::tables();
		$have = (string) $wpdb->get_var( $wpdb->prepare( 'SELECT manage_token FROM %i WHERE id = %d', $t['bookings'], $bookingId ) );
		if ( '' !== $have ) {
			return $have;
		}
		$token = bin2hex( random_bytes( 24 ) );
		$wpdb->query( $wpdb->prepare( 'UPDATE %i SET manage_token = %s WHERE id = %d AND manage_token IS NULL', $t['bookings'], $token, $bookingId ) );
		return (string) $wpdb->get_var( $wpdb->prepare( 'SELECT manage_token FROM %i WHERE id = %d', $t['bookings'], $bookingId ) );
	}

	public static function url( string $token ): string {
		return add_query_arg( 'bdvb_manage', $token, home_url( '/' ) );
	}

	private static function byToken( string $token ): ?object {
		if ( ! preg_match( '/^[a-f0-9]{48}$/', $token ) ) {
			return null;
		}
		global $wpdb;
		$t = Installer::tables();
		return $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM %i WHERE manage_token = %s', $t['bookings'], $token ) ) ?: null;
	}

	/**
	 * Can the patient still change or cancel online? Not inside the notice period.
	 */
	public static function canChange( object $b, ?int $now = null ): bool {
		$hours = (int) Settings::get( 'rules.cancel_notice_hours', 24 );
		return 'confirmed' === $b->status && strtotime( $b->start_utc . ' UTC' ) - ( $now ?? time() ) >= $hours * HOUR_IN_SECONDS;
	}

	public static function registerRoutes(): void {
		foreach ( array( 'manage' => array( WP_REST_Server::READABLE, 'show' ), 'manage/cancel' => array( WP_REST_Server::CREATABLE, 'cancel' ), 'manage/reschedule' => array( WP_REST_Server::CREATABLE, 'reschedule' ) ) as $route => [ $method, $cb ] ) {
			register_rest_route(
				RestController::NS,
				'/' . $route,
				array(
					'methods'             => $method,
					'callback'            => array( self::class, $cb ),
					'permission_callback' => '__return_true',
				)
			);
		}
	}

	private static function find( WP_REST_Request $r ): object {
		if ( ! RateLimit::allow( 'manage', 60, 600 ) ) {
			return new WP_Error( 'bdvb_rate_limited', __( 'Too many attempts. Wait a minute and try again.', 'slotly-booking' ), array( 'status' => 429 ) );
		}
		$b = self::byToken( (string) $r->get_param( 'token' ) );
		return $b ?: new WP_Error( 'bdvb_not_found', __( 'This link is not valid. Use the link in your latest email, or call us.', 'slotly-booking' ), array( 'status' => 404 ) );
	}

	public static function show( WP_REST_Request $r ): WP_REST_Response|WP_Error {
		$b = self::find( $r );
		if ( $b instanceof WP_Error ) {
			return $b;
		}
		$s        = BookingRepository::summary( $b );
		$customer = $b->customer_id ? BookingRepository::customer( (int) $b->customer_id ) : null;
		$response = new WP_REST_Response(
			$s + array(
				'first_name'   => $customer ? (string) $customer->first_name : '',
				'can_change'   => self::canChange( $b ),
				'notice_hours' => (int) Settings::get( 'rules.cancel_notice_hours', 24 ),
				'refund_pence' => max( 0, (int) $b->paid_pence - (int) $b->refunded_pence ),
				'map_url'      => EmailLog::mapUrl( $s ),
				'phone'        => (string) Settings::get( 'business.phone', '' ),
				'business'     => (string) Settings::get( 'business.name', '' ),
			)
		);
		$response->header( 'Cache-Control', 'no-store' );
		return $response;
	}

	public static function cancel( WP_REST_Request $r ): WP_REST_Response|WP_Error {
		$b = self::find( $r );
		if ( $b instanceof WP_Error ) {
			return $b;
		}
		if ( ! self::canChange( $b ) ) {
			return new WP_Error( 'bdvb_too_late', __( 'It is too close to your appointment to cancel online. Please call us.', 'slotly-booking' ), array( 'status' => 409 ) );
		}
		$paid   = max( 0, (int) $b->paid_pence - (int) $b->refunded_pence );
		$result = BookingActions::cancel( $b, $paid > 0 && $b->stripe_pi ? 'full' : 'none', null, true, 'Cancelled by the patient online', 'patient' );
		if ( empty( $result['ok'] ) ) {
			return new WP_Error( 'bdvb_cancel', (string) ( $result['error'] ?? __( 'We could not cancel this booking. Please call us.', 'slotly-booking' ) ), array( 'status' => (int) ( $result['status'] ?? 409 ) ) );
		}
		return new WP_REST_Response( array( 'ok' => true, 'refunded_pence' => (int) $result['refunded'] ) );
	}

	public static function reschedule( WP_REST_Request $r ): WP_REST_Response|WP_Error {
		$b = self::find( $r );
		if ( $b instanceof WP_Error ) {
			return $b;
		}
		if ( ! self::canChange( $b ) ) {
			return new WP_Error( 'bdvb_too_late', __( 'It is too close to your appointment to change it online. Please call us.', 'slotly-booking' ), array( 'status' => 409 ) );
		}
		try {
			$start = new DateTimeImmutable( (string) $r->get_param( 'start' ) );
		} catch ( \Exception $e ) {
			return new WP_Error( 'bdvb_invalid', __( 'Choose a time.', 'slotly-booking' ), array( 'status' => 422 ) );
		}
		$result = BookingActions::reschedule( $b, (int) $b->clinic_id, $start, true, true );
		if ( empty( $result['ok'] ) ) {
			return new WP_Error( 'bdvb_taken', (string) ( $result['error'] ?? __( 'That time is no longer free. Choose another time.', 'slotly-booking' ) ), array( 'status' => 409 ) );
		}
		return new WP_REST_Response( array( 'ok' => true ) );
	}

	/**
	 * template_redirect: the standalone manage page (theme independent, noindex).
	 */
	public static function maybeRenderPage(): void {
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended -- the token is the credential.
		$token = isset( $_GET['bdvb_manage'] ) ? sanitize_key( wp_unslash( $_GET['bdvb_manage'] ) ) : '';
		if ( '' === $token ) {
			return;
		}
		nocache_headers();
		if ( ! defined( 'DONOTCACHEPAGE' ) ) {
			// phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedConstantFound -- the shared constant page caches read; it cannot carry our prefix.
			define( 'DONOTCACHEPAGE', true ); // page caches: this page is per visitor
		}
		header( 'X-Robots-Tag: noindex, nofollow' );
		header( 'Referrer-Policy: no-referrer' );
		\Brandiv\Booking\Frontend\Assets::enqueue();
		$business = (string) Settings::get( 'business.name', get_bloginfo( 'name' ) );
		?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title><?php echo esc_html( sprintf( /* translators: %s: business */ __( 'Your booking, %s', 'slotly-booking' ), $business ) ); ?></title>
		<?php wp_print_styles( \Brandiv\Booking\Frontend\Assets::PAGES ); ?>
</head>
<body class="bdvb-paypage-body">
<div class="bdvb-widget bdvb-paypage">
	<div class="bdvb-paypage__brand">
		<?php
		$logo = (string) Settings::get( 'branding.logo_url', '' );
		echo '' !== $logo ? '<img src="' . esc_url( $logo ) . '" alt="' . esc_attr( $business ) . '" style="max-height:40px;width:auto;display:block">' : esc_html( $business );
		?>
	</div>
	<div class="bdvb-widget bdvb-layout-card bdvb-layout-narrow" data-bdvb-manage="<?php echo esc_attr( $token ); ?>"><div class="bdvb-fallback"><p class="bdvb-skeleton" aria-hidden="true"><span class="bdvb-skeleton__line"></span><span class="bdvb-skeleton__line"></span></p></div></div>
</div>
		<?php wp_print_scripts( \Brandiv\Booking\Frontend\Assets::HANDLE ); ?>
</body>
</html>
		<?php
		exit;
	}
}
