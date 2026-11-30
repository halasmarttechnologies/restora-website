import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import ComingSoonPage, { metadata } from "@/app/coming-soon/page";
import { COMING_SOON } from "@/constants/coming-soon";
import { SERVICES } from "@/constants/services";

import { imageSize } from "../helpers/public-files";

describe("Coming-soon page", () => {
  it("leads with “Under Development” and a countdown", () => {
    render(<ComingSoonPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Under Development" }),
    ).toBeInTheDocument();
    const timer = screen.getByRole("timer");
    ["Days", "Hours", "Minutes", "Seconds"].forEach((unit) =>
      expect(within(timer).getByText(unit)).toBeInTheDocument(),
    );
  });

  it("stands alone, without the site navbar or footer", () => {
    render(<ComingSoonPage />);

    expect(screen.queryByRole("navigation", { name: "Primary" })).toBeNull();
    expect(screen.queryByRole("contentinfo")).toBeNull();
  });

  it("shows the grand-opening offer and every price", () => {
    render(<ComingSoonPage />);

    const offer = screen.getByRole("region", { name: COMING_SOON.offer.heading });
    COMING_SOON.offer.prices.forEach(({ minutes, price, was }) => {
      const tile = within(offer).getByText(`${minutes} minutes`).closest("li")!;
      expect(within(tile).getByText(String(price))).toBeInTheDocument();
      expect(within(tile).getByText(`AED ${was}`).tagName).toBe("S");
    });
  });

  it("lists every treatment", () => {
    render(<ComingSoonPage />);

    const treatments = screen.getByRole("region", { name: "Treatments" });
    SERVICES.forEach(({ name, description }) => {
      expect(within(treatments).getByRole("heading", { level: 3, name })).toBeInTheDocument();
      expect(within(treatments).getByText(description)).toBeInTheDocument();
    });
  });

  it("lets customers book on WhatsApp and shows the hours", () => {
    render(<ComingSoonPage />);

    expect(screen.getByRole("link", { name: /\+971 55 968 5833/ })).toHaveAttribute(
      "href",
      "https://wa.me/971559685833",
    );
    COMING_SOON.contact.hours.forEach((line) => expect(screen.getByText(line)).toBeInTheDocument());
  });

  it("has its own title", () => {
    expect(metadata.title).toEqual(expect.stringContaining("Under Development"));
  });

  describe("link preview (while coming-soon mode is on)", () => {
    const PREVIEW = "/images/social/og-coming-soon.jpg";
    const images = () =>
      (metadata.openGraph?.images ?? []) as unknown as {
        url: string;
        width: number;
        height: number;
        alt: string;
      }[];

    it("shows the coming-soon page as a 1200×630 preview image", () => {
      expect(images()[0]).toMatchObject({ url: PREVIEW, width: 1200, height: 630 });
      expect(images()[0]!.alt).toEqual(expect.any(String));
      expect(imageSize(PREVIEW)).toEqual([1200, 630]);
    });

    it("keeps the site details and mentions the opening offer", () => {
      expect(metadata.openGraph).toMatchObject({ type: "website", siteName: "Restora" });
      expect(metadata.openGraph?.description).toContain("AED 350");
      expect(metadata.twitter).toMatchObject({ card: "summary_large_image" });
      expect(JSON.stringify(metadata.twitter)).toContain(PREVIEW);
    });
  });
});
