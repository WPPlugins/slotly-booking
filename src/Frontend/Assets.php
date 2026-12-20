<?php

declare(strict_types=1);

namespace Brandiv\Booking\Frontend;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Brandiv\Booking\Branding\BrandTokens;
use Brandiv\Booking\Domain\Clinic;
use Brandiv\Booking\Plugin;
use Brandiv\Booking\Rest\RestController;
use Brandiv\Booking\Settings\Settings;
use WP_REST_Request;

/**
 * Registers the widget bundle (assets/dist, built by `npm run build`).
 * Enqueued only on pages that render a widget.
 *
 * window.BDVB holds only public, non-personal data, so pages with the widget
 * can be fully page cached.
 */
final class Assets {
	public const HANDLE = 'bdvb-widget';
	public const PAGES  = 'bdvb-pages';
	/** Person step and "With" chip styles, only on forms that let people choose who they see. */
	public const PEOPLE = 'bdvb-people';

	private static bool $configAdded = false;

	public static function register(): void {
		$dist = BDVB_DIR . 'assets/dist/';
		$ver  = static fn( string $f ) => is_file( $dist . $f ) ? (string) filemtime( $dist . $f ) : BDVB_VERSION;

		wp_register_style( self::HANDLE, plugins_url( 'assets/dist/widget.css', BDVB_FILE ), array(), $ver( 'widget.css' ) );
		wp_add_inline_style( self::HANDLE, BrandTokens::css( (array) Settings::get( 'branding', array() ) ) );
		// Manage my booking, pay-by-link, preview and data check pages only.
		wp_register_style( self::PAGES, plugins_url( 'assets/dist/pages.css', BDVB_FILE ), array( self::HANDLE ), $ver( 'pages.css' ) );
		wp_register_style( self::PEOPLE, plugins_url( 'assets/dist/people.css', BDVB_FILE ), array( self::HANDLE ), $ver( 'people.css' ) );

		if ( ! has_action( 'wp_enqueue_scripts', array( self::class, 'early' ) ) ) {
			add_action( 'wp_enqueue_scripts', array( self::class, 'early' ), 20 );
		}

		wp_register_script(
			self::HANDLE,
			plugins_url( 'assets/dist/widget.js', BDVB_FILE ),
			array(),
			$ver( 'widget.js' ),
			array(
				'in_footer' => true,
				'strategy'  => 'defer',
			)
		);
	}

	/**
	 * Pages known to hold the form get its stylesheet in the <head>, so the
	 * form never flashes unstyled and its reserved height applies at once
	 * (the shortcode would otherwise add it in the footer). Priority 20 keeps
	 * it after the theme's styles.
	 */
	public static function early(): void {
		$p = get_queried_object();
		if ( ! $p instanceof \WP_Post ) {
			return;
		}
		$content = (string) $p->post_content;
		if ( has_shortcode( $content, WidgetShortcode::TAG ) || ( class_exists( Locator::class ) && has_shortcode( $content, Locator::TAG ) ) || has_block( 'slotly/booking-form', $p )
			|| str_contains( (string) get_post_meta( $p->ID, '_elementor_data', true ), 'slotly_booking_form' ) ) {
			wp_enqueue_style( self::HANDLE );
		}
	}

	public static function enqueueStyles(): void {
		wp_enqueue_style( self::HANDLE );
	}

	public static function enqueue(): void {
		wp_enqueue_style( self::HANDLE );
		wp_enqueue_script( self::HANDLE );
		if ( ! self::$configAdded ) {
			self::$configAdded = true;
			wp_add_inline_script( self::HANDLE, 'window.BDVB=' . wp_json_encode( self::config() ) . ';', 'before' );
		}
	}

	public static function enqueuePeople(): void {
		wp_enqueue_style( self::PEOPLE );
	}

