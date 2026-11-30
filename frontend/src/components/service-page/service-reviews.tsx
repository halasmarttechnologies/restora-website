import { PillLink } from "@/components/pill-link";
import { SectionHeading } from "@/components/section-heading";
import { messages } from "@/i18n";

import { averageRating } from "./average-rating";
import { ReviewCard } from "./review-card";
import type { ServiceReviewsProps } from "./service-page.types";
import { StarRating } from "./star-rating";

const HEADING_ID = "service-reviews-heading";

/** Average rating and the list of reviews; an invitation to share one while there are none. */
export function ServiceReviews({ heading, items }: ServiceReviewsProps) {
  const average = averageRating(items);

  return (
    <section
      id="reviews"
      aria-labelledby={HEADING_ID}
      className="scroll-mt-24 rounded-xl bg-brand-background px-5 py-12 text-brand-black sm:px-[30px] lg:py-16"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHeading id={HEADING_ID}>{heading}</SectionHeading>

        {items.length === 0 ? (
          <>
            <p className="mt-4 text-sm leading-relaxed text-brand-black/80">
              {messages.reviews.empty}
            </p>
            <PillLink label={messages.reviews.share} href="/contact" tone="dark" className="mt-5" />
          </>
        ) : (
          <>
            <p className="mt-3 flex items-center gap-3 text-sm">
              <StarRating rating={average} decorative />
              <span>{messages.reviews.summary(average, items.length)}</span>
            </p>
            <ul className="mt-8">
              {items.map((review) => (
                <li key={`${review.author}-${review.date}`}>
                  <ReviewCard {...review} />
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
