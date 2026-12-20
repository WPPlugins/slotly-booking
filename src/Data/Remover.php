<?php

declare(strict_types=1);

namespace Brandiv\Booking\Data;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

use Brandiv\Booking\Domain\Removal;
use Brandiv\Booking\Installer;
use Brandiv\Booking\Support\Cache;

/**
 * Deletes a clinician or clinic that was added by mistake and never used
 * (rules in Domain\Removal). Its own set-up goes with it: weekly sessions,
 * days off, service links, expired holds and Google busy times. Anything
 * used stays and is switched off instead.
 */
final class Remover {
	/**
	 * @return array{ok:bool,reason:string,why:string}|null null when it does not exist
	 */
	public static function check( string $kind, int $id ): ?array {
		$uses = self::uses( $kind, $id );
		return null === $uses ? null : Removal::check( $uses );
	}

	/**
	 * @return array{ok:bool,reason:string,why:string}|null
	 */
	public static function delete( string $kind, int $id ): ?array {
		global $wpdb;
		$t     = Installer::tables();
		$check = self::check( $kind, $id );
		if ( null === $check || ! $check['ok'] ) {
			return $check;
		}
		$col = 'clinician' === $kind ? 'clinician_id' : 'clinic_id';
		// Its own set-up first, then the row itself.
		$wpdb->delete( $t['sessions'], array( $col => $id ) );
		$wpdb->delete( $t['closures'], array( $col => $id ) );
		$wpdb->delete( $t['holds'], array( $col => $id ) );
		if ( 'clinician' === $kind ) {
			$wpdb->delete( $t['clinician_services'], array( 'clinician_id' => $id ) );
			$wpdb->delete( $t['calendar_busy'], array( 'clinician_id' => $id ) );
			$wpdb->delete( $t['clinicians'], array( 'id' => $id ) );
		} else {
			$wpdb->delete( $t['clinics'], array( 'id' => $id ) );
		}
		Cache::bump();
		return $check;
	}

	/**
	 * @return array<string,int|bool>|null
	 */
	private static function uses( string $kind, int $id ): ?array {
		global $wpdb;
		$t = Installer::tables();
		if ( 'clinician' === $kind ) {
			$row = $wpdb->get_row( $wpdb->prepare( 'SELECT id, legacy_id FROM %i WHERE id = %d', $t['clinicians'], $id ) );
			if ( ! $row ) {
				return null;
			}
			return array(
				'bookings' => (int) $wpdb->get_var( $wpdb->prepare( 'SELECT COUNT(*) FROM %i WHERE clinician_id = %d', $t['bookings'], $id ) ),
				'amelia'   => ! empty( $row->legacy_id ),
				'calendar' => (bool) $wpdb->get_var( $wpdb->prepare( 'SELECT COUNT(*) FROM %i WHERE clinician_id = %d', $t['calendar_links'], $id ) ),
			);
		}
		if ( ! $wpdb->get_var( $wpdb->prepare( 'SELECT id FROM %i WHERE id = %d', $t['clinics'], $id ) ) ) {
			return null;
		}
		return array(
			'bookings' => (int) $wpdb->get_var( $wpdb->prepare( 'SELECT COUNT(*) FROM %i WHERE clinic_id = %d', $t['bookings'], $id ) ),
			'groups'   => (int) $wpdb->get_var( $wpdb->prepare( 'SELECT COUNT(*) FROM %i WHERE clinic_id = %d', $t['booking_groups'], $id ) ),
			'leads'    => (int) $wpdb->get_var( $wpdb->prepare( 'SELECT COUNT(*) FROM %i WHERE clinic_id = %d', $t['leads'], $id ) ),
		);
	}
}
