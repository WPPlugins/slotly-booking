<?php

declare(strict_types=1);

namespace Brandiv\Booking\Builders;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Brandiv\Booking\Frontend\WidgetShortcode;

/**
 * Divi module. Divi's visual builder shows a placeholder; the page shows the live form.
 * Only required from Divi::register, after Divi has loaded ET_Builder_Module.
 */
final class DiviModule extends \ET_Builder_Module {
	/** @var string */
	public $slug = 'slotly_booking_form';

	/** @var string */
	public $vb_support = 'partial';

	public function init(): void {
		$this->name = esc_html__( 'Booking form', 'slotly-booking' );
	}

	/** @return array<string,array<string,mixed>> */
	public function get_fields(): array {
		// Divi asks for fields on page views too; read the lists only inside the builder.
		$c = Divi::editing() ? Choices::all() : array( 'services' => array(), 'categories' => array(), 'clinics' => array() );
		$labels = ShortcodeArgs::builderLabels();
		$style  = array();
		foreach ( ShortcodeArgs::builderChoices( $c['plans'] ?? array(), (bool) ( $c['vouchers'] ?? false ), (bool) ( $c['group'] ?? false ) ) as $key => $choices ) {
			$style[ $key ] = array(
				'label'       => esc_html( $labels[ $key ] ),
				'type'        => 'select',
				'options'     => $choices,
				'default'     => '',
				'toggle_slug' => 'main_content',
			);
		}
		return array(
			'service'  => array(
				'label'       => esc_html__( 'Service', 'slotly-booking' ),
				'type'        => 'select',
				'options'     => ShortcodeArgs::options( $c['services'], __( 'Let people choose', 'slotly-booking' ) ),
				'default'     => '',
				'toggle_slug' => 'main_content',
			),
			'category' => array(
				'label'       => esc_html__( 'Category', 'slotly-booking' ),
				'type'        => 'select',
				'options'     => ShortcodeArgs::options( $c['categories'], __( 'All categories', 'slotly-booking' ) ),
				'default'     => '',
				'toggle_slug' => 'main_content',
			),
			'clinic'   => array(
				'label'       => esc_html__( 'Location', 'slotly-booking' ),
				'type'        => 'select',
				'options'     => ShortcodeArgs::options( $c['clinics'], __( 'Let people choose', 'slotly-booking' ) ),
				'default'     => '',
				'toggle_slug' => 'main_content',
			),
			'layout'   => array(
				'label'       => esc_html__( 'Layout', 'slotly-booking' ),
				'type'        => 'select',
				'options'     => array(
					'card'   => __( 'Card', 'slotly-booking' ),
					'inline' => __( 'Inline, no card', 'slotly-booking' ),
				),
				'default'     => 'card',
				'toggle_slug' => 'main_content',
			),
		) + $style;
	}

	/**
	 * @param array<string,mixed> $attrs
	 * @param string|null         $content
	 * @param string              $render_slug
	 */
	public function render( $attrs, $content, $render_slug ): string {
		return WidgetShortcode::render( ShortcodeArgs::clean( (array) $this->props ) );
	}
}
