import type { BlogPost } from "@/components/blog";
import { PHOTOS } from "@/constants/photos";

/**
 * Blog posts, newest first. To publish one, add an entry: it gets its own page at
 * /blogs/<slug> automatically (pre-built at deploy time). Placeholder copy: general wellbeing
 * information, not medical advice.
 */
export const BLOG_POSTS: readonly BlogPost[] = [
  {
    slug: "how-often-should-you-get-a-massage",
    title: "How often should you get a massage?",
    excerpt:
      "Once a month, once a week or only when you're sore? A simple guide to finding a rhythm that suits your body and your week.",
    category: "Guides",
    date: "2026-11-20",
    readingMinutes: 4,
    imageSrc: PHOTOS.swedishRelaxation.src,
    imageAlt: PHOTOS.swedishRelaxation.alt,
    sections: [
      {
        paragraphs: [
          "There's no single right answer: it depends on why you book, how your body feels and how busy your weeks are. These are the rhythms most of our guests settle into.",
        ],
      },
      {
        heading: "For general wellbeing",
        paragraphs: [
          "Every three to four weeks is a good starting point. It's often enough to keep everyday tension from building up, and easy to plan around.",
        ],
      },
      {
        heading: "For training and recovery",
        paragraphs: [
          "If you train hard, a focused session every one to two weeks during heavy blocks can help you move well between workouts. Book a day or two after your hardest sessions.",
        ],
      },
      {
        heading: "For long-standing tension",
        paragraphs: [
          "Start with two or three sessions a couple of weeks apart, then space them out as things ease. Your therapist will suggest a plan after your first visit.",
        ],
      },
    ],
  },
  {
    slug: "deep-tissue-or-swedish",
    title: "Deep tissue or Swedish: which is right for you?",
    excerpt:
      "Two of our most popular treatments, and two very different feelings. Here's how to choose between them.",
    category: "Treatments",
    date: "2026-11-06",
    readingMinutes: 3,
    imageSrc: PHOTOS.deepTissue.src,
    imageAlt: PHOTOS.deepTissue.alt,
    sections: [
      {
        heading: "Choose Swedish Relaxation if…",
        paragraphs: [
          "you want to switch off. Long, flowing strokes and light to medium pressure calm the whole body, and it's the perfect first massage.",
        ],
      },
      {
        heading: "Choose Deep Tissue if…",
        paragraphs: [
          "you have specific knots or tension that keeps coming back. Slower, firmer work reaches deeper layers of muscle; it can feel intense, but never painful.",
        ],
      },
      {
        heading: "Still not sure?",
        paragraphs: [
          "Our Signature Restora treatment combines both, tailored to how you feel on the day.",
        ],
      },
    ],
  },
  {
    slug: "five-ways-to-recover-after-training",
    title: "Five simple ways to recover after training",
    excerpt:
      "Recovery is when the progress happens. Five habits that help your body bounce back between sessions.",
    category: "Recovery",
    date: "2026-10-23",
    readingMinutes: 5,
    imageSrc: PHOTOS.sportsRecovery.src,
    imageAlt: PHOTOS.sportsRecovery.alt,
    sections: [
      {
        heading: "1. Drink water",
        paragraphs: ["Rehydrate through the rest of the day, not just straight after you finish."],
      },
      {
        heading: "2. Keep moving gently",
        paragraphs: ["An easy walk or light stretching helps stiff muscles loosen up."],
      },
      {
        heading: "3. Sleep well",
        paragraphs: ["Most repair happens overnight, so protect your sleep after hard sessions."],
      },
      {
        heading: "4. Eat enough",
        paragraphs: ["A balanced meal with protein and carbohydrates supports recovery."],
      },
      {
        heading: "5. Book a recovery massage",
        paragraphs: [
          "Focused work on the muscles you train hardest can ease soreness and help you feel ready sooner.",
        ],
      },
    ],
  },
  {
    slug: "massage-during-pregnancy",
    title: "Massage during pregnancy: what to know",
    excerpt:
      "When to book, what happens during a prenatal treatment and how to stay comfortable from the second trimester on.",
    category: "Wellbeing",
    date: "2026-10-09",
    readingMinutes: 4,
    imageSrc: PHOTOS.prenatal.src,
    imageAlt: PHOTOS.prenatal.alt,
    sections: [
      {
        heading: "When to book",
        paragraphs: [
          "We welcome guests from the second trimester. If your pregnancy is high-risk, please check with your doctor or midwife first.",
        ],
      },
      {
        heading: "What happens",
        paragraphs: [
          "You'll lie on your side, supported by cushions under your bump, back and knees. Pressure stays light to medium and avoids deep work.",
        ],
      },
      {
        heading: "Tell us how you feel",
        paragraphs: [
          "Let your therapist know how far along you are and about any discomfort. They'll adapt the session as you go.",
        ],
      },
    ],
  },
];
