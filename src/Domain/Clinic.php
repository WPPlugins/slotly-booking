<?php

declare(strict_types=1);

namespace Brandiv\Booking\Domain;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

final class Clinic {
	public const OPEN   = 'open';
	public const PAUSED = 'paused';
	public const CLOSED = 'closed';

	public function __construct(
		public readonly int $id,
		public readonly string $slug,
		public readonly string $name,
		public readonly string $address = '',
		public readonly string $postcode = '',
		public readonly ?float $lat = null,
		public readonly ?float $lng = null,
		public readonly string $status = self::OPEN,
		public readonly int $sort = 0,
		public readonly ?int $legacyId = null,
		public readonly string $mapsUrl = '',
	) {}

	/** Where "Get directions" goes (Directions::url). */
	public function directions(): string {
		return Directions::url( $this->mapsUrl, $this->address, $this->postcode, $this->name );
	}

	public function isOpen(): bool {
		return self::OPEN === $this->status;
	}
}
