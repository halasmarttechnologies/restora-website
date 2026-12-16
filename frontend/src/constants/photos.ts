import type { StillImage } from "@/types/image";

/** A photograph and what it shows, for pages where the photo is content, not decoration. */
export interface Photo extends StillImage {
  readonly alt: string;
}

/**
 * Every photograph on the site, in one place, mirroring `public/images/`:
 *
 * - `brand/` — the signature detail shots that say Restora without a caption.
 * - `treatments/` — one photo per treatment on the menu, named after its slug.
 * - `details/` — close-ups used across editorial rows, banners and the gallery.
 *
 * Pages reference these entries instead of writing paths, so a photo is swapped once here
 * and changes everywhere it appears. The declared size is checked against the file on disk
 * by `tests/constants/photos.test.ts`, which also fails if a file is in `public/images`
 * without an entry here.
 *
 * Restora's own photographs are stored exactly as delivered (high-quality JPEG, no metadata
 * beyond a colour profile): next/image re-encodes every photo for each screen anyway, so a
 * second compression here would only lose detail. Visitors never download these files.
 *
 * Replacing a photo: give the new file a NEW name (the old name stays in visitors' browser
 * caches for 30 days), and update the entry's `src` and size. See "Adding or replacing a
 * photo" in documentation/architecture/frontend-architecture.md.
 */
export const PHOTOS = {
  /** Folded Restora towel, the name embroidered in black. */
  towel: {
    src: "/images/brand/restora-towel.jpg",
    width: 2000,
    height: 1336,
    alt: "A folded Restora towel with the name embroidered in black",
  },

  /** Forearm pressure along the upper back. */
  deepTissue: {
    src: "/images/treatments/deep-tissue.jpg",
    width: 2000,
    height: 1336,
    alt: "A therapist working along a client's upper back with their forearm during a deep tissue massage",
  },
  /** Slow work across a client's shoulders, lying face up. */
  swedishRelaxation: {
    src: "/images/treatments/swedish-relaxation.jpg",
    width: 2000,
    height: 1336,
    alt: "A client lying face up as a therapist massages her shoulders during a Swedish massage",
  },
  /** An assisted stretch, therapist seated behind the client. */
  sportsRecovery: {
    src: "/images/treatments/sports-recovery.jpg",
    width: 2000,
    height: 1336,
    alt: "A therapist guiding a client through an assisted stretch during a sports recovery massage",
  },
  /** Both hands sweeping the length of the back. */
  signatureRestora: {
    src: "/images/treatments/signature-restora.jpg",
    width: 2000,
    height: 1336,
    alt: "A therapist's hands sweeping the length of a client's back during a full body massage",
  },
  /**
   * A pregnant client on the table, a therapist's hands at her shoulders. The one photograph
   * here that is not Restora's own: Pexels (photo 19666196, Jonathan Borba), whose licence
   * allows commercial use without attribution. Replace it as soon as there is a real one.
   */
  prenatal: {
    src: "/images/treatments/prenatal-expecting.jpg",
    width: 2000,
    height: 1334,
    alt: "A pregnant woman lying on a massage table while a therapist works on her shoulders",
  },

  /** Thumbs working into the sole of a foot. */
  reflexology: {
    src: "/images/treatments/reflexology.jpg",
    width: 2000,
    height: 1336,
    alt: "A therapist's thumbs pressing into the sole of a foot during reflexology",
  },

  /** Fingertips at the temples and brow, face up. */
  headAndFace: {
    src: "/images/details/head-and-face.jpg",
    width: 2000,
    height: 1336,
    alt: "A therapist massaging a man's temples and brow as he lies face up",
  },
  /** Both hands worked through, resting on a Restora towel. */
  handsAndWrists: {
    src: "/images/details/hands-and-wrists.jpg",
    width: 2000,
    height: 1336,
    alt: "A therapist massaging a client's hands over a Restora towel",
  },
  /** Lower legs and ankles held over a Restora towel. */
  legsAndFeet: {
    src: "/images/details/legs-and-feet.jpg",
    width: 2000,
    height: 1320,
    alt: "A therapist holding a client's lower legs and ankles over a Restora towel",
  },
} as const satisfies Record<string, Photo>;

/**
 * Line-art treatment marks in brand black, drawn on white. Shown small and on their own
 * (service cards at rest, the add-ons carousel), never cropped like a photograph.
 */
export const ICONS = {
  deepTissue: { src: "/images/icons/deep-tissue.webp", width: 640, height: 417 },
  swedishRelaxation: { src: "/images/icons/swedish-relaxation.webp", width: 640, height: 527 },
  sportsRecovery: { src: "/images/icons/sports-recovery.webp", width: 640, height: 592 },
} as const satisfies Record<string, StillImage>;
