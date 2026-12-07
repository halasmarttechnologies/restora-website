import type { Metadata } from "next";

import { ContentSections } from "@/components/content-sections";
import { PagePanel } from "@/components/page-panel";
import { TERMS_OF_SERVICE } from "@/constants/legal";
import { pageMetadata } from "@/config/metadata";
import { PAGE_SEO } from "@/constants/seo";

export const metadata: Metadata = pageMetadata({ ...PAGE_SEO.terms, path: "/terms" });

export default function TermsPage() {
  const { heading, intro, sections } = TERMS_OF_SERVICE;
  return (
    <PagePanel heading={heading} intro={intro}>
      <ContentSections sections={sections} />
    </PagePanel>
  );
}
