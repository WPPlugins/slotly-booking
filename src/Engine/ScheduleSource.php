<?php

declare(strict_types=1);

namespace Brandiv\Booking\Engine;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Brandiv\Booking\Domain\BookingRules;
use Brandiv\Booking\Domain\BusyInterval;
use Brandiv\Booking\Domain\Category;
use Brandiv\Booking\Domain\Clinic;
use Brandiv\Booking\Domain\Clinician;
use Brandiv\Booking\Domain\Closure;
use Brandiv\Booking\Domain\Service;
use Brandiv\Booking\Domain\Session;
use DateTimeImmutable;

/**
 * Where the engine gets its data. WpdbSource reads the bdvb_ tables;
 * InMemorySource is used by tests and by `wp bdvb verify-seed`.
 */
interface ScheduleSource {
	public function rules(): BookingRules;

	/** @return array<int,Category> keyed by id */
	public function categories(): array;

	/** @return array<int,Service> keyed by id */
	public function services(): array;

	/** @return array<int,Clinic> keyed by id */
	public function clinics(): array;

	/** @return array<int,Clinician> keyed by id */
	public function clinicians(): array;

	/** @return Session[] */
	public function sessions(): array;

	/** @return Closure[] */
	public function closures(): array;

	/** @return BusyInterval[] intervals overlapping [from, to) */
	public function busy( DateTimeImmutable $from, DateTimeImmutable $to ): array;
}
