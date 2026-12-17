import type { Metadata } from "next";

import { PagePanel } from "@/components/page-panel";
import { StructuredData } from "@/components/structured-data";
import { WhatsAppContact } from "@/components/whatsapp-contact";
import { pageMetadata } from "@/config/metadata";
import { CORPORATE_CONTENT } from "@/constants/corporate";
import { PAGE_SEO } from "@/constants/seo";
import { HOME_CRUMB, pageGraph } from "@/lib/structured-data";

const PATH = "/corporate-wellness";

export const metadata: Metadata = pageMetadata({ ...PAGE_SEO.corporate, path: PATH });

/** /corporate-wellness: wellness for teams, with a WhatsApp enquiry. */
export default function CorporateWellnessPage() {
  return (
    <>
      <StructuredData data={pageGraph([HOME_CRUMB, { name: "Corporate wellness", path: PATH }])} />
      <PagePanel heading={CORPORATE_CONTENT.heading} intro={CORPORATE_CONTENT.intro}>
        <WhatsAppContact message={CORPORATE_CONTENT.whatsappMessage} className="mt-8" />
      </PagePanel>
    </>
  );
}
