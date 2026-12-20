<?php

declare(strict_types=1);

namespace Brandiv\Booking\Mail;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Pure rules for the sent-email log: viewing a stored email safely, resending
 * it with fresh tracking, the status shown in the table, and the custom HTML
 * layout admins can write under Emails › Design. No WordPress calls; unit tested.
 */
final class EmailLogRules {
	/** Where a tracked link can go, with the words shown to staff. */
	public const LINK_LABELS = array(
		'manage' => 'Manage my booking',
		'pay'    => 'Pay',
		'resume' => 'Finish booking',
		'book'   => 'Book',
		'map'    => 'Directions',
	);

	/** Tags in a custom layout. {content} is required; the rest are optional. */
	public const SHELL_TAGS = array( 'content', 'logo', 'business', 'footer', 'brand', 'preheader' );

	/**
	 * The stored email, made safe to show staff: the open pixel is removed (so
	 * looking at it never counts as the patient opening it) and links do nothing
	 * (so looking never counts as a click).
	 */
	public static function forView( string $html ): string {
		$html = (string) preg_replace( '#<img[^>]+bdvb_o=[^>]*>#i', '', $html );
		$lock = '<style>a{pointer-events:none;cursor:default}</style>';
		return false !== stripos( $html, '</head>' ) ? (string) preg_replace( '#</head>#i', $lock . '</head>', $html, 1 ) : $lock . $html;
	}

	/** Swaps the tracking token, so a resent email is counted on its own row. */
	public static function swapToken( string $html, string $old, string $new ): string {
		if ( ! preg_match( '/^[a-f0-9]{32}$/', $old ) || ! preg_match( '/^[a-f0-9]{32}$/', $new ) ) {
			return $html;
		}
		return str_replace( $old, $new, $html );
	}

	/**
	 * The furthest step an email reached.
	 *
	 * @param array<string,mixed> $row
	 */
	public static function status( array $row ): string {
		if ( empty( $row['sent'] ) ) {
			return 'failed';
		}
		if ( ! empty( $row['converted_at'] ) ) {
			return 'converted';
		}
		if ( ! empty( $row['clicked_at'] ) ) {
			return 'clicked';
		}
		if ( ! empty( $row['opened_at'] ) ) {
			return 'opened';
		}
		return 'sent';
	}

	/** What "converted" means for each kind of email. */
	public static function conversionLabel( string $kind ): string {
		if ( 'paylink' === $kind ) {
			return 'Paid';
		}
		if ( str_starts_with( $kind, 'recovery_' ) ) {
			return 'Booked';
		}
		return 'Attended';
	}

	/**
	 * Cleans a custom HTML layout. Scripts, frames, forms and event handlers are
	 * removed (mail apps block them anyway). It must keep {content}.
	 * Errors are codes: too_long, no_content.
	 *
	 * @return array{html:string,error:string}
	 */
	public static function cleanShell( string $html ): array {
		$html = trim( $html );
		if ( '' === $html ) {
			return array(
				'html'  => '',
				'error' => '',
			);
		}
		if ( strlen( $html ) > 60000 ) {
			return array(
				'html'  => '',
				'error' => 'too_long',
			);
		}
		$html = (string) preg_replace( '#<(script|iframe|object|embed|form|frameset|frame|applet)\b[^>]*>.*?</\1\s*>#is', '', $html );
		$html = (string) preg_replace( '#<(script|iframe|object|embed|form|input|button|frameset|frame|applet|meta\s+http-equiv)\b[^>]*/?>#is', '', $html );
		$html = (string) preg_replace( '#\s+on[a-z]+\s*=\s*("[^"]*"|\'[^\']*\'|[^\s>]+)#i', '', $html );
		$html = (string) preg_replace( '#(href|src)\s*=\s*(["\'])\s*(javascript|vbscript|data):[^"\']*\2#i', '$1=$2#$2', $html );
		if ( false === strpos( $html, '{content}' ) ) {
			return array(
				'html'  => $html,
				'error' => 'no_content',
			);
		}
		return array(
			'html'  => $html,
			'error' => '',
		);
	}

	/**
	 * Puts the email into the custom layout. Values are already safe HTML.
	 * The unsubscribe link and the open pixel are added even if the layout
	 * leaves them out, because recovery emails must always offer a way out.
	 *
	 * @param array<string,string> $parts content, logo, business, footer, brand, preheader, unsubscribe, pixel
	 */
	public static function applyShell( string $shell, array $parts ): string {
		$out = (string) preg_replace_callback(
			'/\{(' . implode( '|', self::SHELL_TAGS ) . ')\}/',
			static fn( $m ) => (string) ( $parts[ $m[1] ] ?? '' ),
			$shell
		);
		$tail = (string) ( $parts['unsubscribe'] ?? '' ) . (string) ( $parts['pixel'] ?? '' );
		if ( '' === $tail ) {
			return $out;
		}
		$at = strripos( $out, '</body>' );
		return false !== $at ? substr_replace( $out, $tail, $at, 0 ) : $out . $tail;
	}
}
