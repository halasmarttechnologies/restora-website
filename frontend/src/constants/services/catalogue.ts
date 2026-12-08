import { ICONS, PHOTOS } from "@/constants/photos";
import type { FeaturedService, Service } from "@/types/service";

/** Home-page service cards. Placeholder copy: replace once content is approved. */
export const FEATURED_SERVICES: readonly FeaturedService[] = [
  {
    title: "release",
    name: "Deep Tissue",
    description: "Slow, firm pressure for stubborn tension.",
    duration: "60 min",
    href: "/services/deep-tissue",
    iconSrc: ICONS.deepTissue.src,
    imageSrc: PHOTOS.deepTissue.src,
  },
  {
    title: "unwind",
    name: "Swedish Relaxation",
    description: "Smooth, flowing movements and controlled pressure.",
    duration: "90 min",
    href: "/services/swedish-relaxation",
    iconSrc: ICONS.swedishRelaxation.src,
    imageSrc: PHOTOS.swedishRelaxation.src,
  },
  {
    title: "recover",
    name: "Sports Recovery",
    description: "Focused attention for tired, hard-working muscles.",
    duration: "60 min",
    href: "/services/sports-recovery",
    iconSrc: ICONS.sportsRecovery.src,
    imageSrc: PHOTOS.sportsRecovery.src,
  },
];

/**
 * The full treatment menu (navbar Services panel). Each treatment has its own photograph
 * in `constants/photos.ts`; change one there and every card, menu and page follows.
 */
export const SERVICES: readonly Service[] = [
  {
    code: "T—01",
    name: "Deep Tissue",
    description:
      "Slow, firm pressure through deeper muscle layers and the connective tissue around them, focused on the areas you name.",
    category: "recover",
    href: "/services/deep-tissue",
    imageSrc: PHOTOS.deepTissue.src,
    imageAlt: PHOTOS.deepTissue.alt,
    durations: [60, 90, 120],
    keywords: ["back", "neck", "shoulders", "knots", "tension", "sore", "firm", "desk"],
  },
  {
    code: "T—02",
    name: "Swedish Relaxation",
    description:
      "Smooth, flowing movements and controlled pressure for a comfortable full-body experience, gentle to moderate throughout.",
    category: "relax",
    href: "/services/swedish-relaxation",
    imageSrc: PHOTOS.swedishRelaxation.src,
    imageAlt: PHOTOS.swedishRelaxation.alt,
    durations: [60, 90, 120],
    keywords: ["stress", "calm", "sleep", "gentle", "first massage", "unwind"],
  },
  {
    code: "T—03",
    name: "Sports Recovery",
    description:
      "Targeted work on the muscles you use most, with firm gliding strokes, focused pressure and gentle mobility movements.",
    category: "recover",
    href: "/services/sports-recovery",
    imageSrc: PHOTOS.sportsRecovery.src,
    imageAlt: PHOTOS.sportsRecovery.alt,
    durations: [60, 90, 120],
    keywords: ["sport", "athlete", "running", "gym", "muscles", "sore", "injury", "stretching"],
  },
  {
    code: "T—04",
    name: "Prenatal",
    description:
      "Gentle, carefully positioned session for expecting mothers, easing common pregnancy discomfort.",
    category: "specialty",
    href: "/services/prenatal",
    imageSrc: PHOTOS.prenatal.src,
    imageAlt: PHOTOS.prenatal.alt,
    durations: [60],
    keywords: ["pregnant", "pregnancy", "maternity", "mother", "bump", "back"],
  },
  {
    code: "T—05",
    name: "Signature Restora",
    description:
      "Our full experience: deep tissue and relaxation technique, tailored to what your body needs that day.",
    category: "relax",
    href: "/services/signature-restora",
    imageSrc: PHOTOS.signatureRestora.src,
    imageAlt: PHOTOS.signatureRestora.alt,
    durations: [90, 120],
    keywords: ["full body", "tailored", "luxury", "longest", "special occasion"],
  },
  {
    code: "T—06",
    name: "Reflexology",
    description:
      "Pressure-point work on feet, hands and ears to release tension held elsewhere and restore balance.",
    category: "specialty",
    href: "/services/reflexology",
    imageSrc: PHOTOS.reflexology.src,
    imageAlt: PHOTOS.reflexology.alt,
    durations: [45, 60],
    keywords: ["feet", "foot", "hands", "pressure points", "balance", "clothed"],
  },
];
