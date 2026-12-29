import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Home from "@/app/(site)/page";
import {
  HOME_BRAND_STORY,
  HOME_EDITORIAL,
  HOME_FEATURE_BANNER,
  HOME_HERO,
  HOME_MILESTONE,
} from "@/constants/home";
import { VIDEOS } from "@/constants/videos";

import { renderPage } from "./render-page";

describe("Home page", () => {
  it("alternates videos and photos in the you + restora gallery, opening and closing on a video", () => {
    const { items } = HOME_BRAND_STORY.gallery;

    expect(items.map(({ type }) => type)).toEqual(
      items.map((_item, index) => (index % 2 === 0 ? "video" : "image")),
    );
  });

  it("shows every gallery video at least once", () => {
    const shown = HOME_BRAND_STORY.gallery.items.flatMap((item) =>
      item.type === "video" ? [item.video] : [],
    );
    const galleryVideos = Object.entries(VIDEOS)
      .filter(([name]) => name.startsWith("gallery"))
      .map(([, video]) => video);

    expect(new Set(shown)).toEqual(new Set(galleryVideos));
  });

  it("renders the hero inside the main landmark", () => {
    renderPage(<Home />);

    expect(screen.getByRole("main")).toContainElement(
      screen.getByRole("heading", { level: 1, name: HOME_HERO.heading }),
    );
  });

  it("renders every home section inside the main landmark", () => {
    renderPage(<Home />);

    const main = screen.getByRole("main");
    const { gallery, values } = HOME_BRAND_STORY;
    [
      "Featured services",
      HOME_FEATURE_BANNER.heading,
      HOME_EDITORIAL.carousel.heading,
      ...HOME_EDITORIAL.stories.map(({ heading }) => heading),
      gallery.heading,
      values.heading,
      "packages & pricing",
      HOME_MILESTONE.heading,
    ].forEach((name) => expect(main).toContainElement(screen.getByRole("region", { name })));
  });

  it("sends every booking to Fresha, in a new tab, and nothing to the old /book page", () => {
    const { container } = renderPage(<Home />);

    expect(container.querySelectorAll('a[href="/book"]')).toHaveLength(0);
    const fresha = [...container.querySelectorAll('a[href="https://l.fresha.com/3mzb0wnqg"]')];
    // Hero, navbar, the 60/90/120 cards, the closing banner and the footer, at least.
    expect(fresha.length).toBeGreaterThanOrEqual(7);
    fresha.forEach((link) => {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });
    expect(screen.getByRole("link", { name: HOME_MILESTONE.action.label })).toHaveAttribute(
      "href",
      "https://l.fresha.com/3mzb0wnqg",
    );
  });

  it("ends with packages and pricing, then the closing banner, just before the footer", () => {
    renderPage(<Home />);

    const sections = [...screen.getByRole("main").children];
    const headingOf = (section: Element | undefined) =>
      section?.getAttribute("aria-labelledby") &&
      document.getElementById(section.getAttribute("aria-labelledby") ?? "")?.textContent;
    expect(sections.slice(-2).map(headingOf)).toEqual([
      "packages & pricing",
      HOME_MILESTONE.heading,
    ]);
  });
});
