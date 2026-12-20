<?php

declare(strict_types=1);

namespace Brandiv\Booking\Admin;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Frontend\Assets;
use Brandiv\Booking\Installer;
use Brandiv\Booking\Mail\MailGuard;
use Brandiv\Booking\Plugin;
use Brandiv\Booking\Settings\Settings;

/**
 * Temporary step 1 screen: system status only. The full admin app (Phase 2)
 * replaces this page under the same menu item.
 */
final class StatusPage {
	public const SLUG = 'bdvb-status';

	public static function register( string $parent ): void {
		$hook = add_submenu_page( $parent, __( 'System status', 'slotly-booking' ), __( 'Status', 'slotly-booking' ), 'bdvb_manage_settings', self::SLUG, array( self::class, 'render' ) );
		AdminAssets::forPage( (string) $hook );
	}

	public static function render(): void {
		if ( ! current_user_can( 'bdvb_manage_settings' ) ) {
			wp_die( esc_html__( "You don't have access to this. Ask your clinic owner.", 'slotly-booking' ) );
		}
		global $wpdb;
		$counts = array();
		foreach ( array( 'services', 'clinics', 'clinicians', 'sessions', 'bookings' ) as $table ) {
			$name             = Installer::tables()[ $table ];
			$counts[ $table ] = (int) $wpdb->get_var( $wpdb->prepare( 'SELECT COUNT(*) FROM %i', $name ) );
		}
		$env  = Plugin::environment();
		$rows = array(
			__( 'Environment', 'slotly-booking' )   => $env->type(),
			__( 'Business', 'slotly-booking' )      => (string) Settings::get( 'business.name' ) ?: __( 'Not set', 'slotly-booking' ),
			__( 'Timezone', 'slotly-booking' )      => Settings::timezone(),
			__( 'Email on this site', 'slotly-booking' ) => ! class_exists( MailGuard::class ) ? __( 'Sent through WordPress (wp_mail)', 'slotly-booking' ) : ( MailGuard::isActive()
				? ( 'mailpit' === MailGuard::sink() ? __( 'Caught by Mailpit (nothing reaches real inboxes)', 'slotly-booking' ) : __( 'Not sent, written to the mail log', 'slotly-booking' ) )
				: __( 'Sent normally (production)', 'slotly-booking' ) ),
			__( 'Widget build', 'slotly-booking' )  => Assets::built() ? __( 'Built', 'slotly-booking' ) : __( 'Missing: run npm run build', 'slotly-booking' ),
			__( 'Database', 'slotly-booking' )      => sprintf( 'v%s', (string) get_option( Installer::OPTION ) ),
			__( 'Terms and privacy links', 'slotly-booking' ) => ( '' !== (string) Settings::get( 'links.terms_url', '' ) && '' !== (string) Settings::get( 'links.privacy_url', '' ) )
				? __( 'Set', 'slotly-booking' )
				: __( 'Missing: add them in Settings, Links. The booking form shows the words without links until then.', 'slotly-booking' ),
			__( 'Visitor IP for limits', 'slotly-booking' ) => \Brandiv\Booking\Security\ClientIp::proxyIgnored( $_SERVER, \Brandiv\Booking\Security\RateLimit::trustedHeader() ) // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
				? __( 'Warning: this site is behind a proxy, so every visitor looks the same and could be blocked together. Add define( \'BDVB_TRUSTED_PROXY_HEADER\', \'HTTP_X_FORWARDED_FOR\' ); to wp-config.php (ask your host which header).', 'slotly-booking' )
				: __( 'OK', 'slotly-booking' ),
		);
        $rows[ __( 'Payments', 'slotly-booking' ) ] = __( 'Paid at the clinic', 'slotly-booking' );
		?>
		<div class="wrap bdvb-admin">
			<h1 class="bdvb-page-title"><?php esc_html_e( 'Bookings: system status', 'slotly-booking' ); ?></h1>
			<p class="bdvb-hint"><?php esc_html_e( 'Environment, email handling, payments and data counts for this site.', 'slotly-booking' ); ?></p>
			<div class="bdvb-grid">
				<div class="bdvb-card">
					<h2><?php esc_html_e( 'Setup', 'slotly-booking' ); ?></h2>
					<dl class="bdvb-dl">
						<?php foreach ( $rows as $label => $value ) : ?>
							<dt><?php echo esc_html( $label ); ?></dt><dd><?php echo esc_html( $value ); ?></dd>
						<?php endforeach; ?>
					</dl>
				</div>
				<div class="bdvb-card">
					<h2><?php esc_html_e( 'Data', 'slotly-booking' ); ?></h2>
					<dl class="bdvb-dl">
						<?php foreach ( $counts as $label => $value ) : ?>
							<dt><?php echo esc_html( ucfirst( $label ) ); ?></dt><dd class="bdvb-num"><?php echo esc_html( number_format_i18n( $value ) ); ?></dd>
						<?php endforeach; ?>
					</dl>
					<?php if ( 0 === $counts['services'] ) : ?>
						<p class="bdvb-hint"><?php esc_html_e( 'No data yet. Add services under Booking > Services. Starter lists for your type of business are there too.', 'slotly-booking' ); ?></p>
					<?php endif; ?>
				</div>
			</div>
		</div>
		<?php
	}
}
