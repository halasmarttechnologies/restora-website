import type { ServiceReview } from "./service-page.types";

/** Average star rating to one decimal place (4.75 → 4.8); 0 when there are no reviews. */
export function averageRating(reviews: readonly ServiceReview[]): number {
  if (reviews.length === 0) return 0;
  const total = reviews.reduce((sum, { rating }) => sum + rating, 0);
  return Number((total / reviews.length).toFixed(1));
}
