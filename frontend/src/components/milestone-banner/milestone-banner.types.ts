import type { CallToAction } from "@/types/call-to-action";

export interface MilestoneBannerProps {
  readonly heading: string;
  readonly action: CallToAction;
  readonly imageSrc: string;
}
