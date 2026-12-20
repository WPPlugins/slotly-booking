<?php

declare(strict_types=1);

namespace Brandiv\Booking\Builders;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Brandiv\Booking\Frontend\WidgetShortcode;

/**
 * "Booking form" widget for Elementor. Loaded only when Elementor registers
 * widgets (see Builders::elementor), so Elementor's classes always exist here.
 */
final class ElementorWidget extends \Elementor\Widget_Base {
	public function get_name(): string {
		return 'slotly_booking_form';
	}

	public function get_title(): string {
		return __( 'Booking form', 'slotly-booking' );
	}

	public function get_icon(): string {
		return 'eicon-calendar';
	}

	/** @return list<string> */
	public function get_categories(): array {
		return array( 'slotly', 'general' );
	}

	/** @return list<string> */
	public function get_keywords(): array {
		return array( 'booking', 'appointment', 'calendar', 'slotly-booking' );
	}

	protected function register_controls(): void {
		$c = Choices::all();
		$this->start_controls_section( 'content', array( 'label' => __( 'What the form shows', 'slotly-booking' ) ) );
		$this->add_control(
			'service',
			array(
				'label'       => __( 'Service', 'slotly-booking' ),
				'type'        => \Elementor\Controls_Manager::SELECT,
				'options'     => ShortcodeArgs::options( $c['services'], __( 'Let people choose', 'slotly-booking' ) ),
				'default'     => '',
				'description' => __( 'Pick one to skip straight to its times.', 'slotly-booking' ),
			)
		);
		$this->add_control(
			'category',
			array(
				'label'     => __( 'Category', 'slotly-booking' ),
				'type'      => \Elementor\Controls_Manager::SELECT,
				'options'   => ShortcodeArgs::options( $c['categories'], __( 'All categories', 'slotly-booking' ) ),
				'default'   => '',
				'condition' => array( 'service' => '' ),
			)
		);
		$this->add_control(
			'clinic',
			array(
				'label'   => __( 'Location', 'slotly-booking' ),
				'type'    => \Elementor\Controls_Manager::SELECT,
				'options' => ShortcodeArgs::options( $c['clinics'], __( 'Let people choose', 'slotly-booking' ) ),
				'default' => '',
			)
		);
		$this->add_control(
			'layout',
			array(
				'label'   => __( 'Layout', 'slotly-booking' ),
				'type'    => \Elementor\Controls_Manager::SELECT,
				'options' => array(
					'card'   => __( 'Card', 'slotly-booking' ),
					'inline' => __( 'Inline, no card', 'slotly-booking' ),
				),
				'default' => 'card',
			)
		);
		$labels = ShortcodeArgs::builderLabels();
		foreach ( ShortcodeArgs::builderChoices( $c['plans'] ?? array(), (bool) ( $c['vouchers'] ?? false ), (bool) ( $c['group'] ?? false ) ) as $key => $choices ) {
			$this->add_control(
				$key,
				array(
					'label'   => $labels[ $key ],
					'type'    => \Elementor\Controls_Manager::SELECT,
					'options' => $choices,
					'default' => '',
				)
			);
		}
		$this->end_controls_section();
	}

	protected function render(): void {
		$s = (array) $this->get_settings_for_display();
		// WidgetShortcode::render escapes everything it prints.
		echo WidgetShortcode::render( ShortcodeArgs::clean( $s ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
	}
}
