<?php

declare(strict_types=1);

namespace Brandiv\Booking\Rest;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Data\FormRepository;
use Brandiv\Booking\Data\OptionRepository;
use Brandiv\Booking\Domain\Clinician;
use Brandiv\Booking\Domain\Clinic;
use Brandiv\Booking\Domain\Service;
use Brandiv\Booking\Plugin;
use Brandiv\Booking\Settings\Settings;
use Brandiv\Booking\Support\Cache;
use DateTimeImmutable;
use WP_Error;
use WP_REST_Request;
use WP_REST_Response;
use WP_REST_Server;

/**
 * bdvb/v1. The widget only ever talks to these endpoints.
 *
 * Public GETs are read-only, take ids or slugs only and are cached for 60 s.
 * They deliberately have no nonce: a full page cache would serve expired
 * nonces and break the widget. Write endpoints (later steps) use their own
 * short-lived token. Admin routes check capabilities (WP REST also requires
 * the wp_rest nonce for cookie-authenticated requests).
 */
final class RestController {
	public const NS       = 'bdvb/v1';
	public const MAX_SPAN = 31;

	public static function register(): void {
		register_rest_route(
			self::NS,
			'/services',
			array(
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => array( self::class, 'services' ),
				'permission_callback' => '__return_true',
			)
		);

		register_rest_route(
			self::NS,
			'/clinics',
			array(
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => array( self::class, 'clinics' ),
				'permission_callback' => '__return_true',
				'args'                => array(
					'service'   => array( 'type' => 'string', 'required' => false, 'sanitize_callback' => 'sanitize_text_field' ),
					'option'    => array( 'type' => 'string', 'required' => false, 'sanitize_callback' => 'sanitize_text_field' ),
					'clinician' => array( 'type' => 'string', 'required' => false, 'sanitize_callback' => 'sanitize_text_field' ),
				),
			)
		);

		// People patients can choose ("Any available" is the widget's own first row).
		register_rest_route(
			self::NS,
			'/people',
			array(
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => array( self::class, 'people' ),
				'permission_callback' => '__return_true',
				'args'                => array(
					'service' => array( 'type' => 'string', 'required' => false, 'sanitize_callback' => 'sanitize_text_field' ),
					'option'  => array( 'type' => 'string', 'required' => false, 'sanitize_callback' => 'sanitize_text_field' ),
					'clinic'  => array( 'type' => 'string', 'required' => false, 'sanitize_callback' => 'sanitize_text_field' ),
				),
			)
		);

		register_rest_route(
			self::NS,
			'/slots',
			array(
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => array( self::class, 'slots' ),
				'permission_callback' => '__return_true',
				'args'                => array(
					'service' => array( 'type' => 'string', 'required' => true, 'sanitize_callback' => 'sanitize_text_field' ),
					'clinic'  => array( 'type' => 'string', 'required' => true, 'sanitize_callback' => 'sanitize_text_field' ),
					'option'    => array( 'type' => 'string', 'required' => false, 'sanitize_callback' => 'sanitize_text_field' ),
					'clinician' => array( 'type' => 'string', 'required' => false, 'sanitize_callback' => 'sanitize_text_field' ),
					'from'    => array( 'type' => 'string', 'required' => false, 'validate_callback' => array( self::class, 'isDate' ) ),
					'to'      => array( 'type' => 'string', 'required' => false, 'validate_callback' => array( self::class, 'isDate' ) ),
				),
			)
		);

		register_rest_route(
			self::NS,
			'/services/(?P<service>[a-z0-9-]+)/form',
			array(
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => array( self::class, 'serviceForm' ),
				'permission_callback' => '__return_true',
			)
		);

		// Write endpoints for the public widget. Protected by a signed visitor
		// token (header X-BDVB-Token) and a per-IP rate limit, not by nonces.
		register_rest_route(
			self::NS,
			'/session',
			array(
				'methods'             => WP_REST_Server::CREATABLE,
				'callback'            => array( PublicWrites::class, 'session' ),
				'permission_callback' => '__return_true',
			)
		);
		register_rest_route(
			self::NS,
			'/holds',
			array(
				array(
					'methods'             => WP_REST_Server::CREATABLE,
					'callback'            => array( PublicWrites::class, 'hold' ),
					'permission_callback' => '__return_true',
				),
				array(
					'methods'             => WP_REST_Server::DELETABLE,
					'callback'            => array( PublicWrites::class, 'releaseHold' ),
					'permission_callback' => '__return_true',
				),
			)
		);

		register_rest_route(
			self::NS,
			'/cache/flush',
			array(
				'methods'             => WP_REST_Server::CREATABLE,
				'callback'            => array( self::class, 'flushCache' ),
				'permission_callback' => static fn() => current_user_can( 'bdvb_manage_settings' ),
			)
		);
	}

