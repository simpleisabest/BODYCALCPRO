import type { CategoryId } from "./types";

export interface CategoryCopy {
  intro: string[];
  faqs: { q: string; a: string }[];
}

export const categoryCopy: Record<CategoryId, CategoryCopy> = {
  "calorie-metabolism": {
    intro: [
      "Calories are not a moral question. They are the unit that decides whether your body has to draw on stored energy or can add to it. This category covers the whole chain: what you burn at rest, what a normal day adds, and how a deficit or surplus is meant to look.",
      "The calculators here use published predictive equations — Mifflin-St Jeor for resting rate, activity multipliers for daily total, 7,700 kcal per kilogram for fat change. Each page shows the formula so you can check the arithmetic rather than trust a black box.",
    ],
    faqs: [
      {
        q: "Which calorie number should I start with?",
        a: "Start with TDEE, then subtract 10–20% for fat loss or add 10–15% for a lean gain. Recalculate every 4–5 kg.",
      },
      {
        q: "Why do two calculators give different answers?",
        a: "Different equations and different activity assumptions. The spread is usually 100–300 kcal; pick the middle and correct with your own weight trend.",
      },
      {
        q: "Do I have to count every calorie?",
        a: "No. Counting for two to three weeks teaches you portions. Many people then estimate and only count protein.",
      },
    ],
  },
  "weight-body": {
    intro: [
      "The scale gives one number. Body composition needs three or four: BMI for a population screen, waist for central fat, body fat percentage for the fat-muscle split, and a goal timeline to keep the pace honest.",
      "None of these measures is exact, and that is fine. What matters is using the same method consistently so the trend means something, and knowing which measure to trust when they disagree.",
    ],
    faqs: [
      {
        q: "Is BMI useless?",
        a: "Not useless, just narrow. It screens populations well and individuals poorly. Add waist and body fat before drawing conclusions.",
      },
      {
        q: "What is the most accurate body fat method at home?",
        a: "The Navy tape method is the most repeatable. Smart scales vary with hydration; DEXA is the practical clinical reference.",
      },
      {
        q: "How fast can I lose weight safely?",
        a: "About 0.5–1% of body weight per week. Faster tends to cost muscle and adherence.",
      },
    ],
  },
  "fasting-keto": {
    intro: [
      "Time-restricted eating and low-carb diets are two different tools that often get sold as one miracle. Intermittent fasting changes when you eat; keto changes what you eat. Both can reduce intake, and neither changes the underlying energy balance.",
      "This category handles the practical maths: windows that fit a real schedule, macros in grams, net carbs on a label, protein targets, water and electrolytes for the first weeks when the body adapts.",
    ],
    faqs: [
      {
        q: "Does fasting burn more fat?",
        a: "With equal calories and protein, studies show similar fat loss. Fasting helps when it makes the deficit easier to keep.",
      },
      {
        q: "Do I need to count calories on keto?",
        a: "Keto reduces appetite, but a surplus is still a surplus. Many people lose fat without counting because fat and protein are filling — not because calories stop mattering.",
      },
      {
        q: "How do I avoid keto flu?",
        a: "Sodium, potassium and water. Most symptoms in the first week are electrolyte losses, not carbohydrate withdrawal.",
      },
    ],
  },
  "sleep-recovery": {
    intro: [
      "Sleep is the cheapest performance enhancer available and the first thing people cut. This category turns it into arithmetic: bedtimes that fit 90-minute cycles, the caffeine still in your blood at 11 pm, the debt you have accumulated, and when light will move your body clock.",
      "The tools are estimates, not measurements. Used consistently, they make bedtime decisions concrete instead of vague.",
    ],
    faqs: [
      {
        q: "How much sleep do adults need?",
        a: "Seven to nine hours. The right number is the one that lets you wake without an alarm and stay alert through the afternoon.",
      },
      {
        q: "Does melatonin fix insomnia?",
        a: "Not usually. It is a timing signal, best for jet lag and delayed sleep phase. CBT for insomnia is the first-line treatment.",
      },
      {
        q: "Is a sleep tracker accurate?",
        a: "Total sleep time is roughly right; stage estimates are approximate. Trust the trend, not a single night.",
      },
    ],
  },
  "blood-sugar-longevity": {
    intro: [
      "Long-term health is mostly a story of averages: average glucose, average blood pressure, average movement, average sleep. This category covers the markers you can estimate at home and the daily habits that move them.",
      "A1C, glycemic load and heart-rate zones are useful numbers, but they are not diagnoses. A clinician reads them with your history, medication and a real blood test.",
    ],
    faqs: [
      {
        q: "Can I diagnose diabetes with these calculators?",
        a: "No. A1C conversion and glycemic load are educational. Diagnosis needs a lab test and a clinician.",
      },
      {
        q: "What is the single best habit for longevity?",
        a: "Not smoking, followed by regular movement and adequate sleep. No supplement comes close.",
      },
      {
        q: "How often should I check these numbers?",
        a: "A1C every 3–12 months depending on risk, blood pressure more often, body measures monthly. Trends matter more than single readings.",
      },
    ],
  },
};
