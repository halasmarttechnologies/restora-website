import type { ComingSoonProps } from "@/components/coming-soon";
import { WHATSAPP } from "@/constants/booking";
import { SERVICES } from "@/constants/services";

/**
 * The "Under Development" page shown to customers while the site is being finished (see
 * `src/proxy.ts`). Copy taken from the grand-opening flyer; update the dates and prices here.
 */
/** Text under the preview image when the link is shared while coming-soon mode is on. */
export const COMING_SOON_SHARE_DESCRIPTION =
  "Our new website is almost ready. Grand opening: 60 min massage AED 350 (usually AED 450). Book on WhatsApp.";

export const COMING_SOON: ComingSoonProps = {
  heading: "Under Development",
  intro: "Our new website is almost ready. Until then, book your treatment on WhatsApp.",
  // Countdown target: two days from 30 November 2026, 20:00 UAE time (+04:00).
  launchAt: "2026-12-02T20:00:00+04:00",
  brand: {
    tagline: "Massage & Bodywork",
    description:
      "Luxury wellness, delivered to your door. Your space, your time, your restoration, wherever you are.",
  },
  offer: {
    heading: "Grand opening · First 2 weeks only",
    headline: ["60 min massage", "AED 350"],
    note: "Usually AED 450. Save 22% on every duration.",
    prices: [
      { minutes: 60, price: 350, was: 450 },
      { minutes: 90, price: 540, was: 690 },
      { minutes: 120, price: 620, was: 800 },
    ],
    footnote: "Prices in AED · same price for every treatment",
  },
  treatments: {
    heading: "Treatments",
    items: SERVICES.map(({ name, description }) => ({ name, description })),
  },
  contact: {
    whatsapp: {
      label: "Book on WhatsApp",
      number: WHATSAPP.display,
      href: `https://wa.me/${WHATSAPP.number}`,
    },
    online: { label: "Online", value: "restora.ae" },
    hoursLabel: "Hours",
    hours: ["Daily from 9am", "Last booking 12am (midnight)"],
    // NOTE: these dates have passed; update them for the current offer.
    validity: "Offer valid 5 – 18 Nov 2026",
    partner: { label: "Every session uses", name: "Salt&Mūd" },
  },
};
