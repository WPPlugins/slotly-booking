<?php
/**
 * Slotly Booking (free edition): takes the place of the paid white label
 * class. White label is a feature of the paid Slotly plugin, so here the
 * product name is always "Slotly Booking" and nothing is renamed.
 *
 * @package slotly-booking
 */

declare(strict_types=1);

namespace Brandiv\Booking\Branding;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * The product name staff see in the free edition.
 */
final class WhiteLabel {
	/** Never on in the free edition. */
	public static function active(): bool {
		return false;
	}

	/** Never offered in the free edition. */
	public static function allowed(): bool {
		return false;
	}

	/**
	 * No white label settings in the free edition.
	 *
	 * @return array<string,mixed>
	 */
	public static function settings(): array {
		return array();
	}

	/** The product name. */
	public static function name(): string {
		return 'Slotly Booking';
	}

	/** Nothing cached. */
	public static function flush(): void {
	}

	/** Nothing to hook. */
	public static function register(): void {
	}
}
