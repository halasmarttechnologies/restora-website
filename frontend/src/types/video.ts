import type { ImageVariant, StillImage } from "@/types/image";

/**
 * One encoded file of a video. The browser plays the FIRST source whose `media` matches, so
 * list the specific files first and leave `media` out on the last one (the fallback).
 */
export interface VideoSource {
  readonly src: string;
  readonly media?: string;
}

/**
 * A short, muted background video: its encoded files and the still shown until it plays (and
 * instead of it, for visitors who prefer reduced motion or are saving data).
 */
export interface VideoAsset {
  readonly sources: readonly VideoSource[];
  /** The video's opening frame, so the switch from still to video is seamless. */
  readonly poster: StillImage & {
    /** Other crops, e.g. a tall one for phones. The first matching variant wins. */
    readonly variants?: readonly ImageVariant[];
  };
}
