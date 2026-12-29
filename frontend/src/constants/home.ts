import type { BrandStoryProps } from "@/components/brand-story";
import type { EditorialProps } from "@/components/editorial";
import type { FeatureBannerProps } from "@/components/feature-banner";
import type { HeroProps } from "@/components/hero";
import type { MilestoneBannerProps } from "@/components/milestone-banner";
import { BOOKING_URL } from "@/constants/booking";
import { PHOTOS } from "@/constants/photos";
import { SITE_NAME } from "@/constants/site";
import { INSTAGRAM } from "@/constants/social";
import { VIDEOS } from "@/constants/videos";

/** Approved brand copy. */
export const HOME_HERO: HeroProps = {
  eyebrow: "Premium home massage in Dubai",
  heading: "Luxury Massage in Dubai, Delivered to Your Door",
  action: { label: "Explore the treatments", href: "/services" },
  video: VIDEOS.hero,
};

export const HOME_FEATURE_BANNER: FeatureBannerProps = {
  heading: "experience luxury home massage in dubai",
  body: "Travelling to a spa or wellness centre can take time away from your schedule. Restora offers a convenient alternative by bringing a luxury spa experience directly to your home.",
  action: { label: "Book your session", href: BOOKING_URL },
  imageSrc: PHOTOS.signatureRestora.src,
};

/** Photographs come from the shared library in `constants/photos.ts`. */
export const HOME_EDITORIAL: EditorialProps = {
  carousel: {
    heading: "Other treatments",
    imageSrc: PHOTOS.legsAndFeet.src,
    slides: [
      {
        name: "Prenatal",
        description: "A gentle, carefully positioned session for expecting mothers",
        imageSrc: PHOTOS.prenatal.src,
        action: { label: "View treatment", href: "/services/prenatal" },
      },
      {
        name: "Signature Restora",
        description: "A blend of deep tissue and relaxation techniques, tailored to your body",
        imageSrc: PHOTOS.signatureRestora.src,
        action: { label: "View treatment", href: "/services/signature-restora" },
      },
      {
        name: "Reflexology",
        description: "Pressure-point work on the feet, hands and ears to release tension",
        imageSrc: PHOTOS.reflexology.src,
        action: { label: "View treatment", href: "/services/reflexology" },
      },
    ],
  },
  stories: [
    {
      heading: "relax, recharge and restore your wellbeing",
      body: "Busy schedules, long working hours and everyday responsibilities can make it difficult to find time for yourself. A relaxation massage in Dubai offers an opportunity to step away from daily activities and enjoy some personal time.",
      imageSrc: PHOTOS.towel.src,
      action: { label: "Choose your treatment", href: "/services" },
    },
    {
      heading: "professional massage services at your doorstep",
      body: "Instead of planning a trip to a spa, you can book a preferred treatment and arrange an appointment at your location. Our mobile massage services are available for apartments, villas, townhouses and penthouses.",
      imageSrc: PHOTOS.headAndFace.src,
      action: { label: "Arrange your appointment", href: BOOKING_URL },
    },
  ],
};

/** Gallery photographs come from the shared library in `constants/photos.ts`. */
export const HOME_BRAND_STORY: BrandStoryProps = {
  gallery: {
    heading: `you + ${SITE_NAME}`,
    action: { label: "Find us on social", href: INSTAGRAM.url },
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
    heading: "Why choose Restora",
    statement:
      "Choosing a massage service involves more than selecting a treatment. Comfort, convenience and the overall experience also matter.",
    action: { label: "About Restora", href: "/about" },
    items: [
      {
        title: "convenience at your doorstep",
        body: "Enjoy massage services without travelling across Dubai. Restora brings the experience to your preferred location, subject to availability.",
      },
      {
        title: "personalised treatment options",
        body: "Different people have different relaxation preferences. Our range of treatments allows you to select an experience that suits your needs and comfort level.",
      },
      {
        title: "flexible session durations",
        body: "Choose from 60-, 90- or 120-minute sessions depending on the treatment and your preferred experience.",
      },
      {
        title: "comfort and privacy",
        body: "Enjoy your massage in a familiar environment where you can relax without the distractions of travelling or visiting a busy location.",
      },
      {
        title: "options for men and women",
        body: "Restora provides massage and wellness options for both men and women, with different treatments available to suit individual preferences.",
      },
    ],
    imageSrc: PHOTOS.legsAndFeet.src,
  },
};

/** The wide photo banner that closes the home page, above the footer. */
export const HOME_MILESTONE: MilestoneBannerProps = {
  heading: "make relaxation part of your routine",
  action: { label: "Book your session today", href: BOOKING_URL },
  imageSrc: PHOTOS.swedishRelaxation.src,
};
