<?php

declare(strict_types=1);

namespace Brandiv\Booking\Support;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Strips personal data from anything headed for a log or analytics payload.
 */
final class Redactor {
	private const PII_KEYS = array(
		'email', 'phone', 'mobile', 'tel', 'name', 'first_name', 'last_name', 'firstname', 'lastname',
		'full_name', 'dob', 'date_of_birth', 'birthday', 'address', 'postcode', 'notes', 'answers',
		'ip', 'ip_address', 'to', 'cc', 'bcc', 'reply_to',
	);

	/**
	 * @param array<mixed> $data
	 * @return array<mixed>
	 */
	public static function redact( array $data ): array {
		$out = array();
		foreach ( $data as $key => $value ) {
			$k = strtolower( (string) $key );
			if ( in_array( $k, self::PII_KEYS, true ) ) {
				$out[ $key ] = '[redacted]';
			} elseif ( is_array( $value ) ) {
				$out[ $key ] = self::redact( $value );
			} elseif ( is_string( $value ) ) {
				$out[ $key ] = self::scrubString( $value );
			} else {
				$out[ $key ] = $value;
			}
		}
		return $out;
	}

	/**
	 * Catches emails and UK phone numbers that slip into free text.
	 */
	public static function scrubString( string $value ): string {
		$value = (string) preg_replace( '/[A-Z0-9._%+\-]+@[A-Z0-9.\-]+\.[A-Z]{2,}/i', '[email]', $value );
		return (string) preg_replace( '/(?:\+44\s?7\d{3}|\b07\d{3})\s?\d{3}\s?\d{3}\b/', '[phone]', $value );
	}

	/**
	 * Stable, non-reversible reference for a recipient (for "was this sent twice" checks).
	 */
	public static function fingerprint( string $value ): string {
		return substr( hash( 'sha256', strtolower( trim( $value ) ) ), 0, 12 );
	}
}
