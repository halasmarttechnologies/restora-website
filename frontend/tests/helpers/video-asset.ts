import type { VideoAsset } from "@/types/video";

/** Media query used by the test fixtures for the tall (phone) crop. */
export const TALL = "(max-aspect-ratio: 3/5)";

/** A video with a wide file, a tall phone file and a fallback, plus a phone poster crop. */
export function videoAsset(name = "clip"): VideoAsset {
  return {
    sources: [
      { src: `/videos/${name}/${name}-1080p.mp4`, media: "(min-width: 1024px)" },
      { src: `/videos/${name}/${name}-portrait.mp4`, media: TALL },
      { src: `/videos/${name}/${name}-720p.mp4` },
    ],
    poster: {
      src: `/videos/${name}/${name}-poster.webp`,
      width: 1920,
      height: 1080,
      variants: [
        {
          media: TALL,
          src: `/videos/${name}/${name}-poster-portrait.webp`,
          width: 608,
          height: 1080,
        },
      ],
    },
  };
}
