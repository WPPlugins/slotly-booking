<?php

declare(strict_types=1);

namespace Brandiv\Booking\Rest\Admin;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Admin\Input\CatalogueInput;
use Brandiv\Booking\Admin\Input\StarterPlan;
use Brandiv\Booking\Data\StarterImporter;
use Brandiv\Booking\Installer;
use WP_REST_Request;
use WP_REST_Response;
use WP_Error;

/**
 * Services, categories, questions and add-ons. Nothing is deleted: items are
 * switched off (active = 0) so past bookings keep their references.
 */
final class CatalogueRoutes {
	private const CAP = 'bdvb_manage_settings';

	public static function register(): void {
		AdminRest::route( 'catalogue', 'GET', array( self::class, 'all' ), self::CAP );
		AdminRest::route( 'services', 'POST', array( self::class, 'saveService' ), self::CAP );
		AdminRest::route( 'services/(?P<id>\d+)', 'PUT', array( self::class, 'saveService' ), self::CAP );
		AdminRest::route( 'services/order', 'POST', array( self::class, 'order' ), self::CAP );
		AdminRest::route( 'categories', 'POST', array( self::class, 'saveCategory' ), self::CAP );
		AdminRest::route( 'categories/(?P<id>\d+)', 'PUT', array( self::class, 'saveCategory' ), self::CAP );
		AdminRest::route( 'fields', 'POST', array( self::class, 'saveField' ), self::CAP );
		AdminRest::route( 'fields/(?P<id>\d+)', 'PUT', array( self::class, 'saveField' ), self::CAP );
		AdminRest::route( 'addons', 'POST', array( self::class, 'saveAddon' ), self::CAP );
		AdminRest::route( 'addons/(?P<id>\d+)', 'PUT', array( self::class, 'saveAddon' ), self::CAP );
		AdminRest::route( 'starters', 'GET', array( self::class, 'starters' ), self::CAP );
		AdminRest::route( 'starters/(?P<type>[a-z]+)', 'POST', array( self::class, 'importStarter' ), self::CAP );
	}

	/** Starter service lists that ship with the plugin, marking what this site already has. */
	public static function starters(): WP_REST_Response {
		$have = StarterImporter::existing()['services'];
		$out  = array();
		foreach ( StarterImporter::all() as $type => $starter ) {
			$out[] = array(
				'type'     => $type,
				'name'     => (string) ( $starter['name'] ?? $type ),
				'services' => array_map( static fn( $s ) => $s + array( 'exists' => isset( $have[ $s['slug'] ] ) ), StarterPlan::summary( $starter ) ),
			);
		}
		return AdminRest::ok( $out );
	}

	/** Adds a starter's services (all, or the chosen slugs). Never changes existing items. */
	public static function importStarter( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$body = AdminRest::body( $request );
		$only = isset( $body['services'] ) && is_array( $body['services'] ) ? array_values( array_map( 'strval', $body['services'] ) ) : null;
		$res  = StarterImporter::import( (string) $request['type'], $only );
		if ( null === $res ) {
			return AdminRest::notFound();
		}
		if ( $res['errors'] && ! $res['added']['services'] ) {
			return AdminRest::invalid( array( 'starter' => __( 'The starter list could not be added. Nothing was changed.', 'slotly-booking' ) ) );
		}
		AdminRest::changed( sprintf( 'added starter %s (%d services)', sanitize_key( (string) $request['type'] ), $res['added']['services'] ) );
		return AdminRest::ok( $res );
	}

