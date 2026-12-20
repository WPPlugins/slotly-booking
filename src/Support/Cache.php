<?php

declare(strict_types=1);

namespace Brandiv\Booking\Support;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Short-lived response cache (transients, 60 s by default).
 * Every key includes a generation number; bump() invalidates everything at
 * once (on booking, rota or catalogue change) without scanning transients.
 */
final class Cache {
	public const GEN_OPTION = 'bdvb_cache_gen';
	public const TTL        = 60;

	/**
	 * @param array<string,mixed> $parts
	 * @param callable():mixed    $compute
	 */
	public static function remember( string $name, array $parts, callable $compute, int $ttl = self::TTL ): mixed {
		ksort( $parts );
		$key    = 'bdvb_' . $name . '_' . md5( self::generation() . '|' . wp_json_encode( $parts ) );
		$cached = get_transient( $key );
		if ( false !== $cached ) {
			return $cached;
		}
		$value = $compute();
		set_transient( $key, $value, $ttl );
		return $value;
	}

	public static function generation(): int {
		return (int) get_option( self::GEN_OPTION, 1 );
	}

	public static function bump(): void {
		update_option( self::GEN_OPTION, self::generation() + 1, false );
	}
}
