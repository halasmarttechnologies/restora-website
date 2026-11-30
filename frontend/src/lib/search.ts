import type { Service } from "@/types/service";

/** Lower case, accents removed ("Prénatal" → "prenatal"), punctuation turned into spaces. */
function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^\p{Letter}\p{Number}]+/gu, " ")
    .trim();
}

/**
 * Services matching `query`: every word must appear in the name, description, category,
 * code or search keywords. Services whose name matches the first word come first; otherwise
 * the order is kept. An empty query returns every service.
 */
export function searchServices(services: readonly Service[], query: string): readonly Service[] {
  const words = normalize(query).split(" ").filter(Boolean);
  if (words.length === 0) return services;

  const matches = services.filter((service) => {
    const text = normalize(
      [
        service.name,
        service.description,
        service.category,
        service.code,
        ...(service.keywords ?? []),
      ].join(" "),
    );
    return words.every((word) => text.includes(word));
  });

  const [first = ""] = words;
  const nameMatches = (service: Service) => normalize(service.name).includes(first);
  return [...matches.filter(nameMatches), ...matches.filter((service) => !nameMatches(service))];
}
