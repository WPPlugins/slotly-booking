<?php

declare(strict_types=1);

namespace Brandiv\Booking\Rest\Admin;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Data\WpdbSource;
use Brandiv\Booking\Engine\Occupancy;
use Brandiv\Booking\Installer;
use Brandiv\Booking\Settings\Settings;
use DateTimeImmutable;
use DateTimeZone;
use WP_REST_Request;
use WP_REST_Response;

/**
 * Availability board: day (every slot per clinic), week (per clinic per day)
 * and month (per day), each slot free, booked or held.
 */
final class AvailabilityRoutes {
	public static function register(): void {
		AdminRest::route( 'availability', 'GET', array( self::class, 'get' ), 'bdvb_manage_bookings' );
	}

	public static function get( WP_REST_Request $r ): WP_REST_Response {
		global $wpdb;
		$t     = Installer::tables();
		$tz    = Settings::rules()->tz();
		$utc   = new DateTimeZone( 'UTC' );
		$view  = in_array( $r->get_param( 'view' ), array( 'day', 'week', 'month' ), true ) ? (string) $r->get_param( 'view' ) : 'week';
		$date  = is_string( $r->get_param( 'date' ) ) && preg_match( '/^\d{4}-\d{2}-\d{2}$/', $r->get_param( 'date' ) ) ? $r->get_param( 'date' ) : ( new DateTimeImmutable( 'today', $tz ) )->format( 'Y-m-d' );
		$d     = new DateTimeImmutable( $date, $tz );
		[ $from, $to ] = match ( $view ) {
			'day'   => array( $date, $date ),
			'week'  => array( $d->modify( 'monday this week' )->format( 'Y-m-d' ), $d->modify( 'sunday this week' )->format( 'Y-m-d' ) ),
			default => array( $d->modify( 'first day of this month' )->format( 'Y-m-d' ), $d->modify( 'last day of this month' )->format( 'Y-m-d' ) ),
		};
		$clinic = (int) $r->get_param( 'clinic' );

		$src  = new WpdbSource( Settings::rules() );
		$busy = array();
		$s    = ( new DateTimeImmutable( $from . ' 00:00', $tz ) )->setTimezone( $utc )->format( 'Y-m-d H:i:s' );
		$e    = ( new DateTimeImmutable( $to . ' 00:00', $tz ) )->modify( '+1 day' )->setTimezone( $utc )->format( 'Y-m-d H:i:s' );
		$add  = static function ( $rows, string $state ) use ( &$busy, $tz, $utc ) {
			foreach ( (array) $rows as $b ) {
				$st     = ( new DateTimeImmutable( $b->start_utc, $utc ) )->setTimezone( $tz );
				$en     = ( new DateTimeImmutable( $b->end_utc, $utc ) )->setTimezone( $tz );
				$busy[] = array( 'clinician' => (int) $b->clinician_id, 'date' => $st->format( 'Y-m-d' ), 'start' => $st->format( 'H:i' ), 'end' => $en->format( 'H:i' ), 'state' => 'pending_payment' === ( $b->status ?? '' ) ? 'held' : $state, 'ref' => (string) ( $b->ref ?? '' ) );
			}
		};
		$add( $wpdb->get_results( $wpdb->prepare( "SELECT ref, clinician_id, start_utc, end_utc, status FROM %i WHERE status <> 'cancelled' AND start_utc < %s AND end_utc > %s", $t['bookings'], $e, $s ) ), 'booked' );
		$add( $wpdb->get_results( $wpdb->prepare( 'SELECT clinician_id, start_utc, end_utc FROM %i WHERE expires_at > %s AND start_utc < %s AND end_utc > %s', $t['holds'], gmdate( 'Y-m-d H:i:s' ), $e, $s ) ), 'held' );
		$clinics = array_map( static fn( $c ) => array( 'id' => (int) $c->id, 'name' => $c->name ), $wpdb->get_results( $wpdb->prepare( "SELECT id, name FROM %i WHERE status = 'open' ORDER BY sort, name", $t['clinics'] ) ) );
		$people  = array_column( (array) $wpdb->get_results( $wpdb->prepare( 'SELECT id, name FROM %i', $t['clinicians'] ), ARRAY_A ), 'name', 'id' );

		$grid = Occupancy::build( $src->sessions(), $src->closures(), $busy, $from, $to, Settings::rules()->slotStepMin );
		$days = array();
		for ( $x = new DateTimeImmutable( $from ); $x->format( 'Y-m-d' ) <= $to; $x = $x->modify( '+1 day' ) ) {
			$days[] = $x->format( 'Y-m-d' );
		}
		$out = array( 'view' => $view, 'date' => $date, 'from' => $from, 'to' => $to, 'days' => $days, 'today' => ( new DateTimeImmutable( 'today', $tz ) )->format( 'Y-m-d' ), 'clinics' => $clinics );
		$pick = static fn( array $byClinic ) => $clinic ? array_intersect_key( $byClinic, array( $clinic => 1 ) ) : $byClinic;

		if ( 'day' === $view ) {
			$rows = array();
			foreach ( $pick( $grid[ $date ] ?? array() ) as $cid => $slots ) {
				$rows[] = array(
					'clinic' => $cid,
					'slots'  => array_map( static fn( $sl ) => $sl + array( 'who' => (string) ( $people[ $sl['clinician'] ] ?? '' ) ), $slots ),
					'count'  => Occupancy::count( $slots ),
				);
			}
			$out['rows'] = $rows;
		} else {
			$cells = array();
			foreach ( $days as $day ) {
				foreach ( $pick( $grid[ $day ] ?? array() ) as $cid => $slots ) {
					$cells[ $cid ][ $day ] = Occupancy::count( $slots );
				}
			}
			$out['cells'] = $cells;
		}
		$all = array( 'total' => 0, 'booked' => 0, 'held' => 0, 'free' => 0 );
		foreach ( $days as $day ) {
			foreach ( $pick( $grid[ $day ] ?? array() ) as $slots ) {
				foreach ( Occupancy::count( $slots ) as $k => $v ) {
					$all[ $k ] += $v;
				}
			}
		}
		$out['totals'] = $all;
		return AdminRest::ok( $out );
	}
}
