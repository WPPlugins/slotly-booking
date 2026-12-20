<?php

declare(strict_types=1);

namespace Brandiv\Booking\Builders;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Installer;

/**
 * What a page builder can offer in its dropdowns: the live services, categories
 * and open clinics, as slug => name. Read once per request.
 */
final class Choices {
	/** @var array<string,array<string,string>>|null */
	private static ?array $cache = null;

	/** @return array{services:array<string,string>,categories:array<string,string>,clinics:array<string,string>,plans:array<string,string>,vouchers:bool} */
	public static function all(): array {
		if ( null !== self::$cache ) {
			return self::$cache;
		}
		global $wpdb;
		$t    = Installer::tables();
		$map  = static fn( $rows ): array => array_map( 'strval', array_column( (array) $rows, 'name', 'slug' ) );
		self::$cache = array(
			'services'   => $map( $wpdb->get_results( $wpdb->prepare( 'SELECT slug, name FROM %i WHERE active = 1 AND show_on_form = 1 ORDER BY sort, name', $t['services'] ), ARRAY_A ) ),
			'categories' => $map( $wpdb->get_results( $wpdb->prepare( 'SELECT slug, name FROM %i ORDER BY sort, name', $t['categories'] ), ARRAY_A ) ),
			'clinics'    => $map( $wpdb->get_results( $wpdb->prepare( "SELECT slug, name FROM %i WHERE status = 'open' ORDER BY sort, name", $t['clinics'] ), ARRAY_A ) ),
			'plans'      => array(),
			'vouchers'   => false,
			'group'      => false,
		);
		return self::$cache;
	}
}
