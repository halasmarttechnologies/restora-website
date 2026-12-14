import { isIndexable } from "@/config/site";

/**
 * Google Tag Manager. The container ID is public (anyone can read it in the page source), so
 * it lives here rather than in an environment variable. `NEXT_PUBLIC_GTM_ID` overrides it,
 * for pointing a deployment at a different container without a code change.
 */
export const GTM_CONTAINER_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-5VC7N3VM";

/**
 * Whether to load it. Only a production build of the real site does, so a `next dev` session
 * and Vercel preview deployments never report their page views as real visits. Same rule as
 * search indexing, for the same reason — a copy of the site should not act like the real one.
 * GTM's own Preview mode still works, because it runs against the live site.
 */
export function isAnalyticsEnabled(): boolean {
  return process.env.NODE_ENV === "production" && isIndexable() && GTM_CONTAINER_ID.length > 0;
}
