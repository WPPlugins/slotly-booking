<?php

declare(strict_types=1);

namespace Brandiv\Booking\Domain;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * A person (or, for some clients, a calendar used as a route) who runs sessions.
 * One clinician can only see one patient at a time.
 */
final class Clinician {
	public function __construct(
		public readonly int $id,
		public readonly string $name,
		public readonly bool $active = true,
		public readonly ?int $legacyId = null,
		public readonly string $slug = '',
		public readonly string $title = '',
		public readonly string $specialism = '',
		public readonly ?int $photoId = null,
	) {}
}
