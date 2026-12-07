import { HOME_SEO } from "@/constants/seo";
import { SITE_NAME } from "@/constants/site";

const LOCAL_SITE_URL = "http://localhost:3000";

type SiteUrlEnv = Partial<
  Record<"NEXT_PUBLIC_SITE_URL" | "VERCEL_PROJECT_PRODUCTION_URL", string | undefined>
>;

/**
 * Absolute site URL used for metadata (canonical links, social previews).
 * 1. `NEXT_PUBLIC_SITE_URL`: set this once a custom domain is live.
 * 2. `VERCEL_PROJECT_PRODUCTION_URL`: provided by Vercel (host only, e.g. `x.vercel.app`).
 * 3. Localhost during local development.
 */
export function resolveSiteUrl(env: SiteUrlEnv): string {
  if (env.NEXT_PUBLIC_SITE_URL) return env.NEXT_PUBLIC_SITE_URL;
  if (env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return LOCAL_SITE_URL;
}

export const siteConfig = {
  name: SITE_NAME,
  description: HOME_SEO.description,
  url: resolveSiteUrl({
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
  }),
} as const;

/**
 * Whether search engines may index this deployment. Vercel builds every branch and pull
 * request as a "preview" with its own address; those copies must never compete with the real
 * site in search results, so they ask not to be indexed (robots.txt, `X-Robots-Tag`).
 */
export function isIndexable(vercelEnv: string | undefined = process.env.VERCEL_ENV): boolean {
  return vercelEnv !== "preview" && vercelEnv !== "development";
}
