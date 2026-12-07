import Image from "next/image";
import Link from "next/link";

import { PillLink } from "@/components/pill-link";
import { SectionHeading } from "@/components/section-heading";
import { messages } from "@/i18n";

import { BlogCard } from "./blog-card";
import { BlogMeta } from "./blog-meta";
import type { BlogArticleProps } from "./blog.types";

const MORE_ID = "blog-more-heading";

/**
 * One post: back link, meta line, title (the page's <h1>), photo and sections in a readable
 * column, a call to action, then "More from the blog". Starts on a light panel under the
 * navbar (`data-light-page`).
 */
export function BlogArticle({ post, morePosts, action }: BlogArticleProps) {
  return (
    <>
      <article
        data-light-page
        className="rounded-xl bg-brand-background px-5 pt-28 pb-14 text-brand-black sm:px-[30px] sm:pt-32 lg:pt-40 lg:pb-20"
      >
        <div className="mx-auto max-w-2xl">
          <Link
            href="/blogs"
            className="-my-3 inline-block py-3 text-xs tracking-[0.06em] uppercase transition-opacity hover:opacity-60"
          >
            <span aria-hidden="true">← </span>
            {messages.blog.allPosts}
          </Link>
          <BlogMeta post={post} className="mt-8" />
          <h1 className="mt-3 text-[32px] leading-tight tracking-[-0.02em] lowercase sm:text-[44px]">
            {post.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-brand-black/80">{post.excerpt}</p>
        </div>

        <div className="relative mx-auto mt-10 aspect-[16/9] max-w-4xl overflow-hidden rounded-lg">
          <Image
            src={post.imageSrc}
            alt={post.imageAlt ?? ""}
            fill
            sizes="(min-width: 1024px) 56rem, 100vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover"
          />
        </div>

        <div className="mx-auto mt-10 flex max-w-2xl flex-col gap-8">
          {post.sections.map(({ heading, paragraphs }, index) => (
            <section key={heading ?? index}>
              {heading && (
                <h2 className="text-xl tracking-[-0.01em] lowercase sm:text-2xl">{heading}</h2>
              )}
              <div className="mt-3 flex flex-col gap-4 text-base leading-relaxed text-brand-black/80">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
          <PillLink {...action} tone="dark" className="self-start" />
        </div>
      </article>

      {morePosts.length > 0 && (
        <section
          aria-labelledby={MORE_ID}
          className="rounded-xl bg-brand-background p-5 text-brand-black sm:p-[30px]"
        >
          <SectionHeading id={MORE_ID}>{messages.blog.morePosts}</SectionHeading>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {morePosts.map((morePost) => (
              <li key={morePost.slug}>
                <BlogCard post={morePost} headingLevel="h3" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