	public static function isDate( mixed $value ): bool {
		if ( ! is_string( $value ) || ! preg_match( '/^\d{4}-\d{2}-\d{2}$/', $value ) ) {
			return false;
		}
		[ $y, $m, $d ] = array_map( 'intval', explode( '-', $value ) );
		return checkdate( $m, $d, $y );
	}

	public static function services( WP_REST_Request $request ): WP_REST_Response {
		$data = Cache::remember(
			'services',
			array(),
			static function (): array {
				$source     = Plugin::engine()->source();
				$categories = $source->categories();
				$currency   = (string) Settings::get( 'business.currency', 'GBP' );
				$services   = array();
				$usedCats   = array();
				foreach ( $source->services() as $s ) {
					if ( ! $s->active || ! $s->showOnForm ) {
						continue;
					}
					$cat                       = $categories[ $s->categoryId ] ?? null;
					$row  = Presenter::service( $s, $cat, $currency, OptionRepository::activeFor( $s->id ) );
					$gate = null;
					$need = $gate ? ( $source->services()[ $gate->needsServiceId ] ?? null ) : null;
					if ( $gate && $need && $need->active ) {
						$row['gate'] = Presenter::gate( $gate, $need );
					}
					$services[]                = $row;
					$usedCats[ $s->categoryId ] = true;
				}
				$cats = array();
				foreach ( $categories as $c ) {
					if ( isset( $usedCats[ $c->id ] ) ) {
						$cats[] = Presenter::category( $c );
					}
				}
				// Most booked in the last 90 days (real bookings only), for "Most booked" on the form.
				global $wpdb;
				$t       = \Brandiv\Booking\Installer::tables();
				$shown   = array_column( $services, 'slug', 'id' );
				$popular = array();
				foreach ( (array) $wpdb->get_results( $wpdb->prepare( "SELECT service_id, COUNT(*) n FROM %i WHERE status <> 'cancelled' AND confirmed_at >= %s GROUP BY service_id HAVING n >= 3 ORDER BY n DESC LIMIT 8", $t['bookings'], gmdate( 'Y-m-d H:i:s', time() - 90 * DAY_IN_SECONDS ) ) ) as $r ) {
					if ( isset( $shown[ (int) $r->service_id ] ) && count( $popular ) < 4 ) {
						$popular[] = $shown[ (int) $r->service_id ];
					}
				}
				$out = array(
					'categories' => $cats,
					'services'   => $services,
					'popular'    => $popular,
				);
                return $out;
			}
		);
		return new WP_REST_Response( $data );
	}

	public static function clinics( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$serviceParam = (string) $request->get_param( 'service' );
		$service      = null;
		if ( '' !== $serviceParam ) {
			$service = self::findService( $serviceParam );
			if ( null === $service ) {
				return self::notFound( __( 'We could not find that service.', 'slotly-booking' ) );
			}
			$resolved = OptionRepository::resolve( $service, (string) $request->get_param( 'option' ) );
			if ( ! $resolved['ok'] ) {
				return self::notFound( __( 'We could not find that option.', 'slotly-booking' ) );
			}
			$service = $resolved['service'];
		}
		$person = self::findPerson( (string) $request->get_param( 'clinician' ) );
		if ( false === $person ) {
			return self::notFound( __( 'We could not find that person.', 'slotly-booking' ) );
		}

		$data = Cache::remember(
			'clinics',
			array( 'service' => $service?->id, 'd' => $service?->durationMin, 'p' => $person?->id ),
			static function () use ( $service, $person ): array {
				$engine = Plugin::engine();
				if ( null === $service ) {
					$clinics = array_values( array_filter( $engine->source()->clinics(), static fn( Clinic $c ) => $c->isOpen() ) );
					return array( 'clinics' => array_map( static fn( Clinic $c ) => Presenter::clinic( $c ), $clinics ) );
				}
				$out = array();
				foreach ( $engine->clinicsOffering( $service->id, $person?->id ) as $clinic ) {
					$out[] = Presenter::clinic( $clinic, $engine->nextAvailable( $service->id, $clinic->id, $service->durationMin, $person?->id ) );
				}
				return array(
					'service' => $service->slug,
					'clinics' => $out,
				);
			}
		);
		return new WP_REST_Response( $data );
	}

