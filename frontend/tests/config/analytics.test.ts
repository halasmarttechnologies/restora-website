import { afterEach, describe, expect, it, vi } from "vitest";

import nextConfig from "../../next.config";

/** The one directive of the Content-Security-Policy named by `name`. */
async function directive(name: string): Promise<string> {
  const rules = (await nextConfig.headers?.()) ?? [];
  const csp = rules
    .flatMap(({ headers }) => headers)
    .find(({ key }) => key === "Content-Security-Policy")!.value;
  return csp.split("; ").find((part) => part.startsWith(`${name} `))!;
}

describe("the Google tag", () => {
  const original = { ...process.env };

  afterEach(() => {
    process.env = { ...original };
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  async function enabled(vercelEnv: string | undefined, nodeEnv = "production") {
    process.env.VERCEL_ENV = vercelEnv;
    vi.stubEnv("NODE_ENV", nodeEnv);
    vi.resetModules();
    const { isAnalyticsEnabled } = await import("@/config/analytics");
    return isAnalyticsEnabled();
  }

  it("loads on the production site", async () => {
    expect(await enabled("production")).toBe(true);
  });

  it.each(["preview", "development"])(
    "stays off a %s deployment, so test traffic is not counted",
    async (env) => {
      expect(await enabled(env)).toBe(false);
    },
  );

  it("stays out of a development build, so local work is not counted", async () => {
    expect(await enabled(undefined, "development")).toBe(false);
  });

  it("uses the container the business set up", async () => {
    delete process.env.NEXT_PUBLIC_GTM_ID;
    vi.resetModules();

    expect((await import("@/config/analytics")).GTM_CONTAINER_ID).toBe("GTM-5VC7N3VM");
  });

  it("can point at another container without a code change", async () => {
    process.env.NEXT_PUBLIC_GTM_ID = "GTM-OTHER01";
    vi.resetModules();

    expect((await import("@/config/analytics")).GTM_CONTAINER_ID).toBe("GTM-OTHER01");
  });
});

describe("the Content-Security-Policy lets the Google tag run", () => {
  it("allows the container script", async () => {
    expect(await directive("script-src")).toContain("https://www.googletagmanager.com");
  });

  it("allows the measurements to be sent", async () => {
    const connect = await directive("connect-src");

    expect(connect).toContain("https://*.google-analytics.com");
    expect(connect).toContain("https://*.analytics.google.com");
  });

  it("allows tracking pixels and GTM's preview frame", async () => {
    expect(await directive("img-src")).toContain("https://*.google-analytics.com");
    expect(await directive("frame-src")).toContain("https://tagassistant.google.com");
  });

  it("still refuses scripts from anywhere else", async () => {
    const script = await directive("script-src");

    expect(script).not.toContain("*");
    expect(script.replace("https://www.googletagmanager.com", "")).not.toContain("https://");
  });

  it("keeps the rest of the policy locked down", async () => {
    expect(await directive("default-src")).toBe("default-src 'self'");
    expect(await directive("object-src")).toBe("object-src 'none'");
    expect(await directive("frame-ancestors")).toBe("frame-ancestors 'none'");
  });
});
