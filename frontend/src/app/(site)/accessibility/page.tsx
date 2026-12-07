import type { Metadata } from "next";

import { ContentSections } from "@/components/content-sections";
import { PagePanel } from "@/components/page-panel";
import { ACCESSIBILITY_STATEMENT } from "@/constants/accessibility";
import { pageMetadata } from "@/config/metadata";
import { PAGE_SEO } from "@/constants/seo";

export const metadata: Metadata = pageMetadata({
  ...PAGE_SEO.accessibility,
  path: "/accessibility",
});

export default function AccessibilityPage() {
  const { heading, intro, sections } = ACCESSIBILITY_STATEMENT;
  return (
    <PagePanel heading={heading} intro={intro}>
      <ContentSections sections={sections} />
    </PagePanel>
  );
}
