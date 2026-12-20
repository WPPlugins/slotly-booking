<?php

declare(strict_types=1);

namespace Brandiv\Booking\Data;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Domain\BookingRules;
use Brandiv\Booking\Domain\BusyInterval;
use Brandiv\Booking\Domain\Category;
use Brandiv\Booking\Domain\Clinic;
use Brandiv\Booking\Domain\Clinician;
use Brandiv\Booking\Domain\Closure;
use Brandiv\Booking\Domain\Service;
use Brandiv\Booking\Domain\Session;
use Brandiv\Booking\Engine\ScheduleSource;
use Brandiv\Booking\Edition;
use Brandiv\Booking\Installer;
use DateTimeImmutable;
use DateTimeZone;

/**
 * Reads the bdvb_ tables into domain objects. Loads each table once per request.
 */
final class WpdbSource implements ScheduleSource {
	/** Booking statuses that do not hold a slot. */
	public const FREE_STATUSES = array( 'cancelled' );

	/** @var array<string,mixed> */
	private array $memo = array();

	/**
	 * @param string|null $ignoreVisitor this visitor's own hold does not count as busy
	 */
	public function __construct( private BookingRules $rules, private ?string $ignoreVisitor = null, private ?int $ignoreBooking = null ) {}

	public function rules(): BookingRules {
		return $this->rules;
	}

	public function categories(): array {
		return $this->memo['categories'] ??= $this->load(
			'categories',
			array( 'sort', 'name' ),
			static fn( $r ) => new Category( (int) $r->id, $r->slug, $r->name, (int) $r->sort )
		);
	}

	public function services(): array {
		return $this->memo['services'] ??= $this->load(
			'services',
			array( 'sort', 'name' ),
			static fn( $r ) => new Service(
				(int) $r->id,
				$r->slug,
				$r->name,
				(int) $r->category_id,
				(int) $r->duration_min,
				(int) $r->price_pence,
				(int) $r->deposit_pence,
				$r->pay_mode,
				(bool) $r->active,
				(bool) $r->show_on_form,
				(int) $r->sort,
				null !== $r->legacy_id ? (int) $r->legacy_id : null,
				(string) ( $r->what_to_bring ?? '' ),
			)
		);
	}

	public function clinics(): array {
		return $this->memo['clinics'] ??= $this->load(
			'clinics',
			array( 'sort', 'name' ),
			static fn( $r ) => new Clinic(
				(int) $r->id,
				$r->slug,
				$r->name,
				(string) $r->address,
				(string) $r->postcode,
				null !== $r->lat ? (float) $r->lat : null,
				null !== $r->lng ? (float) $r->lng : null,
				$r->status,
				(int) $r->sort,
				null !== $r->legacy_id ? (int) $r->legacy_id : null,
				(string) ( $r->maps_url ?? '' ),
			)
		);
	}

	public function clinicians(): array {
		if ( isset( $this->memo['clinicians'] ) ) {
			return $this->memo['clinicians'];
		}
		// Rows added by any path (seed, import, setup) get their public slug on first read.
		$filled = array();
		$map    = static fn( $r ) => new Clinician(
			(int) $r->id,
			$r->name,
			(bool) $r->active,
			null !== $r->legacy_id ? (int) $r->legacy_id : null,
			(string) ( $r->slug ?? '' ),
			(string) ( $r->title ?? '' ),
			(string) ( $r->specialism ?? '' ),
			! empty( $r->photo_id ) ? (int) $r->photo_id : null,
		);
		$list = $this->load( 'clinicians', array( 'id', 'id' ), $map );
		foreach ( $list as $c ) {
			if ( '' === $c->slug ) {
				$filled = Installer::fillClinicianSlugs();
				break;
			}
		}
		if ( $filled ) {
			$list = $this->load( 'clinicians', array( 'id', 'id' ), $map );
		}
		return $this->memo['clinicians'] = $list;
	}

