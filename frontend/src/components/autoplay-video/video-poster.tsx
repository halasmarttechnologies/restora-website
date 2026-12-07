import { getImageProps } from "next/image";

import type { VideoPosterProps } from "./autoplay-video.types";

/**
 * The video's opening frame, shown at once (and kept for visitors who don't autoplay). It goes
 * through the image optimiser, so each screen gets a resized AVIF / WebP; `variants` swap in
 * other crops, e.g. a tall one for phones (art direction), and only the matching one downloads.
 *
 * Above the fold it loads eagerly at high priority. `preload` is not used: it would fetch the
 * default crop on every screen, even where a variant is shown.
 */
export function VideoPoster({ poster, sizes, eager, className }: VideoPosterProps) {
  const shared = {
    alt: "",
    sizes,
    loading: eager ? "eager" : "lazy",
    fetchPriority: eager ? "high" : undefined,
  } as const;
  const {
    props: { srcSet, ...image },
  } = getImageProps({ ...shared, src: poster.src, width: poster.width, height: poster.height });

  return (
    <picture>
      {poster.variants?.map(({ media, ...variant }) => (
        <source
          key={variant.src}
          media={media}
          sizes={sizes}
          srcSet={getImageProps({ ...shared, ...variant }).props.srcSet}
        />
      ))}
      {/* getImageProps output (the documented way to art-direct); `alt=""` comes in the spread. */}
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img {...image} srcSet={srcSet} className={className} />
    </picture>
  );
}
