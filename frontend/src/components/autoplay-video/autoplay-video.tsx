import type { AutoplayVideoProps } from "./autoplay-video.types";
import { VideoPlayer } from "./video-player";
import { VideoPoster } from "./video-poster";

/**
 * A muted, looping background video that costs almost nothing until it plays:
 *
 * - the poster (its opening frame) appears at once, as an optimised, responsive image;
 * - the video downloads only when it is about to play, and only the file for this screen;
 * - visitors who prefer reduced motion or are saving data keep the poster and download nothing.
 *
 * Renders the poster, the <video> and its play / pause button as siblings, so the parent
 * positions them; `className` is applied to both the poster and the video.
 */
export function AutoplayVideo({
  video,
  label,
  sizes,
  eager = false,
  className = "",
  controlClassName = "",
}: AutoplayVideoProps) {
  return (
    <>
      <VideoPoster poster={video.poster} sizes={sizes} eager={eager} className={className} />
      <VideoPlayer
        sources={video.sources}
        label={label}
        className={className}
        controlClassName={controlClassName}
      />
    </>
  );
}
