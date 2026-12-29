import { afterEach, describe, expect, it } from "vitest";

import nextConfig from "../../next.config";

async function headersFor(path: string) {
  const rules = (await nextConfig.headers?.()) ?? [];
  const rule = rules.find(({ source }) => source === "/:path*");
  expect(rule, `no header rule covers ${path}`).toBeDefined();
  return Object.fromEntries((rule?.headers ?? []).map(({ key, value }) => [key, value]));
}

describe("next.config security", () => {
  it("enables React Strict Mode", () => {
    expect(nextConfig.reactStrictMode).toBe(true);
  });

  it("caps Server Action uploads below Vercel's 4.5 MB request limit", () => {
    expect(nextConfig.experimental?.serverActions?.bodySizeLimit).toBe("4.5mb");
  });

  it("hides the framework and ships no browser source maps", () => {
    expect(nextConfig.poweredByHeader).toBe(false);
    expect(nextConfig.productionBrowserSourceMaps).toBe(false);
  });

  it("sends a restrictive Content-Security-Policy on every route", async () => {
    const csp = (await headersFor("/"))["Content-Security-Policy"];

    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain("base-uri 'self'");
    expect(csp).toContain("form-action 'self'");
    expect(csp).toContain("frame-ancestors 'none'");
  });

  it("sends the standard hardening headers", async () => {
    const headers = await headersFor("/");

    expect(headers).toMatchObject({
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "DENY",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Cross-Origin-Opener-Policy": "same-origin",
      "Cross-Origin-Resource-Policy": "same-origin",
    });
    expect(headers["Permissions-Policy"]).toContain("camera=()");
  });
});

describe("next.config caching for repeat visits", () => {
  const THIRTY_DAYS = 60 * 60 * 24 * 30;

  async function cacheControlFor(source: string) {
    const rules = (await nextConfig.headers?.()) ?? [];
    const rule = rules.find((candidate) => candidate.source === source);
    return rule?.headers.find(({ key }) => key === "Cache-Control")?.value;
  }

  it("keeps optimised images in the cache for at least 30 days", () => {
    expect(nextConfig.images?.minimumCacheTTL).toBeGreaterThanOrEqual(THIRTY_DAYS);
  });

  it("serves photos as WebP at quality 95, so dark skin and towel texture survive", () => {
    expect(nextConfig.images?.formats).toEqual(["image/webp"]);
    // One allowed quality: every image (with or without a `quality` prop) is served at it.
    expect(nextConfig.images?.qualities).toEqual([95]);
  });

  it.each(["/images/:path*", "/videos/:path*"])(
    "lets browsers keep %s for 30 days and refresh them in the background",
    async (source) => {
      const value = await cacheControlFor(source);

      expect(value).toContain("public");
      expect(value).toContain(`max-age=${THIRTY_DAYS}`);
      expect(value).toContain("stale-while-revalidate");
    },
  );
});

describe("next.config search indexing", () => {
  const original = process.env.VERCEL_ENV;
  const robotsHeader = async () =>
    ((await nextConfig.headers?.()) ?? [])
      .flatMap(({ headers }) => headers)
      .find(({ key }) => key === "X-Robots-Tag");

  afterEach(() => {
    process.env.VERCEL_ENV = original;
  });

  it("asks search engines not to index preview deployments", async () => {
    process.env.VERCEL_ENV = "preview";

    expect(await robotsHeader()).toEqual({ key: "X-Robots-Tag", value: "noindex, nofollow" });
  });

  it("lets the production site be indexed", async () => {
    process.env.VERCEL_ENV = "production";

    expect(await robotsHeader()).toBeUndefined();
  });
});

describe("next.config booking", () => {
  it("sends old /book links to the booking page on Fresha, as a temporary redirect", async () => {
    const redirects = (await nextConfig.redirects?.()) ?? [];

    expect(redirects).toContainEqual({
      source: "/book",
      destination: "https://l.fresha.com/3mzb0wnqg",
      permanent: false,
    });
  });
});

describe("next.config HTTPS", () => {
  it("asks browsers to use HTTPS only, for two years, subdomains included, preload-ready", async () => {
    expect((await headersFor("/"))["Strict-Transport-Security"]).toBe(
      "max-age=63072000; includeSubDomains; preload",
    );
  });
});
