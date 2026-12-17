import Image from "next/image";

import { messages } from "@/i18n";
import {
  activeOffer,
  formatAed,
  formatBookingDate,
  formatTime,
  parseTime,
  quote,
} from "@/lib/booking";
import type { Service } from "@/types/service";

import { PriceTag } from "./price-tag";

const HEADING_ID = "booking-quote-heading";

export interface BookingQuoteProps {
  readonly service: Service | undefined;
  readonly minutes: number | undefined;
  readonly guests: number;
  readonly date: string;
  /** "HH:MM", or "" for none. */
  readonly time: string;
  readonly now: Date | null;
}

/**
 * "Your booking": what is about to be sent, with the price. Updates as the form changes, so
 * the visitor sees the quote before WhatsApp opens. A polite live region announces changes.
 */
export function BookingQuote({ service, minutes, guests, date, time, now }: BookingQuoteProps) {
  const start = parseTime(time);
  const price = minutes ? quote(minutes, guests, now) : null;
  const offer = activeOffer(now);

  return (
    <section
      aria-labelledby={HEADING_ID}
      aria-live="polite"
      className="rounded-lg bg-brand-white p-4"
    >
      <h2 id={HEADING_ID} className="text-[11px] tracking-[0.06em] text-brand-black/60 uppercase">
        {messages.booking.quoteLabel}
      </h2>

      {service ? (
        <div className="mt-3 flex gap-3">
          <span className="relative size-16 shrink-0 overflow-hidden rounded-md">
            <Image src={service.imageSrc} alt="" fill sizes="64px" className="object-cover" />
          </span>
          <div className="flex min-w-0 flex-col gap-0.5 text-xs text-brand-black/70">
            <p className="text-sm text-brand-black uppercase">{service.name}</p>
            <p>
              {[
                minutes ? messages.booking.minutes(minutes) : null,
                messages.booking.guestCount(guests),
              ]
                .filter(Boolean)
                .join(" · ")}
            </p>
            <p>
              {date && start !== null
                ? `${formatBookingDate(date)}, ${formatTime(start)}`
                : messages.booking.chooseDateTime}
            </p>
          </div>
        </div>
      ) : (
        <p className="mt-3 text-sm text-brand-black/70">{messages.booking.chooseTreatment}</p>
      )}

      {service && minutes && (
        <div className="mt-4 border-t border-brand-black/10 pt-3">
          <p className="flex items-baseline justify-between gap-4 text-sm">
            <span className="uppercase">{messages.booking.total}</span>
            <PriceTag price={price} total className="text-base" />
          </p>
          {offer && price && price.saving > 0 && (
            <p className="mt-1 text-right text-xs text-brand-black/70">
              {messages.booking.youSave(formatAed(price.saving))} · {offer.name},{" "}
              {offer.note.toLowerCase()}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
