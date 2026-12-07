import type { BrandStoryProps } from "@/components/brand-story";
import type { EditorialProps } from "@/components/editorial";
import type { FeatureBannerProps } from "@/components/feature-banner";
import type { HeroProps } from "@/components/hero";
import { ICONS, PHOTOS } from "@/constants/photos";
import { SITE_NAME } from "@/constants/site";
import { VIDEOS } from "@/constants/videos";

// Placeholder copy — to be replaced with approved brand copy.
export const HOME_HERO: HeroProps = {
  eyebrow: "At-home massage across the UAE",
  heading: "Considered treatments for body and mind, delivered with quiet precision.",
  action: { label: "Discover services", href: "/services" },
  video: VIDEOS.hero,
};

export const HOME_FEATURE_BANNER: FeatureBannerProps = {
  heading: "the signature ritual",
  body: "Ninety unhurried minutes of warm oil, long flowing strokes and focused pressure, shaped around how you feel on the day and finished with quiet time to rest.",
  action: { label: "Book the ritual", href: "/book" },
  imageSrc: PHOTOS.signatureRestora.src,
};

/** Photographs come from the shared library in `constants/photos.ts`. */
export const HOME_EDITORIAL: EditorialProps = {
  carousel: {
    heading: "Treatment add-ons",
    imageSrc: PHOTOS.warmOil.src,
    slides: [
      {
        name: "Hot Stone",
        description: "Warm basalt stones to melt deep tension",
        imageSrc: ICONS.swedishRelaxation.src,
        action: { label: "Add to booking", href: "/book" },
      },
      {
        name: "Back Focus",
        description: "Extra time for back, neck and shoulders",
        imageSrc: ICONS.deepTissue.src,
        action: { label: "Add to booking", href: "/book" },
      },
      {
        name: "Recovery Stretch",
        description: "Assisted stretching to close your session",
        imageSrc: ICONS.sportsRecovery.src,
        action: { label: "Add to booking", href: "/book" },
      },
    ],
  },
  stories: [
    {
      heading: "the gift of rest",
      body: `Give someone an hour that is entirely their own. ${SITE_NAME} gift cards cover any treatment and arrive beautifully presented, ready to give or to send.`,
      imageSrc: PHOTOS.towel.src,
      action: { label: "Buy a gift card", href: "/contact" },
    },
    {
      heading: "your first visit",
      body: "Every first appointment begins with a short consultation, so your therapist can tailor pressure, focus and pace to you. Arrive a little early and leave the rest to us.",
      imageSrc: PHOTOS.headAndFace.src,
      action: { label: "Learn more", href: "/about" },
    },
  ],
};

/** Gallery photographs come from the shared library in `constants/photos.ts`. */
export const HOME_BRAND_STORY: BrandStoryProps = {
  gallery: {
    heading: `you + ${SITE_NAME}`,
    action: { label: "Find us on social", href: "https://www.instagram.com/" },
    // Videos and photos alternate, opening and closing on a video.
    items: [
      { type: "video", video: VIDEOS.galleryRobe, alt: "A woman wearing a white Restora robe" },
      {
        type: "image",
        src: PHOTOS.deepTissue.src,
        alt: "A therapist working along a client's back with their forearm",
      },
      {
        type: "video",
        video: VIDEOS.galleryCityView,
        alt: "A therapist massaging a client's legs beside a window over the city",
      },
      {
        type: "image",
        src: PHOTOS.towel.src,
        alt: "A folded Restora towel with the name embroidered in black",
      },
      {
        type: "video",
        video: VIDEOS.galleryTerrace,
        alt: "Therapists giving massages side by side on a terrace above the city",
      },
      {
        type: "image",
        src: PHOTOS.reflexology.src,
        alt: "Close-up of a foot massage, thumbs pressing into the sole",
      },
      {
        type: "video",
        video: VIDEOS.galleryLegCloseUp,
        alt: "Close-up of a therapist's hands working along an oiled leg",
      },
      {
        type: "image",
        src: PHOTOS.sportsRecovery.src,
        alt: "A therapist guiding a client through an assisted stretch",
      },
      {
        type: "video",
        video: VIDEOS.galleryCityView,
        alt: "A therapist massaging a client's legs beside a window over the city",
      },
      {
        type: "image",
        src: PHOTOS.handsAndWrists.src,
        alt: "A therapist massaging a client's hands over a Restora towel",
      },
      {
        type: "video",
        video: VIDEOS.galleryTable,
        alt: "A massage table dressed in a Restora towel",
      },
    ],
  },
  values: {
    heading: "Our values",
    statement:
      "To RESTORE, RELAX, and RENEW the body you live in every day, with care that keeps working long after you leave.",
    action: { label: "Our values", href: "/about" },
    items: [
      {
        title: "our approach",
        body: "Every treatment starts with listening. Pressure, pace and focus are shaped around you, never a script.",
      },
      {
        title: "our therapists",
        body: "Experienced therapists, trained to one consistent standard of care across every treatment.",
      },
      {
        title: "sustainability",
        body: "Plant-based oils, refillable bottles and freshly laundered linens, chosen to be gentle on skin and on the planet.",
      },
    ],
    imageSrc: PHOTOS.prenatal.src,
  },
  milestone: {
    heading: "make time for you",
    action: { label: "Plan your visit", href: "/book" },
    imageSrc: PHOTOS.swedishRelaxation.src,
  },
};
