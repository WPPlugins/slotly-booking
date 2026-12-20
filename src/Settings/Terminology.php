<?php

declare(strict_types=1);

namespace Brandiv\Booking\Settings;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * The words a business uses for its places, staff and customers.
 *
 * The plugin's own text is written with "clinic", "clinician" and "patient".
 * A dental practice sees "practice", "dentist" and "patient"; a med spa sees
 * "clinic", "practitioner" and "client". apply() swaps whole words, keeps
 * capitals, picks plurals first and fixes "a" / "an". It runs on the plugin's
 * own strings only (gettext for the slotly domain, and the admin app),
 * never on text the business typed in.
 *
 * Pure PHP, unit tested.
 */
final class Terminology {
	/** Business types and their words: [place, places, staff, staff plural, customer, customers]. */
	public const TYPES = array(
		'clinic'      => array( 'clinic', 'clinics', 'clinician', 'clinicians', 'patient', 'patients' ),
		'dental'      => array( 'practice', 'practices', 'dentist', 'dentists', 'patient', 'patients' ),
		'medspa'      => array( 'clinic', 'clinics', 'practitioner', 'practitioners', 'client', 'clients' ),
		'physio'      => array( 'clinic', 'clinics', 'therapist', 'therapists', 'patient', 'patients' ),
		'therapy'     => array( 'location', 'locations', 'therapist', 'therapists', 'client', 'clients' ),
		'salon'       => array( 'salon', 'salons', 'stylist', 'stylists', 'client', 'clients' ),
		'spa'         => array( 'spa', 'spas', 'therapist', 'therapists', 'guest', 'guests' ),
		'fitness'     => array( 'studio', 'studios', 'trainer', 'trainers', 'client', 'clients' ),
		'tutoring'    => array( 'location', 'locations', 'tutor', 'tutors', 'student', 'students' ),
		'consulting'  => array( 'office', 'offices', 'consultant', 'consultants', 'client', 'clients' ),
		'photography' => array( 'studio', 'studios', 'photographer', 'photographers', 'client', 'clients' ),
	);

	/** Keys of a terminology setting, in the same order as TYPES rows. */
	public const KEYS = array( 'place', 'places', 'staff', 'staff_plural', 'customer', 'customers' );

	/**
	 * Words for a saved setting: a known type, or 'custom' with its own words.
	 *
	 * @param array<string,mixed> $setting
	 * @return array<string,string> KEYS => word
	 */
	public static function words( array $setting ): array {
		$type = (string) ( $setting['type'] ?? 'clinic' );
		$base = array_combine( self::KEYS, self::TYPES[ $type ] ?? self::TYPES['clinic'] );
		if ( 'custom' === $type ) {
			foreach ( self::KEYS as $k ) {
				$v = strtolower( trim( (string) ( $setting[ $k ] ?? '' ) ) );
				if ( '' !== $v ) {
					$base[ $k ] = $v;
				}
			}
		}
		return $base;
	}

	/** True when the words are the ones the text is written in (nothing to swap). */
	public static function isDefault( array $words ): bool {
		return array_values( $words ) === self::TYPES['clinic'];
	}

	/**
	 * Swaps the default words in $text for $words.
	 *
	 * @param array<string,string> $words KEYS => word
	 */
	public static function apply( string $text, array $words ): string {
		if ( '' === $text || self::isDefault( $words ) || ! preg_match( '/clinic|patient/i', $text ) ) {
			return $text;
		}
		$map = array(
			'clinicians' => $words['staff_plural'],
			'clinician'  => $words['staff'],
			'clinics'    => $words['places'],
			'clinic'     => $words['place'],
			'patients'   => $words['customers'],
			'patient'    => $words['customer'],
		);
		$changed = array();
		$out     = preg_replace_callback(
			'/(?<!\{)\b(clinicians|clinician|clinics|clinic|patients|patient)\b(?!\})/i',
			static function ( array $m ) use ( $map, &$changed ): string {
				$from = $m[1];
				$to   = $map[ strtolower( $from ) ];
				if ( strtolower( $from ) !== $to ) {
					$changed[ $to ] = true;
				}
				if ( strtoupper( $from ) === $from ) {
					return strtoupper( $to );
				}
				return ctype_upper( $from[0] ) ? ucfirst( $to ) : $to;
			},
			$text
		) ?? $text;
		if ( ! $changed ) {
			return $out;
		}
		// "a clinic" -> "an office": fix the article in front of a swapped word.
		$swapped = implode( '|', array_map( static fn( $w ) => preg_quote( $w, '/' ), array_keys( $changed ) ) );
		return preg_replace_callback(
			'/\b(a|an)(\s+)(' . $swapped . ')\b/i',
			static function ( array $m ): string {
				$an      = (bool) preg_match( '/^[aeiou]/i', $m[3] );
				$article = $an ? 'an' : 'a';
				if ( ctype_upper( $m[1][0] ) ) {
					$article = ucfirst( $article );
				}
				return $article . $m[2] . $m[3];
			},
			$out
		) ?? $out;
	}

	/** @var array<string,string>|null */
	private static ?array $current = null;

	/**
	 * The current site's words (from Settings), read once per request.
	 *
	 * @return array<string,string>
	 */
	public static function current(): array {
		return self::$current ??= self::words( (array) Settings::get( 'terminology', array() ) );
	}

	public static function flush(): void {
		self::$current = null;
	}

	/** Swaps the words in every string of the plugin's own text domain (PHP side). */
	public static function register(): void {
		$busy = false; // Settings may load translations itself: never recurse.
		$swap = static function ( $text ) use ( &$busy ) {
			if ( $busy || ! is_string( $text ) ) {
				return $text;
			}
			$busy = true;
			$out  = self::apply( $text, self::current() );
			$busy = false;
			return $out;
		};
		add_filter( 'gettext_slotly', $swap, 20 );
		add_filter( 'ngettext_slotly', $swap, 20 );
		add_filter( 'gettext_with_context_slotly', $swap, 20 );
	}
}
