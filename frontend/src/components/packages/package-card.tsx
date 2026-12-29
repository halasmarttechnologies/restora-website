import Link from "next/link";

import { AedPrice } from "@/components/aed-price";
import { messages } from "@/i18n";
import { isExternal, linkTargetProps } from "@/lib/links";
import { PRIMARY_BUTTON } from "@/styles/button";
import { MUTED_LABEL } from "@/styles/typography";

import type { PackageCardProps } from "./packages.types";

/** White card: the name, the price (with any note), and "Book now" at the bottom. */
export function PackageCard({ item }: PackageCardProps) {
  const { name, price, usualPrice, note, href } = item;
  // Each card's button names its own item; the visible "Book now" starts the name.
  const label = isExternal(href)
    ? `${messages.booking.bookNow}: ${name}, ${messages.links.newTab}`
    : `${messages.booking.bookNow}: ${name}`;

  return (
    <article className="flex h-full flex-col rounded-lg bg-brand-white p-5 sm:p-6">
      {/* Names keep their own case, so "VIP" stays in capitals. */}
      <h4 className="text-xl tracking-[-0.02em] sm:text-2xl">{name}</h4>
      <p className="mt-8 text-[28px] leading-none tracking-[-0.02em] sm:text-[32px]">
        <AedPrice amount={price} usual={usualPrice} />
      </p>
      {note && <p className={`mt-2 ${MUTED_LABEL}`}>{note}</p>}

      <div className="mt-auto pt-8">
        <Link href={href} aria-label={label} className={PRIMARY_BUTTON} {...linkTargetProps(href)}>
          {messages.booking.bookNow}
        </Link>
      </div>
    </article>
  );
}
