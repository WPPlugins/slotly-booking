<?php

declare(strict_types=1);

namespace Brandiv\Booking\Booking;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Domain\ReminderPlan;
use Brandiv\Booking\Installer;
use Brandiv\Booking\Mail\EmailLog;
use Brandiv\Booking\Mail\Layout;
use Brandiv\Booking\Mail\StaffNotice;
use Brandiv\Booking\Data\FormRepository;
use Brandiv\Booking\Mail\Templates;
use Brandiv\Booking\Settings\Settings;
use Brandiv\Booking\Support\Money;

/**
 * Patient and staff emails, from the templates in Settings > Emails, in the
 * branded layout. Every patient email is logged (EmailLog) and its links are
 * tracked through the site. On local and staging the MailGuard sends
 * everything to Mailpit or the mail log, never real inboxes.
 */
final class Emails {
	/**
	 * Confirmation once per booking (emails_sent_at guard) plus a staff notice.
	 */
	public static function sendConfirmation( int $bookingId, bool $force = false ): bool {
		global $wpdb;
		$t = Installer::tables();
		if ( ! $force ) {
			$claimed = $wpdb->query( $wpdb->prepare( 'UPDATE %i SET emails_sent_at = %s WHERE id = %d AND emails_sent_at IS NULL', $t['bookings'], gmdate( 'Y-m-d H:i:s' ), $bookingId ) );
			if ( 1 !== $claimed ) {
				return false;
			}
		}
		$ctx = self::context( $bookingId );
		if ( ! $ctx ) {
			return false;
		}
		[ $b, $customer, $s ] = $ctx;
		$bring = (string) ( $s['service']['what_to_bring'] ?? '' );
		$sent  = self::sendBooking( 'confirmation', $b, $customer, $s, array(), '' !== $bring ? array( __( 'What to bring', 'slotly-booking' ), $bring ) : null );
		BookingEvents::add( $bookingId, $force ? 'email_resent' : 'email_confirmation', array( 'sent' => $sent ) );

		if ( ! $force ) {
			self::staff(
				/* translators: 1: reference, 2: service, 3: clinic, 4: date and time */
				sprintf( __( 'New booking %1$s: %2$s, %3$s, %4$s', 'slotly-booking' ), $s['ref'], $s['service']['name'] ?? '', $s['clinic']['name'] ?? '', self::when( $s ) ),
				$customer,
				$s,
				$b
			);
		}
		return $sent;
	}

	/**
	 * Appointment reminders (cron, every 5 minutes): by default 2 days, 1 day and
	 * 2 hours before, then no more (Domain\ReminderPlan, settings
	 * reminders.before_minutes). One email per run per booking, never two at once;
	 * a point that had passed when they booked is skipped. A group gets one
	 * reminder for everyone, to the booking contact.
	 */
	public static function sendReminders(): int {
		global $wpdb;
		$t = Installer::tables();
		if ( ! Templates::get( 'reminder', self::overrides() )['enabled'] ) {
			return 0;
		}
		$points = ReminderPlan::points( (array) Settings::get( 'reminders.before_minutes', ReminderPlan::DEFAULT_MINUTES ) );
		$now    = time();
		$rows = (array) $wpdb->get_results( $wpdb->prepare( "SELECT id, group_id, start_utc, reminders_sent, COALESCE(confirmed_at, created_at) AS booked FROM %i WHERE status = 'confirmed' AND legacy_id IS NULL AND reminders_sent < %d AND start_utc > %s AND start_utc <= %s ORDER BY start_utc LIMIT 200", $t['bookings'], count( $points ), gmdate( 'Y-m-d H:i:s', $now ), gmdate( 'Y-m-d H:i:s', $now + ReminderPlan::horizon( $points ) + 60 ) ) );
		$n    = 0;
		$sent = 0;
		foreach ( $rows as $r ) {
			if ( $sent >= 50 ) {
				break;
			}
			$stage = ReminderPlan::due( (int) strtotime( $r->start_utc . ' UTC' ), (int) strtotime( $r->booked . ' UTC' ), $now, (int) $r->reminders_sent, $points );
			if ( ! $stage ) {
				continue;
			}
			$groupId = (int) $r->group_id;
			if ( 1 !== $wpdb->query( $wpdb->prepare( 'UPDATE %i SET reminders_sent = %d, reminder_sent_at = %s WHERE id = %d AND reminders_sent < %d', $t['bookings'], $stage, gmdate( 'Y-m-d H:i:s', $now ), (int) $r->id, $stage ) ) ) {
				continue;
			}
			++$sent;
			$ctx = self::context( (int) $r->id );
			if ( $ctx ) {
				$ok = self::sendBooking( 'reminder', $ctx[0], $ctx[1], $ctx[2] );
				BookingEvents::add( (int) $r->id, 'email_reminder', array( 'sent' => $ok, 'reminder' => $stage ) );
				$n += $ok ? 1 : 0;
			}
		}
		return $n;
	}

