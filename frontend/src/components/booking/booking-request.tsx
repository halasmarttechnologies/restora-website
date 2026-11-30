"use client";

import { useSearchParams } from "next/navigation";

import { ContactForm } from "@/components/contact";
import { messages } from "@/i18n";
import { getBookingSelection } from "@/lib/booking";

import { BookingSummary } from "./booking-summary";
import type { BookingRequestProps } from "./booking.types";

/**
 * The booking request on /book: the contact form with the booking reason preselected, and,
 * when arriving from a service page's "Book now", that service and length filled in.
 *
 * Reads the URL, so the page renders it inside `<Suspense>`; the rest of the page stays
 * pre-built.
 */
export function BookingRequest({ services, reasons, reason }: BookingRequestProps) {
  const params = useSearchParams();
  const selection = getBookingSelection(params.get("service"), params.get("duration"), services);
  const topic = selection
    ? messages.booking.requestTopic(selection.service.name, selection.minutes)
    : undefined;

  return (
    <>
      {selection && <BookingSummary {...selection} />}
      <ContactForm
        // Remount when the selection changes so the form picks up the new starting values.
        key={topic ?? ""}
        reasons={reasons}
        label={messages.booking.formLabel}
        initialValues={{ reason, topic }}
      />
    </>
  );
}
