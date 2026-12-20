<?php

declare(strict_types=1);

namespace Brandiv\Booking\Rest;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Brandiv\Booking\Booking\BookingConfirmer;
use Brandiv\Booking\Booking\BookingRepository;
use Brandiv\Booking\Booking\CheckoutService;
use Brandiv\Booking\Plugin;
use Brandiv\Booking\Security\RateLimit;
use Brandiv\Booking\Support\Log;
use DateTimeImmutable;
use WP_Error;
use WP_REST_Request;
use WP_REST_Response;
use WP_REST_Server;

final class CheckoutRoutes {
	public static function register(): void {
		register_rest_route(
			RestController::NS,
			'/checkout',
			array(
				'methods'             => WP_REST_Server::CREATABLE,
				'callback'            => array( self::class, 'checkout' ),
				'permission_callback' => '__return_true',
			)
		);
		register_rest_route(
			RestController::NS,
			'/bookings/status',
			array(
				'methods'             => WP_REST_Server::CREATABLE,
				'callback'            => array( self::class, 'status' ),
				'permission_callback' => '__return_true',
			)
		);
	}

	public static function checkout( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$visitor = PublicWrites::tokens()->verify( (string) $request->get_header( 'x-bdvb-token' ) );
		if ( null === $visitor ) {
			return new WP_Error( 'bdvb_token', __( 'Your session has expired. Please try again.', 'slotly-booking' ), array( 'status' => 401 ) );
		}
		if ( ! RateLimit::allow( 'checkout', 20, 600 ) ) {
			return new WP_Error( 'bdvb_rate_limited', __( 'Too many attempts. Wait a minute and try again.', 'slotly-booking' ), array( 'status' => 429 ) );
		}

		$in      = (array) $request->get_json_params();
		$service = RestController::findService( (string) ( $in['service'] ?? '' ) );
		$clinic  = RestController::findClinic( (string) ( $in['clinic'] ?? '' ) );
		if ( null === $service || null === $clinic || ! $clinic->isOpen() ) {
			return RestController::notFound( __( 'We could not find that service or clinic.', 'slotly-booking' ) );
		}
		try {
			$start = new DateTimeImmutable( (string) ( $in['start'] ?? '' ) );
		} catch ( \Exception $e ) {
			return new WP_Error( 'bdvb_invalid', __( 'That time is not valid. Choose a time from the list.', 'slotly-booking' ), array( 'status' => 400 ) );
		}

		// Prices and length come from the option on the server, never from the browser.
		$resolved = \Brandiv\Booking\Data\OptionRepository::resolve( $service, is_scalar( $in['option'] ?? null ) ? (string) $in['option'] : '' );
		$person   = RestController::findPerson( is_scalar( $in['clinician'] ?? null ) ? (string) $in['clinician'] : '' );
		if ( ! $resolved['ok'] || false === $person ) {
			return RestController::notFound( __( 'We could not find that option or person.', 'slotly-booking' ) );
		}

		$result = CheckoutService::checkout( $visitor, $resolved['service'], $clinic, $start, $in, $resolved['option'], $person );
		if ( 'ok' === $result['code'] ) {
			$response = new WP_REST_Response( $result['data'] );
			$response->header( 'Cache-Control', 'no-store' );
			return $response;
		}

		return new WP_Error( $result['code'], self::message( $result['code'] ), array( 'status' => $result['status'] ) + $result['data'] );
	}

	/** Plain words for a checkout error code. */
	public static function message( string $code ): string {
		$messages = array(
			'bdvb_invalid_details'      => __( 'Check your details and try again.', 'slotly-booking' ),
			'bdvb_slot_taken'           => __( 'That time was just booked. Here are the nearest times.', 'slotly-booking' ),
			'bdvb_payments_unavailable' => __( 'Online payment is not available right now. You have not been charged.', 'slotly-booking' ),
			'bdvb_gate_answer'          => __( 'Answer the question about your earlier appointment first.', 'slotly-booking' ),
			'bdvb_gate_gap'             => __( 'This needs more time after your earlier appointment. Choose a later time.', 'slotly-booking' ),
			'bdvb_gate_missing'         => __( 'We could not find the earlier appointment this needs. Book that first.', 'slotly-booking' ),
			'bdvb_credit_unverified'    => __( 'Confirm your email with the code we sent before using your credit.', 'slotly-booking' ),
			'bdvb_credit_gone'          => __( 'That credit is no longer available. You have not been charged.', 'slotly-booking' ),
			'bdvb_plan_gone'            => __( 'That plan is no longer on sale. Choose again.', 'slotly-booking' ),
			'bdvb_voucher_bad'          => __( 'We could not use that voucher code. Check it and try again.', 'slotly-booking' ),
		);
		return $messages[ $code ] ?? '';
	}

	public static function status( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$visitor = PublicWrites::tokens()->verify( (string) $request->get_header( 'x-bdvb-token' ) );
		$booking = BookingRepository::byRef( (string) $request->get_param( 'ref' ) );
		// Only the visitor who made the booking can read it.
		if ( null === $visitor || null === $booking || ! hash_equals( (string) $booking->visitor_id, $visitor ) ) {
			return new WP_Error( 'bdvb_not_found', __( 'We could not find that booking.', 'slotly-booking' ), array( 'status' => 404 ) );
		}
		$data = BookingRepository::summary( $booking );
		if ( 'confirmed' === $booking->status ) {
			// For the thank-you page of the visitor who booked: who it is for (email and mobile partly hidden) and the manage link.
			$c = $booking->customer_id ? BookingRepository::customer( (int) $booking->customer_id ) : null;
			if ( $c ) {
				$phone           = (string) $c->phone;
				$data['patient'] = array(
					'name'  => trim( $c->first_name . ' ' . $c->last_name ),
					'first' => (string) $c->first_name,
					'phone' => strlen( $phone ) > 4 ? substr( $phone, 0, 3 ) . ' ••• ••' . substr( $phone, -3 ) : '',
				);
			}
			$data['manage_url'] = \Brandiv\Booking\Booking\Manage::url( \Brandiv\Booking\Booking\Manage::token( (int) $booking->id ) );
		}
		$response = new WP_REST_Response( $data );
		$response->header( 'Cache-Control', 'no-store' );
		return $response;
	}
}
