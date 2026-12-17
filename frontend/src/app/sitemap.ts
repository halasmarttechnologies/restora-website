import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { BLOG_POSTS } from "@/constants/blog";
import { SERVICES } from "@/constants/services";

const absolute = (path: string) => new URL(path, siteConfig.url).href;

/** Pages that are not a treatment or a post. */
const PAGES = [
  "/",
  "/services",
  "/book",
  "/about",
  "/corporate-wellness",
  "/blogs",
  "/faq",
  "/contact",
  "/privacy",
  "/terms",
  "/accessibility",
] as const;

/**
 * /sitemap.xml: every page search engines should know about, with each treatment's and post's
 * photo (so they can appear in image search) and each post's publication date. The coming-soon
 * page is left out: it is not meant to be found.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((path) => ({ url: absolute(path) })),
    ...SERVICES.map(({ href, imageSrc }) => ({
      url: absolute(href),
      images: [absolute(imageSrc)],
    })),
    ...BLOG_POSTS.map(({ slug, date, imageSrc }) => ({
      url: absolute(`/blogs/${slug}`),
      lastModified: date,
      images: [absolute(imageSrc)],
    })),
  ];
}
