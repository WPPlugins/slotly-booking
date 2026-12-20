<?php

declare(strict_types=1);

namespace Brandiv\Booking\Mail;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Booking\Manage;
use Brandiv\Booking\Booking\BookingRepository;
use Brandiv\Booking\Installer;
use Brandiv\Booking\Settings\Settings;

/**
 * One row per email sent: sent, opened (only when open tracking is on),
 * clicked, and converted (paid, booked or attended because of it).
 *
 * Links go through ?bdvb_c=<token>&g=<target>. The target is a fixed key the
 * server resolves (manage, pay, resume, book, map), never a URL from the
 * request, so this can never be used as an open redirect.
 */
final class EmailLog {
	public const TARGETS = array( 'manage', 'pay', 'resume', 'book', 'map' );

	public static function start( string $kind, ?int $bookingId, ?int $leadId ): string {
		global $wpdb;
		$token = bin2hex( random_bytes( 16 ) );
		$wpdb->insert(
			Installer::tables()['email_log'],
			array(
				'token'      => $token,
				'kind'       => $kind,
				'booking_id' => $bookingId,
				'lead_id'    => $leadId,
				'sent_at'    => gmdate( 'Y-m-d H:i:s' ),
			)
		);
		return $token;
	}

	public static function sent( string $token, bool $ok ): void {
		global $wpdb;
		if ( ! $ok ) {
			$wpdb->update( Installer::tables()['email_log'], array( 'sent' => 0 ), array( 'token' => $token ) );
		}
	}

	/**
	 * Keeps the exact email as sent (recipient, subject, body and headers), so
	 * staff can read it later and resend it.
	 *
	 * @param string[] $headers
	 */
	public static function record( string $token, string $to, string $subject, string $html, array $headers ): void {
		global $wpdb;
		$wpdb->update(
			Installer::tables()['email_log'],
			array(
				'recipient' => mb_substr( $to, 0, 190 ),
				'subject'   => mb_substr( $subject, 0, 255 ),
				'body'      => $html,
				'headers'   => (string) wp_json_encode( array_values( $headers ) ),
			),
			array( 'token' => $token )
		);
	}

	private const PER_PAGE = 25;

	/**
	 * The period as UTC datetimes: from/to dates (Y-m-d, the site's own days)
	 * when given, otherwise the last $days days. At most a year and a day.
	 *
	 * @param array<string,mixed> $f from, to, days
	 * @return array{0:string,1:string}
	 */
	public static function range( array $f ): array {
		$tz   = wp_timezone();
		$utc  = new \DateTimeZone( 'UTC' );
		$ok   = static fn( $d ) => is_string( $d ) && preg_match( '/^\d{4}-\d{2}-\d{2}$/', $d ) ? $d : null;
		$from = $ok( $f['from'] ?? null );
		$to   = $ok( $f['to'] ?? null );
		if ( $from && $to && $from <= $to ) {
			$a = new \DateTimeImmutable( $from . ' 00:00:00', $tz );
			$b = new \DateTimeImmutable( $to . ' 23:59:59', $tz );
			if ( $b->getTimestamp() - $a->getTimestamp() > 367 * DAY_IN_SECONDS ) {
				$a = $b->modify( '-366 days' );
			}
			return array( $a->setTimezone( $utc )->format( 'Y-m-d H:i:s' ), $b->setTimezone( $utc )->format( 'Y-m-d H:i:s' ) );
		}
		$days = max( 1, min( 366, (int) ( $f['days'] ?? 30 ) ) );
		return array( gmdate( 'Y-m-d H:i:s', time() - $days * DAY_IN_SECONDS ), gmdate( 'Y-m-d H:i:s', time() + 60 ) );
	}

