import Script from "next/script";

import { GTM_CONTAINER_ID, isAnalyticsEnabled } from "@/config/analytics";

/**
 * The Google tag (Google Tag Manager container GTM-5VC7N3VM), on every page.
 *
 * `afterInteractive` is Next.js's strategy for tag managers: the script is added once the
 * page is interactive, so it never competes with the hero video or the first paint. Google's
 * own snippet loads it `async` for the same reason. Page views are still recorded.
 *
 * The site's Content-Security-Policy has to allow Google's domains for this to run at all;
 * see `contentSecurityPolicy` in next.config.ts. Note that anyone who can publish in the GTM
 * container can run JavaScript on this site, so keep access to it tight.
 *
 * Nothing loads outside production (see `isAnalyticsEnabled`).
 */
export function GoogleTag() {
  if (!isAnalyticsEnabled()) return null;

  return (
    <>
      <Script
        id="google-tag"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}`}
      />
      {/* Creates the queue the container reads, and records when the page loaded. */}
      <Script id="google-tag-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
      </Script>
    </>
  );
}
