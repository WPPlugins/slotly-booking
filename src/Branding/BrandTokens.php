<?php

declare(strict_types=1);

namespace Brandiv\Booking\Branding;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Builds the per-client brand token block for the widget:
 *   .bdvb-widget:not(#_){--bdvb-brand:#...;...}
 * The selector carries the same theme shield as the built CSS (scripts/css-shield.mjs),
 * so it still overrides the product defaults it is printed after.
 * Every value is validated; anything invalid falls back to the product default,
 * so a bad setting can never inject CSS.
 */
final class BrandTokens {
	/** The form root with the theme shield; must match scripts/css-shield.mjs. */
	public const ROOT = '.bdvb-widget:not(#_)';

	public const DEFAULTS = array(
		'brand'        => '#1F4FD8',
		'brand_ink'    => '#FFFFFF',
		'brand_dark'   => '#111827',
		'accent'       => '#7C3AED',
		'available'    => '#15803D',
		'radius'       => 8,
		'gradient'     => array(
			'enabled' => false,
			'angle'   => 135,
			'stops'   => array(),
		),
		'font_heading' => '',
		'font_body'    => '',
	);

	private const SYSTEM_STACK = '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif';

	/**
	 * @param array<string,mixed> $branding
	 * @return array<string,string> CSS custom property => value
	 */
	public static function vars( array $branding ): array {
		$b    = array_replace_recursive( self::DEFAULTS, $branding );
		$vars = array();

		foreach ( array( 'brand', 'brand_ink', 'brand_dark', 'accent', 'available' ) as $key ) {
			$value = is_string( $b[ $key ] ) && Color::isHex( $b[ $key ] ) ? $b[ $key ] : self::DEFAULTS[ $key ];
			$vars[ '--bdvb-' . str_replace( '_', '-', $key ) ] = Color::normalise( $value );
		}

		// Text versions that always pass 4.5:1 on white, so a client colour that
		// is too light for small text never makes the widget inaccessible.
		$vars['--bdvb-available-text'] = Color::accessibleShade( $vars['--bdvb-available'] );
		$vars['--bdvb-brand-text']     = Color::accessibleShade( $vars['--bdvb-brand'] );

		$radius                = (int) $b['radius'];
		$vars['--bdvb-radius'] = max( 0, min( 32, $radius ) ) . 'px';

		$vars['--bdvb-brand-gradient'] = self::gradient( (array) $b['gradient'] );
		$vars['--bdvb-font-heading']   = self::fontStack( (string) $b['font_heading'] );
		$vars['--bdvb-font-body']      = self::fontStack( (string) $b['font_body'] );

		return $vars;
	}

	/**
	 * @param array<string,mixed> $branding
	 */
	public static function css( array $branding, string $selector = self::ROOT ): string {
		$decl = array();
		foreach ( self::vars( $branding ) as $name => $value ) {
			$decl[] = $name . ':' . $value;
		}
		return $selector . '{' . implode( ';', $decl ) . '}';
	}

	/**
	 * @param array<string,mixed> $g
	 */
	public static function gradient( array $g ): string {
		if ( empty( $g['enabled'] ) ) {
			return 'none';
		}
		$stops = array_values( array_filter( (array) ( $g['stops'] ?? array() ), static fn( $s ) => is_string( $s ) && Color::isHex( $s ) ) );
		if ( count( $stops ) < 2 ) {
			return 'none';
		}
		$stops = array_slice( $stops, 0, 5 );
		$angle = ( (int) ( $g['angle'] ?? 135 ) % 360 + 360 ) % 360;
		$last  = count( $stops ) - 1;
		$parts = array();
		foreach ( $stops as $i => $stop ) {
			$parts[] = Color::normalise( $stop ) . ' ' . (int) round( $i / $last * 100 ) . '%';
		}
		return 'linear-gradient(' . $angle . 'deg,' . implode( ',', $parts ) . ')';
	}

	public static function fontStack( string $family ): string {
		$family = trim( $family );
		if ( '' === $family || ! preg_match( '/^[A-Za-z0-9 \-]{1,60}$/', $family ) ) {
			return self::SYSTEM_STACK;
		}
		return '"' . $family . '",' . self::SYSTEM_STACK;
	}
}
