<?php

declare(strict_types=1);

namespace Brandiv\Booking\Rest\Admin;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Admin\Input\RotaInput;
use Brandiv\Booking\Data\WpdbSource;
use Brandiv\Booking\Installer;
use Brandiv\Booking\Plugin;
use Brandiv\Booking\Settings\Settings;
use DateTimeImmutable;
use DateTimeZone;
use WP_Error;
use WP_REST_Request;
use WP_REST_Response;

/**
 * Clinics, clinicians, sessions (weekly rota and date changes) and closures.
 *
 * History rule: a weekly session that has already run is ended (valid_to set
 * to yesterday), not deleted, so past rotas stay explainable. Past date
 * changes and past closures cannot be removed.
 */
final class RotaRoutes {
	private const CAP = 'bdvb_manage_settings';

	public static function register(): void {
		AdminRest::route( 'rota', 'GET', array( self::class, 'rota' ), self::CAP );
		AdminRest::route( 'clinics', 'GET', array( self::class, 'clinics' ), self::CAP );
		AdminRest::route( 'clinics', 'POST', array( self::class, 'saveClinic' ), self::CAP );
		AdminRest::route( 'clinics/(?P<id>\d+)', 'PUT', array( self::class, 'saveClinic' ), self::CAP );
		AdminRest::route( 'clinicians', 'POST', array( self::class, 'saveClinician' ), self::CAP );
		AdminRest::route( 'clinicians/(?P<id>\d+)', 'PUT', array( self::class, 'saveClinician' ), self::CAP );
		AdminRest::route( 'clinicians/(?P<id>\d+)', 'GET', array( self::class, 'clinician' ), self::CAP );
		// Delete something added by mistake (never used); anything used is switched off instead.
		AdminRest::route( '(?P<kind>clinicians|clinics)/(?P<id>\d+)/removal', 'GET', array( self::class, 'removal' ), self::CAP );
		AdminRest::route( '(?P<kind>clinicians|clinics)/(?P<id>\d+)', 'DELETE', array( self::class, 'remove' ), self::CAP );
		AdminRest::route( 'sessions', 'POST', array( self::class, 'saveSession' ), self::CAP );
		AdminRest::route( 'sessions/(?P<id>\d+)', 'PUT', array( self::class, 'saveSession' ), self::CAP );
		AdminRest::route( 'sessions/(?P<id>\d+)', 'DELETE', array( self::class, 'removeSession' ), self::CAP );
		AdminRest::route( 'sessions/(?P<id>\d+)/bookings', 'GET', array( self::class, 'sessionBookings' ), self::CAP );
		AdminRest::route( 'closures', 'POST', array( self::class, 'saveClosure' ), self::CAP );
		AdminRest::route( 'closures/(?P<id>\d+)', 'DELETE', array( self::class, 'removeClosure' ), self::CAP );
	}

	private static function today(): string {
		return ( new DateTimeImmutable( 'now', Settings::rules()->tz() ) )->format( 'Y-m-d' );
	}