	public static function sendCancellation( int $bookingId, int $refundPence ): void {
		$ctx = self::context( $bookingId );
		if ( ! $ctx ) {
			return;
		}
		[ $b, $customer, $s ] = $ctx;
		$extra = $refundPence > 0
			/* translators: %s: amount */
			? sprintf( __( 'We have refunded %s to the card you paid with. It usually shows within 5 to 10 working days.', 'slotly-booking' ), Money::format( $refundPence, (string) $s['currency'] ) )
			: '';
		$sent = self::sendBooking( 'cancellation', $b, $customer, $s, array(), '' !== $extra ? array( __( 'Refund', 'slotly-booking' ), $extra ) : null, 'book', false );
		BookingEvents::add( $bookingId, 'email_cancellation', array( 'sent' => $sent ) );
	}

	public static function sendReschedule( int $bookingId, string $oldWhen ): void {
		$ctx = self::context( $bookingId );
		if ( ! $ctx ) {
			return;
		}
		[ $b, $customer, $s ] = $ctx;
		$sent = self::sendBooking( 'reschedule', $b, $customer, $s, array( 'old_when' => $oldWhen ) );
		BookingEvents::add( $bookingId, 'email_reschedule', array( 'sent' => $sent ) );
	}

	/**
	 * One booking email from its template. $goal is where the main button goes.
	 *
	 * @param array<string,mixed>           $s
	 * @param array<string,string>          $extra placeholder values
	 * @param array{0:string,1:string}|null $section
	 */
	private static function sendBooking( string $key, object $b, object $customer, array $s, array $extra = array(), ?array $section = null, string $goal = 'manage', bool $money = true ): bool {
		$tpl = Templates::get( $key, self::overrides() );
		if ( ! $tpl['enabled'] ) {
			return false;
		}
		Manage::token( (int) $b->id ); // so the manage link works from this email on
		$vars  = self::vars(
			$extra + array(
				'first_name' => (string) $customer->first_name,
				'service'    => (string) ( $s['service']['name'] ?? '' ),
				'clinic'     => (string) ( $s['clinic']['name'] ?? '' ),
				'when'       => self::when( $s ),
				'date'       => wp_date( 'l j F Y', strtotime( (string) $s['start'] ), Settings::rules()->tz() ),
				'time'       => (string) $s['time'],
				'ref'        => (string) $s['ref'],
				'amount'     => Money::format( (int) $s['total_pence'], (string) $s['currency'] ),
			)
		);
		$token = EmailLog::start( $key, (int) $b->id, null );
		$links = 'cancellation' === $key ? array() : array( array( __( 'Get directions', 'slotly-booking' ), EmailLog::link( $token, 'map' ) ) );
		$html  = self::render( $tpl, $vars, self::rows( $s, $money ), EmailLog::link( $token, $goal ), $links, $section, '', $token );
		$subject = Templates::fill( (string) $tpl['subject'], $vars );
		EmailLog::record( $token, (string) $customer->email, $subject, $html, self::headers() );
		$ok = (bool) wp_mail( (string) $customer->email, $subject, $html, self::headers() );
		EmailLog::sent( $token, $ok );
		return $ok;
	}

