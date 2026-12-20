<?php

declare(strict_types=1);

namespace Brandiv\Booking\Engine;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Brandiv\Booking\Domain\BookingRules;
use Brandiv\Booking\Domain\BusyInterval;
use DateTimeImmutable;

final class InMemorySource implements ScheduleSource {
	/**
	 * @param array<int,\Brandiv\Booking\Domain\Category>  $categories
	 * @param array<int,\Brandiv\Booking\Domain\Service>   $services
	 * @param array<int,\Brandiv\Booking\Domain\Clinic>    $clinics
	 * @param array<int,\Brandiv\Booking\Domain\Clinician> $clinicians
	 * @param \Brandiv\Booking\Domain\Session[]            $sessions
	 * @param \Brandiv\Booking\Domain\Closure[]            $closures
	 * @param BusyInterval[]                               $busy
	 */
	public function __construct(
		private BookingRules $rules,
		private array $categories,
		private array $services,
		private array $clinics,
		private array $clinicians,
		private array $sessions,
		private array $closures = array(),
		private array $busy = array(),
	) {}

	public function withBusy( BusyInterval ...$busy ): self {
		$copy       = clone $this;
		$copy->busy = array_merge( $this->busy, $busy );
		return $copy;
	}

	public function rules(): BookingRules {
		return $this->rules;
	}

	public function categories(): array {
		return $this->categories;
	}

	public function services(): array {
		return $this->services;
	}

	public function clinics(): array {
		return $this->clinics;
	}

	public function clinicians(): array {
		return $this->clinicians;
	}

	public function sessions(): array {
		return $this->sessions;
	}

	public function closures(): array {
		return $this->closures;
	}

	public function busy( DateTimeImmutable $from, DateTimeImmutable $to ): array {
		return array_values( array_filter( $this->busy, static fn( BusyInterval $b ) => $b->overlaps( $from, $to ) ) );
	}
}
