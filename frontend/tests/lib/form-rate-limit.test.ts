import { beforeEach, describe, expect, it, vi } from "vitest";

/** Every request in this file comes from the same visitor. */
vi.mock("next/headers", () => ({
  headers: async () => new Headers({ "x-forwarded-for": "203.0.113.7, 10.0.0.1" }),
}));

const formData = (fields: Record<string, string>) => {
  const data = new FormData();
  Object.entries(fields).forEach(([key, value]) => data.set(key, value));
  return data;
};

describe("form rate limits", () => {
  beforeEach(() => {
    vi.resetModules(); // A fresh limiter (and empty memory) for each test.
  });

  it("refuses a sixth newsletter sign-up from one visitor within ten minutes", async () => {
    const { subscribeToNewsletter } = await import("@/actions/newsletter");
    const { NEWSLETTER_IDLE } = await import("@/lib/newsletter");
    const signUp = () =>
      subscribeToNewsletter(NEWSLETTER_IDLE, formData({ email: "jane@example.com" }));

    for (let attempt = 0; attempt < 5; attempt += 1) {
      expect((await signUp()).status).toBe("success");
    }
    expect(await signUp()).toEqual({
      status: "error",
      message: "Too many attempts from your connection. Please try again in a few minutes.",
    });
  });

  it("refuses a sixth contact message, keeping what the visitor typed", async () => {
    const { sendContactMessage } = await import("@/actions/contact");
    const { CONTACT_IDLE } = await import("@/lib/contact");
    const { CONTACT_REASONS } = await import("@/constants/contact");
    const fields = {
      name: "Jane Doe",
      email: "jane@example.com",
      reason: CONTACT_REASONS[0]!,
      topic: "Moving my appointment",
      details: "Could I move my Friday booking to Saturday morning?",
    };
    const send = () => sendContactMessage(CONTACT_IDLE, formData(fields));

    for (let attempt = 0; attempt < 5; attempt += 1) {
      expect((await send()).status).toBe("success");
    }
    const refused = await send();
    expect(refused).toMatchObject({ status: "error", errors: {} });
    expect(refused.status === "error" && refused.values.name).toBe("Jane Doe");
  });
});
