<?php

declare(strict_types=1);

namespace Brandiv\Booking\Rest\Admin;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Brandiv\Booking\Rest\RestController;
use Brandiv\Booking\Support\Cache;
use Brandiv\Booking\Support\Log;
use WP_Error;
use WP_REST_Response;

/**
 * Shared helpers for bdvb/v1/admin/* routes.
 * Cookie auth: WordPress requires the wp_rest nonce (X-WP-Nonce header).
 * Every route checks a capability; every write is audited and clears caches.
 */
final class AdminRest {
	public static function route( string $path, string|array $methods, callable $callback, string $cap ): void {
		register_rest_route(
			RestController::NS,
			'/admin/' . ltrim( $path, '/' ),
			array(
				'methods'             => $methods,
				'callback'            => $callback,
				'permission_callback' => static fn() => current_user_can( $cap ),
			)
		);
	}

	/**
	 * @param array<string,string> $errors
	 */
	public static function invalid( array $errors ): WP_Error {
		return new WP_Error( 'bdvb_invalid', __( 'Check the highlighted fields.', 'slotly-booking' ), array( 'status' => 422, 'errors' => $errors ) );
	}

	public static function notFound(): WP_Error {
		return new WP_Error( 'bdvb_not_found', __( 'That item no longer exists. Refresh the page.', 'slotly-booking' ), array( 'status' => 404 ) );
	}

	public static function conflict( string $message ): WP_Error {
		return new WP_Error( 'bdvb_conflict', $message, array( 'status' => 409 ) );
	}

	/**
	 * Audit line (who, what, when; never personal data or secrets) and cache clear.
	 */
	public static function changed( string $what ): void {
		Log::write( 'audit', sprintf( 'User #%d %s', get_current_user_id(), $what ) );
		Cache::bump();
	}

	/**
	 * @param mixed $data
	 */
	public static function ok( $data, int $status = 200 ): WP_REST_Response {
		$r = new WP_REST_Response( $data, $status );
		$r->header( 'Cache-Control', 'no-store' );
		return $r;
	}

	/**
	 * @return array<string,mixed>
	 */
	public static function body( \WP_REST_Request $request ): array {
		return (array) ( $request->get_json_params() ?: $request->get_body_params() );
	}
}
