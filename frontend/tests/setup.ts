import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// jsdom does not implement media playback; give `play()` its browser shape (a promise) and
// make `pause()` a no-op instead of a "not implemented" error.
vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});

// jsdom has no modal <dialog> support; mimic what browsers do with `open` and the close event.
HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) {
  this.setAttribute("open", "");
};
HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) {
  this.removeAttribute("open");
  this.dispatchEvent(new Event("close"));
};

// Server Actions read the request headers (for the visitor's IP), which only exist in a real
// request. Each call gets a new address, so the rate limit never trips in other tests;
// tests/lib/form-rate-limit.test.ts pins one address to test the limit itself.
vi.mock("next/headers", () => ({
  headers: async () => new Headers({ "x-real-ip": crypto.randomUUID() }),
}));

afterEach(() => {
  cleanup();
});
