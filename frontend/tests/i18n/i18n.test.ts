import { describe, expect, it } from "vitest";

import { LANGUAGE, LOCALE, formatDate, messages } from "@/i18n";

describe("i18n", () => {
  it("formats dates for the site locale, the same for every visitor", () => {
    expect(LOCALE).toBe("en-GB");
    expect(formatDate("2026-10-01")).toBe("1 October 2026");
  });

  it("sets the page language", () => {
    expect(LANGUAGE).toBe("en");
  });

  it("builds sentences with values in them", () => {
    expect(messages.reviews.summary(4.5, 2)).toBe("4.5 out of 5 · 2 reviews");
    expect(messages.search.results(1)).toBe("1 service found");
  });
});
