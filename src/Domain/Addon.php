<?php

declare(strict_types=1);

namespace Brandiv\Booking\Domain;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Optional extra on a service. The client decides per add-on whether it is
 * paid online with the booking or collected at the clinic. $minutes > 0 makes
 * it another service done in the same visit (a blood test): the visit is that
 * much longer. $featured puts it in the form's "Often added with" card.
 */
final class Addon {
	public function __construct(
		public readonly int $id,
		public readonly string $slug,
		public readonly string $name,
		public readonly int $pricePence,
		public readonly bool $payOnline = true,
		public readonly string $description = '',
		public readonly int $sort = 0,
		public readonly bool $active = true,
		public readonly int $minutes = 0,
		public readonly bool $featured = false,
	) {}
}
