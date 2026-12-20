<?php

declare(strict_types=1);

namespace Brandiv\Booking\Rest\Admin;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Booking\BookingActions;
use Brandiv\Booking\Booking\BookingEvents;
use Brandiv\Booking\Booking\BookingRepository;
use Brandiv\Booking\Booking\BookingRules;
use Brandiv\Booking\Booking\Emails;
use Brandiv\Booking\Installer;
use Brandiv\Booking\Settings\Settings;
use DateTimeImmutable;
use DateTimeZone;
use WP_Error;
use WP_REST_Request;
use WP_REST_Response;

/**
 * Bookings list and detail for staff. Filters are ids, dates and statuses only,
 * so no personal data ever appears in a URL. Personal data is returned only to
 * users who can manage bookings, and every detail view is audited.
 */
final class BookingsRoutes {
	private const CAP = 'bdvb_manage_bookings';

	public static function register(): void {
		AdminRest::route( 'bookings', 'GET', array( self::class, 'list' ), self::CAP );
		AdminRest::route( 'bookings', 'POST', array( self::class, 'create' ), self::CAP );
		AdminRest::route( 'bookings/(?P<ref>BD[A-Z0-9]{6})', 'GET', array( self::class, 'detail' ), self::CAP );
		AdminRest::route( 'bookings/(?P<ref>BD[A-Z0-9]{6})/status', 'POST', array( self::class, 'status' ), self::CAP );
		AdminRest::route( 'bookings/(?P<ref>BD[A-Z0-9]{6})/cancel', 'POST', array( self::class, 'cancel' ), self::CAP );
		AdminRest::route( 'bookings/(?P<ref>BD[A-Z0-9]{6})/reschedule', 'POST', array( self::class, 'reschedule' ), self::CAP );
		AdminRest::route( 'bookings/move-options', 'GET', array( self::class, 'moveOptions' ), self::CAP );
		AdminRest::route( 'bookings/(?P<ref>BD[A-Z0-9]{6})/resend', 'POST', array( self::class, 'resend' ), self::CAP );
		AdminRest::route( 'bookings/(?P<ref>BD[A-Z0-9]{6})/details', 'POST', array( self::class, 'details' ), self::CAP );
		AdminRest::route( 'bookings/(?P<ref>BD[A-Z0-9]{6})/note', 'POST', array( self::class, 'note' ), self::CAP );
		// Removing a test booking hides it from reports, so managers only.
		AdminRest::route( 'bookings/(?P<ref>BD[A-Z0-9]{6})/test', 'POST', array( self::class, 'test' ), 'bdvb_manage_settings' );
		AdminRest::route( 'today', 'GET', array( self::class, 'today' ), self::CAP );
	}

	public const STATUSES = array( 'pending_payment', 'confirmed', 'attended', 'no_show', 'cancelled' );
	public const PAYMENTS = array( 'paid', 'unpaid', 'to_collect', 'refunded' );