	public static function rota(): WP_REST_Response {
		global $wpdb;
		$t     = Installer::tables();
		$today = self::today();
		$sessions = $wpdb->get_results(
			$wpdb->prepare(
				'SELECT * FROM %i
				 WHERE (on_date IS NULL AND (valid_to IS NULL OR valid_to >= %s)) OR on_date >= %s
				 ORDER BY on_date, weekday, start_time',
				$t['sessions'],
				$today,
				$today
			),
			ARRAY_A
		);
		$links    = $wpdb->get_results( $wpdb->prepare( 'SELECT session_id, service_id FROM %i', $t['session_services'] ), ARRAY_A );
		$closures = $wpdb->get_results( $wpdb->prepare( 'SELECT * FROM %i WHERE date_to >= %s ORDER BY date_from', $t['closures'], $today ), ARRAY_A );
		$people   = $wpdb->get_results( $wpdb->prepare( 'SELECT id, name, slug, email, phone, title, specialism, photo_id, notes, all_services, active FROM %i ORDER BY name', $t['clinicians'] ), ARRAY_A );
		$handles  = array();
		foreach ( (array) $wpdb->get_results( $wpdb->prepare( 'SELECT clinician_id, service_id FROM %i', $t['clinician_services'] ), ARRAY_A ) as $l ) {
			$handles[ (int) $l['clinician_id'] ][] = (int) $l['service_id'];
		}
		foreach ( $people as &$p ) {
			$p['services']  = (int) $p['all_services'] ? 'all' : ( $handles[ (int) $p['id'] ] ?? array() );
			$p['photo_id']  = $p['photo_id'] ? (int) $p['photo_id'] : null;
			$p['photo_url'] = $p['photo_id'] ? (string) wp_get_attachment_image_url( $p['photo_id'], 'thumbnail' ) : '';
			unset( $p['all_services'] );
		}
		unset( $p );
		$clinics  = $wpdb->get_results( $wpdb->prepare( 'SELECT id, name, slug, status FROM %i ORDER BY sort, name', $t['clinics'] ), ARRAY_A );
		$services = $wpdb->get_results( $wpdb->prepare( 'SELECT id, name, slug, category_id, active FROM %i ORDER BY sort, name', $t['services'] ), ARRAY_A );
		$cats     = $wpdb->get_results( $wpdb->prepare( 'SELECT id, name, slug FROM %i ORDER BY sort, name', $t['categories'] ), ARRAY_A );

		$map = array();
		foreach ( $links as $l ) {
			$map[ (int) $l['session_id'] ][] = (int) $l['service_id'];
		}
		$toInt = static fn( array $rows, array $keys ) => array_map(
			static function ( $r ) use ( $keys ) {
				foreach ( $keys as $k ) {
					$r[ $k ] = null === $r[ $k ] ? null : (int) $r[ $k ];
				}
				return $r;
			},
			$rows
		);

		return AdminRest::ok(
			array(
				'today'      => $today,
				'clinicians' => $toInt( $people, array( 'id', 'active' ) ),
				'clinics'    => $toInt( $clinics, array( 'id' ) ),
				'services'   => $toInt( $services, array( 'id', 'category_id', 'active' ) ),
				'categories' => $toInt( $cats, array( 'id' ) ),
				'sessions'   => array_map(
					static fn( $s ) => array(
						'id'           => (int) $s['id'],
						'clinician_id' => (int) $s['clinician_id'],
						'clinic_id'    => (int) $s['clinic_id'],
						'kind'         => null === $s['on_date'] ? 'weekly' : 'date',
						'weekday'      => null === $s['weekday'] ? null : (int) $s['weekday'],
						'on_date'      => $s['on_date'],
						'start'        => substr( (string) $s['start_time'], 0, 5 ),
						'end'          => substr( (string) $s['end_time'], 0, 5 ),
						'services'     => (int) $s['all_services'] ? 'all' : ( $map[ (int) $s['id'] ] ?? array() ),
						'slot_min'     => null === $s['slot_min'] ? null : (int) $s['slot_min'],
						'valid_from'   => $s['valid_from'],
						'valid_to'     => $s['valid_to'],
					),
					$sessions
				),
				'closures'   => $toInt( $closures, array( 'id', 'clinician_id', 'clinic_id' ) ),
				'slot_step'  => Settings::rules()->slotStepMin,
			)
		);
	}

