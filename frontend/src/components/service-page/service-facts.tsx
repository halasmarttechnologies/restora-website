import type { ServiceSpec } from "./service-page.types";

/** Quick facts under the description (pressure, focus, best for…), skipping duration. */
export function ServiceFacts({ specs }: { readonly specs: readonly ServiceSpec[] }) {
  const facts = specs.filter(({ label }) => label !== "Duration");
  if (facts.length === 0) return null;

  return (
    <dl className="mt-6 grid border-y border-brand-black/15 sm:grid-cols-3 sm:divide-x sm:divide-brand-black/15">
      {facts.map(({ label, value }) => (
        <div key={label} className="py-3 sm:px-4 sm:first:pl-0 sm:last:pr-0">
          <dt className="text-[11px] tracking-[0.08em] text-brand-black/60 uppercase">{label}</dt>
          <dd className="mt-1 text-sm leading-snug">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
