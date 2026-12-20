<?php

declare(strict_types=1);

namespace Brandiv\Booking\Domain;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use DateTimeZone;

/**
 * Client booking rules (Settings > Booking rules).
 *
 * windowDays counts today: 28 means today plus the next 27 days.
 */
final class BookingRules {
	public function __construct(
		public readonly int $slotStepMin = 15,
		public readonly int $minNoticeMin = 120,
		public readonly int $windowDays = 28,
		public readonly string $timezone = 'Europe/London',
		public readonly int $holdMinutes = 10,
	) {}

	/**
	 * @param array<string,mixed> $rules
	 */
	public static function fromArray( array $rules, string $timezone ): self {
		return new self(
			max( 5, (int) ( $rules['slot_step'] ?? 15 ) ),
			max( 0, (int) ( $rules['min_notice_minutes'] ?? 120 ) ),
			max( 1, (int) ( $rules['window_days'] ?? 28 ) ),
			$timezone,
			max( 1, (int) ( $rules['hold_minutes'] ?? 10 ) ),
		);
	}

	public function tz(): DateTimeZone {
		return new DateTimeZone( $this->timezone );
	}
}
