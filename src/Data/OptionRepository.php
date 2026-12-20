<?php

declare(strict_types=1);

namespace Brandiv\Booking\Data;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Domain\Service;
use Brandiv\Booking\Domain\ServiceOption;
use Brandiv\Booking\Installer;

/**
 * Service options (length or level) from {prefix}bdvb_service_options.
 * Read once per request.
 */
final class OptionRepository {
	/** @var array<int,ServiceOption[]>|null serviceId => options (active and not), by sort */
	private static ?array $all = null;

	/**
	 * Every option of every service, active or not.
	 *
	 * @return array<int,ServiceOption[]>
	 */
	public static function all(): array {
		if ( null !== self::$all ) {
			return self::$all;
		}
		global $wpdb;
		$t   = Installer::tables();
		$out = array();
		foreach ( (array) $wpdb->get_results( $wpdb->prepare( 'SELECT * FROM %i ORDER BY service_id, sort, id', $t['service_options'] ) ) as $r ) {
			$out[ (int) $r->service_id ][] = new ServiceOption( (int) $r->id, (int) $r->service_id, (string) $r->slug, (string) $r->name, (int) $r->duration_min, (int) $r->price_pence, (int) $r->deposit_pence, (int) $r->sort, (bool) $r->active );
		}
		return self::$all = $out;
	}

	/**
	 * Active options of one service, in order.
	 *
	 * @return ServiceOption[]
	 */
	public static function activeFor( int $serviceId ): array {
		return array_values( array_filter( self::all()[ $serviceId ] ?? array(), static fn( ServiceOption $o ) => $o->active ) );
	}

	/** Forget the per-request copy (after an admin save). */
	public static function flush(): void {
		self::$all = null;
	}

	/**
	 * The service as it will be booked, and the option used (null for a
	 * service without options). A slug that is not one of the service's
	 * active options is refused: ['ok' => false].
	 *
	 * @return array{ok:bool,service:Service,option:?ServiceOption}
	 */
	public static function resolve( Service $service, ?string $slug ): array {
		$options = self::activeFor( $service->id );
		$option  = ServiceOption::strict( $options, $slug );
		if ( $options && null === $option ) {
			return array( 'ok' => false, 'service' => $service, 'option' => null );
		}
		return array( 'ok' => true, 'service' => $service->withOption( $option ), 'option' => $option );
	}
}
