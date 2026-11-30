import type { Metadata } from "next";

import { SITE_NAME } from "@/constants/site";

/**
 * Browser and app icons, all generated from the Restora logo and stored in `public/icons/`.
 * To change them, replace the files keeping the same names and sizes.
 */
export const SITE_ICONS = {
  /** Browser tab: one .ico holding 16, 32 and 48 px images. */
  favicon: { url: "/icons/favicon.ico", sizes: "48x48", type: "image/x-icon" },
  /** Higher-resolution tab, bookmark and search-result icons. */
  png: [
    { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
  ],
  /** iPhone / iPad home screen (square; iOS rounds the corners itself). */
  apple: { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  /** Android home screen: artwork inside the safe zone, as Android may crop it to a circle. */
  maskable: { url: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png" },
} as const;

/**
 * Picture shown when a link to the site is shared (WhatsApp, iMessage, Facebook, LinkedIn,
 * X, Slack…). 1200 × 630 is the size every major platform expects.
 */
export const SOCIAL_PREVIEW = {
  url: "/images/social/og-image.jpg",
  width: 1200,
  height: 630,
  alt: `${SITE_NAME}: considered massage and wellness treatments`,
} as const;

/** `icons` for the root layout's metadata. */
export const iconsMetadata: Metadata["icons"] = {
  icon: [SITE_ICONS.favicon, ...SITE_ICONS.png],
  apple: [SITE_ICONS.apple],
};
