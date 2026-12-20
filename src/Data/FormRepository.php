<?php

declare(strict_types=1);

namespace Brandiv\Booking\Data;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Domain\Addon;
use Brandiv\Booking\Domain\Field;
use Brandiv\Booking\Installer;

/**
 * Questions and add-ons per service.
 */
final class FormRepository {
	/**
	 * @return Field[]
	 */
	public static function fieldsFor( int $serviceId ): array {
		global $wpdb;
		$t = Installer::tables();
		$rows = $wpdb->get_results(
			$wpdb->prepare(
				'SELECT f.* FROM %i f JOIN %i sf ON sf.field_id = f.id
				WHERE sf.service_id = %d AND f.active = 1 ORDER BY sf.sort, f.sort',
				$t['fields'],
				$t['service_fields'],
				$serviceId
			)
		);

		return array_map(
			static fn( $r ) => new Field(
				(int) $r->id,
				$r->slug,
				$r->label,
				$r->type,
				(bool) $r->required,
				array_values( (array) json_decode( (string) $r->options, true ) ),
				(string) $r->help,
				(int) $r->sort,
			),
			(array) $rows
		);
	}

	/**
	 * @return Addon[]
	 */
	public static function addonsFor( int $serviceId ): array {
		global $wpdb;
		$t = Installer::tables();
		$rows = $wpdb->get_results(
			$wpdb->prepare(
				'SELECT a.* FROM %i a JOIN %i sa ON sa.addon_id = a.id
				WHERE sa.service_id = %d AND a.active = 1 ORDER BY sa.sort, a.sort',
				$t['addons'],
				$t['service_addons'],
				$serviceId
			)
		);

		return array_map(
			static fn( $r ) => new Addon( (int) $r->id, $r->slug, $r->name, (int) $r->price_pence, (bool) $r->pay_online, (string) $r->description, (int) $r->sort, true, (int) ( $r->minutes ?? 0 ), (bool) ( $r->featured ?? 0 ) ),
			(array) $rows
		);
	}
}
