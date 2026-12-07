import type { Metadata } from "next";

import { SITE_NAME } from "@/constants/site";
import { LOCALE } from "@/i18n";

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
  url: "/images/social/og-towel.jpg",
  width: 1200,
  height: 630,
  alt: `${SITE_NAME}: considered massage and wellness treatments`,
} as const;

/** Preview while coming-soon mode is on: the "Under Development" page. */
export const COMING_SOON_PREVIEW = {
  url: "/images/social/og-coming-soon.jpg",
  width: 1200,
  height: 630,
  alt: `${SITE_NAME}: under development, grand-opening offer`,
} as const;

type PreviewImage = typeof SOCIAL_PREVIEW | typeof COMING_SOON_PREVIEW;

/**
 * Link-preview tags (Open Graph and X) for a page. A page that sets its own `openGraph`
 * replaces the layout's entirely, so every page builds them here to keep them complete.
 * No `url` is set, so each shared page keeps its own address in the preview.
 */
export function socialMetadata({
  description,
  image,
}: {
  readonly description: string;
  readonly image: PreviewImage;
}): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: SITE_NAME,
      description,
      locale: LOCALE.replace("-", "_"),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: SITE_NAME,
      description,
      images: [image],
    },
  };
}

/** `icons` for the root layout's metadata. */
export const iconsMetadata: Metadata["icons"] = {
  icon: [SITE_ICONS.favicon, ...SITE_ICONS.png],
  apple: [SITE_ICONS.apple],
};