	/**
	 * @return array<string,mixed>
	 */
	public static function config(): array {
		$services = RestController::services( new WP_REST_Request( 'GET', '/' . RestController::NS . '/services' ) )->get_data();
		$clinics  = array_values(
			array_map(
				static fn( Clinic $c ) => array(
					'slug' => $c->slug,
					'name' => $c->name,
					'lat'  => $c->lat,
					'lng'  => $c->lng,
				),
				array_filter( Plugin::engine()->source()->clinics(), static fn( Clinic $c ) => $c->isOpen() )
			)
		);

		$config = array(
			'restUrl'     => esc_url_raw( rest_url( RestController::NS . '/' ) ),
			'timezone'    => Settings::timezone(),
			'currency'    => (string) Settings::get( 'business.currency', 'GBP' ),
			'country'     => (string) Settings::get( 'business.country', 'GB' ),
			'phone'       => (string) Settings::get( 'business.phone', '' ),
			'links'       => array(
				'terms_url'   => esc_url_raw( (string) Settings::get( 'links.terms_url', '' ) ),
				'privacy_url' => esc_url_raw( (string) Settings::get( 'links.privacy_url', '' ) ),
			),
			'autoClinic'  => self::autoClinicRules(),
			'stripe'      => null,
			'turnstile'   => '',
			'cancelHours' => (int) Settings::get( 'rules.cancel_notice_hours', 24 ),
			'trust'       => array_values( array_filter( (array) Settings::get( 'business.trust', array() ) ) ),
			'pageRules'   => array_values( (array) Settings::get( 'embed.rules', array() ) ),
			'bookingUrl'  => esc_url_raw( BookingPage::url() ),
			'services'    => $services,
			'clinics'     => $clinics,
			// Steps only some forms show, and Manage my booking, loaded on demand (assets/src/widget/lib/lazy.js).
			'steps'       => self::steps(),
			't'           => Wording::all(),
		);
        return $config;
	}

	/**
	 * @return array<string,mixed>
	 */
	private static function autoClinicRules(): array {
		$r    = (array) Settings::get( 'auto_clinic', array() );
		$list = static fn( $v ) => array_values( array_filter( array_map( 'sanitize_key', (array) $v ) ) );
		$map  = static function ( $v ): array {
			$out = array();
			foreach ( (array) $v as $k => $slug ) {
				if ( is_scalar( $slug ) && '' !== (string) $k ) {
					$out[ sanitize_text_field( (string) $k ) ] = sanitize_title( (string) $slug );
				}
			}
			return $out;
		};
		return array(
			'params'          => $list( $r['params'] ?? array() ),
			'keyword_params'  => $list( $r['keyword_params'] ?? array() ),
			'geo_params'      => $list( $r['geo_params'] ?? array() ),
			'campaign_params' => $list( $r['campaign_params'] ?? array() ),
			'keywords'        => (object) $map( $r['keywords'] ?? array() ),
			'geo'             => (object) $map( $r['geo'] ?? array() ),
			'campaigns'       => (object) $map( $r['campaigns'] ?? array() ),
			'cookie_days'     => max( 1, min( 365, (int) ( $r['cookie_days'] ?? 30 ) ) ),
		);
	}

	/**
	 * Publishable key only (it is public by design). The secret key never leaves the server.
	 *
	 * @return array{key:string,test:bool}|null
	 */
	private static function stripe(): ?array
    {
        return null;
    }

	/**
	 * Addresses of the on-demand steps bundle, with the file time so a new build is fetched.
	 *
	 * @return array{js:string,css:string}
	 */
	public static function steps( string $name = 'steps' ): array {
		$dist = BDVB_DIR . 'assets/dist/';
		$url  = static fn( string $f ) => add_query_arg( 'ver', is_file( $dist . $f ) ? (string) filemtime( $dist . $f ) : BDVB_VERSION, plugins_url( 'assets/dist/' . $f, BDVB_FILE ) );
		return array(
			'js'  => esc_url_raw( $url( $name . '.js' ) ),
			'css' => esc_url_raw( $url( $name . '.css' ) ),
		);
	}

	public static function built(): bool {
		return is_file( BDVB_DIR . 'assets/dist/widget.js' ) && is_file( BDVB_DIR . 'assets/dist/widget.css' );
	}
}
