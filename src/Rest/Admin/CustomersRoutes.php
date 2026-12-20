<?php

declare(strict_types=1);

namespace Brandiv\Booking\Rest\Admin;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Installer;
use WP_Error;
use WP_REST_Request;
use WP_REST_Response;

/**
 * Customers: everyone who has booked, with their history. Search, segments
 * (returning, new, upcoming, no-shows, never booked), a profile with every
 * appointment and payment, and a staff note. Nothing is deleted here.
 * Money figures are hidden from staff without the money capability.
 */
final class CustomersRoutes {
	private const CAP = 'bdvb_manage_bookings';
	private const PER = 25;

	public const SEGMENTS = array( 'all', 'returning', 'new', 'upcoming', 'no_shows', 'never' );
	private const SORTS   = array( 'last', 'name', 'bookings', 'spent', 'newest' );

	public static function register(): void {
		AdminRest::route( 'customers', 'GET', array( self::class, 'list' ), self::CAP );
		AdminRest::route( 'customers/(?P<id>\d+)', 'GET', array( self::class, 'detail' ), self::CAP );
		AdminRest::route( 'customers/(?P<id>\d+)/notes', 'POST', array( self::class, 'notes' ), self::CAP );
	}

	public static function list( WP_REST_Request $request ): WP_REST_Response {
		global $wpdb;
		$t       = Installer::tables();
		$money   = current_user_can( 'bdvb_view_money' );
		$page    = max( 1, (int) ( $request->get_param( 'page' ) ?: 1 ) );
		$segment = in_array( $request->get_param( 'segment' ), self::SEGMENTS, true ) ? (string) $request->get_param( 'segment' ) : 'all';
		$sort    = in_array( $request->get_param( 'sort' ), self::SORTS, true ) ? (string) $request->get_param( 'sort' ) : 'last';
		if ( ! $money && 'spent' === $sort ) {
			$sort = 'last';
		}
		$q      = trim( (string) $request->get_param( 'q' ) );
		$clinic = max( 0, (int) $request->get_param( 'clinic' ) );
		$like   = '%' . $wpdb->esc_like( $q ) . '%';
		$digits = (string) preg_replace( '/\D/', '', $q );
		$digits = strlen( $digits ) >= 4 ? substr( $digits, -9 ) : '';

		// The values both queries share, in the order of their placeholders. An empty
		// filter is switched off by its first placeholder. Someone whose only bookings
		// were removed tests is hidden too.
		$args = array(
			$t['customers'],
			$t['bookings'],
			$q,
			$like,
			$like,
			$digits,
			'%' . $digits . '%',
			$t['bookings'],
			strtoupper( $q ),
			// Location: anyone with a booking at a clinic whose name, address or postcode matches.
			$t['bookings'],
			$t['clinics'],
			$like,
			$like,
			'%' . $wpdb->esc_like( str_replace( ' ', '', mb_substr( $q, 0, 20 ) ) ) . '%',
			$clinic,
			$t['bookings'],
			$clinic,
		);

		$counts = $wpdb->get_row(
			// phpcs:ignore WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber -- the values are unpacked from a list, one per placeholder.
			$wpdb->prepare(
				"SELECT COUNT(*) AS all_n,
					SUM(COALESCE(st.kept, 0) >= 2) AS returning_n,
					SUM(c.created_at >= UTC_TIMESTAMP() - INTERVAL 30 DAY) AS new_n,
					SUM(st.next_visit IS NOT NULL) AS upcoming_n,
					SUM(COALESCE(st.no_shows, 0) > 0) AS no_shows_n,
					SUM(COALESCE(st.kept, 0) = 0) AS never_n,
					SUM(COALESCE(st.kept, 0) >= 1) AS booked_n,
					SUM(COALESCE(st.spent, 0)) AS spent_sum
				FROM %i c LEFT JOIN (
					SELECT customer_id,
						SUM(status IN ('confirmed','attended','no_show')) AS kept,
						SUM(status = 'attended') AS attended,
						SUM(status = 'no_show') AS no_shows,
						SUM(status = 'cancelled' AND test_at IS NULL) AS cancelled,
						SUM(test_at IS NOT NULL) AS tests,
						SUM(test_at IS NULL) AS real_n,
						MAX(CASE WHEN status IN ('confirmed','attended','no_show') AND start_utc <= UTC_TIMESTAMP() THEN start_utc END) AS last_visit,
						MIN(CASE WHEN status = 'confirmed' AND start_utc > UTC_TIMESTAMP() THEN start_utc END) AS next_visit,
						SUM(paid_pence - refunded_pence) AS spent
					FROM %i WHERE customer_id IS NOT NULL GROUP BY customer_id
				) st ON st.customer_id = c.id
				WHERE NOT (COALESCE(st.tests, 0) > 0 AND COALESCE(st.real_n, 0) = 0)
				AND ( %s = '' OR CONCAT(c.first_name, ' ', c.last_name) LIKE %s OR c.email LIKE %s
					OR ( %s <> '' AND REPLACE(c.phone, ' ', '') LIKE %s )
					OR EXISTS (SELECT 1 FROM %i bx WHERE bx.customer_id = c.id AND bx.ref = %s)
					OR EXISTS (SELECT 1 FROM %i bl JOIN %i cl ON cl.id = bl.clinic_id WHERE bl.customer_id = c.id AND (cl.name LIKE %s OR cl.address LIKE %s OR REPLACE(cl.postcode, ' ', '') LIKE %s)) )
				AND ( %d = 0 OR EXISTS (SELECT 1 FROM %i bk WHERE bk.customer_id = c.id AND bk.clinic_id = %d) )",
				...$args
			),
			ARRAY_A
		);
		$rows   = (array) $wpdb->get_results(
			// phpcs:ignore WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber -- the values are unpacked from a list, one per placeholder.
			$wpdb->prepare(
				"SELECT c.id, c.first_name, c.last_name, c.email, c.phone, c.first_source, c.created_at, c.notes,
					COALESCE(st.kept, 0) AS kept, COALESCE(st.attended, 0) AS attended, COALESCE(st.no_shows, 0) AS no_shows,
					COALESCE(st.cancelled, 0) AS cancelled, st.last_visit, st.next_visit, COALESCE(st.spent, 0) AS spent,
					(SELECT cl.name FROM %i bc JOIN %i cl ON cl.id = bc.clinic_id WHERE bc.customer_id = c.id AND bc.test_at IS NULL ORDER BY bc.start_utc DESC LIMIT 1) AS clinic,
					(SELECT CONCAT(bs.channel, '|', bs.source, '|', COALESCE(bs.attribution, '')) FROM %i bs WHERE bs.customer_id = c.id AND bs.test_at IS NULL ORDER BY bs.id LIMIT 1) AS first_from
				FROM %i c LEFT JOIN (
					SELECT customer_id,
						SUM(status IN ('confirmed','attended','no_show')) AS kept,
						SUM(status = 'attended') AS attended,
						SUM(status = 'no_show') AS no_shows,
						SUM(status = 'cancelled' AND test_at IS NULL) AS cancelled,
						SUM(test_at IS NOT NULL) AS tests,
						SUM(test_at IS NULL) AS real_n,
						MAX(CASE WHEN status IN ('confirmed','attended','no_show') AND start_utc <= UTC_TIMESTAMP() THEN start_utc END) AS last_visit,
						MIN(CASE WHEN status = 'confirmed' AND start_utc > UTC_TIMESTAMP() THEN start_utc END) AS next_visit,
						SUM(paid_pence - refunded_pence) AS spent
					FROM %i WHERE customer_id IS NOT NULL GROUP BY customer_id
				) st ON st.customer_id = c.id
				WHERE NOT (COALESCE(st.tests, 0) > 0 AND COALESCE(st.real_n, 0) = 0)
				AND ( %s = '' OR CONCAT(c.first_name, ' ', c.last_name) LIKE %s OR c.email LIKE %s
					OR ( %s <> '' AND REPLACE(c.phone, ' ', '') LIKE %s )
					OR EXISTS (SELECT 1 FROM %i bx WHERE bx.customer_id = c.id AND bx.ref = %s)
					OR EXISTS (SELECT 1 FROM %i bl JOIN %i cl ON cl.id = bl.clinic_id WHERE bl.customer_id = c.id AND (cl.name LIKE %s OR cl.address LIKE %s OR REPLACE(cl.postcode, ' ', '') LIKE %s)) )
				AND ( %d = 0 OR EXISTS (SELECT 1 FROM %i bk WHERE bk.customer_id = c.id AND bk.clinic_id = %d) )
				AND ( %s = 'all'
					OR ( %s = 'returning' AND COALESCE(st.kept, 0) >= 2 )
					OR ( %s = 'new' AND c.created_at >= UTC_TIMESTAMP() - INTERVAL 30 DAY )
					OR ( %s = 'upcoming' AND st.next_visit IS NOT NULL )
					OR ( %s = 'no_shows' AND COALESCE(st.no_shows, 0) > 0 )
					OR ( %s = 'never' AND COALESCE(st.kept, 0) = 0 ) )
				ORDER BY
					CASE WHEN %s = 'name' THEN c.first_name END ASC,
					CASE WHEN %s = 'name' THEN c.last_name END ASC,
					CASE WHEN %s = 'newest' THEN c.created_at END DESC,
					CASE WHEN %s = 'spent' THEN COALESCE(st.spent, 0) END DESC,
					CASE WHEN %s IN ('spent','bookings') THEN COALESCE(st.kept, 0) END DESC,
					st.last_visit DESC, c.id DESC
				LIMIT %d OFFSET %d",
				...array_merge( array( $t['bookings'], $t['clinics'], $t['bookings'] ), $args, array_fill( 0, 6, $segment ), array_fill( 0, 5, $sort ), array( self::PER, ( $page - 1 ) * self::PER ) )
			),
			ARRAY_A
		);
		$total  = (int) ( $counts[ $segment . '_n' ] ?? 0 );

		$booked = (int) ( $counts['booked_n'] ?? 0 );
		return new WP_REST_Response(
			array(
				'rows'     => array_map( static fn( $r ) => self::row( $r, $money ), $rows ),
				'total'    => $total,
				'page'     => $page,
				'pages'    => max( 1, (int) ceil( $total / self::PER ) ),
				'segments' => array(
					'all'       => (int) ( $counts['all_n'] ?? 0 ),
					'returning' => (int) ( $counts['returning_n'] ?? 0 ),
					'new'       => (int) ( $counts['new_n'] ?? 0 ),
					'upcoming'  => (int) ( $counts['upcoming_n'] ?? 0 ),
					'no_shows'  => (int) ( $counts['no_shows_n'] ?? 0 ),
					'never'     => (int) ( $counts['never_n'] ?? 0 ),
				),
				'cards'    => array(
					'customers'  => (int) ( $counts['all_n'] ?? 0 ),
					'returning'  => (int) ( $counts['returning_n'] ?? 0 ),
					'repeat_pct' => $booked ? (int) round( 100 * (int) $counts['returning_n'] / $booked ) : 0,
					'new'        => (int) ( $counts['new_n'] ?? 0 ),
					'avg_pence'  => $money && $booked ? (int) round( (int) $counts['spent_sum'] / $booked ) : null,
				),
			)
		);
	}