	public static function clinics(): WP_REST_Response {
		global $wpdb;
		$t      = Installer::tables();
		$engine = Plugin::freshEngine();
		[ $first ] = $engine->window();
		$until  = ( new DateTimeImmutable( $first ) )->modify( '+13 days' )->format( 'Y-m-d' );
		$rows   = $wpdb->get_results( $wpdb->prepare( 'SELECT * FROM %i ORDER BY sort, name', $t['clinics'] ), ARRAY_A );
		$recent = $wpdb->get_results( $wpdb->prepare( "SELECT clinic_id, COUNT(*) n FROM %i WHERE status = 'confirmed' AND created_at >= NOW() - INTERVAL 30 DAY GROUP BY clinic_id", $t['bookings'] ), ARRAY_A );
		$recentMap = array_column( $recent, 'n', 'clinic_id' );

		// Days in the next 14 with at least one session (any service), from the engine's own rules.
		$source   = $engine->source();
		$sessions = $source->sessions();
		$out      = array();
		foreach ( $rows as $c ) {
			$id   = (int) $c['id'];
			$days = 0;
			for ( $d = new DateTimeImmutable( $first ); $d->format( 'Y-m-d' ) <= $until; $d = $d->modify( '+1 day' ) ) {
				$date = $d->format( 'Y-m-d' );
				foreach ( $sessions as $s ) {
					if ( $s->clinicId !== $id ) {
						continue;
					}
					if ( $s->isDated() ? $s->date === $date : ( $s->weekday === (int) $d->format( 'N' ) && $s->validOn( $date ) ) ) {
						++$days;
						break;
					}
				}
			}
			$out[] = array(
				'id'           => $id,
				'name'         => $c['name'],
				'slug'         => $c['slug'],
				'address'      => (string) $c['address'],
				'postcode'     => (string) $c['postcode'],
				'maps_url'     => (string) ( $c['maps_url'] ?? '' ),
				'lat'          => null === $c['lat'] ? null : (float) $c['lat'],
				'lng'          => null === $c['lng'] ? null : (float) $c['lng'],
				'phone'        => (string) $c['phone'],
				'notes'        => (string) $c['notes'],
				'status'       => $c['status'],
				'days_14'      => $days,
				'bookings_30d' => (int) ( $recentMap[ $id ] ?? 0 ),
			);
		}
		return AdminRest::ok( array( 'clinics' => $out ) );
	}

	public static function saveClinic( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		global $wpdb;
		$t  = Installer::tables();
		$id = isset( $request['id'] ) ? (int) $request['id'] : null;
		if ( $id && ! self::exists( $t['clinics'], $id ) ) {
			return AdminRest::notFound();
		}
		$slugs = array();
		foreach ( (array) $wpdb->get_results( $wpdb->prepare( 'SELECT id, slug FROM %i', $t['clinics'] ) ) as $r ) {
			$slugs[ (string) $r->slug ] = (int) $r->id;
		}
		$check = RotaInput::clinic( AdminRest::body( $request ), $slugs, $id );
		if ( $check['errors'] ) {
			return AdminRest::invalid( $check['errors'] );
		}
		$d               = $check['data'];
		$d['updated_at'] = gmdate( 'Y-m-d H:i:s' );
		if ( $id ) {
			$wpdb->update( $t['clinics'], $d, array( 'id' => $id ) );
		} else {
			$d['sort'] = 1 + (int) $wpdb->get_var( $wpdb->prepare( 'SELECT COALESCE(MAX(sort), 0) FROM %i', $t['clinics'] ) );
			$wpdb->insert( $t['clinics'], $d );
			$id = (int) $wpdb->insert_id;
		}
		AdminRest::changed( "saved clinic #{$id}" );
		return AdminRest::ok( array( 'id' => $id, 'slug' => $d['slug'] ) );
	}

	public static function saveClinician( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		global $wpdb;
		$t  = Installer::tables();
		$id = isset( $request['id'] ) ? (int) $request['id'] : null;
		if ( $id && ! self::exists( $t['clinicians'], $id ) ) {
			return AdminRest::notFound();
		}
		$services = array_map( 'intval', $wpdb->get_col( $wpdb->prepare( 'SELECT id FROM %i', $t['services'] ) ) );
		$check    = RotaInput::clinician( AdminRest::body( $request ), $services );
		if ( $check['errors'] ) {
			return AdminRest::invalid( $check['errors'] );
		}
		$d      = $check['data'];
		if ( null !== $d['photo_id'] && ! wp_attachment_is_image( $d['photo_id'] ) ) {
			return AdminRest::invalid( array( 'photo_id' => __( 'Choose an image from the media library.', 'slotly-booking' ) ) );
		}
		$linked = $d['service_ids'] ?? null;
		unset( $d['service_ids'] );
		if ( $id ) {
			$wpdb->update( $t['clinicians'], $d, array( 'id' => $id ) );
		} else {
			$wpdb->insert( $t['clinicians'], $d );
			$id = (int) $wpdb->insert_id;
			Installer::fillClinicianSlugs(); // the public slug used when patients choose who to see
		}
		if ( null !== $linked ) {
			$wpdb->delete( $t['clinician_services'], array( 'clinician_id' => $id ) );
			foreach ( $linked as $serviceId ) {
				$wpdb->insert( $t['clinician_services'], array( 'clinician_id' => $id, 'service_id' => $serviceId ) );
			}
		}
		AdminRest::changed( "saved clinician #{$id}" );
		return AdminRest::ok( array( 'id' => $id ) );
	}

