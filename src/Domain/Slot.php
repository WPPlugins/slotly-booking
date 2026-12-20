<?php

declare(strict_types=1);

namespace Brandiv\Booking\Domain;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use DateTimeImmutable;

final class Slot {
	public function __construct(
		public readonly DateTimeImmutable $start,
		public readonly DateTimeImmutable $end,
		public readonly int $clinicianId,
		public readonly int $sessionId,
	) {}

	public function date(): string {
		return $this->start->format( 'Y-m-d' );
	}

	public function time(): string {
		return $this->start->format( 'H:i' );
	}
}
