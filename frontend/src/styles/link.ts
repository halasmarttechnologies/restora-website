/**
 * A link stretched over its whole card (`after:inset-0`), so the card is one click target with
 * a short accessible name. Its focus ring is drawn on the stretched area, around the card. The
 * card must be `relative` and `rounded-lg`.
 */
export const STRETCHED_LINK =
  "after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-brand-black";
