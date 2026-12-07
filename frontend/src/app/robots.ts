import type { MetadataRoute } from "next";

import { isIndexable, siteConfig } from "@/config/site";

/**
 * /robots.txt: every page may be crawled, and the sitemap lists them. Preview deployments
 * ask not to be crawled at all (see `isIndexable`).
 */
export default function robots(): MetadataRoute.Robots {
  if (!isIndexable()) return { rules: { userAgent: "*", disallow: "/" } };

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", siteConfig.url).href,
  };
}
