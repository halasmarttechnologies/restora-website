import type { VideoAsset } from "@/types/video";

/**
 * Every background video on the site, in one place. Each video lives in its own folder in
 * `public/videos/` with its encoded files and posters; see "Adding or replacing a video" in
 * documentation/architecture/frontend-architecture.md for how to encode them.
 *
 * Files are cached by browsers for 30 days, so a replacement must get a NEW file name.
 */

/** Laptops and desktops. */
const WIDE_SCREEN = "(min-width: 1024px)";
/** The mobile layout held upright: phones, and tablets in portrait. */
const MOBILE_UPRIGHT = "(max-width: 1023px) and (orientation: portrait)";

export const VIDEOS = {
  /**
   * Home page hero. Laptops and desktops get the wide 1080p video. Phones and tablets held
   * upright get their own film, shot upright for the mobile layout: 1080 x 1920, 25 fps,
   * 30 s at CRF 24 (about 1.8 Mbit/s, VMAF 91.8). Anything else (a phone on its side) gets the wide video
   * at 720p. Browsers that ignore `media` take the first file, so 1080p is listed first.
   */
  hero: {
    sources: [
      { src: "/videos/hero/hero-1080p.mp4", media: WIDE_SCREEN },
      { src: "/videos/hero/hero-mobile.mp4", media: MOBILE_UPRIGHT },
      { src: "/videos/hero/hero-720p.mp4" },
    ],
    poster: {
      src: "/videos/hero/hero-poster.webp",
      width: 1920,
      height: 1080,
      variants: [
        {
          media: MOBILE_UPRIGHT,
          src: "/videos/hero/hero-poster-mobile.webp",
          width: 1080,
          height: 1920,
        },
      ],
    },
  },
  /*
   * "you + restora" gallery: portrait clips drawn at most ~560 px wide, so one 720px-wide file
   * each. Shot in 4K and encoded at 25 fps; see `HOME_BRAND_STORY` for their order.
   */
  /** A client in a Restora robe. */
  galleryRobe: {
    sources: [{ src: "/videos/gallery/restora-robe.mp4" }],
    poster: { src: "/videos/gallery/restora-robe-poster.webp", width: 720, height: 1280 },
  },
  /** Leg massage beside a window over the city. */
  galleryCityView: {
    sources: [{ src: "/videos/gallery/leg-massage-city-view.mp4" }],
    poster: { src: "/videos/gallery/leg-massage-city-view-poster.webp", width: 720, height: 1280 },
  },
  /** Side-by-side massages on a terrace above the city. */
  galleryTerrace: {
    sources: [{ src: "/videos/gallery/terrace-massage.mp4" }],
    poster: { src: "/videos/gallery/terrace-massage-poster.webp", width: 720, height: 1280 },
  },
  /** Close-up of hands working along an oiled leg. */
  galleryLegCloseUp: {
    sources: [{ src: "/videos/gallery/leg-massage-close-up.mp4" }],
    poster: { src: "/videos/gallery/leg-massage-close-up-poster.webp", width: 720, height: 1280 },
  },
  /** Back massage. Phone footage, kept at its own 464 x 848 and 30 fps. */
  galleryBackMassage: {
    sources: [{ src: "/videos/gallery/back-massage.mp4" }],
    poster: { src: "/videos/gallery/back-massage-poster.webp", width: 464, height: 848 },
  },
  /** A massage table dressed in a Restora towel. */
  galleryTable: {
    sources: [{ src: "/videos/gallery/restora-table.mp4" }],
    poster: { src: "/videos/gallery/restora-table-poster.webp", width: 720, height: 1280 },
  },
} as const satisfies Record<string, VideoAsset>;