	/**
	 * A clinician's profile extras: booking counts and the next appointments.
	 * The rota itself (sessions, days off) comes from GET rota.
	 */
	public static function clinician( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		global $wpdb;
		$t  = Installer::tables();
		$id = (int) $request['id'];
		if ( ! self::exists( $t['clinicians'], $id ) ) {
			return AdminRest::notFound();
		}
		$tz    = Settings::rules()->tz();
		$utc   = new DateTimeZone( 'UTC' );
		$now   = gmdate( 'Y-m-d H:i:s' );
		$week  = ( new DateTimeImmutable( 'today', $tz ) )->modify( '+7 days' )->setTimezone( $utc )->format( 'Y-m-d H:i:s' );
		$month = ( new DateTimeImmutable( 'first day of this month 00:00', $tz ) )->setTimezone( $utc )->format( 'Y-m-d H:i:s' );
		$stats = $wpdb->get_row(
			$wpdb->prepare(
				"SELECT SUM(start_utc >= %s AND start_utc < %s AND status IN ('confirmed','pending_payment')) next_7,
				        SUM(start_utc >= %s AND status IN ('confirmed','attended','no_show','pending_payment')) this_month,
				        SUM(start_utc >= %s AND status = 'attended') attended_month,
				        SUM(start_utc >= %s AND status = 'no_show') no_show_month
				 FROM %i WHERE clinician_id = %d",
				$now,
				$week,
				$month,
				$month,
				$month,
				$t['bookings'],
				$id
			),
			ARRAY_A
		);
		$next = $wpdb->get_results(
			$wpdb->prepare(
				"SELECT b.id, b.ref, b.start_utc, b.status, s.name service, c.name clinic
				 FROM %i b
				 LEFT JOIN %i s ON s.id = b.service_id
				 LEFT JOIN %i c ON c.id = b.clinic_id
				 WHERE b.clinician_id = %d AND b.start_utc >= %s AND b.status IN ('confirmed','pending_payment')
				 ORDER BY b.start_utc LIMIT 8",
				$t['bookings'],
				$t['services'],
				$t['clinics'],
				$id,
				$now
			),
			ARRAY_A
		);
		return AdminRest::ok(
			array(
				'stats' => array_map( 'intval', array_map( static fn( $v ) => $v ?? 0, (array) $stats ) ),
				'next'  => array_map(
					static fn( $b ) => array(
						'id'      => (int) $b['id'],
						'ref'     => $b['ref'],
						'start'   => ( new DateTimeImmutable( (string) $b['start_utc'], $utc ) )->setTimezone( $tz )->format( 'Y-m-d H:i' ),
						'status'  => $b['status'],
						'service' => (string) $b['service'],
						'clinic'  => (string) $b['clinic'],
					),
					(array) $next
				),
			)
		);
	}

