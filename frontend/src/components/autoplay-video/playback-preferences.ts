const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/** The Network Information API (Chromium only), not yet in TypeScript's DOM types. */
interface NetworkInformation {
  readonly saveData?: boolean;
}

/**
 * Whether a video may start by itself. Not for visitors who prefer reduced motion, nor for
 * those saving data (Data Saver / Lite mode): they keep the poster and download no video.
 */
export function mayAutoplay(): boolean {
  const reduceMotion = window.matchMedia?.(REDUCED_MOTION).matches ?? false;
  const { connection } = navigator as Navigator & { readonly connection?: NetworkInformation };
  return !reduceMotion && connection?.saveData !== true;
}
