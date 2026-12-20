<?php

declare(strict_types=1);

namespace Brandiv\Booking\Domain;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * A bookable service. Money is always integer pence.
 */
final class Service {
	public const PAY_FULL      = 'full';
	public const PAY_DEPOSIT   = 'deposit';
	public const PAY_IN_CLINIC = 'in_clinic';

	public function __construct(
		public readonly int $id,
		public readonly string $slug,
		public readonly string $name,
		public readonly int $categoryId,
		public readonly int $durationMin,
		public readonly int $pricePence,
		public readonly int $depositPence = 0,
		public readonly string $payMode = self::PAY_FULL,
		public readonly bool $active = true,
		public readonly bool $showOnForm = true,
		public readonly int $sort = 0,
		public readonly ?int $legacyId = null,
		public readonly string $whatToBring = '',
	) {}

	/**
	 * This service as booked with one of its options: the option's length and
	 * price. The deposit is the option's own, or the service deposit capped at
	 * the option price when the option has none.
	 */
	public function withOption( ?ServiceOption $option ): self {
		if ( null === $option || $option->serviceId !== $this->id ) {
			return $this;
		}
		$deposit = $option->depositPence > 0 ? $option->depositPence : $this->depositPence;
		return new self(
			$this->id,
			$this->slug,
			$this->name,
			$this->categoryId,
			$option->durationMin,
			$option->pricePence,
			min( $deposit, $option->pricePence ),
			$this->payMode,
			$this->active,
			$this->showOnForm,
			$this->sort,
			$this->legacyId,
			$this->whatToBring,
		);
	}
}
