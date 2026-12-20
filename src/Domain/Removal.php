<?php

declare(strict_types=1);

namespace Brandiv\Booking\Domain;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Whether a clinician or clinic added by mistake can be deleted for good.
 *
 * Only something never used: no bookings (of any status, test ones too),
 * no group bookings or leads, no Amelia link (it keeps Amelia's times off
 * Slotly) and no Google Calendar connection. Anything else is switched off
 * instead, so history, payments and reports never lose what they point at.
 *
 * Pure PHP, unit tested.
 */
final class Removal {
	/**
	 * @param array<string,int|bool> $uses bookings, groups, leads, amelia, calendar
	 * @return array{ok:bool,reason:string,why:string}
	 */
	public static function check( array $uses ): array {
		$n = static fn( string $k ): int => (int) ( $uses[ $k ] ?? 0 );
		if ( $n( 'bookings' ) > 0 ) {
			return self::no( 'bookings', sprintf( 1 === $n( 'bookings' ) ? '%d booking' : '%d bookings', $n( 'bookings' ) ) );
		}
		if ( $n( 'groups' ) > 0 ) {
			return self::no( 'bookings', sprintf( 1 === $n( 'groups' ) ? '%d group booking' : '%d group bookings', $n( 'groups' ) ) );
		}
		if ( $n( 'leads' ) > 0 ) {
			return self::no( 'leads', sprintf( 1 === $n( 'leads' ) ? '%d lead' : '%d leads', $n( 'leads' ) ) );
		}
		if ( ! empty( $uses['amelia'] ) ) {
			return self::no( 'amelia', '' );
		}
		if ( ! empty( $uses['calendar'] ) ) {
			return self::no( 'calendar', '' );
		}
		return array( 'ok' => true, 'reason' => '', 'why' => '' );
	}

	/** @return array{ok:bool,reason:string,why:string} */
	private static function no( string $reason, string $why ): array {
		return array( 'ok' => false, 'reason' => $reason, 'why' => $why );
	}
}
