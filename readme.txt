=== Slotly Booking ===
Contributors: brandivlabsllc
Tags: booking, appointments, scheduling, booking calendar, appointment booking
Requires at least: 6.4
Tested up to: 7.2
Requires PHP: 8.1
Stable tag: 1.0.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Appointment booking for clinics, salons and studios: a fast booking form, booking calendar, staff schedules and email reminders.

== Description ==

**Slotly Booking is a free appointment booking plugin for clinics, salons, studios and anyone who sells time.** Clients choose a service, pick a time from your live booking calendar, add their details and get a confirmation email. You see every booking in a calm, simple admin.

It is built for phones first, because that is where most people book. The booking form loads fast, never jumps around, and takes clients from "I need an appointment" to "You're booked" in four short steps.

= A booking form people finish =

* **Four clear steps:** service, time, details, confirmation. A progress tracker shows where they are.
* **Services under categories,** with prices, lengths and descriptions. The ones people book most show first as Popular.
* **A booking calendar that only shows free times.** The soonest times come first, with a month view for planning ahead.
* **A short hold on the chosen time** while the client types their details, so two people never book the same slot.
* **Your own questions** on the details step, and add-ons with their own prices.
* **Manage my booking:** every confirmation email has a private link where the client can see, move or cancel their appointment within your rules.
* **Add to calendar** links (Apple, Google, Outlook) on the thank-you page.

= Scheduling that matches how you work =

* **Staff (clinicians, stylists, therapists or instructors)** with their own services, profiles and weekly schedule.
* **A rota and schedule editor:** weekly sessions, one-off sessions and closed days.
* **Choose who they see:** let clients pick a person, or book whoever is free.
* **Service options:** one service in several lengths or styles, each with its own price.
* **Booking rules:** minimum notice, how far ahead people can book, time slot steps and cancellation notice.
* **Double booking protection:** every booking is checked again on the server, under a lock, at the moment it is saved.

= A calm admin =

* **Today:** the day's appointments at a glance, with arrivals and changes.
* **Bookings:** search, filter, open any booking, mark it attended, move it or cancel it, and see its full history.
* **Phone bookings:** add a booking for a client who calls.
* **Customers:** every client with their bookings and a private staff note.
* **Services, Clinicians and Schedule** editors, plus a first-run **Setup guide** that walks you through it in a few minutes.
* **Starter service lists** for clinics, dental, med spa, physio, therapy, salons, spas, fitness, tutoring, photography and consulting, so you start with something real.
* **Your words:** choose your type of business and the admin says "stylist" or "client" instead of "clinician" or "patient".

= Emails that just work =

* Confirmation, reminder, change and cancellation emails, sent through WordPress (wp_mail), so they use whatever mail setup your site already has.
* Edit the subject, heading and text of each email, add your logo and footer, and send yourself a test.
* A sent-email log with a copy of every message.

= Works with your site =

* **Booking form block** for the block editor.
* **Elementor, Divi and WPBakery** elements.
* **Shortcode:** `[bdvb_booking]`, with options for a service, category, location or booking style. For example `[bdvb_booking service="consultation"]` opens straight on that service's times.
* Your brand colours and logo on the form, with a live preview.

= Private by design =

Slotly Booking does not call any outside service. It sends no data to us or anyone else, loads no fonts or scripts from other sites, sets no tracking cookies and adds no tracking to your emails. Your bookings stay in your own WordPress database.

= Want more? =

