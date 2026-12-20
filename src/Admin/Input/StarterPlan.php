<?php

declare(strict_types=1);

namespace Brandiv\Booking\Admin\Input;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Works out what a starter catalogue (starters/<type>.json) adds to a site.
 * Pure PHP: no database. Additive only: anything whose slug already exists is
 * left alone, existing categories and questions are reused by slug, and links
 * are only made for services this import creates, so nothing already set up
 * changes.
 */
final class StarterPlan {
	/**
	 * @param array<string,mixed>                     $starter  decoded starter JSON
	 * @param array<string,array<string,int>>         $existing table => slug => id (categories, services, fields, addons)
	 * @param string[]|null                           $only     service slugs to import (null = all)
	 * @return array{categories:array<string,array<string,mixed>>,services:array<string,array<string,mixed>>,fields:array<string,array<string,mixed>>,addons:array<string,array<string,mixed>>,field_links:array<string,string[]>,addon_links:array<string,string[]>,skipped:string[],errors:string[]}
	 */
	public static function build( array $starter, array $existing, ?array $only = null ): array {
		$plan = array(
			'categories'  => array(),
			'services'    => array(),
			'gates'       => array(),
			'fields'      => array(),
			'addons'      => array(),
			'field_links' => array(),
			'addon_links' => array(),
			'skipped'     => array(),
			'errors'      => array(),
		);
		$has = static fn( string $table, string $slug ): bool => isset( $existing[ $table ][ $slug ] );

		$categories = array();
		foreach ( (array) ( $starter['categories'] ?? array() ) as $c ) {
			$check = CatalogueInput::category( (array) $c, array() );
			$slug  = Clean::slug( (string) ( $c['slug'] ?? '' ) );
			if ( $check['errors'] || '' === $slug ) {
				$plan['errors'][] = 'category ' . ( $slug ?: '?' );
				continue;
			}
			$categories[ $slug ] = array( 'name' => $check['data']['name'], 'slug' => $slug );
		}

		// Services: validated with the same rules as the Services screen.
		foreach ( (array) ( $starter['services'] ?? array() ) as $s ) {
			$slug = Clean::slug( (string) ( $s['slug'] ?? '' ) );
			$cat  = (string) ( $s['category'] ?? '' );
			if ( '' === $slug || ( null !== $only && ! in_array( $slug, $only, true ) ) ) {
				continue;
			}
			if ( $has( 'services', $slug ) ) {
				$plan['skipped'][] = $slug;
				continue;
			}
			if ( ! isset( $categories[ $cat ] ) && ! $has( 'categories', $cat ) ) {
				$plan['errors'][] = 'service ' . $slug;
				continue;
			}
			$check = CatalogueInput::service(
				array(
					'name'          => $s['name'] ?? '',
					'slug'          => $slug,
					'category_id'   => 1,
					'duration_min'  => $s['duration'] ?? null,
					'price_pence'   => $s['price_pence'] ?? null,
					'pay_mode'      => $s['pay_mode'] ?? 'full',
					'deposit_pence' => $s['deposit_pence'] ?? null,
					'description'   => $s['description'] ?? '',
					'what_to_bring' => $s['what_to_bring'] ?? '',
				),
				array(),
				array( 1 )
			);
			if ( $check['errors'] ) {
				$plan['errors'][] = 'service ' . $slug;
				continue;
			}
			$data = $check['data'];
			unset( $data['category_id'], $data['field_ids'], $data['addon_ids'] );
			$plan['services'][ $slug ] = $data + array( 'category' => $cat );
			// "Needs [service] first" (a skin test before colour): linked once both exist.
			if ( ! empty( $s['needs']['service'] ) ) {
				$plan['gates'][ $slug ] = array(
					'service' => Clean::slug( (string) $s['needs']['service'] ),
					'months'  => max( 0, min( \Brandiv\Booking\Domain\Gate::MAX_MONTHS, (int) ( $s['needs']['months'] ?? 6 ) ) ),
					'hours'   => max( 0, min( \Brandiv\Booking\Domain\Gate::MAX_HOURS, (int) ( $s['needs']['hours'] ?? 0 ) ) ),
					'credit'  => max( 0, min( \Brandiv\Booking\Domain\Gate::MAX_DAYS, (int) ( $s['needs']['credit_days'] ?? 0 ) ) ),
				);
			}
			if ( ! $has( 'categories', $cat ) ) {
				$plan['categories'][ $cat ] = $categories[ $cat ];
			}
		}

		$new = array_keys( $plan['services'] );
		foreach ( array( 'fields' => 'field_links', 'addons' => 'addon_links' ) as $kind => $linkKey ) {
			foreach ( (array) ( $starter[ $kind ] ?? array() ) as $item ) {
				$slug    = Clean::slug( (string) ( $item['slug'] ?? '' ) );
				$targets = 'all' === ( $item['services'] ?? null ) ? $new : array_values( array_intersect( (array) ( $item['services'] ?? array() ), $new ) );
				if ( '' === $slug || ! $targets ) {
					continue;
				}
				if ( ! $has( $kind, $slug ) ) {
					$check = 'fields' === $kind ? CatalogueInput::field( (array) $item, array() ) : CatalogueInput::addon( (array) $item, array() );
					if ( $check['errors'] ) {
						$plan['errors'][] = rtrim( $kind, 's' ) . ' ' . $slug;
						continue;
					}
					$plan[ $kind ][ $slug ] = array_merge( $check['data'], array( 'slug' => $slug ) );
				}
				foreach ( $targets as $service ) {
					$plan[ $linkKey ][ $service ][] = $slug;
				}
			}
		}
		return $plan;
	}

	/**
	 * Short list for the picker: service slug, name, category name, price, length.
	 *
	 * @param array<string,mixed> $starter
	 * @return array<int,array<string,mixed>>
	 */
	public static function summary( array $starter ): array {
		$cats = array();
		foreach ( (array) ( $starter['categories'] ?? array() ) as $c ) {
			$cats[ (string) ( $c['slug'] ?? '' ) ] = (string) ( $c['name'] ?? '' );
		}
		$out = array();
		foreach ( (array) ( $starter['services'] ?? array() ) as $s ) {
			$out[] = array(
				'slug'         => (string) ( $s['slug'] ?? '' ),
				'name'         => (string) ( $s['name'] ?? '' ),
				'category'     => $cats[ (string) ( $s['category'] ?? '' ) ] ?? '',
				'duration_min' => (int) ( $s['duration'] ?? 0 ),
				'price_pence'  => (int) ( $s['price_pence'] ?? 0 ),
			);
		}
		return $out;
	}
}
