/** Letter case for labels that appear in both styles (pages use upper, menus use lower). */
export type TextCasing = "upper" | "lower";

/** Tailwind class for each casing. */
export const CASING_CLASS: Record<TextCasing, string> = {
  upper: "uppercase",
  lower: "lowercase",
};
