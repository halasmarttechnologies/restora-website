import type { Metadata } from "next";

import { FaqGroups } from "@/components/faq";
import { PagePanel } from "@/components/page-panel";
import { FAQ_CONTENT } from "@/constants/faq";
import { pageMetadata } from "@/config/metadata";
import { PAGE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, faqNode, pageGraph } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({ ...PAGE_SEO.faq, path: "/faq" });

export default function FaqPage() {
  const { heading, intro, groups } = FAQ_CONTENT;
  return (
    <>
      <StructuredData
        data={pageGraph([HOME_CRUMB, { name: "FAQ", path: "/faq" }], faqNode(groups))}
      />
      <PagePanel heading={heading} intro={intro}>
        <FaqGroups groups={groups} />
      </PagePanel>
    </>
  );
}
