import { describe, expect, it } from "vitest";

import { createRateLimiter } from "@/lib/rate-limit";

const MINUTE = 60_000;

describe("createRateLimiter", () => {
  it("allows up to the limit in the window, then refuses", () => {
    const allow = createRateLimiter({ limit: 3, windowMs: 10 * MINUTE });

    expect([1, 2, 3, 4].map((n) => allow("visitor", n))).toEqual([true, true, true, false]);
  });

  it("counts each key on its own", () => {
    const allow = createRateLimiter({ limit: 1, windowMs: MINUTE });

    expect(allow("a", 0)).toBe(true);
    expect(allow("b", 0)).toBe(true);
    expect(allow("a", 1)).toBe(false);
  });

  it("allows again once the oldest call leaves the window", () => {
    const allow = createRateLimiter({ limit: 2, windowMs: MINUTE });
    allow("visitor", 0);
    allow("visitor", 30_000);

    expect(allow("visitor", 59_999)).toBe(false);
    expect(allow("visitor", 60_000)).toBe(true);
  });

  it("forgets the least recent keys past its memory limit", () => {
    const allow = createRateLimiter({ limit: 1, windowMs: MINUTE, maxKeys: 2 });
    allow("first", 0);
    allow("second", 1);
    allow("third", 2); // "first" is dropped to stay at two keys.

    expect(allow("first", 3)).toBe(true);
    expect(allow("third", 3)).toBe(false);
  });
});
