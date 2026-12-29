import { describe, expect, it } from "vitest";

import { isExternal, linkTargetProps } from "@/lib/links";

describe("links", () => {
  it.each(["https://l.fresha.com/abc", "http://example.com", "https://wa.me/1"])(
    "opens %s in a new tab without access to this page",
    (href) => {
      expect(isExternal(href)).toBe(true);
      expect(linkTargetProps(href)).toEqual({ target: "_blank", rel: "noopener noreferrer" });
    },
  );

  it.each(["/services", "/#packages", "mailto:hello@example.com", "tel:+971559685833"])(
    "keeps %s in the same tab",
    (href) => {
      expect(isExternal(href)).toBe(false);
      expect(linkTargetProps(href)).toEqual({});
    },
  );
});
