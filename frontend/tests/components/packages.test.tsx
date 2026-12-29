import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Packages, type PackagesProps } from "@/components/packages";
import { PACKAGES_CONTENT } from "@/constants/packages";

const SAMPLE: PackagesProps = {
  heading: "packages & pricing",
  intro: "The same price for every treatment.",
  groups: [
    {
      heading: "Sessions",
      items: [{ name: "60 min", price: 350, usualPrice: 450, note: "Per person", href: "/book" }],
    },
    {
      heading: "Packages",
      items: [{ name: "VIP membership", price: 10000, href: "https://wa.me/1?text=vip" }],
    },
  ],
};

const card = (name: string) => screen.getByRole("heading", { level: 4, name }).closest("article")!;

describe("Packages", () => {
  it("is a labelled region that other pages can link to as #packages", () => {
    render(<Packages {...SAMPLE} />);

    expect(screen.getByRole("region", { name: "packages & pricing" })).toHaveAttribute(
      "id",
      "packages",
    );
  });

  it("lists each group under its own heading", () => {
    render(<Packages {...SAMPLE} />);

    expect(
      within(screen.getByRole("list", { name: "Sessions" })).getAllByRole("listitem"),
    ).toHaveLength(1);
    expect(
      within(screen.getByRole("list", { name: "Packages" })).getAllByRole("listitem"),
    ).toHaveLength(1);
  });

  it("strikes through the usual price while an offer runs, and reads it out", () => {
    render(<Packages {...SAMPLE} />);

    expect(card("60 min")).toHaveTextContent("AED 350, Usually AED 450");
    expect(card("60 min")).toHaveTextContent("Per person");
  });

  it("books a session on the booking form", () => {
    render(<Packages {...SAMPLE} />);

    const link = within(card("60 min")).getByRole("link", { name: "Book now: 60 min" });
    expect(link).toHaveAttribute("href", "/book");
    expect(link).not.toHaveAttribute("target");
  });

  it("books a package on WhatsApp, in a new tab", () => {
    render(<Packages {...SAMPLE} />);

    const link = within(card("VIP membership")).getByRole("link", {
      name: "Book now: VIP membership, opens in a new tab",
    });
    expect(link).toHaveAttribute("href", "https://wa.me/1?text=vip");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});

describe("PACKAGES_CONTENT", () => {
  const [sessions, packages] = PACKAGES_CONTENT.groups;

  it("prices one session of each length at the regular price, per person, booked on Fresha", () => {
    expect(sessions?.items.map(({ name, price }) => [name, price])).toEqual([
      ["60 min", 450],
      ["90 min", 690],
      ["120 min", 800],
    ]);
    expect(sessions?.items.every(({ href }) => href === "https://l.fresha.com/3mzb0wnqg")).toBe(
      true,
    );
  });

  it("lists the 10-session package and the VIP membership", () => {
    expect(packages?.items.map(({ name, price }) => [name, price])).toEqual([
      ["10-session package", 3900],
      ["VIP membership", 10000],
    ]);
  });

  it("books a package with a WhatsApp message naming it and its price", () => {
    const href = packages?.items[0]?.href ?? "";
    const url = new URL(href);

    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/971559685833");
    expect(url.searchParams.get("text")).toBe(
      "Hello Restora, I'd like to book the 10-session package (AED 3,900).",
    );
  });
});
