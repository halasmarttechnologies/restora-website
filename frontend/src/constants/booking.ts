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

/** Start times, in minutes after midnight. From the flyer: daily from 9am, last booking 12am. */
export const BOOKING_HOURS = {
  /** First start: 9:00 am. */
  first: 9 * 60,
  /** Last start: midnight at the end of the chosen day. */
  last: 24 * 60,
  /** Minutes between start times. */
  step: 30,
} as const;

/** A same-day booking must start at least this far ahead, so a therapist can travel. */
export const MIN_NOTICE_MINUTES = 120;

/** How many days can be booked, today included. */
export const BOOKING_DAYS = 30;

/** Most people in one booking, e.g. 2 for a couple. */
export const MAX_GUESTS = 4;

/** Where the treatment takes place: Restora comes to the client, anywhere in the UAE. */
export const EMIRATES = [
  "Dubai",
  "Abu Dhabi",
  "Sharjah",
  "Ajman",
  "Umm Al Quwain",
  "Ras Al Khaimah",
  "Fujairah",
] as const;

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

/** A limited-time price list shown with the regular price struck through. */
export const OFFER = {
  name: "Grand opening",
  note: "First 2 weeks only",
  /** e.g. "60-minute massage, AED 350 · usually AED 450 · save 22% on every duration". */
  summary: "60-minute massage AED 350 · usually AED 450 · save 22% on every duration",
  prices: { 60: 350, 90: 540, 120: 620 } as Readonly<Record<number, number>>,
  /**
   * When the offer ends, as a UAE date and time (e.g. "2026-12-21T00:00:00+04:00"). After it,
   * regular prices show everywhere without a code change. `null` runs it until removed.
   */
  endsAt: null as string | null,
} as const;