	public static function all(): WP_REST_Response {
		global $wpdb;
		$t = Installer::tables();
		$categories = $wpdb->get_results( $wpdb->prepare( 'SELECT id, slug, name, sort FROM %i ORDER BY sort, name', $t['categories'] ), ARRAY_A );
		$services   = $wpdb->get_results( $wpdb->prepare( 'SELECT id, legacy_id, category_id, slug, name, description, what_to_bring, duration_min, price_pence, deposit_pence, pay_mode, renew_after_months, needs_service_id, needs_within_months, needs_hours_before, needs_credit_days, needs_question, show_on_form, active, sort FROM %i ORDER BY sort, name', $t['services'] ), ARRAY_A );
		$fields     = $wpdb->get_results( $wpdb->prepare( 'SELECT id, slug, label, type, required, options, help, active FROM %i ORDER BY sort, id', $t['fields'] ), ARRAY_A );
		$addons     = $wpdb->get_results( $wpdb->prepare( 'SELECT id, slug, name, description, price_pence, pay_online, minutes, featured, active FROM %i ORDER BY sort, id', $t['addons'] ), ARRAY_A );
		$sf         = $wpdb->get_results( $wpdb->prepare( 'SELECT service_id, field_id FROM %i ORDER BY service_id, sort', $t['service_fields'] ), ARRAY_A );
		$sa         = $wpdb->get_results( $wpdb->prepare( 'SELECT service_id, addon_id FROM %i ORDER BY service_id, sort', $t['service_addons'] ), ARRAY_A );
		$so         = $wpdb->get_results( $wpdb->prepare( 'SELECT id, service_id, slug, name, duration_min, price_pence, deposit_pence, active FROM %i ORDER BY service_id, sort, id', $t['service_options'] ), ARRAY_A );
		$optionMap = array();
		foreach ( $so as $r ) {
			$optionMap[ (int) $r['service_id'] ][] = array(
				'id'            => (int) $r['id'],
				'slug'          => $r['slug'],
				'name'          => $r['name'],
				'duration_min'  => (int) $r['duration_min'],
				'price_pence'   => (int) $r['price_pence'],
				'deposit_pence' => (int) $r['deposit_pence'],
				'active'        => (int) $r['active'],
			);
		}

		$fieldMap = array();
		foreach ( $sf as $r ) {
			$fieldMap[ (int) $r['service_id'] ][] = (int) $r['field_id'];
		}
		$addonMap = array();
		foreach ( $sa as $r ) {
			$addonMap[ (int) $r['service_id'] ][] = (int) $r['addon_id'];
		}
		// Same rule patients see: open clinics with sessions for the service in the booking window.
		$engine     = \Brandiv\Booking\Plugin::freshEngine();
		$offeredMap = array();
		foreach ( $services as $r ) {
			$offeredMap[ (int) $r['id'] ] = count( $engine->clinicsOffering( (int) $r['id'] ) );
		}

		$int = static fn( array $row, array $keys ) => array_merge( $row, array_combine( $keys, array_map( static fn( $k ) => null === $row[ $k ] ? null : (int) $row[ $k ], $keys ) ) );

		return AdminRest::ok(
			array(
				'categories' => array_map( static fn( $r ) => $int( $r, array( 'id', 'sort' ) ), $categories ),
				'services'   => array_map(
					static fn( $r ) => $int( $r, array( 'id', 'legacy_id', 'category_id', 'duration_min', 'price_pence', 'deposit_pence', 'renew_after_months', 'needs_service_id', 'needs_within_months', 'needs_hours_before', 'needs_credit_days', 'show_on_form', 'active', 'sort' ) ) + array(
						'field_ids'     => $fieldMap[ (int) $r['id'] ] ?? array(),
						'addon_ids'     => $addonMap[ (int) $r['id'] ] ?? array(),
						'options'       => $optionMap[ (int) $r['id'] ] ?? array(),
						'clinics_count' => $offeredMap[ (int) $r['id'] ] ?? 0,
					),
					$services
				),
				'fields'     => array_map( static fn( $r ) => array_merge( $int( $r, array( 'id', 'required', 'active' ) ), array( 'options' => json_decode( (string) $r['options'], true ) ?: array() ) ), $fields ),
				'addons'     => array_map(
					static function ( $r ) use ( $int, $sa ) {
						$services = array();
						foreach ( $sa as $link ) {
							if ( (int) $link['addon_id'] === (int) $r['id'] ) {
								$services[] = (int) $link['service_id'];
							}
						}
						return $int( $r, array( 'id', 'price_pence', 'pay_online', 'minutes', 'featured', 'active' ) ) + array( 'service_ids' => $services );
					},
					$addons
				),
			)
		);
	}

