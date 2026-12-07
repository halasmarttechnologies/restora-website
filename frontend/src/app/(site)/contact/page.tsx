import type { Metadata } from "next";

import { ContactForm } from "@/components/contact";
import { PagePanel } from "@/components/page-panel";
import { CONTACT_CONTENT, CONTACT_REASONS } from "@/constants/contact";
import { pageMetadata } from "@/config/metadata";
import { PAGE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, pageGraph } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({ ...PAGE_SEO.contact, path: "/contact" });

export default function ContactPage() {
  return (
    <>
      <StructuredData data={pageGraph([HOME_CRUMB, { name: "Contact", path: "/contact" }])} />
      <PagePanel heading={CONTACT_CONTENT.heading} intro={CONTACT_CONTENT.intro}>
        <ContactForm reasons={CONTACT_REASONS} />
      </PagePanel>
    </>
  );
}
