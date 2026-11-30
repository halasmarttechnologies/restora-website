import { timingSafeEqual } from "node:crypto";

/** Preview keys shorter than this are ignored: they would be too easy to guess. */
const MIN_KEY_LENGTH = 16;

export interface ComingSoonInput {
  /** Coming-soon mode switched on. */
  readonly enabled: boolean;
  readonly pathname: string;
  /** The `?preview=` value in the address, if any. */
  readonly previewParam: string | null;
  /** The preview cookie's value, if any. */
  readonly previewCookie: string | undefined;
  /** The secret preview key (`PREVIEW_KEY`); previews are disabled without one. */
  readonly previewKey: string | undefined;
}

export type ComingSoonDecision =
  | { readonly action: "allow" }
  | { readonly action: "show-coming-soon" }
  | { readonly action: "redirect-home" }
  | { readonly action: "start-preview" }
  | { readonly action: "end-preview" };

/** Compares secrets in constant time, so response timing reveals nothing about the key. */
function matchesKey(value: string | null | undefined, key: string | undefined): boolean {
  if (!value || !key || key.length < MIN_KEY_LENGTH) return false;
  const given = Buffer.from(value);
  const expected = Buffer.from(key);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

/**
 * What to do with a request while the site is "under development":
 *
 * - the home page shows the coming-soon page, every other page redirects home;
 * - `?preview=<key>` starts a private preview (a cookie), after which the owner sees the real
 *   site; `?preview=off` ends it;
 * - with coming-soon mode off, everything is allowed.
 */
export function comingSoonDecision(input: ComingSoonInput): ComingSoonDecision {
  const { enabled, pathname, previewParam, previewCookie, previewKey } = input;
  if (!enabled) return { action: "allow" };

  if (previewParam === "off") return { action: "end-preview" };
  if (matchesKey(previewParam, previewKey)) return { action: "start-preview" };
  if (matchesKey(previewCookie, previewKey)) return { action: "allow" };

  return pathname === "/" ? { action: "show-coming-soon" } : { action: "redirect-home" };
}
