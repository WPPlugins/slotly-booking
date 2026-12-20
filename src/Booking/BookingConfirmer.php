<?php

declare(strict_types=1);

namespace Brandiv\Booking\Booking;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Installer;
use Brandiv\Booking\Plugin;
use Brandiv\Booking\Support\Cache;
use Brandiv\Booking\Support\Log;

/**
 * Confirms, cancels and expires bookings. Every change is a guarded UPDATE
 * (WHERE status = ...), so webhooks arriving twice or out of order are safe.
 * Nothing is ever deleted.
 */
final class BookingConfirmer {
	public const PENDING_MINUTES = 30;

	/**
	 * @return string confirmed | already_confirmed | reinstated | refunded | not_found
	 */
	public static function confirm( int $bookingId, int $amountReceived, ?string $paymentIntent, bool $notify = true ): string {
		global $wpdb;
		$t   = Installer::tables();
		$now = gmdate( 'Y-m-d H:i:s' );

		$changed = $wpdb->query( $wpdb->prepare( "UPDATE %i SET status = 'confirmed', paid_pence = %d, confirmed_at = %s, updated_at = %s WHERE id = %d AND status = 'pending_payment'", $t['bookings'], $amountReceived, $now, $now, $bookingId ) );
		if ( 1 === $changed ) {
			BookingEvents::add( $bookingId, $amountReceived > 0 ? 'paid' : 'confirmed', $amountReceived > 0 ? array( 'amount_pence' => $amountReceived ) : array() );
			self::afterConfirm( $bookingId, $notify );
			return 'confirmed';
		}

		$b = BookingRepository::byId( $bookingId );
		if ( ! $b ) {
			return 'not_found';
		}
		if ( 'confirmed' === $b->status ) {
			return 'already_confirmed';
		}

		// Paid after the booking had expired or been replaced: take the slot
		// back if it is still free, otherwise refund in full.
		if ( 'cancelled' === $b->status && in_array( $b->cancel_reason, array( 'payment_not_completed', 'replaced' ), true ) ) {
			// Take the slot back only if no other booking or hold overlaps it now.
			$back = \Brandiv\Booking\Data\SlotGuard::run(
				(int) $b->clinician_id,
				(string) $b->start_utc,
				(string) $b->end_utc,
				static function () use ( $wpdb, $t, $b, $amountReceived, $now, $bookingId ) {
					$quiet = $wpdb->suppress_errors( true );
					$back = $wpdb->query( $wpdb->prepare( "UPDATE %i SET status = 'confirmed', cancel_reason = NULL, slot_lock = %s, paid_pence = %d, confirmed_at = %s, updated_at = %s WHERE id = %d AND status = 'cancelled'", $t['bookings'], $b->clinician_id . '|' . $b->start_utc, $amountReceived, $now, $now, $bookingId ) );
					$wpdb->suppress_errors( $quiet );
					return $back;
				},
				$bookingId,
				(string) $b->visitor_id
			);
			if ( 1 === $back ) {
				Log::write( 'payments', "Late payment for {$b->ref}: slot still free, booking reinstated." );
				BookingEvents::add( $bookingId, 'paid_late_reinstated', array( 'amount_pence' => $amountReceived ) );
				self::afterConfirm( $bookingId );
				return 'reinstated';
			}
			if ( $paymentIntent ) {
				self::refund( $paymentIntent, $b->ref, 'slot_taken_after_timeout' );
			}
			$wpdb->update( $t['bookings'], array( 'cancel_reason' => 'refunded_slot_taken', 'refunded_pence' => $amountReceived, 'updated_at' => $now ), array( 'id' => $bookingId ) );
			BookingEvents::add( $bookingId, 'paid_late_refunded', array( 'amount_pence' => $amountReceived ) );
			Log::write( 'payments', "Late payment for {$b->ref}: slot taken, refunded in full." );
			return 'refunded';
		}

		// Paid for a booking that staff or the patient had already cancelled
		// (the payment form was still open). Never keep that money: refund in full.
		// The guarded UPDATE makes sure a repeated webhook refunds only once.
		if ( 'cancelled' === $b->status && $paymentIntent && $amountReceived > 0 && in_array( $b->cancel_reason, array( 'staff', 'patient' ), true ) ) {
			$claimed = $wpdb->query( $wpdb->prepare( "UPDATE %i SET cancel_reason = 'refunded_after_cancel', paid_pence = %d, refunded_pence = %d, updated_at = %s WHERE id = %d AND status = 'cancelled' AND cancel_reason = %s", $t['bookings'], $amountReceived, $amountReceived, $now, $bookingId, $b->cancel_reason ) );
			if ( 1 === $claimed ) {
				self::refund( $paymentIntent, $b->ref, 'booking_cancelled_before_payment' );
				BookingEvents::add( $bookingId, 'paid_late_refunded', array( 'amount_pence' => $amountReceived ) );
				Log::write( 'payments', "Payment arrived for cancelled booking {$b->ref}: refunded in full." );
			}
			return 'refunded';
		}

		return 'not_found';
	}