	public static function saveService( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		global $wpdb;
		$t  = Installer::tables();
		$id = isset( $request['id'] ) ? (int) $request['id'] : null;
		if ( $id && ! self::exists( $t['services'], $id ) ) {
			return AdminRest::notFound();
		}
		$categoryIds = array_map( 'intval', $wpdb->get_col( $wpdb->prepare( 'SELECT id FROM %i', $t['categories'] ) ) );
		$body        = AdminRest::body( $request );
		$check       = CatalogueInput::service( $body, self::slugs( $t['services'] ), $categoryIds, $id );
		// Options are only changed when the editor sends them.
		$options = null;
		if ( array_key_exists( 'options', $body ) ) {
			$existing = array();
			if ( $id ) {
				foreach ( (array) $wpdb->get_results( $wpdb->prepare( 'SELECT id, slug FROM %i WHERE service_id = %d', $t['service_options'], $id ) ) as $r ) {
					$existing[ (int) $r->id ] = (string) $r->slug;
				}
			}
			$opt             = CatalogueInput::options( $body['options'], $existing, (string) ( $check['data']['pay_mode'] ?? 'full' ) );
			$check['errors'] += $opt['errors'];
			$options          = array( 'rows' => $opt['data'], 'existing' => $existing );
		}
		// The "Needs [service] first" rule is only changed when the editor sends it.
		if ( array_key_exists( 'needs_service_id', $body ) ) {
			$gate             = CatalogueInput::gate( $body, array_map( 'intval', $wpdb->get_col( $wpdb->prepare( 'SELECT id FROM %i', $t['services'] ) ) ), $id );
			$check['errors'] += $gate['errors'];
			$check['data']   += $gate['data'];
		}
		if ( $check['errors'] ) {
			return AdminRest::invalid( $check['errors'] );
		}
		$d       = $check['data'];
		$fields  = $d['field_ids'];
		$addons  = $d['addon_ids'];
		unset( $d['field_ids'], $d['addon_ids'] );
		$d['updated_at'] = gmdate( 'Y-m-d H:i:s' );

		if ( $id ) {
			$wpdb->update( $t['services'], $d, array( 'id' => $id ) );
		} else {
			$d['sort'] = 1 + (int) $wpdb->get_var( $wpdb->prepare( 'SELECT COALESCE(MAX(sort), 0) FROM %i', $t['services'] ) );
			$wpdb->insert( $t['services'], $d );
			$id = (int) $wpdb->insert_id;
		}
		self::link( $t['service_fields'], 'field_id', $id, $fields, $t['fields'] );
		self::link( $t['service_addons'], 'addon_id', $id, $addons, $t['addons'] );
		if ( null !== $options ) {
			self::saveOptions( $id, $options['rows'], $options['existing'] );
		}
		\Brandiv\Booking\Data\GateRepository::flush();
		AdminRest::changed( "saved service #{$id}" );
		return AdminRest::ok( array( 'id' => $id, 'slug' => $d['slug'] ) );
	}

	/**
	 * Writes a service's options. Options left out of the list are switched
	 * off, never deleted, so past bookings keep their option.
	 *
	 * @param list<array<string,mixed>> $rows     validated by CatalogueInput::options
	 * @param array<int,string>         $existing saved option id => slug
	 */
	private static function saveOptions( int $serviceId, array $rows, array $existing ): void {
		global $wpdb;
		$t    = Installer::tables();
		$now  = gmdate( 'Y-m-d H:i:s' );
		$kept = array();
		foreach ( $rows as $row ) {
			$id = $row['id'];
			unset( $row['id'] );
			$row['updated_at'] = $now;
			if ( $id ) {
				$wpdb->update( $t['service_options'], $row, array( 'id' => $id, 'service_id' => $serviceId ) );
				$kept[ $id ] = true;
			} else {
				$wpdb->insert( $t['service_options'], $row + array( 'service_id' => $serviceId ) );
			}
		}
		foreach ( array_keys( $existing ) as $id ) {
			if ( ! isset( $kept[ $id ] ) ) {
				$wpdb->update( $t['service_options'], array( 'active' => 0, 'updated_at' => $now ), array( 'id' => $id, 'service_id' => $serviceId ) );
			}
		}
		\Brandiv\Booking\Data\OptionRepository::flush();
	}

	public static function order( WP_REST_Request $request ): WP_REST_Response {
		global $wpdb;
		$t   = Installer::tables();
		$ids = array_values( array_filter( array_map( 'intval', (array) ( AdminRest::body( $request )['ids'] ?? array() ) ) ) );
		foreach ( $ids as $i => $id ) {
			$wpdb->update( $t['services'], array( 'sort' => $i ), array( 'id' => $id ) );
		}
		AdminRest::changed( 'reordered services' );
		return AdminRest::ok( array( 'saved' => count( $ids ) ) );
	}

	public static function saveCategory( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		return self::simple( $request, 'categories', static fn( $in, $slugs, $id ) => CatalogueInput::category( $in, $slugs, $id ), 'category' );
	}

	public static function saveField( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		return self::simple(
			$request,
			'fields',
			static function ( $in, $slugs, $id ) {
				$r = CatalogueInput::field( $in, $slugs, $id );
				$r['data']['options'] = (string) wp_json_encode( $r['data']['options'] );
				return $r;
			},
			'question'
		);
	}

