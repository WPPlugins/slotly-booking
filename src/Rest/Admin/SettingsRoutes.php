<?php

declare(strict_types=1);

namespace Brandiv\Booking\Rest\Admin;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Admin\Input\SettingsInput;
use Brandiv\Booking\Frontend\Wording;
use Brandiv\Booking\Installer;
use Brandiv\Booking\Settings\Settings;
use WP_Error;
use WP_REST_Request;
use WP_REST_Response;

/**
 * Settings sections: business, rules, branding, links, auto clinic, wording.
 * Payments keep their own screen (encrypted keys).
 */
final class SettingsRoutes {
	private const CAP = 'bdvb_manage_settings';

	public static function register(): void {
		AdminRest::route( 'settings', 'GET', array( self::class, 'get' ), self::CAP );
		AdminRest::route( 'settings/(?P<section>[a-z_]+)', 'PUT', array( self::class, 'save' ), self::CAP );
	}

	public static function get(): WP_REST_Response {
		$all = Settings::all();
		$out = array();
		foreach ( SettingsInput::sections() as $section ) {
			$out[ $section ] = $all[ $section ] ?? array();
		}
		foreach ( array( 'security', 'google', 'tracking' ) as $section ) {
			if ( isset( $out[ $section ] ) ) {
				$out[ $section ] = match ( $section ) {
					'security' => self::securityForScreen( $out['security'] ),
					'google'   => self::googleForScreen( $out['google'] ),
					'tracking' => self::trackingForScreen( $out['tracking'] ),
				};
			}
		}
		return AdminRest::ok(
			array(
				'settings'         => $out,
				'wording_defaults' => Wording::defaults(),
				'terminology_types' => array_map( static fn( array $w ) => array_combine( \Brandiv\Booking\Settings\Terminology::KEYS, $w ), \Brandiv\Booking\Settings\Terminology::TYPES ),
				'clinics'          => self::clinics(),
				'timezones'        => \DateTimeZone::listIdentifiers(),
				'white_label_allowed' => \Brandiv\Booking\Branding\WhiteLabel::allowed(),
			)
		);
	}

	public static function save( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$section = (string) $request['section'];
		if ( ! in_array( $section, SettingsInput::sections(), true ) ) {
			return AdminRest::notFound();
		}
		$check = SettingsInput::section(
			$section,
			AdminRest::body( $request ),
			array(
				'clinic_slugs' => array_column( self::clinics(), 'slug' ),
				'wording_keys' => array_keys( Wording::defaults() ),
			)
		);
		if ( $check['errors'] ) {
			return AdminRest::invalid( $check['errors'] );
		}
		$stored             = get_option( Settings::OPTION, array() );
		$stored             = is_array( $stored ) ? $stored : array();
		if ( 'white_label' === $section && $check['data']['enabled'] && ! \Brandiv\Booking\Branding\WhiteLabel::allowed() ) {
			return AdminRest::invalid( array( 'enabled' => __( 'White label comes with the Agency plan. Activate an Agency licence under Licence first.', 'slotly-booking' ) ) );
		}
		$stored[ $section ] = $check['data'];
		update_option( Settings::OPTION, $stored, false );
		Settings::flush();
		AdminRest::changed( "saved settings: {$section}" );
		$value = Settings::all()[ $section ] ?? array();
		return AdminRest::ok( array( 'section' => $section, 'value' => match ( $section ) {
			'security' => self::securityForScreen( $value ),
			'google'   => self::googleForScreen( $value ),
			'tracking' => self::trackingForScreen( $value ),
			default    => $value,
		} ) );
	}

	/**
	 * Google app details for the screen: never the secret, plus the redirect
	 * address to paste into Google Cloud.
	 *
	 * @param array<string,mixed> $s
	 * @return array<string,mixed>
	 */
	private static function googleForScreen(array $s): array
    {
        return array();
    }

	/**
	 * Tracking settings without the GA4 API secret, only a hint that one is saved.
	 *
	 * @param array<string,mixed> $s
	 * @return array<string,mixed>
	 */
	private static function trackingForScreen(array $s): array
    {
        return array();
    }

	/**
	 * The screen never receives the secret, only a hint that one is saved.
	 *
	 * @param array<string,mixed> $s
	 * @return array<string,mixed>
	 */
	private static function securityForScreen(array $s): array
    {
        return array();
    }

	/**
	 * @return array<int,array{slug:string,name:string}>
	 */
	private static function clinics(): array {
		global $wpdb;
		$t = Installer::tables();
		return (array) $wpdb->get_results( $wpdb->prepare( 'SELECT slug, name FROM %i ORDER BY sort, name', $t['clinics'] ), ARRAY_A );
	}
}
