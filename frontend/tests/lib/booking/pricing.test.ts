import { describe, expect, it } from "vitest";

import { OFFER } from "@/constants/booking";
import { formatAed, quote } from "@/lib/booking";

const now = new Date("2026-12-08T12:00:00+04:00");

describe("quote", () => {
  it("prices one person at the offer price, with the regular price and the saving", () => {
    expect(quote(60, 1, now)).toEqual({
      perPerson: 350,
      regularPerPerson: 450,
      guests: 1,
      total: 350,
      regularTotal: 450,
      saving: 100,
      offer: true,
    });
  });

  it.each([
    [90, 540, 690],
    [120, 620, 800],
  ])("prices %i minutes at AED %i (usually %i)", (minutes, price, regular) => {
    expect(quote(minutes, 1, now)).toMatchObject({ perPerson: price, regularPerPerson: regular });
  });

  it("multiplies by the number of people", () => {
    expect(quote(90, 2, now)).toMatchObject({ total: 1080, regularTotal: 1380, saving: 300 });
  });

  it("leaves a length without a listed price to the team", () => {
    expect(quote(45, 1, now)).toBeNull();
  });

  it("switches back to regular prices once the offer ends", () => {
    const ended = { ...OFFER, endsAt: "2026-12-01T00:00:00+04:00" };

    expect(quote(60, 1, now, ended)).toMatchObject({
      perPerson: 450,
      saving: 0,
      offer: false,
    });
  });

  it("keeps the offer while its end is still ahead", () => {
    const running = { ...OFFER, endsAt: "2026-12-21T00:00:00+04:00" };

    expect(quote(60, 1, now, running)).toMatchObject({ perPerson: 350, offer: true });
  });
});

describe("formatAed", () => {
  it("writes amounts with a thousands separator", () => {
    expect(formatAed(1380)).toBe("AED 1,380");
  });
});
