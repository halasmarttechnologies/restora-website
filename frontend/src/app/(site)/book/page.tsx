import type { Metadata } from "next";
import { Suspense } from "react";

import { BookingForm, BookingRequest } from "@/components/booking";
import { PagePanel } from "@/components/page-panel";
import { BOOKING_CONTENT } from "@/constants/contact";
import { SERVICES } from "@/constants/services";
import { SITE_NAME } from "@/constants/site";

export const metadata: Metadata = {
  title: "Book",
  description: `Book a ${SITE_NAME} massage at home: choose your treatment, date and time, and send your booking on WhatsApp.`,
};

/**
 * /book: treatment, date and time, then the visitor's details, sent as a WhatsApp message.
 * "Book now" on a service page links here with its choice in the URL; `BookingRequest` reads
 * it in the browser, so the page stays pre-built (the fallback is the same form, empty).
 */
export default function BookPage() {
  return (
    <PagePanel heading={BOOKING_CONTENT.heading} intro={BOOKING_CONTENT.intro}>
      <Suspense fallback={<BookingForm services={SERVICES} initial={null} />}>
        <BookingRequest services={SERVICES} />
      </Suspense>
    </PagePanel>
  );
}
