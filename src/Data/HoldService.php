<?php

declare(strict_types=1);

namespace Brandiv\Booking\Data;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Domain\Clinic;
use Brandiv\Booking\Domain\Service;
use Brandiv\Booking\Domain\Slot;
use Brandiv\Booking\Engine\SlotEngine;
use Brandiv\Booking\Engine\SystemClock;
use Brandiv\Booking\Installer;
use Brandiv\Booking\Settings\Settings;
use Brandiv\Booking\Support\Cache;
use DateTimeImmutable;
use DateTimeZone;

/**
 * Places a short hold on a slot while the visitor fills in details.
 * One live hold per visitor; a new hold replaces the old one.
 */
final class HoldService {
	/**
	 * $service is the service as booked (with its option applied, so its length is the option's).
	 * $clinicianId limits the hold to one person; null pools everyone as before.
	 *
	 * @return array{ok:true,slot:Slot,expires:DateTimeImmutable}|array{ok:false,alternatives:Slot[]}
	 */
	public static function place( string $visitor, Service $service, Clinic $clinic, DateTimeImmutable $start, ?int $clinicianId = null ): array {
		global $wpdb;
		$t   = Installer::tables();
		$utc = new DateTimeZone( 'UTC' );

		self::purgeExpired();
		$wpdb->delete( $t['holds'], array( 'visitor_id' => $visitor ) );

		// Fresh engine (no cache), ignoring this visitor's own hold.
		$rules  = Settings::rules();
		$engine = new SlotEngine( new WpdbSource( $rules, $visitor ), new SystemClock() );
		$date   = $start->setTimezone( $rules->tz() )->format( 'Y-m-d' );
		$match  = null;
		foreach ( $engine->slots( $service->id, $clinic->id, $date, $date, $service->durationMin, $clinicianId )[ $date ] ?? array() as $slot ) {
			if ( $slot->start->getTimestamp() === $start->getTimestamp() ) {
				$match = $slot;
				break;
			}
		}

		if ( null === $match ) {
			return array( 'ok' => false, 'alternatives' => self::alternatives( $engine, $service, $clinic, $start, 3, $clinicianId ) );
		}

		$startUtc = $match->start->setTimezone( $utc )->format( 'Y-m-d H:i:s' );
		$expires  = ( new DateTimeImmutable( 'now', $utc ) )->modify( '+' . $rules->holdMinutes . ' minutes' );
		$endUtc   = $match->end->setTimezone( $utc )->format( 'Y-m-d H:i:s' );
		$ok       = SlotGuard::run(
			$match->clinicianId,
			$startUtc,
			$endUtc,
			static function () use ( $wpdb, $t, $visitor, $service, $clinic, $match, $startUtc, $endUtc, $expires ) {
				$quiet = $wpdb->suppress_errors( true ); // a duplicate key is an expected race, not an error
				$ok    = $wpdb->insert(
					$t['holds'],
					array(
						'visitor_id'   => $visitor,
						'service_id'   => $service->id,
						'clinic_id'    => $clinic->id,
						'clinician_id' => $match->clinicianId,
						'start_utc'    => $startUtc,
						'end_utc'      => $endUtc,
						'expires_at'   => $expires->format( 'Y-m-d H:i:s' ),
						'hold_lock'    => $match->clinicianId . '|' . $startUtc,
					)
				);
				$wpdb->suppress_errors( $quiet );
				return false !== $ok;
			},
			null,
			$visitor
		);

		if ( true !== $ok ) {
			// Someone else got this time, or an overlapping one, a moment earlier.
			return array( 'ok' => false, 'alternatives' => self::alternatives( $engine, $service, $clinic, $start, 3, $clinicianId ) );
		}

		Cache::bump();
		return array( 'ok' => true, 'slot' => $match, 'expires' => $expires );
	}

	public static function release( string $visitor ): void {
		global $wpdb;
		$deleted = $wpdb->delete( Installer::tables()['holds'], array( 'visitor_id' => $visitor ) );
		if ( $deleted ) {
			Cache::bump();
		}
	}

	public static function purgeExpired(): void {
		global $wpdb;
		$t = Installer::tables();
		$wpdb->query( $wpdb->prepare( 'DELETE FROM %i WHERE expires_at <= %s', $t['holds'], gmdate( 'Y-m-d H:i:s' ) ) );
	}

	/**
	 * Three free times closest to the one that was wanted, at the same clinic.
	 *
	 * @return Slot[]
	 */
	public static function alternatives( SlotEngine $engine, Service $service, Clinic $clinic, DateTimeImmutable $wanted, int $count = 3, ?int $clinicianId = null ): array {
		[ $first, $last ] = $engine->window();
		$all              = array();
		foreach ( $engine->slots( $service->id, $clinic->id, $first, $last, $service->durationMin, $clinicianId ) as $slots ) {
			foreach ( $slots as $s ) {
				$all[] = $s;
			}
		}
		$target = $wanted->getTimestamp();
		usort( $all, static fn( Slot $a, Slot $b ) => abs( $a->start->getTimestamp() - $target ) <=> abs( $b->start->getTimestamp() - $target ) );
		$picked = array_slice( $all, 0, $count );
		usort( $picked, static fn( Slot $a, Slot $b ) => $a->start <=> $b->start );
		return $picked;
	}
}
