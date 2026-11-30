import { SITE_NAME } from "@/constants/site";

import { BookingDetails } from "./booking-details";
import type { ComingSoonProps } from "./coming-soon.types";
import { Countdown } from "./countdown";
import { OpeningOffer } from "./opening-offer";
import { TreatmentGrid } from "./treatment-grid";

/**
 * The page customers see while the site is under development: wordmark, "Under Development"
 * with a countdown, then the grand-opening flyer (offer, prices, treatments, booking details).
 * A plain white page, centred, without the site navbar or footer.
 */
export function ComingSoon({
  heading,
  intro,
  launchAt,
  brand,
  offer,
  treatments,
  contact,
}: ComingSoonProps) {
  return (
    <main className="mx-auto flex min-h-svh max-w-4xl flex-col px-5 py-12 text-center text-brand-black sm:px-8 sm:py-16">
      <p className="text-[56px] leading-none tracking-[-0.06em] lowercase sm:text-8xl">
        {SITE_NAME}
        <span aria-hidden="true">.</span>
      </p>
      <p className="mt-3 text-xs tracking-[0.4em] text-brand-black/60 uppercase sm:text-sm">
        {brand.tagline}
      </p>
      <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-brand-black/80 sm:text-lg">
        {brand.description}
      </p>

      <section className="mt-14 sm:mt-16">
        <h1 className="text-[40px] leading-tight tracking-[-0.03em] sm:text-6xl">{heading}</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-brand-black/70 sm:text-base">
          {intro}
        </p>
        <Countdown target={launchAt} />
      </section>

      <OpeningOffer {...offer} />
      <TreatmentGrid {...treatments} />
      <BookingDetails {...contact} />
    </main>
  );
}
