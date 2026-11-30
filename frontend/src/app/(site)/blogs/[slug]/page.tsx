import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlogArticle } from "@/components/blog";
import { BLOG_ACTION, BLOG_POSTS, getBlogPost, getMorePosts } from "@/constants/blog";

/** Pre-builds a page for every post at deploy time. */
export function generateStaticParams() {
  return BLOG_POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const post = getBlogPost((await params).slug);
  if (!post) notFound();
  return { title: post.title, description: post.excerpt };
}

/** /blogs/<slug>: one post. Unknown slugs get the 404 page. */
export default async function BlogPostPage({ params }: PageProps<"/blogs/[slug]">) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return <BlogArticle post={post} morePosts={getMorePosts(slug)} action={BLOG_ACTION} />;
}
