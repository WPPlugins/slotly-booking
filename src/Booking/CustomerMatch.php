<?php

declare(strict_types=1);

namespace Brandiv\Booking\Booking;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Decides whether an online booking belongs to an existing customer record.
 *
 * Matching on email alone would let anyone who knows a patient's email
 * rewrite that patient's name, mobile and date of birth. A record is only
 * reused when the name matches too, and the date of birth does not conflict.
 * Pure PHP (no WordPress), unit tested.
 */
final class CustomerMatch {
	/**
	 * @param array{first_name:string,last_name:string,dob:?string} $typed
	 */
	public static function same( string $first, string $last, ?string $dob, array $typed ): bool {
		if ( self::norm( $first ) !== self::norm( $typed['first_name'] ) || self::norm( $last ) !== self::norm( $typed['last_name'] ) ) {
			return false;
		}
		$stored = $dob && '0000-00-00' !== $dob ? $dob : null;
		return null === $stored || null === $typed['dob'] || $stored === $typed['dob'];
	}

	/**
	 * What an online booking may change on a matched record: a missing date of
	 * birth, and marketing consent only ever switched on here (switching off
	 * happens through unsubscribe). Never the stored mobile: whoever knows an
	 * email and a name could otherwise change it. See phoneGiven().
	 *
	 * @param array{dob:?string,marketing_ok:int} $typed
	 * @return array<string,mixed>
	 */
	public static function updates( ?string $storedDob, int $storedMarketing, array $typed ): array {
		$out = array();
		if ( ( ! $storedDob || '0000-00-00' === $storedDob ) && $typed['dob'] ) {
			$out['dob'] = $typed['dob'];
		}
		if ( 1 === $typed['marketing_ok'] && 1 !== $storedMarketing ) {
			$out['marketing_ok'] = 1;
		}
		return $out;
	}

	/**
	 * The mobile typed on the form when it differs from the stored one, so it can
	 * go in the booking's history for staff to check, or null when it is the same.
	 */
	public static function phoneGiven( string $stored, string $typed ): ?string {
		$digits = static fn( string $p ) => preg_replace( '/\D+/', '', $p ) ?? '';
		return '' !== $digits( $typed ) && $digits( $typed ) !== $digits( $stored ) ? $typed : null;
	}

	private static function norm( string $s ): string {
		return preg_replace( '/\s+/', ' ', mb_strtolower( trim( $s ) ) ) ?? '';
	}
}
