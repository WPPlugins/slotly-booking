<?php

declare(strict_types=1);

namespace Brandiv\Booking\Builders;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Turns the choices made in a page builder (service, category, clinic, layout,
 * the booking style: flow, person, start, and what is sold: plan, gift)
 * into the [bdvb_booking] shortcode every builder renders. One place, so the
 * block, Elementor, Divi and WPBakery all behave the same.
 *
 * Pure PHP, unit tested.
 */
final class ShortcodeArgs {
	public const KEYS    = array( 'service', 'category', 'clinic', 'plan' );
	public const LAYOUTS = array( 'card', 'inline' );
	/** Most people one group booking can hold (Domain\VisitPlan::MAX_PEOPLE). */
	public const MAX_GROUP = 10;
	/** Booking style switches. Empty means "the business type's default" (Settings\FlowDefaults). */
	public const STYLE = array(
		'flow'   => array( 'menu', 'team' ),
		'person' => array( 'off', 'chip', 'required' ),
		'start'  => array( 'service', 'times' ),
	);

	/**
	 * Cleaned attributes: slugs are lower case letters, digits and hyphens; anything else is dropped.
	 *
	 * @param array<string,mixed> $in
	 * plan is a course's slug (it opens the form with that course chosen, even one
	 * only sold with its link); gift is '1' to open on the gift voucher step.
	 *
	 * services is one|many, group is 2 to 10 people (empty: one person), addons is on|off (empty: on).
	 *
	 * @return array{service:string,category:string,clinic:string,plan:string,layout:string,flow:string,person:string,start:string,gift:string,services:string,group:string,addons:string}
	 */
	public static function clean( array $in ): array {
		$out = array();
		foreach ( self::KEYS as $k ) {
			$v         = strtolower( trim( is_scalar( $in[ $k ] ?? null ) ? (string) $in[ $k ] : '' ) );
			$out[ $k ] = 1 === preg_match( '/^[a-z0-9]+(?:-[a-z0-9]+)*$/', $v ) && strlen( $v ) <= 100 ? $v : '';
		}
		$layout        = is_scalar( $in['layout'] ?? null ) ? (string) $in['layout'] : '';
		$out['layout'] = in_array( $layout, self::LAYOUTS, true ) ? $layout : 'card';
		foreach ( self::STYLE as $k => $allowed ) {
			$v         = is_scalar( $in[ $k ] ?? null ) ? strtolower( trim( (string) $in[ $k ] ) ) : '';
			$out[ $k ] = in_array( $v, $allowed, true ) ? $v : '';
		}
		$gift        = is_scalar( $in['gift'] ?? null ) ? strtolower( trim( (string) $in['gift'] ) ) : '';
		$out['gift'] = in_array( $gift, array( '1', 'yes', 'true', 'on' ), true ) || true === ( $in['gift'] ?? null ) ? '1' : '';
		// Booking options: several services in one visit, a group of up to N people, add-ons shown or not.
		$services        = is_scalar( $in['services'] ?? null ) ? strtolower( trim( (string) $in['services'] ) ) : '';
		$out['services'] = in_array( $services, array( 'one', 'many' ), true ) ? $services : '';
		$group           = is_scalar( $in['group'] ?? null ) ? trim( (string) $in['group'] ) : '';
		$out['group']    = 1 === preg_match( '/^\d{1,2}$/', $group ) && (int) $group >= 2 ? (string) min( self::MAX_GROUP, (int) $group ) : '';
		$addons          = is_scalar( $in['addons'] ?? null ) ? strtolower( trim( (string) $in['addons'] ) ) : '';
		$out['addons']   = in_array( $addons, array( 'on', 'off' ), true ) ? $addons : '';
		return $out;
	}

	/**
	 * The shortcode text, leaving out empty choices and the default layout.
	 *
	 * @param array<string,mixed> $in
	 */
	public static function shortcode( array $in ): string {
		$a     = self::clean( $in );
		$parts = array( 'bdvb_booking' );
		foreach ( self::KEYS as $k ) {
			if ( '' !== $a[ $k ] ) {
				$parts[] = $k . '="' . $a[ $k ] . '"';
			}
		}
		if ( 'card' !== $a['layout'] ) {
			$parts[] = 'layout="' . $a['layout'] . '"';
		}
		foreach ( array_keys( self::STYLE ) as $k ) {
			if ( '' !== $a[ $k ] ) {
				$parts[] = $k . '="' . $a[ $k ] . '"';
			}
		}
		if ( '1' === $a['gift'] ) {
			$parts[] = 'gift="1"';
		}
		foreach ( array( 'services', 'group', 'addons' ) as $k ) {
			if ( '' !== $a[ $k ] ) {
				$parts[] = $k . '="' . $a[ $k ] . '"';
			}
		}
		return '[' . implode( ' ', $parts ) . ']';
	}

