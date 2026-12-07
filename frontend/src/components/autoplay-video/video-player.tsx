"use client";

import type { VideoPlayerProps } from "./autoplay-video.types";
import { useAutoplay } from "./use-autoplay";
import { VideoToggle } from "./video-toggle";

/**
 * The <video> itself, with its play / pause button. It downloads nothing until it starts
 * playing; the browser then fetches the first source whose `media` matches the screen.
 * Until a frame is ready the element is transparent, so the poster behind it shows through.
 */
export function VideoPlayer({ sources, label, className, controlClassName }: VideoPlayerProps) {
  const { ref, playing, toggle } = useAutoplay();

  return (
    <>
      <video
        ref={ref}
        aria-label={label}
        aria-hidden={label ? undefined : true}
        preload="none"
        muted
        loop
        playsInline
        className={className}
      >
        {sources.map(({ src, media }) => (
          <source key={src} src={src} media={media} type="video/mp4" />
        ))}
      </video>
      <VideoToggle playing={playing} onToggle={toggle} className={controlClassName} />
    </>
  );
}
