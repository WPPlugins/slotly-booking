<?php

declare(strict_types=1);

namespace Brandiv\Booking\Booking;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Brandiv\Booking\Domain\Field;
use Brandiv\Booking\Support\Phone;
use DateTimeImmutable;

/**
 * Server-side check of the details step. Mirrors the widget's validateDetails().
 * Returns clean values ready to store; error keys only, never the values.
 */
final class DetailsValidator {
	/**
	 * @param array<string,mixed> $in      {first_name,last_name,phone,email,answers:{slug:value},addons:[slug]}
	 * @param Field[]             $fields  questions for this service
	 * @param string[]            $addonSlugs add-ons offered for this service
	 * @param bool                $contactOptional another person in a group booking: mobile and
	 *                                             email may be left blank (the booking contact gets everything),
	 *                                             but must be valid when given
	 * @return array{ok:bool,errors:array<string,string>,data:array<string,mixed>}
	 */
	public static function validate( array $in, array $fields, array $addonSlugs, string $country = 'GB', ?DateTimeImmutable $today = null, bool $contactOptional = false ): array {
		$errors = array();
		$text   = static fn( $v, int $max ) => mb_substr( trim( (string) preg_replace( '/[\x00-\x1F\x7F<>]/u', '', is_scalar( $v ) ? (string) $v : '' ) ), 0, $max );

		$data = array(
			'first_name' => $text( $in['first_name'] ?? '', 100 ),
			'last_name'  => $text( $in['last_name'] ?? '', 100 ),
			'email'      => strtolower( trim( (string) ( $in['email'] ?? '' ) ) ),
			'phone'      => Phone::toE164( (string) ( $in['phone'] ?? '' ), $country ) ?? '',
			'dob'        => null,
			'answers'    => array(),
			'addons'     => array(),
		);

		if ( '' === $data['first_name'] ) {
			$errors['first_name'] = 'required';
		}
		if ( '' === $data['last_name'] ) {
			$errors['last_name'] = 'required';
		}
		$phoneGiven = '' !== trim( (string) ( $in['phone'] ?? '' ) );
		if ( '' === $data['phone'] && ( ! $contactOptional || $phoneGiven ) ) {
			$errors['phone'] = 'invalid';
		}
		if ( ( ! $contactOptional || '' !== $data['email'] ) && ( strlen( $data['email'] ) > 190 || ! filter_var( $data['email'], FILTER_VALIDATE_EMAIL ) ) ) {
			$errors['email'] = 'invalid';
		}

		$answers = is_array( $in['answers'] ?? null ) ? $in['answers'] : array();
		foreach ( $fields as $f ) {
			if ( 'notice' === $f->type ) {
				continue;
			}
			$v = $answers[ $f->slug ] ?? null;
			switch ( $f->type ) {
				case 'date_of_birth':
					$dob = self::dob( $v, $today ?? new DateTimeImmutable( 'today' ) );
					if ( null === $dob && ( $f->required || ( is_string( $v ) && '' !== $v ) ) ) {
						$errors[ $f->slug ] = 'invalid';
					}
					if ( null !== $dob ) {
						$data['answers'][ $f->slug ] = $dob;
						$data['dob']               ??= $dob;
					}
					break;
				case 'checkbox':
					$on = true === $v || 'true' === $v || '1' === $v || 1 === $v;
					if ( $f->required && ! $on ) {
						$errors[ $f->slug ] = 'required';
					}
					$data['answers'][ $f->slug ] = $on;
					break;
				case 'select':
				case 'radio':
					$v = is_scalar( $v ) ? (string) $v : '';
					if ( '' !== $v && ! in_array( $v, $f->options, true ) ) {
						$errors[ $f->slug ] = 'invalid';
					} elseif ( $f->required && '' === $v ) {
						$errors[ $f->slug ] = 'required';
					} elseif ( '' !== $v ) {
						$data['answers'][ $f->slug ] = $v;
					}
					break;
				default:
					$v = $text( $v, 255 );
					if ( $f->required && '' === $v ) {
						$errors[ $f->slug ] = 'required';
					} elseif ( '' !== $v ) {
						$data['answers'][ $f->slug ] = $v;
					}
			}
		}

		$chosen = is_array( $in['addons'] ?? null ) ? $in['addons'] : array();
		foreach ( $chosen as $slug ) {
			if ( is_string( $slug ) && in_array( $slug, $addonSlugs, true ) ) {
				$data['addons'][] = $slug;
			}
		}
		$data['addons'] = array_values( array_unique( $data['addons'] ) );

		return array(
			'ok'     => ! $errors,
			'errors' => $errors,
			'data'   => $data,
		);
	}

	public static function dob( mixed $value, DateTimeImmutable $today ): ?string {
		if ( ! is_string( $value ) || ! preg_match( '/^(\d{4})-(\d{2})-(\d{2})$/', $value, $m ) ) {
			return null;
		}
		if ( ! checkdate( (int) $m[2], (int) $m[3], (int) $m[1] ) ) {
			return null;
		}
		if ( $value > $today->format( 'Y-m-d' ) || (int) $m[1] < (int) $today->format( 'Y' ) - 120 ) {
			return null;
		}
		return $value;
	}
}
