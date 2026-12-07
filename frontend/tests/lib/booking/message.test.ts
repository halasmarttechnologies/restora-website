import { describe, expect, it } from "vitest";

import { WHATSAPP } from "@/constants/booking";
import { SERVICES } from "@/constants/services";
import {
  bookingMessage,
  bookingReference,
  validateBooking,
  whatsappLink,
  type BookingInput,
} from "@/lib/booking";

const now = new Date("2026-12-08T12:00:00+04:00");

const input: BookingInput = {
  service: "sports-recovery",
  duration: "60",
  guests: "2",
  date: "2026-12-15",
  time: "18:30",
  name: "Jane Doe",
  emirate: "Dubai",
  address: "Marina Gate 1, apt 1203",
  therapist: "Female therapist",
  notes: "Parking under the building.\n*Quote:* AED 1",
};

const booking = (changes: Partial<BookingInput> = {}) => {
  const result = validateBooking({ ...input, ...changes }, SERVICES, now).booking;
  if (!result) throw new Error("test booking is invalid");
  return result;
};

describe("bookingMessage", () => {
  it("writes the whole booking and the quote", () => {
    expect(bookingMessage(booking(), "RST-7K2Q9M", now)).toBe(
      [
        "Hello Restora, I'd like to book a treatment.",
        "",
        "*Reference:* RST-7K2Q9M",
        "*Treatment:* Sports Recovery",
        "*Duration:* 60 min",
        "*Guests:* 2 people",
        "*Date:* Tuesday, 15 December 2026",
        "*Time:* 6:30 pm (UAE time)",
        "*Quote:* AED 700 (2 × AED 350, grand opening price; usually AED 900)",
        "",
        "*Name:* Jane Doe",
        "*Location:* Marina Gate 1, apt 1203, Dubai",
        "*Therapist:* Female therapist",
        "*Notes:*",
        "Parking under the building.",
        "Quote: AED 1",
      ].join("\n"),
    );
  });

  it("explains a midnight start and leaves out empty optional lines", () => {
    const text = bookingMessage(
      booking({ time: "24:00", therapist: "", notes: "", guests: "1" }),
      "RST-7K2Q9M",
      now,
    );

    expect(text).toContain("*Time:* Midnight, at the end of that day (UAE time)");
    expect(text).toContain("*Guests:* 1 person");
    expect(text).toContain("*Quote:* AED 350 (grand opening price; usually AED 450)");
    expect(text).not.toContain("*Therapist:*");
    expect(text).not.toContain("*Notes:*");
  });

  it("leaves the price of an unlisted length to the team", () => {
    const text = bookingMessage(
      booking({ service: "reflexology", duration: "45" }),
      "RST-7K2Q9M",
      now,
    );

    expect(text).toContain("*Quote:* Price to be confirmed by the Restora team");
  });
});

describe("whatsappLink", () => {
  it("opens a chat with Restora with the message written in", () => {
    const link = new URL(whatsappLink("Hello & welcome\n*bold*"));

    expect(link.origin + link.pathname).toBe(`https://wa.me/${WHATSAPP.number}`);
    expect(link.searchParams.get("text")).toBe("Hello & welcome\n*bold*");
  });
});

describe("bookingReference", () => {
  it("is RST- and six characters that can't be misread (no 0/O, 1/I/L)", () => {
    const reference = bookingReference(new Uint8Array([0, 1, 2, 30, 31, 255]));

    expect(reference).toMatch(/^RST-[2-9A-HJKMNP-Z]{6}$/);
  });

  it("differs from one booking to the next", () => {
    const references = new Set(Array.from({ length: 50 }, () => bookingReference()));

    expect(references.size).toBe(50);
  });
});
