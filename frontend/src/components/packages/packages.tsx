import { SectionHeading } from "@/components/section-heading";
import { BODY_TEXT, SECTION_LABEL } from "@/styles/typography";

import { PackageCard } from "./package-card";
import type { PackagesProps } from "./packages.types";

const HEADING_ID = "packages-heading";

/** Groups of up to three cards fill a row; the grid steps down to one column on phones. */
const GRID = "grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3";

/**
 * Off-white panel with the price list: a heading and intro, then each group (sessions,
 * packages) as a row of cards, each with its own "Book now". `id="packages"` lets other
 * pages link straight here.
 */
export function Packages({ heading, intro, groups }: PackagesProps) {
  return (
    <section
      id="packages"
      aria-labelledby={HEADING_ID}
      className="scroll-mt-28 rounded-xl bg-brand-background px-5 py-16 text-brand-black sm:px-[30px] lg:py-24"
    >
      <div className="max-w-xl">
        <SectionHeading id={HEADING_ID}>{heading}</SectionHeading>
        <p className={`mt-4 ${BODY_TEXT}`}>{intro}</p>
      </div>

      {groups.map((group, index) => {
        const groupId = `${HEADING_ID}-${index}`;
        return (
          <div key={group.heading} className="mt-10 lg:mt-14">
            <h3 id={groupId} className={SECTION_LABEL}>
              {group.heading}
            </h3>
            <ul aria-labelledby={groupId} className={`mt-4 ${GRID}`}>
              {group.items.map((item) => (
                <li key={item.name}>
                  <PackageCard item={item} />
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
}
