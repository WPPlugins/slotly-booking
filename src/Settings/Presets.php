<?php

declare(strict_types=1);

namespace Brandiv\Booking\Settings;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use InvalidArgumentException;

/**
 * Finds presets. Client presets (a client folder) are excluded from release zips
 * via .distignore; they can also live in wp-content/bdvb-presets/<name>/.
 */
final class Presets {
	public static function dir( string $name ): string {
		if ( ! preg_match( '/^[a-z0-9][a-z0-9_-]{0,40}$/', $name ) ) {
			throw new InvalidArgumentException( 'Preset names use lower case letters, numbers, dashes and underscores.' );
		}
		$candidates = array();
		if ( defined( 'WP_CONTENT_DIR' ) ) {
			$candidates[] = WP_CONTENT_DIR . '/bdvb-presets/' . $name;
		}
		$candidates[] = dirname( __DIR__, 2 ) . '/presets/' . $name;
		foreach ( $candidates as $dir ) {
			if ( is_dir( $dir ) ) {
				return $dir;
			}
		}
		throw new InvalidArgumentException( esc_html( "Preset '{$name}' not found." ) );
	}

	/**
	 * @return array<string,mixed>
	 */
	public static function settings( string $name ): array {
		$file = self::dir( $name ) . '/preset.json';
		if ( ! is_readable( $file ) ) {
			throw new InvalidArgumentException( esc_html( "Preset '{$name}' has no preset.json." ) );
		}
		return json_decode( (string) file_get_contents( $file ), true, 32, JSON_THROW_ON_ERROR );
	}

	public static function seedFile( string $name ): string {
		return self::dir( $name ) . '/seed.json';
	}
}
