<?php

declare(strict_types=1);

namespace Brandiv\Booking\Rest\Admin;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Brandiv\Booking\Booking\Emails;
use Brandiv\Booking\Mail\EmailLog;
use Brandiv\Booking\Mail\EmailLogRules;
use Brandiv\Booking\Mail\MailGuard;
use Brandiv\Booking\Mail\Templates;
use Brandiv\Booking\Settings\Settings;
use WP_Error;
use WP_REST_Request;
use WP_REST_Response;

/**
 * Settings > Emails: templates, branded preview, sending (WordPress or SMTP),
 * a test send and per-template results.
 */
final class EmailRoutes {
	private const CAP = 'bdvb_manage_settings';

	public static function register(): void {
		AdminRest::route( 'emails', 'GET', array( self::class, 'get' ), self::CAP );
		AdminRest::route( 'emails/templates/(?P<key>[a-z_0-9]+)', 'PUT', array( self::class, 'saveTemplate' ), self::CAP );
		AdminRest::route( 'emails/preview', 'POST', array( self::class, 'preview' ), self::CAP );
		AdminRest::route( 'emails/design', 'PUT', array( self::class, 'saveDesign' ), self::CAP );
		AdminRest::route( 'emails/test', 'POST', array( self::class, 'test' ), self::CAP );
		// The sent-email log. Searching is a POST so names and addresses never sit in a URL or server log.
		AdminRest::route( 'emails/log', 'POST', array( self::class, 'log' ), self::CAP );
		AdminRest::route( 'emails/log/(?P<id>\\d+)', 'GET', array( self::class, 'logOne' ), self::CAP );
		AdminRest::route( 'emails/log/(?P<id>\\d+)/resend', 'POST', array( self::class, 'resend' ), self::CAP );
	}

	public static function get( WP_REST_Request $request ): WP_REST_Response {
		$days      = max( 1, min( 366, (int) ( $request->get_param( 'days' ) ?: 30 ) ) );
		$templates = array();
		foreach ( Templates::keys() as $key ) {
			$templates[ $key ] = Templates::get( $key, Emails::overrides() ) + array( 'defaults' => Templates::defaults()[ $key ] );
		}
		return AdminRest::ok(
			array(
				'templates'    => $templates,
				'placeholders' => Templates::PLACEHOLDERS,
				'design'       => array(
					'logo_url'      => (string) Settings::get( 'emails.logo_url', '' ),
					'footer'        => (string) Settings::get( 'emails.footer', '' ),
					'open_tracking' => (bool) Settings::get( 'emails.open_tracking', false ),
					'staff_details' => (bool) Settings::get( 'emails.staff_details', false ),
					'layout_html'   => (string) Settings::get( 'emails.layout_html', '' ),
				),
				'layout_tags'  => EmailLogRules::SHELL_TAGS,
				'sending'      => null,
				'guard'        => ( class_exists( MailGuard::class ) && MailGuard::isActive() ) ? MailGuard::sink() : '',
				'stats'        => EmailLog::stats( array( 'days' => $days, 'from' => $request->get_param( 'from' ), 'to' => $request->get_param( 'to' ) ) ),
				'days'         => $days,
				'me'           => (string) wp_get_current_user()->user_email,
			)
		);
	}

	private static function store( array $emails ): void {
		$stored           = get_option( Settings::OPTION, array() );
		$stored           = is_array( $stored ) ? $stored : array();
		$stored['emails'] = array_replace( (array) ( $stored['emails'] ?? array() ), $emails );
		update_option( Settings::OPTION, $stored, false );
		Settings::flush();
	}

	public static function saveTemplate( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$key = (string) $request['key'];
		if ( ! in_array( $key, Templates::keys(), true ) ) {
			return AdminRest::notFound();
		}
		$check = Templates::clean( AdminRest::body( $request ) );
		if ( $check['errors'] ) {
			return AdminRest::invalid( $check['errors'] );
		}
		// Store only what differs from the default, so improved defaults still reach clients.
		$default = Templates::defaults()[ $key ];
		$save    = array( 'enabled' => $check['data']['enabled'] );
		foreach ( Templates::FIELDS as $f ) {
			if ( $check['data'][ $f ] !== $default[ $f ] ) {
				$save[ $f ] = $check['data'][ $f ];
			}
		}
		$all         = Emails::overrides();
		$all[ $key ] = $save;
		self::store( array( 'templates' => $all ) );
		AdminRest::changed( "saved email template {$key}" );
		return AdminRest::ok( array( 'template' => Templates::get( $key, $all ) ) );
	}

