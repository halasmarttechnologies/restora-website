import type { Metadata } from "next";

import { BlogIndex } from "@/components/blog";
import { BLOG_INDEX } from "@/constants/blog";
import { pageMetadata } from "@/config/metadata";
import { PAGE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, pageGraph } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({ ...PAGE_SEO.blogs, path: "/blogs" });

/** /blogs: every post as a card. Each post has its own page at /blogs/<slug>. */
export default function BlogsPage() {
  return (
    <>
      <StructuredData data={pageGraph([HOME_CRUMB, { name: "Blog", path: "/blogs" }])} />
      <BlogIndex {...BLOG_INDEX} />
    </>
  );
}
