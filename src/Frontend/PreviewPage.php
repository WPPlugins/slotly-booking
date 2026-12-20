<?php

declare(strict_types=1);

namespace Brandiv\Booking\Frontend;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Brandiv\Booking\Settings\Settings;

/**
 * ?bdvb_preview=1 : the real booking form on a bare page, for the live
 * preview in Settings > Branding. Staff only (bdvb_manage_settings), never
 * cached or indexed. The admin sends unsaved colours by postMessage; only
 * the same origin is listened to.
 */
final class PreviewPage {
	public static function maybeRender(): void {
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended -- read only, capability checked.
		if ( ! isset( $_GET['bdvb_preview'] ) ) {
			return;
		}
		if ( ! current_user_can( 'bdvb_manage_settings' ) ) {
			wp_die( esc_html__( 'Sign in as an administrator to see the preview.', 'slotly-booking' ), '', array( 'response' => 403 ) );
		}
		nocache_headers();
		if ( ! defined( 'DONOTCACHEPAGE' ) ) {
			// phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedConstantFound -- the shared constant page caches read; it cannot carry our prefix.
			define( 'DONOTCACHEPAGE', true ); // page caches: this page is per visitor
		}
		header( 'X-Robots-Tag: noindex, nofollow' );
		Assets::enqueue();
		$business = (string) Settings::get( 'business.name', get_bloginfo( 'name' ) );
		$origin   = wp_json_encode( home_url() );
		?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title><?php echo esc_html( $business ); ?></title>
		<?php wp_print_styles( Assets::PAGES ); ?>
<style id="bdvb-preview-vars"></style>
<script>window.BDVB_NO_TRACK = true;</script>
</head>
<body class="bdvb-paypage-body bdvb-preview-body">
<div class="bdvb-paypage">
	<div class="bdvb-widget bdvb-layout-card" data-bdvb-app="{}"></div>
</div>
<script>
(function () {
	var origin = new URL(<?php echo $origin; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- JSON encoded. ?>).origin;
	var style = document.getElementById('bdvb-preview-vars');
	window.addEventListener('message', function (e) {
		if (e.origin !== window.location.origin && e.origin !== origin) return;
		if (!e.data || e.data.type !== 'bdvb-preview-brand' || typeof e.data.vars !== 'object') return;
		var css = '';
		Object.keys(e.data.vars).forEach(function (k) {
			var v = String(e.data.vars[k]);
			if (/^--bdvb-[a-z-]+$/.test(k) && !/[;{}<>]/.test(v)) css += k + ':' + v + ';';
		});
		style.textContent = '.bdvb-widget:not(#_){' + css + '}';
	});
	if (window.parent !== window) window.parent.postMessage({ type: 'bdvb-preview-ready' }, window.location.origin);
})();
</script>
		<?php wp_print_scripts( Assets::HANDLE ); ?>
</body>
</html>
		<?php
		exit;
	}
}
