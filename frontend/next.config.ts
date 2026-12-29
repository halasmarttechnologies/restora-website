import type { NextConfig } from "next";

// Relative paths: "@/" paths don't exist yet when this file loads.
import { bookingLinkProblems } from "./src/config/booking-link";
import { BOOKING_URL } from "./src/constants/booking";

// Every visitor who books is sent to BOOKING_URL to pay. If it isn't Fresha's own address (or
// the WhatsApp number changed), stop the build: a wrong link must never reach production.
const bookingProblems = bookingLinkProblems();
if (bookingProblems.length > 0) {
  throw new Error(`Booking link check failed:\n- ${bookingProblems.join("\n- ")}`);
}

const isDev = process.env.NODE_ENV === "development";

/**
 * Hosts Google Tag Manager needs. Without these the container is blocked and no tag runs:
 * `googletagmanager.com` serves the container and any Google tag it loads, and the
 * `google-analytics.com` / `analytics.google.com` hosts receive the measurements (GA4 picks a
 * regional one, hence the wildcards). `tagassistant.google.com` is GTM's own Preview mode.
 *
 * This is a real widening of what may run here: whoever can publish in the container can run
 * JavaScript on the site, so keep access to it tight. Remove these entries if GTM goes.
 */
const GOOGLE_TAG = {
  script: "https://www.googletagmanager.com",
  connect:
    "https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com",
  image: "https://www.googletagmanager.com https://*.google-analytics.com",
  frame: "https://www.googletagmanager.com https://tagassistant.google.com",
};

/**
 * Content-Security-Policy without nonces, so pages stay statically prerendered
 * (see node_modules/next/dist/docs/01-app/02-guides/content-security-policy.md).
 * `'unsafe-inline'` is required by Next.js inline bootstrap scripts and React `style` props;
 * `'unsafe-eval'` is only allowed in development (React debugging, Fast Refresh).
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${GOOGLE_TAG.script}${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' blob: data: ${GOOGLE_TAG.image}`,
  "media-src 'self'",
  "font-src 'self'",
  `connect-src 'self' ${GOOGLE_TAG.connect}`,
  `frame-src 'self' ${GOOGLE_TAG.frame}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Other sites' windows cannot script this one (opened via links or popups)...
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  // ...nor embed its images, videos and scripts on their own pages.
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
  // HTTPS only: browsers ignore HSTS over plain HTTP, and it must never pin localhost.
  // `preload` lets restora.ae join browsers' built-in HTTPS-only list (hstspreload.org); see
  // the deployment guide before submitting, since it covers every subdomain for years.
  ...(isDev
    ? []
    : [
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains; preload",
        },
      ]),
];

/**
 * Browser caching for files in `public/images` and `public/videos`, so a returning visitor's
 * browser uses its saved copy instead of downloading again. After 30 days the saved copy is
 * still shown while a fresh one is fetched in the background (`stale-while-revalidate`).
 * These files keep their names, so when replacing one, give the new file a new name.
 */
const THIRTY_DAYS = 60 * 60 * 24 * 30;
const ONE_WEEK = 60 * 60 * 24 * 7;
const MEDIA_CACHE_CONTROL = `public, max-age=${THIRTY_DAYS}, stale-while-revalidate=${ONE_WEEK}`;

const nextConfig: NextConfig = {
  // Extra development-only checks (double-invoked renders/effects); no effect in production.
  reactStrictMode: true,
  // Do not advertise the framework in an `X-Powered-By` header.
  poweredByHeader: false,
  // Never publish source maps to browsers in production (explicit; this is the default).
  productionBrowserSourceMaps: false,
  experimental: {
    serverActions: {
      // Room for contact-form images (4 MB, see ATTACHMENT_LIMITS) plus multipart overhead,
      // without exceeding Vercel's 4.5 MB request limit. The default is 1 MB.
      bodySizeLimit: "4.5mb",
    },
  },
  images: {
    // WebP only, at quality 95. next/image caps AVIF at encoder quality 63 (it scales
    // `quality` by 50/80), which smooths skin, stubble and towel texture in Restora's dark
    // photos. WebP 95 measured VMAF 95-96 against the originals (indistinguishable); AVIF at
    // its best, 92-93; the old default (AVIF at quality 75), 87-89.
    formats: ["image/webp"],
    // The only quality allowed, so every image is served at it: the default of 75 and any
    // `quality` prop are rounded to the closest allowed value.
    qualities: [95],
    // Resized images (`/_next/image`) stay cached for 30 days, not the default 4 hours.
    minimumCacheTTL: THIRTY_DAYS,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    // Booking moved to Fresha. Old links to /book (search results, shared links, bookmarks)
    // land there. Temporary (307), so search engines keep no permanent record of the target.
    return [{ source: "/book", destination: BOOKING_URL, permanent: false }];
  },
  async rewrites() {
    // The icons live in `public/icons/`; some tools still ask for /favicon.ico directly.
    return [{ source: "/favicon.ico", destination: "/icons/favicon.ico" }];
  },
  async headers() {
    const mediaCache = [{ key: "Cache-Control", value: MEDIA_CACHE_CONTROL }];
    // Preview deployments (every branch and pull request on Vercel) must stay out of search
    // results, so they never compete with the real site. Same rule as `isIndexable` in
    // src/config/site.ts (this file can't import it: it loads before the "@/" paths exist).
    const preview =
      process.env.VERCEL_ENV === "preview" || process.env.VERCEL_ENV === "development";
    return [
      ...(preview
        ? [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }]
        : []),
      { source: "/:path*", headers: securityHeaders },
      { source: "/images/:path*", headers: mediaCache },
      { source: "/videos/:path*", headers: mediaCache },
      // Link-preview images are shown by other sites' cards (chat apps, social networks).
      {
        source: "/images/social/:path*",
        headers: [{ key: "Cross-Origin-Resource-Policy", value: "cross-origin" }],
      },
    ];
  },
};

export default nextConfig;
