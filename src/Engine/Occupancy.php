<?php

declare(strict_types=1);

namespace Brandiv\Booking\Engine;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Brandiv\Booking\Domain\Closure;
use Brandiv\Booking\Domain\Session;

/**
 * How full the rota is: for each date and clinic, every slot of every
 * session marked free, booked or held (someone is paying). Pure, so it is
 * unit tested. A date change replaces a clinician's weekly sessions that day;
 * closures remove the day.
 */
final class Occupancy {
	/**
	 * @param Session[]                                                                      $sessions
	 * @param Closure[]                                                                      $closures
	 * @param array<int,array{clinician:int,date:string,start:string,end:string,state:string,ref?:string}> $busy local times H:i, ref = the booking
	 * @return array<string,array<int,array<int,array{time:string,clinician:int,state:string,ref:string}>>> [date][clinicId] => slots
	 */
	public static function build( array $sessions, array $closures, array $busy, string $from, string $to, int $step ): array {
		$out = array();
		for ( $d = new \DateTimeImmutable( $from ); $d->format( 'Y-m-d' ) <= $to; $d = $d->modify( '+1 day' ) ) {
			$date    = $d->format( 'Y-m-d' );
			$weekday = (int) $d->format( 'N' );
			$dated   = array();
			foreach ( $sessions as $s ) {
				if ( $s->isDated() && $s->date === $date ) {
					$dated[ $s->clinicianId ] = true;
				}
			}
			foreach ( $sessions as $s ) {
				$runs = $s->isDated() ? $s->date === $date : ( $s->weekday === $weekday && $s->validOn( $date ) && empty( $dated[ $s->clinicianId ] ) );
				if ( ! $runs ) {
					continue;
				}
				foreach ( $closures as $c ) {
					if ( $c->covers( $date, $s->clinicianId, $s->clinicId ) ) {
						continue 2;
					}
				}
				$len = max( 5, $s->slotMin ?? $step );
				for ( $m = self::min( $s->start ); $m + $len <= self::min( $s->end ); $m += $len ) {
					$state = 'free';
					$ref   = '';
					foreach ( $busy as $b ) {
						if ( $b['clinician'] === $s->clinicianId && $b['date'] === $date && self::min( $b['start'] ) < $m + $len && self::min( $b['end'] ) > $m ) {
							// The booking shown for this time: a confirmed one before one still being paid for.
							if ( '' === $ref || ( 'booked' === $b['state'] && 'booked' !== $state ) ) {
								$ref = $b['ref'] ?? '';
							}
							$state = 'booked' === $b['state'] ? 'booked' : ( 'free' === $state ? $b['state'] : $state );
						}
					}
					$out[ $date ][ $s->clinicId ][] = array(
						'time'      => sprintf( '%02d:%02d', intdiv( $m, 60 ), $m % 60 ),
						'clinician' => $s->clinicianId,
						'state'     => $state,
						'ref'       => $ref,
					);
				}
			}
			foreach ( $out[ $date ] ?? array() as $cid => $slots ) {
				usort( $out[ $date ][ $cid ], static fn( $a, $b ) => strcmp( $a['time'], $b['time'] ) ?: $a['clinician'] <=> $b['clinician'] );
			}
		}
		return $out;
	}

	/**
	 * Counts per state.
	 *
	 * @param array<int,array{state:string}> $slots
	 * @return array{total:int,booked:int,held:int,free:int}
	 */
	public static function count( array $slots ): array {
		$n = array( 'total' => count( $slots ), 'booked' => 0, 'held' => 0, 'free' => 0 );
		foreach ( $slots as $s ) {
			++$n[ $s['state'] ];
		}
		return $n;
	}

	private static function min( string $hhmm ): int {
		[ $h, $m ] = array_map( 'intval', explode( ':', $hhmm ) );
		return $h * 60 + $m;
	}
}
