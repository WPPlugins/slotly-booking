<?php

declare(strict_types=1);

namespace Brandiv\Booking\Admin\Input;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Brandiv\Booking\Domain\Session;

/**
 * Validates clinics, clinicians, sessions and closures. Pure PHP.
 */
final class RotaInput {
	/**
	 * @param array<string,mixed> $in
	 * @param array<string,int>   $slugs
	 * @return array{data:array<string,mixed>,errors:array<string,string>}
	 */
	public static function clinic( array $in, array $slugs, ?int $id = null ): array {
		$e    = array();
		$name = Clean::text( $in['name'] ?? '', 190 );
		if ( '' === $name ) {
			$e['name'] = __( 'Enter a clinic name.', 'slotly-booking' );
		}
		$status = (string) ( $in['status'] ?? 'open' );
		if ( ! in_array( $status, array( 'open', 'paused', 'closed' ), true ) ) {
			$e['status'] = __( 'Choose a status.', 'slotly-booking' );
		}
		$lat = self::coord( $in['lat'] ?? null, 90 );
		$lng = self::coord( $in['lng'] ?? null, 180 );
		if ( false === $lat ) {
			$e['lat'] = __( 'Latitude must be between -90 and 90.', 'slotly-booking' );
		}
		if ( false === $lng ) {
			$e['lng'] = __( 'Longitude must be between -180 and 180.', 'slotly-booking' );
		}
		$postcode = strtoupper( Clean::text( $in['postcode'] ?? '', 20 ) );
		$mapsUrl  = \Brandiv\Booking\Domain\Directions::clean( is_scalar( $in['maps_url'] ?? null ) ? (string) $in['maps_url'] : '' );
		if ( null === $mapsUrl ) {
			$e['maps_url'] = __( 'Paste the full link from Google Maps, starting https://', 'slotly-booking' );
		}

		return array(
			'data'   => array(
				'name'     => $name,
				'slug'     => Clean::uniqueSlug( Clean::slug( Clean::text( $in['slug'] ?? '', 100 ) ?: $name ), $slugs, $id ),
				'address'  => Clean::text( $in['address'] ?? '', 500 ),
				'postcode' => $postcode,
				'lat'      => false === $lat ? null : $lat,
				'lng'      => false === $lng ? null : $lng,
				'maps_url' => (string) $mapsUrl,
				'phone'    => Clean::text( $in['phone'] ?? '', 40 ),
				'notes'    => Clean::text( $in['notes'] ?? '', 2000 ),
				'status'   => $status,
			),
			'errors' => $e,
		);
	}

	/**
	 * @param array<string,mixed> $in
	 * @return array{data:array<string,mixed>,errors:array<string,string>}
	 */
	public static function clinician( array $in, ?array $serviceIds = null ): array {
		$name  = Clean::text( $in['name'] ?? '', 190 );
		$email = Clean::text( $in['email'] ?? '', 190 );
		$e     = array();
		if ( '' === $name ) {
			$e['name'] = __( 'Enter a name.', 'slotly-booking' );
		}
		if ( '' !== $email && ! filter_var( $email, FILTER_VALIDATE_EMAIL ) ) {
			$e['email'] = __( 'Enter a valid email address or leave it empty.', 'slotly-booking' );
		}
		$data = array(
			'name'   => $name,
			'email'  => '' === $email ? null : strtolower( $email ),
			'phone'  => Clean::text( $in['phone'] ?? '', 40 ) ?: null,
			'title'  => Clean::text( $in['title'] ?? '', 120 ) ?: null,
			// Shown to patients when they choose who to see ("Sports injuries, back pain").
			'specialism' => Clean::text( $in['specialism'] ?? '', 190 ) ?: null,
			'photo_id' => Clean::int( $in['photo_id'] ?? null ) ?: null,
			'notes'  => Clean::text( $in['notes'] ?? '', 2000 ) ?: null,
			'active' => Clean::bool( $in['active'] ?? true ) ? 1 : 0,
		);
		// Services this clinician handles: 'all', or a list. Only checked when sent.
		if ( null !== $serviceIds && array_key_exists( 'services', $in ) ) {
			$all                  = 'all' === $in['services'];
			$list                 = $all ? array() : array_values( array_intersect( Clean::ids( $in['services'] ?? array() ), $serviceIds ) );
			$data['all_services'] = $all ? 1 : 0;
			$data['service_ids']  = $list;
			if ( ! $all && ! $list ) {
				$e['services'] = __( 'Choose at least one service, or all services.', 'slotly-booking' );
			}
		}
		return array(
			'data'   => $data,
			'errors' => $e,
		);
	}