	public static function slots( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$service = self::findService( (string) $request->get_param( 'service' ) );
		if ( null === $service ) {
			return self::notFound( __( 'We could not find that service.', 'slotly-booking' ) );
		}
		$clinic = self::findClinic( (string) $request->get_param( 'clinic' ) );
		if ( null === $clinic ) {
			return self::notFound( __( 'We could not find that clinic.', 'slotly-booking' ) );
		}
		$resolved = OptionRepository::resolve( $service, (string) $request->get_param( 'option' ) );
		if ( ! $resolved['ok'] ) {
			return self::notFound( __( 'We could not find that option.', 'slotly-booking' ) );
		}
		$service = $resolved['service'];
		$option  = $resolved['option'];
		// clinician=any (or none) pools everyone, as before; a slug limits to that person.
		$person = self::findPerson( (string) $request->get_param( 'clinician' ) );
		if ( false === $person ) {
			return self::notFound( __( 'We could not find that person.', 'slotly-booking' ) );
		}

		$engine = Plugin::engine();
		$tz     = Settings::rules()->tz();
		$from   = (string) ( $request->get_param( 'from' ) ?: $engine->today() );
		$to     = (string) ( $request->get_param( 'to' ) ?: ( new DateTimeImmutable( $from, $tz ) )->modify( '+13 days' )->format( 'Y-m-d' ) );

		if ( $to < $from ) {
			return new WP_Error( 'bdvb_invalid_range', __( 'The end date must be on or after the start date.', 'slotly-booking' ), array( 'status' => 400 ) );
		}
		$span = ( new DateTimeImmutable( $from ) )->diff( new DateTimeImmutable( $to ) )->days;
		if ( $span >= self::MAX_SPAN ) {
			/* translators: %d: maximum number of days */
			return new WP_Error( 'bdvb_invalid_range', sprintf( __( 'Choose a range of %d days or fewer.', 'slotly-booking' ), self::MAX_SPAN ), array( 'status' => 400 ) );
		}

		$data = Cache::remember(
			'slots',
			array( 's' => $service->id, 'c' => $clinic->id, 'f' => $from, 't' => $to, 'd' => $service->durationMin, 'p' => $person?->id ),
			static function () use ( $engine, $service, $option, $person, $clinic, $from, $to, $tz ): array {
				$byDate = $engine->slots( $service->id, $clinic->id, $from, $to, $service->durationMin, $person?->id );
				$days   = array();
				for ( $d = new DateTimeImmutable( $from, $tz ); $d->format( 'Y-m-d' ) <= $to; $d = $d->modify( '+1 day' ) ) {
					$date   = $d->format( 'Y-m-d' );
					$slots  = array_map( array( Presenter::class, 'slot' ), $byDate[ $date ] ?? array() );
					$days[] = array(
						'date'      => $date,
						'available' => count( $slots ) > 0,
						'slots'     => $slots,
					);
				}
				$next = $engine->nextAvailable( $service->id, $clinic->id, $service->durationMin, $person?->id );
				[ $windowStart, $windowEnd ] = $engine->window();
				return array(
					'service'        => $service->slug,
					'option'         => $option?->slug,
					'clinician'      => $person ? $person->slug : 'any',
					'clinic'         => $clinic->slug,
					'timezone'       => $tz->getName(),
					'from'           => $from,
					'to'             => $to,
					'window'         => array( 'from' => $windowStart, 'to' => $windowEnd ),
					'days'           => $days,
					'next_available' => $next ? Presenter::slot( $next ) : null,
				);
			}
		);

		return new WP_REST_Response( $data );
	}

