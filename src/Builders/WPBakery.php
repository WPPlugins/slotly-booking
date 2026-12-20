<?php

declare(strict_types=1);

namespace Brandiv\Booking\Builders;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * "Booking form" element for WPBakery Page Builder. WPBakery maps straight onto
 * the [bdvb_booking] shortcode, so it renders exactly like the shortcode.
 */
final class WPBakery {
	public static function register(): void {
		// vc_lean_map only builds the settings when WPBakery's editor asks for them.
		if ( function_exists( 'vc_lean_map' ) ) {
			vc_lean_map( \Brandiv\Booking\Frontend\WidgetShortcode::TAG, array( self::class, 'settings' ) );
		} elseif ( function_exists( 'vc_map' ) && is_admin() ) {
			vc_map( self::settings() );
		}
	}

	/** @return array<string,mixed> */
	public static function settings(): array {
		$c    = Choices::all();
		$drop = static function ( array $items, string $any ): array {
			// WPBakery wants label => value.
			return array_flip( ShortcodeArgs::options( $items, $any ) );
		};
		$labels = ShortcodeArgs::builderLabels();
		$style  = array();
		foreach ( ShortcodeArgs::builderChoices( $c['plans'] ?? array(), (bool) ( $c['vouchers'] ?? false ), (bool) ( $c['group'] ?? false ) ) as $key => $choices ) {
			$style[] = array( 'type' => 'dropdown', 'heading' => $labels[ $key ], 'param_name' => $key, 'value' => array_flip( $choices ) );
		}
		return array(
			'name'        => __( 'Booking form', 'slotly-booking' ),
			'base'        => \Brandiv\Booking\Frontend\WidgetShortcode::TAG,
			'category'    => \Brandiv\Booking\Branding\WhiteLabel::name(),
			'description' => __( 'People choose a service and time and book.', 'slotly-booking' ),
			'icon'        => 'dashicons dashicons-calendar-alt',
			'params'      => array(
				array( 'type' => 'dropdown', 'heading' => __( 'Service', 'slotly-booking' ), 'param_name' => 'service', 'value' => $drop( $c['services'], __( 'Let people choose', 'slotly-booking' ) ), 'admin_label' => true ),
				array( 'type' => 'dropdown', 'heading' => __( 'Category', 'slotly-booking' ), 'param_name' => 'category', 'value' => $drop( $c['categories'], __( 'All categories', 'slotly-booking' ) ) ),
				array( 'type' => 'dropdown', 'heading' => __( 'Location', 'slotly-booking' ), 'param_name' => 'clinic', 'value' => $drop( $c['clinics'], __( 'Let people choose', 'slotly-booking' ) ) ),
				array(
					'type'       => 'dropdown',
					'heading'    => __( 'Layout', 'slotly-booking' ),
					'param_name' => 'layout',
					'value'      => array(
						__( 'Card', 'slotly-booking' )            => 'card',
						__( 'Inline, no card', 'slotly-booking' ) => 'inline',
					),
				),
				...$style,
			),
		);
	}
}