	public static function saveSession( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		global $wpdb;
		$t  = Installer::tables();
		$id = isset( $request['id'] ) ? (int) $request['id'] : null;
		if ( $id && ! self::exists( $t['sessions'], $id ) ) {
			return AdminRest::notFound();
		}
		$clinicians = array_map( 'intval', $wpdb->get_col( $wpdb->prepare( 'SELECT id FROM %i', $t['clinicians'] ) ) );
		$clinics    = array_map( 'intval', $wpdb->get_col( $wpdb->prepare( 'SELECT id FROM %i', $t['clinics'] ) ) );
		$services   = array_map( 'intval', $wpdb->get_col( $wpdb->prepare( 'SELECT id FROM %i', $t['services'] ) ) );
		$existing = ( new WpdbSource( Settings::rules() ) )->sessions();
		$body     = AdminRest::body( $request );
		// A new weekly session starts today unless told otherwise. Without this it would
		// count as running "forever" and clash with stopped sessions kept as history.
		if ( ! $id && 'date' !== ( $body['kind'] ?? 'weekly' ) && empty( $body['valid_from'] ) ) {
			$body['valid_from'] = self::today();
		}
		$check = RotaInput::session( $body, $clinicians, $clinics, $services, $existing, $id );
		if ( $check['errors'] ) {
			return AdminRest::invalid( $check['errors'] );
		}
		$d       = $check['data'];
		$linked  = $d['service_ids'];
		unset( $d['service_ids'] );
		$d['updated_at'] = gmdate( 'Y-m-d H:i:s' );
		if ( $id ) {
			$wpdb->update( $t['sessions'], $d, array( 'id' => $id ) );
		} else {
			$wpdb->insert( $t['sessions'], $d );
			$id = (int) $wpdb->insert_id;
		}
		$wpdb->delete( $t['session_services'], array( 'session_id' => $id ) );
		foreach ( $linked as $serviceId ) {
			$wpdb->insert( $t['session_services'], array( 'session_id' => $id, 'service_id' => $serviceId ) );
		}
		AdminRest::changed( "saved session #{$id}" );
		return AdminRest::ok( array( 'id' => $id ) );
	}

	/**
	 * Upcoming bookings that sit on this session (same clinician, clinic, day and
	 * hours), so staff know whom to call before they stop or remove it.
	 * Bookings themselves are never changed by a rota change.
	 */
	public static function sessionBookings( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		global $wpdb;
		$t = Installer::tables();
		$s = $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM %i WHERE id = %d', $t['sessions'], (int) $request['id'] ) );
		if ( ! $s ) {
			return AdminRest::notFound();
		}
		$tz = Settings::rules()->tz();
		$rows  = $wpdb->get_results( $wpdb->prepare( "SELECT ref, start_utc FROM %i WHERE clinician_id = %d AND clinic_id = %d AND status IN ('confirmed','pending_payment') AND start_utc >= %s ORDER BY start_utc LIMIT 2000", $t['bookings'], (int) $s->clinician_id, (int) $s->clinic_id, gmdate( 'Y-m-d H:i:s' ) ) );
		$found = array();
		foreach ( (array) $rows as $r ) {
			$local = ( new DateTimeImmutable( $r->start_utc, new DateTimeZone( 'UTC' ) ) )->setTimezone( $tz );
			$date  = $local->format( 'Y-m-d' );
			$time  = $local->format( 'H:i:s' );
			if ( $time < (string) $s->start_time || $time >= (string) $s->end_time ) {
				continue;
			}
			if ( null !== $s->on_date ? $date !== $s->on_date : ( (int) $local->format( 'N' ) !== (int) $s->weekday || ( $s->valid_from && $date < $s->valid_from ) || ( $s->valid_to && $date > $s->valid_to ) ) ) {
				continue;
			}
			$found[] = array( 'ref' => $r->ref, 'when' => wp_date( 'D j M, H:i', $local->getTimestamp(), $tz ) );
		}
		return AdminRest::ok( array( 'count' => count( $found ), 'bookings' => array_slice( $found, 0, 10 ) ) );
	}

