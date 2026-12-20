<?php

declare(strict_types=1);

namespace Brandiv\Booking\Rest\Admin;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Installer;
use Brandiv\Booking\Settings\Settings;
use WP_REST_Response;

/**
 * First-run setup: what is done so far, a booking page in one click and
 * "finished". Every other step reuses the normal admin routes.
 */
final class SetupRoutes {
	private const CAP   = 'bdvb_manage_settings';
	public const OPTION = 'bdvb_setup_done';

	public static function register(): void {
		AdminRest::route( 'setup', 'GET', array( self::class, 'state' ), self::CAP );
		AdminRest::route( 'setup/page', 'POST', array( self::class, 'page' ), self::CAP );
		AdminRest::route( 'setup/done', 'POST', array( self::class, 'done' ), self::CAP );
	}

	/** True until setup is finished or skipped, on a site with no services yet. */
	public static function needed(): bool {
		return ! get_option( self::OPTION ) && 0 === self::count( 'services' );
	}

	public static function state(): WP_REST_Response {
		$page = self::bookingPage();
		return AdminRest::ok(
			array(
				'done'       => (bool) get_option( self::OPTION ),
				'business'   => (string) Settings::get( 'business.name', '' ),
				'type'       => (string) Settings::get( 'terminology.type', 'clinic' ),
				'type_set'   => isset( ( (array) get_option( 'bdvb_settings', array() ) )['terminology']['type'] ),
				'clinics'    => self::count( 'clinics' ),
				'clinicians' => self::count( 'clinicians' ),
				'services'   => self::count( 'services' ),
				'sessions'   => self::count( 'sessions' ),
				'payments'   => false,
				'page'       => $page ? array( 'id' => $page->ID, 'url' => get_permalink( $page ), 'edit' => get_edit_post_link( $page->ID, 'raw' ), 'status' => $page->post_status ) : null,
			)
		);
	}

	/** Makes a draft "Book an appointment" page with the form on it, or returns the one there is. */
	public static function page(): WP_REST_Response {
		$page = self::bookingPage();
		if ( ! $page ) {
			$id = wp_insert_post(
				array(
					'post_type'    => 'page',
					'post_status'  => 'draft',
					'post_title'   => __( 'Book an appointment', 'slotly-booking' ),
					'post_content' => '<!-- wp:shortcode -->[bdvb_booking]<!-- /wp:shortcode -->',
				),
				true
			);
			if ( is_wp_error( $id ) ) {
				return AdminRest::ok( array( 'error' => __( 'The page could not be made. Add [bdvb_booking] to any page instead.', 'slotly-booking' ) ), 500 );
			}
			AdminRest::changed( "created booking page #{$id}" );
			$page = get_post( $id );
		}
		return AdminRest::ok( array( 'id' => $page->ID, 'url' => get_permalink( $page ), 'edit' => get_edit_post_link( $page->ID, 'raw' ), 'status' => $page->post_status ) );
	}

	public static function done(): WP_REST_Response {
		update_option( self::OPTION, gmdate( 'Y-m-d H:i:s' ), false );
		AdminRest::changed( 'finished setup' );
		return AdminRest::ok( array( 'done' => true ) );
	}

	private static function bookingPage(): ?\WP_Post {
		$found = get_posts(
			array(
				'post_type'      => 'page',
				'post_status'    => array( 'publish', 'draft', 'pending', 'private' ),
				's'              => '[bdvb_booking',
				'posts_per_page' => 1,
				'orderby'        => 'date',
				'order'          => 'ASC',
			)
		);
		return $found[0] ?? null;
	}

	private static function count( string $table ): int {
		global $wpdb;
		$t = Installer::tables();
		return (int) $wpdb->get_var( $wpdb->prepare( 'SELECT COUNT(*) FROM %i', $t[ $table ] ) );
	}
}
