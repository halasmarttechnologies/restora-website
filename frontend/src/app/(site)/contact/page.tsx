import type { Metadata } from "next";

import { ContactForm } from "@/components/contact";
import { PagePanel } from "@/components/page-panel";
import { SectionLabel } from "@/components/section-heading";
import { WhatsAppContact } from "@/components/whatsapp-contact";
import { CONTACT_CONTENT, CONTACT_REASONS } from "@/constants/contact";
import { pageMetadata } from "@/config/metadata";
import { PAGE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, pageGraph } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({ ...PAGE_SEO.contact, path: "/contact" });

const FORM_HEADING_ID = "contact-form-heading";

export default function ContactPage() {
  return (
    <>
      <StructuredData data={pageGraph([HOME_CRUMB, { name: "Contact", path: "/contact" }])} />
      <PagePanel heading={CONTACT_CONTENT.heading} intro={CONTACT_CONTENT.intro}>
        <WhatsAppContact message={CONTACT_CONTENT.whatsappMessage} className="mt-8" />
        <div className="mt-12">
          <SectionLabel id={FORM_HEADING_ID}>{CONTACT_CONTENT.formHeading}</SectionLabel>
          <ContactForm reasons={CONTACT_REASONS} />
        </div>
      </PagePanel>
    </>
  );
}
