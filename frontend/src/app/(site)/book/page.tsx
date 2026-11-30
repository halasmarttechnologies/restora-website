import type { Metadata } from "next";
import { Suspense } from "react";

import { BookingRequest } from "@/components/booking";
import { ContactForm } from "@/components/contact";
import { PagePanel } from "@/components/page-panel";
import { BOOKING_CONTENT, BOOKING_REASON, CONTACT_REASONS } from "@/constants/contact";
import { SERVICES } from "@/constants/services";
import { SITE_NAME } from "@/constants/site";
import { messages } from "@/i18n";

export const metadata: Metadata = {
  title: "Book",
  description: `Request a ${SITE_NAME} treatment. We'll confirm your appointment by email.`,
};

/**
 * /book: a booking request through the contact form. "Book now" on a service page links here
 * with `?service=<slug>&duration=<minutes>`; `BookingRequest` reads them in the browser, so
 * this page stays pre-built (the fallback is the same form without the pre-filled choice).
 */
export default function BookPage() {
  return (
    <PagePanel heading={BOOKING_CONTENT.heading} intro={BOOKING_CONTENT.intro}>
      <Suspense
        fallback={
          <ContactForm
            reasons={CONTACT_REASONS}
            label={messages.booking.formLabel}
            initialValues={{ reason: BOOKING_REASON }}
          />
        }
      >
        <BookingRequest services={SERVICES} reasons={CONTACT_REASONS} reason={BOOKING_REASON} />
      </Suspense>
    </PagePanel>
  );
}
