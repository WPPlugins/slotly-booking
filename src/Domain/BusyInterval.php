<?php

declare(strict_types=1);

namespace Brandiv\Booking\Domain;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use DateTimeImmutable;

/**
 * Time a clinician cannot take a booking (an existing booking or a hold).
 */
final class BusyInterval {
	public function __construct(
		public readonly int $clinicianId,
		public readonly DateTimeImmutable $start,
		public readonly DateTimeImmutable $end,
	) {}

	public function overlaps( DateTimeImmutable $start, DateTimeImmutable $end ): bool {
		return $this->start < $end && $this->end > $start;
	}
}
