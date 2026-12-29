import { SECTION_LABEL } from "@/styles/typography";
import type { SectionHeadingProps } from "./section-heading.types";

/** Small uppercase section heading (`<h2>`), used where the panel content carries the weight. */
export function SectionLabel({ id, children }: SectionHeadingProps) {
  return (
    <h2 id={id} className={SECTION_LABEL}>
      {children}
    </h2>
  );
}
