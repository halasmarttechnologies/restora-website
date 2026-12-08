import { createServicePage } from "./create-service-page";

/** Page content for Deep Tissue (/services/deep-tissue). Approved brand copy. */
export const DEEP_TISSUE_PAGE = createServicePage("deep-tissue", {
  tagline: "Slow, firm PRESSURE for stubborn TENSION.",
  specs: [
    { label: "Duration", value: "60, 90 or 120 minutes" },
    { label: "Pressure", value: "Firm and purposeful, never painful" },
    { label: "Focus", value: "Neck, shoulders, back, hips, legs and forearms" },
    { label: "Best for", value: "Stubborn knots that light massage cannot reach" },
  ],
  feelings: ["looser", "calmer", "rested"],
  steps: [
    {
      title: "Your therapist asks first",
      body: "You share where you feel tight, how firm you like the pressure and whether you have any injuries or health concerns.",
    },
    {
      title: "They warm up your muscles",
      body: "Slower, lighter strokes prepare your body for deeper work.",
    },
    {
      title: "They work on your problem areas",
      body: "Pressure builds gradually. Your therapist watches your breathing and body language, and they check in with you.",
    },
    {
      title: "They finish gently",
      body: "Calming strokes help your body settle. You get a moment to rest before you stand. You stay covered with a sheet the whole time.",
    },
  ],
  details: [
    {
      title: "does deep tissue massage hurt?",
      body: "It feels firm and can feel intense on tight spots. It should never feel unbearable. Ask your therapist to adjust the pressure whenever you need.",
    },
    {
      title: "how firm will it feel?",
      body: "Picture pressure on a scale from one to ten. Most people enjoy a firm, steady level around six or seven. You should still breathe easily and keep your jaw and shoulders relaxed.",
    },
    {
      title: "how long should I book?",
      body: "Choose 60 minutes for one or two areas. Choose 90 minutes for a fuller session. Choose 120 minutes if you want full-body attention or feel tight in many places.",
    },
    {
      title: "will I feel sore afterwards?",
      body: "Mild soreness for a day or two is common after firm work, especially on your first visit. Drink water, rest and move gently. Contact your doctor if pain feels severe.",
    },
    {
      title: "what should I prepare?",
      body: "Clear a quiet space with room for a massage table. Eat lightly beforehand and silence your phone. Your therapist brings the table, linens and products.",
    },
    {
      title: "is it right for everyone?",
      body: "Speak with your doctor first if you are pregnant, recovering from surgery or managing a health condition. The same applies if you take blood thinners or have a blood clotting concern, bone weakness or high blood pressure. Postpone if you have a fever, an infection, an open wound or a fresh injury. Expecting mothers can choose our Prenatal treatment instead.",
    },
  ],
  pairings: ["sports-recovery", "signature-restora"],
  // No reviews yet. Add real, verified customer reviews here as they come in
  // ({ author, rating, date, title, body }); the page invites visitors to leave
  // one while this list is empty. Never add invented reviews: publishing them as
  // genuine is illegal in many places.
  reviews: [],
});
