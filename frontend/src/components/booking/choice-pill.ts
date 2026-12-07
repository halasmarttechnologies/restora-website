/**
 * A radio shown as a pill: the `<input>` is visually hidden inside its `<label>`, and
 * `has-[:checked]` / `has-[:focus-visible]` style the whole pill from the radio's state.
 * `relative` keeps each hidden radio (absolutely positioned by `sr-only`) inside its pill;
 * without it, radios for far-off days escape a scrolling row and widen the page.
 * A radio in a group with an error carries `data-invalid` (ARIA has no invalid state for a
 * single radio; the group's description carries the error message).
 */
export const CHOICE_PILL =
  "relative flex cursor-pointer flex-col items-center rounded-xl border-[1.5px] border-brand-black/20 bg-brand-white text-center transition-colors hover:border-brand-black has-[:checked]:border-brand-black has-[:checked]:bg-brand-black has-[:checked]:text-brand-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-black/40 has-[[data-invalid]]:border-brand-black";

/** Small uppercase heading over a group of choices ("Duration", "Date"). */
export const GROUP_LABEL = "text-xs tracking-[0.04em] text-brand-black/70 uppercase";
