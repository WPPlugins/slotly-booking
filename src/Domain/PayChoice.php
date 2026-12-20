<?php

declare(strict_types=1);

namespace Brandiv\Booking\Domain;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * How a patient pays at checkout, beyond the service's own pay mode:
 * pay codes (for example PAY_CASH) that move the whole price to the clinic,
 * so staff can book someone who pays on the day. Pure PHP.
 */
final class PayChoice {
	public const MAX_CODES = 10;

	/** PAY_CASH, pay-cash and "pay cash" all match the same code. */
	public static function normalise( string $code ): string {
		return strtoupper( (string) preg_replace( '/[^A-Za-z0-9]/', '', $code ) );
	}

	/**
	 * Saved codes as typed (trimmed, upper case, no duplicates), up to MAX_CODES.
	 *
	 * @param mixed $codes list or comma/line separated text
	 * @return string[]
	 */
	public static function cleanCodes( mixed $codes ): array {
		$list = is_array( $codes ) ? $codes : preg_split( '/[\s,]+/', (string) $codes );
		$out  = array();
		$seen = array();
		foreach ( (array) $list as $c ) {
			if ( ! is_scalar( $c ) ) {
				continue;
			}
			$c = strtoupper( trim( (string) $c ) );
			$n = self::normalise( $c );
			if ( '' === $n || isset( $seen[ $n ] ) ) {
				continue;
			}
			$seen[ $n ] = true;
			$out[]      = $c;
		}
		return array_slice( $out, 0, self::MAX_CODES );
	}

	/** A code is 4 to 24 letters and numbers (dashes and underscores allowed). */
	public static function validCode( string $code ): bool {
		return (bool) preg_match( '/^[A-Z0-9][A-Z0-9_\-]{3,23}$/', $code );
	}

	/**
	 * @param string[] $codes
	 */
	public static function isCash( string $typed, array $codes ): bool {
		$n = self::normalise( $typed );
		if ( strlen( $n ) < 4 ) {
			return false;
		}
		foreach ( $codes as $c ) {
			if ( hash_equals( self::normalise( (string) $c ), $n ) ) {
				return true;
			}
		}
		return false;
	}

	/**
	 * Everything paid at the clinic, nothing now.
	 *
	 * @param array{now:int,clinic:int,total:int,addons:array<int,array<string,mixed>>} $price
	 * @return array{now:int,clinic:int,total:int,addons:array<int,array<string,mixed>>}
	 */
	public static function atClinic( array $price ): array {
		$price['clinic'] = $price['now'] + $price['clinic'];
		$price['now']    = 0;
		$price['total']  = $price['clinic'];
		$price['addons'] = array_map( static fn( array $a ) => array( 'pay_online' => false ) + $a, $price['addons'] );
		return $price;
	}
}
