import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlogArticle } from "@/components/blog";
import { pageMetadata } from "@/config/metadata";
import { BLOG_ACTION, BLOG_POSTS, getBlogPost, getMorePosts } from "@/constants/blog";
import { StructuredData } from "@/components/structured-data";
import { blogPostingNode, HOME_CRUMB, pageGraph } from "@/lib/structured-data";

/** Pre-builds a page for every post at deploy time. */
export function generateStaticParams() {
  return BLOG_POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const post = getBlogPost((await params).slug);
  if (!post) notFound();
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blogs/${post.slug}`,
    article: { publishedTime: post.date },
  });
}

/** /blogs/<slug>: one post. Unknown slugs get the 404 page. */
export default async function BlogPostPage({ params }: PageProps<"/blogs/[slug]">) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <>
      <StructuredData
        data={pageGraph(
          [
            HOME_CRUMB,
            { name: "Blog", path: "/blogs" },
            { name: post.title, path: `/blogs/${post.slug}` },
          ],
          blogPostingNode(post),
        )}
      />
      <BlogArticle post={post} morePosts={getMorePosts(slug)} action={BLOG_ACTION} />
    </>
  );
}