	/**
	 * Bookings with search, filters, counts per filter value (facets) and the
	 * summary cards. Filters: q (ref, name, email, phone, clinic name, address or postcode), from, to, range=all,
	 * date_by (appointment|booked), status, channel and payment (comma lists),
	 * service, clinic, clinician, sort (asc|desc|clinic: clinic A to Z, then earliest).
	 */
	public static function list( WP_REST_Request $request ): WP_REST_Response {
		global $wpdb;
		Installer::fillChannels();
		$t   = Installer::tables();
		$tz  = Settings::rules()->tz();
		$utc = new DateTimeZone( 'UTC' );
		$toUtc = static fn( string $date, int $plusDays = 0 ) => ( new DateTimeImmutable( $date . ' 00:00', $tz ) )->modify( "+{$plusDays} day" )->setTimezone( $utc )->format( 'Y-m-d H:i:s' );
		$list  = static fn( string $key, array $allowed ) => array_values( array_intersect( explode( ',', (string) $request->get_param( $key ) ), $allowed ) );

		$today = ( new DateTimeImmutable( 'today', $tz ) )->format( 'Y-m-d' );
		$all   = 'all' === $request->get_param( 'range' );
		$from  = self::date( $request->get_param( 'from' ) ) ?? $today;
		$to    = self::date( $request->get_param( 'to' ) ) ?? ( new DateTimeImmutable( $from, $tz ) )->modify( '+13 days' )->format( 'Y-m-d' );
		$per   = min( 100, max( 10, (int) ( $request->get_param( 'per_page' ) ?: 25 ) ) );
		$page  = max( 1, (int) ( $request->get_param( 'page' ) ?: 1 ) );
		$by    = 'booked' === $request->get_param( 'date_by' ) ? 'booked' : 'appointment';
		$sort  = in_array( $request->get_param( 'sort' ), array( 'desc', 'clinic' ), true ) ? (string) $request->get_param( 'sort' ) : 'asc';
		$dir   = 'desc' === $sort ? 'desc' : 'asc';

		$q       = trim( (string) $request->get_param( 'q' ) );
		$like    = '%' . $wpdb->esc_like( mb_substr( $q, 0, 80 ) ) . '%';
		$digits  = (string) preg_replace( '/\D/', '', $q );
		$digits  = strlen( $digits ) >= 4 ? $digits : '';
		$channel = '';
		// Landing page (Overview "Pages that bring bookings"): the first page of the visit, with or without the last slash.
		$landing = '';
		$pats    = array();
		foreach ( array( $landing, '/' === $landing ? $landing : rtrim( $landing, '/' ) ) as $w ) {
			$pats[] = '%' . $wpdb->esc_like( '"landing":' . wp_json_encode( $w ) ) . '%';
			$pats[] = '%' . $wpdb->esc_like( '"landing":"' . $w . '"' ) . '%';
		}
		$filters = array(
			'status'    => implode( ',', $list( 'status', self::STATUSES ) ),
			'channel'   => $channel,
			'payment'   => implode( ',', $list( 'payment', self::PAYMENTS ) ),
			'service'   => max( 0, (int) $request->get_param( 'service' ) ),
			'clinic'    => max( 0, (int) $request->get_param( 'clinic' ) ),
			'clinician' => max( 0, (int) $request->get_param( 'clinician' ) ),
		);
		// Removed test bookings are listed only on their own view (tests=1).
		$tests = '1' === (string) $request->get_param( 'tests' ) ? 1 : 0;

		// The values of the WHERE every query below shares, in the order of its placeholders.
		// An empty filter is switched off by its first placeholder; $skip leaves one out,
		// so the counts beside a filter ignore that filter itself.
		$args = static function ( string $skip = '' ) use ( $filters, $all, $by, $toUtc, $from, $to, $q, $like, $digits, $landing, $pats, $tests, $wpdb ): array {
			if ( '' !== $skip ) {
				$filters[ $skip ] = is_int( $filters[ $skip ] ) ? 0 : '';
			}
			return array_merge(
				array( $all ? 1 : 0, $by, $toUtc( $from ), $toUtc( $to, 1 ), $by, $toUtc( $from ), $toUtc( $to, 1 ) ),
				array( $q, $like, $like, $like ),
				array( $digits, '%' . ltrim( $digits, '0' ) . '%', '%' . $digits . '%' ),
				// Location: clinic name, address or postcode (spaces ignored).
				array( $like, $like, '%' . $wpdb->esc_like( str_replace( ' ', '', mb_substr( $q, 0, 20 ) ) ) . '%' ),
				array( $filters['status'], $filters['status'], $filters['channel'], $filters['channel'] ),
				array( $landing ),
				$pats,
				array_fill( 0, 5, $filters['payment'] ),
				array( $filters['service'], $filters['service'], $filters['clinic'], $filters['clinic'], $filters['clinician'], $filters['clinician'] ),
				array( $tests )
			);
		};
		$tables = array( $t['bookings'], $t['customers'], $t['clinics'] );

		$rows = $wpdb->get_results(
			// phpcs:ignore WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber -- the values are unpacked from a list, one per placeholder.
			$wpdb->prepare(
				"SELECT b.ref, b.status, b.start_utc, b.confirmed_at, b.price_pence, b.paid_pence, b.pay_clinic_pence, b.refunded_pence, b.currency, b.attribution, b.cancel_reason, b.channel, b.source AS made_by,
				        s.name AS service, cl.name AS clinic, b.clinic_id, p.name AS clinician, u.first_name, u.last_name, u.phone, u.email,
				        b.group_person, g.ref AS group_ref, g.people AS group_people
				 FROM %i b
				 LEFT JOIN %i u ON u.id = b.customer_id
				 LEFT JOIN %i cl ON cl.id = b.clinic_id
				 LEFT JOIN %i g ON g.id = b.group_id
				 LEFT JOIN %i s ON s.id = b.service_id
				 LEFT JOIN %i p ON p.id = b.clinician_id
				 WHERE ( %d = 1
				       OR ( %s = 'appointment' AND b.start_utc >= %s AND b.start_utc < %s )
				       OR ( %s = 'booked' AND COALESCE(b.confirmed_at, b.updated_at) >= %s AND COALESCE(b.confirmed_at, b.updated_at) < %s ) )
				   AND ( %s = '' OR b.ref LIKE %s OR CONCAT(u.first_name, ' ', u.last_name) LIKE %s OR u.email LIKE %s
				       OR ( %s <> '' AND ( REPLACE(REPLACE(u.phone, ' ', ''), '+44', '0') LIKE %s OR u.phone LIKE %s ) )
				       OR cl.name LIKE %s OR cl.address LIKE %s OR REPLACE(cl.postcode, ' ', '') LIKE %s )
				   AND ( %s = '' OR FIND_IN_SET( b.status, %s ) )
				   AND ( %s = '' OR FIND_IN_SET( b.channel, %s ) )
				   AND ( %s = '' OR b.attribution LIKE %s OR b.attribution LIKE %s OR b.attribution LIKE %s OR b.attribution LIKE %s )
				   AND ( %s = ''
				       OR ( FIND_IN_SET( 'paid', %s ) AND b.paid_pence > 0 AND b.refunded_pence < b.paid_pence )
				       OR ( FIND_IN_SET( 'unpaid', %s ) AND b.paid_pence = 0 AND b.status <> 'cancelled' )
				       OR ( FIND_IN_SET( 'to_collect', %s ) AND b.pay_clinic_pence > 0 AND b.status IN ('confirmed','pending_payment') )
				       OR ( FIND_IN_SET( 'refunded', %s ) AND b.refunded_pence > 0 ) )
				   AND ( %d = 0 OR b.service_id = %d )
				   AND ( %d = 0 OR b.clinic_id = %d )
				   AND ( %d = 0 OR b.clinician_id = %d )
				   AND ( b.test_at IS NOT NULL ) = %d
				 ORDER BY CASE WHEN %s = 'clinic' THEN cl.name END ASC,
				          CASE WHEN %s = 'asc' THEN ( CASE WHEN %s = 'booked' THEN COALESCE(b.confirmed_at, b.updated_at) ELSE b.start_utc END ) END ASC,
				          CASE WHEN %s = 'desc' THEN ( CASE WHEN %s = 'booked' THEN COALESCE(b.confirmed_at, b.updated_at) ELSE b.start_utc END ) END DESC,
				          CASE WHEN %s = 'asc' THEN b.id END ASC,
				          b.id DESC
				 LIMIT %d OFFSET %d",
				...array_merge( $tables, array( $t['booking_groups'], $t['services'], $t['clinicians'] ), $args(), array( $sort, $dir, $by, $dir, $by, $dir, $per, ( $page - 1 ) * $per ) )
			),
			ARRAY_A
		);
		// Counts for each value of a filter, with every other filter applied.
		$facet = static function ( string $column, string $skip ) use ( $wpdb, $tables, $args ): array {
			$counts = $wpdb->get_results(
				// phpcs:ignore WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber -- the values are unpacked from a list, one per placeholder.
				$wpdb->prepare(
					"SELECT b.%i k, COUNT(*) n
					 FROM %i b
					 LEFT JOIN %i u ON u.id = b.customer_id
					 LEFT JOIN %i cl ON cl.id = b.clinic_id
					 WHERE ( %d = 1
					       OR ( %s = 'appointment' AND b.start_utc >= %s AND b.start_utc < %s )
					       OR ( %s = 'booked' AND COALESCE(b.confirmed_at, b.updated_at) >= %s AND COALESCE(b.confirmed_at, b.updated_at) < %s ) )
					   AND ( %s = '' OR b.ref LIKE %s OR CONCAT(u.first_name, ' ', u.last_name) LIKE %s OR u.email LIKE %s
					       OR ( %s <> '' AND ( REPLACE(REPLACE(u.phone, ' ', ''), '+44', '0') LIKE %s OR u.phone LIKE %s ) )
					       OR cl.name LIKE %s OR cl.address LIKE %s OR REPLACE(cl.postcode, ' ', '') LIKE %s )
					   AND ( %s = '' OR FIND_IN_SET( b.status, %s ) )
					   AND ( %s = '' OR FIND_IN_SET( b.channel, %s ) )
					   AND ( %s = '' OR b.attribution LIKE %s OR b.attribution LIKE %s OR b.attribution LIKE %s OR b.attribution LIKE %s )
					   AND ( %s = ''
					       OR ( FIND_IN_SET( 'paid', %s ) AND b.paid_pence > 0 AND b.refunded_pence < b.paid_pence )
					       OR ( FIND_IN_SET( 'unpaid', %s ) AND b.paid_pence = 0 AND b.status <> 'cancelled' )
					       OR ( FIND_IN_SET( 'to_collect', %s ) AND b.pay_clinic_pence > 0 AND b.status IN ('confirmed','pending_payment') )
					       OR ( FIND_IN_SET( 'refunded', %s ) AND b.refunded_pence > 0 ) )
					   AND ( %d = 0 OR b.service_id = %d )
					   AND ( %d = 0 OR b.clinic_id = %d )
					   AND ( %d = 0 OR b.clinician_id = %d )
					   AND ( b.test_at IS NOT NULL ) = %d
					 GROUP BY b.%i",
					...array_merge( array( $column ), $tables, $args( $skip ), array( $column ) )
				),
				ARRAY_A
			);
			return array_map( 'intval', array_column( (array) $counts, 'n', 'k' ) );
		};
		$total     = array_sum( $facet( 'status', '' ) );
		$byStatus  = $facet( 'status', 'status' );
		$byChannel = $facet( 'channel', 'channel' );
		$byClinic  = $facet( 'clinic_id', 'clinic' );
		$byPayment = array_map(
			'intval',
			(array) $wpdb->get_row(
				// phpcs:ignore WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber -- the values are unpacked from a list, one per placeholder.
				$wpdb->prepare(
					"SELECT SUM(b.paid_pence > 0 AND b.refunded_pence < b.paid_pence) paid,
					        SUM(b.paid_pence = 0 AND b.status <> 'cancelled') unpaid,
					        SUM(b.pay_clinic_pence > 0 AND b.status IN ('confirmed','pending_payment')) to_collect,
					        SUM(b.refunded_pence > 0) refunded
					 FROM %i b
					 LEFT JOIN %i u ON u.id = b.customer_id
					 LEFT JOIN %i cl ON cl.id = b.clinic_id
					 WHERE ( %d = 1
					       OR ( %s = 'appointment' AND b.start_utc >= %s AND b.start_utc < %s )
					       OR ( %s = 'booked' AND COALESCE(b.confirmed_at, b.updated_at) >= %s AND COALESCE(b.confirmed_at, b.updated_at) < %s ) )
					   AND ( %s = '' OR b.ref LIKE %s OR CONCAT(u.first_name, ' ', u.last_name) LIKE %s OR u.email LIKE %s
					       OR ( %s <> '' AND ( REPLACE(REPLACE(u.phone, ' ', ''), '+44', '0') LIKE %s OR u.phone LIKE %s ) )
					       OR cl.name LIKE %s OR cl.address LIKE %s OR REPLACE(cl.postcode, ' ', '') LIKE %s )
					   AND ( %s = '' OR FIND_IN_SET( b.status, %s ) )
					   AND ( %s = '' OR FIND_IN_SET( b.channel, %s ) )
					   AND ( %s = '' OR b.attribution LIKE %s OR b.attribution LIKE %s OR b.attribution LIKE %s OR b.attribution LIKE %s )
					   AND ( %s = ''
					       OR ( FIND_IN_SET( 'paid', %s ) AND b.paid_pence > 0 AND b.refunded_pence < b.paid_pence )
					       OR ( FIND_IN_SET( 'unpaid', %s ) AND b.paid_pence = 0 AND b.status <> 'cancelled' )
					       OR ( FIND_IN_SET( 'to_collect', %s ) AND b.pay_clinic_pence > 0 AND b.status IN ('confirmed','pending_payment') )
					       OR ( FIND_IN_SET( 'refunded', %s ) AND b.refunded_pence > 0 ) )
					   AND ( %d = 0 OR b.service_id = %d )
					   AND ( %d = 0 OR b.clinic_id = %d )
					   AND ( %d = 0 OR b.clinician_id = %d )
					   AND ( b.test_at IS NOT NULL ) = %d",
					...array_merge( $tables, $args( 'payment' ) )
				),
				ARRAY_A
			)
		);

		$out = array();
		$money = current_user_can( 'bdvb_view_money' ); // refunds need it; price and what to collect do not
		foreach ( (array) $rows as $r ) {
			$start = ( new DateTimeImmutable( $r['start_utc'], $utc ) )->setTimezone( $tz );
			$attr  = json_decode( (string) $r['attribution'], true ) ?: array();
			$out[] = array(
				'ref'            => $r['ref'],
				'status'         => $r['status'],
				'cancel_reason'  => $r['cancel_reason'],
				'date'           => $start->format( 'Y-m-d' ),
				'time'           => $start->format( 'H:i' ),
				'booked_at'      => $r['confirmed_at'] ? ( new DateTimeImmutable( $r['confirmed_at'], $utc ) )->setTimezone( $tz )->format( 'Y-m-d H:i' ) : null,
				'service'        => (string) $r['service'],
				'clinic'         => (string) $r['clinic'],
				'clinic_id'      => (int) $r['clinic_id'],
				'clinician'      => (string) $r['clinician'],
				'name'           => trim( $r['first_name'] . ' ' . $r['last_name'] ),
				'phone'          => (string) $r['phone'],
				'email'          => (string) $r['email'],
				'total_pence'    => (int) $r['price_pence'],
				'paid_pence'     => (int) $r['paid_pence'],
				'clinic_pence'   => (int) $r['pay_clinic_pence'],
				'refunded_pence' => $money ? (int) $r['refunded_pence'] : 0,
				'currency'       => $r['currency'],
				'channel'        => (string) $r['channel'],
				'source_detail'  => self::sourceDetail( $attr, (string) $r['channel'], (string) $r['made_by'] ),
				'source'         => 'staff' === $r['made_by'] ? 'Phone or walk-in' : ( 'amelia' === $r['made_by'] ? 'Amelia' : self::source( $attr ) ),
				'group'          => self::group( $r ),
			);
		}
		return AdminRest::ok(
			array(
				'from'     => $from,
				'to'       => $to,
				'page'     => $page,
				'per_page' => $per,
				'total'    => $total,
				'rows'     => $out,
				'facets'   => array( 'status' => $byStatus, 'channel' => $byChannel, 'payment' => $byPayment, 'clinic' => $byClinic ),
				'cards'    => self::cards(),
				'tests_n'  => (int) $wpdb->get_var( $wpdb->prepare( 'SELECT COUNT(*) FROM %i WHERE test_at IS NOT NULL', $t['bookings'] ) ),
			)
		);
	}

