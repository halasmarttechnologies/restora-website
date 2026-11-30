import { describe, expect, it } from "vitest";

import { timeLeft } from "@/lib/countdown";

const TARGET = Date.parse("2026-12-03T09:00:00+04:00");
const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

describe("timeLeft", () => {
  it("splits the remaining time into days, hours, minutes and seconds", () => {
    const now = TARGET - (DAY + 2 * HOUR + 3 * MINUTE + 4 * SECOND);

    expect(timeLeft(TARGET, now)).toEqual({
      days: 1,
      hours: 2,
      minutes: 3,
      seconds: 4,
      done: false,
    });
  });

  it("counts a full two days at the start", () => {
    expect(timeLeft(TARGET, TARGET - 2 * DAY)).toMatchObject({ days: 2, hours: 0, done: false });
  });

  it("is done at and after the target, never negative", () => {
    expect(timeLeft(TARGET, TARGET)).toEqual({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      done: true,
    });
    expect(timeLeft(TARGET, TARGET + HOUR)).toMatchObject({ days: 0, seconds: 0, done: true });
  });
});
