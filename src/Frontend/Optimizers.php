<?php

declare(strict_types=1);

namespace Brandiv\Booking\Frontend;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use WP_HTTP_Response;
use WP_REST_Request;

/**
 * Keeps the booking form working on sites that run caching and speed plugins
 * (WP Rocket, Perfmatters, LiteSpeed Cache, Autoptimize). Nothing here runs
 * unless the matching plugin calls the filter, so it costs nothing elsewhere.
 *
 * - Delay JavaScript: the form's script and its inline settings must run on
 *   load, or visitors see an empty skeleton until they touch the page.
 * - Remove unused CSS: every form class is added by JavaScript, so a scan of
 *   the HTML would strip almost all of the form's styles.
 * - Minify and combine: the form's own files are already minified; leaving
 *   them out keeps the lazy bundles and their order intact.
 * - Page cache: the form's catalogue (services, prices, clinics, wording,
 *   brand colours) is printed into the page, so a saved change clears the
 *   cache once, at the end of that request.
 *
 * Filter names checked against each plugin's own source and docs (Dec 2026).
 */
final class Optimizers {
	/** Admin routes whose changes show in the public page's settings. */
	private const PUBLIC_ROUTES = '#^/bdvb/v1/admin/(services|categories|addons|options|clinics|clinicians|people|settings|branding|wording|plans|vouchers|catalogue|setup|data)#';

	private static bool $purge = false;

	public static function register(): void {
		$js = static fn( $list ): array => array_merge( (array) $list, self::scripts() );

		// WP Rocket.
		add_filter( 'rocket_delay_js_exclusions', $js );
		add_filter( 'rocket_exclude_defer_js', $js );
		add_filter( 'rocket_exclude_js', static fn( $list ): array => array_merge( (array) $list, array( self::dist() . '(.*)' ) ) );
		add_filter( 'rocket_excluded_inline_js_content', static fn( $list ): array => array_merge( (array) $list, array( 'window.BDVB', 'BDVB_LOCATOR', 'bdvb_attr' ) ) );
		add_filter( 'rocket_rucss_external_exclusions', static fn( $list ): array => array_merge( (array) $list, array( self::dist() ) ) );
		add_filter( 'rocket_rucss_safelist', static fn( $list ): array => array_merge( (array) $list, array( '.bdvb-(.*)', '#bdvb-(.*)' ) ) );

		// Perfmatters.
		add_filter( 'perfmatters_delay_js_exclusions', $js );
		add_filter( 'perfmatters_rucss_excluded_stylesheets', static fn( $list ): array => array_merge( (array) $list, array( self::dist() ) ) );
		add_filter( 'perfmatters_rucss_excluded_selectors', static fn( $list ): array => array_merge( (array) $list, array( '.bdvb-' ) ) );

		// LiteSpeed Cache.
		add_filter( 'litespeed_optm_js_defer_exc', $js );
		add_filter( 'litespeed_optimize_js_excludes', $js );
		add_filter( 'litespeed_ucss_whitelist', static fn( $list ): array => array_merge( (array) $list, array( '.bdvb-' ) ) );

		// Autoptimize (comma separated strings).
		add_filter( 'autoptimize_filter_js_exclude', static fn( $s ): string => trim( (string) $s . ', ' . self::dist() . ', window.BDVB', ', ' ) );
		add_filter( 'autoptimize_filter_css_exclude', static fn( $s ): string => trim( (string) $s . ', ' . self::dist(), ', ' ) );

		// Clear page caches after a change the public form shows.
		add_action( 'update_option_bdvb_settings', array( self::class, 'queuePurge' ) );
		add_action( 'bdvb_public_config_changed', array( self::class, 'queuePurge' ) );
		add_filter( 'rest_post_dispatch', array( self::class, 'afterRest' ), 10, 3 );
		add_action( 'shutdown', array( self::class, 'purge' ) );
	}

	/** URL path of the built assets, e.g. /wp-content/plugins/slotly/assets/dist/ (works for either edition's folder). */
	public static function dist(): string {
		return (string) wp_parse_url( plugins_url( 'assets/dist/', BDVB_FILE ), PHP_URL_PATH );
	}

	/** @return list<string> */
	private static function scripts(): array {
		return array( self::dist(), 'bdvb-widget-js', 'bdvb-locator-js', 'window.BDVB', 'BDVB_LOCATOR', 'bdvb-source-js', 'bdvb_attr' );
	}

	/**
	 * @param mixed           $response
	 * @param mixed           $server
	 * @param WP_REST_Request $request
	 * @return mixed
	 */
	public static function afterRest( $response, $server, $request ) {
		if ( $request instanceof WP_REST_Request && 'GET' !== $request->get_method() && preg_match( self::PUBLIC_ROUTES, $request->get_route() )
			&& $response instanceof WP_HTTP_Response && $response->get_status() < 300 ) {
			self::queuePurge();
		}
		return $response;
	}

	public static function queuePurge(): void {
		self::$purge = true;
	}

	/** Once per request, after everything was saved. */
	public static function purge(): void {
		if ( ! self::$purge ) {
			return;
		}
		self::$purge = false;
		if ( function_exists( 'rocket_clean_domain' ) ) {
			rocket_clean_domain();
		}
		do_action( 'litespeed_purge_all' ); // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound -- LiteSpeed Cache's own purge hook.
		if ( function_exists( 'wp_cache_clear_cache' ) ) {
			wp_cache_clear_cache(); // WP Super Cache
		}
		if ( function_exists( 'w3tc_flush_all' ) ) {
			w3tc_flush_all();
		}
	}
}