	/** The named source inside a channel (Google, ChatGPT, the ad campaign), or '' when there is nothing more to say. */
	public static function sourceDetail(array $attr, string $channel, string $madeBy): string
    {
        return '';
    }

	/**
	 * Summary cards: today, yesterday, upcoming, cancelled and refunds (last 30 days), to collect today.
	 *
	 * @return array<string,array<string,int|string>>
	 */
	public static function cards(): array {
		global $wpdb;
		$t     = Installer::tables();
		$tz    = Settings::rules()->tz();
		$utc   = new DateTimeZone( 'UTC' );
		$day   = static fn( int $n ) => ( new DateTimeImmutable( 'today', $tz ) )->modify( "{$n} day" )->setTimezone( $utc )->format( 'Y-m-d H:i:s' );
		$money = current_user_can( 'bdvb_view_money' );
		$r = (array) $wpdb->get_row(
			$wpdb->prepare(
				"SELECT
				   SUM(start_utc >= %s AND start_utc < %s AND status IN ('confirmed','attended','no_show','pending_payment')) today,
				   SUM(start_utc >= %s AND start_utc < %s AND status = 'attended') today_attended,
				   SUM(start_utc >= %s AND start_utc < %s AND status IN ('confirmed','pending_payment')) today_left,
				   SUM(start_utc >= %s AND start_utc < %s AND status IN ('confirmed','attended','no_show','pending_payment')) yesterday,
				   SUM(start_utc >= %s AND start_utc < %s AND status = 'no_show') yesterday_no_show,
				   SUM(start_utc >= %s AND status IN ('confirmed','pending_payment')) upcoming,
				   SUM(cancelled_at >= %s AND status = 'cancelled' AND confirmed_at IS NOT NULL AND test_at IS NULL) cancelled_30,
				   SUM(refunded_pence > 0 AND updated_at >= %s) refunds_30,
				   SUM(CASE WHEN updated_at >= %s THEN refunded_pence ELSE 0 END) refunded_30,
				   SUM(CASE WHEN start_utc >= %s AND start_utc < %s AND status = 'confirmed' THEN pay_clinic_pence ELSE 0 END) collect_today
				 FROM %i",
				$day( 0 ),
				$day( 1 ),
				$day( 0 ),
				$day( 1 ),
				$day( 0 ),
				$day( 1 ),
				$day( -1 ),
				$day( 0 ),
				$day( -1 ),
				$day( 0 ),
				$day( 1 ),
				$day( -30 ),
				$day( -30 ),
				$day( -30 ),
				$day( 0 ),
				$day( 1 ),
				$t['bookings']
			),
			ARRAY_A
		);
		$n = static fn( string $k ) => (int) ( $r[ $k ] ?? 0 );
		return array(
			'today'     => array( 'value' => $n( 'today' ), 'attended' => $n( 'today_attended' ), 'left' => $n( 'today_left' ) ),
			'yesterday' => array( 'value' => $n( 'yesterday' ), 'no_show' => $n( 'yesterday_no_show' ) ),
			'upcoming'  => array( 'value' => $n( 'upcoming' ) ),
			'cancelled' => array( 'value' => $n( 'cancelled_30' ) ),
			'refunds'   => array( 'value' => $n( 'refunds_30' ), 'pence' => $money ? $n( 'refunded_30' ) : null ),
			'collect'   => array( 'pence' => $money ? $n( 'collect_today' ) : null ),
		);
	}

