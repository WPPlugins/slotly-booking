<?php

declare(strict_types=1);

namespace Brandiv\Booking\Domain;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * A question on the details step, configured per service by the client.
 *
 * Types: text, date_of_birth, select, radio, checkbox (a required tick box
 * with plain text), notice (information only, no answer).
 */
final class Field {
	public const TYPES = array( 'text', 'date_of_birth', 'select', 'radio', 'checkbox', 'notice' );

	/**
	 * @param string[] $options
	 */
	public function __construct(
		public readonly int $id,
		public readonly string $slug,
		public readonly string $label,
		public readonly string $type,
		public readonly bool $required = false,
		public readonly array $options = array(),
		public readonly string $help = '',
		public readonly int $sort = 0,
		public readonly bool $active = true,
	) {}
}
