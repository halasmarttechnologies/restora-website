/**
 * Text styles used across components, so the same kind of text always looks the same. Each is
 * a set of Tailwind classes: combine with spacing in a template string, e.g.
 * `className={`mt-4 ${BODY_TEXT}`}`.
 */

/** A page's `<h1>` on an off-white page panel ("contact us", "blogs"). */
export const PAGE_TITLE = "text-[32px] leading-tight tracking-[-0.02em] lowercase sm:text-[40px]";

/** Running copy on a light panel: intro paragraphs, descriptions, review text. */
export const BODY_TEXT = "text-sm leading-relaxed text-brand-black/80";

/** Small uppercase heading over a section or group ("Sessions", "Search"). */
export const SECTION_LABEL = "text-xs tracking-[0.08em] uppercase";

/** Small, muted uppercase label over a value ("Duration", "What's included", "Hours"). */
export const MUTED_LABEL = "text-xs tracking-[0.04em] text-brand-black/70 uppercase";
