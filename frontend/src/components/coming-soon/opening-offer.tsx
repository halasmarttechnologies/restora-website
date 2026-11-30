import { messages } from "@/i18n";

import type { OpeningOfferProps } from "./coming-soon.types";

const HEADING_ID = "opening-offer-heading";

/** Grand-opening headline, the usual-price note, and one tile per duration. */
export function OpeningOffer({ heading, headline, note, prices, footnote }: OpeningOfferProps) {
  const { comingSoon: text } = messages;

  return (
    <section aria-labelledby={HEADING_ID} className="mt-16 text-center">
      <h2
        id={HEADING_ID}
        className="text-sm tracking-[0.3em] uppercase sm:text-lg sm:tracking-[0.35em]"
      >
        {heading}
      </h2>
      <p className="mt-6 text-[40px] leading-[1.05] tracking-[-0.04em] sm:text-6xl">
        {headline[0]}
        <br />
        {headline[1]}
      </p>
      <p className="mt-4 text-sm text-brand-black/60 sm:text-base">{note}</p>

      <ul className="mt-10 grid grid-cols-3 divide-x divide-brand-black/15 border-y border-brand-black/15 border-t-brand-black/60">
        {prices.map(({ minutes, price, was }) => (
          <li key={minutes} className="px-2 py-5 sm:py-6">
            <p className="text-[10px] tracking-[0.2em] text-brand-black/60 uppercase sm:text-xs">
              {text.minutesLabel(minutes)}
            </p>
            <p className="mt-2 text-[36px] leading-none tracking-[-0.04em] sm:text-5xl">{price}</p>
            <p className="mt-2 text-[11px] text-brand-black/60 sm:text-sm">
              <s>{text.was(was)}</s> · {text.save(was - price)}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-brand-black/60">{footnote}</p>
    </section>
  );
}
