<?php

declare(strict_types=1);

namespace Brandiv\Booking\Engine;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Brandiv\Booking\Domain\Session;

/**
 * What each clinic offers from the rota: the weekdays it has weekly sessions,
 * the next dates of its one-off (dated) sessions, and the services those
 * sessions offer (null = every service). A clinic that only opens on set dates
 * (no weekly sessions) is still covered. Pure.
 */
final class Coverage {
	/** How many upcoming dated sessions to list per clinic. */
	public const DATES = 3;

	/**
	 * @param Session[] $sessions
	 * @return array<int,array{days:int[],dates:string[],services:int[]|null}>
	 */
	public static function byClinic( array $sessions, string $today ): array {
		$out = array();
		foreach ( $sessions as $s ) {
			if ( $s->isDated() ? (string) $s->date < $today : ( null !== $s->validTo && $s->validTo < $today ) ) {
				continue;
			}
			$c = &$out[ $s->clinicId ];
			$c ??= array( 'days' => array(), 'dates' => array(), 'services' => array() );
			if ( $s->isDated() ) {
				$c['dates'][] = (string) $s->date;
			} else {
				$c['days'][] = (int) $s->weekday;
			}
			if ( null === $s->serviceIds || null === $c['services'] ) {
				$c['services'] = null;
			} else {
				$c['services'] = array_merge( $c['services'], $s->serviceIds );
			}
			unset( $c );
		}
		foreach ( $out as &$c ) {
			$c['days'] = array_values( array_unique( $c['days'] ) );
			sort( $c['days'] );
			$c['dates'] = array_values( array_unique( $c['dates'] ) );
			sort( $c['dates'] );
			$c['dates'] = array_slice( $c['dates'], 0, self::DATES );
			if ( null !== $c['services'] ) {
				$c['services'] = array_values( array_unique( $c['services'] ) );
				sort( $c['services'] );
			}
		}
		return $out;
	}
}
