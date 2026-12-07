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
/** Phones held upright: narrow and tall, where only the centre of a wide video is visible. */
const TALL_SCREEN = "(max-width: 1023px) and (max-aspect-ratio: 3/5)";

export const VIDEOS = {
  /**
   * Home page hero. Wide screens get 1080p; upright phones a 9:16 centre crop (what they would
   * see of the wide video anyway, at a fraction of the size); everything else 720p. Browsers
   * that ignore `media` take the first file, so the safe 1080p one is listed first.
   */
  hero: {
    sources: [
      { src: "/videos/hero/hero-1080p.mp4", media: WIDE_SCREEN },
      { src: "/videos/hero/hero-portrait.mp4", media: TALL_SCREEN },
      { src: "/videos/hero/hero-720p.mp4" },
    ],
    poster: {
      src: "/videos/hero/hero-poster.webp",
      width: 1920,
      height: 1080,
      variants: [
        {
          media: TALL_SCREEN,
          src: "/videos/hero/hero-poster-portrait.webp",
          width: 608,
          height: 1080,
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
