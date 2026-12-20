<?php

declare(strict_types=1);

namespace Brandiv\Booking\Settings;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Brandiv\Booking\Domain\BookingRules;

/**
 * All client configuration lives in one option, merged over neutral defaults
 * (presets/default). Nothing client specific is hardcoded in PHP.
 */
final class Settings {
	public const OPTION = 'bdvb_settings';

	/** @var array<string,mixed>|null */
	private static ?array $cache = null;

	/**
	 * @return array<string,mixed>
	 */
	public static function all(): array {
		if ( null === self::$cache ) {
			$stored      = get_option( self::OPTION, array() );
			$stored      = is_array( $stored ) ? $stored : array();
			self::$cache = array_replace_recursive( Presets::settings( 'default' ), $stored );
			// Lists replace the default list instead of merging index by index.
			foreach ( self::LIST_PATHS as $path ) {
				$value = $stored;
				foreach ( $path as $key ) {
					if ( ! is_array( $value ) || ! array_key_exists( $key, $value ) ) {
						continue 2;
					}
					$value = $value[ $key ];
				}
				$ref = &self::$cache;
				foreach ( $path as $key ) {
					$ref = &$ref[ $key ];
				}
				$ref = $value;
				unset( $ref );
			}
		}
		return self::$cache;
	}

	private const LIST_PATHS = array(
		array( 'branding', 'gradient', 'stops' ),
		array( 'production_hosts' ),
		array( 'auto_clinic', 'params' ),
		array( 'auto_clinic', 'keyword_params' ),
		array( 'auto_clinic', 'geo_params' ),
		array( 'auto_clinic', 'campaign_params' ),
		array( 'recovery', 'steps_minutes' ),
		array( 'reminders', 'before_minutes' ),
		array( 'embed', 'rules' ),
		array( 'business', 'trust' ),
		array( 'checkout', 'cash_codes' ),
	);

	public static function get( string $path, mixed $default = null ): mixed {
		$value = self::all();
		foreach ( explode( '.', $path ) as $key ) {
			if ( ! is_array( $value ) || ! array_key_exists( $key, $value ) ) {
				return $default;
			}
			$value = $value[ $key ];
		}
		return $value;
	}

	public static function timezone(): string {
		$tz = (string) self::get( 'business.timezone', '' );
		if ( '' === $tz || ! in_array( $tz, timezone_identifiers_list(), true ) ) {
			$tz = wp_timezone_string();
		}
		return in_array( $tz, timezone_identifiers_list(), true ) ? $tz : 'UTC';
	}

	public static function rules(): BookingRules {
		return BookingRules::fromArray( (array) self::get( 'rules', array() ), self::timezone() );
	}

	/**
	 * @return string[]
	 */
	public static function productionHosts(): array {
		return array_values( array_filter( array_map( 'strval', (array) self::get( 'production_hosts', array() ) ) ) );
	}

	/**
	 * Replaces stored settings with a preset (over defaults).
	 */
	public static function applyPreset( string $name ): void {
		update_option( self::OPTION, Presets::settings( $name ), false );
		self::$cache = null;
	}

	public static function flush(): void {
		self::$cache = null;
		Terminology::flush();
	}
}