	public function sessions(): array {
		if ( isset( $this->memo['sessions'] ) ) {
			return $this->memo['sessions'];
		}
		global $wpdb;
		$t = Installer::tables();

		$links = array();
		foreach ( (array) $wpdb->get_results( $wpdb->prepare( 'SELECT session_id, service_id FROM %i', $t['session_services'] ) ) as $row ) {
			$links[ (int) $row->session_id ][] = (int) $row->service_id;
		}

		// Clinicians limited to some services: their sessions only offer those.
		$limited = array();
		foreach ( (array) $wpdb->get_col( $wpdb->prepare( 'SELECT id FROM %i WHERE all_services = 0', $t['clinicians'] ) ) as $cid ) {
			$limited[ (int) $cid ] = array();
		}
		if ( $limited ) {
			foreach ( (array) $wpdb->get_results( $wpdb->prepare( 'SELECT clinician_id, service_id FROM %i', $t['clinician_services'] ) ) as $row ) {
				if ( isset( $limited[ (int) $row->clinician_id ] ) ) {
					$limited[ (int) $row->clinician_id ][] = (int) $row->service_id;
				}
			}
		}

		$out = array();
		foreach ( (array) $wpdb->get_results( $wpdb->prepare( 'SELECT * FROM %i ORDER BY id', $t['sessions'] ) ) as $r ) {
			$id    = (int) $r->id;
			$out[] = new Session(
				$id,
				(int) $r->clinician_id,
				(int) $r->clinic_id,
				null !== $r->weekday ? (int) $r->weekday : null,
				$r->on_date,
				substr( (string) $r->start_time, 0, 5 ),
				substr( (string) $r->end_time, 0, 5 ),
				Session::effectiveServices( (int) $r->all_services ? null : ( $links[ $id ] ?? array() ), $limited[ (int) $r->clinician_id ] ?? null ),
				null !== $r->slot_min ? (int) $r->slot_min : null,
				(int) $r->capacity,
				$r->valid_from,
				$r->valid_to,
			);
		}
		return $this->memo['sessions'] = $out;
	}

	public function closures(): array {
		if ( isset( $this->memo['closures'] ) ) {
			return $this->memo['closures'];
		}
		global $wpdb;
		$t   = Installer::tables();
		$out = array();
		foreach ( (array) $wpdb->get_results( $wpdb->prepare( 'SELECT * FROM %i ORDER BY id', $t['closures'] ) ) as $r ) {
			$out[] = new Closure(
				(int) $r->id,
				null !== $r->clinician_id ? (int) $r->clinician_id : null,
				null !== $r->clinic_id ? (int) $r->clinic_id : null,
				$r->date_from,
				$r->date_to,
				(string) $r->reason,
			);
		}
		return $this->memo['closures'] = $out;
	}

	public function busy( DateTimeImmutable $from, DateTimeImmutable $to ): array {
		global $wpdb;
		$t   = Installer::tables();
		$utc = new DateTimeZone( 'UTC' );

		$rows = $wpdb->get_results(
			$wpdb->prepare(
				'SELECT clinician_id, start_utc, end_utc FROM %i
				WHERE start_utc < %s AND end_utc > %s AND NOT FIND_IN_SET( status, %s ) AND id <> %d',
				$t['bookings'],
				$to->setTimezone( $utc )->format( 'Y-m-d H:i:s' ),
				$from->setTimezone( $utc )->format( 'Y-m-d H:i:s' ),
				implode( ',', self::FREE_STATUSES ),
				(int) $this->ignoreBooking
			)
		);

		// Live holds by other visitors also block the slot.
		// The ignored hold is one visitor's own (party 0), or one person's in their group (HoldKey).
		[ $ignoreId, $ignoreParty ] = HoldKey::split( $this->ignoreVisitor );
		$holds = $wpdb->get_results(
			$wpdb->prepare(
				'SELECT clinician_id, start_utc, end_utc FROM %i
				WHERE start_utc < %s AND end_utc > %s AND expires_at > %s AND NOT ( visitor_id = %s AND party = %d )',
				$t['holds'],
				$to->setTimezone( $utc )->format( 'Y-m-d H:i:s' ),
				$from->setTimezone( $utc )->format( 'Y-m-d H:i:s' ),
				gmdate( 'Y-m-d H:i:s' ),
				$ignoreId,
				$ignoreParty
			)
		);

		// Busy times copied from clinicians' Google calendars (Calendar\CalendarSync).
		$external = $wpdb->get_results(
			$wpdb->prepare(
				'SELECT clinician_id, start_utc, end_utc FROM %i WHERE start_utc < %s AND end_utc > %s',
				$t['calendar_busy'],
				$to->setTimezone( $utc )->format( 'Y-m-d H:i:s' ),
				$from->setTimezone( $utc )->format( 'Y-m-d H:i:s' )
			)
		);

		// Appointments booked through Amelia on sites that still run it beside Slotly.
		$amelia = array();

		$out = array();
		foreach ( array_merge( (array) $rows, (array) $holds, (array) $external, $amelia ) as $r ) {
			$out[] = new BusyInterval(
				(int) $r->clinician_id,
				new DateTimeImmutable( $r->start_utc, $utc ),
				new DateTimeImmutable( $r->end_utc, $utc ),
			);
		}
		return $out;
	}

	/**
	 * @template T
	 * @param string[]           $order the two columns to sort by
	 * @param callable(object):T $map
	 * @return array<int,T>
	 */
	private function load( string $table, array $order, callable $map ): array {
		global $wpdb;
		$name = Installer::tables()[ $table ];
		$out  = array();
		foreach ( (array) $wpdb->get_results( $wpdb->prepare( 'SELECT * FROM %i ORDER BY %i, %i', $name, $order[0], $order[1] ) ) as $row ) {
			$item             = $map( $row );
			$out[ $item->id ] = $item;
		}
		return $out;
	}
}