	/**
	 * @param array<string,mixed>                       $tpl
	 * @param array<string,string>                      $vars
	 * @param array<string,string>                      $rows
	 * @param array<int,array{0:string,1:string}>       $links
	 * @param array{0:string,1:string}|null             $section
	 */
	public static function render( array $tpl, array $vars, array $rows, string $buttonUrl, array $links = array(), ?array $section = null, string $unsubscribe = '', string $token = '' ): string {
		$phone  = (string) Settings::get( 'business.phone', '' );
		$footer = trim( (string) Settings::get( 'emails.footer', '' ) );
		return Layout::html(
			array(
				'business'          => self::business(),
				'brand'             => self::brand(),
				'logo'              => (string) ( Settings::get( 'emails.logo_url', '' ) ?: Settings::get( 'branding.logo_url', '' ) ),
				'preheader'         => Templates::fill( (string) $tpl['intro'], $vars ),
				'heading'           => Templates::fill( (string) $tpl['heading'], $vars ),
				'intro'             => Templates::fill( (string) $tpl['intro'], $vars ),
				'rows'              => $rows,
				'button'            => '' !== (string) $tpl['button'] ? array( Templates::fill( (string) $tpl['button'], $vars ), $buttonUrl ) : null,
				'links'             => $links,
				'note'              => Templates::fill( (string) $tpl['note'], $vars ),
				'section'           => $section,
				/* translators: %s: phone number */
				'footer'            => trim( ( '' !== $footer ? $footer . "\n" : self::business() . "\n" ) . ( '' !== $phone ? sprintf( __( 'Questions? Call us on %s.', 'slotly-booking' ), $phone ) : '' ) ),
				'unsubscribe'       => $unsubscribe,
				'unsubscribe_label' => __( 'Stop these reminders', 'slotly-booking' ),
				'pixel'             => '' !== $token ? EmailLog::pixel( $token ) : '',
				'shell'             => (string) Settings::get( 'emails.layout_html', '' ),
			)
		);
	}

	/** The site's first service name for previews, so samples look like the business. */
	public static function sampleService(): string {
		global $wpdb;
		$t = \Brandiv\Booking\Installer::tables();
		$name = (string) $wpdb->get_var( $wpdb->prepare( 'SELECT name FROM %i WHERE active = 1 AND show_on_form = 1 ORDER BY sort, id LIMIT 1', $t['services'] ) );
		return '' !== $name ? $name : __( 'Consultation', 'slotly-booking' );
	}

	/**
	 * Sample email for the editor preview (fake details, nothing sent).
	 *
	 * @param array<string,mixed> $tpl
	 */
	public static function preview( string $key, array $tpl ): string {
		$vars = self::vars(
			array(
				'first_name' => 'Alex',
				'service'    => self::sampleService(),
				'clinic'     => __( 'City Centre clinic', 'slotly-booking' ),
				'when'       => wp_date( 'l j F Y', time() + 3 * DAY_IN_SECONDS ) . ', 10:30',
				'date'       => wp_date( 'l j F Y', time() + 3 * DAY_IN_SECONDS ),
				'time'       => '10:30',
				'ref'        => 'BDX7K2QH',
				'amount'     => Money::format( 4500, (string) Settings::get( 'business.currency', 'GBP' ) ),
				'old_when'   => wp_date( 'l j F Y', time() + DAY_IN_SECONDS ) . ', 09:00',
				'expires'    => wp_date( 'l j F, H:i', time() + DAY_IN_SECONDS ),
			)
		);
		$rows = str_starts_with( $key, 'recovery' )
			? array( wp_date( 'l j F', time() + DAY_IN_SECONDS ) => '09:15', wp_date( 'l j F', time() + 2 * DAY_IN_SECONDS ) => '14:30' )
			: array(
				__( 'Reference', 'slotly-booking' ) => $vars['ref'],
				__( 'Service', 'slotly-booking' )   => $vars['service'],
				__( 'When', 'slotly-booking' )      => $vars['when'],
				__( 'Where', 'slotly-booking' )     => $vars['clinic'],
			);
		return self::render( $tpl, $vars, $rows, '#', 'cancellation' === $key ? array() : array( array( __( 'Get directions', 'slotly-booking' ), '#' ) ), null, str_starts_with( $key, 'recovery' ) ? '#' : '' );
	}

