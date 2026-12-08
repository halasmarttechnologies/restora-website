import { createServicePage } from "./create-service-page";

/** Page content for Sports Recovery (/services/sports-recovery). Approved brand copy. */
export const SPORTS_RECOVERY_PAGE = createServicePage("sports-recovery", {
  tagline: "Focused WORK for the muscles you USE MOST.",
  specs: [
    { label: "Duration", value: "60, 90 or 120 minutes" },
    { label: "Pressure", value: "Firm, built gradually" },
    { label: "Focus", value: "The muscles your sport demands" },
    { label: "Best for", value: "Recovery, mobility and active routines" },
  ],
  feelings: ["lighter", "ready", "settled"],
  steps: [
    {
      title: "Discuss your activity and preferences",
      body: "Your therapist starts with a short chat. Share your sport, training load, recent events, injuries and preferred pressure.",
    },
    {
      title: "Identify areas for focus",
      body: "Point out the areas that feel tight or tired. Your therapist may also check how freely you move to decide where to spend time.",
    },
    {
      title: "Personalised massage techniques",
      body: "Your therapist warms up your muscles first, then moves into focused work. They adjust pressure and technique as they go, and you can change either at any moment.",
    },
    {
      title: "Completing your session",
      body: "The session ends with calming strokes. You get a moment to rest, then your therapist shares simple aftercare tips such as drinking water and keeping your next hour easy.",
    },
  ],
  details: [
    {
      title: "what is the difference between sports massage and recovery massage?",
      body: "Sports massage targets the muscles you use in training and focuses on mobility. Recovery massage focuses on easing soreness and helping your body settle after exertion. Restora combines both in one session.",
    },
    {
      title: "is it suitable after a workout?",
      body: "Many people book it after training. Allow time to cool down and rehydrate first. Avoid massage over a fresh or suspected injury, and see a doctor or physiotherapist for sharp pain or swelling.",
    },
    {
      title: "how long should a session last?",
      body: "Choose 60 minutes for one or two areas. Choose 90 minutes for a fuller session. Choose 120 minutes after heavy training or when several areas need care.",
    },
    {
      title: "how often should I book?",
      body: "No single schedule suits everyone. Some athletes book after hard training blocks. Others book monthly. Try one session, notice how you feel over the next two days and adjust from there.",
    },
    {
      title: "is it suitable for both men and women?",
      body: "Yes. Restora welcomes both. Your therapist adapts the session to your body, your activity and your comfort.",
    },
    {
      title: "who is it for?",
      body: "Runners, cyclists, swimmers and team players; gym and fitness regulars whose back, shoulders and legs stay tight; active professionals who sit all day and train in the evening; and anyone whose work means lifting, standing or walking all day.",
    },
  ],
  pairings: ["deep-tissue", "reflexology"],
  // No reviews yet. Add real, verified customer reviews here as they come in
  // ({ author, rating, date, title, body }); the page invites visitors to leave
  // one while this list is empty. Never add invented reviews: publishing them as
  // genuine is illegal in many places.
  reviews: [],
});
