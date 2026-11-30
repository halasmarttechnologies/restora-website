import Image from "next/image";
import Link from "next/link";

import type { SearchResultsProps } from "./search.types";

/** Matching services as rows: photo, code and category, name, and a one-line description. */
export function SearchResults({ services }: SearchResultsProps) {
  return (
    <ul className="mt-4 flex flex-col gap-2">
      {services.map(({ code, name, category, description, href, imageSrc }) => (
        <li key={href}>
          <Link
            href={href}
            className="flex items-center gap-4 rounded-lg bg-brand-white p-2 pr-4 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-brand-black"
          >
            <span className="relative size-16 shrink-0 overflow-hidden rounded-md">
              <Image src={imageSrc} alt="" fill sizes="64px" className="object-cover" />
            </span>
            <span className="flex min-w-0 flex-col gap-0.5">
              <span className="text-[11px] text-brand-black/60">
                {code} · {category}
              </span>
              <span data-result-name className="text-sm uppercase">
                {name}
              </span>
              <span className="truncate text-xs text-brand-black/70">{description}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
