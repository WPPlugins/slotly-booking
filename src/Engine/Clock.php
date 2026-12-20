<?php

declare(strict_types=1);

namespace Brandiv\Booking\Engine;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use DateTimeImmutable;

interface Clock {
	public function now(): DateTimeImmutable;
}
