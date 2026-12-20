<?php

declare(strict_types=1);

namespace Brandiv\Booking\Mail;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Patient email templates: defaults, client overrides (Settings > Emails)
 * and {placeholder} filling. Pure except for __() so it is unit tested.
 *
 * Every template has: enabled, subject, heading, intro, button, note.
 * Placeholders: {first_name} {business} {service} {clinic} {when} {date}
 * {time} {ref} {amount} {old_when} {expires} {phone}.
 */
final class Templates {
	public const KEYS = array( 'confirmation', 'reminder', 'reschedule', 'cancellation', 'paylink', 'recovery_1', 'recovery_2', 'recovery_3' );
	/** The emails of the free edition (no payment links or recovery emails). */
	public const LITE_KEYS = array( 'confirmation', 'reminder', 'reschedule', 'cancellation' );

	/**
	 * The templates this edition sends.
	 *
	 * @return string[]
	 */
	public static function keys(): array {
		return self::LITE_KEYS;
	}
	public const FIELDS = array( 'subject', 'heading', 'intro', 'button', 'note' );
	public const PLACEHOLDERS = array( 'first_name', 'business', 'service', 'clinic', 'when', 'date', 'time', 'ref', 'amount', 'old_when', 'expires', 'phone' );

	/**
	 * @return array<string,array<string,mixed>>
	 */
	public static function defaults(): array {
		return array(
			'confirmation' => array(
				'label'   => __( 'Booking confirmed', 'slotly-booking' ),
				'when'    => __( 'As soon as a booking is confirmed', 'slotly-booking' ),
				'enabled' => true,
				'subject' => __( 'Booking confirmed: {business}, {when}', 'slotly-booking' ),
				'heading' => __( "You're booked", 'slotly-booking' ),
				'intro'   => __( 'Hello {first_name}, your appointment is confirmed. Everything you need is below.', 'slotly-booking' ),
				'button'  => __( 'Manage my booking', 'slotly-booking' ),
				'note'    => '',
			),
			'reminder'     => array(
				'label'   => __( 'Appointment reminder', 'slotly-booking' ),
				'when'    => __( '2 days, 1 day and 2 hours before the appointment', 'slotly-booking' ),
				'enabled' => true,
				'subject' => __( 'Reminder: {service} {when}', 'slotly-booking' ),
				'heading' => __( 'See you soon', 'slotly-booking' ),
				'intro'   => __( 'Hello {first_name}, this is a reminder of your appointment. If you need to change it, use the button below.', 'slotly-booking' ),
				'button'  => __( 'Manage my booking', 'slotly-booking' ),
				'note'    => '',
			),
			'reschedule'   => array(
				'label'   => __( 'New time', 'slotly-booking' ),
				'when'    => __( 'When a booking moves to another time', 'slotly-booking' ),
				'enabled' => true,
				'subject' => __( 'New time for your booking: {business}, {when}', 'slotly-booking' ),
				'heading' => __( 'Your booking has moved', 'slotly-booking' ),
				'intro'   => __( 'Hello {first_name}, your appointment has moved from {old_when} to the time below.', 'slotly-booking' ),
				'button'  => __( 'Manage my booking', 'slotly-booking' ),
				'note'    => '',
			),
			'cancellation' => array(
				'label'   => __( 'Booking cancelled', 'slotly-booking' ),
				'when'    => __( 'When a booking is cancelled', 'slotly-booking' ),
				'enabled' => true,
				'subject' => __( 'Booking cancelled: {business}, {ref}', 'slotly-booking' ),
				'heading' => __( 'Your booking is cancelled', 'slotly-booking' ),
				'intro'   => __( 'Hello {first_name}, your appointment below has been cancelled.', 'slotly-booking' ),
				'button'  => __( 'Book a new time', 'slotly-booking' ),
				'note'    => '',
			),
			'paylink'      => array(
				'label'   => __( 'Payment link', 'slotly-booking' ),
				'when'    => __( 'When staff book by phone and ask the patient to pay online', 'slotly-booking' ),
				'enabled' => true,
				'subject' => __( 'Pay to confirm your booking: {business}, {when}', 'slotly-booking' ),
				'heading' => __( 'Pay for your booking', 'slotly-booking' ),
				'intro'   => __( 'Hello {first_name}, we are holding the appointment below for you. Pay {amount} online to confirm it.', 'slotly-booking' ),
				'button'  => __( 'Pay and confirm', 'slotly-booking' ),
				'note'    => __( 'This link works until {expires}. After that the time is released.', 'slotly-booking' ),
			),
			'recovery_1'   => array(
				'label'   => __( 'Recovery email 1', 'slotly-booking' ),
				'when'    => __( 'First reminder to someone who did not finish booking', 'slotly-booking' ),
				'enabled' => true,
				'subject' => __( 'Finish your booking with {business}', 'slotly-booking' ),
				'heading' => __( 'Finish your booking', 'slotly-booking' ),
				'intro'   => __( 'Hello {first_name}, you started booking {service} but did not finish. Your details are saved, so it only takes a moment.', 'slotly-booking' ),
				'button'  => __( 'Finish my booking', 'slotly-booking' ),
				'note'    => '',
			),
			'recovery_2'   => array(
				'label'   => __( 'Recovery email 2', 'slotly-booking' ),
				'when'    => __( 'Second reminder, with the next free times', 'slotly-booking' ),
				'enabled' => true,
				'subject' => __( 'Times are still free for {service}', 'slotly-booking' ),
				'heading' => __( 'Finish your booking', 'slotly-booking' ),
				'intro'   => __( 'Hello {first_name}, there are still times for {service}. Here are the next free ones.', 'slotly-booking' ),
				'button'  => __( 'Choose a time', 'slotly-booking' ),
				'note'    => '',
			),
			'recovery_3'   => array(
				'label'   => __( 'Recovery email 3', 'slotly-booking' ),
				'when'    => __( 'Last reminder', 'slotly-booking' ),
				'enabled' => true,
				'subject' => __( 'Last reminder: finish your booking', 'slotly-booking' ),
				'heading' => __( 'Last reminder: finish your booking', 'slotly-booking' ),
				'intro'   => __( 'Hello {first_name}, this is our last reminder about your {service} booking. If you no longer need it, you can ignore this email.', 'slotly-booking' ),
				'button'  => __( 'Finish my booking', 'slotly-booking' ),
				'note'    => '',
			),
		);
	}

