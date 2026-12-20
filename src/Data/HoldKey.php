<?php

declare(strict_types=1);

namespace Brandiv\Booking\Data;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Whose hold to look past. A plain visitor id is their single-booking hold
 * (party 0). "visitor#2" is the hold of person 2 in their group booking, so
 * the hold of person 1 in the same group still blocks that clinician's time.
 */
final class HoldKey {
	public static function of( string $visitor, int $party = 0 ): string {
		return $party > 0 ? $visitor . '#' . $party : $visitor;
	}

	/** @return array{0:string,1:int} */
	public static function split( ?string $key ): array {
		$key = (string) $key;
		$pos = strrpos( $key, '#' );
		if ( false === $pos ) {
			return array( $key, 0 );
		}
		return array( substr( $key, 0, $pos ), max( 0, (int) substr( $key, $pos + 1 ) ) );
	}
}
