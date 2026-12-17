/**
 * Everything the booking flow depends on that the business may change: where bookings go,
 * when treatments can start, and what they cost. Change it here; the service pages, the
 * /book page and the WhatsApp message all follow.
 */

/** Restora's WhatsApp line. Bookings arrive here as a ready-to-send message. */
export const WHATSAPP = {
  /** As people read it. */
  display: "+971 55 968 5833",
  /** As wa.me wants it: the international number, digits only. */
  number: "971559685833",
} as const;

/**
 * Bookings are made in UAE time (UTC+4, no daylight saving), wherever the visitor is: a guest
 * booking from London still picks 6 pm in the UAE.
 */
export const UAE_UTC_OFFSET_MINUTES = 4 * 60;

/** Start times, in minutes after midnight: daily from 10am, last booking at midnight. */
export const BOOKING_HOURS = {
  /** First start: 10:00 am. */
  first: 10 * 60,
  /** Last start: midnight at the end of the chosen day. */
  last: 24 * 60,
  /** Minutes between start times. */
  step: 30,
} as const;

/** Opening hours as people read them. Keep in step with `BOOKING_HOURS`. */
export const OPENING_HOURS = "Daily, 10am to 12am (midnight)";

/** A same-day booking must start at least this far ahead, so a therapist can travel. */
export const MIN_NOTICE_MINUTES = 120;

/** How many days can be booked, today included. */
export const BOOKING_DAYS = 30;

/** Most people in one booking, e.g. 2 for a couple. */
export const MAX_GUESTS = 4;

/**
 * Where the treatment takes place. Restora comes to the client, in Dubai. Add an emirate here
 * to offer it: the booking form lists these and the server accepts only these.
 */
export const EMIRATES = ["Dubai"] as const;

export const THERAPIST_PREFERENCES = [
  "No preference",
  "Female therapist",
  "Male therapist",
] as const;

/**
 * Prices per person in AED, by length; the same for every treatment. A length missing here
 * (e.g. 45 min) is quoted by the team on WhatsApp.
 */
export const REGULAR_PRICES: Readonly<Record<number, number>> = { 60: 450, 90: 690, 120: 800 };

/** A limited-time price list, shown with the regular price struck through. */
export interface Offer {
  readonly name: string;
  readonly note: string;
  /** One line for the service pages, e.g. "60-minute massage AED 350 · usually AED 450". */
  readonly summary: string;
  /** Offer price per person in AED, by length. A length missing here costs the regular price. */
  readonly prices: Readonly<Record<number, number>>;
  /**
   * When the offer ends, as a UAE date and time (e.g. "2026-12-21T00:00:00+04:00"). After it,
   * regular prices show without a code change. `null` runs it until removed.
   */
  readonly endsAt: string | null;
}

/**
 * The offer running now, or `null` for regular prices everywhere. The grand opening
 * (60/90/120 min at AED 350/540/620) ended on 16 December 2026.
 */
export const OFFER: Offer | null = null;