	/**
	 * @param array<string,mixed> $r
	 * @return array<string,mixed>
	 */
	private static function row( array $r, bool $money ): array {
		// Where their first booking came from: channel, who made it, attribution.
		[ $channel, $madeBy, $attr ] = array_pad( explode( '|', (string) ( $r['first_from'] ?? '' ), 3 ), 3, '' );
		return array(
			'id'         => (int) $r['id'],
			'name'       => trim( $r['first_name'] . ' ' . $r['last_name'] ),
			'email'      => (string) $r['email'],
			'phone'      => (string) $r['phone'],
			'source'     => (string) $r['first_source'],
			'channel'    => $channel,
			'source_detail' => '' !== $channel ? BookingsRoutes::sourceDetail( json_decode( $attr, true ) ?: array(), $channel, $madeBy ) : '',
			'since'      => (string) $r['created_at'],
			'has_note'   => '' !== trim( (string) ( $r['notes'] ?? '' ) ),
			'clinic'     => (string) ( $r['clinic'] ?? '' ),
			'bookings'   => (int) $r['kept'],
			'attended'   => (int) $r['attended'],
			'no_shows'   => (int) $r['no_shows'],
			'cancelled'  => (int) $r['cancelled'],
			'last_visit' => $r['last_visit'] ? (string) $r['last_visit'] : null,
			'next_visit' => $r['next_visit'] ? (string) $r['next_visit'] : null,
			'spent'      => $money ? (int) $r['spent'] : null,
		);
	}

