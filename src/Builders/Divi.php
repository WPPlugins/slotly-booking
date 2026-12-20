<?php

declare(strict_types=1);

namespace Brandiv\Booking\Builders;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * "Booking form" module for Divi. Runs on et_builder_ready, so Divi's module
 * class exists; the module itself lives in DiviModule.php.
 */
final class Divi {
	public static function register(): void {
		if ( ! class_exists( '\ET_Builder_Module' ) ) {
			return;
		}
		require_once __DIR__ . '/DiviModule.php';
		new DiviModule();
	}

	/** True in wp-admin, Divi's visual builder or its AJAX calls. */
	public static function editing(): bool {
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended -- read-only check of a query flag.
		return is_admin() || wp_doing_ajax() || isset( $_GET['et_fb'] ) || ( function_exists( 'et_core_is_fb_enabled' ) && et_core_is_fb_enabled() );
	}
}
