<?php

declare(strict_types=1);

namespace Brandiv\Booking\Security;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Brandiv\Booking\Plugin;

/**
 * Fixed-window rate limit per hashed IP (the IP itself is never stored).
 * The IP is the visitor's real one behind Cloudflare or a named proxy (ClientIp).
 * The window starts at the first hit and does not slide, so a shared office
 * or mobile IP is never locked out for longer than one window.
 *
 * Limits are 10x on local sites (automated tests) and can be tuned with the
 * filter 'bdvb_rate_limit' ( $max, $bucket ).
 */
final class RateLimit {
	public static function allow( string $bucket, int $max, int $windowSeconds ): bool {
		if ( 'local' === Plugin::environment()->type() ) {
			$max *= 10;
		}
		$max = (int) apply_filters( 'bdvb_rate_limit', $max, $bucket );

		$ip    = self::ip();
		$key   = 'bdvb_rl_' . $bucket . '_' . substr( hash_hmac( 'sha256', $ip, wp_salt( 'nonce' ) ), 0, 20 );
		$now   = time();
		$state = get_transient( $key );
		$state = is_array( $state ) && isset( $state['n'], $state['until'] ) && $state['until'] > $now
			? $state
			: array( 'n' => 0, 'until' => $now + $windowSeconds );

		if ( $state['n'] >= $max ) {
			return false;
		}
		++$state['n'];
		set_transient( $key, $state, max( 1, $state['until'] - $now ) );
		return true;
	}

	/** The visitor's real IP (see ClientIp: proxies and Cloudflare are handled). */
	public static function ip(): string {
		return ClientIp::from( $_SERVER, self::trustedHeader() ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
	}

	public static function trustedHeader(): string {
		$header = defined( 'BDVB_TRUSTED_PROXY_HEADER' ) ? (string) constant( 'BDVB_TRUSTED_PROXY_HEADER' ) : '';
		return (string) apply_filters( 'bdvb_trusted_proxy_header', $header );
	}
}
