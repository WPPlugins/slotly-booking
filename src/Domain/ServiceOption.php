<?php

declare(strict_types=1);

namespace Brandiv\Booking\Domain;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * One choice inside a service, with its own length, price and deposit
 * ("60 min", "90 min", "Long hair"). Money is integer pence.
 *
 * A service with active options is always booked as one of them; the first
 * active option (by sort) is the default.
 */
final class ServiceOption {
	public function __construct(
		public readonly int $id,
		public readonly int $serviceId,
		public readonly string $slug,
		public readonly string $name,
		public readonly int $durationMin,
		public readonly int $pricePence,
		public readonly int $depositPence = 0,
		public readonly int $sort = 0,
		public readonly bool $active = true,
	) {}

	/**
	 * The option to book: the active one with this slug, or the first active
	 * option when the slug is empty or unknown. Null when there are no active
	 * options (the service is booked as it is).
	 *
	 * @param ServiceOption[] $options
	 */
	public static function pick( array $options, ?string $slug ): ?self {
		$live = array_values( array_filter( $options, static fn( self $o ) => $o->active ) );
		usort( $live, static fn( self $a, self $b ) => array( $a->sort, $a->id ) <=> array( $b->sort, $b->id ) );
		foreach ( $live as $o ) {
			if ( null !== $slug && '' !== $slug && ( $o->slug === $slug || (string) $o->id === $slug ) ) {
				return $o;
			}
		}
		return $live[0] ?? null;
	}

	/**
	 * Like pick(), but an unknown slug is refused (null) instead of falling back.
	 * For server checks where the browser named an option that does not exist.
	 *
	 * @param ServiceOption[] $options
	 */
	public static function strict( array $options, ?string $slug ): ?self {
		$picked = self::pick( $options, $slug );
		if ( null === $picked || null === $slug || '' === $slug ) {
			return $picked;
		}
		return ( $picked->slug === $slug || (string) $picked->id === $slug ) ? $picked : null;
	}

	/** "Name (Option)" for emails, the thank-you page and staff screens. */
	public static function label( string $serviceName, ?string $optionName ): string {
		$optionName = trim( (string) $optionName );
		return '' === $optionName ? $serviceName : $serviceName . ' (' . $optionName . ')';
	}
}
