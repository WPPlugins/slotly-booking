<?php

declare(strict_types=1);

namespace Brandiv\Booking;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use RuntimeException;

/**
 * Single place for "where are we running" decisions.
 * wp_get_environment_type() returns 'production' when nothing is set, so every
 * guard fails safe.
 */
final class Environment {
	public function __construct(
		private string $type,
		private string $host = '',
	) {}

	public static function fromWordPress(): self {
		$host = (string) wp_parse_url( home_url(), PHP_URL_HOST );
		return new self( wp_get_environment_type(), strtolower( $host ) );
	}

	public function type(): string {
		return $this->type;
	}

	public function isProduction(): bool {
		return 'production' === $this->type;
	}

	/**
	 * Destructive developer tools (anonymise, seed --reset) only run on local or staging.
	 */
	public function allowsDevTools(): bool {
		return in_array( $this->type, array( 'local', 'staging' ), true );
	}

	/**
	 * @param string[] $productionHosts
	 */
	public function isProductionHost( array $productionHosts ): bool {
		$host = preg_replace( '/^www\./', '', strtolower( $this->host ) );
		foreach ( $productionHosts as $p ) {
			if ( $host === preg_replace( '/^www\./', '', strtolower( trim( (string) $p ) ) ) ) {
				return true;
			}
		}
		return false;
	}

	/**
	 * @param string[] $productionHosts
	 * @throws RuntimeException
	 */
	public function assertDevTools( array $productionHosts ): void {
		if ( ! $this->allowsDevTools() ) {
			throw new RuntimeException(
				esc_html( sprintf( 'Refused: WP_ENVIRONMENT_TYPE is %s. This command only runs when it is local or staging.', $this->type ) )
			);
		}
		if ( $this->isProductionHost( $productionHosts ) ) {
			throw new RuntimeException(
				esc_html( sprintf( 'Refused: this site address (%s) is listed as a production host in settings.', $this->host ) )
			);
		}
	}
}
