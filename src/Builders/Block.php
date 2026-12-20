<?php

declare(strict_types=1);

namespace Brandiv\Booking\Builders;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Brandiv\Booking\Frontend\WidgetShortcode;

/**
 * "Booking form" block for the block editor (Gutenberg), under Widgets.
 * Server rendered, so the page shows exactly what the shortcode shows.
 */
final class Block {
	public const NAME   = 'slotly/booking-form';
	public const HANDLE = 'bdvb-block-editor';

	public static function register(): void {
		if ( ! function_exists( 'register_block_type' ) ) {
			return;
		}
		wp_register_script(
			self::HANDLE,
			plugins_url( 'assets/builders/block.js', BDVB_FILE ),
			array( 'wp-blocks', 'wp-element', 'wp-block-editor', 'wp-components', 'wp-i18n' ),
			BDVB_VERSION,
			true
		);
		$text = array( 'type' => 'string', 'default' => '' );
		register_block_type(
			self::NAME,
			array(
				'api_version'     => 3,
				'editor_script'   => self::HANDLE,
				'attributes'      => array(
					'service'  => $text,
					'category' => $text,
					'clinic'   => $text,
					'layout'   => array( 'type' => 'string', 'default' => 'card' ),
					'flow'     => $text,
					'person'   => $text,
					'start'    => $text,
					'plan'     => $text,
					'gift'     => $text,
					'services' => $text,
					'group'    => $text,
					'addons'   => $text,
				),
				'supports'        => array( 'html' => false, 'align' => array( 'wide', 'full' ) ),
				'render_callback' => array( self::class, 'render' ),
			)
		);
	}

	/** The dropdown lists, only when the block editor opens (never on normal page views). */
	public static function editorData(): void {
		$c = Choices::all();
		wp_localize_script(
			self::HANDLE,
			'bdvbBlock',
			array(
				'product'    => \Brandiv\Booking\Branding\WhiteLabel::name(),
				'services'   => self::pairs( $c['services'] ),
				'categories' => self::pairs( $c['categories'] ),
				'clinics'    => self::pairs( $c['clinics'] ),
				'style'      => array_map( array( self::class, 'pairs' ), ShortcodeArgs::builderChoices( $c['plans'], $c['vouchers'], $c['group'] ) ),
				'styleLabels' => ShortcodeArgs::builderLabels(),
			)
		);
	}

	/** @param array<string,mixed> $attrs */
	public static function render( $attrs = array() ): string {
		return WidgetShortcode::render( ShortcodeArgs::clean( is_array( $attrs ) ? $attrs : array() ) );
	}

	/**
	 * @param array<string,string> $items
	 * @return list<array{value:string,label:string}>
	 */
	private static function pairs( array $items ): array {
		$out = array();
		foreach ( $items as $slug => $name ) {
			$out[] = array( 'value' => (string) $slug, 'label' => $name );
		}
		return $out;
	}
}
