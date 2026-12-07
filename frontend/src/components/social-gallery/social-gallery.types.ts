import type { CallToAction } from "@/types/call-to-action";
import type { VideoAsset } from "@/types/video";

/** One tile of the strip: a photo or a short looping video. */
export type GalleryItem =
  | {
      readonly type: "image";
      readonly src: string;
      /** Describes the photo for screen readers. */
      readonly alt: string;
    }
  | {
      readonly type: "video";
      readonly video: VideoAsset;
      /** Describes the video for screen readers. */
      readonly alt: string;
    };

export interface SocialGalleryProps {
  readonly heading: string;
  readonly action: CallToAction;
  /** Shown left to right, in this order. */
  readonly items: readonly GalleryItem[];
}
