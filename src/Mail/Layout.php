<?php

declare(strict_types=1);

namespace Brandiv\Booking\Mail;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Branded HTML email: table layout and inline styles so it looks the same in
 * Gmail, Outlook and Apple Mail. Pure (escaping uses htmlspecialchars), unit tested.
 */
final class Layout {
	/**
	 * @param array{
	 *   business:string, brand:string, logo?:string, heading:string, intro:string,
	 *   rows?:array<string,string>, button?:array{0:string,1:string}|null,
	 *   links?:array<int,array{0:string,1:string}>, note?:string, section?:array{0:string,1:string}|null,
	 *   footer?:string, unsubscribe?:string, pixel?:string, preheader?:string, shell?:string
	 * } $p
	 */
	public static function html( array $p ): string {
		$e      = static fn( string $s ) => htmlspecialchars( $s, ENT_QUOTES, 'UTF-8' );
		$brand  = preg_match( '/^#[0-9A-Fa-f]{6}$/', $p['brand'] ) ? $p['brand'] : '#0071E3';
		$font   = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
		$rows   = '';
		foreach ( (array) ( $p['rows'] ?? array() ) as $label => $value ) {
			$rows .= '<tr><td style="padding:10px 0;border-bottom:1px solid #E5E5EA;color:#6E6E73;font-size:14px;width:38%;vertical-align:top">' . $e( (string) $label ) . '</td>'
				. '<td style="padding:10px 0;border-bottom:1px solid #E5E5EA;color:#1D1D1F;font-size:15px;font-weight:600;text-align:right">' . $e( (string) $value ) . '</td></tr>';
		}
		$logo = ! empty( $p['logo'] )
			? '<img src="' . $e( $p['logo'] ) . '" alt="' . $e( $p['business'] ) . '" height="36" style="display:block;height:36px;width:auto;border:0">'
			: '<span style="font-size:17px;font-weight:700;color:#1D1D1F;letter-spacing:-0.01em">' . $e( $p['business'] ) . '</span>';
		$links = '';
		foreach ( (array) ( $p['links'] ?? array() ) as [ $label, $url ] ) {
			$links .= '<a href="' . $e( $url ) . '" style="color:' . $brand . ';text-decoration:none;font-weight:600;font-size:14px;margin-right:18px">' . $e( $label ) . '</a>';
		}
		$button = ! empty( $p['button'][0] ) && ! empty( $p['button'][1] )
			? '<table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px 0 8px"><tr><td style="border-radius:999px;background:' . $brand . '">'
				. '<a href="' . $e( $p['button'][1] ) . '" style="display:inline-block;padding:14px 28px;color:#FFFFFF;text-decoration:none;font-weight:600;font-size:16px;border-radius:999px">' . $e( $p['button'][0] ) . '</a></td></tr></table>'
			: '';
		$section = ! empty( $p['section'][1] )
			? '<div style="margin:20px 0 0;padding:16px 18px;background:#F5F5F7;border-radius:14px"><div style="font-size:14px;font-weight:700;color:#1D1D1F;margin:0 0 4px">' . $e( $p['section'][0] ) . '</div><div style="font-size:14px;line-height:21px;color:#424245">' . nl2br( $e( $p['section'][1] ) ) . '</div></div>'
			: '';
		$content = '<h1 style="margin:0 0 10px;font-size:26px;line-height:32px;font-weight:700;letter-spacing:-0.02em;color:#1D1D1F">' . $e( $p['heading'] ) . '</h1>'
			. '<p style="margin:0 0 8px;font-size:16px;line-height:24px;color:#424245">' . nl2br( $e( $p['intro'] ) ) . '</p>'
			. ( '' !== $rows ? '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:18px 0 4px;border-collapse:collapse">' . $rows . '</table>' : '' )
			. $button
			. ( '' !== $links ? '<p style="margin:14px 0 0">' . $links . '</p>' : '' )
			. ( ! empty( $p['note'] ) ? '<p style="margin:18px 0 0;font-size:14px;line-height:21px;color:#6E6E73">' . nl2br( $e( $p['note'] ) ) . '</p>' : '' )
			. $section;
		$footer = ! empty( $p['footer'] ) ? nl2br( $e( $p['footer'] ) ) : $e( $p['business'] );
		$unsub  = ! empty( $p['unsubscribe'] ) ? '<a href="' . $e( $p['unsubscribe'] ) . '" style="color:#86868B">' . $e( (string) ( $p['unsubscribe_label'] ?? 'Stop these reminders' ) ) . '</a>' : '';
		$pixel  = ! empty( $p['pixel'] ) ? '<img src="' . $e( $p['pixel'] ) . '" width="1" height="1" alt="" style="display:block;border:0">' : '';

		// A custom layout from Emails › Design wraps the same content.
		if ( ! empty( $p['shell'] ) && false !== strpos( (string) $p['shell'], '{content}' ) ) {
			return EmailLogRules::applyShell(
				(string) $p['shell'],
				array(
					'content'     => $content,
					'logo'        => $logo,
					'business'    => $e( $p['business'] ),
					'footer'      => $footer,
					'brand'       => $brand,
					'preheader'   => $e( (string) ( $p['preheader'] ?? '' ) ),
					'unsubscribe' => '' !== $unsub ? '<p style="text-align:center;font-size:13px">' . $unsub . '</p>' : '',
					'pixel'       => $pixel,
				)
			);
		}

		return '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light"></head>'
			. '<body style="margin:0;padding:0;background:#F5F5F7">'
			. ( ! empty( $p['preheader'] ) ? '<div style="display:none;max-height:0;overflow:hidden;opacity:0">' . $e( $p['preheader'] ) . '</div>' : '' )
			. '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F5F5F7;font-family:' . $font . '"><tr><td align="center" style="padding:32px 16px">'
			. '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px">'
			. '<tr><td style="padding:0 8px 18px">' . $logo . '</td></tr>'
			. '<tr><td style="background:#FFFFFF;border-radius:22px;padding:32px 28px;box-shadow:0 2px 12px rgba(0,0,0,0.05)">'
			. $content
			. '</td></tr>'
			. '<tr><td style="padding:18px 8px 0;font-size:13px;line-height:19px;color:#86868B">' . $footer
			. ( '' !== $unsub ? '<br>' . $unsub : '' )
			. '</td></tr></table></td></tr></table>'
			. $pixel
			. '</body></html>';
	}
}
