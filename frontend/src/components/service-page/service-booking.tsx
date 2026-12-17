"use client";

import { useState } from "react";

import { BookingSchedule, DurationOptions, useNow } from "@/components/booking";
import { messages } from "@/i18n";
import { activeOffer, isBookable, parseTime } from "@/lib/booking";
import { PRIMARY_BUTTON } from "@/styles/button";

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
  const offer = activeOffer(now);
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

      {offer && (
        <p className="rounded-md bg-brand-background px-3 py-2 text-xs leading-relaxed">
          <span className="uppercase">
            {offer.name} · {offer.note}
          </span>
          <br />
          {offer.summary}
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

      <button type="submit" className={PRIMARY_BUTTON}>
        {messages.booking.bookNow}
      </button>
      <p className="-mt-3 text-center text-xs text-brand-black/60">
        {messages.booking.cancellation}
      </p>
    </form>
  );
}
