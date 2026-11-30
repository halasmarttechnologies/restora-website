import type { MetadataRoute } from "next";

import { SITE_ICONS } from "@/config/metadata";
import { siteConfig } from "@/config/site";

/**
 * Web app manifest (/manifest.webmanifest): name, colours and icons used when the site is
 * added to a phone's home screen.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f1f0ed",
    theme_color: "#ffffff",
    icons: [
      ...SITE_ICONS.png.map(({ url, sizes, type }) => ({ src: url, sizes, type })),
      {
        src: SITE_ICONS.maskable.url,
        sizes: SITE_ICONS.maskable.sizes,
        type: SITE_ICONS.maskable.type,
        purpose: "maskable",
      },
    ],
  };
}
