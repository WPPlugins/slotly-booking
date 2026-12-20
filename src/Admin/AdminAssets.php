<?php

declare(strict_types=1);

namespace Brandiv\Booking\Admin;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Loads the admin stylesheet (product tokens) only on our own admin pages.
 */
final class AdminAssets {
	public static function forPage( string $hook ): void {
		add_action(
			'admin_enqueue_scripts',
			static function ( string $current ) use ( $hook ): void {
				if ( $current !== $hook ) {
					return;
				}
				$file = BDVB_DIR . 'assets/dist/admin.css';
				wp_enqueue_style( 'bdvb-admin', plugins_url( 'assets/dist/admin.css', BDVB_FILE ), array(), is_file( $file ) ? (string) filemtime( $file ) : BDVB_VERSION );
			}
		);
	}
}
