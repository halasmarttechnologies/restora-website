/**
 * How visitors book and what treatments cost. Change it here; every "Book" button, the price
 * lists and Google's data follow.
 */

/**
 * Online booking, on Fresha: it shows the times available, takes the client's details and
 * confirms the appointment. Every "Book" button opens it, and `/book` redirects here (see
 * `next.config.ts`). It is Fresha's short link for Restora's booking page.
 */
export const BOOKING_URL = "https://l.fresha.com/3mzb0wnqg";

/** Restora's WhatsApp line, for questions, packages and corporate enquiries. */
export const WHATSAPP = {
  /** As people read it. */
  display: "+971 55 968 5833",
  /** As wa.me wants it: the international number, digits only. */
  number: "971559685833",
} as const;

/** Opening hours as people read them. Keep in step with `OPENING_TIMES`. */
export const OPENING_HOURS = "Daily, 10am to 12am (midnight)";

/**
 * Opening hours for Google's data, in UAE time, 24-hour clock. "23:59" is how schema.org
 * writes "until midnight".
 */
export const OPENING_TIMES = { opens: "10:00", closes: "23:59" } as const;

/**
 * Prices per person in AED, by length; the same for every treatment. Keep in step with the
 * prices on Fresha, where visitors pay.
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
 * (60/90/120 min at AED 350/540/620) ended on 16 December 2026. Set the same offer on Fresha.
 */
export const OFFER: Offer | null = null;
