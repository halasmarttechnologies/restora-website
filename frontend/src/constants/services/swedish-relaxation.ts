import { createServicePage } from "./create-service-page";

/** Page content for Swedish Relaxation (/services/swedish-relaxation). Placeholder copy. */
export const SWEDISH_RELAXATION_PAGE = createServicePage("swedish-relaxation", {
  tagline: "Long, flowing STROKES to settle BODY and MIND.",
  specs: [
    { label: "Duration", value: "60 or 90 minutes" },
    { label: "Pressure", value: "Light to medium" },
    { label: "Focus", value: "Full body" },
    { label: "Best for", value: "Stress relief and general wellbeing" },
  ],
  feelings: ["calmer", "softer", "rested"],
  details: [
    {
      title: "is this my first massage?",
      body: "Swedish Relaxation is the perfect first treatment: gentle, rhythmic and easy to enjoy.",
    },
    {
      title: "can I fall asleep?",
      body: "Many guests do, and that is a sign the treatment is working. Your therapist will wake you gently at the end.",
    },
    {
      title: "60 or 90 minutes?",
      body: "Sixty minutes covers the full body; ninety leaves extra time for the areas that need it most.",
    },
  ],
  pairings: ["signature-restora", "reflexology"],
  // SAMPLE REVIEWS for design preview only. Replace with real, verified reviews before launch:
  // publishing invented reviews as genuine is illegal in many places.
  reviews: [
    {
      author: "Sofia L.",
      rating: 5,
      date: "2026-11-02",
      title: "Pure calm",
      body: "I fell asleep halfway through and woke up feeling like I'd had a week off.",
    },
    {
      author: "James T.",
      rating: 5,
      date: "2026-10-19",
      title: "Perfect first massage",
      body: "I was nervous about my first treatment, but it was gentle, unhurried and very relaxing.",
    },
    {
      author: "Leila A.",
      rating: 4,
      date: "2026-10-03",
      title: "Lovely and soothing",
      body: "Beautiful room and warm oils. I would ask for slightly firmer pressure next time.",
    },
    {
      author: "Chris B.",
      rating: 5,
      date: "2026-09-21",
      title: "My monthly reset",
      body: "I book this every month now. The best hour of my week.",
    },
  ],
});