	/**
	 * The sent-email table: newest first, with who it went to and how far it got.
	 *
	 * @param array<string,mixed> $f days, kind, status, q, page
	 * @return array<string,mixed>
	 */
	public static function list( array $f ): array {
		global $wpdb;
		$t     = Installer::tables();
		[ $start, $end ] = self::range( $f );
		$page  = max( 1, (int) ( $f['page'] ?? 1 ) );
		$kind   = in_array( (string) ( $f['kind'] ?? '' ), Templates::KEYS, true ) ? (string) $f['kind'] : '';
		$status = in_array( (string) ( $f['status'] ?? '' ), array( 'opened', 'clicked', 'converted', 'failed' ), true ) ? (string) $f['status'] : '';
		$q      = trim( (string) ( $f['q'] ?? '' ) );
		$like   = '%' . $wpdb->esc_like( $q ) . '%';
		// The values of the WHERE both queries share, in order. An empty filter is switched off by its first placeholder.
		$args = array_merge(
			array( $t['email_log'], $t['bookings'], $t['customers'], $t['leads'], $start, $end, $t['bookings'], $t['leads'] ),
			array( $kind, $kind ),
			array_fill( 0, 5, $status ),
			array( $q ),
			array_fill( 0, 6, $like )
		);
		$total = (int) $wpdb->get_var(
			// phpcs:ignore WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber -- the values are unpacked from a list, one per placeholder.
			$wpdb->prepare(
				"SELECT COUNT(*) FROM %i l LEFT JOIN %i b ON b.id = l.booking_id LEFT JOIN %i c ON c.id = b.customer_id LEFT JOIN %i ld ON ld.id = l.lead_id
				WHERE l.sent_at BETWEEN %s AND %s
				AND NOT EXISTS (SELECT 1 FROM %i tdb WHERE tdb.test_at IS NOT NULL AND tdb.id = l.booking_id)
				AND NOT EXISTS (SELECT 1 FROM %i tdl WHERE tdl.test_at IS NOT NULL AND tdl.id = l.lead_id)
				AND ( %s = '' OR l.kind = %s )
				AND ( %s = ''
					OR ( %s = 'opened' AND l.opened_at IS NOT NULL )
					OR ( %s = 'clicked' AND l.clicked_at IS NOT NULL )
					OR ( %s = 'converted' AND l.converted_at IS NOT NULL )
					OR ( %s = 'failed' AND l.sent = 0 ) )
				AND ( %s = '' OR l.recipient LIKE %s OR l.subject LIKE %s OR c.first_name LIKE %s OR c.last_name LIKE %s OR ld.first_name LIKE %s OR ld.last_name LIKE %s )",
				...$args
			)
		);
		$rows = (array) $wpdb->get_results(
			// phpcs:ignore WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber -- the values are unpacked from a list, one per placeholder.
			$wpdb->prepare(
				"SELECT l.id, l.kind, l.booking_id, l.lead_id, l.sent, l.sent_at, l.opened_at, l.clicked_at, l.clicks, l.links, l.converted_at, l.recipient, l.subject, l.resent_from,
					b.ref, COALESCE(c.id, ld.customer_id) customer_id, COALESCE(c.first_name, ld.first_name) first_name, COALESCE(c.last_name, ld.last_name) last_name, COALESCE(NULLIF(l.recipient, ''), c.email, ld.email) email
				FROM %i l LEFT JOIN %i b ON b.id = l.booking_id LEFT JOIN %i c ON c.id = b.customer_id LEFT JOIN %i ld ON ld.id = l.lead_id
				WHERE l.sent_at BETWEEN %s AND %s
				AND NOT EXISTS (SELECT 1 FROM %i tdb WHERE tdb.test_at IS NOT NULL AND tdb.id = l.booking_id)
				AND NOT EXISTS (SELECT 1 FROM %i tdl WHERE tdl.test_at IS NOT NULL AND tdl.id = l.lead_id)
				AND ( %s = '' OR l.kind = %s )
				AND ( %s = ''
					OR ( %s = 'opened' AND l.opened_at IS NOT NULL )
					OR ( %s = 'clicked' AND l.clicked_at IS NOT NULL )
					OR ( %s = 'converted' AND l.converted_at IS NOT NULL )
					OR ( %s = 'failed' AND l.sent = 0 ) )
				AND ( %s = '' OR l.recipient LIKE %s OR l.subject LIKE %s OR c.first_name LIKE %s OR c.last_name LIKE %s OR ld.first_name LIKE %s OR ld.last_name LIKE %s )
				ORDER BY l.sent_at DESC, l.id DESC LIMIT %d OFFSET %d",
				...array_merge( $args, array( self::PER_PAGE, ( $page - 1 ) * self::PER_PAGE ) )
			),
			ARRAY_A
		);
		$sum = array( 'sent' => 0, 'opened' => 0, 'clicked' => 0, 'converted' => 0 );
		foreach ( self::stats( $f ) as $st ) {
			foreach ( $sum as $k => $v ) {
				$sum[ $k ] = $v + (int) $st[ $k ];
			}
		}
		return array(
			'summary' => $sum + array(
				'open_tracking' => (bool) Settings::get( 'emails.open_tracking', false ),
			),
			'rows'  => array_map( array( self::class, 'shape' ), $rows ),
			'total' => $total,
			'page'  => $page,
			'pages' => max( 1, (int) ceil( $total / self::PER_PAGE ) ),
		);
	}

