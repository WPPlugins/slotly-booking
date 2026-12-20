<?php

declare(strict_types=1);

namespace Brandiv\Booking\Engine;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Brandiv\Booking\Domain\Slot;

/**
 * Seats a group at the same time: each person's visit needs its own clinician,
 * all starting together. Pure: works on the free (clinician, time) lists the
 * engine finds for each visit (SlotEngine::visitFree).
 */
final class Party {
	/**
	 * Times when everyone can start together, with who sees whom.
	 *
	 * @param array<int,array<string,Slot[]>> $perVisit visit index => date => free slots (not pooled)
	 * @return array<string,array<int,array<int,Slot>>> date => list (time order) of seatings, each visit index => slot
	 */
	public static function together( array $perVisit ): array {
		if ( ! $perVisit ) {
			return array();
		}
		$visits = array_keys( $perVisit );
		$dates  = array_keys( $perVisit[ $visits[0] ] );
		foreach ( $visits as $v ) {
			$dates = array_values( array_intersect( $dates, array_keys( $perVisit[ $v ] ) ) );
		}
		sort( $dates );
		$out = array();
		foreach ( $dates as $date ) {
			// time => visit => clinicianId => slot (first found keeps it, as in the engine)
			$byTime = array();
			foreach ( $visits as $v ) {
				foreach ( $perVisit[ $v ][ $date ] as $slot ) {
					$byTime[ $slot->time() ][ $v ][ $slot->clinicianId ] ??= $slot;
				}
			}
			ksort( $byTime );
			foreach ( $byTime as $options ) {
				if ( count( $options ) !== count( $visits ) ) {
					continue;
				}
				$seat = self::seat( $visits, $options, 0, array() );
				if ( null !== $seat ) {
					$out[ $date ][] = $seat;
				}
			}
		}
		return $out;
	}

	/**
	 * Back-tracking match of visits to different clinicians (groups are small).
	 *
	 * @param int[]                          $visits
	 * @param array<int,array<int,Slot>>     $options visit => clinicianId => slot
	 * @param array<int,Slot>                $taken   visit => slot chosen so far
	 * @return array<int,Slot>|null
	 */
	private static function seat( array $visits, array $options, int $i, array $taken ): ?array {
		if ( $i === count( $visits ) ) {
			return $taken;
		}
		$used = array();
		foreach ( $taken as $slot ) {
			$used[ $slot->clinicianId ] = true;
		}
		foreach ( $options[ $visits[ $i ] ] as $clinicianId => $slot ) {
			if ( isset( $used[ $clinicianId ] ) ) {
				continue;
			}
			$found = self::seat( $visits, $options, $i + 1, $taken + array( $visits[ $i ] => $slot ) );
			if ( null !== $found ) {
				return $found;
			}
		}
		return null;
	}
}
