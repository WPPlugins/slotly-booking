<?php

declare(strict_types=1);

/**
 * Marks the browsers of the business's own team, so their visits to the
 * booking form are not counted in Overview, Reports or the funnel.
 *
 * A plain cookie (no personal data, value "1") that the form reads in the
 * browser, so it works on fully cached pages too. Set whenever a team member
 * is signed in; it stays after they sign out, so checking the site on the
 * same phone later is still left out.
 *
 * @package Brandiv\Booking
 */

namespace Brandiv\Booking\Support;

defined( 'ABSPATH' ) || exit;

final class TeamCookie {
	public const NAME = 'bdvb_team';
	private const CAPS = array( 'manage_options', 'bdvb_view_today', 'bdvb_manage_bookings', 'bdvb_recovery' );

	public static function register(): void {
		add_action( 'init', array( self::class, 'mark' ) );
	}

	public static function mark(): void {
		if ( ! is_user_logged_in() || isset( $_COOKIE[ self::NAME ] ) || headers_sent() ) {
			return;
		}
		$team = false;
		foreach ( self::CAPS as $cap ) {
			if ( current_user_can( $cap ) ) {
				$team = true;
				break;
			}
		}
		if ( ! $team ) {
			return;
		}
		setcookie(
			self::NAME,
			'1',
			array(
				'expires'  => time() + YEAR_IN_SECONDS,
				'path'     => COOKIEPATH ? COOKIEPATH : '/',
				'domain'   => COOKIE_DOMAIN ? COOKIE_DOMAIN : '',
				'secure'   => is_ssl(),
				'httponly' => false,
				'samesite' => 'Lax',
			)
		);
	}
}
