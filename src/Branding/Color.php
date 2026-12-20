<?php

declare(strict_types=1);

namespace Brandiv\Booking\Branding;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Colour helpers for the Branding settings screen (contrast warnings,
 * suggested accessible shades).
 */
final class Color {
	public static function isHex( string $value ): bool {
		return 1 === preg_match( '/^#([0-9a-f]{3}|[0-9a-f]{6})$/i', $value );
	}

	public static function normalise( string $hex ): string {
		$hex = ltrim( strtoupper( trim( $hex ) ), '#' );
		if ( 3 === strlen( $hex ) ) {
			$hex = $hex[0] . $hex[0] . $hex[1] . $hex[1] . $hex[2] . $hex[2];
		}
		return '#' . $hex;
	}

	public static function luminance( string $hex ): float {
		$hex = ltrim( self::normalise( $hex ), '#' );
		$rgb = array_map( static fn( $c ) => hexdec( $c ) / 255, str_split( $hex, 2 ) );
		$lin = array_map( static fn( $c ) => $c <= 0.03928 ? $c / 12.92 : ( ( $c + 0.055 ) / 1.055 ) ** 2.4, $rgb );
		return 0.2126 * $lin[0] + 0.7152 * $lin[1] + 0.0722 * $lin[2];
	}

	public static function contrast( string $a, string $b ): float {
		$la = self::luminance( $a );
		$lb = self::luminance( $b );
		return ( max( $la, $lb ) + 0.05 ) / ( min( $la, $lb ) + 0.05 );
	}

	/**
	 * Darkens $hex in small steps until it reaches $ratio against $against.
	 * Returns the original colour when it already passes.
	 */
	public static function accessibleShade( string $hex, string $against = '#FFFFFF', float $ratio = 4.5 ): string {
		$hex = self::normalise( $hex );
		if ( self::contrast( $hex, $against ) >= $ratio ) {
			return $hex;
		}
		$rgb = array_map( 'hexdec', str_split( ltrim( $hex, '#' ), 2 ) );
		for ( $i = 1; $i <= 100; $i++ ) {
			$factor = 1 - $i / 100;
			$shade  = '#' . implode( '', array_map( static fn( $c ) => sprintf( '%02X', (int) round( $c * $factor ) ), $rgb ) );
			if ( self::contrast( $shade, $against ) >= $ratio ) {
				return $shade;
			}
		}
		return '#000000';
	}
}
