<?php

declare(strict_types=1);

namespace Brandiv\Booking\Domain;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use DateTimeImmutable;

/**
 * One person's visit in a group booking: their services back to back with the
 * same clinician, then any add-on time (an add-on that is another service, such
 * as a blood test, runs at the end). Each service becomes its own booking.
 */
final class VisitPlan {
	/** Most services one person can book in one visit. */
	public const MAX_SERVICES = 5;

	/** Most people the server accepts in one group booking (each form sets its own, up to this). */
	public const MAX_PEOPLE = 10;

	/**
	 * @param int[] $durations minutes per service, in order
	 */
	public static function length( array $durations, int $addonMinutes = 0 ): int {
		return array_sum( array_map( 'intval', $durations ) ) + max( 0, $addonMinutes );
	}

	/**
	 * Start and end of each service's booking. Add-on time lengthens the last one.
	 *
	 * @param int[] $durations minutes per service, in order
	 * @return array<int,array{0:DateTimeImmutable,1:DateTimeImmutable}>
	 */
	public static function segments( DateTimeImmutable $start, array $durations, int $addonMinutes = 0 ): array {
		$out  = array();
		$at   = $start;
		$last = count( $durations ) - 1;
		foreach ( array_values( $durations ) as $i => $min ) {
			$min   = (int) $min + ( $i === $last ? max( 0, $addonMinutes ) : 0 );
			$end   = $at->modify( '+' . $min . ' minutes' );
			$out[] = array( $at, $end );
			$at    = $end;
		}
		return $out;
	}

	/**
	 * The size a form allows: 1 (one person) up to MAX_PEOPLE.
	 */
	public static function people( mixed $value, int $default = 1 ): int {
		$n = is_numeric( $value ) ? (int) $value : $default;
		return max( 1, min( self::MAX_PEOPLE, $n ) );
	}

	/**
	 * Clean list of chosen service slugs: unique, at most MAX_SERVICES.
	 *
	 * @return string[]
	 */
	public static function slugs( mixed $value ): array {
		$out = array();
		foreach ( is_array( $value ) ? $value : array() as $v ) {
			if ( is_string( $v ) && preg_match( '/^[a-z0-9-]{1,100}$/', $v ) && ! in_array( $v, $out, true ) ) {
				$out[] = $v;
			}
		}
		return array_slice( $out, 0, self::MAX_SERVICES );
	}
}