	/**
	 * @param array<string,mixed> $r
	 * @return array<string,mixed>
	 */
	private static function shape( array $r ): array {
		$labels = Templates::defaults();
		$iso    = static fn( $v ) => $v ? gmdate( 'c', strtotime( $v . ' UTC' ) ) : null;
		return array(
			'id'          => (int) $r['id'],
			'kind'        => (string) $r['kind'],
			'template'    => (string) ( $labels[ $r['kind'] ]['label'] ?? $r['kind'] ),
			'name'        => trim( (string) $r['first_name'] . ' ' . (string) $r['last_name'] ),
			'email'       => (string) $r['email'],
			'subject'     => (string) $r['subject'],
			'customer_id' => $r['customer_id'] ? (int) $r['customer_id'] : null,
			'booking_id'  => $r['booking_id'] ? (int) $r['booking_id'] : null,
			'ref'         => (string) ( $r['ref'] ?? '' ),
			'sent_at'     => $iso( $r['sent_at'] ),
			'opened_at'   => $iso( $r['opened_at'] ),
			'clicked_at'  => $iso( $r['clicked_at'] ),
			'converted_at' => $iso( $r['converted_at'] ),
			'clicks'      => (int) $r['clicks'],
			'links'       => array_values( array_filter( explode( ',', (string) $r['links'] ) ) ),
			'status'      => EmailLogRules::status( $r ),
			'converted_as' => EmailLogRules::conversionLabel( (string) $r['kind'] ),
			'resent'      => ! empty( $r['resent_from'] ),
		);
	}

	/**
	 * One email with its body, made safe to look at (no pixel, links switched off).
	 *
	 * @return array<string,mixed>|null
	 */
	public static function one( int $id ): ?array {
		global $wpdb;
		$t = Installer::tables();
		$row = $wpdb->get_row( $wpdb->prepare( "SELECT l.*, b.ref, COALESCE(c.id, ld.customer_id) customer_id, COALESCE(c.first_name, ld.first_name) first_name, COALESCE(c.last_name, ld.last_name) last_name, COALESCE(NULLIF(l.recipient, ''), c.email, ld.email) email FROM %i l LEFT JOIN %i b ON b.id = l.booking_id LEFT JOIN %i c ON c.id = b.customer_id LEFT JOIN %i ld ON ld.id = l.lead_id WHERE l.id = %d", $t['email_log'], $t['bookings'], $t['customers'], $t['leads'], $id ), ARRAY_A );
		if ( ! $row ) {
			return null;
		}
		$body    = (string) ( $row['body'] ?? '' );
		$blocked = '' === $body ? __( 'This email was sent before Slotly kept a copy, so it cannot be shown or resent.', 'slotly-booking' ) : self::resendBlock( $row );
		return self::shape( $row ) + array(
			'html'       => '' !== $body ? EmailLogRules::forView( $body ) : '',
			'can_resend' => '' === $blocked,
			'blocked'    => $blocked,
		);
	}

