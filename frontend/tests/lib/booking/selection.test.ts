import { describe, expect, it } from "vitest";

import { SERVICES } from "@/constants/services";
import { getBookingSelection } from "@/lib/booking";

const now = new Date("2026-12-08T12:00:00+04:00");
const select = (query: string) =>
  getBookingSelection(Object.fromEntries(new URLSearchParams(query)), SERVICES, now);

describe("getBookingSelection", () => {
  it("reads the treatment, length, date and time chosen on a service page", () => {
    expect(select("service=deep-tissue&duration=90&date=2026-12-10&time=18:30")).toMatchObject({
      service: { name: "Deep Tissue" },
      minutes: 90,
      date: "2026-12-10",
      time: 18 * 60 + 30,
    });
  });

  it("ignores an unknown service, including attempts to inject markup", () => {
    expect(select("service=<script>&duration=60")).toBeNull();
    expect(select("service=../admin")).toBeNull();
  });

  it("drops a length the treatment doesn't offer", () => {
    const selection = select("service=deep-tissue&duration=999");

    expect(selection?.service.name).toBe("Deep Tissue");
    expect(selection?.minutes).toBeUndefined();
  });

  it("drops a past date, and the time with it", () => {
    const selection = select("service=deep-tissue&duration=60&date=2026-12-01&time=18:30");

    expect(selection?.date).toBeUndefined();
    expect(selection?.time).toBeUndefined();
  });

  it("keeps a valid date but drops a time it doesn't offer", () => {
    const selection = select("service=deep-tissue&duration=60&date=2026-12-10&time=10:15");

    expect(selection?.date).toBe("2026-12-10");
    expect(selection?.time).toBeUndefined();
  });
});