	public static function preview( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$in  = AdminRest::body( $request );
		$key = (string) ( $in['key'] ?? '' );
		if ( ! in_array( $key, Templates::keys(), true ) ) {
			return AdminRest::notFound();
		}
		$tpl = Templates::get( $key, array( $key => Templates::clean( (array) ( $in['template'] ?? array() ) )['data'] ) );
		return AdminRest::ok(
			array(
				'subject' => Templates::fill( (string) $tpl['subject'], array( 'business' => (string) Settings::get( 'business.name', '' ), 'service' => Emails::sampleService(), 'ref' => 'BDX7K2QH', 'when' => wp_date( 'l j F Y', time() + 3 * DAY_IN_SECONDS ) . ', 10:30' ) ),
				'html'    => Emails::preview( $key, $tpl ),
			)
		);
	}

	public static function saveDesign( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$in   = AdminRest::body( $request );
		$logo = esc_url_raw( (string) ( $in['logo_url'] ?? '' ) );
		if ( '' !== (string) ( $in['logo_url'] ?? '' ) && ! preg_match( '#^https://#', $logo ) ) {
			return AdminRest::invalid( array( 'logo_url' => __( 'Use an image address starting with https://, from your media library.', 'slotly-booking' ) ) );
		}
		$layout = EmailLogRules::cleanShell( (string) ( $in['layout_html'] ?? '' ) );
		if ( '' !== $layout['error'] ) {
			return AdminRest::invalid( array( 'layout_html' => 'too_long' === $layout['error'] ? __( 'Keep the layout under 60,000 characters.', 'slotly-booking' ) : __( 'Keep {content} in the layout. It is where the message, details and button go.', 'slotly-booking' ) ) );
		}
		self::store(
			array(
				'layout_html'   => $layout['html'],
				'logo_url'      => $logo,
				'footer'        => mb_substr( sanitize_textarea_field( (string) ( $in['footer'] ?? '' ) ), 0, 400 ),
				'open_tracking' => false,
				'staff_details' => ! empty( $in['staff_details'] ),
			)
		);
		AdminRest::changed( 'saved email design' );
		return AdminRest::ok( array( 'ok' => true ) );
	}

	/**
	 * Sends one template, with sample details, to the signed-in admin.
	 */
	public static function test( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$in  = AdminRest::body( $request );
		$key = in_array( $in['key'] ?? '', Templates::keys(), true ) ? (string) $in['key'] : 'confirmation';
		$to  = (string) wp_get_current_user()->user_email;
		if ( ! is_email( $to ) ) {
			return AdminRest::invalid( array( 'to' => __( 'Your WordPress user has no email address.', 'slotly-booking' ) ) );
		}
		$tpl   = Templates::get( $key, Emails::overrides() );
		$error = '';
		$catch = static function ( $e ) use ( &$error ) {
			$error = is_wp_error( $e ) ? $e->get_error_message() : '';
		};
		add_action( 'wp_mail_failed', $catch );
		/* translators: %s: email subject */
		$ok = wp_mail( $to, sprintf( __( 'Test: %s', 'slotly-booking' ), $tpl['subject'] ), Emails::preview( $key, $tpl ), array( 'Content-Type: text/html; charset=UTF-8' ) );
		remove_action( 'wp_mail_failed', $catch );
		AdminRest::changed( "sent test email {$key}" );
		if ( ! $ok ) {
			return new WP_Error( 'bdvb_mail', '' !== $error ? $error : __( 'The email could not be sent. Check the sending settings.', 'slotly-booking' ), array( 'status' => 502 ) );
		}
		return AdminRest::ok(
			array(
				'to'    => $to,
				'guard' => ( class_exists( MailGuard::class ) && MailGuard::isActive() ) ? MailGuard::sink() : '',
			)
		);
	}

	public static function log( WP_REST_Request $request ): WP_REST_Response {
		$in = AdminRest::body( $request );
		return AdminRest::ok( EmailLog::list( is_array( $in ) ? $in : array() ) );
	}

	public static function logOne( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$one = EmailLog::one( (int) $request['id'] );
		return $one ? AdminRest::ok( array( 'email' => $one ) ) : AdminRest::notFound();
	}

	public static function resend( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$r = EmailLog::resend( (int) $request['id'] );
		if ( ! $r['ok'] ) {
			return new WP_Error( 'bdvb_resend', (string) $r['error'], array( 'status' => 422 ) );
		}
		AdminRest::changed( 'resent an email' );
		return AdminRest::ok(
			array(
				'id'    => $r['id'],
				'guard' => ( class_exists( MailGuard::class ) && MailGuard::isActive() ) ? MailGuard::sink() : '',
			)
		);
	}
}