	/**
	 * Why an email cannot be resent, or '' when it can.
	 *
	 * @param array<string,mixed> $row
	 */
	private static function resendBlock( array $row ): string {
		global $wpdb;
		$t = Installer::tables();
		if ( ! is_email( (string) ( $row['email'] ?? '' ) ) ) {
			return __( 'There is no valid email address to send to.', 'slotly-booking' );
		}
		if ( str_starts_with( (string) $row['kind'], 'recovery_' ) && ! empty( $row['lead_id'] ) ) {
			$lead = $wpdb->get_row( $wpdb->prepare( 'SELECT status, unsubscribed_at FROM %i WHERE id = %d', $t['leads'], (int) $row['lead_id'] ) );
			if ( $lead && $lead->unsubscribed_at ) {
				return __( 'This person asked for no more reminders, so it cannot be resent.', 'slotly-booking' );
			}
			if ( $lead && 'recovered' === $lead->status ) {
				return __( 'This person has already booked, so the reminder is no longer needed.', 'slotly-booking' );
			}
		}
		return '';
	}

	/**
	 * Sends a stored email again to the same person. It gets its own row and
	 * tracking token, so its opens, clicks and bookings are counted on their own.
	 *
	 * @return array{ok:bool,id?:int,error?:string}
	 */
	public static function resend( int $id ): array {
		global $wpdb;
		$t = Installer::tables();
		$row = $wpdb->get_row( $wpdb->prepare( "SELECT l.*, COALESCE(NULLIF(l.recipient, ''), c.email, ld.email) email FROM %i l LEFT JOIN %i b ON b.id = l.booking_id LEFT JOIN %i c ON c.id = b.customer_id LEFT JOIN %i ld ON ld.id = l.lead_id WHERE l.id = %d", $t['email_log'], $t['bookings'], $t['customers'], $t['leads'], $id ), ARRAY_A );
		if ( ! $row || '' === (string) $row['body'] ) {
			return array( 'ok' => false, 'error' => __( 'There is no saved copy of this email to resend.', 'slotly-booking' ) );
		}
		$block = self::resendBlock( $row );
		if ( '' !== $block ) {
			return array( 'ok' => false, 'error' => $block );
		}
		$token = self::start( (string) $row['kind'], $row['booking_id'] ? (int) $row['booking_id'] : null, $row['lead_id'] ? (int) $row['lead_id'] : null );
		$html  = EmailLogRules::swapToken( (string) $row['body'], (string) $row['token'], $token );
		$heads = json_decode( (string) $row['headers'], true );
		$heads = is_array( $heads ) ? array_values( array_filter( $heads, 'is_string' ) ) : array( 'Content-Type: text/html; charset=UTF-8' );
		$to    = (string) $row['email'];
		self::record( $token, $to, (string) $row['subject'], $html, $heads );
		$wpdb->update( $t['email_log'], array( 'resent_from' => (int) $row['id'], 'resent_by' => get_current_user_id() ), array( 'token' => $token ) );
		$ok = (bool) wp_mail( $to, (string) $row['subject'], $html, $heads );
		self::sent( $token, $ok );
		$newId = (int) $wpdb->get_var( $wpdb->prepare( 'SELECT id FROM %i WHERE token = %s', $t['email_log'], $token ) );
		return $ok ? array( 'ok' => true, 'id' => $newId ) : array( 'ok' => false, 'error' => __( 'The email could not be sent. Check Emails › Sending.', 'slotly-booking' ) );
	}

	public static function link(string $token, string $target): string
    {
        // The free edition counts no clicks: links go straight where they lead.
        global $wpdb;
        $t   = Installer::tables();
        $row = $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM %i WHERE token = %s', $t['email_log'], $token ) );
        $to  = $row ? self::resolve( $row, $target ) : '';
        return '' !== $to ? $to : \Brandiv\Booking\Frontend\BookingPage::url();
    }

	public static function pixel(string $token): string
    {
        return '';
    }

