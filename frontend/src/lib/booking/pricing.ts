import { OFFER, REGULAR_PRICES } from "@/constants/booking";
import { LOCALE } from "@/i18n";

/** The price of a booking: one length of treatment for a number of people. */
export interface Quote {
  /** What each person pays (the offer price while it runs). */
  readonly perPerson: number;
  /** The usual price per person. */
  readonly regularPerPerson: number;
  readonly guests: number;
  readonly total: number;
  readonly regularTotal: number;
  /** How much the offer saves on the whole booking (0 without an offer). */
  readonly saving: number;
  /** Whether the offer price applies. */
  readonly offer: boolean;
}

type Offer = Pick<typeof OFFER, "prices" | "endsAt">;

/**
 * Whether the offer runs at `now`. With no end date it always does. `now` is `null` before
 * the browser has read the clock (pages are pre-built); the offer is assumed to run until then.
 */
export function isOfferActive(now: Date | null, offer: Offer = OFFER): boolean {
  if (!offer.endsAt || !now) return true;
  return now.getTime() < Date.parse(offer.endsAt);
}

/** The price of `minutes` for `guests` people, or `null` if that length has no listed price. */
export function quote(
  minutes: number,
  guests: number,
  now: Date | null,
  offer: Offer = OFFER,
): Quote | null {
  const regular = REGULAR_PRICES[minutes];
  if (regular === undefined) return null;

  const offerPrice = isOfferActive(now, offer) ? offer.prices[minutes] : undefined;
  const perPerson = offerPrice ?? regular;
  return {
    perPerson,
    regularPerPerson: regular,
    guests,
    total: perPerson * guests,
    regularTotal: regular * guests,
    saving: (regular - perPerson) * guests,
    offer: offerPrice !== undefined,
  };
}

const NUMBER = new Intl.NumberFormat(LOCALE);

/** "AED 1,380". */
export function formatAed(amount: number): string {
  return `AED ${NUMBER.format(amount)}`;
}
