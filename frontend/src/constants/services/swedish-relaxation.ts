import { createServicePage } from "./create-service-page";

/** Page content for Swedish Relaxation (/services/swedish-relaxation). Approved brand copy. */
export const SWEDISH_RELAXATION_PAGE = createServicePage("swedish-relaxation", {
  tagline: "Smooth, flowing MOVEMENTS and controlled PRESSURE.",
  specs: [
    { label: "Duration", value: "60, 90 or 120 minutes" },
    { label: "Pressure", value: "Gentle to moderate" },
    { label: "Focus", value: "A gentle full-body experience" },
    { label: "Best for", value: "Relaxation and everyday muscular tightness" },
  ],
  feelings: ["relaxed", "calm", "comfortable"],
  steps: [
    {
      title: "Discuss your preferences",
      body: "Before the treatment begins, you can communicate your preferred pressure level and any areas where you would like additional attention.",
    },
    {
      title: "Prepare for your treatment",
      body: "A suitable space is prepared for your massage. You can settle into a comfortable position and discuss any preferences before the session starts.",
    },
    {
      title: "Gentle massage techniques",
      body: "The therapist uses smooth strokes, gentle kneading and controlled movements across selected areas of the body. The pressure is adjusted according to your comfort.",
    },
    {
      title: "Complete your relaxation session",
      body: "After the massage, you can take a few moments to relax before returning to your regular activities. Allow yourself time to enjoy the experience without rushing.",
    },
  ],
  details: [
    {
      title: "what is Swedish Relaxation Massage?",
      body: "A gentle massage technique that uses smooth strokes, kneading and controlled pressure to create a calming full-body experience.",
    },
    {
      title: "what is the difference between Swedish and Deep Tissue?",
      body: "Swedish massage generally uses smoother movements and lighter pressure to encourage relaxation. Deep Tissue Massage uses firmer, slower techniques to focus on deeper muscle layers and specific areas of tension.",
    },
    {
      title: "is it suitable for beginners?",
      body: "Yes. Swedish massage is often a suitable starting option for people who are new to massage, because its pressure can be adjusted according to individual comfort and preferences.",
    },
    {
      title: "is it suitable for men and women?",
      body: "Yes. Swedish massage can be enjoyed by both men and women who prefer gentle to moderate pressure and a relaxing massage experience.",
    },
    {
      title: "how long does a session last?",
      body: "Restora offers 60-, 90- and 120-minute sessions. You can choose a duration according to your schedule and preferred experience.",
    },
    {
      title: "who is it for?",
      body: "People with busy lifestyles who want time away from demanding daily schedules, people who prefer light to moderate pressure instead of firm techniques, and anyone who wants a comfortable full-body massage experience.",
    },
  ],
  pairings: ["signature-restora", "reflexology"],
  // No reviews yet. Add real, verified customer reviews here as they come in
  // ({ author, rating, date, title, body }); the page invites visitors to leave
  // one while this list is empty. Never add invented reviews: publishing them as
  // genuine is illegal in many places.
  reviews: [],
});
