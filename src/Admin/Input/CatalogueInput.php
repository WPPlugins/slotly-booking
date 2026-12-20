<?php

declare(strict_types=1);

namespace Brandiv\Booking\Admin\Input;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Brandiv\Booking\Domain\Field;
use Brandiv\Booking\Domain\Service;

/**
 * Validates service, category, question and add-on edits. Pure PHP.
 * Every method returns ['data' => clean values, 'errors' => field => message].
 * Money arrives in pence (integers).
 */
final class CatalogueInput {
	private const MAX_PENCE = 10000000;

	/**
	 * @param array<string,mixed> $in
	 * @param array<string,int>   $slugs     existing service slug => id
	 * @param int[]               $categoryIds
	 * @return array{data:array<string,mixed>,errors:array<string,string>}
	 */
	public static function service( array $in, array $slugs, array $categoryIds, ?int $id = null ): array {
		$e    = array();
		$name = Clean::text( $in['name'] ?? '', 190 );
		if ( '' === $name ) {
			$e['name'] = __( 'Enter a name.', 'slotly-booking' );
		}
		$category = Clean::int( $in['category_id'] ?? null );
		if ( null === $category || ! in_array( $category, $categoryIds, true ) ) {
			$e['category_id'] = __( 'Choose a category.', 'slotly-booking' );
		}
		$duration = Clean::int( $in['duration_min'] ?? null );
		if ( null === $duration || $duration < 5 || $duration > 480 ) {
			$e['duration_min'] = __( 'Enter a length between 5 and 480 minutes.', 'slotly-booking' );
		}
		$price = Clean::int( $in['price_pence'] ?? null );
		if ( null === $price || $price < 0 || $price > self::MAX_PENCE ) {
			$e['price_pence'] = __( 'Enter a price of 0 or more.', 'slotly-booking' );
		}
		$mode = (string) ( $in['pay_mode'] ?? Service::PAY_FULL );
		if ( ! in_array( $mode, array( Service::PAY_FULL, Service::PAY_DEPOSIT, Service::PAY_IN_CLINIC ), true ) ) {
			$e['pay_mode'] = __( 'Choose how patients pay.', 'slotly-booking' );
		}
		$deposit = Service::PAY_DEPOSIT === $mode ? Clean::int( $in['deposit_pence'] ?? null ) : 0;
		if ( Service::PAY_DEPOSIT === $mode && ( null === $deposit || $deposit <= 0 || ( null !== $price && $deposit > $price ) ) ) {
			$e['deposit_pence'] = __( 'Enter a deposit above 0 and no more than the price.', 'slotly-booking' );
		}
		$slugIn = Clean::slug( Clean::text( $in['slug'] ?? '', 100 ) ?: $name );
		$slug   = Clean::uniqueSlug( $slugIn, $slugs, $id );

		$renew = Clean::int( $in['renew_after_months'] ?? null );

		return array(
			'data'   => array(
				'name'               => $name,
				'slug'               => $slug,
				'category_id'        => (int) $category,
				'duration_min'       => (int) $duration,
				'price_pence'        => (int) $price,
				'deposit_pence'      => (int) $deposit,
				'pay_mode'           => $mode,
				'description'        => Clean::text( $in['description'] ?? '', 2000 ),
				'what_to_bring'      => Clean::text( $in['what_to_bring'] ?? '', 2000 ),
				'renew_after_months' => null !== $renew && $renew > 0 && $renew <= 120 ? $renew : null,
				'active'             => Clean::bool( $in['active'] ?? true ) ? 1 : 0,
				'show_on_form'       => Clean::bool( $in['show_on_form'] ?? true ) ? 1 : 0,
				'field_ids'          => Clean::ids( $in['field_ids'] ?? array() ),
				'addon_ids'          => Clean::ids( $in['addon_ids'] ?? array() ),
			),
			'errors' => $e,
		);
	}