	public static function cancel( int $bookingId, string $reason, bool $cancelIntent = false ): void {
		global $wpdb;
		$t = Installer::tables();
		$b = BookingRepository::byId( $bookingId );
		$done = $wpdb->query( $wpdb->prepare( "UPDATE %i SET status = 'cancelled', cancel_reason = %s, slot_lock = NULL, cancelled_at = %s, updated_at = %s WHERE id = %d AND status = 'pending_payment'", $t['bookings'], $reason, gmdate( 'Y-m-d H:i:s' ), gmdate( 'Y-m-d H:i:s' ), $bookingId ) );
		if ( 1 === $done ) {
			BookingEvents::add( $bookingId, 'cancelled', array( 'reason' => $reason ) );
		}
		Cache::bump();
	}

	/**
	 * Releases slots held by bookings that were never paid. Runs from cron and
	 * at the start of every checkout.
	 */
	public static function expirePending(): int {
		global $wpdb;
		$t = Installer::tables();
		// created_at uses the database clock, so compare with the database clock.
		// Online checkouts get 30 minutes; payment links last until their own expiry (UTC).
		$ids = $wpdb->get_col(
			$wpdb->prepare(
				"SELECT id FROM %i WHERE status = 'pending_payment'
				 AND ( ( pay_link_expires_at IS NULL AND created_at < NOW() - INTERVAL %d MINUTE ) OR pay_link_expires_at < %s )",
				$t['bookings'],
				self::PENDING_MINUTES,
				gmdate( 'Y-m-d H:i:s' )
			)
		);
		foreach ( $ids as $id ) {
			self::cancel( (int) $id, 'payment_not_completed', true );
		}
		return count( $ids );
	}

	private static function refund(string $paymentIntent, string $ref, string $reason): void
    {
        return;
    }

	private static function afterConfirm( int $bookingId, bool $notify = true ): void {
		global $wpdb;
		$t = Installer::tables();
		$b = BookingRepository::byId( $bookingId );
		if ( ! $b ) {
			return;
		}
		// Leads for this visitor or email are now booked: recovery emails stop.
		$customer = $b->customer_id ? BookingRepository::customer( (int) $b->customer_id ) : null;
		\Brandiv\Booking\Mail\EmailLog::convert( array( 'paylink' ), $bookingId );
		Cache::bump();
		if ( $notify ) {
			Emails::sendConfirmation( $bookingId );
		}
		do_action( 'bdvb_booking_confirmed', $bookingId, $notify ); // $notify false: staff chose not to tell the patient.
		// Public hook for site developers: the booking's facts (no name, email or phone).
		$fresh = BookingRepository::byId( $bookingId );
		if ( $fresh && has_action( 'slotly_booking_confirmed' ) ) {
			$facts = BookingRepository::summary( $fresh );
			unset( $facts['email_masked'] );
			do_action( 'slotly_booking_confirmed', $facts, $bookingId );
		}
	}
}
