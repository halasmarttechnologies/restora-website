import { describe, expect, it } from "vitest";

import { searchServices } from "@/lib/search";
import type { Service } from "@/types/service";

const service = (name: string, description: string, category: Service["category"]): Service => ({
  code: "T—00",
  name,
  description,
  category,
  href: `/services/${name.toLowerCase().replace(/\s+/g, "-")}`,
  imageSrc: "/images/x.webp",
  durations: [60],
});

const SERVICES = [
  service("Deep Tissue", "Slow pressure for knots and back tension.", "recover"),
  service("Swedish Relaxation", "Long strokes that calm the nervous system.", "relax"),
  service("Prenatal", "Gentle session for expecting mothers during pregnancy.", "specialty"),
  service("Sports Recovery", "Mobility work and faster recovery.", "recover"),
];

const names = (query: string) => searchServices(SERVICES, query).map(({ name }) => name);

describe("searchServices", () => {
  it("returns every service for an empty or blank query", () => {
    expect(names("")).toHaveLength(SERVICES.length);
    expect(names("   ")).toHaveLength(SERVICES.length);
  });

  it("matches names regardless of case", () => {
    expect(names("DEEP")).toEqual(["Deep Tissue"]);
  });

  it("matches words in the description", () => {
    expect(names("pregnancy")).toEqual(["Prenatal"]);
  });

  it("matches the category", () => {
    expect(names("relax")).toEqual(["Swedish Relaxation"]);
  });

  it("requires every word to match", () => {
    expect(names("back pressure")).toEqual(["Deep Tissue"]);
    expect(names("back calm")).toEqual([]);
  });

  it("ignores accents and punctuation", () => {
    expect(names("prénatal!")).toEqual(["Prenatal"]);
  });

  it("matches the search keywords people use (body parts, needs)", () => {
    const withKeywords = [
      { ...SERVICES[0]!, keywords: ["neck", "shoulders"] },
      ...SERVICES.slice(1),
    ];

    expect(searchServices(withKeywords, "neck").map(({ name }) => name)).toEqual(["Deep Tissue"]);
  });

  it("lists name matches before description matches", () => {
    // "recovery" is in Sports Recovery's name and only in its description elsewhere.
    expect(names("recover")[0]).toBe("Sports Recovery");
  });
});