	/**
	 * A weekly session (weekday) or a date change (on_date).
	 *
	 * @param array<string,mixed> $in
	 * @param int[]               $clinicianIds
	 * @param int[]               $clinicIds
	 * @param int[]               $serviceIds
	 * @param Session[]           $existing sessions for overlap checks
	 * @return array{data:array<string,mixed>,errors:array<string,string>}
	 */
	public static function session( array $in, array $clinicianIds, array $clinicIds, array $serviceIds, array $existing, ?int $id = null ): array {
		$e         = array();
		$clinician = Clean::int( $in['clinician_id'] ?? null );
		$clinic    = Clean::int( $in['clinic_id'] ?? null );
		if ( null === $clinician || ! in_array( $clinician, $clinicianIds, true ) ) {
			$e['clinician_id'] = __( 'Choose who runs this session.', 'slotly-booking' );
		}
		if ( null === $clinic || ! in_array( $clinic, $clinicIds, true ) ) {
			$e['clinic_id'] = __( 'Choose a clinic.', 'slotly-booking' );
		}

		$date    = null;
		$weekday = null;
		if ( 'date' === ( $in['kind'] ?? 'weekly' ) ) {
			$date = Clean::date( $in['on_date'] ?? null );
			if ( null === $date ) {
				$e['on_date'] = __( 'Choose a date.', 'slotly-booking' );
			}
		} else {
			$weekday = Clean::int( $in['weekday'] ?? null );
			if ( null === $weekday || $weekday < 1 || $weekday > 7 ) {
				$e['weekday'] = __( 'Choose a day of the week.', 'slotly-booking' );
			}
		}

		$start = Clean::time( $in['start'] ?? null );
		$end   = Clean::time( $in['end'] ?? null );
		if ( null === $start ) {
			$e['start'] = __( 'Enter a start time like 09:00.', 'slotly-booking' );
		}
		if ( null === $end ) {
			$e['end'] = __( 'Enter an end time like 13:00.', 'slotly-booking' );
		} elseif ( null !== $start && $end <= $start ) {
			$e['end'] = __( 'The end time must be after the start time.', 'slotly-booking' );
		}

		$all  = 'all' === ( $in['services'] ?? 'all' );
		$list = $all ? array() : array_values( array_intersect( Clean::ids( $in['services'] ?? array() ), $serviceIds ) );
		if ( ! $all && ! $list ) {
			$e['services'] = __( 'Choose at least one service, or all services.', 'slotly-booking' );
		}

		$slot = Clean::int( $in['slot_min'] ?? null );
		if ( null !== $slot && ( $slot < 5 || $slot > 240 ) ) {
			$e['slot_min'] = __( 'Slot length must be between 5 and 240 minutes, or empty for the default.', 'slotly-booking' );
		}

		$from = Clean::date( $in['valid_from'] ?? null );
		$to   = Clean::date( $in['valid_to'] ?? null );
		if ( null !== $from && null !== $to && $to < $from ) {
			$e['valid_to'] = __( 'The end date must be after the start date.', 'slotly-booking' );
		}

		if ( ! $e ) {
			$candidate = new Session( $id ?? 0, (int) $clinician, (int) $clinic, $weekday, $date, (string) $start, (string) $end, $all ? null : $list, $slot, 1, $from, $to );
			$clash     = self::clash( $candidate, $existing );
			if ( $clash ) {
				/* translators: 1: start time of the other session, 2: its end time */
				$e['start'] = sprintf( __( 'This overlaps another session for the same clinician (%1$s to %2$s).', 'slotly-booking' ), $clash->start, $clash->end );
			}
		}

		return array(
			'data'   => array(
				'clinician_id' => (int) $clinician,
				'clinic_id'    => (int) $clinic,
				'weekday'      => $weekday,
				'on_date'      => $date,
				'start_time'   => $start . ':00',
				'end_time'     => $end . ':00',
				'all_services' => $all ? 1 : 0,
				'service_ids'  => $list,
				'slot_min'     => $slot,
				'valid_from'   => null === $date ? $from : null,
				'valid_to'     => null === $date ? $to : null,
			),
			'errors' => $e,
		);
	}