	public static function detail( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$b = BookingRepository::byRef( (string) $request['ref'] );
		if ( ! $b ) {
			return AdminRest::notFound();
		}
		global $wpdb;
		// Each booking's price and what to collect are shown to anyone who manages
		// bookings (they take payment at the desk). Refunds, credit and payment
		// references need the money permission (or, for refunds, the refund one).
		$money    = current_user_can( 'bdvb_view_money' );
		$refunds  = $money || current_user_can( 'bdvb_refund' );
		$t        = Installer::tables();
		$customer = $b->customer_id ? BookingRepository::customer( (int) $b->customer_id ) : null;
		$summary  = BookingRepository::summary( $b );
		AdminRest::changed( "viewed booking {$b->ref}" );
		return AdminRest::ok(
			$summary + array(
				'customer'      => $customer ? array(
					'first_name' => $customer->first_name,
					'last_name'  => $customer->last_name,
					'email'      => $customer->email,
					'phone'      => $customer->phone,
					'dob'        => $customer->dob,
				) : null,
				'answers'       => json_decode( (string) $b->answers, true ) ?: array(),
				'gate'          => self::gate( $b ),
				'credits'       => array(),
				'attribution'   => json_decode( (string) $b->attribution, true ) ?: array(),
				// The note at the top: where they came from, in words (campaign name, keyword, landing page).
				'origin'        => null,
				'cancel_reason'  => $b->cancel_reason,
				'stripe_pi'      => $money ? $b->stripe_pi : null,
				'created_at'     => $b->created_at,
				'confirmed_at'   => $b->confirmed_at,
				'refunded_pence' => $refunds ? (int) $b->refunded_pence : 0,
				'refundable'     => $refunds && $b->stripe_pi ? max( 0, (int) $b->paid_pence - (int) $b->refunded_pence ) : 0,
				'service_id'     => (int) $b->service_id,
				'clinic_id'      => (int) $b->clinic_id,
				'group'          => $b->group_id ? self::group( (array) $wpdb->get_row( $wpdb->prepare( 'SELECT ref AS group_ref, people AS group_people, %d AS group_person FROM %i WHERE id = %d', (int) $b->group_person, $t['booking_groups'], (int) $b->group_id ), ARRAY_A ) ) : null,
				'source'         => (string) $b->source,
				'channel'        => (string) $b->channel,
				'clinician'      => (string) $wpdb->get_var( $wpdb->prepare( 'SELECT name FROM %i WHERE id = %d', $t['clinicians'], (int) $b->clinician_id ) ),
				'clinician_id'   => (int) $b->clinician_id,
				'clinic_id'      => (int) $b->clinic_id,
				'minutes'        => (int) round( ( strtotime( (string) $b->end_utc ) - strtotime( (string) $b->start_utc ) ) / 60 ),
				'notes'          => (string) $b->notes,
				'actions'        => BookingRules::actions( (string) $b->status, $b->stripe_pi ? max( 0, (int) $b->paid_pence - (int) $b->refunded_pence ) : 0 ),
				'can_refund'     => current_user_can( 'bdvb_refund' ),
				'test'           => ! empty( $b->test_at ),
				'test_at'        => $b->test_at ?: null,
				'can_test'       => current_user_can( 'bdvb_manage_settings' ) && ( ! empty( $b->test_at ) || BookingRules::canMarkTest( (string) $b->status ) ),
				'events'         => BookingEvents::for( (int) $b->id ),
				'pay_link_url'   => null,
				'pay_link_expires_at' => $b->pay_link_expires_at,
			)
		);
	}