	/**
	 * "Needs [service] first": another service that must come first, how long it
	 * counts for, the gap before this one and the days its fee comes off this one.
	 * An empty needs_service_id removes the rule (all values cleared).
	 *
	 * @param array<string,mixed> $in
	 * @param int[]               $serviceIds every service id
	 * @return array{data:array<string,mixed>,errors:array<string,string>}
	 */
	public static function gate( array $in, array $serviceIds, ?int $selfId ): array {
		$needs = Clean::int( $in['needs_service_id'] ?? null );
		if ( null === $needs || $needs <= 0 ) {
			return array(
				'data'   => array( 'needs_service_id' => null, 'needs_within_months' => null, 'needs_hours_before' => null, 'needs_credit_days' => null, 'needs_question' => null ),
				'errors' => array(),
			);
		}
		$e = array();
		if ( ! in_array( $needs, $serviceIds, true ) || $needs === $selfId ) {
			$e['needs_service_id'] = __( 'Choose another service.', 'slotly-booking' );
		}
		$months = Clean::int( $in['needs_within_months'] ?? 0 ) ?? -1;
		if ( $months < 0 || $months > \Brandiv\Booking\Domain\Gate::MAX_MONTHS ) {
			$e['needs_within_months'] = __( 'Enter 0 to 60 months (0 means any time).', 'slotly-booking' );
		}
		$hours = Clean::int( $in['needs_hours_before'] ?? 0 ) ?? -1;
		if ( $hours < 0 || $hours > \Brandiv\Booking\Domain\Gate::MAX_HOURS ) {
			$e['needs_hours_before'] = __( 'Enter 0 to 720 hours.', 'slotly-booking' );
		}
		$days = Clean::int( $in['needs_credit_days'] ?? 0 ) ?? -1;
		if ( $days < 0 || $days > \Brandiv\Booking\Domain\Gate::MAX_DAYS ) {
			$e['needs_credit_days'] = __( 'Enter 0 to 365 days (0 means no credit).', 'slotly-booking' );
		}
		$question = Clean::text( $in['needs_question'] ?? '', 255 );
		if ( Clean::hasLongDash( $question ) ) {
			$e['needs_question'] = __( 'Use a comma or full stop instead of a long dash.', 'slotly-booking' );
		}
		return array(
			'data'   => array(
				'needs_service_id'    => $needs,
				'needs_within_months' => max( 0, $months ),
				'needs_hours_before'  => max( 0, $hours ),
				'needs_credit_days'   => max( 0, $days ),
				'needs_question'      => '' === $question ? null : $question,
			),
			'errors' => $e,
		);
	}

	/**
	 * Options inside one service ("60 min", "90 min", "Long hair"), each with
	 * its own length, price and deposit. The list replaces the saved one:
	 * rows with an id update that option, rows without add one, and saved
	 * options missing from the list are switched off (never deleted).
	 *
	 * Errors are keyed "options.N.field" (N from 0). A name left empty becomes
	 * the length ("90 min"). Deposits only matter when the service takes a
	 * deposit; 0 there means "the service deposit, capped at this price".
	 *
	 * @param mixed             $in       list of rows from the editor
	 * @param array<int,string> $existing saved option id => slug, for this service
	 * @return array{data:list<array<string,mixed>>,errors:array<string,string>}
	 */
	public static function options( mixed $in, array $existing, string $payMode = Service::PAY_FULL ): array {
		$rows = is_array( $in ) ? array_values( $in ) : array();
		$e    = array();
		$out  = array();
		$used = array();
		if ( count( $rows ) > 12 ) {
			return array( 'data' => array(), 'errors' => array( 'options' => __( 'Use 12 options or fewer.', 'slotly-booking' ) ) );
		}
		foreach ( $rows as $i => $row ) {
			$row      = is_array( $row ) ? $row : array();
			$id       = Clean::int( $row['id'] ?? null );
			$id       = null !== $id && isset( $existing[ $id ] ) ? $id : null;
			$duration = Clean::int( $row['duration_min'] ?? null );
			if ( null === $duration || $duration < 5 || $duration > 480 ) {
				$e[ "options.$i.duration_min" ] = __( 'Enter a length between 5 and 480 minutes.', 'slotly-booking' );
			}
			$price = Clean::int( $row['price_pence'] ?? null );
			if ( null === $price || $price < 0 || $price > self::MAX_PENCE ) {
				$e[ "options.$i.price_pence" ] = __( 'Enter a price of 0 or more.', 'slotly-booking' );
			}
			$deposit = Service::PAY_DEPOSIT === $payMode ? ( Clean::int( $row['deposit_pence'] ?? 0 ) ?? 0 ) : 0;
			if ( $deposit < 0 || ( null !== $price && $deposit > $price ) ) {
				$e[ "options.$i.deposit_pence" ] = __( 'Enter a deposit no more than the price, or 0 to use the service deposit.', 'slotly-booking' );
			}
			$name = Clean::text( $row['name'] ?? '', 190 );
			if ( '' === $name && null !== $duration ) {
				/* translators: %d: minutes */
				$name = sprintf( __( '%d min', 'slotly-booking' ), $duration );
			}
			if ( Clean::hasLongDash( $name ) ) {
				$e[ "options.$i.name" ] = __( 'Use a comma or full stop instead of a long dash.', 'slotly-booking' );
			}
			$key = strtolower( $name );
			if ( '' !== $key && isset( $used[ $key ] ) ) {
				$e[ "options.$i.name" ] = __( 'Two options have the same name. Give each its own.', 'slotly-booking' );
			}
			$used[ $key ] = true;
			$active       = Clean::bool( $row['active'] ?? true );
			// A saved option keeps its slug, so links and past bookings still match it.
			$slug = null !== $id ? $existing[ $id ] : '';
			$out[] = array(
				'id'            => $id,
				'name'          => $name,
				'slug'          => $slug,
				'duration_min'  => (int) $duration,
				'price_pence'   => (int) $price,
				'deposit_pence' => max( 0, (int) $deposit ),
				'sort'          => $i,
				'active'        => $active ? 1 : 0,
			);
		}
		// New options get a slug from their name, unique within the service.
		$taken = array_flip( $existing );
		foreach ( $out as &$o ) {
			if ( '' === $o['slug'] ) {
				$o['slug']           = Clean::uniqueSlug( Clean::slug( $o['name'] ) ?: 'option', $taken, null );
				$taken[ $o['slug'] ] = -1;
			}
		}
		unset( $o );
		if ( 1 === count( array_filter( $out, static fn( $o ) => $o['active'] ) ) ) {
			$e['options'] = __( 'Add at least 2 options, or remove them all to book the service as it is.', 'slotly-booking' );
		}
		return array( 'data' => $out, 'errors' => $e );
	}