	/**
	 * The first existing session that would double book the same clinician.
	 * Weekly rows clash with weekly rows on the same weekday whose validity
	 * ranges overlap. Date rows clash with date rows on the same date. (A date
	 * row replaces the weekly rota for that day, so they never clash.)
	 *
	 * @param Session[] $existing
	 */
	public static function clash( Session $s, array $existing ): ?Session {
		foreach ( $existing as $o ) {
			if ( $o->id === $s->id || $o->clinicianId !== $s->clinicianId ) {
				continue;
			}
			if ( ! ( $s->start < $o->end && $o->start < $s->end ) ) {
				continue;
			}
			if ( $s->isDated() && $o->isDated() && $s->date === $o->date ) {
				return $o;
			}
			if ( ! $s->isDated() && ! $o->isDated() && $s->weekday === $o->weekday ) {
				$aFrom = $s->validFrom ?? '0000-00-00';
				$aTo   = $s->validTo ?? '9999-12-31';
				$bFrom = $o->validFrom ?? '0000-00-00';
				$bTo   = $o->validTo ?? '9999-12-31';
				if ( $aFrom <= $bTo && $bFrom <= $aTo ) {
					return $o;
				}
			}
		}
		return null;
	}

	/**
	 * @param array<string,mixed> $in
	 * @param int[]               $clinicianIds
	 * @param int[]               $clinicIds
	 * @return array{data:array<string,mixed>,errors:array<string,string>}
	 */
	public static function closure( array $in, array $clinicianIds, array $clinicIds ): array {
		$e         = array();
		$clinician = Clean::int( $in['clinician_id'] ?? null );
		$clinic    = Clean::int( $in['clinic_id'] ?? null );
		$clinician = $clinician && in_array( $clinician, $clinicianIds, true ) ? $clinician : null;
		$clinic    = $clinic && in_array( $clinic, $clinicIds, true ) ? $clinic : null;
		$from      = Clean::date( $in['date_from'] ?? null );
		$to        = Clean::date( $in['date_to'] ?? null ) ?? $from;
		if ( null === $from ) {
			$e['date_from'] = __( 'Choose the first day.', 'slotly-booking' );
		} elseif ( null !== $to && $to < $from ) {
			$e['date_to'] = __( 'The last day must be on or after the first day.', 'slotly-booking' );
		}
		return array(
			'data'   => array(
				'clinician_id' => $clinician,
				'clinic_id'    => $clinic,
				'date_from'    => $from,
				'date_to'      => $to,
				'reason'       => Clean::text( $in['reason'] ?? '', 190 ),
			),
			'errors' => $e,
		);
	}

	private static function coord( mixed $v, float $limit ): float|null|false {
		if ( null === $v || '' === $v ) {
			return null;
		}
		if ( ! is_numeric( $v ) ) {
			return false;
		}
		$f = (float) $v;
		return abs( $f ) <= $limit ? round( $f, 7 ) : false;
	}
}