	/**
	 * @param array<string,string> $v
	 * @return array<string,string>
	 */
	public static function vars( array $v ): array {
		return $v + array(
			'business' => self::business(),
			'phone'    => (string) Settings::get( 'business.phone', '' ),
			'service'  => '',
			'clinic'   => '',
			'when'     => '',
			'date'     => '',
			'time'     => '',
			'ref'      => '',
			'amount'   => '',
			'old_when' => '',
			'expires'  => '',
		);
	}

	/**
	 * @return array<string,array<string,mixed>>
	 */
	public static function overrides(): array {
		return (array) Settings::get( 'emails.templates', array() );
	}

	/**
	 * @param array<string,mixed> $s summary
	 */
	public static function when( array $s ): string {
		return wp_date( 'l j F Y', strtotime( (string) $s['start'] ), Settings::rules()->tz() ) . ', ' . $s['time'];
	}

	/**
	 * @return array{0:object,1:object,2:array<string,mixed>}|null
	 */
	private static function context( int $bookingId ): ?array {
		$b        = BookingRepository::byId( $bookingId );
		$customer = $b && $b->customer_id ? BookingRepository::customer( (int) $b->customer_id ) : null;
		if ( ! $b || ! $customer || ! is_email( $customer->email ) ) {
			return null;
		}
		return array( $b, $customer, BookingRepository::summary( $b ) );
	}

	/**
	 * @param array<string,mixed> $s
	 * @return array<string,string>
	 */
	private static function rows( array $s, bool $money = true ): array {
		$cur  = (string) $s['currency'];
		$rows = array(
			__( 'Reference', 'slotly-booking' ) => (string) $s['ref'],
			__( 'Service', 'slotly-booking' )   => (string) ( $s['service']['name'] ?? '' ),
			__( 'When', 'slotly-booking' )      => self::when( $s ),
			__( 'Where', 'slotly-booking' )     => trim( ( $s['clinic']['name'] ?? '' ) . ', ' . ( $s['clinic']['address'] ?? '' ) . ', ' . ( $s['clinic']['postcode'] ?? '' ), ', ' ),
		);
		// Only when the patient chose who they see ("Any available" bookings stay as before).
		if ( ! empty( $s['person']['name'] ) ) {
			$rows[ __( 'With', 'slotly-booking' ) ] = (string) $s['person']['name'];
		}
		if ( $money ) {
			foreach ( $s['addons'] as $a ) {
				$rows[ __( 'Add-on', 'slotly-booking' ) . ' ' . $a['name'] ] = Money::format( (int) $a['price_pence'], $cur );
			}
			$rows[ __( 'Total', 'slotly-booking' ) ] = Money::format( (int) $s['total_pence'], $cur );
			$rows[ __( 'Paid by card', 'slotly-booking' ) ] = Money::format( (int) $s['paid_pence'], $cur );
			if ( $s['clinic_pence'] > 0 ) {
				$rows[ __( 'To pay at the clinic', 'slotly-booking' ) ] = Money::format( (int) $s['clinic_pence'], $cur );
			}
		}
		return $rows;
	}

