import type { ServicePageProps } from "@/components/service-page";
import { HOME_BRAND_STORY } from "@/constants/home";
import { PHOTOS } from "@/constants/photos";

/**
 * Content that is the same on every service page. Change it here once and all six pages
 * update. Per-service content lives in each service's own file (e.g. `deep-tissue.ts`).
 *
 * Placeholder copy; photographs come from the shared library in `constants/photos.ts`.
 */
export const SERVICE_PAGE_SHARED = {
  /** Section headings. */
  headings: {
    outcomes: "how you'll feel",
    details: "good to know",
    pairings: "pairs well with",
    reviews: "reviews",
  },
  gallery: { ...HOME_BRAND_STORY.gallery, heading: "felt by you" },
  /** "What's included" checklist in every service hero. */
  included: [
    "A short consultation first",
    "A professional massage table",
    "Fresh linens and warm, plant-based oils",
    "Salt&Mūd products",
  ],
  steps: {
    heading: "your session",
    items: [
      {
        title: "Consultation",
        body: "A few minutes to talk through how you feel, any areas to focus on and the pressure you like.",
      },
      {
        title: "Settle in",
        body: "Warm linens, soft lighting and quiet. Your therapist leaves the room while you get comfortable.",
      },
      {
        title: "Your treatment",
        body: "Unhurried, focused work shaped around you. Ask for lighter or firmer pressure at any time.",
      },
      {
        title: "Time to rest",
        body: "A few quiet minutes before you get up, with water or tea, so you leave feeling grounded.",
      },
    ],
  },
  aftercare: {
    heading: "aftercare",
    items: [
      {
        title: "Stand up slowly",
        body: "You may feel a little lightheaded. Drink water and eat something light.",
      },
      {
        title: "Keep the day easy",
        body: "Skip hard exercise for the rest of the day. Gentle stretching and a warm shower can help your muscles settle.",
      },
      {
        title: "Speak to a doctor if needed",
        body: "Contact your doctor if pain feels severe, keeps getting worse or comes with swelling, numbness or unusual bruising.",
      },
    ],
  },
  gift: {
    heading: "give the gift of rest",
    body: "Gift cards cover any treatment on our menu and arrive beautifully presented, ready to give or to send.",
    action: { label: "Buy a gift card", href: "/contact" },
    imageSrc: PHOTOS.towel.src,
  },
  /**
   * Photos for the split rows, used in this order. Each page skips its own hero photo, so the
   * same picture never appears twice in a row (see `createServicePage`).
   */
  photos: [
    PHOTOS.headAndFace.src,
    PHOTOS.legsAndFeet.src,
    PHOTOS.signatureRestora.src,
    PHOTOS.handsAndWrists.src,
    PHOTOS.sportsRecovery.src,
    PHOTOS.reflexology.src,
  ],
} as const satisfies Pick<
  ServicePageProps,
  "gallery" | "included" | "steps" | "aftercare" | "gift"
> & {
  headings: Record<string, string>;
  photos: readonly string[];
};
