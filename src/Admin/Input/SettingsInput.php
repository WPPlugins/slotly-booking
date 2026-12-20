<?php

declare(strict_types=1);

namespace Brandiv\Booking\Admin\Input;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Validates each settings section. Pure PHP.
 * Unknown keys are dropped; nothing from the request is stored unchecked.
 */
final class SettingsInput {
	public const SECTIONS = array( 'business', 'rules', 'branding', 'links', 'auto_clinic', 'wording', 'recovery', 'tracking', 'maps', 'embed', 'checkout', 'security', 'terminology', 'google', 'white_label', 'uninstall' );
	/** Sections that belong to a paid feature (Edition::PAID). Security is the Cloudflare bot check. */
	public const PAID_SECTIONS = array(
		'recovery'    => 'recovery',
		'tracking'    => 'tracking',
		'maps'        => 'locations',
		'auto_clinic' => 'locations',
		'security'    => 'tracking',
		'checkout'    => 'payments',
		'google'      => 'calendar',
		'white_label' => 'white_label',
	);

	/**
	 * The sections this edition has.
	 *
	 * @return string[]
	 */
	public static function sections(): array {
		$lite = true;
		return array_values(
			array_filter(
				self::SECTIONS,
				// "Remove data on uninstall" is the free edition's own: Slotly always keeps the data.
				static fn( $s ) => 'uninstall' === $s ? $lite : ( ! isset( self::PAID_SECTIONS[ $s ] ) )
			)
		);
	}

	/**
	 * @param array<string,mixed> $in
	 * @param array<string,mixed> $ctx clinic_slugs (string[]), wording_keys (string[])
	 * @return array{data:array<string,mixed>,errors:array<string,string>}
	 */
	public static function section( string $section, array $in, array $ctx = array() ): array {
		if ( ! in_array( $section, self::sections(), true ) ) {
			return array( 'data' => array(), 'errors' => array( 'section' => __( 'Unknown settings section.', 'slotly-booking' ) ) );
		}
		return match ( $section ) {
			'business'    => self::business( $in ),
			'rules'       => self::rules( $in ),
			'branding'    => self::branding( $in ),
			'links'       => self::links( $in ),
			'wording'     => self::wording( $in, (array) ( $ctx['wording_keys'] ?? array() ) ),
			'embed'       => self::embed( $in ),
			'terminology' => self::terminology( $in ),
			'auto_clinic', 'recovery', 'tracking', 'maps', 'checkout', 'security', 'google' => class_exists( PaidSettingsInput::class ) ? PaidSettingsInput::section( $section, $in, $ctx ) : array( 'data' => array(), 'errors' => array() ),
			'uninstall'   => array(
				'data'   => array( 'remove_data' => Clean::bool( $in['remove_data'] ?? false ) ),
				'errors' => array(),
			),
			'white_label' => array( 'data' => array(), 'errors' => array() ),
			default       => array( 'data' => array(), 'errors' => array( 'section' => __( 'Unknown settings section.', 'slotly-booking' ) ) ),
		};
	}

	/**
	 * @param array<string,mixed> $in
	 * @return array{data:array<string,mixed>,errors:array<string,string>}
	 */
	private static function business( array $in ): array {
		$e     = array();
		$email = Clean::text( $in['email'] ?? '', 190 );
		if ( '' !== $email && ! filter_var( $email, FILTER_VALIDATE_EMAIL ) ) {
			$e['email'] = __( 'Enter a valid email address.', 'slotly-booking' );
		}
		$tz = (string) ( $in['timezone'] ?? 'Europe/London' );
		if ( ! in_array( $tz, \DateTimeZone::listIdentifiers(), true ) ) {
			$e['timezone'] = __( 'Choose a timezone.', 'slotly-booking' );
		}
		$currency = strtoupper( (string) ( $in['currency'] ?? 'GBP' ) );
		if ( ! in_array( $currency, array( 'GBP', 'EUR', 'USD' ), true ) ) {
			$e['currency'] = __( 'Choose GBP, EUR or USD.', 'slotly-booking' );
		}
		$country = strtoupper( Clean::text( $in['country'] ?? 'GB', 2 ) );
		if ( ! preg_match( '/^[A-Z]{2}$/', $country ) ) {
			$e['country'] = __( 'Use a 2 letter country code, like GB.', 'slotly-booking' );
		}
		$name = Clean::text( $in['name'] ?? '', 190 );
		if ( '' === $name ) {
			$e['name'] = __( 'Enter the business name patients see.', 'slotly-booking' );
		}
		return array(
			'data'   => array(
				'name'     => $name,
				'phone'    => Clean::text( $in['phone'] ?? '', 40 ),
				'email'    => strtolower( $email ),
				'timezone' => $tz,
				'currency' => $currency,
				'country'  => $country,
				// Up to three short, true statements shown at the top of the form.
				'trust'    => array_values( array_filter( array_map( static fn( $x ) => Clean::text( $x, 70 ), array_slice( is_array( $in['trust'] ?? null ) ? $in['trust'] : array(), 0, 3 ) ) ) ),
			),
			'errors' => $e,
		);
	}