	/**
	 * @param array<string,mixed> $s
	 */
	/**
	 * Who is coming, for the team's full new booking email: name, date of birth,
	 * contact, where the booking came from, every form answer and internal notes.
	 *
	 * @return array<string,string>
	 */
	public static function patientRows( object $b, object $customer ): array {
		$rows = array( __( 'Patient', 'slotly-booking' ) => trim( $customer->first_name . ' ' . $customer->last_name ) );
		$dob  = (string) ( $customer->dob ?? '' );
		if ( '' !== $dob && '0000-00-00' !== $dob ) {
			$rows[ __( 'Date of birth', 'slotly-booking' ) ] = gmdate( 'd/m/Y', (int) strtotime( $dob ) );
		}
		$rows[ __( 'Email', 'slotly-booking' ) ]  = (string) $customer->email;
		$rows[ __( 'Mobile', 'slotly-booking' ) ] = (string) $customer->phone;
		$source = StaffNotice::source( (string) ( $b->channel ?? '' ), (array) ( json_decode( (string) ( $b->attribution ?? '' ), true ) ?: array() ) );
		if ( '' !== $source ) {
			$rows[ __( 'Booked from', 'slotly-booking' ) ] = $source;
		}
		$fields = array();
		foreach ( FormRepository::fieldsFor( (int) $b->service_id ) as $f ) {
			$fields[ $f->slug ] = $f;
		}
		foreach ( (array) ( json_decode( (string) $b->answers, true ) ?: array() ) as $slug => $value ) {
			$f = $fields[ $slug ] ?? null;
			if ( $f && 'date_of_birth' === $f->type && isset( $rows[ __( 'Date of birth', 'slotly-booking' ) ] ) ) {
				continue; // already shown above
			}
			$text = StaffNotice::answer( $value );
			if ( '' !== $text ) {
				$rows[ $f ? $f->label : ucfirst( str_replace( '-', ' ', (string) $slug ) ) ] = $text;
			}
		}
		$notes = trim( (string) ( $b->notes ?? '' ) );
		if ( '' !== $notes ) {
			$rows[ __( 'Internal notes', 'slotly-booking' ) ] = $notes;
		}
		return $rows;
	}

	private static function staff( string $subject, object $customer, array $s, ?object $b = null ): void {
		$to = (string) Settings::get( 'business.email', '' );
		if ( ! is_email( $to ) ) {
			return;
		}
		// Staff notice: first name and initial for the day sheet, unless the business
		// switched on full patient details (Emails, Design: emails.staff_details).
		$full = (bool) Settings::get( 'emails.staff_details', false );
		$html = Layout::html(
			array(
				'business' => self::business(),
				'brand'    => self::brand(),
				'heading'  => $subject,
				'intro'    => $full ? trim( $customer->first_name . ' ' . $customer->last_name ) : sprintf( '%s %s', $customer->first_name, mb_substr( (string) $customer->last_name, 0, 1 ) . '.' ),
				'rows'     => $full && $b ? self::patientRows( $b, $customer ) + self::rows( $s ) : self::rows( $s ),
			)
		);
		wp_mail( $to, $subject, $html, array( 'Content-Type: text/html; charset=UTF-8' ) );
	}

	/**
	 * @return string[]
	 */
	public static function headers(): array {
		$headers = array( 'Content-Type: text/html; charset=UTF-8' );
		$from    = (string) Settings::get( 'business.email', '' );
		if ( is_email( $from ) ) {
			$headers[] = 'From: ' . self::business() . ' <' . $from . '>';
			$headers[] = 'Reply-To: ' . $from;
		}
		return $headers;
	}

	/**
	 * Button colour: the client's brand, darkened if needed so white text stays readable.
	 */
	public static function brand(): string {
		$hex = (string) Settings::get( 'branding.brand', '#0071E3' );
		return \Brandiv\Booking\Branding\Color::isHex( $hex ) ? \Brandiv\Booking\Branding\Color::accessibleShade( $hex ) : '#0071E3';
	}

	public static function logo(): string {
		return (string) ( Settings::get( 'emails.logo_url', '' ) ?: Settings::get( 'branding.logo_url', '' ) );
	}

	public static function business(): string {
		return (string) Settings::get( 'business.name', get_bloginfo( 'name' ) );
	}
}
