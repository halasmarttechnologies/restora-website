import type { TreatmentGridProps } from "./coming-soon.types";

const HEADING_ID = "treatments-heading";

/** Every treatment's name and description: one column on phones, up to three on desktop. */
export function TreatmentGrid({ heading, items }: TreatmentGridProps) {
  return (
    <section aria-labelledby={HEADING_ID} className="mt-16">
      <h2 id={HEADING_ID} className="text-center text-sm tracking-[0.3em] uppercase">
        {heading}
      </h2>
      <ul className="mt-8 grid gap-x-8 gap-y-7 text-left sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ name, description }) => (
          <li key={name}>
            <h3 className="text-xl tracking-[-0.02em] sm:text-2xl">{name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-brand-black/70">{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
