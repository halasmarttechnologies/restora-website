import { describe, expect, it } from "vitest";

import { OFFER, type Offer } from "@/constants/booking";
import { activeOffer, formatAed, quote } from "@/lib/booking";

const now = new Date("2026-12-08T12:00:00+04:00");

/** A sample offer, so these tests don't depend on whether one is running on the site. */
const SAMPLE_OFFER: Offer = {
  name: "Grand opening",
  note: "First 2 weeks only",
  summary: "60-minute massage AED 350 · usually AED 450",
  prices: { 60: 350, 90: 540, 120: 620 },
  endsAt: null,
};

describe("quote at regular prices", () => {
  it("prices one person at the regular price, with nothing saved", () => {
    expect(quote(60, 1, now, null)).toEqual({
      perPerson: 450,
      regularPerPerson: 450,
      guests: 1,
      total: 450,
      regularTotal: 450,
      saving: 0,
      offer: false,
    });
  });

  it.each([
    [90, 690],
    [120, 800],
  ])("prices %i minutes at AED %i", (minutes, price) => {
    expect(quote(minutes, 1, now, null)).toMatchObject({ perPerson: price, offer: false });
  });

  it("multiplies by the number of people", () => {
    expect(quote(90, 2, now, null)).toMatchObject({ total: 1380, saving: 0 });
  });

  it("leaves a length without a listed price to the team", () => {
    expect(quote(45, 1, now, null)).toBeNull();
  });

  it("uses regular prices on the site while no offer runs", () => {
    expect(OFFER).toBeNull();
    expect(quote(60, 1, now)).toMatchObject({ perPerson: 450, offer: false });
  });
});

describe("quote with an offer", () => {
  it("prices one person at the offer price, with the regular price and the saving", () => {
    expect(quote(60, 1, now, SAMPLE_OFFER)).toEqual({
      perPerson: 350,
      regularPerPerson: 450,
      guests: 1,
      total: 350,
      regularTotal: 450,
      saving: 100,
      offer: true,
    });
  });

  it("multiplies the saving by the number of people", () => {
    expect(quote(90, 2, now, SAMPLE_OFFER)).toMatchObject({
      total: 1080,
      regularTotal: 1380,
      saving: 300,
    });
  });

  it("charges the regular price for a length the offer leaves out", () => {
    const partial: Offer = { ...SAMPLE_OFFER, prices: { 60: 350 } };

    expect(quote(90, 1, now, partial)).toMatchObject({ perPerson: 690, offer: false });
  });

  it("switches back to regular prices once the offer ends", () => {
    const ended: Offer = { ...SAMPLE_OFFER, endsAt: "2026-12-01T00:00:00+04:00" };

    expect(quote(60, 1, now, ended)).toMatchObject({ perPerson: 450, saving: 0, offer: false });
  });

  it("keeps the offer while its end is still ahead", () => {
    const running: Offer = { ...SAMPLE_OFFER, endsAt: "2026-12-21T00:00:00+04:00" };

    expect(quote(60, 1, now, running)).toMatchObject({ perPerson: 350, offer: true });
  });
});

describe("activeOffer", () => {
  it("is null without an offer", () => {
    expect(activeOffer(now, null)).toBeNull();
  });

  it("assumes a dated offer runs before the clock is known (pre-built pages)", () => {
    const dated: Offer = { ...SAMPLE_OFFER, endsAt: "2026-12-01T00:00:00+04:00" };

    expect(activeOffer(null, dated)).toBe(dated);
    expect(activeOffer(now, dated)).toBeNull();
  });
});

describe("formatAed", () => {
  it("writes amounts with a thousands separator", () => {
    expect(formatAed(1380)).toBe("AED 1,380");
    expect(formatAed(10000)).toBe("AED 10,000");
  });
});
