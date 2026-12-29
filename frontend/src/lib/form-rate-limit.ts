import { headers } from "next/headers";

import { createRateLimiter } from "./rate-limit";

const TEN_MINUTES = 10 * 60 * 1000;

/** Submissions allowed per visitor: generous for a person, useless for a spam script. */
const LIMITERS = {
  contact: createRateLimiter({ limit: 5, windowMs: TEN_MINUTES }),
  newsletter: createRateLimiter({ limit: 5, windowMs: TEN_MINUTES }),
} as const;

export type RateLimitedForm = keyof typeof LIMITERS;

/**
 * The visitor's IP address. On Vercel, `x-real-ip` and the first `x-forwarded-for` entry are
 * set by Vercel's edge, not taken from the visitor, so they can't be spoofed to dodge the limit.
 */
async function visitorAddress(): Promise<string> {
  const request = await headers();
  return (
    request.get("x-real-ip") || request.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
  );
}

/** Counts one submission of `form` for this visitor; `false` once they are over the limit. */
export async function allowFormSubmission(form: RateLimitedForm): Promise<boolean> {
  return LIMITERS[form](await visitorAddress());
}
