<?php

declare(strict_types=1);

namespace Brandiv\Booking\Rest;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Brandiv\Booking\Domain\Addon;
use Brandiv\Booking\Domain\Category;
use Brandiv\Booking\Domain\Field;
use Brandiv\Booking\Domain\Clinic;
use Brandiv\Booking\Domain\Clinician;
use Brandiv\Booking\Domain\ServiceOption;
use Brandiv\Booking\Domain\Service;
use Brandiv\Booking\Domain\Slot;
use Brandiv\Booking\Support\Money;

/**
 * Public JSON shapes. Ids and slugs only; never personal data.
 */
final class Presenter {
	/**
	 * @return array<string,mixed>
	 */
	public static function service( Service $s, ?Category $c, string $currency, array $options = array() ): array {
		// A service with options is shown with its default (first) option's numbers.
		$s      = $s->withOption( $options[0] ?? null );
		$online = false; // the free edition: everything is paid at the clinic
		$out    = array(
			'id'             => $s->id,
			'slug'           => $s->slug,
			'name'           => $s->name,
			'category'       => $c ? $c->slug : null,
			'duration_min'   => $s->durationMin,
			'price_pence'    => $s->pricePence,
			'price_display'  => Money::format( $s->pricePence, $currency ),
			'deposit_pence'  => $online ? $s->depositPence : 0,
			'pay_mode'       => $online ? $s->payMode : Service::PAY_IN_CLINIC,
		);
		if ( $options ) {
			$out['options'] = array_map(
				static function ( ServiceOption $o ) use ( $s, $currency, $online ): array {
					$v = $s->withOption( $o );
					return array(
						'slug'          => $o->slug,
						'name'          => $o->name,
						'duration_min'  => $v->durationMin,
						'price_pence'   => $v->pricePence,
						'price_display' => Money::format( $v->pricePence, $currency ),
						'deposit_pence' => $online ? $v->depositPence : 0,
					);
				},
				$options
			);
		}
		return $out;
	}

	/**
	 * A service's "Needs [service] first" rule, for the form: the question, the
	 * earlier service (slug, so No can switch to it), the gap and the credit.
	 *
	 * @return array<string,mixed>
	 */
	public static function gate( \Brandiv\Booking\Domain\Gate $gate, Service $need ): array {
		$type = (string) \Brandiv\Booking\Settings\Settings::get( 'terminology.type', 'clinic' );
		return array(
			'service'  => $need->slug,
			'name'     => $need->name,
			'a_name'   => \Brandiv\Booking\Domain\Gate::withArticle( $need->name ),
			'question' => $gate->questionText( \Brandiv\Booking\Settings\FlowDefaults::gateQuestion( $type, 0 === $gate->withinMonths ), $need->name ),
			'months'   => $gate->withinMonths,
			'hours'    => $gate->hoursBefore,
			'credit'   => $gate->creditDays > 0,
			'book'     => $need->showOnForm,
		);
	}

	/**
	 * A person people can choose on the form. Public profile only: never
	 * email, phone or staff notes.
	 *
	 * @param string[] $services slugs of the services they offer
	 * @return array<string,mixed>
	 */
	public static function person( Clinician $p, string $photo, array $services, ?Slot $soonest ): array {
		return array(
			'slug'       => $p->slug,
			'name'       => $p->name,
			'title'      => $p->title,
			'specialism' => $p->specialism,
			'photo'      => $photo,
			'services'   => $services,
			'soonest'    => $soonest ? self::slot( $soonest ) : null,
		);
	}

	/**
	 * @return array<string,mixed>
	 */
	public static function category( Category $c ): array {
		return array(
			'id'   => $c->id,
			'slug' => $c->slug,
			'name' => $c->name,
		);
	}

	/**
	 * @return array<string,mixed>
	 */
	public static function clinic( Clinic $c, ?Slot $next = null ): array {
		return array(
			'id'             => $c->id,
			'slug'           => $c->slug,
			'name'           => $c->name,
			'address'        => $c->address,
			'postcode'       => $c->postcode,
			'lat'            => $c->lat,
			'lng'            => $c->lng,
			'directions'     => $c->directions(),
			'status'         => $c->status,
			'next_available' => $next ? self::slot( $next ) : null,
		);
	}

	/**
	 * @return array<string,mixed>
	 */
	public static function field( Field $f ): array {
		return array(
			'id'       => $f->id,
			'slug'     => $f->slug,
			'label'    => $f->label,
			'type'     => $f->type,
			'required' => $f->required,
			'options'  => $f->options,
			'help'     => $f->help,
		);
	}

	/**
	 * @return array<string,mixed>
	 */
	public static function addon( Addon $a, string $currency ): array {
		return array(
			'id'            => $a->id,
			'slug'          => $a->slug,
			'name'          => $a->name,
			'description'   => $a->description,
			'price_pence'   => $a->pricePence,
			'price_display' => Money::format( $a->pricePence, $currency ),
			'pay_online'    => false,
			'minutes'       => $a->minutes,
			'featured'      => $a->featured,
		);
	}

	/**
	 * @return array<string,string>
	 */
	public static function slot( Slot $s ): array {
		return array(
			'start' => $s->start->format( DATE_ATOM ),
			'date'  => $s->date(),
			'time'  => $s->time(),
		);
	}
}