	public static function detail( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		global $wpdb;
		$t     = Installer::tables();
		$id    = (int) $request['id'];
		$money = current_user_can( 'bdvb_view_money' );
		$c = $wpdb->get_row(
			$wpdb->prepare(
				"SELECT c.*, COALESCE(st.kept, 0) AS kept, COALESCE(st.attended, 0) AS attended, COALESCE(st.no_shows, 0) AS no_shows,
					COALESCE(st.cancelled, 0) AS cancelled, st.last_visit, st.next_visit, COALESCE(st.spent, 0) AS spent
				FROM %i c LEFT JOIN (
					SELECT customer_id,
						SUM(status IN ('confirmed','attended','no_show')) AS kept,
						SUM(status = 'attended') AS attended,
						SUM(status = 'no_show') AS no_shows,
						SUM(status = 'cancelled' AND test_at IS NULL) AS cancelled,
						SUM(test_at IS NOT NULL) AS tests,
						SUM(test_at IS NULL) AS real_n,
						MAX(CASE WHEN status IN ('confirmed','attended','no_show') AND start_utc <= UTC_TIMESTAMP() THEN start_utc END) AS last_visit,
						MIN(CASE WHEN status = 'confirmed' AND start_utc > UTC_TIMESTAMP() THEN start_utc END) AS next_visit,
						SUM(paid_pence - refunded_pence) AS spent
					FROM %i WHERE customer_id = %d GROUP BY customer_id
				) st ON st.customer_id = c.id WHERE c.id = %d",
				$t['customers'],
				$t['bookings'],
				$id,
				$id
			),
			ARRAY_A
		);
		if ( ! $c ) {
			return new WP_Error( 'bdvb_not_found', __( 'Customer not found.', 'slotly-booking' ), array( 'status' => 404 ) );
		}
		$bookings = (array) $wpdb->get_results(
			$wpdb->prepare(
				'SELECT b.ref, b.status, b.start_utc, b.price_pence, b.paid_pence, b.pay_clinic_pence, b.refunded_pence, b.currency, b.channel,
					s.name AS service, cl.name AS clinic
				FROM %i b
				LEFT JOIN %i s ON s.id = b.service_id
				LEFT JOIN %i cl ON cl.id = b.clinic_id
				WHERE b.customer_id = %d AND b.test_at IS NULL ORDER BY b.start_utc DESC LIMIT 200',
				$t['bookings'],
				$t['services'],
				$t['clinics'],
				$id
			),
			ARRAY_A
		);

		$out                = self::row( $c, $money );
		$out['first_name']  = (string) $c['first_name'];
		$out['last_name']   = (string) $c['last_name'];
		$out['dob']         = $c['dob'] ? (string) $c['dob'] : null;
		$out['notes']       = (string) ( $c['notes'] ?? '' );
		$out['marketing']   = (bool) $c['marketing_ok'];
		$out['services']    = array_values( array_unique( array_filter( array_column( $bookings, 'service' ) ) ) );
		$out['history']     = array_map(
			static fn( $b ) => array(
				'ref'            => (string) $b['ref'],
				'status'         => (string) $b['status'],
				'start'          => (string) $b['start_utc'],
				'service'        => (string) $b['service'],
				'clinic'         => (string) $b['clinic'],
				'channel'        => (string) $b['channel'],
				'currency'       => (string) $b['currency'],
				'price_pence'    => $money ? (int) $b['price_pence'] : null,
				'paid_pence'     => $money ? (int) $b['paid_pence'] : 0,
				'clinic_pence'   => $money ? (int) $b['pay_clinic_pence'] : 0,
				'refunded_pence' => $money ? (int) $b['refunded_pence'] : 0,
			),
			$bookings
		);
        return new WP_REST_Response( $out + array( 'required' => array(), 'passes' => array(), 'ledger' => array(), 'packages' => array() ) );
	}

	public static function notes( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		global $wpdb;
		$t     = Installer::tables();
		$id    = (int) $request['id'];
		$notes = sanitize_textarea_field( mb_substr( (string) $request->get_param( 'notes' ), 0, 2000 ) );
		$ok    = $wpdb->update( $t['customers'], array( 'notes' => $notes, 'updated_at' => current_time( 'mysql', true ) ), array( 'id' => $id ) );
		if ( false === $ok ) {
			return new WP_Error( 'bdvb_db', __( 'The note could not be saved. Please try again.', 'slotly-booking' ), array( 'status' => 500 ) );
		}
		return new WP_REST_Response( array( 'notes' => $notes ) );
	}
}