[Slotly](https://tryslotly.co/pricing?ref=lite) is the full version, made by the same team. It adds online payments and deposits with Stripe, payment links, two-way Google Calendar sync, a clinic finder with maps, a recovery desk for unfinished bookings, WhatsApp and SMS alerts, courses, packs and gift vouchers, reports and data tools, and white label for agencies. Slotly Booking stays free and fully usable on its own: there are no time limits, no booking limits and nothing locked.

== Installation ==

1. In your WordPress admin, go to Plugins › Add New, search for "Slotly Booking" and click Install, then Activate.
2. Open **Slotly Booking** in the admin menu. The Setup guide opens on its own.
3. Choose your type of business, add your location, your services (or start from a ready-made list) and your staff with their schedule.
4. Let the Setup guide make a "Book an appointment" page, or add the **Booking form** block or the `[bdvb_booking]` shortcode to any page.
5. Make a test booking. You will see it under **Today** and **Bookings**.

== Frequently Asked Questions ==

= Is Slotly Booking really free? =

Yes. It is free and open source (GPLv2 or later), with unlimited bookings, services and staff. Nothing in it is locked or time-limited.

= How do clients pay? =

In Slotly Booking, clients pay at your clinic, salon or studio. Prices show on the form and in the emails. Online payments, deposits and payment links (with Stripe) are part of the full Slotly plugin.

= Can I take bookings for more than one location? =

Yes. Add as many locations as you need, each with its own staff and schedule, and clients choose one on the form. A clinic finder page with maps is part of Slotly.

= Does it sync with Google Calendar? =

Not in Slotly Booking. Two-way Google Calendar sync is part of Slotly. Clients can still add their appointment to their own calendar from the thank-you page.

= Does it work with my page builder? =

Yes. There is a Booking form block for the block editor, elements for Elementor, Divi and WPBakery, and a shortcode for everything else.

= Will emails reach my clients? =

Emails go through WordPress's own mail function, so they use your site's mail setup. If your host is unreliable with email, an SMTP plugin will help. Each email can be turned off or reworded.

= How does it stop double bookings? =

When a client picks a time, it is held for them for a few minutes. When they book, the server checks the time again under a lock for that staff member, so two bookings can never overlap, even if two people press Book at the same moment.

= What happens if I move up to Slotly? =

Install and switch on Slotly. It uses the same bookings, customers, services and settings, so everything is there straight away. Slotly switches Slotly Booking off when you switch it on, and you can then delete Slotly Booking. Your data stays as it is.

= What happens to my data if I delete the plugin? =

It is kept, so you can come back without losing anything. If you want it removed, tick "Remove all booking data when Slotly Booking is deleted" under Settings › Data on uninstall before you delete the plugin.

= Is it accessible? =

The booking form works with a keyboard and screen readers, has clear focus states and labels, and respects reduced motion settings.

== External services ==

None. Slotly Booking does not contact any outside service: it makes no requests to other servers, loads no remote scripts, styles, fonts or images, and has no update checker, licence check or usage tracking. Two kinds of plain links are shown, and are only followed if a person clicks them: "Get directions" (opens Google Maps with your location's address) and "Add to calendar" (opens Google Calendar or Outlook on the web with the appointment details). Google's terms: https://policies.google.com/terms and privacy policy: https://policies.google.com/privacy. Microsoft's terms: https://www.microsoft.com/servicesagreement and privacy statement: https://privacy.microsoft.com/privacystatement.

== Source code ==

The JavaScript and CSS in `assets/dist` are shipped readable, not minified, so you can read them as they are. The booking form and admin are built with Preact (MIT licence, https://github.com/preactjs/preact). Preact arrives already compressed from its own npm package, and its readable source is in that repository.

== Screenshots ==

1. The booking form on a phone: choose a time from the soonest free slots or the month calendar.
2. Today: the day's appointments at a glance.
3. Bookings: search, filter and act on every booking.
4. The Services editor: prices, lengths, descriptions, questions and add-ons.
5. Schedule: each person's weekly sessions and closed days.
6. The Setup guide: ready to take bookings in a few minutes.

== Changelog ==

= 1.0.0 =
* First release on WordPress.org: booking form, booking calendar, staff and schedules, email confirmations and reminders, Manage my booking, admin Today, Bookings, Customers, Services, Clinicians, Schedule, Emails and Settings, block, shortcode and page builder elements.

== Upgrade Notice ==

= 1.0.0 =
First release.
