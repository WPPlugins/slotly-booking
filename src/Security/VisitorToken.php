<?php

declare(strict_types=1);

namespace Brandiv\Booking\Security;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Signed, short-lived visitor token for the public write endpoints (holds,
 * leads). Issued by POST /session, which is never page cached, so it works
 * on fully cached pages where a WordPress nonce would go stale.
 *
 * Format: <visitorId>.<expiresUnix>.<hmac>
 */
final class VisitorToken {
	public const TTL = 7200;

	public function __construct( private string $key ) {}

	/**
	 * @return array{token:string,visitor:string,expires:int}
	 */
	public function issue( ?int $now = null ): array {
		$visitor = bin2hex( random_bytes( 16 ) );
		$expires = ( $now ?? time() ) + self::TTL;
		return array(
			'token'   => $visitor . '.' . $expires . '.' . $this->sign( $visitor, $expires ),
			'visitor' => $visitor,
			'expires' => $expires,
		);
	}

	/**
	 * @return string|null visitor id when valid
	 */
	public function verify( string $token, ?int $now = null ): ?string {
		$parts = explode( '.', $token );
		if ( 3 !== count( $parts ) || ! preg_match( '/^[a-f0-9]{32}$/', $parts[0] ) || ! ctype_digit( $parts[1] ) ) {
			return null;
		}
		[ $visitor, $expires, $sig ] = $parts;
		if ( (int) $expires < ( $now ?? time() ) ) {
			return null;
		}
		return hash_equals( $this->sign( $visitor, (int) $expires ), $sig ) ? $visitor : null;
	}

	private function sign( string $visitor, int $expires ): string {
		return hash_hmac( 'sha256', $visitor . '|' . $expires, $this->key );
	}
}
