<?php

declare(strict_types=1);

namespace Brandiv\Booking\Support;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Phone numbers are stored as E.164 (+447700900123).
 * Mirrors assets/src/widget/lib/phone.js.
 */
final class Phone {
	public static function toE164( string $input, string $country = 'GB' ): ?string {
		$raw    = trim( $input );
		$digits = (string) preg_replace( '/\D/', '', $raw );
		if ( '' === $digits ) {
			return null;
		}

		$intl = null;
		if ( str_starts_with( $raw, '+' ) ) {
			$intl = $digits;
		} elseif ( str_starts_with( $digits, '00' ) ) {
			$intl = substr( $digits, 2 );
		}
		if ( null !== $intl ) {
			if ( str_starts_with( $intl, '44' ) ) {
				return self::ukMobile( substr( $intl, 2 ) );
			}
			return preg_match( '/^[1-9]\d{7,14}$/', $intl ) ? '+' . $intl : null;
		}

		if ( 'GB' === strtoupper( $country ) ) {
			if ( str_starts_with( $digits, '44' ) && 12 === strlen( $digits ) ) {
				return self::ukMobile( substr( $digits, 2 ) );
			}
			if ( str_starts_with( $digits, '0' ) ) {
				return self::ukMobile( substr( $digits, 1 ) );
			}
			return self::ukMobile( $digits );
		}

		return null;
	}

	/**
	 * $national without the leading 0, e.g. 7700900123.
	 */
	private static function ukMobile( string $national ): ?string {
		$national = ltrim( $national, '0' );
		return preg_match( '/^7\d{9}$/', $national ) ? '+44' . $national : null;
	}
}
