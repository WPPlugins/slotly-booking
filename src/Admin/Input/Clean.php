<?php

declare(strict_types=1);

namespace Brandiv\Booking\Admin\Input;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Small pure helpers shared by the admin input validators (no WordPress).
 */
final class Clean {
	public static function text( mixed $v, int $max ): string {
		$v = is_scalar( $v ) ? (string) $v : '';
		$v = (string) preg_replace( '/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $v );
		return mb_substr( trim( wp_strip_all_tags( $v ) ), 0, $max );
	}

	public static function slug( string $text ): string {
		// iconv on some systems writes accents as separate marks ("'e"); drop them.
		$s = strtolower( (string) preg_replace( '/[\'"^`~]/', '', (string) iconv( 'UTF-8', 'ASCII//TRANSLIT//IGNORE', $text ) ) );
		$s = (string) preg_replace( '/[^a-z0-9]+/', '-', $s );
		return substr( trim( $s, '-' ), 0, 90 );
	}

	/**
	 * @param array<string,int> $taken slug => id
	 */
	public static function uniqueSlug( string $base, array $taken, ?int $selfId ): string {
		$base = '' === $base ? 'item' : $base;
		$slug = $base;
		for ( $i = 2; isset( $taken[ $slug ] ) && $taken[ $slug ] !== $selfId; $i++ ) {
			$slug = $base . '-' . $i;
		}
		return $slug;
	}

	public static function int( mixed $v ): ?int {
		if ( is_int( $v ) ) {
			return $v;
		}
		if ( is_string( $v ) && preg_match( '/^-?\d+$/', trim( $v ) ) ) {
			return (int) $v;
		}
		if ( is_float( $v ) && floor( $v ) === $v ) {
			return (int) $v;
		}
		return null;
	}

	public static function bool( mixed $v ): bool {
		return true === $v || 1 === $v || '1' === $v || 'true' === $v || 'on' === $v;
	}

	public static function time( mixed $v ): ?string {
		return is_string( $v ) && preg_match( '/^([01]\d|2[0-3]):[0-5]\d$/', $v ) ? $v : null;
	}

	public static function date( mixed $v ): ?string {
		if ( ! is_string( $v ) || ! preg_match( '/^(\d{4})-(\d{2})-(\d{2})$/', $v, $m ) ) {
			return null;
		}
		return checkdate( (int) $m[2], (int) $m[3], (int) $m[1] ) ? $v : null;
	}

	public static function hex( mixed $v ): ?string {
		return is_string( $v ) && preg_match( '/^#([0-9a-f]{3}|[0-9a-f]{6})$/i', trim( $v ) ) ? strtoupper( trim( $v ) ) : null;
	}

	/**
	 * @return int[]
	 */
	public static function ids( mixed $v ): array {
		$out = array();
		foreach ( is_array( $v ) ? $v : array() as $id ) {
			$id = self::int( $id );
			if ( null !== $id && $id > 0 && ! in_array( $id, $out, true ) ) {
				$out[] = $id;
			}
		}
		return $out;
	}

	public static function hasLongDash( string $text ): bool {
		return str_contains( $text, "\u{2014}" ) || str_contains( $text, "\u{2013}" );
	}
}
