import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { metadata } from "@/app/layout";
import manifest from "@/app/manifest";

import nextConfig from "../../next.config";

/** Path of a public URL on disk (tests run from the frontend workspace root). */
const publicFile = (url: string) => join(process.cwd(), "public", url);

/** Width × height read straight from a PNG or JPEG file's header. */
function imageSize(url: string): [number, number] {
  const bytes = readFileSync(publicFile(url));
  if (bytes.readUInt32BE(0) === 0x89504e47) return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
  // JPEG: walk the segments to the start-of-frame marker.
  let offset = 2;
  while (offset < bytes.length) {
    const marker = bytes.readUInt16BE(offset);
    if (marker >= 0xffc0 && marker <= 0xffc2) {
      return [bytes.readUInt16BE(offset + 7), bytes.readUInt16BE(offset + 5)];
    }
    offset += 2 + bytes.readUInt16BE(offset + 2);
  }
  throw new Error(`Could not read the size of ${url}`);
}

const asArray = <T>(value: T | readonly T[] | undefined): readonly T[] =>
  value === undefined ? [] : Array.isArray(value) ? value : [value as T];

describe("favicon and app icons", () => {
  const icons = metadata.icons as {
    icon: readonly { url: string; sizes?: string; type?: string }[];
    apple: readonly { url: string; sizes?: string }[];
  };

  it("declares a multi-size favicon and large PNG icons", () => {
    expect(icons.icon).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ url: "/icons/favicon.ico", sizes: "48x48" }),
        expect.objectContaining({ url: "/icons/icon-192.png", sizes: "192x192" }),
        expect.objectContaining({ url: "/icons/icon-512.png", sizes: "512x512" }),
      ]),
    );
    expect(icons.apple).toEqual([
      expect.objectContaining({ url: "/icons/apple-touch-icon.png", sizes: "180x180" }),
    ]);
  });

  it("ships every declared PNG icon at its declared size", () => {
    [...icons.icon, ...icons.apple]
      .filter(({ url }) => url.endsWith(".png"))
      .forEach(({ url, sizes }) => {
        const [width, height] = imageSize(url);
        expect(`${width}x${height}`, url).toBe(sizes);
      });
  });

  it("ships a favicon.ico containing 16, 32 and 48 px images", () => {
    const ico = readFileSync(publicFile("/icons/favicon.ico"));
    const count = ico.readUInt16LE(4);
    const sizes = Array.from({ length: count }, (_, index) => ico[6 + index * 16] || 256);

    expect(sizes.sort((a, b) => a - b)).toEqual([16, 32, 48]);
  });

  it("serves /favicon.ico for tools that ask for it directly", async () => {
    const rewrites = await nextConfig.rewrites?.();
    const list = Array.isArray(rewrites) ? rewrites : (rewrites?.beforeFiles ?? []);

    expect(list).toContainEqual({ source: "/favicon.ico", destination: "/icons/favicon.ico" });
  });

  it("describes the installed app with regular and maskable icons", () => {
    const app = manifest();

    expect(app.name).toBe("Restora");
    expect(app.icons).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ src: "/icons/icon-192.png", sizes: "192x192" }),
        expect.objectContaining({ src: "/icons/icon-512.png", sizes: "512x512" }),
        expect.objectContaining({ src: "/icons/icon-maskable-512.png", purpose: "maskable" }),
      ]),
    );
    app.icons?.forEach(({ src, sizes }) => {
      expect(existsSync(publicFile(src)), src).toBe(true);
      expect(imageSize(src).join("x"), src).toBe(sizes);
    });
  });
});

describe("link previews", () => {
  const PREVIEW = "/images/social/og-image.jpg";

  it("shares a 1200×630 preview image with a description", () => {
    const images = asArray(metadata.openGraph?.images) as {
      url: string;
      width: number;
      height: number;
      alt: string;
    }[];

    expect(metadata.openGraph).toMatchObject({ type: "website", siteName: "Restora" });
    expect(metadata.openGraph?.description).toEqual(expect.any(String));
    expect(images[0]).toMatchObject({ url: PREVIEW, width: 1200, height: 630 });
    expect(images[0]!.alt).toEqual(expect.any(String));
    expect(imageSize(PREVIEW)).toEqual([1200, 630]);
  });

  it("does not point every page's preview at the home page", () => {
    expect(metadata.openGraph).not.toHaveProperty("url");
  });

  it("uses a large image card on X / Twitter", () => {
    expect(metadata.twitter).toMatchObject({ card: "summary_large_image" });
    expect(JSON.stringify(metadata.twitter)).toContain(PREVIEW);
  });

  it("lets other sites' preview cards load the image", async () => {
    const rules = (await nextConfig.headers?.()) ?? [];
    const social = rules.find(({ source }) => source === "/images/social/:path*");

    expect(social?.headers).toContainEqual({
      key: "Cross-Origin-Resource-Policy",
      value: "cross-origin",
    });
  });
});
