<?php

declare(strict_types=1);

namespace Brandiv\Booking\Data;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Admin\Input\StarterPlan;
use Brandiv\Booking\Installer;

/**
 * Loads the starter catalogues that ship with the plugin (starters/*.json)
 * and writes a StarterPlan into the catalogue tables with new ids. Never
 * changes or removes anything already there.
 */
final class StarterImporter {
	/** @return array<string,array<string,mixed>> type => decoded starter */
	public static function all(): array {
		$out = array();
		foreach ( (array) glob( BDVB_DIR . 'starters/*.json' ) as $file ) {
			$json = json_decode( (string) file_get_contents( $file ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- local file.
			if ( is_array( $json ) && ! empty( $json['type'] ) ) {
				$out[ (string) $json['type'] ] = $json;
			}
		}
		return $out;
	}

	/** @return array<string,mixed>|null */
	public static function get( string $type ): ?array {
		return self::all()[ $type ] ?? null;
	}

	/** @return array<string,array<string,int>> */
	public static function existing(): array {
		global $wpdb;
		$t   = Installer::tables();
		$out = array();
		foreach ( array( 'categories', 'services', 'fields', 'addons' ) as $table ) {
			$out[ $table ] = array();
			foreach ( (array) $wpdb->get_results( $wpdb->prepare( 'SELECT id, slug FROM %i', $t[ $table ] ) ) as $r ) {
				$out[ $table ][ (string) $r->slug ] = (int) $r->id;
			}
		}
		return $out;
	}

	/**
	 * @param string[]|null $only service slugs to import
	 * @return array{added:array<string,int>,skipped:string[],errors:string[]}|null null when the type is unknown
	 */
	public static function import( string $type, ?array $only = null ): ?array {
		global $wpdb;
		$starter = self::get( $type );
		if ( null === $starter ) {
			return null;
		}
		$ids   = self::existing();
		$plan  = StarterPlan::build( $starter, $ids, $only );
		$t     = Installer::tables();
		$added = array( 'categories' => 0, 'services' => 0, 'fields' => 0, 'addons' => 0 );

		$wpdb->query( 'START TRANSACTION' );
		try {
			foreach ( array( 'categories', 'services', 'fields', 'addons' ) as $table ) {
				$sort = (int) $wpdb->get_var( $wpdb->prepare( 'SELECT COALESCE(MAX(sort), 0) FROM %i', $t[ $table ] ) );
				foreach ( $plan[ $table ] as $slug => $row ) {
					if ( 'services' === $table ) {
						$row['category_id'] = $ids['categories'][ $row['category'] ] ?? 0;
						unset( $row['category'] );
					}
					if ( 'fields' === $table ) {
						$row['options'] = wp_json_encode( $row['options'] );
					}
					$row['sort'] = ++$sort;
					if ( false === $wpdb->insert( $t[ $table ], $row ) ) {
						throw new \RuntimeException( "insert {$table} {$slug}" );
					}
					$ids[ $table ][ $slug ] = (int) $wpdb->insert_id;
					++$added[ $table ];
				}
			}
			foreach ( array( 'field_links' => array( 'service_fields', 'field_id', 'fields' ), 'addon_links' => array( 'service_addons', 'addon_id', 'addons' ) ) as $key => [ $table, $column, $source ] ) {
				foreach ( $plan[ $key ] as $service => $slugs ) {
					foreach ( $slugs as $i => $slug ) {
						$wpdb->insert(
							$t[ $table ],
							array(
								'service_id' => $ids['services'][ $service ],
								$column      => $ids[ $source ][ $slug ],
								'sort'       => $i,
							)
						);
					}
				}
			}
			foreach ( $plan['gates'] ?? array() as $service => $g ) {
				if ( isset( $ids['services'][ $g['service'] ] ) ) {
					$wpdb->update(
						$t['services'],
						array(
							'needs_service_id'    => $ids['services'][ $g['service'] ],
							'needs_within_months' => $g['months'],
							'needs_hours_before'  => $g['hours'],
							'needs_credit_days'   => $g['credit'],
						),
						array( 'id' => $ids['services'][ $service ] )
					);
				}
			}
			$wpdb->query( 'COMMIT' );
			GateRepository::flush();
		} catch ( \Throwable $e ) {
			$wpdb->query( 'ROLLBACK' );
			return array( 'added' => array_fill_keys( array_keys( $added ), 0 ), 'skipped' => $plan['skipped'], 'errors' => array_merge( $plan['errors'], array( $e->getMessage() ) ) );
		}
		return array( 'added' => $added, 'skipped' => $plan['skipped'], 'errors' => $plan['errors'] );
	}
}
