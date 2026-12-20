<?php

declare(strict_types=1);

namespace Brandiv\Booking\Booking;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * What staff may do to a booking, by status. Pure PHP, unit tested.
 *
 *   pending_payment  can be cancelled (no money taken yet)
 *   confirmed        attended, no-show, reschedule, cancel (refund optional)
 *   attended         back to confirmed (undo)
 *   no_show          back to confirmed (undo), cancel
 *   cancelled        final
 */
final class BookingRules {
	private const STATUS_MOVES = array(
		'confirmed' => array( 'attended', 'no_show' ),
		'attended'  => array( 'confirmed' ),
		'no_show'   => array( 'confirmed' ),
	);

	public static function canSetStatus( string $from, string $to ): bool {
		return in_array( $to, self::STATUS_MOVES[ $from ] ?? array(), true );
	}

	public static function canCancel( string $status ): bool {
		return in_array( $status, array( 'pending_payment', 'confirmed', 'no_show' ), true );
	}

	/** A test booking can be removed unless it is marked attended (undo that first). */
	public static function canMarkTest( string $status ): bool {
		return 'cancelled' === $status || self::canCancel( $status );
	}

	public static function canReschedule( string $status ): bool {
		return 'confirmed' === $status;
	}

	/**
	 * @return array<string,bool> action => allowed (for the admin UI)
	 */
	public static function actions( string $status, int $refundable ): array {
		return array(
			'attended'   => self::canSetStatus( $status, 'attended' ),
			'no_show'    => self::canSetStatus( $status, 'no_show' ),
			'undo'       => in_array( $status, array( 'attended', 'no_show' ), true ),
			'reschedule' => self::canReschedule( $status ),
			'cancel'     => self::canCancel( $status ),
			'refund'     => $refundable > 0,
			'resend'     => in_array( $status, array( 'confirmed', 'attended' ), true ),
		);
	}

	/**
	 * Refund amount check. 'full' refunds what is left; 'part' needs 1p up to what is left.
	 *
	 * @return array{ok:bool,amount:int,error:string}
	 */
	public static function refundAmount( string $mode, ?int $requested, int $paid, int $refunded ): array {
		$left = max( 0, $paid - $refunded );
		if ( 'none' === $mode ) {
			return array( 'ok' => true, 'amount' => 0, 'error' => '' );
		}
		if ( 0 === $left ) {
			return array( 'ok' => false, 'amount' => 0, 'error' => __( 'Nothing left to refund on this booking.', 'slotly-booking' ) );
		}
		if ( 'full' === $mode ) {
			return array( 'ok' => true, 'amount' => $left, 'error' => '' );
		}
		if ( 'part' === $mode && null !== $requested && $requested > 0 && $requested <= $left ) {
			return array( 'ok' => true, 'amount' => $requested, 'error' => '' );
		}
		return array(
			'ok'     => false,
			'amount' => 0,
			/* translators: %s: amount left */
			'error'  => sprintf( __( 'Enter a refund between 1p and %s.', 'slotly-booking' ), '£' . number_format( $left / 100, 2 ) ),
		);
	}
}