	public static function saveAddon( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$res = self::simple( $request, 'addons', static fn( $in, $slugs, $id ) => CatalogueInput::addon( $in, $slugs, $id ), 'add-on' );
		$in  = AdminRest::body( $request );
		if ( $res instanceof WP_REST_Response && array_key_exists( 'service_ids', $in ) ) {
			// Which services offer this add-on, chosen from the add-on itself.
			$id = (int) ( $res->get_data()['id'] ?? 0 );
			self::linkAddon( $id, \Brandiv\Booking\Admin\Input\Clean::ids( $in['service_ids'] ) );
		}
		return $res;
	}

	/**
	 * Sets the services an add-on is offered with. Services keep their order of
	 * add-ons; a newly linked add-on goes last.
	 *
	 * @param int[] $serviceIds
	 */
	private static function linkAddon( int $addonId, array $serviceIds ): void {
		global $wpdb;
		$t = Installer::tables();
		if ( $addonId <= 0 ) {
			return;
		}
		$valid   = array_map( 'intval', $wpdb->get_col( $wpdb->prepare( 'SELECT id FROM %i', $t['services'] ) ) );
		$current = array_map( 'intval', $wpdb->get_col( $wpdb->prepare( 'SELECT service_id FROM %i WHERE addon_id = %d', $t['service_addons'], $addonId ) ) );
		$want    = array_values( array_intersect( array_unique( $serviceIds ), $valid ) );
		foreach ( array_diff( $current, $want ) as $sid ) {
			$wpdb->delete( $t['service_addons'], array( 'service_id' => $sid, 'addon_id' => $addonId ) );
		}
		foreach ( array_diff( $want, $current ) as $sid ) {
			$next = 1 + (int) $wpdb->get_var( $wpdb->prepare( 'SELECT COALESCE(MAX(sort), -1) FROM %i WHERE service_id = %d', $t['service_addons'], $sid ) );
			$wpdb->insert( $t['service_addons'], array( 'service_id' => $sid, 'addon_id' => $addonId, 'sort' => $next ) );
		}
		\Brandiv\Booking\Support\Cache::bump();
	}

	/**
	 * @param callable(array<string,mixed>,array<string,int>,?int):array{data:array<string,mixed>,errors:array<string,string>} $validate
	 */
	private static function simple( WP_REST_Request $request, string $table, callable $validate, string $label ): WP_REST_Response|WP_Error {
		global $wpdb;
		$name = Installer::tables()[ $table ];
		$id   = isset( $request['id'] ) ? (int) $request['id'] : null;
		if ( $id && ! self::exists( $name, $id ) ) {
			return AdminRest::notFound();
		}
		$check = $validate( AdminRest::body( $request ), self::slugs( $name ), $id );
		if ( $check['errors'] ) {
			return AdminRest::invalid( $check['errors'] );
		}
		if ( $id ) {
			$wpdb->update( $name, $check['data'], array( 'id' => $id ) );
		} else {
			$check['data']['sort'] = 1 + (int) $wpdb->get_var( $wpdb->prepare( 'SELECT COALESCE(MAX(sort), 0) FROM %i', $name ) );
			$wpdb->insert( $name, $check['data'] );
			$id = (int) $wpdb->insert_id;
		}
		AdminRest::changed( "saved {$label} #{$id}" );
		return AdminRest::ok( array( 'id' => $id ) );
	}

	/**
	 * Replaces a service's linked questions or add-ons, keeping the given order.
	 *
	 * @param int[] $ids
	 */
	private static function link( string $table, string $column, int $serviceId, array $ids, string $itemTable ): void {
		global $wpdb;
		$valid = array_map( 'intval', $wpdb->get_col( $wpdb->prepare( 'SELECT id FROM %i', $itemTable ) ) );
		$wpdb->delete( $table, array( 'service_id' => $serviceId ) );
		foreach ( array_values( array_intersect( $ids, $valid ) ) as $i => $id ) {
			$wpdb->insert( $table, array( 'service_id' => $serviceId, $column => $id, 'sort' => $i ) );
		}
	}

	/**
	 * @return array<string,int>
	 */
	private static function slugs( string $table ): array {
		global $wpdb;
		$out = array();
		foreach ( (array) $wpdb->get_results( $wpdb->prepare( 'SELECT id, slug FROM %i', $table ) ) as $r ) {
			$out[ (string) $r->slug ] = (int) $r->id;
		}
		return $out;
	}

	private static function exists( string $table, int $id ): bool {
		global $wpdb;
		return (bool) $wpdb->get_var( $wpdb->prepare( 'SELECT id FROM %i WHERE id = %d', $table, $id ) );
	}
}
