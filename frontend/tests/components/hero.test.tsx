import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { Hero } from "@/components/hero";
import type { HeroProps } from "@/components/hero";

import { videoAsset } from "../helpers/video-asset";

const content: HeroProps = {
  eyebrow: "Test eyebrow",
  heading: "Test heading",
  action: { label: "Test action", href: "/test" },
};

describe("Hero", () => {
  it("renders the eyebrow and the heading as the page's h1", () => {
    render(<Hero {...content} />);

    expect(screen.getByText("Test eyebrow")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "Test heading" })).toBeInTheDocument();
  });

  it("renders the call to action as a link", () => {
    render(<Hero {...content} />);

    expect(screen.getByRole("link", { name: "Test action" })).toHaveAttribute("href", "/test");
  });

  it("is a region labelled by its heading", () => {
    render(<Hero {...content} />);

    expect(screen.getByRole("region", { name: "Test heading" })).toBeInTheDocument();
  });

  it("renders a placeholder instead of a video when no video is supplied", () => {
    const { container } = render(<Hero {...content} />);

    expect(container.querySelector("video")).toBeNull();
    expect(container.querySelector("[data-hero-placeholder]")).not.toBeNull();
  });

  it("renders a muted, looping, inline background video when supplied", () => {
    const { container } = render(<Hero {...content} video={videoAsset("hero")} />);

    const video = container.querySelector("video");

    expect(video).not.toBeNull();
    expect(video?.querySelectorAll("source")).toHaveLength(3);
    expect(video?.muted).toBe(true);
    expect(video?.loop).toBe(true);
    expect(video).toHaveAttribute("playsinline");
    expect(container.querySelector("[data-hero-placeholder]")).toBeNull();
  });

  it("shows the poster straight away, full width and at high priority (it is above the fold)", () => {
    const { container } = render(<Hero {...content} video={videoAsset("hero")} />);

    const poster = container.querySelector("picture img");
    expect(poster).toHaveAttribute("sizes", "100vw");
    expect(poster).toHaveAttribute("loading", "eager");
    expect(poster).toHaveAttribute("fetchpriority", "high");
  });

  describe("video playback", () => {
    const video = videoAsset("hero");
    // `play` is stubbed in tests/setup.ts because jsdom has no media playback.
    const play = vi.mocked(HTMLMediaElement.prototype.play);

    beforeEach(() => play.mockClear());

    it("starts playing as soon as it mounts", () => {
      render(<Hero {...content} video={video} />);

      expect(play).toHaveBeenCalledTimes(1);
    });

    it("resumes playing when the page becomes visible again", () => {
      render(<Hero {...content} video={video} />);

      setVisibility("hidden");
      setVisibility("visible");

      expect(play).toHaveBeenCalledTimes(2);
    });

    it("does not throw when the browser blocks playback", async () => {
      play.mockRejectedValueOnce(new DOMException("Blocked", "NotAllowedError"));

      expect(() => render(<Hero {...content} video={video} />)).not.toThrow();
      await Promise.resolve();
    });
  });
});

function setVisibility(state: DocumentVisibilityState) {
  Object.defineProperty(document, "visibilityState", { value: state, configurable: true });
  fireEvent(document, new Event("visibilitychange"));
}
