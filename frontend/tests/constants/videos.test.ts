import { readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

import { describe, expect, it } from "vitest";

import { VIDEOS } from "@/constants/videos";
import type { VideoAsset } from "@/types/video";

import { imageSize, mp4Info, publicFile } from "../helpers/public-files";

/**
 * A background video must stream smoothly on a phone connection, so its average bitrate is
 * capped rather than its size: a longer clip may be bigger, but never heavier per second.
 * Anything above this wants re-encoding (see "Adding or replacing a video" in the docs).
 */
const MAX_KBIT_PER_SECOND = 2000;
/** A muted background loop, not a film. */
const MAX_SECONDS = 60;

const entries: [string, VideoAsset][] = Object.entries(VIDEOS);

/** Every file under `public/videos`, as a site URL. */
function videoFiles(directory = publicFile("/videos")): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return videoFiles(path);
    return [`/videos/${relative(publicFile("/videos"), path).split(sep).join("/")}`];
  });
}

/** A video's poster and its other crops. */
const stills = ({ poster }: VideoAsset) => [poster, ...(poster.variants ?? [])];

describe.each(entries)("video %s", (_name, video) => {
  it("ends with a fallback file that every screen can use", () => {
    expect(video.sources.at(-1)?.media).toBeUndefined();
    video.sources.slice(0, -1).forEach(({ media }) => expect(media).toBeTruthy());
  });

  describe.each(video.sources.map(({ src }) => src))("file %s", (src) => {
    it("starts playing before it has fully downloaded", () => {
      const { boxes } = mp4Info(src);

      expect(boxes.indexOf("moov")).toBeGreaterThanOrEqual(0);
      expect(boxes.indexOf("moov")).toBeLessThan(boxes.indexOf("mdat"));
    });

    it("is a short loop, light enough per second to stream on a phone", () => {
      const { seconds } = mp4Info(src);
      const kbitPerSecond = (statSync(publicFile(src)).size * 8) / 1000 / seconds;

      expect(seconds).toBeLessThanOrEqual(MAX_SECONDS);
      expect(kbitPerSecond).toBeLessThan(MAX_KBIT_PER_SECOND);
    });
  });

  it.each(stills(video).map((still) => [still.src, still]))(
    "ships the poster %s at the size it declares",
    (_src, { src, width, height }) => {
      expect(imageSize(src)).toEqual([width, height]);
    },
  );
});

describe("the video library", () => {
  it("ships no video or poster the site never uses", () => {
    const used = new Set(
      entries.flatMap(([, video]) => [
        ...video.sources.map(({ src }) => src),
        ...stills(video).map(({ src }) => src),
      ]),
    );

    expect(videoFiles().filter((url) => !used.has(url))).toEqual([]);
  });
});

describe("the home hero", () => {
  const [desktop, mobile, fallback] = VIDEOS.hero.sources;

  it("plays a wide crop of the same film on laptops and desktops", () => {
    expect(desktop).toEqual({
      src: "/videos/hero/hero-wide-1080p-v2.mp4",
      media: "(min-width: 1024px)",
    });
  });

  it("plays its own upright video on phones and tablets held upright", () => {
    expect(mobile).toEqual({
      src: "/videos/hero/hero-mobile-v2.mp4",
      media: "(max-width: 1023px) and (orientation: portrait)",
    });
  });

  it("shows that video's first frame as the poster on the same screens", () => {
    expect(VIDEOS.hero.poster.variants).toEqual([
      expect.objectContaining({
        media: mobile.media,
        src: "/videos/hero/hero-poster-mobile-v2.webp",
      }),
    ]);
  });

  it("falls back to a smaller wide file elsewhere, e.g. a phone on its side", () => {
    expect(fallback).toEqual({ src: "/videos/hero/hero-wide-720p-v2.mp4" });
  });

  it("cuts every version from the same film, so each screen sees one piece of footage", () => {
    const lengths = VIDEOS.hero.sources.map(({ src }) => mp4Info(src).seconds);

    lengths.forEach((seconds) => expect(seconds).toBeCloseTo(lengths[0]!, 1));
  });
});
