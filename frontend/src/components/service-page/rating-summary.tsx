import { messages } from "@/i18n";

import { averageRating } from "./average-rating";
import type { ServiceReview } from "./service-page.types";
import { StarRating } from "./star-rating";

/** Stars, the average and a link to the reviews section ("★★★★★ 4.8 · 4 reviews"). */
export function RatingSummary({ reviews }: { readonly reviews: readonly ServiceReview[] }) {
  if (reviews.length === 0) return null;
  const average = averageRating(reviews);

  return (
    <p className="flex items-center gap-2 text-xs text-brand-black/70">
      <StarRating rating={average} decorative />
      <span>{average}</span>
      <span aria-hidden="true">·</span>
      <a
        href="#reviews"
        className="-my-1.5 inline-block py-1.5 underline underline-offset-2 hover:text-brand-black"
      >
        {messages.reviews.seeAll(reviews.length)}
      </a>
    </p>
  );
}