	/**
	 * The "Needs [service] first" answer given on the form, and whether our
	 * records agree (a kept booking of the earlier service, or a staff pass).
	 *
	 * @return array{answer:string,needs:string,on_record:bool}|null
	 */
	private static function gate(object $b): ?array
    {
        return null;
    }

	public static function create( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$r = BookingActions::createByStaff( AdminRest::body( $request ) );
		if ( ! $r['ok'] ) {
			return self::failed( $r );
		}
		AdminRest::changed( "created booking {$r['ref']} by phone" );
		return AdminRest::ok( array( 'ref' => $r['ref'] ), 201 );
	}

	public static function status( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$b = BookingRepository::byRef( (string) $request['ref'] );
		if ( ! $b ) {
			return AdminRest::notFound();
		}
		$r = BookingActions::setStatus( $b, (string) ( AdminRest::body( $request )['status'] ?? '' ) );
		if ( ! $r['ok'] ) {
			return self::failed( $r );
		}
		AdminRest::changed( "set booking {$b->ref} to {$r['status']}" );
		return AdminRest::ok( $r );
	}

	public static function cancel( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$b = BookingRepository::byRef( (string) $request['ref'] );
		if ( ! $b ) {
			return AdminRest::notFound();
		}
		$in = AdminRest::body( $request );
		$r  = BookingActions::cancel( $b, (string) ( $in['refund'] ?? 'none' ), isset( $in['refund_pence'] ) ? (int) $in['refund_pence'] : null, ! empty( $in['notify'] ), (string) ( $in['reason'] ?? '' ) );
		if ( ! $r['ok'] ) {
			return self::failed( $r );
		}
		AdminRest::changed( "cancelled booking {$b->ref}" . ( $r['refunded'] ? " with refund {$r['refunded']}p" : '' ) );
		return AdminRest::ok( $r );
	}

