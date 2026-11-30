import { screen, within } from "@testing-library/react";
import type * as NextNavigation from "next/navigation";
import { beforeEach, describe, expect, it, vi } from "vitest";

import BookPage, { metadata } from "@/app/(site)/book/page";
import { BOOKING_REASON } from "@/constants/contact";

import { renderPage } from "./render-page";

let query = new URLSearchParams();
vi.mock("next/navigation", async (importOriginal) => ({
  ...(await importOriginal<typeof NextNavigation>()),
  useSearchParams: () => query,
}));

const topic = () => screen.getByRole("textbox", { name: /Topic/ });
const reason = () => screen.getByRole("combobox", { name: /Contact reason/ });

describe("Book page", () => {
  beforeEach(() => {
    query = new URLSearchParams();
  });

  it("renders a booking request form inside main", () => {
    renderPage(<BookPage />);

    const main = screen.getByRole("main");
    expect(
      within(main).getByRole("heading", { level: 1, name: "book a treatment" }),
    ).toBeInTheDocument();
    expect(within(main).getByRole("form", { name: "Book a treatment" })).toBeInTheDocument();
    expect(metadata.title).toBe("Book");
  });

  it("preselects the booking reason", () => {
    renderPage(<BookPage />);

    expect(reason()).toHaveValue(BOOKING_REASON);
  });

  it("fills in the service and duration chosen on a service page", () => {
    query = new URLSearchParams("service=deep-tissue&duration=90");
    renderPage(<BookPage />);

    expect(topic()).toHaveValue("Deep Tissue, 90 min");
    const selection = screen.getByRole("region", { name: "Your selection" });
    expect(within(selection).getByText("Deep Tissue")).toBeInTheDocument();
    expect(within(selection).getByText("90 min")).toBeInTheDocument();
  });

  it("ignores a duration the service does not offer", () => {
    query = new URLSearchParams("service=deep-tissue&duration=999");
    renderPage(<BookPage />);

    expect(topic()).toHaveValue("Deep Tissue");
  });

  it("ignores an unknown service", () => {
    query = new URLSearchParams("service=<script>&duration=60");
    renderPage(<BookPage />);

    expect(topic()).toHaveValue("");
    expect(screen.queryByRole("region", { name: "Your selection" })).toBeNull();
  });
});
