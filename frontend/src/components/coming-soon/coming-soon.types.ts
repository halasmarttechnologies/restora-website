export interface OfferPrice {
  readonly minutes: number;
  /** Opening price in AED. */
  readonly price: number;
  /** Usual price in AED, shown struck through. */
  readonly was: number;
}

export interface OpeningOfferProps {
  /** e.g. "Grand opening · First 2 weeks only"; labels the section. */
  readonly heading: string;
  /** Large two-line headline, e.g. ["60 min massage", "AED 350"]. */
  readonly headline: readonly [string, string];
  readonly note: string;
  readonly prices: readonly OfferPrice[];
  readonly footnote: string;
}

export interface TreatmentGridProps {
  readonly heading: string;
  readonly items: readonly { readonly name: string; readonly description: string }[];
}

export interface BookingDetailsProps {
  readonly whatsapp: { readonly label: string; readonly number: string; readonly href: string };
  readonly online: { readonly label: string; readonly value: string };
  readonly hoursLabel: string;
  readonly hours: readonly string[];
  readonly validity: string;
  readonly partner: { readonly label: string; readonly name: string };
}

export interface CountdownProps {
  /** ISO date-time with time zone, e.g. "2026-12-03T09:00:00+04:00". */
  readonly target: string;
}

export interface ComingSoonProps {
  /** The page's `<h1>`, e.g. "Under Development". */
  readonly heading: string;
  readonly intro: string;
  readonly launchAt: string;
  readonly brand: { readonly tagline: string; readonly description: string };
  readonly offer: OpeningOfferProps;
  readonly treatments: TreatmentGridProps;
  readonly contact: BookingDetailsProps;
}
