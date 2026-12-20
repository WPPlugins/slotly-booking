<?php

declare(strict_types=1);

namespace Brandiv\Booking\Mail;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Plain words for the team's new booking email (full patient details).
 * No database or network calls; unit tested.
 */
final class StaffNotice {
	/**
	 * "Google Ads", "Google search", "Referral (facebook.com)" and so on.
	 *
	 * @param array<string,mixed> $attribution
	 */
	public static function source( string $channel, array $attribution ): string {
		$labels = array(
			'google_ads'  => __( 'Google Ads', 'slotly-booking' ),
			'paid_social' => __( 'Paid social ads', 'slotly-booking' ),
			'other_ads'   => __( 'Other ads', 'slotly-booking' ),
			'seo'         => __( 'Search engine (not an ad)', 'slotly-booking' ),
			'social'      => __( 'Social media', 'slotly-booking' ),
			'email'       => __( 'Email', 'slotly-booking' ),
			'referral'    => __( 'Another website', 'slotly-booking' ),
			'phone'       => __( 'Booked by your team', 'slotly-booking' ),
			'direct'      => __( 'Direct (typed the address or a saved link)', 'slotly-booking' ),
		);
		if ( '' === $channel || ! isset( $labels[ $channel ] ) ) {
			return '';
		}
		$from = trim( (string) ( $attribution['utm_source'] ?? '' ) );
		if ( '' === $from && ! empty( $attribution['referrer'] ) ) {
			$from = (string) preg_replace( '/^www\./', '', (string) wp_parse_url( (string) $attribution['referrer'], PHP_URL_HOST ) );
		}
		$campaign = trim( (string) ( $attribution['utm_campaign'] ?? '' ) );
		$detail   = implode( ', ', array_filter( array( in_array( $channel, array( 'direct', 'phone' ), true ) ? '' : $from, $campaign ) ) );
		return $labels[ $channel ] . ( '' !== $detail ? ' (' . mb_substr( $detail, 0, 80 ) . ')' : '' );
	}

	/** A form answer as text: Yes or No for ticks, lists joined, blanks left out. */
	public static function answer( mixed $value ): string {
		if ( true === $value ) {
			return __( 'Yes', 'slotly-booking' );
		}
		if ( false === $value ) {
			return __( 'No', 'slotly-booking' );
		}
		if ( is_array( $value ) ) {
			return implode( ', ', array_filter( array_map( static fn( $v ) => is_scalar( $v ) ? trim( (string) $v ) : '', $value ) ) );
		}
		return is_scalar( $value ) ? trim( (string) $value ) : '';
	}
}
