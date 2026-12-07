import type { Metadata } from "next";

import { ContentSections } from "@/components/content-sections";
import { PagePanel } from "@/components/page-panel";
import { PRIVACY_POLICY } from "@/constants/legal";
import { pageMetadata } from "@/config/metadata";
import { PAGE_SEO } from "@/constants/seo";

export const metadata: Metadata = pageMetadata({ ...PAGE_SEO.privacy, path: "/privacy" });

export default function PrivacyPage() {
  const { heading, intro, sections } = PRIVACY_POLICY;
  return (
    <PagePanel heading={heading} intro={intro}>
      <ContentSections sections={sections} />
    </PagePanel>
  );
}
