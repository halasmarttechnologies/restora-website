import Image from "next/image";
import Link from "next/link";

import { BlogMeta } from "./blog-meta";
import type { BlogCardProps } from "./blog.types";

/** Photo, meta line, title and excerpt. The title link is stretched over the whole card. */
export function BlogCard({ post, headingLevel: Heading = "h2" }: BlogCardProps) {
  return (
    <article className="group relative flex h-full flex-col rounded-lg bg-brand-white p-3 text-brand-black">
      <div className="relative aspect-[4/3] overflow-hidden rounded-md">
        <Image
          src={post.imageSrc}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
        />
      </div>
      <div className="flex flex-1 flex-col px-2 pt-4 pb-2">
        <BlogMeta post={post} />
        <Heading className="mt-2 text-lg leading-snug tracking-[-0.01em] lowercase sm:text-xl">
          <Link
            href={`/blogs/${post.slug}`}
            className="after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-brand-black"
          >
            {post.title}
          </Link>
        </Heading>
        <p className="mt-2 text-sm leading-relaxed text-brand-black/70">{post.excerpt}</p>
      </div>
    </article>
  );
}
