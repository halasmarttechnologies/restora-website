"use client";

import { useState } from "react";

import { BookingSchedule, DurationOptions, useNow } from "@/components/booking";
import { OFFER } from "@/constants/booking";
import { messages } from "@/i18n";
import { isBookable, isOfferActive, parseTime } from "@/lib/booking";

import type { ServiceBookingProps } from "./service-page.types";

/**
 * Step one of booking, on the service page: length (with prices), date and start time, then
 * "Book now". A plain GET form to /book, so the choice travels in the link
 * (`/book?service=…&duration=…&date=…&time=…`) and the visitor adds their details there.
 *
 * Without JavaScript the length still works; dates need the visitor's clock, so they are
 * chosen on /book instead.
 */
export function ServiceBooking({ slug, serviceName, durations }: ServiceBookingProps) {
  const now = useNow();
  const [minutes, setMinutes] = useState(durations[0]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const chooseDate = (next: string) => {
    setDate(next);
    const start = parseTime(time);
    if (now && start !== null && !isBookable(next, start, now)) setTime("");
  };

  return (
    <form
      action="/book"
      method="get"
      aria-label={messages.booking.bookService(serviceName)}
      className="mt-auto flex flex-col gap-6 pt-8"
    >
      <input type="hidden" name="service" value={slug} />

      {isOfferActive(now) && (
        <p className="rounded-md bg-brand-background px-3 py-2 text-xs leading-relaxed">
          <span className="uppercase">
            {OFFER.name} · {OFFER.note}
          </span>
          <br />
          {OFFER.summary}
        </p>
      )}

      <DurationOptions
        name="duration"
        durations={durations}
        value={minutes}
        onChange={setMinutes}
        now={now}
      />

      <BookingSchedule
        now={now}
        date={date}
        time={time}
        onDateChange={chooseDate}
        onTimeChange={setTime}
      />

      <button
        type="submit"
        className="h-12 w-full cursor-pointer rounded-full bg-brand-black text-sm tracking-[0.04em] text-brand-white uppercase transition-opacity hover:opacity-85"
      >
        {messages.booking.bookNow}
      </button>
      <p className="-mt-3 text-center text-xs text-brand-black/60">
        {messages.booking.cancellation}
      </p>
    </form>
  );
}
