<?php

declare(strict_types=1);

namespace Brandiv\Booking\Domain;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * One block of clinician time at one clinic.
 *
 * Weekly row: $weekday set (1 = Monday ... 7 = Sunday), $date null.
 * Date row:   $date set (Y-m-d), $weekday null. If a clinician has any date
 *             row on a day, all their weekly rows for that day are ignored.
 *
 * $serviceIds null means "every service".
 * Times are wall-clock times in the business timezone, "H:i".
 */
final class Session {
	/**
	 * @param int[]|null $serviceIds
	 */
	public function __construct(
		public readonly int $id,
		public readonly int $clinicianId,
		public readonly int $clinicId,
		public readonly ?int $weekday,
		public readonly ?string $date,
		public readonly string $start,
		public readonly string $end,
		public readonly ?array $serviceIds = null,
		public readonly ?int $slotMin = null,
		public readonly int $capacity = 1,
		public readonly ?string $validFrom = null,
		public readonly ?string $validTo = null,
	) {}

	/**
	 * Services a session really offers once the clinician's own list is applied:
	 * a session can never offer a service its clinician does not handle.
	 * null means every service.
	 *
	 * @param int[]|null $session   the session's list (null = all)
	 * @param int[]|null $clinician the clinician's list (null = all)
	 * @return int[]|null
	 */
	public static function effectiveServices( ?array $session, ?array $clinician ): ?array {
		if ( null === $clinician ) {
			return $session;
		}
		if ( null === $session ) {
			return array_values( $clinician );
		}
		return array_values( array_intersect( $session, $clinician ) );
	}

	public function isDated(): bool {
		return null !== $this->date;
	}

	public function offers( int $serviceId ): bool {
		return null === $this->serviceIds || in_array( $serviceId, $this->serviceIds, true );
	}

	public function validOn( string $date ): bool {
		return ( null === $this->validFrom || $date >= $this->validFrom )
			&& ( null === $this->validTo || $date <= $this->validTo );
	}
}
