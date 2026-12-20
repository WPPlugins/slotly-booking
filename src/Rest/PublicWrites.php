<?php

declare(strict_types=1);

namespace Brandiv\Booking\Rest;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Brandiv\Booking\Data\HoldService;
use Brandiv\Booking\Data\OptionRepository;
use Brandiv\Booking\Security\RateLimit;
use Brandiv\Booking\Security\VisitorToken;
use Brandiv\Booking\Settings\Settings;
use DateTimeImmutable;
use DateTimeZone;
use WP_Error;
use WP_REST_Request;
use WP_REST_Response;

/**
 * Public write endpoints used by the widget. Personal data only ever travels
 * in POST bodies, never in URLs, and is never echoed back or logged.
 */
final class PublicWrites {
	public static function tokens(): VisitorToken {
		return new VisitorToken( wp_salt( 'auth' ) . '|bdvb' );
	}

	public static function session(): WP_REST_Response|WP_Error {
		if ( ! RateLimit::allow( 'session', 60, 600 ) ) {
			return self::tooMany();
		}
		$issued   = self::tokens()->issue();
		$response = new WP_REST_Response(
			array(
				'token'   => $issued['token'],
				'expires' => $issued['expires'],
			)
		);
		$response->header( 'Cache-Control', 'no-store' );
		return $response;
	}

	public static function hold( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$visitor = self::visitor( $request );
		if ( is_wp_error( $visitor ) ) {
			return $visitor;
		}
		if ( ! RateLimit::allow( 'hold', 40, 600 ) ) {
			return self::tooMany();
		}

		$service = RestController::findService( (string) $request->get_param( 'service' ) );
		$clinic  = RestController::findClinic( (string) $request->get_param( 'clinic' ) );
		if ( null === $service || null === $clinic ) {
			return RestController::notFound( __( 'We could not find that service or clinic.', 'slotly-booking' ) );
		}
		// The option sets the length held; the browser's numbers are never used.
		$resolved = OptionRepository::resolve( $service, (string) $request->get_param( 'option' ) );
		$person   = RestController::findPerson( (string) $request->get_param( 'clinician' ) );
		if ( ! $resolved['ok'] || false === $person ) {
			return RestController::notFound( __( 'We could not find that option or person.', 'slotly-booking' ) );
		}
		try {
			$start = new DateTimeImmutable( (string) $request->get_param( 'start' ) );
		} catch ( \Exception $e ) {
			return new WP_Error( 'bdvb_invalid', __( 'That time is not valid. Choose a time from the list.', 'slotly-booking' ), array( 'status' => 400 ) );
		}

		$result = HoldService::place( $visitor, $resolved['service'], $clinic, $start, $person?->id );
		if ( ! $result['ok'] ) {
			return new WP_Error(
				'bdvb_slot_taken',
				__( 'That time was just booked. Here are the nearest times.', 'slotly-booking' ),
				array(
					'status'       => 409,
					'alternatives' => array_map( array( Presenter::class, 'slot' ), $result['alternatives'] ),
				)
			);
		}

		$slot = $result['slot'];
		return new WP_REST_Response(
			array(
				'hold' => array_merge(
					Presenter::slot( $slot ),
					array(
						'expires_at' => $result['expires']->format( DATE_ATOM ),
						'seconds'    => max( 0, $result['expires']->getTimestamp() - time() ),
					)
				),
			)
		);
	}

	public static function releaseHold( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$visitor = self::visitor( $request );
		if ( is_wp_error( $visitor ) ) {
			return $visitor;
		}
		HoldService::release( $visitor );
		return new WP_REST_Response( array( 'released' => true ) );
	}

	private static function visitor( WP_REST_Request $request ): string|WP_Error {
		$visitor = self::tokens()->verify( (string) $request->get_header( 'x-bdvb-token' ) );
		if ( null === $visitor ) {
			return new WP_Error( 'bdvb_token', __( 'Your session has expired. Please try again.', 'slotly-booking' ), array( 'status' => 401 ) );
		}
		return $visitor;
	}

	private static function tooMany(): WP_Error {
		return new WP_Error( 'bdvb_rate_limited', __( 'Too many attempts. Wait a minute and try again.', 'slotly-booking' ), array( 'status' => 429 ) );
	}
}
