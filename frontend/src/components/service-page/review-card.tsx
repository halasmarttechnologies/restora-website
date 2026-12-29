import { formatDate } from "@/i18n";
import { BODY_TEXT } from "@/styles/typography";

import type { ServiceReview } from "./service-page.types";
import { StarRating } from "./star-rating";

/** One review: author and date on the left; stars, title and text on the right. */
export function ReviewCard({ author, rating, date, title, body }: ServiceReview) {
  return (
    <article className="grid gap-3 border-t border-brand-black/15 py-6 sm:grid-cols-[160px_1fr] sm:gap-8">
      <div className="text-sm">
        <p>{author}</p>
        <p className="mt-0.5 text-xs text-brand-black/60">
          <time dateTime={date}>{formatDate(date)}</time>
        </p>
      </div>
      <div>
        <StarRating rating={rating} />
        <h3 className="mt-2 text-base">{title}</h3>
        <p className={`mt-1 ${BODY_TEXT}`}>{body}</p>
      </div>
    </article>
  );
}
