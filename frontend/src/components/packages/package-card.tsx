import Link from "next/link";

import { AedPrice } from "@/components/booking";
import { messages } from "@/i18n";
import { PRIMARY_BUTTON } from "@/styles/button";

import type { PackageCardProps } from "./packages.types";

/** White card: the name, the price (with any note), and "Book now" at the bottom. */
export function PackageCard({ item }: PackageCardProps) {
  const { name, price, usualPrice, note, href, external = false } = item;
  const action = messages.booking.bookNow;

  return (
    <article className="flex h-full flex-col rounded-lg bg-brand-white p-5 sm:p-6">
      {/* Names keep their own case, so "VIP" stays in capitals. */}
      <h4 className="text-xl tracking-[-0.02em] sm:text-2xl">{name}</h4>
      <p className="mt-8 text-[28px] leading-none tracking-[-0.02em] sm:text-[32px]">
        <AedPrice amount={price} usual={usualPrice} />
      </p>
      {note && (
        <p className="mt-2 text-xs tracking-[0.04em] text-brand-black/70 uppercase">{note}</p>
      )}

      <div className="mt-auto pt-8">
        {external ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className={PRIMARY_BUTTON}>
            {action}
            <span className="sr-only">{`: ${name} ${messages.whatsapp.opensWhatsApp}`}</span>
          </a>
        ) : (
          <Link href={href} className={PRIMARY_BUTTON}>
            {action}
            <span className="sr-only">{`: ${name}`}</span>
          </Link>
        )}
      </div>
    </article>
  );
}
