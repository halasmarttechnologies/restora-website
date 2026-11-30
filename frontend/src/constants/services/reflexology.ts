import { createServicePage } from "./create-service-page";

/** Page content for Reflexology (/services/reflexology). Placeholder copy. */
export const REFLEXOLOGY_PAGE = createServicePage("reflexology", {
  tagline: "Pressure-point WORK to restore BALANCE.",
  specs: [
    { label: "Duration", value: "45 or 60 minutes" },
    { label: "Pressure", value: "Gentle to firm" },
    { label: "Focus", value: "Feet, hands and ears" },
    { label: "Best for", value: "Deep relaxation and tension held elsewhere" },
  ],
  feelings: ["grounded", "balanced", "calm"],
  details: [
    {
      title: "do I need to undress?",
      body: "No. You stay fully clothed and simply remove your shoes and socks.",
    },
    {
      title: "what does it feel like?",
      body: "Firm, focused pressure on small points of the feet and hands. Most guests find it deeply relaxing.",
    },
    {
      title: "can I combine it with a massage?",
      body: "Yes. It pairs well with Swedish Relaxation or Prenatal for a longer, fuller visit.",
    },
  ],
  pairings: ["swedish-relaxation", "prenatal"],
  // SAMPLE REVIEWS for design preview only. Replace with real, verified reviews before launch:
  // publishing invented reviews as genuine is illegal in many places.
  reviews: [
    {
      author: "Mei C.",
      rating: 5,
      date: "2026-11-01",
      title: "Surprisingly deep relaxation",
      body: "I didn't expect a foot treatment to relax my whole body this much.",
    },
    {
      author: "Robert G.",
      rating: 4,
      date: "2026-10-17",
      title: "Calming and grounding",
      body: "Firm pressure on the feet and hands. I slept really well that night.",
    },
    {
      author: "Fatima Z.",
      rating: 5,
      date: "2026-10-04",
      title: "Perfect with my prenatal massage",
      body: "Added this to my prenatal session and it was the highlight. Easy to stay clothed and comfortable.",
    },
  ],
});
