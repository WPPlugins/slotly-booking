<?php

declare(strict_types=1);

namespace Brandiv\Booking\Domain;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use DateInterval;
use DateTimeImmutable;

/**
 * "Needs [service] first": a service that may only be booked after another one
 * (a skin test before colour, a consultation before injectables).
 *
 *   withinMonths  the earlier service counts for this many months (0: any time)
 *   hoursBefore   it must end at least this many hours before this service starts
 *   creditDays    the earlier service's fee comes off this one when it is booked
 *                 within this many days of it (0: no credit)
 *
 * Pure PHP, unit tested.
 */
final class Gate {
	public const MAX_MONTHS = 60;
	public const MAX_HOURS  = 720;
	public const MAX_DAYS   = 365;

	public function __construct(
		public readonly int $serviceId,
		public readonly int $needsServiceId,
		public readonly int $withinMonths = 6,
		public readonly int $hoursBefore = 0,
		public readonly int $creditDays = 0,
		public readonly string $question = '',
	) {}

	/**
	 * From a services row (array or object). Null when the service has no gate.
	 */
	public static function fromRow( array|object $row ): ?self {
		$r     = (array) $row;
		$needs = (int) ( $r['needs_service_id'] ?? 0 );
		$id    = (int) ( $r['id'] ?? 0 );
		if ( $needs <= 0 || $needs === $id ) {
			return null;
		}
		return new self(
			$id,
			$needs,
			max( 0, min( self::MAX_MONTHS, (int) ( $r['needs_within_months'] ?? 0 ) ) ),
			max( 0, min( self::MAX_HOURS, (int) ( $r['needs_hours_before'] ?? 0 ) ) ),
			max( 0, min( self::MAX_DAYS, (int) ( $r['needs_credit_days'] ?? 0 ) ) ),
			trim( (string) ( $r['needs_question'] ?? '' ) )
		);
	}

	/** The soonest this service may start after the earlier one ends. */
	public function earliestStart( DateTimeImmutable $requiredEnd ): DateTimeImmutable {
		return $requiredEnd->add( new DateInterval( 'PT' . $this->hoursBefore . 'H' ) );
	}

	/**
	 * True when an earlier service ending at $requiredEnd is too close to (or after)
	 * a start at $start. Only earlier services that start before $start count.
	 */
	public function tooClose( DateTimeImmutable $requiredStart, DateTimeImmutable $requiredEnd, DateTimeImmutable $start ): bool {
		return $requiredStart < $start && $this->earliestStart( $requiredEnd ) > $start;
	}

	/** Whether an earlier service on $when still counts on $now. */
	public function stillCounts( DateTimeImmutable $when, DateTimeImmutable $now ): bool {
		if ( $when > $now ) {
			return false;
		}
		if ( 0 === $this->withinMonths ) {
			return true;
		}
		return $when >= $now->sub( new DateInterval( 'P' . $this->withinMonths . 'M' ) );
	}

	/**
	 * Whether the earlier service's fee comes off this one: this one starts
	 * after it, and within creditDays of it.
	 */
	public function creditApplies( DateTimeImmutable $requiredStart, DateTimeImmutable $start ): bool {
		if ( $this->creditDays <= 0 || $start <= $requiredStart ) {
			return false;
		}
		return $start <= $requiredStart->add( new DateInterval( 'P' . $this->creditDays . 'D' ) );
	}

	/**
	 * The yes or no question shown on the form. The service's own wording wins;
	 * otherwise $default (the business type's wording). {service} is the earlier
	 * service, in lower case unless it starts with a capital acronym; {months} the months.
	 */
	/** "a skin test", "an EWR consultation": the name as it reads mid-sentence, with its article. */
	public static function withArticle( string $name ): string {
		$name = 1 === preg_match( '/^[A-Z]{2}/', $name ) ? $name : mb_strtolower( mb_substr( $name, 0, 1 ) ) . mb_substr( $name, 1 );
		return ( 1 === preg_match( '/^[aeiou]/i', $name ) ? 'an ' : 'a ' ) . $name;
	}

	public function questionText( string $default, string $requiredName ): string {
		$text = '' !== $this->question ? $this->question : $default;
		$name = 1 === preg_match( '/^[A-Z]{2}/', $requiredName ) ? $requiredName : mb_strtolower( mb_substr( $requiredName, 0, 1 ) ) . mb_substr( $requiredName, 1 );
		// "a {service}" becomes "an" before a vowel ("an aesthetics consultation", "an ECG").
		$text = (string) preg_replace( '/\b([Aa]) \{service\}/', 1 === preg_match( '/^[aeiou]/i', $name ) ? '$1n {service}' : '$1 {service}', $text );
		return strtr(
			$text,
			array(
				'{service}' => $name,
				'{months}'  => (string) $this->withinMonths,
			)
		);
	}
}
