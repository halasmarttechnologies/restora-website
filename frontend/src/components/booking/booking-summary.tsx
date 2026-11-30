import Image from "next/image";
import Link from "next/link";

import { messages } from "@/i18n";

import type { BookingSummaryProps } from "./booking.types";

const LABEL_ID = "booking-summary-label";

/** "Your selection": the service chosen on its page (photo, code, name, length). */
export function BookingSummary({ service, minutes }: BookingSummaryProps) {
  return (
    <section
      aria-labelledby={LABEL_ID}
      className="mt-6 flex items-center gap-4 rounded-lg bg-brand-white p-3"
    >
      <span className="relative size-16 shrink-0 overflow-hidden rounded-md">
        <Image src={service.imageSrc} alt="" fill sizes="64px" className="object-cover" />
      </span>
      <div className="flex min-w-0 flex-col gap-0.5">
        <h2 id={LABEL_ID} className="text-[11px] tracking-[0.06em] text-brand-black/60 uppercase">
          {messages.booking.selectionLabel}
        </h2>
        <Link href={service.href} className="text-sm uppercase hover:opacity-70">
          {service.name}
        </Link>
        {minutes && (
          <p className="text-xs text-brand-black/70">{messages.booking.minutes(minutes)}</p>
        )}
      </div>
    </section>
  );
}