	public static function removeSession( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		global $wpdb;
		$t     = Installer::tables();
		$id    = (int) $request['id'];
		$today = self::today();
		$s = $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM %i WHERE id = %d', $t['sessions'], $id ) );
		if ( ! $s ) {
			return AdminRest::notFound();
		}
		if ( null !== $s->on_date ) {
			if ( $s->on_date < $today ) {
				return AdminRest::conflict( __( 'Past date changes are kept as history and cannot be removed.', 'slotly-booking' ) );
			}
			$wpdb->delete( $t['session_services'], array( 'session_id' => $id ) );
			$wpdb->delete( $t['sessions'], array( 'id' => $id ) );
			AdminRest::changed( "removed date change #{$id}" );
			return AdminRest::ok( array( 'result' => 'removed' ) );
		}
		$started = null === $s->valid_from || $s->valid_from < $today;
		if ( $started ) {
			$yesterday = ( new DateTimeImmutable( $today ) )->modify( '-1 day' )->format( 'Y-m-d' );
			$wpdb->update( $t['sessions'], array( 'valid_to' => $yesterday, 'updated_at' => gmdate( 'Y-m-d H:i:s' ) ), array( 'id' => $id ) );
			AdminRest::changed( "ended weekly session #{$id}" );
			return AdminRest::ok( array( 'result' => 'ended' ) );
		}
		$wpdb->delete( $t['session_services'], array( 'session_id' => $id ) );
		$wpdb->delete( $t['sessions'], array( 'id' => $id ) );
		AdminRest::changed( "removed future weekly session #{$id}" );
		return AdminRest::ok( array( 'result' => 'removed' ) );
	}

	public static function saveClosure( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		global $wpdb;
		$t = Installer::tables();
		$clinicians = array_map( 'intval', $wpdb->get_col( $wpdb->prepare( 'SELECT id FROM %i', $t['clinicians'] ) ) );
		$clinics    = array_map( 'intval', $wpdb->get_col( $wpdb->prepare( 'SELECT id FROM %i', $t['clinics'] ) ) );
		$check = RotaInput::closure( AdminRest::body( $request ), $clinicians, $clinics );
		if ( $check['errors'] ) {
			return AdminRest::invalid( $check['errors'] );
		}
		$wpdb->insert( $t['closures'], $check['data'] );
		$id = (int) $wpdb->insert_id;
		AdminRest::changed( "added closure #{$id}" );
		return AdminRest::ok( array( 'id' => $id ) );
	}

	public static function removeClosure( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		global $wpdb;
		$t = Installer::tables();
		$id = (int) $request['id'];
		$c = $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM %i WHERE id = %d', $t['closures'], $id ) );
		if ( ! $c ) {
			return AdminRest::notFound();
		}
		if ( $c->date_from < self::today() ) {
			return AdminRest::conflict( __( 'Closures that have started are kept as history and cannot be removed.', 'slotly-booking' ) );
		}
		$wpdb->delete( $t['closures'], array( 'id' => $id ) );
		AdminRest::changed( "removed closure #{$id}" );
		return AdminRest::ok( array( 'result' => 'removed' ) );
	}

	/** Whether it can be deleted, and if not why (bookings, leads, amelia, calendar). */
	public static function removal( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$r = \Brandiv\Booking\Data\Remover::check( 'clinicians' === $request['kind'] ? 'clinician' : 'clinic', (int) $request['id'] );
		return null === $r ? AdminRest::notFound() : AdminRest::ok( $r );
	}

	public static function remove( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$kind = 'clinicians' === $request['kind'] ? 'clinician' : 'clinic';
		$id   = (int) $request['id'];
		$r    = \Brandiv\Booking\Data\Remover::delete( $kind, $id );
		if ( null === $r ) {
			return AdminRest::notFound();
		}
		if ( ! $r['ok'] ) {
			return new WP_Error( 'bdvb_in_use', __( 'This is in use, so it can only be switched off.', 'slotly-booking' ), array( 'status' => 409, 'reason' => $r['reason'] ) );
		}
		AdminRest::changed( "deleted unused {$kind} #{$id}" );
		return AdminRest::ok( array( 'deleted' => true ) );
	}

	private static function exists( string $table, int $id ): bool {
		global $wpdb;
		return (bool) $wpdb->get_var( $wpdb->prepare( 'SELECT id FROM %i WHERE id = %d', $table, $id ) );
	}
}
