<?php

declare(strict_types=1);

namespace Brandiv\Booking\Frontend;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Brandiv\Booking\Settings\Settings;

/**
 * Embed the booking form on any website:
 *
 *   <script src="https://clinic.example/?bdvb_embed_js=1" data-service="health-check" async></script>
 *
 * Also data-category, data-clinic, data-layout (card|inline) and the booking
 * style: data-flow (menu|team), data-person (off|chip|required), data-start (service|times),
 * and what is sold: data-plan (a course's slug) and data-gift="1" (the gift voucher step).
 * Booking options: data-services (one|many), data-group (2 to 10 people), data-addons (on|off).
 *
 * The loader adds an iframe of ?bdvb_embed=1 (the real form on a bare page)
 * that grows with its content, and passes the host page's ad click ids and
 * UTM tags through so attribution still works.
 */
final class Embed {
	private const PASS = array( 'gclid', 'gbraid', 'wbraid', 'fbclid', 'msclkid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content' );

	public static function maybeRender(): void {
		// phpcs:disable WordPress.Security.NonceVerification.Recommended -- public, read only.
		if ( isset( $_GET['bdvb_embed_js'] ) ) {
			self::loader();
		}
		if ( ! isset( $_GET['bdvb_embed'] ) ) {
			return;
		}
		$get   = static fn( string $k ) => isset( $_GET[ $k ] ) ? sanitize_title( wp_unslash( (string) $_GET[ $k ] ) ) : '';
		// phpcs:enable
		$mount = WidgetShortcode::mount(
			array(
				'service'  => $get( 'service' ),
				'category' => $get( 'category' ),
				'clinic'   => $get( 'clinic' ),
				'flow'     => $get( 'flow' ),
				'person'   => $get( 'person' ),
				'start'    => $get( 'start' ),
				'plan'     => $get( 'plan' ),
				'gift'     => $get( 'gift' ),
				'services' => $get( 'services' ),
				'group'    => $get( 'group' ),
				'addons'   => $get( 'addons' ),
			)
		);
		header( 'X-Robots-Tag: noindex' );
		Assets::enqueue();
		if ( 'off' !== $mount['person'] ) {
			Assets::enqueuePeople();
		}
		?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title><?php echo esc_html( (string) Settings::get( 'business.name', get_bloginfo( 'name' ) ) ); ?></title>
		<?php wp_print_styles( 'off' !== $mount['person'] ? array( Assets::HANDLE, Assets::PEOPLE ) : array( Assets::HANDLE ) ); ?>
<style>html,body{margin:0;background:transparent}.bdvb-widget:not(#_).bdvb-layout-card{width:auto;margin:0}</style>
</head>
<body>
<div class="bdvb-widget bdvb-layout-<?php echo esc_attr( 'inline' === sanitize_key( wp_unslash( $_GET['layout'] ?? '' ) ) ? 'inline' : 'card' ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- a display choice only ?>" data-bdvb-app="<?php echo esc_attr( (string) wp_json_encode( $mount ) ); ?>"></div>
<script>
(function () {
	var last = 0;
	function send() {
		var h = Math.ceil(document.documentElement.getBoundingClientRect().height);
		if (h !== last && window.parent !== window) { last = h; window.parent.postMessage({ type: 'bdvb-embed-height', h: h }, '*'); }
	}
	new ResizeObserver(send).observe(document.documentElement);
	window.addEventListener('load', send);
})();
</script>
		<?php wp_print_scripts( Assets::HANDLE ); ?>
</body>
</html>
		<?php
		exit;
	}

	private static function loader(): void {
		$base = add_query_arg( 'bdvb_embed', '1', home_url( '/' ) );
		header( 'Content-Type: application/javascript; charset=utf-8' );
		header( 'Cache-Control: public, max-age=3600' );
		header( 'X-Content-Type-Options: nosniff' );
		// The loader lives in assets/embed/loader.js; the site address and passed-on parameters are filled in here.
		$js = (string) file_get_contents( BDVB_DIR . 'assets/embed/loader.js' ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- a file inside this plugin.
		echo str_replace( array( '__BASE__', '__PASS__' ), array( (string) wp_json_encode( $base ), (string) wp_json_encode( self::PASS ) ), $js ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- JavaScript, values JSON encoded.
		exit;
	}
}
