import type { CallToAction } from "@/types/call-to-action";
import type { VideoAsset } from "@/types/video";

export interface HeroProps {
  readonly eyebrow: string;
  readonly heading: string;
  readonly action: CallToAction;
  /** Background video. When omitted, a neutral placeholder is shown. */
  readonly video?: VideoAsset;
}

export interface HeroMediaProps {
  readonly video?: VideoAsset | undefined;
}
