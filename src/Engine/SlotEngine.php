<?php

declare(strict_types=1);

namespace Brandiv\Booking\Engine;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Brandiv\Booking\Domain\BusyInterval;
use Brandiv\Booking\Domain\Clinic;
use Brandiv\Booking\Domain\Session;
use Brandiv\Booking\Domain\Slot;
use DateTimeImmutable;
use DateTimeZone;

/**
 * Turns sessions, closures and busy time into bookable slots.
 *
 * Rules:
 * - Slot starts step from the session start by the session slot length, or the
 *   business slot step when the session has none.
 * - A slot fits only if start + service duration <= session end.
 * - A clinician's date rows replace all their weekly rows for that day.
 * - Closures remove whole days for a clinician, a clinic or the business.
 * - Slots before now + minimum notice, or outside the booking window, are dropped.
 * - When several clinicians are free at the same time at one clinic, one slot is
 *   returned for that time (the first clinician found).
 */
final class SlotEngine {
	public function __construct(
		private ScheduleSource $source,
		private Clock $clock,
	) {}

	public function source(): ScheduleSource {
		return $this->source;
	}

	/**
	 * First and last bookable dates (Y-m-d, business timezone).
	 *
	 * @return array{0:string,1:string}
	 */
	public function window(): array {
		$rules = $this->source->rules();
		$today = $this->clock->now()->setTimezone( $rules->tz() );
		$last  = $today->modify( '+' . ( $rules->windowDays - 1 ) . ' days' );
		return array( $today->format( 'Y-m-d' ), $last->format( 'Y-m-d' ) );
	}

	public function today(): string {
		return $this->window()[0];
	}

	/**
	 * Slots per date for one service at one clinic. Dates are clamped to the window.
	 *
	 * $durationMin overrides the service length (a service option such as
	 * "90 min"). $clinicianId limits the slots to one person; null pools
	 * everyone and keeps one slot per time (the first clinician found).
	 *
	 * @return array<string,Slot[]> date => slots in time order; dates with no slots are omitted
	 */
	public function slots( int $serviceId, int $clinicId, string $from, string $to, ?int $durationMin = null, ?int $clinicianId = null ): array {
		$out = array();
		foreach ( $this->days( $serviceId, $clinicId, $from, $to, $durationMin, $clinicianId ) as $date => $found ) {
			$out[ $date ] = self::pool( $found );
		}
		return $out;
	}

	public function nextAvailable( int $serviceId, int $clinicId, ?int $durationMin = null, ?int $clinicianId = null ): ?Slot {
		[ $first, $last ] = $this->window();
		foreach ( $this->days( $serviceId, $clinicId, $first, $last, $durationMin, $clinicianId, true ) as $found ) {
			return self::pool( $found )[0];
		}
		return null;
	}

	/**
	 * One slot per time, in time order. When several clinicians are free at the
	 * same time, the first one found in rota order keeps it.
	 *
	 * @param Slot[] $found in the order the sessions were walked
	 * @return Slot[]
	 */
	private static function pool( array $found ): array {
		$byTime = array();
		foreach ( $found as $slot ) {
			$byTime[ $slot->time() ] ??= $slot;
		}
		ksort( $byTime );
		return array_values( $byTime );
	}

	/**
	 * Each clinician's soonest free time for a service, at one clinic or at any
	 * clinic (null). Clinicians with no free time in the window are left out.
	 *
	 * @return array<int,Slot> clinicianId => soonest slot
	 */
	public function soonestByClinician( int $serviceId, ?int $clinicId = null, ?int $durationMin = null ): array {
		[ $first, $last ] = $this->window();
		$clinics          = null === $clinicId ? array_map( static fn( Clinic $c ) => $c->id, $this->clinicsOffering( $serviceId ) ) : array( $clinicId );
		$found            = array();
		foreach ( $clinics as $cid ) {
			foreach ( $this->days( $serviceId, $cid, $first, $last, $durationMin ) as $slots ) {
				foreach ( $slots as $slot ) {
					$person = $slot->clinicianId;
					if ( ! isset( $found[ $person ] ) || $slot->start < $found[ $person ]->start ) {
						$found[ $person ] = $slot;
					}
				}
			}
		}
		return $found;
	}

	/**
	 * Active clinicians with a session for this service in the booking window
	 * (at one clinic, or anywhere when $clinicId is null).
	 *
	 * @return int[] clinician ids
	 */
	public function cliniciansOffering( int $serviceId, ?int $clinicId = null ): array {
		$ids = array();
		foreach ( $this->sessionsInWindow() as $session ) {
			if ( $session->offers( $serviceId ) && ( null === $clinicId || $session->clinicId === $clinicId ) ) {
				$ids[ $session->clinicianId ] = $session->clinicianId;
			}
		}
		return array_values( $ids );
	}

