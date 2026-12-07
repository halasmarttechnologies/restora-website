import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { AutoplayVideo } from "@/components/autoplay-video";

import { TALL, videoAsset } from "../helpers/video-asset";

// `play` and `pause` are stubbed in tests/setup.ts because jsdom has no media playback.
const play = vi.mocked(HTMLMediaElement.prototype.play);

const video = videoAsset();
const SIZES = "100vw";

/** Replaces IntersectionObserver with one the test can trigger by hand. */
function mockIntersectionObserver() {
  let notify: (visible: boolean) => void = () => {};
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: IntersectionObserverCallback) {
        notify = (visible) =>
          callback([{ isIntersecting: visible } as IntersectionObserverEntry], this as never);
      }
      observe() {}
      disconnect() {}
    },
  );
  return (visible: boolean) => act(() => notify(visible));
}

function mockReducedMotion(reduce: boolean) {
  vi.stubGlobal("matchMedia", (query: string) => ({ matches: reduce, media: query }));
}

function mockSaveData(saveData: boolean) {
  Object.defineProperty(navigator, "connection", { value: { saveData }, configurable: true });
}

const renderVideo = (props: Partial<Parameters<typeof AutoplayVideo>[0]> = {}) =>
  render(<AutoplayVideo video={video} sizes={SIZES} {...props} />);

describe("AutoplayVideo", () => {
  beforeEach(() => play.mockClear());
  afterEach(() => {
    vi.unstubAllGlobals();
    Reflect.deleteProperty(navigator, "connection");
  });

  it("is muted, looping and inline, and hidden from screen readers when decorative", () => {
    const { container } = renderVideo();

    const element = container.querySelector("video")!;
    expect(element.muted).toBe(true);
    expect(element.loop).toBe(true);
    expect(element).toHaveAttribute("playsinline");
    expect(element).toHaveAttribute("aria-hidden", "true");
  });

  it("is announced by its label when it is content", () => {
    renderVideo({ label: "A relaxing massage" });

    expect(screen.getByLabelText("A relaxing massage").tagName).toBe("VIDEO");
  });

  describe("loading", () => {
    it("lists every file with its screen rule, in order, so the browser picks one", () => {
      const { container } = renderVideo();

      const sources = [...container.querySelectorAll("video source")];
      expect(sources.map((source) => source.getAttribute("src"))).toEqual(
        video.sources.map(({ src }) => src),
      );
      expect(sources.map((source) => source.getAttribute("media"))).toEqual(
        video.sources.map(({ media }) => media ?? null),
      );
      sources.forEach((source) => expect(source).toHaveAttribute("type", "video/mp4"));
    });

    it("downloads nothing until it is about to play", () => {
      const { container } = renderVideo({ eager: true });

      const element = container.querySelector("video")!;
      expect(element).toHaveAttribute("preload", "none");
      expect(element.autoplay).toBe(false);
    });
  });

  describe("poster", () => {
    const poster = (container: HTMLElement) => container.querySelector("picture img")!;

    it("shows the opening frame at once, as a decorative, optimised image", () => {
      const { container } = renderVideo();

      const image = poster(container);
      expect(image).toHaveAttribute("alt", "");
      expect(image.getAttribute("srcset")).toContain(encodeURIComponent(video.poster.src));
      expect(image).toHaveAttribute("sizes", SIZES);
    });

    it("switches to the tall crop on phones", () => {
      const { container } = renderVideo();

      const source = container.querySelector("picture source")!;
      expect(source).toHaveAttribute("media", TALL);
      expect(source.getAttribute("srcset")).toContain(
        encodeURIComponent(video.poster.variants![0]!.src),
      );
      expect(source).toHaveAttribute("sizes", SIZES);
    });

    it("sits behind the video, so the first frame replaces it seamlessly", () => {
      const { container } = renderVideo();

      const picture = container.querySelector("picture")!;
      const element = container.querySelector("video")!;
      expect(picture.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING).toBe(
        Node.DOCUMENT_POSITION_FOLLOWING,
      );
    });

    it("loads lazily below the fold", () => {
      const { container } = renderVideo();

      expect(poster(container)).toHaveAttribute("loading", "lazy");
      expect(poster(container)).not.toHaveAttribute("fetchpriority");
    });

    it("loads first, at high priority, when eager (above the fold)", () => {
      const { container } = renderVideo({ eager: true });

      expect(poster(container)).toHaveAttribute("loading", "eager");
      expect(poster(container)).toHaveAttribute("fetchpriority", "high");
    });
  });

  describe("playback", () => {
    it("plays only while on screen", () => {
      const setVisible = mockIntersectionObserver();
      renderVideo();
      expect(play).not.toHaveBeenCalled();

      setVisible(true);
      expect(play).toHaveBeenCalledTimes(1);
    });

    it("does not start by itself when the visitor prefers reduced motion", () => {
      mockReducedMotion(true);
      renderVideo();

      expect(play).not.toHaveBeenCalled();
    });

    it("does not start by itself when the visitor is saving data", () => {
      mockSaveData(true);
      renderVideo();

      expect(play).not.toHaveBeenCalled();
    });

    it("offers a play / pause button", () => {
      mockReducedMotion(true);
      renderVideo();

      fireEvent.click(screen.getByRole("button", { name: "Play video" }));

      expect(play).toHaveBeenCalledTimes(1);
    });
  });
});
