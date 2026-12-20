<?php
declare(strict_types=1);

namespace Brandiv\Booking\Domain;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * When appointment reminders go: by default 2 days, 1 day and 2 hours before
 * the start, then no more. Pure, no WordPress.
 *
 * A booking keeps a count of the reminder points already used (stage). Each cron
 * run sends at most one email: the latest point that has passed, never two at
 * once. A point that had already passed when the person booked is skipped,
 * because they have just had the confirmation (booked tonight for tomorrow
 * morning: only the 2-hour reminder goes).
 */
final class ReminderPlan {

	/** Minutes before the start, largest first. */
	public const DEFAULT_MINUTES = array( 2880, 1440, 120 );

	/**
	 * Cleans a list of minutes: whole numbers from 30 minutes to 14 days,
	 * no repeats, largest first, up to 3. Empty gives the default.
	 *
	 * @param array<mixed> $minutes
	 * @return list<int>
	 */
	public static function points( array $minutes ): array {
		$out = array();
		foreach ( $minutes as $m ) {
			$m = (int) $m;
			if ( $m >= 30 && $m <= 20160 && ! in_array( $m, $out, true ) ) {
				$out[] = $m;
			}
		}
		rsort( $out );
		$out = array_slice( $out, 0, 3 );
		return $out ? $out : self::DEFAULT_MINUTES;
	}

	/**
	 * The stage to send now (1 = first point), or 0 for nothing.
	 *
	 * @param int       $start  appointment start, Unix time
	 * @param int       $booked when it was confirmed (or made), Unix time
	 * @param int       $now    Unix time
	 * @param int       $stage  points already used
	 * @param list<int> $points minutes before the start, largest first
	 */
	public static function due( int $start, int $booked, int $now, int $stage, array $points ): int {
		if ( $now >= $start ) {
			return 0;
		}
		$latest = 0;
		foreach ( $points as $k => $m ) {
			if ( $now >= $start - $m * 60 ) {
				$latest = $k + 1;
			}
		}
		if ( $latest <= $stage ) {
			return 0;
		}
		// Booked after this point had passed: they have just had the confirmation.
		if ( $booked >= $start - $points[ $latest - 1 ] * 60 ) {
			return 0;
		}
		return $latest;
	}

	/** How many points have already passed for a start time (used after a time change). */
	public static function passed( int $start, int $now, array $points ): int {
		$n = 0;
		foreach ( $points as $m ) {
			if ( $now >= $start - $m * 60 ) {
				++$n;
			}
		}
		return $n;
	}

	/** The furthest point, in seconds: how far ahead the cron needs to look. */
	public static function horizon( array $points ): int {
		return ( $points ? max( $points ) : 0 ) * 60;
	}
}
