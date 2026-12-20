<?php

declare(strict_types=1);

namespace Brandiv\Booking\Data;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Domain\Gate;
use Brandiv\Booking\Installer;

/**
 * "Needs [service] first" rules, from the needs_* columns of the services table.
 * Read once per request.
 */
final class GateRepository {
	/** @var array<int,Gate>|null serviceId => gate */
	private static ?array $all = null;

	/** @return array<int,Gate> */
	public static function all(): array {
		if ( null !== self::$all ) {
			return self::$all;
		}
		global $wpdb;
		$t   = Installer::tables();
		$out = array();
		foreach ( (array) $wpdb->get_results( $wpdb->prepare( 'SELECT id, needs_service_id, needs_within_months, needs_hours_before, needs_credit_days, needs_question FROM %i WHERE needs_service_id IS NOT NULL AND needs_service_id > 0', $t['services'] ), ARRAY_A ) as $r ) {
			$gate = Gate::fromRow( $r );
			if ( $gate ) {
				$out[ $gate->serviceId ] = $gate;
			}
		}
		return self::$all = $out;
	}

	public static function for( int $serviceId ): ?Gate {
		return self::all()[ $serviceId ] ?? null;
	}

	public static function flush(): void {
		self::$all = null;
	}
}
