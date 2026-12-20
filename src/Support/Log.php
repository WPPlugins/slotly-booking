<?php

declare(strict_types=1);

namespace Brandiv\Booking\Support;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * PII-safe file logger: wp-content/uploads/<plugin slug>/logs-<random>/<channel>-<date>.log
 * Context is always passed through Redactor. The folder name holds a long random
 * part (kept in an option), so the files cannot be guessed even where the server
 * ignores the deny rule.
 */
final class Log {
	/**
	 * @param array<mixed> $context
	 */
	public static function write( string $channel, string $message, array $context = array() ): void {
		$dir = self::dir();
		if ( null === $dir ) {
			return;
		}
		$channel = preg_replace( '/[^a-z0-9_-]/', '', strtolower( $channel ) ) ?: 'general';
		$line    = sprintf(
			"[%s] %s %s\n",
			gmdate( 'Y-m-d H:i:s' ),
			Redactor::scrubString( $message ),
			$context ? (string) wp_json_encode( Redactor::redact( $context ) ) : ''
		);
		file_put_contents( $dir . '/' . $channel . '-' . gmdate( 'Y-m-d' ) . '.log', $line, FILE_APPEND | LOCK_EX );
	}

	public static function dir(): ?string {
		$uploads = wp_upload_dir( null, false );
		if ( ! empty( $uploads['error'] ) ) {
			return null;
		}
		$dir = $uploads['basedir'] . '/' . \Brandiv\Booking\Edition::textDomain() . '/logs-' . self::key();
		if ( ! is_dir( $dir ) ) {
			wp_mkdir_p( $dir );
			file_put_contents( $dir . '/.htaccess', "Require all denied\nDeny from all\n" );
			file_put_contents( $dir . '/index.php', "<?php\n// Silence.\n" );
			file_put_contents( dirname( $dir ) . '/index.php', "<?php\n// Silence.\n" );
		}
		return $dir;
	}

	/**
	 * 32 random hex characters, made once per site.
	 */
	private static function key(): string {
		$key = (string) get_option( 'bdvb_log_key', '' );
		if ( ! preg_match( '/^[a-f0-9]{32}$/', $key ) ) {
			$key = bin2hex( random_bytes( 16 ) );
			update_option( 'bdvb_log_key', $key, false );
		}
		return $key;
	}
}
