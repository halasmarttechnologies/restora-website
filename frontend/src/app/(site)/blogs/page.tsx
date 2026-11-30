import type { Metadata } from "next";

import { BlogIndex } from "@/components/blog";
import { BLOG_INDEX } from "@/constants/blog";
import { SITE_NAME } from "@/constants/site";

export const metadata: Metadata = {
  title: "Blogs",
  description: `Notes on massage, recovery and rest from the ${SITE_NAME} team.`,
};

/** /blogs: every post as a card. Each post has its own page at /blogs/<slug>. */
export default function BlogsPage() {
  return <BlogIndex {...BLOG_INDEX} />;
}