	/**
	 * Dropdown choices for the booking style, shared by every builder.
	 * Called "Booking style" in admin copy; flow / person / start in code.
	 *
	 * @return array{flow:array<string,string>,person:array<string,string>,start:array<string,string>}
	 */
	public static function styleChoices(): array {
		$default = __( 'Default for your business type', 'slotly-booking' );
		return array(
			'flow'   => array(
				''     => $default,
				'menu' => __( 'Menu: service first', 'slotly-booking' ),
				'team' => __( 'Team: choose the person first', 'slotly-booking' ),
			),
			'person' => array(
				''         => $default,
				'off'      => __( 'Off', 'slotly-booking' ),
				'chip'     => __( 'Optional, "With: Any available" by the times', 'slotly-booking' ),
				'required' => __( 'A step of its own', 'slotly-booking' ),
			),
			'start'  => array(
				''        => $default,
				'service' => __( 'Start at the service', 'slotly-booking' ),
				'times'   => __( 'Express: open on the soonest times (needs a service)', 'slotly-booking' ),
			),
		);
	}

	/**
	 * Every dropdown a builder shows after the place pickers: the booking style,
	 * then (when the site sells them) a course to open with and the gift voucher
	 * step. $plans is slug => name of switched-on courses, link-only ones too.
	 *
	 * @param array<string,string> $plans
	 * @return array<string,array<string,string>>
	 */
	public static function builderChoices( array $plans = array(), bool $vouchers = false, bool $group = false ): array {
		$out = self::styleChoices();
		if ( $group ) {
			$out['services'] = array(
				''     => __( 'One service', 'slotly-booking' ),
				'many' => __( 'Several services in one visit', 'slotly-booking' ),
			);
			$sizes           = array( '' => __( 'Off: one person', 'slotly-booking' ) );
			foreach ( range( 2, self::MAX_GROUP ) as $n ) {
				/* translators: %d: number of people */
				$sizes[ (string) $n ] = sprintf( __( 'Up to %d people', 'slotly-booking' ), $n );
			}
			$out['group'] = $sizes;
		}
		$out['addons'] = array(
			''    => __( 'Show add-ons', 'slotly-booking' ),
			'off' => __( 'Hide add-ons', 'slotly-booking' ),
		);
		if ( $plans ) {
			$out['plan'] = array( '' => __( 'None: people choose', 'slotly-booking' ) ) + $plans;
		}
		if ( $vouchers ) {
			$out['gift'] = array(
				''  => __( 'No', 'slotly-booking' ),
				'1' => __( 'Yes, open on the gift voucher', 'slotly-booking' ),
			);
		}
		return $out;
	}

	/** Labels for builderChoices(). @return array<string,string> */
	public static function builderLabels(): array {
		return self::styleLabels() + array(
			'plan' => __( 'Course or pack', 'slotly-booking' ),
			'gift' => __( 'Sell a gift voucher', 'slotly-booking' ),
			'services' => __( 'Services per booking', 'slotly-booking' ),
			'group'    => __( 'Group booking', 'slotly-booking' ),
			'addons'   => __( 'Add-ons', 'slotly-booking' ),
		);
	}

	/** Labels for the three booking style settings. @return array<string,string> */
	public static function styleLabels(): array {
		return array(
			'flow'   => __( 'Booking style', 'slotly-booking' ),
			'person' => __( 'Choose who they see', 'slotly-booking' ),
			'start'  => __( 'Start', 'slotly-booking' ),
		);
	}

	/**
	 * Options for a builder's dropdown: "Any" first, then the given slug => name list.
	 *
	 * @param array<string,string> $items
	 * @return array<string,string>
	 */
	public static function options( array $items, string $any ): array {
		return array( '' => $any ) + $items;
	}
}
