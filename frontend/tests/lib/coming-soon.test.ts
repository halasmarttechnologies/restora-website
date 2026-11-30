import { describe, expect, it } from "vitest";

import { comingSoonDecision } from "@/lib/coming-soon";

const KEY = "a-long-secret-preview-key";
const base = {
  enabled: true,
  pathname: "/",
  previewParam: null,
  previewCookie: undefined,
  previewKey: KEY,
} as const;

describe("comingSoonDecision", () => {
  it("lets every request through when coming-soon mode is off", () => {
    expect(comingSoonDecision({ ...base, enabled: false, pathname: "/about" })).toEqual({
      action: "allow",
    });
  });

  it("shows the coming-soon page on the home page", () => {
    expect(comingSoonDecision(base)).toEqual({ action: "show-coming-soon" });
  });

  it.each(["/about", "/services/deep-tissue", "/book", "/coming-soon"])(
    "sends %s back to the home page",
    (pathname) => {
      expect(comingSoonDecision({ ...base, pathname })).toEqual({ action: "redirect-home" });
    },
  );

  it("starts a private preview with the right key", () => {
    expect(comingSoonDecision({ ...base, previewParam: KEY })).toEqual({ action: "start-preview" });
  });

  it("lets the owner browse the real site while previewing", () => {
    expect(comingSoonDecision({ ...base, pathname: "/about", previewCookie: KEY })).toEqual({
      action: "allow",
    });
  });

  it("ends the preview on request", () => {
    expect(comingSoonDecision({ ...base, previewParam: "off", previewCookie: KEY })).toEqual({
      action: "end-preview",
    });
  });

  it("ignores wrong keys and forged cookies", () => {
    expect(comingSoonDecision({ ...base, previewParam: "guess" })).toEqual({
      action: "show-coming-soon",
    });
    expect(
      comingSoonDecision({ ...base, pathname: "/about", previewCookie: "forged-cookie-value" }),
    ).toEqual({ action: "redirect-home" });
  });

  it("disables previews entirely when no key is configured", () => {
    expect(
      comingSoonDecision({ ...base, previewKey: undefined, previewParam: "", previewCookie: "" }),
    ).toEqual({ action: "show-coming-soon" });
  });

  it("refuses keys too short to be secret", () => {
    expect(comingSoonDecision({ ...base, previewKey: "short", previewParam: "short" })).toEqual({
      action: "show-coming-soon",
    });
  });
});
