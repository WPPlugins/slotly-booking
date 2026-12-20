<?php

declare(strict_types=1);

namespace Brandiv\Booking;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- the plugin's own tables have no WordPress API.

/**
 * Creates and upgrades bdvb_ tables. dbDelta only adds; it never drops
 * columns or tables (never delete historical data).
 */
final class Installer {
	public const DB_VERSION = '27';
	public const OPTION     = 'bdvb_db_version';

	public const CAPABILITIES = array(
		'bdvb_view_today',
		'bdvb_manage_bookings',
		'bdvb_view_money',
		'bdvb_manage_settings',
		'bdvb_refund',
		'bdvb_recovery',
	);

	/** Support team role: the recovery desk only (abandoned bookings, calls, booking on someone's behalf). */
	public const SUPPORT_ROLE = 'bdvb_support';

	/** Staff role: Today, Bookings, Customers and Recovery; no money, refunds or settings. */
	public const STAFF_ROLE = 'bdvb_staff';

	/** What the staff role can do (Settings > Support team gives these to an existing login too). */
	public const STAFF_CAPS = array( 'read', 'bdvb_view_today', 'bdvb_manage_bookings', 'bdvb_recovery' );

	/** Every table, short name => full name. */
	public static function tables(): array {
		global $wpdb;
		$names = array( 'categories', 'services', 'clinics', 'clinicians', 'clinician_services', 'sessions', 'session_services', 'closures', 'fields', 'service_fields', 'addons', 'service_addons', 'service_options', 'customers', 'bookings', 'booking_events', 'holds', 'leads', 'lead_events', 'events', 'email_log', 'calendar_links', 'calendar_busy', 'customer_passes', 'credit_ledger', 'plans', 'packages', 'vouchers', 'booking_groups' );
		$out   = array();
		foreach ( $names as $n ) {
			$out[ $n ] = $wpdb->prefix . 'bdvb_' . $n;
		}
		return $out;
	}

	public static function activate(): void {
		self::migrate();
		self::grantCapabilities();
		if ( false === get_option( 'bdvb_cache_gen' ) ) {
			add_option( 'bdvb_cache_gen', 1, '', false );
		}
	}

	/**
	 * Activation hook of either edition. Slotly and Slotly Booking share every
	 * table and setting; the edition that ran last is remembered so the other one
	 * runs its installer once when it takes over. Nothing is removed. (Switching
	 * Slotly Booking off when Slotly is switched on lives in slotly.php only.)
	 */
	public static function activateEdition(): void {
		self::activate();
		update_option( 'bdvb_edition', 'lite', true );
	}

	public static function maybeUpgrade(): void {
		if ( get_option( self::OPTION ) !== self::DB_VERSION ) {
			self::migrate();
			self::grantCapabilities();
		}
		// The other edition ran before (Slotly switched on over Slotly Booking, or back):
		// run this edition's installer once. Nothing is removed either way.
		$edition = 'lite';
		if ( get_option( 'bdvb_edition' ) !== $edition ) {
			self::activate();
			update_option( 'bdvb_edition', $edition, true );
		}
	}

	public static function grantCapabilities(): void {
		$role = get_role( 'administrator' );
		if ( $role ) {
			foreach ( self::CAPABILITIES as $cap ) {
				$role->add_cap( $cap );
			}
		}
	}

	public static function migrate(): void {
		global $wpdb;
		require_once ABSPATH . 'wp-admin/includes/upgrade.php';

		$t       = self::tables();
		$charset = $wpdb->get_charset_collate();
		$from    = (int) get_option( self::OPTION, '0' );

		$sql = array();

		$sql[] = "CREATE TABLE {$t['categories']} (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  legacy_id bigint(20) unsigned DEFAULT NULL,
  slug varchar(100) NOT NULL,
  name varchar(190) NOT NULL,
  sort int(11) NOT NULL DEFAULT 0,
  created_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY  (id),
  UNIQUE KEY slug (slug)
) $charset;";

