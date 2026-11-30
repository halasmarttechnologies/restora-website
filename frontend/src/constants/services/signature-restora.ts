import { createServicePage } from "./create-service-page";

/** Page content for Signature Restora (/services/signature-restora). Placeholder copy. */
export const SIGNATURE_RESTORA_PAGE = createServicePage("signature-restora", {
  tagline: "Our full EXPERIENCE, tailored to you ON THE DAY.",
  specs: [
    { label: "Duration", value: "90 or 120 minutes" },
    { label: "Pressure", value: "Tailored, light to deep" },
    { label: "Focus", value: "Full body, with extra time where you need it" },
    { label: "Best for", value: "A complete reset, or when you can't decide" },
  ],
  feelings: ["restored", "lighter", "yourself"],
  details: [
    {
      title: "what is included?",
      body: "A longer consultation, warm oils, a blend of deep tissue and relaxation techniques, and extended rest time at the end.",
    },
    {
      title: "who is it for?",
      body: "Anyone who wants our most complete treatment, or who isn't sure which massage to choose.",
    },
    {
      title: "90 or 120 minutes?",
      body: "Ninety minutes is a full treatment; two hours adds more focused work and a slower finish.",
    },
  ],
  pairings: ["deep-tissue", "swedish-relaxation"],
  // SAMPLE REVIEWS for design preview only. Replace with real, verified reviews before launch:
  // publishing invented reviews as genuine is illegal in many places.
  reviews: [
    {
      author: "Victoria P.",
      rating: 5,
      date: "2026-11-06",
      title: "Worth every minute",
      body: "Two hours that felt like a full day away. The mix of deep and relaxing work was perfect.",
    },
    {
      author: "Karim D.",
      rating: 5,
      date: "2026-10-24",
      title: "The best of everything",
      body: "I couldn't decide between deep tissue and relaxation, and this gave me both.",
    },
    {
      author: "Lucy N.",
      rating: 5,
      date: "2026-10-09",
      title: "A proper reset",
      body: "The longer consultation made a difference. It really was tailored to how I felt that day.",
    },
    {
      author: "Ben O.",
      rating: 4,
      date: "2026-09-26",
      title: "Luxurious",
      body: "Superb treatment. I'd love a little more time to rest at the end, but I'd happily go back.",
    },
  ],
});
