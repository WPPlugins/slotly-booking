<?php

declare(strict_types=1);

namespace Brandiv\Booking\Booking;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Brandiv\Booking\Domain\Addon;
use Brandiv\Booking\Domain\Service;

/**
 * Server-side price. The browser's numbers are never trusted.
 * Mirrors assets/src/widget/lib/validate.js totals().
 */
final class PriceCalculator {
	/**
	 * @param Addon[]  $available add-ons offered for this service
	 * @param string[] $selected  chosen add-on slugs
	 * @return array{now:int,clinic:int,total:int,addons:array<int,array{slug:string,name:string,price_pence:int,pay_online:bool}>}
	 */
	public static function totals( Service $service, array $available, array $selected, bool $payFull = false ): array {
		$now    = 0;
		$clinic = 0;
		if ( Service::PAY_IN_CLINIC === $service->payMode ) {
			$clinic += $service->pricePence;
		} elseif ( Service::PAY_DEPOSIT === $service->payMode ) {
			$deposit = $payFull ? $service->pricePence : min( $service->depositPence, $service->pricePence );
			$now    += $deposit;
			$clinic += $service->pricePence - $deposit;
		} else {
			$now += $service->pricePence;
		}

		$chosen = array();
		foreach ( $available as $a ) {
			if ( ! in_array( $a->slug, $selected, true ) ) {
				continue;
			}
			if ( $a->payOnline ) {
				$now += $a->pricePence;
			} else {
				$clinic += $a->pricePence;
			}
			$chosen[] = array(
				'slug'        => $a->slug,
				'name'        => $a->name,
				'price_pence' => $a->pricePence,
				'pay_online'  => $a->payOnline,
			);
		}
        // The free edition takes no online payments: everything is paid at the clinic.
        $clinic += $now;
        $now     = 0;
        $chosen  = array_map( static fn( array $a ) => array( 'pay_online' => false ) + $a, $chosen );

		return array(
			'now'    => $now,
			'clinic' => $clinic,
			'total'  => $now + $clinic,
			'addons' => $chosen,
		);
	}
}
