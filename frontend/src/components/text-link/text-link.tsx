import Link from "next/link";

import { linkTargetProps } from "@/lib/links";

import type { TextLinkProps } from "./text-link.types";

/** Underlined link inside running text (e.g. "agree to our Privacy Policy"). */
export function TextLink({ href, children }: TextLinkProps) {
  return (
    <Link
      href={href}
      {...linkTargetProps(href)}
      className="underline underline-offset-2 hover:text-brand-black"
    >
      {children}
    </Link>
  );
}