	public static function refund( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$b = BookingRepository::byRef( (string) $request['ref'] );
		if ( ! $b ) {
			return AdminRest::notFound();
		}
		$in = AdminRest::body( $request );
		$r  = BookingActions::refundOnly( $b, (string) ( $in['refund'] ?? 'part' ), isset( $in['refund_pence'] ) ? (int) $in['refund_pence'] : null );
		if ( ! $r['ok'] ) {
			return self::failed( $r );
		}
		AdminRest::changed( "refunded {$r['refunded']}p on booking {$b->ref}" );
		return AdminRest::ok( $r );
	}

	public static function reschedule( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$b = BookingRepository::byRef( (string) $request['ref'] );
		if ( ! $b ) {
			return AdminRest::notFound();
		}
		$in  = AdminRest::body( $request );
		$any = ! empty( $in['any_time'] );
		try {
			// Any time: a date and time as typed (2026-12-14T10:30), in the business's time zone.
			if ( $any && ! preg_match( '/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/', (string) ( $in['start'] ?? '' ) ) ) {
				throw new \Exception( 'bad' );
			}
			$start = $any ? new DateTimeImmutable( (string) $in['start'], \Brandiv\Booking\Settings\Settings::rules()->tz() ) : new DateTimeImmutable( (string) ( $in['start'] ?? '' ) );
		} catch ( \Exception $e ) {
			return AdminRest::invalid( array( 'start' => __( 'Choose a date and time.', 'slotly-booking' ) ) );
		}
		$r = BookingActions::reschedule( $b, (int) ( $in['clinic_id'] ?? $b->clinic_id ), $start, ! empty( $in['notify'] ), false, $any, isset( $in['clinician_id'] ) ? (int) $in['clinician_id'] : null );
		if ( ! $r['ok'] ) {
			return self::failed( $r );
		}
		AdminRest::changed( "rescheduled booking {$b->ref}" );
		return AdminRest::ok( $r );
	}

	/** Clinics and people for "Any time" in Change time or clinic (staff who manage bookings, not only managers). */
	public static function moveOptions(): WP_REST_Response {
		global $wpdb;
		$t = Installer::tables();
		$clinics = (array) $wpdb->get_results( $wpdb->prepare( "SELECT id, name FROM %i WHERE status = 'open' ORDER BY sort, name", $t['clinics'] ), ARRAY_A );
		$people  = (array) $wpdb->get_results( $wpdb->prepare( 'SELECT id, name FROM %i WHERE active = 1 ORDER BY name', $t['clinicians'] ), ARRAY_A );
		$cast = static fn( array $rows ) => array_map( static fn( $r ) => array( 'id' => (int) $r['id'], 'name' => (string) $r['name'] ), $rows );
		return AdminRest::ok( array( 'clinics' => $cast( $clinics ), 'people' => $cast( $people ) ) );
	}

	/** Body {test: true} removes a test booking, {test: false} puts it back. */
	public static function test( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$b = BookingRepository::byRef( (string) $request['ref'] );
		if ( ! $b ) {
			return AdminRest::notFound();
		}
		$on = ! empty( AdminRest::body( $request )['test'] );
		$r  = BookingActions::markTest( $b, $on );
		if ( ! $r['ok'] ) {
			return self::failed( $r );
		}
		AdminRest::changed( $on ? "removed test booking {$b->ref}" : "put back booking {$b->ref}" );
		return AdminRest::ok( $r );
	}

	public static function details( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$b = BookingRepository::byRef( (string) $request['ref'] );
		if ( ! $b ) {
			return AdminRest::notFound();
		}
		$r = BookingActions::editDetails( $b, AdminRest::body( $request ) );
		if ( ! $r['ok'] ) {
			return self::failed( $r );
		}
		if ( $r['changed'] ) {
			AdminRest::changed( "changed patient details on booking {$b->ref}" );
		}
		return AdminRest::ok( $r );
	}

	/** The team's note on a booking (shown at the top of the booking). The history says it changed, never what it says. */
	public static function note( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$b = BookingRepository::byRef( (string) $request['ref'] );
		if ( ! $b ) {
			return AdminRest::notFound();
		}
		$body  = AdminRest::body( $request );
		$notes = trim( sanitize_textarea_field( (string) ( $body['notes'] ?? '' ) ) );
		if ( mb_strlen( $notes ) > 5000 ) {
			return AdminRest::invalid( array( 'notes' => __( 'Keep the note under 5,000 characters.', 'slotly-booking' ) ) );
		}
		if ( $notes !== (string) $b->notes ) {
			global $wpdb;
			$wpdb->update( Installer::tables()['bookings'], array( 'notes' => '' === $notes ? null : $notes, 'updated_at' => gmdate( 'Y-m-d H:i:s' ) ), array( 'id' => (int) $b->id ) );
			BookingEvents::add( (int) $b->id, 'note_changed', array( 'empty' => '' === $notes ), get_current_user_id() ?: null );
			AdminRest::changed( "changed the note on booking {$b->ref}" );
		}
		return AdminRest::ok( array( 'ok' => true, 'notes' => $notes ) );
	}

