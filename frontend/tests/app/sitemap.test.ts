import { describe, expect, it } from "vitest";

import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { isIndexable, siteConfig } from "@/config/site";
import { BLOG_POSTS } from "@/constants/blog";
import { SERVICES } from "@/constants/services";

const paths = () => sitemap().map(({ url }) => new URL(url).pathname);

describe("sitemap.xml", () => {
  it("lists every treatment, every post and the main pages, once each", () => {
    expect(paths()).toEqual(
      expect.arrayContaining([
        "/",
        "/services",
        "/about",
        "/corporate-wellness",
        "/blogs",
        "/faq",
        "/contact",
        ...SERVICES.map(({ href }) => href),
        ...BLOG_POSTS.map(({ slug }) => `/blogs/${slug}`),
      ]),
    );
    expect(new Set(paths()).size).toBe(paths().length);
  });

  it("leaves out /book, which now redirects to Fresha", () => {
    expect(paths()).not.toContain("/book");
  });

  it("leaves out the coming-soon page", () => {
    expect(paths()).not.toContain("/coming-soon");
  });

  it("gives full addresses on the site's own domain", () => {
    sitemap().forEach(({ url }) => expect(url.startsWith(siteConfig.url)).toBe(true));
  });

  it("names each treatment's photo, for image search", () => {
    const deepTissue = sitemap().find(({ url }) => url.endsWith("/services/deep-tissue"));

    expect(deepTissue?.images).toEqual([
      new URL(SERVICES.find(({ name }) => name === "Deep Tissue")!.imageSrc, siteConfig.url).href,
    ]);
  });

  it("dates each post", () => {
    const post = BLOG_POSTS[0]!;
    const entry = sitemap().find(({ url }) => url.endsWith(`/blogs/${post.slug}`));

    expect(entry?.lastModified).toBe(post.date);
  });
});

describe("robots.txt", () => {
  it("lets search engines crawl everything and points them to the sitemap", () => {
    expect(robots()).toMatchObject({
      rules: { userAgent: "*", allow: "/" },
      sitemap: `${siteConfig.url}/sitemap.xml`,
    });
  });
});

describe("isIndexable", () => {
  it.each([
    ["production", true],
    [undefined, true],
    ["preview", false],
    ["development", false],
  ])("on a %s deployment: %s", (env, expected) => {
    expect(isIndexable(env)).toBe(expected);
  });
});
