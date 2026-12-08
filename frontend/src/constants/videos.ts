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
   * Home page hero: one film, cut for the shape of the screen and trimmed to start 5 s in. It was shot upright, so
   * phones and tablets held upright get it whole (1080 x 1920). Wider screens get a 16:9
   * band taken from the middle of the same frame (1920 x 1080, and 1280 x 720 for anything
   * in between, such as a phone on its side) — a crop, because there is no wider footage of
   * this take. All of it is 25 fps. Browsers that ignore `media` take the first file, so the
   * wide one, which suits any landscape screen, is listed first.
   */
  hero: {
    sources: [
      { src: "/videos/hero/hero-wide-1080p-v2.mp4", media: WIDE_SCREEN },
      { src: "/videos/hero/hero-mobile-v2.mp4", media: MOBILE_UPRIGHT },
      { src: "/videos/hero/hero-wide-720p-v2.mp4" },
    ],
    poster: {
      src: "/videos/hero/hero-poster-wide-v2.webp",
      width: 1920,
      height: 1080,
      variants: [
        {
          media: MOBILE_UPRIGHT,
          src: "/videos/hero/hero-poster-mobile-v2.webp",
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
  /** A massage table dressed in a Restora towel. */
  galleryTable: {
    sources: [{ src: "/videos/gallery/restora-table.mp4" }],
    poster: { src: "/videos/gallery/restora-table-poster.webp", width: 720, height: 1280 },
  },
} as const satisfies Record<string, VideoAsset>;
