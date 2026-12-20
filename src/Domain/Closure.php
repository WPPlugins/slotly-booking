<?php

declare(strict_types=1);

namespace Brandiv\Booking\Domain;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Whole days with no sessions. Scope:
 *   clinician only  = that clinician's day off
 *   clinic only     = clinic closed (all clinicians)
 *   neither         = business closed (bank holiday)
 */
final class Closure {
	public function __construct(
		public readonly int $id,
		public readonly ?int $clinicianId,
		public readonly ?int $clinicId,
		public readonly string $dateFrom,
		public readonly string $dateTo,
		public readonly string $reason = '',
	) {}

	public function covers( string $date, int $clinicianId, int $clinicId ): bool {
		if ( $date < $this->dateFrom || $date > $this->dateTo ) {
			return false;
		}
		if ( null !== $this->clinicianId && $this->clinicianId !== $clinicianId ) {
			return false;
		}
		if ( null !== $this->clinicId && $this->clinicId !== $clinicId ) {
			return false;
		}
		return true;
	}
}