	/**
	 * The services each active clinician has sessions for in the booking window.
	 *
	 * @param int[] $serviceIds services to check (for example the ones shown on the form)
	 * @return array<int,int[]> clinicianId => service ids
	 */
	public function servicesByClinician( array $serviceIds ): array {
		$out = array();
		foreach ( $this->sessionsInWindow() as $session ) {
			foreach ( $serviceIds as $sid ) {
				if ( $session->offers( $sid ) ) {
					$out[ $session->clinicianId ][ $sid ] = $sid;
				}
			}
		}
		return array_map( 'array_values', $out );
	}

	/**
	 * Every free (clinician, time) per date, in the order the rota is walked.
	 * The core of slots(), nextAvailable() and soonestByClinician().
	 *
	 * @return array<string,Slot[]> date => slots in discovery order
	 */
	private function days( int|array $serviceIds, int $clinicId, string $from, string $to, ?int $durationMin = null, ?int $clinicianId = null, bool $firstDayOnly = false ): array {
		$services   = $this->source->services();
		$clinics    = $this->source->clinics();
		$serviceIds = array_values( array_unique( array_map( 'intval', (array) $serviceIds ) ) );
		$clinic     = $clinics[ $clinicId ] ?? null;
		$natural    = 0;
		foreach ( $serviceIds as $sid ) {
			$service = $services[ $sid ] ?? null;
			if ( null === $service || ! $service->active ) {
				return array();
			}
			$natural += $service->durationMin;
		}
		if ( ! $serviceIds || null === $clinic || ! $clinic->isOpen() ) {
			return array();
		}
		$length = null !== $durationMin && $durationMin > 0 ? $durationMin : $natural;

		$rules = $this->source->rules();
		$tz    = $rules->tz();

		[ $first, $last ] = $this->window();
		$from             = max( $from, $first );
		$to               = min( $to, $last );
		if ( $from > $to ) {
			return array();
		}

		$earliest = $this->clock->now()->modify( '+' . $rules->minNoticeMin . ' minutes' );

		[ $weekly, $dated ] = $this->indexSessions();
		$closures           = $this->source->closures();
		$activeClinicians   = $this->activeClinicianIds();
		$busy               = $this->busyByClinician( $from, $to, $tz );

		$out  = array();
		$day  = new DateTimeImmutable( $from . ' 00:00', $tz );
		$stop = new DateTimeImmutable( $to . ' 00:00', $tz );

		while ( $day <= $stop ) {
			$date  = $day->format( 'Y-m-d' );
			$found = array();

			foreach ( $this->sessionsOn( $date, (int) $day->format( 'N' ), $weekly, $dated ) as $session ) {
				if ( $session->clinicId !== $clinicId || ! self::offersAll( $session, $serviceIds ) ) {
					continue;
				}
				if ( null !== $clinicianId && $session->clinicianId !== $clinicianId ) {
					continue;
				}
				if ( ! isset( $activeClinicians[ $session->clinicianId ] ) ) {
					continue;
				}
				if ( $this->isClosed( $closures, $date, $session ) ) {
					continue;
				}

				$step  = $session->slotMin ?? $rules->slotStepMin;
				$start = new DateTimeImmutable( $date . ' ' . $session->start, $tz );
				$end   = new DateTimeImmutable( $date . ' ' . $session->end, $tz );

				for ( $t = $start; ; $t = $t->modify( '+' . $step . ' minutes' ) ) {
					$tEnd = $t->modify( '+' . $length . ' minutes' );
					if ( $tEnd > $end ) {
						break;
					}
					if ( $t < $earliest ) {
						continue;
					}
					if ( $this->isBusy( $busy[ $session->clinicianId ] ?? array(), $t, $tEnd ) ) {
						continue;
					}
					$found[] = new Slot( $t, $tEnd, $session->clinicianId, $session->id );
				}
			}

			if ( $found ) {
				$out[ $date ] = $found;
				if ( $firstDayOnly ) {
					break;
				}
			}

			$day = $day->modify( '+1 day' );
		}

		return $out;
	}

	/**
	 * Every free (clinician, time) for a visit, not pooled. Used to seat a whole
	 * group at once (Party::together).
	 *
	 * @param int[] $serviceIds
	 * @return array<string,Slot[]>
	 */
	public function visitFree( array $serviceIds, int $clinicId, string $from, string $to, int $durationMin ): array {
		return $this->days( $serviceIds, $clinicId, $from, $to, $durationMin );
	}

	/** @param int[] $serviceIds */
	private static function offersAll( Session $session, array $serviceIds ): bool {
		foreach ( $serviceIds as $sid ) {
			if ( ! $session->offers( (int) $sid ) ) {
				return false;
			}
		}
		return true;
	}