	/**
	 * @param array<string,mixed> $in
	 * @return array{data:array<string,mixed>,errors:array<string,string>}
	 */
	private static function rules( array $in ): array {
		$e     = array();
		$range = static function ( string $key, int $min, int $max, string $message ) use ( $in, &$e ): int {
			$v = Clean::int( $in[ $key ] ?? null );
			if ( null === $v || $v < $min || $v > $max ) {
				$e[ $key ] = $message;
				return $min;
			}
			return $v;
		};
		$step = Clean::int( $in['slot_step'] ?? null );
		if ( ! in_array( $step, array( 5, 10, 15, 20, 30, 60 ), true ) ) {
			$e['slot_step'] = __( 'Choose 5, 10, 15, 20, 30 or 60 minutes.', 'slotly-booking' );
			$step           = 15;
		}
		return array(
			'data'   => array(
				'slot_step'           => $step,
				'min_notice_minutes'  => $range( 'min_notice_minutes', 0, 10080, __( 'Enter between 0 minutes and 7 days (10080 minutes).', 'slotly-booking' ) ),
				'window_days'         => $range( 'window_days', 1, 365, __( 'Enter between 1 and 365 days.', 'slotly-booking' ) ),
				'hold_minutes'        => $range( 'hold_minutes', 5, 30, __( 'Enter between 5 and 30 minutes.', 'slotly-booking' ) ),
				'cancel_notice_hours' => $range( 'cancel_notice_hours', 0, 720, __( 'Enter between 0 and 720 hours.', 'slotly-booking' ) ),
			),
			'errors' => $e,
		);
	}

	/**
	 * Colours are allowed even when contrast is low (client decision); the
	 * screen warns and offers an accessible shade.
	 *
	 * @param array<string,mixed> $in
	 * @return array{data:array<string,mixed>,errors:array<string,string>}
	 */
	private static function branding( array $in ): array {
		$e    = array();
		$data = array();
		foreach ( array( 'brand', 'brand_ink', 'brand_dark', 'accent', 'available' ) as $k ) {
			$hex = Clean::hex( $in[ $k ] ?? null );
			if ( null === $hex ) {
				$e[ $k ] = __( 'Enter a colour like #207F58.', 'slotly-booking' );
			}
			$data[ $k ] = $hex ?? '#000000';
		}
		$radius = Clean::int( $in['radius'] ?? null );
		if ( null === $radius || $radius < 0 || $radius > 32 ) {
			$e['radius'] = __( 'Enter a corner radius from 0 to 32.', 'slotly-booking' );
		}
		$data['radius'] = (int) $radius;

		$g      = is_array( $in['gradient'] ?? null ) ? $in['gradient'] : array();
		$stops  = array();
		foreach ( is_array( $g['stops'] ?? null ) ? $g['stops'] : array() as $stop ) {
			$hex = Clean::hex( $stop );
			if ( null !== $hex ) {
				$stops[] = $hex;
			}
		}
		$enabled = Clean::bool( $g['enabled'] ?? false );
		if ( $enabled && ( count( $stops ) < 2 || count( $stops ) > 5 ) ) {
			$e['gradient'] = __( 'A gradient needs 2 to 5 colours.', 'slotly-booking' );
		}
		$angle            = Clean::int( $g['angle'] ?? 135 ) ?? 135;
		$data['gradient'] = array(
			'enabled' => $enabled,
			'angle'   => ( $angle % 360 + 360 ) % 360,
			'stops'   => array_slice( $stops, 0, 5 ),
		);
		foreach ( array( 'font_heading', 'font_body' ) as $k ) {
			$font = Clean::text( $in[ $k ] ?? '', 60 );
			if ( '' !== $font && ! preg_match( '/^[A-Za-z0-9 \-]+$/', $font ) ) {
				$e[ $k ] = __( 'Use only the font name, like Poppins.', 'slotly-booking' );
				$font    = '';
			}
			$data[ $k ] = $font;
		}
		$logo = Clean::text( $in['logo_url'] ?? '', 500 );
		if ( '' !== $logo && ! preg_match( '#^https?://[^\s"<>]+$#i', $logo ) ) {
			$e['logo_url'] = __( 'Choose the logo from your media library.', 'slotly-booking' );
			$logo          = '';
		}
		$data['logo_url'] = $logo;
		return array( 'data' => $data, 'errors' => $e );
	}

