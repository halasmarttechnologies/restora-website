import { createServicePage } from "./create-service-page";

/** Page content for Deep Tissue (/services/deep-tissue). Placeholder copy. */
export const DEEP_TISSUE_PAGE = createServicePage("deep-tissue", {
  tagline: "Slow, focused PRESSURE for tension that HOLDS ON.",
  specs: [
    { label: "Duration", value: "60 or 90 minutes" },
    { label: "Pressure", value: "Firm to deep" },
    { label: "Focus", value: "Back, neck, shoulders and legs" },
    { label: "Best for", value: "Chronic tension, knots, heavy training" },
  ],
  feelings: ["looser", "lighter", "freer"],
  details: [
    {
      title: "will it hurt?",
      body: "Deep work can feel intense in tight areas, but it should never be painful. Tell your therapist and they will adjust straight away.",
    },
    {
      title: "how often should I come?",
      body: "For long-standing tension, every two to four weeks works well. For a one-off reset, a single session helps.",
    },
    {
      title: "will I feel sore afterwards?",
      body: "Some tenderness for a day or two is normal after deep work. Water, warmth and gentle movement help it pass.",
    },
  ],
  pairings: ["sports-recovery", "signature-restora"],
  // SAMPLE REVIEWS for design preview only. Replace with real, verified reviews before launch:
  // publishing invented reviews as genuine is illegal in many places.
  reviews: [
    {
      author: "Hannah M.",
      rating: 5,
      date: "2026-10-28",
      title: "Finally, my shoulders let go",
      body: "Months of desk tension gone in one session. Firm, but always checked in on the pressure.",
    },
    {
      author: "Omar K.",
      rating: 5,
      date: "2026-10-14",
      title: "Exactly what I needed after training",
      body: "Focused work on my calves and hamstrings. I was a little sore the next day, then moved better all week.",
    },
    {
      author: "Priya S.",
      rating: 4,
      date: "2026-09-30",
      title: "Intense in the best way",
      body: "Strong pressure where I asked for it. I would book the 90 minutes next time to cover my back properly.",
    },
    {
      author: "Daniel R.",
      rating: 5,
      date: "2026-09-12",
      title: "Knots I'd had for years",
      body: "My therapist found every one of them and explained what she was doing. Highly recommend.",
    },
  ],
});
