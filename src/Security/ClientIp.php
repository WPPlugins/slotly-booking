<?php

declare(strict_types=1);

namespace Brandiv\Booking\Security;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * The visitor's real IP address, for rate limits only (it is hashed, never stored).
 *
 * Behind Cloudflare, a load balancer or a host proxy every visitor arrives from a
 * handful of proxy IPs, so limiting on REMOTE_ADDR alone would lock everyone out at
 * once. Forwarded headers can be faked, so they are only believed when:
 *  - the request really comes from Cloudflare (CF-Connecting-IP), or
 *  - the site names its proxy header in wp-config.php:
 *      define( 'BDVB_TRUSTED_PROXY_HEADER', 'HTTP_X_FORWARDED_FOR' );
 * Pure PHP, unit tested.
 */
final class ClientIp {
	/** Cloudflare's published ranges (https://www.cloudflare.com/ips/). */
	private const CLOUDFLARE = array(
		'173.245.48.0/20', '103.21.244.0/22', '103.22.200.0/22', '103.31.4.0/22', '141.101.64.0/18',
		'108.162.192.0/18', '190.93.240.0/20', '188.114.96.0/20', '197.234.240.0/22', '198.41.128.0/17',
		'162.158.0.0/15', '104.16.0.0/13', '104.24.0.0/14', '172.64.0.0/13', '131.0.72.0/22',
		'2400:cb00::/32', '2606:4700::/32', '2803:f800::/32', '2405:b500::/32', '2405:8100::/32',
		'2a06:98c0::/29', '2c0f:f248::/32',
	);

	/**
	 * @param array<string,mixed> $server $_SERVER
	 */
	public static function from( array $server, string $trustedHeader = '' ): string {
		$remote = self::valid( (string) ( $server['REMOTE_ADDR'] ?? '' ) ) ?? '';

		if ( '' !== $trustedHeader && isset( $server[ $trustedHeader ] ) ) {
			// The proxy appends the address it saw, so the last entry is the one to trust.
			$parts = array_map( 'trim', explode( ',', (string) $server[ $trustedHeader ] ) );
			$ip    = self::valid( (string) end( $parts ) );
			if ( null !== $ip ) {
				return $ip;
			}
		}

		if ( isset( $server['HTTP_CF_CONNECTING_IP'] ) && '' !== $remote && self::inRanges( $remote, self::CLOUDFLARE ) ) {
			$ip = self::valid( (string) $server['HTTP_CF_CONNECTING_IP'] );
			if ( null !== $ip ) {
				return $ip;
			}
		}
		return $remote;
	}

	/**
	 * True when the request carries proxy headers that are not being used
	 * (shown as a warning on System status).
	 *
	 * @param array<string,mixed> $server
	 */
	public static function proxyIgnored( array $server, string $trustedHeader = '' ): bool {
		$forwarded = isset( $server['HTTP_X_FORWARDED_FOR'] ) || isset( $server['HTTP_X_REAL_IP'] ) || isset( $server['HTTP_CF_CONNECTING_IP'] );
		return $forwarded && self::from( $server, $trustedHeader ) === ( self::valid( (string) ( $server['REMOTE_ADDR'] ?? '' ) ) ?? '' );
	}

	/** @param string[] $ranges */
	public static function inRanges( string $ip, array $ranges ): bool {
		$bin = @inet_pton( $ip ); // phpcs:ignore WordPress.PHP.NoSilencedErrors
		if ( false === $bin ) {
			return false;
		}
		foreach ( $ranges as $cidr ) {
			[ $net, $bits ] = explode( '/', $cidr );
			$netBin         = @inet_pton( $net ); // phpcs:ignore WordPress.PHP.NoSilencedErrors
			if ( false === $netBin || strlen( $netBin ) !== strlen( $bin ) ) {
				continue;
			}
			$bits  = (int) $bits;
			$bytes = intdiv( $bits, 8 );
			if ( substr( $bin, 0, $bytes ) !== substr( $netBin, 0, $bytes ) ) {
				continue;
			}
			$rest = $bits % 8;
			if ( 0 === $rest ) {
				return true;
			}
			$mask = ( 0xFF << ( 8 - $rest ) ) & 0xFF;
			if ( ( ord( $bin[ $bytes ] ) & $mask ) === ( ord( $netBin[ $bytes ] ) & $mask ) ) {
				return true;
			}
		}
		return false;
	}

	private static function valid( string $ip ): ?string {
		$ip = trim( $ip );
		return false !== filter_var( $ip, FILTER_VALIDATE_IP ) ? $ip : null;
	}
}