	/**
	 * Sessions of active clinicians at open clinics that fall inside the booking window.
	 *
	 * @return Session[]
	 */
	private function sessionsInWindow(): array {
		[ $first, $last ] = $this->window();
		$clinics          = $this->source->clinics();
		$active           = $this->activeClinicianIds();
		$out              = array();
		foreach ( $this->source->sessions() as $session ) {
			if ( ! isset( $active[ $session->clinicianId ] ) ) {
				continue;
			}
			$clinic = $clinics[ $session->clinicId ] ?? null;
			if ( null === $clinic || ! $clinic->isOpen() ) {
				continue;
			}
			if ( $session->isDated() ) {
				if ( $session->date < $first || $session->date > $last ) {
					continue;
				}
			} elseif ( ( null !== $session->validTo && $session->validTo < $first )
				|| ( null !== $session->validFrom && $session->validFrom > $last ) ) {
				continue;
			}
			$out[] = $session;
		}
		return $out;
	}

	/**
	 * Open clinics with at least one session for this service inside the booking window
	 * (only one clinician's sessions when $clinicianId is given).
	 * Clinics with no sessions (no rota) are never offered.
	 *
	 * @return Clinic[] sorted by sort, then name
	 */
	public function clinicsOffering( int $serviceId, ?int $clinicianId = null ): array {
		$clinics = $this->source->clinics();
		$found   = array();
		foreach ( $this->sessionsInWindow() as $session ) {
			if ( ! $session->offers( $serviceId ) || ( null !== $clinicianId && $session->clinicianId !== $clinicianId ) ) {
				continue;
			}
			$found[ $session->clinicId ] = $clinics[ $session->clinicId ];
		}

		$found = array_values( $found );
		usort( $found, static fn( Clinic $a, Clinic $b ) => array( $a->sort, $a->name ) <=> array( $b->sort, $b->name ) );
		return $found;
	}

	/**
	 * @return array{0:array<int,Session[]>,1:array<int,array<string,Session[]>>} [weekday => sessions, clinicianId => date => sessions]
	 */
	private function indexSessions(): array {
		$weekly = array();
		$dated  = array();
		$seen   = array();

		foreach ( $this->source->sessions() as $s ) {
			if ( $s->isDated() ) {
				// Drop exact duplicates (same clinician, date, clinic and times).
				$key = $s->clinicianId . '|' . $s->date . '|' . $s->clinicId . '|' . $s->start . '|' . $s->end;
				if ( isset( $seen[ $key ] ) ) {
					continue;
				}
				$seen[ $key ]                                  = true;
				$dated[ $s->clinicianId ][ (string) $s->date ][] = $s;
			} elseif ( null !== $s->weekday ) {
				$weekly[ $s->weekday ][] = $s;
			}
		}

		return array( $weekly, $dated );
	}

	/**
	 * @param array<int,Session[]>                $weekly
	 * @param array<int,array<string,Session[]>>  $dated
	 * @return Session[]
	 */
	private function sessionsOn( string $date, int $weekday, array $weekly, array $dated ): array {
		$sessions = array();
		foreach ( $dated as $byDate ) {
			foreach ( $byDate[ $date ] ?? array() as $s ) {
				$sessions[] = $s;
			}
		}
		foreach ( $weekly[ $weekday ] ?? array() as $s ) {
			if ( isset( $dated[ $s->clinicianId ][ $date ] ) || ! $s->validOn( $date ) ) {
				continue;
			}
			$sessions[] = $s;
		}
		return $sessions;
	}

	/**
	 * @param \Brandiv\Booking\Domain\Closure[] $closures
	 */
	private function isClosed( array $closures, string $date, Session $session ): bool {
		foreach ( $closures as $closure ) {
			if ( $closure->covers( $date, $session->clinicianId, $session->clinicId ) ) {
				return true;
			}
		}
		return false;
	}

	/**
	 * @param BusyInterval[] $busy
	 */
	private function isBusy( array $busy, DateTimeImmutable $start, DateTimeImmutable $end ): bool {
		foreach ( $busy as $b ) {
			if ( $b->overlaps( $start, $end ) ) {
				return true;
			}
		}
		return false;
	}

	/**
	 * @return array<int,BusyInterval[]>
	 */
	private function busyByClinician( string $from, string $to, DateTimeZone $tz ): array {
		$utc   = new DateTimeZone( 'UTC' );
		$start = ( new DateTimeImmutable( $from . ' 00:00', $tz ) )->setTimezone( $utc );
		$end   = ( new DateTimeImmutable( $to . ' 00:00', $tz ) )->modify( '+1 day' )->setTimezone( $utc );
		$out   = array();
		foreach ( $this->source->busy( $start, $end ) as $b ) {
			$out[ $b->clinicianId ][] = $b;
		}
		return $out;
	}

	/**
	 * @return array<int,true>
	 */
	private function activeClinicianIds(): array {
		$ids = array();
		foreach ( $this->source->clinicians() as $c ) {
			if ( $c->active ) {
				$ids[ $c->id ] = true;
			}
		}
		return $ids;
	}
}
