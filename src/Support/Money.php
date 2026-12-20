<?php

declare(strict_types=1);

namespace Brandiv\Booking\Support;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * "£45" not "£45.00"; "£45.50" when there are pence.
 */
final class Money {
	private const SYMBOLS = array(
		'GBP' => '£',
		'EUR' => '€',
		'USD' => '$',
	);

	public static function format( int $pence, string $currency = 'GBP' ): string {
		$symbol = self::SYMBOLS[ strtoupper( $currency ) ] ?? strtoupper( $currency ) . ' ';
		$sign   = $pence < 0 ? '-' : '';
		$pence  = abs( $pence );
		$amount = 0 === $pence % 100
			? number_format( intdiv( $pence, 100 ) )
			: number_format( $pence / 100, 2 );
		return $sign . $symbol . $amount;
	}
}