	/**
	 * People to choose from, with their public profile and soonest free time.
	 * With a service: only people who offer it (at the clinic, when given),
	 * soonest first. Without: everyone with sessions, with the services they offer.
	 */
	public static function people( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$service = null;
		if ( '' !== (string) $request->get_param( 'service' ) ) {
			$found = self::findService( (string) $request->get_param( 'service' ) );
			if ( null === $found ) {
				return self::notFound( __( 'We could not find that service.', 'slotly-booking' ) );
			}
			$resolved = OptionRepository::resolve( $found, (string) $request->get_param( 'option' ) );
			if ( ! $resolved['ok'] ) {
				return self::notFound( __( 'We could not find that option.', 'slotly-booking' ) );
			}
			$service = $resolved['service'];
		}
		$clinic = null;
		if ( '' !== (string) $request->get_param( 'clinic' ) ) {
			$clinic = self::findClinic( (string) $request->get_param( 'clinic' ) );
			if ( null === $clinic ) {
				return self::notFound( __( 'We could not find that clinic.', 'slotly-booking' ) );
			}
		}

		$data = Cache::remember(
			'people',
			array( 's' => $service?->id, 'd' => $service?->durationMin, 'c' => $clinic?->id ),
			static function () use ( $service, $clinic ): array {
				$engine   = Plugin::engine();
				$source   = $engine->source();
				$shown    = array_filter( $source->services(), static fn( Service $s ) => $s->active && $s->showOnForm );
				$offers   = $engine->servicesByClinician( array_keys( $shown ) );
				$soonest  = $service ? $engine->soonestByClinician( $service->id, $clinic?->id, $service->durationMin ) : array();
				$ids      = $service ? $engine->cliniciansOffering( $service->id, $clinic?->id ) : array_keys( $offers );
				$people   = array();
				$any      = null;
				foreach ( $ids as $id ) {
					$p = $source->clinicians()[ $id ] ?? null;
					if ( null === $p || ! $p->active || '' === $p->slug ) {
						continue;
					}
					$photo    = $p->photoId ? (string) wp_get_attachment_image_url( $p->photoId, 'thumbnail' ) : '';
					// The services they offer, for the team flow (person first); not needed once the service is known.
					$slugs    = $service ? array() : array_values( array_map( static fn( $sid ) => $shown[ $sid ]->slug, $offers[ $id ] ?? array() ) );
					$people[] = Presenter::person( $p, $photo, $slugs, $soonest[ $id ] ?? null );
					if ( isset( $soonest[ $id ] ) && ( null === $any || $soonest[ $id ]->start < $any->start ) ) {
						$any = $soonest[ $id ];
					}
				}
				// Soonest first (people with no free time last), then by name.
				usort(
					$people,
					static fn( $a, $b ) => array( null === $a['soonest'], $a['soonest']['start'] ?? '', $a['name'] ) <=> array( null === $b['soonest'], $b['soonest']['start'] ?? '', $b['name'] )
				);
				return array(
					'service' => $service?->slug,
					'clinic'  => $clinic?->slug,
					'any'     => array( 'soonest' => $any ? Presenter::slot( $any ) : null ),
					'people'  => $people,
				);
			}
		);
		return new WP_REST_Response( $data );
	}

	/**
	 * The active person with this public slug. '' and 'any' mean "anyone" (null);
	 * an unknown slug is false.
	 */
	public static function findPerson( string $slug ): Clinician|null|false {
		$slug = strtolower( trim( $slug ) );
		if ( '' === $slug || 'any' === $slug ) {
			return null;
		}
		foreach ( Plugin::engine()->source()->clinicians() as $c ) {
			if ( $c->active && $c->slug === $slug ) {
				return $c;
			}
		}
		return false;
	}

	public static function serviceForm( WP_REST_Request $request ): WP_REST_Response|WP_Error {
		$service = self::findService( (string) $request['service'] );
		if ( null === $service ) {
			return self::notFound( __( 'We could not find that service.', 'slotly-booking' ) );
		}
		$data = Cache::remember(
			'form',
			array( 's' => $service->id ),
			static function () use ( $service ): array {
				$currency = (string) Settings::get( 'business.currency', 'GBP' );
				return array(
					'service' => $service->slug,
					'fields'  => array_map( array( Presenter::class, 'field' ), FormRepository::fieldsFor( $service->id ) ),
					'addons'  => array_map( static fn( $a ) => Presenter::addon( $a, $currency ), FormRepository::addonsFor( $service->id ) ),
				);
			}
		);
		return new WP_REST_Response( $data );
	}

	public static function flushCache(): WP_REST_Response {
		Cache::bump();
		return new WP_REST_Response( array( 'flushed' => true ) );
	}

	public static function findService( string $idOrSlug ): ?Service {
		foreach ( Plugin::engine()->source()->services() as $s ) {
			if ( $s->active && ( (string) $s->id === $idOrSlug || $s->slug === $idOrSlug ) ) {
				return $s;
			}
		}
		return null;
	}

	public static function findClinic( string $idOrSlug ): ?Clinic {
		foreach ( Plugin::engine()->source()->clinics() as $c ) {
			if ( (string) $c->id === $idOrSlug || $c->slug === $idOrSlug ) {
				return $c;
			}
		}
		return null;
	}

	public static function notFound( string $message ): WP_Error {
		return new WP_Error( 'bdvb_not_found', $message, array( 'status' => 404 ) );
	}
}
