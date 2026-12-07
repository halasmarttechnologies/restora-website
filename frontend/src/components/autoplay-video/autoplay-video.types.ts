import type { VideoAsset, VideoSource } from "@/types/video";

export interface AutoplayVideoProps {
  readonly video: VideoAsset;
  /** Describes the video for screen readers. Leave out for purely decorative video. */
  readonly label?: string;
  /**
   * How wide the video is drawn, as an `<img sizes>` value (e.g. `100vw`), so the poster is
   * downloaded at the right size for each screen.
   */
  readonly sizes: string;
  /** Above the fold (e.g. the hero): the poster loads first, at high priority. */
  readonly eager?: boolean;
  /** Size and position of the video and its poster (e.g. `absolute inset-0 size-full object-cover`). */
  readonly className?: string;
  /** Position of the play / pause button (e.g. `absolute right-3 bottom-3`). */
  readonly controlClassName?: string;
}

export interface VideoPosterProps {
  readonly poster: VideoAsset["poster"];
  readonly sizes: string;
  readonly eager: boolean;
  readonly className: string;
}

export interface VideoPlayerProps {
  readonly sources: readonly VideoSource[];
  readonly label?: string | undefined;
  readonly className: string;
  readonly controlClassName: string;
}

export interface VideoToggleProps {
  readonly playing: boolean;
  readonly onToggle: () => void;
  readonly className?: string;
}
