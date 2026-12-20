<?php

declare(strict_types=1);

namespace Brandiv\Booking\Builders;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Hooks the booking form into page builders. Each one only loads when its
 * builder is active, and every one renders the same [bdvb_booking] shortcode,
 * so builders without their own element (Brizy, Visual Composer and others)
 * use their Shortcode element.
 *
 * Speed: nothing here runs a query or loads a file on a normal page view.
 * The dropdown lists are read only inside an editor.
 */
final class Builders {
	public static function register(): void {
		add_action( 'init', array( Block::class, 'register' ) );
		add_action( 'enqueue_block_editor_assets', array( Block::class, 'editorData' ) );
		add_action( 'elementor/widgets/register', array( self::class, 'elementor' ) );
		add_action( 'elementor/elements/categories_registered', array( self::class, 'elementorCategory' ) );
		add_action( 'vc_before_init', array( WPBakery::class, 'register' ) );
		add_action( 'et_builder_ready', array( Divi::class, 'register' ) );
		// Builder previews draw widgets after the page loads, so the form script must already be there.
		add_action( 'elementor/preview/enqueue_scripts', array( \Brandiv\Booking\Frontend\Assets::class, 'enqueue' ) );
		add_action( 'wp_enqueue_scripts', array( self::class, 'previewAssets' ) );
	}

	/** Divi's visual builder and WPBakery's front-end editor: load the form script in their preview. */
	public static function previewAssets(): void {
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended -- read-only check of editor flags.
		if ( ( isset( $_GET['et_fb'] ) || isset( $_GET['vc_editable'] ) ) && current_user_can( 'edit_posts' ) ) {
			\Brandiv\Booking\Frontend\Assets::enqueue();
		}
	}

	/** @param object $manager \Elementor\Widgets_Manager */
	public static function elementor( $manager ): void {
		if ( ! class_exists( '\Elementor\Widget_Base' ) || ! method_exists( $manager, 'register' ) ) {
			return;
		}
		require_once __DIR__ . '/ElementorWidget.php';
		$manager->register( new ElementorWidget() );
	}

	/** @param object $elements \Elementor\Elements_Manager */
	public static function elementorCategory( $elements ): void {
		if ( method_exists( $elements, 'add_category' ) ) {
			$elements->add_category( 'slotly', array( 'title' => \Brandiv\Booking\Branding\WhiteLabel::name(), 'icon' => 'eicon-calendar' ) );
		}
	}
}
