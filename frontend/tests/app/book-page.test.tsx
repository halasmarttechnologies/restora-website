import { fireEvent, screen, within } from "@testing-library/react";
import type * as NextNavigation from "next/navigation";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import BookPage, { metadata } from "@/app/(site)/book/page";
import { WHATSAPP } from "@/constants/booking";
import { PAGE_SEO } from "@/constants/seo";

import { renderPage } from "./render-page";

let query = new URLSearchParams();
vi.mock("next/navigation", async (importOriginal) => ({
  ...(await importOriginal<typeof NextNavigation>()),
  useSearchParams: () => query,
}));

/** A Tuesday at noon in the UAE. */
const NOW = new Date("2026-12-08T12:00:00+04:00");
const FROM_SERVICE_PAGE = "service=sports-recovery&duration=90&date=2026-12-10&time=18:30";

const form = () => screen.getByRole("form", { name: "Book a treatment" });
const field = (role: "combobox" | "textbox", name: string) =>
  within(form()).getByRole(role, { name });
const type = (name: string, value: string) =>
  fireEvent.change(field("textbox", name), { target: { value } });
const choose = (name: string, value: string) =>
  fireEvent.change(field("combobox", name), { target: { value } });
const submit = () => fireEvent.click(within(form()).getByRole("button", { name: /WhatsApp/ }));
const quote = () => screen.getByRole("region", { name: "Your booking" });

function fillDetails() {
  type("Your name", "Jane Doe");
  choose("Emirate", "Dubai");
  type("Area, building and flat or villa", "Marina Gate 1, apt 1203");
}

describe("Book page", () => {
  let open: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(NOW);
    query = new URLSearchParams();
    open = vi.spyOn(window, "open").mockReturnValue(null);
  });

  afterEach(() => {
    vi.useRealTimers();
    open.mockRestore();
  });

  it("renders the booking form inside main", () => {
    renderPage(<BookPage />);

    const main = screen.getByRole("main");
    expect(
      within(main).getByRole("heading", { level: 1, name: "book a treatment" }),
    ).toBeInTheDocument();
    expect(within(main).getByRole("form", { name: "Book a treatment" })).toBeInTheDocument();
    expect(metadata.title).toBe(PAGE_SEO.book.title);
  });

  it("fills in the treatment, length, date and time chosen on a service page", () => {
    query = new URLSearchParams(FROM_SERVICE_PAGE);
    renderPage(<BookPage />);

    expect(field("combobox", "Treatment")).toHaveValue("sports-recovery");
    expect(within(form()).getByRole("radio", { name: "90 min" })).toBeChecked();
    expect(within(form()).getByRole("radio", { name: "Thursday, 10 December 2026" })).toBeChecked();
    expect(field("combobox", "Time")).toHaveValue("18:30");
    expect(quote()).toHaveTextContent("Thursday, 10 December 2026, 6:30 pm");
    expect(quote()).toHaveTextContent("AED 540");
  });

  it("ignores an unknown treatment and a date that has passed", () => {
    query = new URLSearchParams("service=<script>&duration=60&date=2026-12-01&time=18:30");
    renderPage(<BookPage />);

    expect(field("combobox", "Treatment")).toHaveValue("");
    expect(within(form()).queryByRole("radio", { checked: true })).toBeNull();
  });

  it("prices the booking for everyone in it", () => {
    query = new URLSearchParams(FROM_SERVICE_PAGE);
    renderPage(<BookPage />);

    choose("People", "2");

    expect(quote()).toHaveTextContent("AED 1,080");
    expect(quote()).toHaveTextContent("You save AED 300");
  });

  it("explains what's missing and opens nothing until the booking is complete", () => {
    renderPage(<BookPage />);

    submit();

    expect(screen.getByRole("alert")).toHaveTextContent("Please check the highlighted fields.");
    expect(field("combobox", "Treatment")).toHaveAccessibleDescription(
      "Please choose a treatment.",
    );
    expect(field("textbox", "Your name")).toHaveAccessibleDescription("Please enter your name.");
    expect(field("combobox", "Treatment")).toHaveFocus();
    expect(open).not.toHaveBeenCalled();
  });

  it("opens WhatsApp to Restora with the whole booking written out", () => {
    query = new URLSearchParams(FROM_SERVICE_PAGE);
    renderPage(<BookPage />);

    fillDetails();
    submit();

    expect(open).toHaveBeenCalledTimes(1);
    const [url, target, features] = open.mock.calls[0]!;
    const link = new URL(String(url));
    expect(link.origin + link.pathname).toBe(`https://wa.me/${WHATSAPP.number}`);
    expect(target).toBe("_blank");
    expect(features).toContain("noopener");

    const message = link.searchParams.get("text");
    expect(message).toContain("*Treatment:* Sports Recovery");
    expect(message).toContain("*Date:* Thursday, 10 December 2026");
    expect(message).toContain("*Time:* 6:30 pm (UAE time)");
    expect(message).toContain("*Quote:* AED 540 (grand opening price; usually AED 690)");
    expect(message).toContain("*Name:* Jane Doe");
    expect(message).toContain("*Location:* Marina Gate 1, apt 1203, Dubai");
  });

  it("confirms, with the reference and a link to open WhatsApp again", () => {
    query = new URLSearchParams(FROM_SERVICE_PAGE);
    renderPage(<BookPage />);

    fillDetails();
    submit();

    const sent = screen.getByRole("region", { name: /tap send in WhatsApp/ });
    expect(within(sent).getByText(/^RST-[2-9A-HJKMNP-Z]{6}$/).parentElement).toHaveTextContent(
      /^Booking reference RST-/,
    );
    expect(within(sent).getByRole("link", { name: "Open WhatsApp" })).toHaveAttribute(
      "href",
      String(open.mock.calls[0]![0]),
    );
    expect(within(sent).getByRole("link", { name: "Open WhatsApp" })).toHaveAttribute(
      "rel",
      "noopener noreferrer",
    );
  });

  it("goes back to the form, as typed, to change the booking", () => {
    query = new URLSearchParams(FROM_SERVICE_PAGE);
    renderPage(<BookPage />);

    fillDetails();
    submit();
    fireEvent.click(screen.getByRole("button", { name: "Change booking" }));

    expect(field("textbox", "Your name")).toHaveValue("Jane Doe");
    expect(field("combobox", "Time")).toHaveValue("18:30");
  });
});
