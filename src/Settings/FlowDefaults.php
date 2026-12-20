<?php

declare(strict_types=1);

namespace Brandiv\Booking\Settings;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Booking styles ("flows" in code): the order of the form's steps.
 *
 *   menu  service, then time (with an optional "With" chip), details, pay. Today's form.
 *   team  person first, then service, time, details, pay.
 *
 * Switches that work with any flow:
 *   person  off | chip | required  (chip: "With: Any available" on the time step;
 *                                    required: a person step before the time)
 *   start   service | times         (times, "Express": a fixed service opens on its soonest times)
 *
 * Each business type (Terminology::TYPES) has a default; shortcode, builder
 * and embed attributes override it. Changing the business type changes the
 * default only. Pure PHP, unit tested.
 */
final class FlowDefaults {
	public const FLOWS   = array( 'menu', 'team' );
	public const PERSON  = array( 'off', 'chip', 'required' );
	public const STARTS  = array( 'service', 'times' );
	public const DEFAULT = array(
		'flow'   => 'menu',
		'person' => 'off',
		'start'  => 'service',
	);

	/** Business type => its default booking style and switches. */
	public const TYPES = array(
		'clinic'      => array( 'flow' => 'menu', 'person' => 'off' ),
		'dental'      => array( 'flow' => 'menu', 'person' => 'chip' ),
		'medspa'      => array( 'flow' => 'menu', 'person' => 'chip' ),
		'physio'      => array( 'flow' => 'menu', 'person' => 'chip' ),
		'therapy'     => array( 'flow' => 'team', 'person' => 'required' ),
		'salon'       => array( 'flow' => 'menu', 'person' => 'chip' ),
		'spa'         => array( 'flow' => 'menu', 'person' => 'chip' ),
		'fitness'     => array( 'flow' => 'team', 'person' => 'required' ),
		'tutoring'    => array( 'flow' => 'team', 'person' => 'required' ),
		'consulting'  => array( 'flow' => 'menu', 'person' => 'off' ),
		'photography' => array( 'flow' => 'menu', 'person' => 'off' ),
	);

	/**
	 * The yes or no question for a "Needs [service] first" rule, in the business
	 * type's words. A service's own wording (Services editor) wins over this.
	 * {service} is the earlier service, {months} how long it counts for.
	 * $anyTime: the earlier service counts however long ago it was.
	 */
	public static function gateQuestion( string $type, bool $anyTime = false ): string {
		if ( in_array( $type, array( 'salon', 'spa' ), true ) ) {
			return $anyTime ? __( 'Have you had a skin test with us before?', 'slotly-booking' ) : __( 'Have you had a skin test with us in the last {months} months?', 'slotly-booking' );
		}
		return $anyTime ? __( 'Have you had a {service} with us before?', 'slotly-booking' ) : __( 'Have you had a {service} with us in the last {months} months?', 'slotly-booking' );
	}

	/**
	 * Defaults for a business type. Unknown and custom types get today's form.
	 *
	 * @return array{flow:string,person:string,start:string}
	 */
	public static function for( string $type ): array {
		return array_merge( self::DEFAULT, self::TYPES[ $type ] ?? array() );
	}

	/**
	 * The form's final style: the type's defaults, overridden by any valid
	 * attribute. Invalid values are ignored. Rules:
	 * - team always has a person step (person = required).
	 * - start = times needs a fixed service; without one the form starts at service.
	 *
	 * @param array<string,mixed> $attrs flow, person, start (and service, to check Express)
	 * @return array{flow:string,person:string,start:string}
	 */
	public static function resolve( string $type, array $attrs ): array {
		$out = self::for( $type );
		foreach ( array( 'flow' => self::FLOWS, 'person' => self::PERSON, 'start' => self::STARTS ) as $key => $allowed ) {
			$v = is_scalar( $attrs[ $key ] ?? null ) ? strtolower( trim( (string) $attrs[ $key ] ) ) : '';
			if ( in_array( $v, $allowed, true ) ) {
				$out[ $key ] = $v;
				// A flow chosen without a person setting brings the person setting it needs.
				if ( 'flow' === $key && ! in_array( $attrs['person'] ?? null, self::PERSON, true ) ) {
					$out['person'] = 'team' === $v ? 'required' : ( 'required' === $out['person'] ? 'chip' : $out['person'] );
				}
			}
		}
		if ( 'team' === $out['flow'] ) {
			$out['person'] = 'required';
		}
		$service = is_scalar( $attrs['service'] ?? null ) ? trim( (string) $attrs['service'] ) : '';
		if ( 'times' === $out['start'] && '' === $service ) {
			$out['start'] = 'service';
		}
		return $out;
	}
}
