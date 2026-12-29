import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { publicFile } from "../helpers/public-files";

const DAY = 24 * 60 * 60 * 1000;
const text = readFileSync(publicFile(".well-known/security.txt"), "utf8");
const field = (name: string) => new RegExp(`^${name}: (.+)$`, "m").exec(text)?.[1];

describe("security.txt (RFC 9116)", () => {
  it("tells researchers how to reach Restora", () => {
    expect(field("Contact")).toMatch(/^(https:|mailto:|tel:)/);
    expect(field("Canonical")).toBe("https://www.restora.ae/.well-known/security.txt");
  });

  // Fails a month before it expires, as a reminder to renew the date.
  it("has an expiry date between one month and one year away", () => {
    const expires = Date.parse(field("Expires") ?? "");
    const left = expires - Date.now();

    expect(left).toBeGreaterThan(30 * DAY);
    expect(left).toBeLessThanOrEqual(366 * DAY);
  });
});
