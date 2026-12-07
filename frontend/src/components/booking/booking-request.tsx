"use client";

import { useSearchParams } from "next/navigation";

import { getBookingSelection } from "@/lib/booking";

import { BookingForm } from "./booking-form";
import type { BookingRequestProps } from "./booking.types";
import { useNow } from "./use-now";

/**
 * /book with the choice made on a service page (`?service=…&duration=…&date=…&time=…`) filled
 * in. Every value is checked against the menu and the calendar first (`getBookingSelection`),
 * so a crafted link can't pre-fill anything that isn't on offer.
 *
 * Reads the URL, so the page renders it inside `<Suspense>`: the rest of the page stays
 * pre-built, and this part renders in the browser, where the clock is known.
 */
export function BookingRequest({ services }: BookingRequestProps) {
  const params = useSearchParams();
  const now = useNow();
  const initial = now
    ? getBookingSelection(
        {
          service: params.get("service"),
          duration: params.get("duration"),
          date: params.get("date"),
          time: params.get("time"),
        },
        services,
        now,
      )
    : null;

  // Starting values are read once, so start again when they change: another link followed, or
  // the clock becoming known (dates and times are only checked once it is).
  return (
    <BookingForm
      key={`${params.toString()}|${now ? "ready" : "waiting"}`}
      services={services}
      initial={initial}
    />
  );
}
