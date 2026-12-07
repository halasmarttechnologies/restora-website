/** An image file and its intrinsic size (needed to build a responsive `srcset`). */
export interface StillImage {
  readonly src: string;
  readonly width: number;
  readonly height: number;
}

/** An alternative crop of an image, used when its media query matches. */
export interface ImageVariant extends StillImage {
  readonly media: string;
}
