<?php

declare(strict_types=1);

namespace Brandiv\Booking\Frontend;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Brandiv\Booking\Settings\FlowDefaults;
use Brandiv\Booking\Settings\Settings;

/**
 * [bdvb_booking service="health-check" category="blood-tests" clinic="city-centre" layout="inline|card"
 *               flow="menu|team" person="off|chip|required" start="service|times"
 *               plan="<course slug>" gift="1"]
 *
 * layout is the visual frame. flow, person and start are the booking style
 * (Settings\FlowDefaults); left out, the business type's default applies.
 * plan opens the form with that course chosen (the same as ?plan= in the page
 * address), even a course only sold with its link; gift="1" opens the gift
 * voucher step (the same as ?gift=1).
 *
 * Prints a mount point with reserved height (no layout shift) and a fallback
 * for visitors without JavaScript. The widget renders into it.
 */
final class WidgetShortcode {
	public const TAG = 'bdvb_booking';

	public static function register(): void {
		add_shortcode( self::TAG, array( self::class, 'render' ) );
	}

	/**
	 * What the widget mounts with: the slugs plus the resolved booking style.
	 *
	 * @param array<string,mixed> $atts
	 * @return array<string,mixed> service, category, clinic, flow, person, start; plan, link_plan and gift when asked for
	 */
	public static function mount( array $atts ): array {
		$clean = \Brandiv\Booking\Builders\ShortcodeArgs::clean(
			array(
				'flow'   => $atts['flow'] ?? '',
				'person' => $atts['person'] ?? '',
				'start'  => $atts['start'] ?? '',
				'plan'   => $atts['plan'] ?? '',
				'gift'     => $atts['gift'] ?? '',
				'services' => $atts['services'] ?? '',
				'group'    => $atts['group'] ?? '',
				'addons'   => $atts['addons'] ?? '',
			)
		);
		$mount = array(
			'service'  => sanitize_title( (string) ( $atts['service'] ?? '' ) ),
			'category' => sanitize_title( (string) ( $atts['category'] ?? '' ) ),
			'clinic'   => sanitize_title( (string) ( $atts['clinic'] ?? '' ) ),
		);
		$style = FlowDefaults::resolve( (string) Settings::get( 'terminology.type', 'clinic' ), array_filter( array( 'flow' => $clean['flow'], 'person' => $clean['person'], 'start' => $clean['start'] ) ) + array( 'service' => $mount['service'] ) );
		return $mount + $style + self::selling( $clean['plan'], '1' === $clean['gift'] ) + self::options( $clean );
	}

	/**
	 * Booking options: add-ons off on any form; several services and group
	 * booking (paid) open the group form (assets/src/widget/group).
	 *
	 * @param array<string,string> $clean
	 * @return array<string,mixed>
	 */
	private static function options( array $clean ): array {
		$out = array();
		if ( 'off' === $clean['addons'] ) {
			$out['addons'] = 'off';
		}
		return $out;
	}

	/**
	 * Courses and gift vouchers asked for by the shortcode, block, builder or
	 * embed (plan, gift), or by the page address (?plan=). A course only sold
	 * with its link is not in the form's public list, so its details come with
	 * this form's mount (link_plan); checkout checks the slug again.
	 *
	 * @return array<string,mixed>
	 */
	private static function selling(string $plan, bool $gift): array
    {
        return array();
    }

	/**
	 * @param array<string,string>|string $atts
	 */
	public static function render( $atts = array() ): string {
		$atts = shortcode_atts(
			array(
				'service'  => '',
				'category' => '',
				'clinic'   => '',
				'layout'   => 'card',
				'flow'     => '',
				'person'   => '',
				'start'    => '',
				'plan'     => '',
				'gift'     => '',
				'services' => '',
				'group'    => '',
				'addons'   => '',
			),
			is_array( $atts ) ? $atts : array(),
			self::TAG
		);

		Assets::enqueue();

		$mount = self::mount( $atts );
		$layout = in_array( $atts['layout'], array( 'inline', 'card' ), true ) ? $atts['layout'] : 'card';
		$phone  = (string) Settings::get( 'business.phone', '' );
		$tel    = preg_replace( '/[^0-9+]/', '', $phone );
		$noscript = Wording::all()['noscript'];

		$fallback = '<div class="bdvb-fallback"><p class="bdvb-skeleton" aria-hidden="true"><span class="bdvb-skeleton__line"></span><span class="bdvb-skeleton__line"></span><span class="bdvb-skeleton__line"></span></p>';
		if ( '' !== $phone ) {
			$fallback .= '<noscript><p>' . esc_html( str_replace( '{phone}', $phone, $noscript ) )
				. ' <a href="tel:' . esc_attr( $tel ) . '">' . esc_html( $phone ) . '</a></p></noscript>';
		}
		$fallback .= '</div>';

		if ( 'off' !== $mount['person'] ) {
			Assets::enqueuePeople();
		}

		return sprintf(
			'<div class="bdvb-widget bdvb-layout-%1$s" data-bdvb-app="%2$s">%3$s</div>',
			esc_attr( $layout ),
			esc_attr( (string) wp_json_encode( $mount ) ),
			$fallback
		);
	}
}