	/**
	 * @param array<string,mixed> $in
	 * @param array<string,int>   $slugs
	 * @return array{data:array<string,mixed>,errors:array<string,string>}
	 */
	public static function category( array $in, array $slugs, ?int $id = null ): array {
		$name = Clean::text( $in['name'] ?? '', 190 );
		return array(
			'data'   => array(
				'name' => $name,
				'slug' => Clean::uniqueSlug( Clean::slug( $name ), $slugs, $id ),
			),
			'errors' => '' === $name ? array( 'name' => __( 'Enter a category name.', 'slotly-booking' ) ) : array(),
		);
	}

	/**
	 * @param array<string,mixed> $in
	 * @param array<string,int>   $slugs
	 * @return array{data:array<string,mixed>,errors:array<string,string>}
	 */
	public static function field( array $in, array $slugs, ?int $id = null ): array {
		$e     = array();
		$label = Clean::text( $in['label'] ?? '', 500 );
		if ( '' === $label ) {
			$e['label'] = __( 'Enter the question.', 'slotly-booking' );
		}
		$type = (string) ( $in['type'] ?? 'text' );
		if ( ! in_array( $type, Field::TYPES, true ) ) {
			$e['type'] = __( 'Choose a question type.', 'slotly-booking' );
		}
		$options = array();
		foreach ( is_array( $in['options'] ?? null ) ? $in['options'] : preg_split( '/\r?\n/', (string) ( $in['options'] ?? '' ) ) as $o ) {
			$o = Clean::text( $o, 190 );
			if ( '' !== $o && ! in_array( $o, $options, true ) ) {
				$options[] = $o;
			}
		}
		if ( in_array( $type, array( 'select', 'radio' ), true ) && count( $options ) < 2 ) {
			$e['options'] = __( 'Add at least 2 options, one per line.', 'slotly-booking' );
		}
		if ( Clean::hasLongDash( $label ) ) {
			$e['label'] = __( 'Use a comma or full stop instead of a long dash.', 'slotly-booking' );
		}
		return array(
			'data'   => array(
				'label'    => $label,
				'slug'     => Clean::uniqueSlug( Clean::slug( Clean::text( $in['slug'] ?? '', 100 ) ?: mb_substr( $label, 0, 40 ) ), $slugs, $id ),
				'type'     => $type,
				'required' => Clean::bool( $in['required'] ?? false ) ? 1 : 0,
				'options'  => in_array( $type, array( 'select', 'radio' ), true ) ? $options : array(),
				'help'     => Clean::text( $in['help'] ?? '', 1000 ),
				'active'   => Clean::bool( $in['active'] ?? true ) ? 1 : 0,
			),
			'errors' => $e,
		);
	}

	/**
	 * @param array<string,mixed> $in
	 * @param array<string,int>   $slugs
	 * @return array{data:array<string,mixed>,errors:array<string,string>}
	 */
	public static function addon( array $in, array $slugs, ?int $id = null ): array {
		$e    = array();
		$name = Clean::text( $in['name'] ?? '', 190 );
		if ( '' === $name ) {
			$e['name'] = __( 'Enter a name.', 'slotly-booking' );
		}
		$price = Clean::int( $in['price_pence'] ?? null );
		if ( null === $price || $price < 0 || $price > self::MAX_PENCE ) {
			$e['price_pence'] = __( 'Enter a price of 0 or more.', 'slotly-booking' );
		}
		// Extra time in the same visit (an add-on that is another service, such as a blood test).
		$minutes = Clean::int( $in['minutes'] ?? 0 );
		if ( null === $minutes || $minutes < 0 || $minutes > 240 ) {
			$e['minutes'] = __( 'Enter the extra time in minutes, from 0 to 240.', 'slotly-booking' );
		}
		return array(
			'data'   => array(
				'name'        => $name,
				'slug'        => Clean::uniqueSlug( Clean::slug( $name ), $slugs, $id ),
				'description' => Clean::text( $in['description'] ?? '', 1000 ),
				'price_pence' => (int) $price,
				'pay_online'  => Clean::bool( $in['pay_online'] ?? true ) ? 1 : 0,
				'minutes'     => (int) $minutes,
				'featured'    => Clean::bool( $in['featured'] ?? false ) ? 1 : 0,
				'active'      => Clean::bool( $in['active'] ?? true ) ? 1 : 0,
			),
			'errors' => $e,
		);
	}
}