	/**
	 * @param array<string,mixed> $in
	 * @return array{data:array<string,mixed>,errors:array<string,string>}
	 */
	private static function links( array $in ): array {
		$e    = array();
		$data = array();
		foreach ( array( 'terms_url', 'privacy_url', 'booking_url' ) as $k ) {
			$url = trim( (string) ( $in[ $k ] ?? '' ) );
			if ( '' !== $url && ( ! filter_var( $url, FILTER_VALIDATE_URL ) || ! preg_match( '#^https?://#i', $url ) ) ) {
				$e[ $k ]    = __( 'Enter a full web address starting https://', 'slotly-booking' );
				$url        = '';
			}
			$data[ $k ] = $url;
		}
		return array( 'data' => $data, 'errors' => $e );
	}

	/**
	 * Recovery emails: on or off, and when each of up to 3 emails goes (minutes after the visitor left).
	 *
	 * @param array<string,mixed> $in
	 * @return array{data:array<string,mixed>,errors:array<string,string>}
	 */
	/**
	 * Page rules: on pages whose address contains `match`, the booking form
	 * shows only one category or opens on one service.
	 *
	 * @param array<string,mixed> $in
	 * @return array{data:array<string,mixed>,errors:array<string,string>}
	 */
	private static function embed( array $in ): array {
		$rules = array();
		$e     = array();
		foreach ( array_slice( is_array( $in['rules'] ?? null ) ? $in['rules'] : array(), 0, 40 ) as $r ) {
			$match    = strtolower( Clean::text( $r['match'] ?? '', 120 ) );
			$category = Clean::slug( Clean::text( $r['category'] ?? '', 100 ) );
			$service  = Clean::slug( Clean::text( $r['service'] ?? '', 100 ) );
			if ( '' === $match && '' === $category && '' === $service ) {
				continue;
			}
			if ( '' === $match || ! preg_match( '#^[a-z0-9/_\-.]+$#', $match ) ) {
				$e['rules'] = __( 'Each rule needs part of a page address, like /blood-tests.', 'slotly-booking' );
			}
			if ( '' === $category && '' === $service ) {
				$e['rules'] = __( 'Choose a category or a service for each rule.', 'slotly-booking' );
			}
			$rules[] = array( 'match' => $match, 'category' => $category, 'service' => $service );
		}
		return array(
			'data'   => array( 'rules' => $rules ),
			'errors' => $e,
		);
	}

	/**
	 * Business type and the words it uses (see Settings\Terminology).
	 *
	 * @param array<string,mixed> $in
	 * @return array{data:array<string,mixed>,errors:array<string,string>}
	 */
	private static function terminology( array $in ): array {
		$e    = array();
		$type = (string) ( $in['type'] ?? 'clinic' );
		if ( 'custom' !== $type && ! isset( \Brandiv\Booking\Settings\Terminology::TYPES[ $type ] ) ) {
			$e['type'] = __( 'Choose a business type.', 'slotly-booking' );
			$type      = 'clinic';
		}
		$data = array( 'type' => $type );
		if ( 'custom' === $type ) {
			foreach ( \Brandiv\Booking\Settings\Terminology::KEYS as $k ) {
				$v = strtolower( Clean::text( $in[ $k ] ?? '', 30 ) );
				if ( '' === $v || ! preg_match( '/^[\p{L}][\p{L} \-]{0,29}$/u', $v ) ) {
					$e[ $k ] = __( 'Use a short word, letters only.', 'slotly-booking' );
				}
				$data[ $k ] = $v;
			}
		}
		return array( 'data' => $data, 'errors' => $e );
	}

	/**
	 * Only known wording keys. Empty means "use the default".
	 *
	 * @param array<string,mixed> $in
	 * @param string[]            $keys
	 * @return array{data:array<string,mixed>,errors:array<string,string>}
	 */
	private static function wording( array $in, array $keys ): array {
		$e    = array();
		$data = array();
		foreach ( $in as $key => $value ) {
			if ( ! in_array( $key, $keys, true ) ) {
				continue;
			}
			$text = Clean::text( $value, 500 );
			if ( '' === $text ) {
				continue;
			}
			if ( Clean::hasLongDash( $text ) ) {
				$e[ $key ] = __( 'Use a comma or full stop instead of a long dash.', 'slotly-booking' );
				continue;
			}
			$data[ $key ] = $text;
		}
		return array( 'data' => $data, 'errors' => $e );
	}
}
