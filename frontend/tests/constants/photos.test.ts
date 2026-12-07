import { readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

import { describe, expect, it } from "vitest";

import { COMING_SOON_PREVIEW, SOCIAL_PREVIEW } from "@/config/metadata";
import { ICONS, PHOTOS } from "@/constants/photos";
import type { StillImage } from "@/types/image";

import { imageSize, publicFile } from "../helpers/public-files";

/**
 * next/image re-encodes every photo per screen, so these budgets cap what the repository
 * stores, not what a visitor downloads. A photo above them wants re-encoding (see the docs).
 */
const MAX_PHOTO_KB = 450;
const MAX_ICON_KB = 80;

const photos: [string, StillImage][] = Object.entries(PHOTOS);
const icons: [string, StillImage][] = Object.entries(ICONS);

/** Every file under `public/images`, as a site URL. */
function imageFiles(directory = publicFile("/images")): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return imageFiles(path);
    return [`/images/${relative(publicFile("/images"), path).split(sep).join("/")}`];
  });
}

describe.each([...photos, ...icons])("image %s", (_name, { src, width, height }) => {
  it("is on disk at the size it declares", () => {
    expect(imageSize(src)).toEqual([width, height]);
  });
});

describe("the image library", () => {
  it.each(photos)("keeps the photo %s within its size budget", (_name, { src }) => {
    expect(statSync(publicFile(src)).size / 1024).toBeLessThan(MAX_PHOTO_KB);
  });

  it.each(icons)("keeps the icon %s within its size budget", (_name, { src }) => {
    expect(statSync(publicFile(src)).size / 1024).toBeLessThan(MAX_ICON_KB);
  });

  it("names every file once, so no picture is shipped under two paths", () => {
    const sources = [...photos, ...icons].map(([, { src }]) => src);

    expect(new Set(sources).size).toBe(sources.length);
  });

  it("ships no image the site never uses", () => {
    const used = new Set([
      ...[...photos, ...icons].map(([, { src }]) => src),
      SOCIAL_PREVIEW.url,
      COMING_SOON_PREVIEW.url,
    ]);

    expect(imageFiles().filter((url) => !used.has(url))).toEqual([]);
  });
});
