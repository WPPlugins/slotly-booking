<?php

declare(strict_types=1);

namespace Brandiv\Booking;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Brandiv\Booking\Cli\Commands;
use Brandiv\Booking\Data\WpdbSource;
use Brandiv\Booking\Engine\SlotEngine;
use Brandiv\Booking\Engine\SystemClock;
use Brandiv\Booking\Frontend\Assets;
use Brandiv\Booking\Frontend\DebugShortcode;
use Brandiv\Booking\Frontend\WidgetShortcode;
use Brandiv\Booking\Mail\MailGuard;
use Brandiv\Booking\Rest\RestController;
use Brandiv\Booking\Settings\Settings;

final class Plugin {
	private static bool $booted = false;

	public static function boot(): void {
		if ( self::$booted ) {
			return;
		}
		self::$booted = true;

		// Mail guard first, so nothing on a non-production site can mail a real inbox.
		// Not in Slotly Booking: a plugin from WordPress.org leaves the site's mail alone.
		if ( class_exists( MailGuard::class ) ) {
			MailGuard::register( self::environment() );
		}

		// The business's own words (practice, dentist, client...) in the plugin's text.
		\Brandiv\Booking\Settings\Terminology::register();
		\Brandiv\Booking\Branding\WhiteLabel::register();

		// Caching and speed plugins: keep the form's scripts and styles intact.
		\Brandiv\Booking\Frontend\Optimizers::register();
		add_action( 'plugins_loaded', array( Installer::class, 'maybeUpgrade' ) );
		add_action( 'init', array( self::class, 'init' ) );

		// Both editions: the booking form, Manage my booking, the admin app.
		add_action( 'rest_api_init', array( RestController::class, 'register' ) );
		add_action( 'rest_api_init', array( \Brandiv\Booking\Rest\CheckoutRoutes::class, 'register' ) );
		add_action( 'rest_api_init', array( \Brandiv\Booking\Booking\Manage::class, 'registerRoutes' ) );
		add_action( 'rest_api_init', array( \Brandiv\Booking\Rest\Admin\EmailRoutes::class, 'register' ) );
		add_action( 'rest_api_init', array( \Brandiv\Booking\Rest\Admin\CustomersRoutes::class, 'register' ) );
		add_action( 'rest_api_init', array( \Brandiv\Booking\Rest\Admin\AvailabilityRoutes::class, 'register' ) );
		add_action( 'rest_api_init', array( \Brandiv\Booking\Rest\Admin\CatalogueRoutes::class, 'register' ) );
		add_action( 'rest_api_init', array( \Brandiv\Booking\Rest\Admin\SetupRoutes::class, 'register' ) );
		add_action( 'rest_api_init', array( \Brandiv\Booking\Rest\Admin\RotaRoutes::class, 'register' ) );
		add_action( 'rest_api_init', array( \Brandiv\Booking\Rest\Admin\SettingsRoutes::class, 'register' ) );
		add_action( 'rest_api_init', array( \Brandiv\Booking\Rest\Admin\BookingsRoutes::class, 'register' ) );
		add_action( 'template_redirect', array( \Brandiv\Booking\Frontend\PreviewPage::class, 'maybeRender' ), 1 );
		add_action( 'template_redirect', array( \Brandiv\Booking\Booking\Manage::class, 'maybeRenderPage' ), 1 );
		add_action( 'template_redirect', array( \Brandiv\Booking\Frontend\Embed::class, 'maybeRender' ), 1 );

		// Release slots held by unpaid bookings every 5 minutes (also done lazily at checkout), and send reminders.
		add_filter(
			'cron_schedules',
			static function ( array $s ): array {
				$s['bdvb_5min'] = array(
					'interval' => 300,
					'display'  => __( 'Every 5 minutes (Slotly)', 'slotly-booking' ),
				);
				return $s;
			}
		);
		add_action( 'bdvb_expire_pending', array( \Brandiv\Booking\Booking\BookingConfirmer::class, 'expirePending' ) );
		add_action( 'bdvb_expire_pending', array( \Brandiv\Booking\Booking\Emails::class, 'sendReminders' ) );
		add_action(
			'init',
			static function (): void {
				if ( ! wp_next_scheduled( 'bdvb_expire_pending' ) ) {
					wp_schedule_event( time() + 300, 'bdvb_5min', 'bdvb_expire_pending' );
				}
			}
		);
		\Brandiv\Booking\Support\TeamCookie::register();
		add_action( 'admin_menu', array( \Brandiv\Booking\Admin\AdminApp::class, 'register' ) );
		\Brandiv\Booking\Builders\Builders::register();

		if ( defined( 'WP_CLI' ) && WP_CLI && class_exists( Commands::class ) ) {
			\WP_CLI::add_command( 'bdvb', Commands::class );
		}
	}

	public static function init(): void {
		Assets::register();
		WidgetShortcode::register();
		if ( class_exists( DebugShortcode::class ) ) {
			DebugShortcode::register();
		}
	}

	public static function environment(): Environment {
		return Environment::fromWordPress();
	}

	public static function engine(): SlotEngine {
		static $engine = null;
		return $engine ??= new SlotEngine( new WpdbSource( Settings::rules() ), new SystemClock() );
	}

	/**
	 * Fresh engine (no per-request memo), for CLI commands that write then read.
	 */
	public static function freshEngine( ?Engine\Clock $clock = null ): SlotEngine {
		return new SlotEngine( new WpdbSource( Settings::rules() ), $clock ?? new SystemClock() );
	}
}
