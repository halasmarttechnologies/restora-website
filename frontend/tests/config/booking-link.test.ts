import { describe, expect, it } from "vitest";

import { bookingLinkProblems, isTrustedBookingUrl } from "@/config/booking-link";
import { BOOKING_URL, WHATSAPP } from "@/constants/booking";

describe("booking link guard", () => {
  it("accepts the site's own booking link and WhatsApp number", () => {
    expect(bookingLinkProblems()).toEqual([]);
    expect(isTrustedBookingUrl(BOOKING_URL)).toBe(true);
  });

  it.each([
    "https://l.fresha.com/3mzb0wnqg",
    "https://www.fresha.com/a/restora-dubai-home-service-dubai-safzp070",
  ])("trusts Fresha's own address %s", (url) => {
    expect(isTrustedBookingUrl(url)).toBe(true);
  });

  it.each([
    ["plain http", "http://l.fresha.com/3mzb0wnqg"],
    ["a look-alike domain", "https://fresha.com.evil.example/pay"],
    ["a subdomain trick", "https://l.fresha.com.attacker.net/3mzb0wnqg"],
    ["a credentials trick", "https://l.fresha.com@attacker.net/pay"],
    ["another site", "https://example.com/book"],
    ["a script URL", "javascript:alert(1)"],
    ["not a URL", "fresha"],
  ])("refuses %s", (_case, url) => {
    expect(isTrustedBookingUrl(url)).toBe(false);
    expect(bookingLinkProblems(url)).toHaveLength(1);
  });

  it("flags a changed WhatsApp number, and a display that doesn't match it", () => {
    expect(
      bookingLinkProblems(BOOKING_URL, { display: "+971 50 000 0000", number: "971500000000" }),
    ).toEqual([expect.stringContaining("WHATSAPP.number changed")]);
    expect(bookingLinkProblems(BOOKING_URL, { ...WHATSAPP, display: "+971 50 000 0000" })).toEqual([
      expect.stringContaining("WHATSAPP.display"),
    ]);
  });
});