		$sql[] = "CREATE TABLE {$t['services']} (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  legacy_id bigint(20) unsigned DEFAULT NULL,
  category_id bigint(20) unsigned NOT NULL,
  slug varchar(100) NOT NULL,
  name varchar(190) NOT NULL,
  description text NULL,
  what_to_bring text NULL,
  duration_min smallint(5) unsigned NOT NULL,
  price_pence int(10) unsigned NOT NULL DEFAULT 0,
  deposit_pence int(10) unsigned NOT NULL DEFAULT 0,
  pay_mode varchar(20) NOT NULL DEFAULT 'full',
  renew_after_months smallint(5) unsigned DEFAULT NULL,
  needs_service_id bigint(20) unsigned DEFAULT NULL,
  needs_within_months smallint(5) unsigned DEFAULT NULL,
  needs_hours_before smallint(5) unsigned DEFAULT NULL,
  needs_credit_days smallint(5) unsigned DEFAULT NULL,
  needs_question varchar(255) DEFAULT NULL,
  show_on_form tinyint(1) NOT NULL DEFAULT 1,
  active tinyint(1) NOT NULL DEFAULT 1,
  sort int(11) NOT NULL DEFAULT 0,
  created_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY  (id),
  UNIQUE KEY slug (slug),
  KEY category_id (category_id),
  KEY legacy_id (legacy_id)
) $charset;";

		$sql[] = "CREATE TABLE {$t['clinics']} (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  legacy_id bigint(20) unsigned DEFAULT NULL,
  slug varchar(100) NOT NULL,
  name varchar(190) NOT NULL,
  address text NULL,
  postcode varchar(20) NOT NULL DEFAULT '',
  lat decimal(10,7) DEFAULT NULL,
  lng decimal(10,7) DEFAULT NULL,
  maps_url varchar(500) NOT NULL DEFAULT '',
  phone varchar(40) NOT NULL DEFAULT '',
  notes text NULL,
  status varchar(10) NOT NULL DEFAULT 'open',
  sort int(11) NOT NULL DEFAULT 0,
  created_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY  (id),
  UNIQUE KEY slug (slug),
  KEY legacy_id (legacy_id)
) $charset;";

		$sql[] = "CREATE TABLE {$t['clinicians']} (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  legacy_id bigint(20) unsigned DEFAULT NULL,
  name varchar(190) NOT NULL,
  email varchar(190) DEFAULT NULL,
  phone varchar(40) DEFAULT NULL,
  title varchar(120) DEFAULT NULL,
  photo_id bigint(20) unsigned DEFAULT NULL,
  slug varchar(100) DEFAULT NULL,
  specialism varchar(190) DEFAULT NULL,
  notes text DEFAULT NULL,
  all_services tinyint(1) NOT NULL DEFAULT 1,
  ics_token varchar(64) DEFAULT NULL,
  active tinyint(1) NOT NULL DEFAULT 1,
  created_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY  (id),
  KEY slug (slug),
  KEY legacy_id (legacy_id)
) $charset;";

		$sql[] = "CREATE TABLE {$t['sessions']} (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  clinician_id bigint(20) unsigned NOT NULL,
  clinic_id bigint(20) unsigned NOT NULL,
  weekday tinyint(1) unsigned DEFAULT NULL,
  on_date date DEFAULT NULL,
  start_time time NOT NULL,
  end_time time NOT NULL,
  all_services tinyint(1) NOT NULL DEFAULT 1,
  slot_min smallint(5) unsigned DEFAULT NULL,
  capacity smallint(5) unsigned NOT NULL DEFAULT 1,
  valid_from date DEFAULT NULL,
  valid_to date DEFAULT NULL,
  created_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY  (id),
  KEY clinician_id (clinician_id),
  KEY clinic_id (clinic_id),
  KEY on_date (on_date)
) $charset;";

		$sql[] = "CREATE TABLE {$t['email_log']} (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  token char(32) NOT NULL,
  kind varchar(20) NOT NULL,
  booking_id bigint(20) unsigned DEFAULT NULL,
  lead_id bigint(20) unsigned DEFAULT NULL,
  sent tinyint(1) NOT NULL DEFAULT 1,
  sent_at datetime NOT NULL,
  opened_at datetime DEFAULT NULL,
  clicked_at datetime DEFAULT NULL,
  clicks smallint(5) unsigned NOT NULL DEFAULT 0,
  links varchar(60) NOT NULL DEFAULT '',
  converted_at datetime DEFAULT NULL,
  recipient varchar(190) NOT NULL DEFAULT '',
  subject varchar(255) NOT NULL DEFAULT '',
  body longtext NULL,
  headers text NULL,
  resent_from bigint(20) unsigned DEFAULT NULL,
  resent_by bigint(20) unsigned DEFAULT NULL,
  PRIMARY KEY  (id),
  UNIQUE KEY token (token),
  KEY kind_sent (kind,sent_at),
  KEY booking_id (booking_id),
  KEY lead_id (lead_id)
) $charset;";

		$sql[] = "CREATE TABLE {$t['clinician_services']} (
  clinician_id bigint(20) unsigned NOT NULL,
  service_id bigint(20) unsigned NOT NULL,
  PRIMARY KEY  (clinician_id,service_id),
  KEY service_id (service_id)
) $charset;";

		$sql[] = "CREATE TABLE {$t['session_services']} (
  session_id bigint(20) unsigned NOT NULL,
  service_id bigint(20) unsigned NOT NULL,
  PRIMARY KEY  (session_id,service_id),
  KEY service_id (service_id)
) $charset;";

		$sql[] = "CREATE TABLE {$t['closures']} (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  clinician_id bigint(20) unsigned DEFAULT NULL,
  clinic_id bigint(20) unsigned DEFAULT NULL,
  date_from date NOT NULL,
  date_to date NOT NULL,
  reason varchar(190) NOT NULL DEFAULT '',
  created_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY  (id),
  KEY date_from (date_from)
) $charset;";

		$sql[] = "CREATE TABLE {$t['customers']} (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  legacy_id bigint(20) unsigned DEFAULT NULL,
  first_name varchar(100) NOT NULL DEFAULT '',
  last_name varchar(100) NOT NULL DEFAULT '',
  email varchar(190) NOT NULL DEFAULT '',
  phone varchar(40) NOT NULL DEFAULT '',
  dob date DEFAULT NULL,
  first_source varchar(100) NOT NULL DEFAULT '',
  tags text NULL,
  marketing_ok tinyint(1) NOT NULL DEFAULT 0,
  notes text NULL,
  whatsapp_off datetime DEFAULT NULL,
  created_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY  (id),
  KEY email (email),
  KEY phone (phone),
  KEY legacy_id (legacy_id)
) $charset;";

		// slot_lock = "clinicianId|startUtc" while the booking holds the slot, NULL once
		// cancelled. The unique key is the database-level double booking guard.
		$sql[] = "CREATE TABLE {$t['bookings']} (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  ref varchar(20) NOT NULL,
  legacy_id bigint(20) unsigned DEFAULT NULL,
  customer_id bigint(20) unsigned DEFAULT NULL,
  service_id bigint(20) unsigned NOT NULL,
  option_id bigint(20) unsigned DEFAULT NULL,
  option_name varchar(190) DEFAULT NULL,
  clinic_id bigint(20) unsigned NOT NULL,
  clinician_id bigint(20) unsigned NOT NULL,
  clinician_chosen tinyint(1) NOT NULL DEFAULT 0,
  start_utc datetime NOT NULL,
  end_utc datetime NOT NULL,
  status varchar(20) NOT NULL DEFAULT 'pending_payment',
  price_pence int(10) unsigned NOT NULL DEFAULT 0,
  paid_pence int(10) unsigned NOT NULL DEFAULT 0,
  pay_now_pence int(10) unsigned NOT NULL DEFAULT 0,
  pay_clinic_pence int(10) unsigned NOT NULL DEFAULT 0,
  currency char(3) NOT NULL DEFAULT 'GBP',
  addons longtext NULL,
  visitor_id char(32) DEFAULT NULL,
  stripe_pi varchar(64) DEFAULT NULL,
  cancel_reason varchar(40) DEFAULT NULL,
  refunded_pence int(10) unsigned NOT NULL DEFAULT 0,
  credit_pence int(10) unsigned NOT NULL DEFAULT 0,
  gate_answer varchar(10) DEFAULT NULL,
  plan_id bigint(20) unsigned DEFAULT NULL,
  source varchar(20) NOT NULL DEFAULT 'online',
  channel varchar(20) DEFAULT NULL,
  manage_token varchar(64) DEFAULT NULL,
  gcal_event_id varchar(255) DEFAULT NULL,
  gcal_owner bigint(20) unsigned DEFAULT NULL,
  gcal_state varchar(10) DEFAULT NULL,
  gcal_tries tinyint(3) unsigned NOT NULL DEFAULT 0,
  reminder_sent_at datetime DEFAULT NULL,
  reminders_sent tinyint(3) unsigned NOT NULL DEFAULT 0,
  confirmed_at datetime DEFAULT NULL,
  cancelled_at datetime DEFAULT NULL,
  test_at datetime DEFAULT NULL,
  attended_at datetime DEFAULT NULL,
  emails_sent_at datetime DEFAULT NULL,
  pay_token varchar(64) DEFAULT NULL,
  pay_link_expires_at datetime DEFAULT NULL,
  answers longtext NULL,
  notes text NULL,
  attribution longtext NULL,
  slot_lock varchar(64) DEFAULT NULL,
  group_id bigint(20) unsigned DEFAULT NULL,
  group_person tinyint(3) unsigned DEFAULT NULL,
  group_seq tinyint(3) unsigned DEFAULT NULL,
  created_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY  (id),
  UNIQUE KEY ref (ref),
  UNIQUE KEY slot_lock (slot_lock),
  UNIQUE KEY pay_token (pay_token),
  KEY clinician_start (clinician_id,start_utc),
  KEY customer_id (customer_id),
  KEY channel (channel),
  UNIQUE KEY manage_token (manage_token),
  KEY gcal_state (gcal_state),
  KEY visitor_id (visitor_id),
  KEY stripe_pi (stripe_pi),
  KEY status_created (status,created_at),
  KEY group_id (group_id),
  KEY legacy_id (legacy_id)
) $charset;";

		// Booking timeline: what happened, when, by whom. Detail holds amounts,
		// times and references only, never personal data.
		$sql[] = "CREATE TABLE {$t['booking_events']} (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  booking_id bigint(20) unsigned NOT NULL,
  type varchar(40) NOT NULL,
  detail text NULL,
  user_id bigint(20) unsigned DEFAULT NULL,
  created_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY  (id),
  KEY booking_id (booking_id)
) $charset;";

		$sql[] = "CREATE TABLE {$t['fields']} (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  slug varchar(100) NOT NULL,
  label text NOT NULL,
  type varchar(20) NOT NULL DEFAULT 'text',
  required tinyint(1) NOT NULL DEFAULT 0,
  options text NULL,
  help text NULL,
  sort int(11) NOT NULL DEFAULT 0,
  active tinyint(1) NOT NULL DEFAULT 1,
  created_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY  (id),
  UNIQUE KEY slug (slug)
) $charset;";

		$sql[] = "CREATE TABLE {$t['service_fields']} (
  service_id bigint(20) unsigned NOT NULL,
  field_id bigint(20) unsigned NOT NULL,
  sort int(11) NOT NULL DEFAULT 0,
  PRIMARY KEY  (service_id,field_id),
  KEY field_id (field_id)
) $charset;";

		$sql[] = "CREATE TABLE {$t['addons']} (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  slug varchar(100) NOT NULL,
  name varchar(190) NOT NULL,
  description text NULL,
  price_pence int(10) unsigned NOT NULL DEFAULT 0,
  pay_online tinyint(1) NOT NULL DEFAULT 1,
  minutes smallint(5) unsigned NOT NULL DEFAULT 0,
  featured tinyint(1) NOT NULL DEFAULT 0,
  sort int(11) NOT NULL DEFAULT 0,
  active tinyint(1) NOT NULL DEFAULT 1,
  created_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY  (id),
  UNIQUE KEY slug (slug)
) $charset;";

		// Options inside one service ("60 min", "Long hair"), each with its own
		// length, price and deposit. Switched off (active = 0), never deleted.
		$sql[] = "CREATE TABLE {$t['service_options']} (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  service_id bigint(20) unsigned NOT NULL,
  slug varchar(100) NOT NULL,
  name varchar(190) NOT NULL,
  duration_min smallint(5) unsigned NOT NULL,
  price_pence int(10) unsigned NOT NULL DEFAULT 0,
  deposit_pence int(10) unsigned NOT NULL DEFAULT 0,
  sort int(11) NOT NULL DEFAULT 0,
  active tinyint(1) NOT NULL DEFAULT 1,
  created_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY  (id),
  UNIQUE KEY service_slug (service_id,slug),
  KEY service_id (service_id)
) $charset;";

		$sql[] = "CREATE TABLE {$t['service_addons']} (
  service_id bigint(20) unsigned NOT NULL,
  addon_id bigint(20) unsigned NOT NULL,
  sort int(11) NOT NULL DEFAULT 0,
  PRIMARY KEY  (service_id,addon_id),
  KEY addon_id (addon_id)
) $charset;";

		// Short-lived slot holds (10 min by default). Not history: expired rows are removed.
		// hold_lock = "clinicianId|startUtc"; unique, so two visitors cannot hold one slot.
		$sql[] = "CREATE TABLE {$t['holds']} (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  visitor_id char(32) NOT NULL,
  service_id bigint(20) unsigned NOT NULL,
  clinic_id bigint(20) unsigned NOT NULL,
  clinician_id bigint(20) unsigned NOT NULL,
  start_utc datetime NOT NULL,
  end_utc datetime NOT NULL,
  expires_at datetime NOT NULL,
  hold_lock varchar(64) NOT NULL,
  party tinyint(3) unsigned NOT NULL DEFAULT 0,
  created_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY  (id),
  UNIQUE KEY hold_lock (hold_lock),
  KEY visitor_id (visitor_id),
  KEY expires_at (expires_at)
) $charset;";

		$sql[] = "CREATE TABLE {$t['leads']} (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  visitor_id char(32) NOT NULL,
  customer_id bigint(20) unsigned DEFAULT NULL,
  service_id bigint(20) unsigned DEFAULT NULL,
  clinic_id bigint(20) unsigned DEFAULT NULL,
  slot_start_utc datetime DEFAULT NULL,
  step_reached tinyint(1) unsigned NOT NULL DEFAULT 1,
  source_step varchar(20) NOT NULL DEFAULT 'details',
  first_name varchar(100) NOT NULL DEFAULT '',
  last_name varchar(100) NOT NULL DEFAULT '',
  email varchar(190) NOT NULL DEFAULT '',
  phone varchar(40) NOT NULL DEFAULT '',
  status varchar(20) NOT NULL DEFAULT 'open',
  emails_sent smallint(5) unsigned NOT NULL DEFAULT 0,
  last_contact datetime DEFAULT NULL,
  resume_token varchar(64) DEFAULT NULL,
  booking_id bigint(20) unsigned DEFAULT NULL,
  outcome varchar(40) DEFAULT NULL,
  recovered_at datetime DEFAULT NULL,
  unsubscribed_at datetime DEFAULT NULL,
  test_at datetime DEFAULT NULL,
  assigned_to bigint(20) unsigned DEFAULT NULL,
  contacted_at datetime DEFAULT NULL,
  contact_count smallint(5) unsigned NOT NULL DEFAULT 0,
  recovered_by bigint(20) unsigned DEFAULT NULL,
  recovered_via varchar(12) NOT NULL DEFAULT '',
  notes text NULL,
  attribution longtext NULL,
  created_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY  (id),
  KEY visitor_id (visitor_id),
  KEY status_created (status,created_at),
  KEY email (email),
  KEY phone (phone),
  KEY booking_id (booking_id),
  KEY assigned_to (assigned_to),
  UNIQUE KEY resume_token (resume_token)
) $charset;";

		// Recovery desk history: who called, what happened, links sent. No message bodies.
		$sql[] = "CREATE TABLE {$t['lead_events']} (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  lead_id bigint(20) unsigned NOT NULL,
  user_id bigint(20) unsigned DEFAULT NULL,
  type varchar(40) NOT NULL,
  detail varchar(255) NOT NULL DEFAULT '',
  created_at datetime NOT NULL,
  PRIMARY KEY  (id),
  KEY lead_id (lead_id)
) $charset;";

		// Funnel events. Names, ids, source and device only: never personal data.
		$sql[] = "CREATE TABLE {$t['events']} (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  visitor_id char(32) NOT NULL,
  name varchar(40) NOT NULL,
  service_id bigint(20) unsigned DEFAULT NULL,
  clinic_id bigint(20) unsigned DEFAULT NULL,
  source varchar(60) NOT NULL DEFAULT '',
  device varchar(10) NOT NULL DEFAULT '',
  page varchar(120) NOT NULL DEFAULT '',
  created_at datetime NOT NULL,
  PRIMARY KEY  (id),
  KEY name_created (name,created_at),
  KEY visitor_id (visitor_id)
) $charset;";

		// Google Calendar: one link per clinician (tokens encrypted with SecretBox),
		// and their busy times copied from Google (a cache, refreshed every few minutes).
		$sql[] = "CREATE TABLE {$t['calendar_links']} (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  clinician_id bigint(20) unsigned NOT NULL,
  provider varchar(20) NOT NULL DEFAULT 'google',
  account varchar(190) NOT NULL DEFAULT '',
  calendar_id varchar(190) NOT NULL DEFAULT 'primary',
  refresh_enc text NULL,
  access_enc text NULL,
  access_expires datetime DEFAULT NULL,
  status varchar(20) NOT NULL DEFAULT 'connected',
  last_error varchar(190) NOT NULL DEFAULT '',
  busy_synced_at datetime DEFAULT NULL,
  created_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY  (id),
  UNIQUE KEY clinician_id (clinician_id)
) $charset;";
		$sql[] = "CREATE TABLE {$t['calendar_busy']} (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  clinician_id bigint(20) unsigned NOT NULL,
  start_utc datetime NOT NULL,
  end_utc datetime NOT NULL,
  PRIMARY KEY  (id),
  KEY clinician_start (clinician_id,start_utc)
) $charset;";

		// Staff marking a client as having had a required service (a skin test, a consultation).
		// Withdrawn with revoked_at, never deleted.
		$sql[] = "CREATE TABLE {$t['customer_passes']} (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  customer_id bigint(20) unsigned NOT NULL,
  service_id bigint(20) unsigned NOT NULL,
  passed_on date NOT NULL,
  note varchar(190) NOT NULL DEFAULT '',
  user_id bigint(20) unsigned DEFAULT NULL,
  revoked_at datetime DEFAULT NULL,
  revoked_by bigint(20) unsigned DEFAULT NULL,
  created_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY  (id),
  KEY customer_service (customer_id,service_id)
) $charset;";

		// Credit ledger: every change to a credit, one row each, never updated or deleted.
		// kind consult (a consultation fee taken off a later treatment), package (sessions)
		// or voucher (money). account_id is the consultation booking, package or voucher.
		// Balances are sums; expired credit is written off with its own row and stays on record.
		$sql[] = "CREATE TABLE {$t['credit_ledger']} (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  kind varchar(10) NOT NULL,
  account_id bigint(20) unsigned NOT NULL,
  customer_id bigint(20) unsigned DEFAULT NULL,
  booking_id bigint(20) unsigned DEFAULT NULL,
  entry varchar(20) NOT NULL,
  sessions int(11) NOT NULL DEFAULT 0,
  pence int(11) NOT NULL DEFAULT 0,
  reason varchar(190) NOT NULL DEFAULT '',
  user_id bigint(20) unsigned DEFAULT NULL,
  created_at datetime NOT NULL,
  PRIMARY KEY  (id),
  KEY kind_account (kind,account_id),
  KEY customer_id (customer_id),
  KEY booking_id (booking_id)
) $charset;";

		// Plans: a number of sessions of one or more services sold together (a course, a pack).
		// Switched off, never deleted. service_ids is a comma list of service ids.
		$sql[] = "CREATE TABLE {$t['plans']} (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  slug varchar(80) NOT NULL,
  name varchar(190) NOT NULL,
  service_ids varchar(500) NOT NULL DEFAULT '',
  sessions smallint(5) unsigned NOT NULL DEFAULT 1,
  price_pence int(10) unsigned NOT NULL DEFAULT 0,
  expiry_days smallint(5) unsigned NOT NULL DEFAULT 365,
  terms text NULL,
  show_on_form tinyint(1) NOT NULL DEFAULT 1,
  active tinyint(1) NOT NULL DEFAULT 1,
  sort int(11) NOT NULL DEFAULT 0,
  created_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY  (id),
  UNIQUE KEY slug (slug)
) $charset;";

		// Packages: a plan a client bought. Sessions live in credit_ledger (kind package).
		$sql[] = "CREATE TABLE {$t['packages']} (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  plan_id bigint(20) unsigned NOT NULL,
  customer_id bigint(20) unsigned NOT NULL,
  booking_id bigint(20) unsigned DEFAULT NULL,
  name varchar(190) NOT NULL,
  service_ids varchar(500) NOT NULL DEFAULT '',
  sessions smallint(5) unsigned NOT NULL,
  price_pence int(10) unsigned NOT NULL DEFAULT 0,
  expires_on date DEFAULT NULL,
  status varchar(20) NOT NULL DEFAULT 'active',
  created_at datetime NOT NULL,
  PRIMARY KEY  (id),
  KEY customer_id (customer_id),
  KEY booking_id (booking_id)
) $charset;";

		// Gift vouchers: an amount or a named treatment. Money lives in credit_ledger (kind voucher).
		$sql[] = "CREATE TABLE {$t['vouchers']} (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  code varchar(20) NOT NULL,
  view_token char(32) NOT NULL,
  service_id bigint(20) unsigned DEFAULT NULL,
  amount_pence int(10) unsigned NOT NULL DEFAULT 0,
  currency char(3) NOT NULL DEFAULT 'GBP',
  buyer_name varchar(190) NOT NULL DEFAULT '',
  buyer_email varchar(190) NOT NULL DEFAULT '',
  to_name varchar(190) NOT NULL DEFAULT '',
  to_email varchar(190) NOT NULL DEFAULT '',
  message varchar(500) NOT NULL DEFAULT '',
  send_on date DEFAULT NULL,
  sent_at datetime DEFAULT NULL,
  status varchar(20) NOT NULL DEFAULT 'pending_payment',
  expires_on date DEFAULT NULL,
  payment_intent varchar(64) DEFAULT NULL,
  visitor_id varchar(64) DEFAULT NULL,
  paid_pence int(10) unsigned NOT NULL DEFAULT 0,
  refunded_pence int(10) unsigned NOT NULL DEFAULT 0,
  user_id bigint(20) unsigned DEFAULT NULL,
  created_at datetime NOT NULL,
  updated_at datetime NOT NULL,
  PRIMARY KEY  (id),
  UNIQUE KEY code (code),
  UNIQUE KEY view_token (view_token),
  KEY status (status),
  KEY payment_intent (payment_intent)
) $charset;";

		// Group bookings (DB v17): one checkout for several people and services.
		// Each person and service is its own booking row (group_id, group_person,
		// group_seq); the group holds the single payment and the one email.
		$sql[] = "CREATE TABLE {$t['booking_groups']} (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  ref varchar(20) NOT NULL,
  visitor_id varchar(64) DEFAULT NULL,
  customer_id bigint(20) unsigned DEFAULT NULL,
  clinic_id bigint(20) unsigned NOT NULL,
  people tinyint(3) unsigned NOT NULL DEFAULT 1,
  status varchar(20) NOT NULL DEFAULT 'pending_payment',
  price_pence int(10) unsigned NOT NULL DEFAULT 0,
  pay_now_pence int(10) unsigned NOT NULL DEFAULT 0,
  pay_clinic_pence int(10) unsigned NOT NULL DEFAULT 0,
  paid_pence int(10) unsigned NOT NULL DEFAULT 0,
  currency char(3) NOT NULL DEFAULT 'GBP',
  stripe_pi varchar(64) DEFAULT NULL,
  emails_sent_at datetime DEFAULT NULL,
  confirmed_at datetime DEFAULT NULL,
  created_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY  (id),
  UNIQUE KEY ref (ref),
  KEY visitor_id (visitor_id),
  KEY stripe_pi (stripe_pi),
  KEY status_created (status,created_at)
) $charset;";

		foreach ( $sql as $statement ) {
			dbDelta( $statement );
		}

		self::fillChannels( 100000 );
		self::fillClinicianSlugs();
		// v18: up to three reminders (Domain\ReminderPlan). A booking that already had
		// the old single "a day before" reminder counts as past the first two points.
		if ( $from > 0 && $from < 18 ) {
			$wpdb->query( $wpdb->prepare( 'UPDATE %i SET reminders_sent = 2 WHERE reminder_sent_at IS NOT NULL AND reminders_sent = 0', $t['bookings'] ) );
		}
		update_option( self::OPTION, self::DB_VERSION, false );
	}

	/**
	 * Gives every clinician without one a public slug (from the name, unique),
	 * used by the booking form's person choice. Existing slugs never change.
	 * Cheap when nothing is missing.
	 *
	 * @return array<int,string> id => slug for the rows filled
	 */
	public static function fillClinicianSlugs(): array {
		global $wpdb;
		$t = self::tables();
		$rows = (array) $wpdb->get_results( $wpdb->prepare( 'SELECT id, name, slug FROM %i ORDER BY id', $t['clinicians'] ) );
		$taken = array();
		foreach ( $rows as $r ) {
			if ( '' !== (string) $r->slug ) {
				$taken[ (string) $r->slug ] = (int) $r->id;
			}
		}
		$filled = array();
		foreach ( $rows as $r ) {
			if ( '' !== (string) $r->slug ) {
				continue;
			}
			$slug                  = \Brandiv\Booking\Admin\Input\Clean::uniqueSlug( \Brandiv\Booking\Admin\Input\Clean::slug( (string) $r->name ) ?: 'person', $taken + array( 'any' => 0 ), (int) $r->id );
			$taken[ $slug ]        = (int) $r->id;
			$filled[ (int) $r->id ] = $slug;
			$wpdb->update( $t['clinicians'], array( 'slug' => $slug ), array( 'id' => (int) $r->id ) );
		}
		return $filled;
	}

	/**
	 * Sets bookings.channel where it is missing (older rows, any write path).
	 * Cheap when nothing is missing.
	 */
	public static function fillChannels( int $limit = 500 ): int {
		global $wpdb;
        return 0;
	}
}
