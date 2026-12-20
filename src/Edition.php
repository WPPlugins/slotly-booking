<?php

declare(strict_types=1);

namespace Brandiv\Booking;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Which edition is running: Slotly (paid, folder `slotly`) or Slotly Booking
 * (the free WordPress.org edition, folder `slotly-booking`, built by
 * `npm run build:lite`). Both are built from this one source.
 *
 * The Lite build removes the files of paid features (see scripts/lite.mjs), so
 * shared code asks has() before it touches a paid class. Nothing is locked or
 * hidden behind a key in Lite: the paid code is simply not there.
 *
 * Both editions use the same tables and options, so moving up to Slotly keeps
 * every booking, service and setting.
 */
final class Edition {
	/** Paid-only features. Each is removed from the Lite build. */
	public const PAID = array(
		'payments',    // Stripe, deposits, payment links, refunds
		'calendar',    // Google Calendar
		'recovery',    // Recovery desk, leads, recovery emails, WhatsApp and SMS
		'tracking',    // funnel tracking, GA4/GTM/Ads, offline conversions
		'plans',       // courses, packs, gift vouchers, credit ledger, gates, verify codes
		'locations',   // clinic locator page and Google Maps (several locations are in every edition)
		'reports',     // reports, PDF, data tools, backups
		'white_label', // Agency plans
		'licence',     // licence screen, licence pings and updates
		'group',       // several services in one visit, group bookings (one checkout for several people)
	);

	public static function isLite(): bool {
		return defined( 'BDVB_EDITION' ) && 'lite' === BDVB_EDITION;
	}

	/** Whether this edition has a feature. Everything not in PAID is in both. */
	public static function has( string $feature ): bool {
		return ! self::isLite() || ! in_array( $feature, self::PAID, true );
	}

	/** The plugin's text domain: `slotly` or `slotly-booking`. */
	public static function textDomain(): string {
		return self::isLite() ? 'slotly-booking' : 'slotly';
	}
}