	private static function resolve( object $row, string $goal ): string {
		if ( ! in_array( $goal, self::TARGETS, true ) ) {
			return '';
		}
		global $wpdb;
		$t = Installer::tables();
		if ( 'book' === $goal ) {
			return \Brandiv\Booking\Frontend\BookingPage::url();
		}
		$b = $row->booking_id ? BookingRepository::byId( (int) $row->booking_id ) : null;
		if ( ! $b ) {
			return '';
		}
		return match ( $goal ) {
			'manage' => Manage::url( Manage::token( (int) $b->id ) ),
			'pay'    => Manage::url( Manage::token( (int) $b->id ) ),
			'map'    => self::mapUrl( BookingRepository::summary( $b ) ),
			default  => '',
		};
	}

	/**
	 * @param array<string,mixed> $s
	 */
	public static function mapUrl( array $s ): string {
		$c = (array) ( $s['clinic'] ?? array() );
		return (string) ( $c['directions'] ?? \Brandiv\Booking\Domain\Directions::url( '', (string) ( $c['address'] ?? '' ), (string) ( $c['postcode'] ?? '' ), (string) ( $c['name'] ?? '' ) ) );
	}

	/**
	 * Marks emails as converted: payment links when paid, reminders when attended,
	 * recovery emails when the lead books.
	 *
	 * @param string[] $kinds
	 */
	public static function convert( array $kinds, ?int $bookingId = null, ?int $leadId = null ): void {
		global $wpdb;
		$t = Installer::tables();
		if ( ! $kinds || ( ! $bookingId && ! $leadId ) ) {
			return;
		}
		$now = gmdate( 'Y-m-d H:i:s' );
		if ( $bookingId ) {
			$wpdb->query( $wpdb->prepare( 'UPDATE %i SET converted_at = %s WHERE FIND_IN_SET( kind, %s ) AND booking_id = %d AND converted_at IS NULL', $t['email_log'], $now, implode( ',', $kinds ), $bookingId ) );
		} else {
			$wpdb->query( $wpdb->prepare( 'UPDATE %i SET converted_at = %s WHERE FIND_IN_SET( kind, %s ) AND lead_id = %d AND converted_at IS NULL', $t['email_log'], $now, implode( ',', $kinds ), $leadId ) );
		}
	}

	/**
	 * Per template: sent, opened, clicked, converted and rates for a period
	 * (a number of days, or from/to dates).
	 *
	 * @return array<string,array<string,int|float>>
	 */
	public static function stats( int|array $period = 30 ): array {
		global $wpdb;
		$t               = Installer::tables();
		[ $from, $until ] = self::range( is_array( $period ) ? $period : array( 'days' => $period ) );
		$rows = $wpdb->get_results(
			$wpdb->prepare(
				'SELECT l.kind, SUM(l.sent) sent, SUM(l.opened_at IS NOT NULL) opened, SUM(l.clicked_at IS NOT NULL) clicked, SUM(l.converted_at IS NOT NULL) converted
				FROM %i l
				WHERE l.sent_at BETWEEN %s AND %s
				AND NOT EXISTS (SELECT 1 FROM %i tdb WHERE tdb.test_at IS NOT NULL AND tdb.id = l.booking_id)
				AND NOT EXISTS (SELECT 1 FROM %i tdl WHERE tdl.test_at IS NOT NULL AND tdl.id = l.lead_id)
				GROUP BY l.kind',
				$t['email_log'],
				$from,
				$until,
				$t['bookings'],
				$t['leads']
			),
			ARRAY_A
		);
		$out  = array();
		foreach ( (array) $rows as $r ) {
			$sent              = (int) $r['sent'];
			$out[ $r['kind'] ] = array(
				'sent'           => $sent,
				'opened'         => (int) $r['opened'],
				'clicked'        => (int) $r['clicked'],
				'converted'      => (int) $r['converted'],
				'open_rate'      => $sent ? round( 100 * (int) $r['opened'] / $sent, 1 ) : 0,
				'click_rate'     => $sent ? round( 100 * (int) $r['clicked'] / $sent, 1 ) : 0,
				'conversion'     => $sent ? round( 100 * (int) $r['converted'] / $sent, 1 ) : 0,
			);
		}
		return $out;
	}
}
