<?php

declare(strict_types=1);

namespace Brandiv\Booking\Domain;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Where "Get directions" goes for a clinic. Pure PHP; mirrored in
 * assets/src/shared/maps.js directionsUrl().
 *
 * A clinic's own Google Maps link (Clinics editor) wins. Otherwise Google Maps
 * directions to the street address and postcode: never the clinic's display
 * name alone ("Liverpool" finds the city) and never the map pin, which may be
 * only roughly placed.
 */
final class Directions {
	public static function url( string $mapsUrl, string $address, string $postcode, string $name = '' ): string {
		$own = self::clean( $mapsUrl );
		if ( null !== $own && '' !== $own ) {
			return $own;
		}
		$to = implode( ', ', array_filter( array( trim( $address ), trim( $postcode ) ) ) );
		return 'https://www.google.com/maps/dir/?api=1&destination=' . rawurlencode( '' !== $to ? $to : trim( $name ) );
	}

	/** '' for empty, the link for a valid https link, null when it is not one. */
	public static function clean( string $url ): ?string {
		$url = trim( $url );
		if ( '' === $url ) {
			return '';
		}
		if ( strlen( $url ) > 500 || ! filter_var( $url, FILTER_VALIDATE_URL ) || 'https' !== strtolower( (string) wp_parse_url( $url, PHP_URL_SCHEME ) ) ) {
			return null;
		}
		return $url;
	}
}
