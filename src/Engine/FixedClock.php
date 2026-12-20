<?php

declare(strict_types=1);

namespace Brandiv\Booking\Engine;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use DateTimeImmutable;
use DateTimeZone;

/**
 * Clock frozen at one moment. Used by tests and `wp bdvb slots --now=`.
 */
final class FixedClock implements Clock {
	private DateTimeImmutable $now;

	public function __construct( string $time, string $timezone = 'Europe/London' ) {
		$this->now = new DateTimeImmutable( $time, new DateTimeZone( $timezone ) );
	}

	public function now(): DateTimeImmutable {
		return $this->now;
	}
}
