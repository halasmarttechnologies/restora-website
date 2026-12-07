import type { Metadata } from "next";

import { About } from "@/components/about";
import { ABOUT_CONTENT } from "@/constants/about";
import { pageMetadata } from "@/config/metadata";
import { PAGE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, pageGraph } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({ ...PAGE_SEO.about, path: "/about" });

export default function AboutPage() {
  return (
    <>
      <StructuredData data={pageGraph([HOME_CRUMB, { name: "About", path: "/about" }])} />
      <About {...ABOUT_CONTENT} />
    </>
  );
}