	/**
	 * Defaults with the client's overrides on top (empty override = default).
	 *
	 * @param array<string,array<string,mixed>> $overrides
	 * @return array<string,mixed>
	 */
	public static function get( string $key, array $overrides = array() ): array {
		$t = self::defaults()[ $key ] ?? array();
		foreach ( (array) ( $overrides[ $key ] ?? array() ) as $field => $value ) {
			if ( 'enabled' === $field ) {
				$t['enabled'] = (bool) $value;
			} elseif ( in_array( $field, self::FIELDS, true ) && is_string( $value ) && '' !== trim( $value ) ) {
				$t[ $field ] = $value;
			}
		}
		return $t;
	}

	/**
	 * Fills {placeholders}. Unknown ones stay as typed so mistakes are visible.
	 *
	 * @param array<string,string> $vars
	 */
	public static function fill( string $text, array $vars ): string {
		return (string) preg_replace_callback(
			'/\{([a-z_]+)\}/',
			static fn( $m ) => array_key_exists( $m[1], $vars ) ? (string) $vars[ $m[1] ] : $m[0],
			$text
		);
	}

	/**
	 * Validates one template edit. Returns clean data and field errors.
	 *
	 * @param array<string,mixed> $in
	 * @return array{data:array<string,mixed>,errors:array<string,string>}
	 */
	public static function clean( array $in ): array {
		$data = array( 'enabled' => ! empty( $in['enabled'] ) );
		$e    = array();
		$max  = array( 'subject' => 200, 'heading' => 120, 'intro' => 1200, 'button' => 60, 'note' => 600 );
		foreach ( self::FIELDS as $f ) {
			$v = trim( wp_strip_all_tags( (string) ( $in[ $f ] ?? '' ) ) );
			if ( mb_strlen( $v ) > $max[ $f ] ) {
				/* translators: %d: characters */
				$e[ $f ] = sprintf( __( 'Keep this under %d characters.', 'slotly-booking' ), $max[ $f ] );
			}
			preg_match_all( '/\{([a-z_]+)\}/', $v, $m );
			$bad = array_diff( $m[1], self::PLACEHOLDERS );
			if ( $bad ) {
				/* translators: %s: placeholder */
				$e[ $f ] = sprintf( __( '{%s} is not a placeholder we can fill in.', 'slotly-booking' ), reset( $bad ) );
			}
			$data[ $f ] = $v;
		}
		return array(
			'data'   => $data,
			'errors' => $e,
		);
	}
}
