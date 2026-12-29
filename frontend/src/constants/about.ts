import type { AboutProps } from "@/components/about";
import { BOOKING_URL } from "@/constants/booking";
import { PHOTOS } from "@/constants/photos";
import { FEATURED_SERVICES, SERVICES } from "@/constants/services";
import { SITE_NAME } from "@/constants/site";

/** Approved brand copy; photographs come from the shared library in `constants/photos.ts`. */
export const ABOUT_CONTENT: AboutProps = {
  hero: {
    heading: "Luxury mobile massage for men and women.",
    action: { label: "Book now", href: BOOKING_URL },
    imageSrc: PHOTOS.signatureRestora.src,
  },
  founderNote: {
    heading: "Who we are",
    quote: `${SITE_NAME} is a massage and bodywork brand built around the way people live today. A spa visit usually means traffic, parking and a waiting room. We remove those steps. Our therapists visit villas, townhouses, penthouses and hotel suites. They arrive with a professional table, fresh linens and Salt&Mūd products. When your session ends, you are already home.`,
    signOff: `The ${SITE_NAME} team`,
  },
  offering: {
    heading: "our treatments",
    body: "Choose from six treatments, each with a clear purpose.",
    action: { label: "The menu", href: "/services" },
    // Every treatment on the menu, so names and links stay in sync.
    links: SERVICES.map(({ name, href }) => ({ label: name, href })),
    imageSrc: PHOTOS.swedishRelaxation.src,
  },
  services: FEATURED_SERVICES,
  statement: {
    heading: "Our name reflects our purpose: to help you RESTORE, RELAX and RENEW.",
    imageSrc: PHOTOS.deepTissue.src,
  },
  philosophy: {
    heading: "what makes the experience different",
    body: "A good massage involves more than pressure. The setting, the preparation and the attention to your needs also shape how you feel.",
    items: [
      {
        title: "we listen first",
        body: "Every body carries a different day. Tell us where you feel tight, how much pressure you enjoy and which areas to avoid. Your therapist then shapes the session around you.",
      },
      {
        title: "we bring the spa to you",
        body: "You do not need to prepare equipment. Just choose a quiet spot with enough room for a massage table. Your luxury mobile massage turns that corner into a calm retreat.",
      },
      {
        title: "we respect your space",
        body: "Your home is personal. We aim to keep every visit calm, neat and discreet, from arrival to goodbye.",
      },
      {
        title: "we fit your schedule",
        body: "Early starts and late finishes are part of modern life. You can book daily from 10 am, with the last booking at midnight.",
      },
    ],
    imageSrc: PHOTOS.reflexology.src,
  },
  techniques: {
    heading: "how your visit works",
    body: "Five-star care should feel simple.",
    techniques: [
      {
        name: "Book",
        description:
          "Send us your treatment, session length, location and preferred time. You can choose 60, 90 or 120 minutes.",
        imageSrc: PHOTOS.towel.src,
      },
      {
        name: "Relax",
        description: "Your therapist arrives with the essentials and sets up your space.",
        imageSrc: PHOTOS.headAndFace.src,
      },
      {
        name: "Restore",
        description:
          "Settle in and enjoy your session. Afterwards, rest, drink some water and keep your evening easy.",
        imageSrc: PHOTOS.legsAndFeet.src,
      },
    ],
  },
  promise: {
    heading: "Our promise",
    claims: [
      "professional table",
      "fresh linens",
      "Salt&Mūd products",
      "men and women welcome",
      "daily from 10 am to midnight",
    ],
    action: { label: "Book now", href: BOOKING_URL },
    imageSrc: PHOTOS.handsAndWrists.src,
  },
};