	public static function resend( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$b = BookingRepository::byRef( (string) $request['ref'] );
		if ( ! $b ) {
			return AdminRest::notFound();
		}
		if ( ! in_array( $b->status, array( 'confirmed', 'attended' ), true ) ) {
			return AdminRest::conflict( __( 'Only confirmed bookings can be resent.', 'slotly-booking' ) );
		}
		if ( ! Emails::sendConfirmation( (int) $b->id, true ) ) {
			return AdminRest::conflict( __( 'The confirmation could not be sent. Check the patient has an email address.', 'slotly-booking' ) );
		}
		AdminRest::changed( "resent confirmation for {$b->ref}" );
		return AdminRest::ok( array( 'sent' => true ) );
	}

	/**
	 * Reception's day: KPIs, day sheet per clinic, and what needs attention.
	 */
	public static function today( WP_REST_Request $request ): WP_REST_Response {
		global $wpdb;
		$t      = Installer::tables();
		$tz     = Settings::rules()->tz();
		$utc    = new DateTimeZone( 'UTC' );
		$date   = self::date( $request->get_param( 'date' ) ) ?? ( new DateTimeImmutable( 'today', $tz ) )->format( 'Y-m-d' );
		$clinic = (int) $request->get_param( 'clinic' );
		$from   = ( new DateTimeImmutable( $date . ' 00:00', $tz ) )->setTimezone( $utc )->format( 'Y-m-d H:i:s' );
		$to     = ( new DateTimeImmutable( $date . ' 00:00', $tz ) )->modify( '+1 day' )->setTimezone( $utc )->format( 'Y-m-d H:i:s' );

		$clinic = max( 0, $clinic );
		$rows = $wpdb->get_results(
			$wpdb->prepare(
				"SELECT b.id, b.ref, b.status, b.start_utc, b.end_utc, b.clinic_id, b.paid_pence, b.pay_clinic_pence, b.price_pence, b.currency, b.addons, b.source, b.channel, b.attribution,
				        s.name AS service, c.name AS clinic, p.name AS clinician, u.first_name, u.last_name, u.phone,
				        b.group_person, g.ref AS group_ref, g.people AS group_people
				 FROM %i b
				 LEFT JOIN %i g ON g.id = b.group_id
				 LEFT JOIN %i s ON s.id = b.service_id
				 LEFT JOIN %i c ON c.id = b.clinic_id
				 LEFT JOIN %i p ON p.id = b.clinician_id
				 LEFT JOIN %i u ON u.id = b.customer_id
				 WHERE b.start_utc >= %s AND b.start_utc < %s AND ( %d = 0 OR b.clinic_id = %d ) AND b.status <> 'cancelled'
				 ORDER BY c.sort, c.name, b.start_utc",
				$t['bookings'],
				$t['booking_groups'],
				$t['services'],
				$t['clinics'],
				$t['clinicians'],
				$t['customers'],
				$from,
				$to,
				$clinic,
				$clinic
			),
			ARRAY_A
		);
		$cancelled = (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM %i b WHERE b.start_utc >= %s AND b.start_utc < %s AND ( %d = 0 OR b.clinic_id = %d ) AND b.status = 'cancelled' AND b.test_at IS NULL", $t['bookings'], $from, $to, $clinic, $clinic ) );
		$callbacks = $wpdb->get_results( $wpdb->prepare( "SELECT l.id, l.first_name, l.phone, l.created_at, l.contact_count, s.name AS service, c.name AS clinic FROM %i l LEFT JOIN %i s ON s.id = l.service_id LEFT JOIN %i c ON c.id = l.clinic_id WHERE l.status = 'open' AND l.source_step = 'callback' ORDER BY l.created_at DESC LIMIT 20", $t['leads'], $t['services'], $t['clinics'] ), ARRAY_A );
		$newLeads  = (int) $wpdb->get_var( $wpdb->prepare( 'SELECT COUNT(*) FROM %i WHERE created_at >= %s AND created_at < %s', $t['leads'], ( new DateTimeImmutable( $date . ' 00:00', $tz ) )->format( 'Y-m-d H:i:s' ), ( new DateTimeImmutable( $date . ' 00:00', $tz ) )->modify( '+1 day' )->format( 'Y-m-d H:i:s' ) ) );

		// How long each call-back request has waited (lead times are in the site's own time).
		$nowLocal  = new DateTimeImmutable( 'now', $tz );
		$callbacks = array_map(
			static function ( array $c ) use ( $tz, $nowLocal ): array {
				$at = new DateTimeImmutable( (string) $c['created_at'], $tz );
				return array(
					'id'         => (int) $c['id'],
					'first_name' => (string) $c['first_name'],
					'phone'      => (string) $c['phone'],
					'service'    => (string) $c['service'],
					'clinic'     => (string) $c['clinic'],
					'tries'      => (int) $c['contact_count'],
					'created_at' => (string) $c['created_at'],
					'waiting'    => max( 0, (int) floor( ( $nowLocal->getTimestamp() - $at->getTimestamp() ) / 60 ) ),
				);
			},
			(array) $callbacks
		);
		$groups = array();
		$kpi    = array( 'booked' => 0, 'attended' => 0, 'no_show' => 0, 'to_collect_pence' => 0, 'cancelled' => $cancelled, 'new_leads' => $newLeads );
		foreach ( (array) $rows as $r ) {
			$start = ( new DateTimeImmutable( $r['start_utc'], $utc ) )->setTimezone( $tz );
			$end   = ( new DateTimeImmutable( $r['end_utc'], $utc ) )->setTimezone( $tz );
			++$kpi['booked'];
			if ( 'attended' === $r['status'] ) {
				++$kpi['attended'];
			}
			if ( 'no_show' === $r['status'] ) {
				++$kpi['no_show'];
			} else {
				$kpi['to_collect_pence'] += (int) $r['pay_clinic_pence'];
			}
			$cid = (int) $r['clinic_id'];
			if ( ! isset( $groups[ $cid ] ) ) {
				$groups[ $cid ] = array( 'id' => $cid, 'name' => (string) $r['clinic'], 'rows' => array() );
			}
			$groups[ $cid ]['rows'][] = array(
				'ref'          => $r['ref'],
				'status'       => $r['status'],
				'time'         => $start->format( 'H:i' ),
				'end'          => $end->format( 'H:i' ),
				'starts'       => $start->getTimestamp(),
				'ends'         => $end->getTimestamp(),
				'clinician'    => (string) $r['clinician'],
				'name'         => trim( $r['first_name'] . ' ' . $r['last_name'] ),
				'phone'        => (string) $r['phone'],
				'service'      => (string) $r['service'],
				'addons'       => array_map( static fn( $a ) => (string) $a['name'], json_decode( (string) $r['addons'], true ) ?: array() ),
				'paid_pence'   => (int) $r['paid_pence'],
				'clinic_pence' => (int) $r['pay_clinic_pence'],
				'currency'     => $r['currency'],
				'source'       => $r['source'],
				'channel'      => (string) $r['channel'],
				'source_detail' => self::sourceDetail( json_decode( (string) $r['attribution'], true ) ?: array(), (string) $r['channel'], (string) $r['source'] ),
				'group'        => self::group( $r ),
				'actions'      => BookingRules::actions( (string) $r['status'], 0 ),
			);
		}

		return AdminRest::ok(
			array(
				'date'      => $date,
				'kpi'       => $kpi,
				'now'       => time(),
				'clinics'   => array_values( $groups ),
				'attention' => array(
					'callbacks'         => $callbacks,
					'awaiting_payment'  => count( array_filter( (array) $rows, static fn( $r ) => 'pending_payment' === $r['status'] ) ),
					'clinics_no_rota'   => self::clinicsWithoutRota( 7 ),
				),
			)
		);
	}

	/**
	 * Open clinics with no session at all in the next $days days.
	 *
	 * @return string[]
	 */
	private static function clinicsWithoutRota( int $days ): array {
		$engine   = \Brandiv\Booking\Plugin::freshEngine();
		$source   = $engine->source();
		$first    = $engine->today();
		$sessions = $source->sessions();
		$out      = array();
		foreach ( $source->clinics() as $c ) {
			if ( ! $c->isOpen() ) {
				continue;
			}
			$found = false;
			for ( $i = 0; $i < $days && ! $found; $i++ ) {
				$d    = ( new DateTimeImmutable( $first ) )->modify( "+{$i} days" );
				$date = $d->format( 'Y-m-d' );
				foreach ( $sessions as $s ) {
					if ( $s->clinicId === $c->id && ( $s->isDated() ? $s->date === $date : ( $s->weekday === (int) $d->format( 'N' ) && $s->validOn( $date ) ) ) ) {
						$found = true;
						break;
					}
				}
			}
			if ( ! $found ) {
				$out[] = $c->name;
			}
		}
		return $out;
	}

	/**
	 * @param array<string,mixed> $r
	 */
	private static function failed( array $r ): WP_Error {
		return new WP_Error( 'bdvb_action_failed', (string) $r['error'], array( 'status' => (int) $r['status'], 'errors' => (array) ( $r['errors'] ?? array() ) ) );
	}

	/**
	 * @param array<string,string> $a
	 */
	private static function source( array $a ): string {
		if ( ! empty( $a['gclid'] ) || ! empty( $a['gbraid'] ) || ! empty( $a['wbraid'] ) ) {
			return 'Google Ads';
		}
		if ( ! empty( $a['fbclid'] ) ) {
			return 'Meta Ads';
		}
		if ( ! empty( $a['utm_source'] ) ) {
			return (string) $a['utm_source'];
		}
		if ( ! empty( $a['referrer'] ) ) {
			return (string) $a['referrer'];
		}
		return 'Direct';
	}

	private static function date( mixed $v ): ?string {
		return is_string( $v ) && preg_match( '/^\d{4}-\d{2}-\d{2}$/', $v ) ? $v : null;
	}

	/**
	 * A group booking's tag: its group ref and which person this is ("1 of 2"). Null for a booking on its own.
	 *
	 * @param array<string,mixed> $r
	 * @return array{ref:string,n:int,of:int}|null
	 */
	public static function group( array $r ): ?array {
		if ( empty( $r['group_ref'] ) ) {
			return null;
		}
		return array(
			'ref' => (string) $r['group_ref'],
			'n'   => (int) $r['group_person'] + 1,
			'of'  => (int) $r['group_people'],
		);
	}
}
