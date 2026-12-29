import Link from "next/link";
import { useId } from "react";

import { AedPrice } from "@/components/aed-price";
import { BOOKING_URL } from "@/constants/booking";
import { messages } from "@/i18n";
import { linkTargetProps } from "@/lib/links";
import { activeOffer, quote } from "@/lib/pricing";
import { PRIMARY_BUTTON } from "@/styles/button";
import { MUTED_LABEL } from "@/styles/typography";

import type { ServiceBookingProps } from "./service-page.types";

/**
 * The bottom of the service hero: each length with its price per person, then "Book now",
 * which opens Restora's booking page on Fresha in a new tab. The visitor picks the length, time
 * and therapist there, so nothing here is a form.
 */
export function ServiceBooking({ serviceName, durations }: ServiceBookingProps) {
  const noteId = useId();
  // Pages are pre-built without a clock, so a dated offer shows until the next deploy.
  const offer = activeOffer(null);

  return (
    <div className="mt-auto flex flex-col gap-6 pt-8">
      {offer && (
        <p className="rounded-md bg-brand-background px-3 py-2 text-xs leading-relaxed">
          <span className="uppercase">
            {offer.name} · {offer.note}
          </span>
          <br />
          {offer.summary}
        </p>
      )}

      <div>
        <h2 className={MUTED_LABEL}>{messages.booking.duration}</h2>
        <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {durations.map((minutes) => {
            const price = quote(minutes, 1, null);
            return (
              <li
                key={minutes}
                className="flex flex-col items-center gap-0.5 rounded-xl border-[1.5px] border-brand-black/20 px-3 py-2.5 text-center"
              >
                <span className="text-sm">{messages.booking.minutes(minutes)}</span>
                <span className="text-[11px] leading-tight opacity-80">
                  {price ? (
                    <AedPrice amount={price.perPerson} usual={price.regularPerPerson} />
                  ) : (
                    messages.price.onRequest
                  )}
                  {price && <span className="sr-only">{` ${messages.price.perPerson}`}</span>}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <Link
        href={BOOKING_URL}
        {...linkTargetProps(BOOKING_URL)}
        // The visible "Book now" starts the name, so voice control still finds it.
        aria-label={`${messages.booking.bookNow}: ${serviceName}, ${messages.links.newTab}`}
        aria-describedby={noteId}
        className={PRIMARY_BUTTON}
      >
        {messages.booking.bookNow}
      </Link>
      <p id={noteId} className="-mt-3 text-center text-xs leading-relaxed text-brand-black/60">
        {messages.booking.onFresha} {messages.booking.cancellation}
      </p>
    </div>
  );
}
