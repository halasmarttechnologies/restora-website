import { SocialGallery } from "@/components/social-gallery";
import { SplitRow } from "@/components/split-row";

import type { BrandStoryProps } from "./brand-story.types";
import { ValuesPanel } from "./values-panel";

const VALUES_HEADING_ID = "brand-values-heading";

/** Social photo strip, then the values panel beside a photo. */
export function BrandStory({ gallery, values }: BrandStoryProps) {
  const { imageSrc: valuesImageSrc, ...valuesPanel } = values;

  return (
    <>
      <SocialGallery {...gallery} />
      <SplitRow headingId={VALUES_HEADING_ID} imageSrc={valuesImageSrc} mediaPosition="end">
        <ValuesPanel headingId={VALUES_HEADING_ID} {...valuesPanel} />
      </SplitRow>
    </>
  );
}
