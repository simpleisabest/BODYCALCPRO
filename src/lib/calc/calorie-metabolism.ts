import type { Calc } from "./types";
import { num, str, r0, r1, clamp, inToCm } from "./helpers";
import { sex, age, weightKg, heightCm, activity, ACTIVITY_FACTOR, ACTIVITY_LABEL, mifflin } from "./common";

const KCAL_PER_KG = 7700;
const KCAL_PER_LB = 3500;

export const calorieCalculators: Calc[] = [
  {
    slug: "tdee",
    category: "calorie-metabolism",
    name: "TDEE Calculator",
    tab: "TDEE",
    icon: "flame",
    hook: "The calories you burn on an ordinary day — and what to eat to move your weight.",
    summary:
      "Estimate total daily energy expenditure from age, sex, height, weight and activity, with maintenance, cutting and gaining targets.",
    keywords: ["tdee calculator", "total daily energy expenditure", "maintenance calories", "how many calories do i burn"],
    fields: [sex(), age(), heightCm(), weightKg(), activity()],
    compute: (v) => {
      const kg = num(v, "weight", 80);
      const cm = num(v, "height", 175);
      const years = num(v, "age", 35);
      const male = str(v, "sex", "male") === "male";
      const bmr = mifflin(kg, cm, years, male);
      const key = str(v, "activity", "moderate");
      const factor = ACTIVITY_FACTOR[key] ?? 1.55;
      const tdee = bmr * factor;
      const cut = Math.max(tdee - 500, bmr * 1.05);
      const gain = tdee + 300;
      const protein = kg * 1.8;
      return {
        primary: { label: "Maintenance calories", value: r0(tdee), hint: `kcal a day · ${ACTIVITY_LABEL[key]} · BMR ${r0(bmr)} kcal` },
        secondary: [
          { label: "Fat loss (−500)", value: `${r0(cut)} kcal` },
          { label: "Lean gain (+300)", value: `${r0(gain)} kcal` },
          { label: "Protein floor", value: `${r0(protein)} g` },
        ],
        bars: [
          { label: "Fat loss", value: `${r0(cut)}`, ratio: cut / gain },
          { label: "Maintain", value: `${r0(tdee)}`, ratio: tdee / gain },
          { label: "Lean gain", value: `${r0(gain)}`, ratio: 1 },
        ],
        rows: [
          { label: "Basal metabolic rate", value: `${r0(bmr)} kcal`, note: "What you burn lying still" },
          { label: "Activity multiplier", value: `× ${factor}`, note: ACTIVITY_LABEL[key] },
          { label: "Weekly energy", value: `${r0(tdee * 7)} kcal` },
          { label: "Expected loss at −500", value: "≈ 0.45 kg (1 lb) a week" },
        ],
        band: {
          tone: cut > bmr * 1.15 ? "good" : "watch",
          title: cut > bmr * 1.15 ? "A 500 kcal deficit keeps you above your BMR" : "A 500 kcal cut lands close to your BMR",
          detail:
            cut > bmr * 1.15
              ? "That is a sustainable starting point for most people. Expect roughly 0.4–0.5 kg (1 lb) a week, with stalls when water and glycogen shift."
              : "Your maintenance is low relative to your resting burn, so a fixed 500 kcal cut leaves little room. Use a smaller deficit (250 kcal) and add walking.",
        },
        note: "Predictive equations carry about a 10% error for any one person. Track weight for two weeks and adjust by what the scale says.",
      };
    },
    what: [
      "TDEE is the total energy you spend in 24 hours: the calories that keep your organs running, the energy of digesting food, and everything you burn moving through the day. It is the number that decides whether a plate of food is a deficit, a surplus or maintenance.",
      "Almost every diet fails at the same point — picking a calorie target that has nothing to do with the person eating it. Two people who weigh the same can differ by 600 kcal a day because of height, muscle mass, occupation and how much they walk. This calculator starts from the Mifflin-St Jeor resting rate and scales it by the activity level you describe.",
      "Treat the result as a starting estimate, not a prescription. Weigh yourself under the same conditions for two weeks; if the average moves less than 0.2 kg a week, adjust intake by 150–200 kcal rather than by guesswork.",
    ],
    how: [
      "Resting rate: 10 × weight(kg) + 6.25 × height(cm) − 5 × age + 5 (male) or − 161 (female).",
      "Multiply by an activity factor from 1.2 (desk-bound) to 1.9 (two daily sessions or a physical job).",
      "Cut 500 kcal below maintenance for fat loss, add 300 for a lean gain, and keep protein near 1.6–2.2 g per kg.",
    ],
    faqs: [
      {
        q: "Is TDEE the same as the calories on my watch?",
        a: "No. Watches estimate movement and heart rate, not food energy, and usually overstate exercise calories. Use the watch for trends and this calculator for your daily target.",
      },
      {
        q: "Why does my maintenance number feel high?",
        a: "The activity multiplier assumes the exercise actually happens every week. If you train three days but sit the other four, choose light activity rather than moderate.",
      },
      {
        q: "Should I eat back exercise calories?",
        a: "If you chose an activity level that already includes training, no — the exercise is already inside your TDEE. Eating back a watch estimate double-counts it.",
      },
      {
        q: "How often should I recalculate?",
        a: "Every 4–5 kg of weight change, and whenever your routine changes. A new job, a new training block or a long break all move the number.",
      },
    ],
    offer: "mitolyn",
    offerLine: "A metabolism-support capsule sold by a third party. It is optional and has nothing to do with the formula above.",
  },
  {
    slug: "bmr",
    category: "calorie-metabolism",
    name: "BMR Calculator (Mifflin-St Jeor)",
    tab: "BMR",
    icon: "battery",
    hook: "The calories your body needs before you do anything at all.",
    summary:
      "Calculate basal metabolic rate with the Mifflin-St Jeor equation and compare it with Harris-Benedict for the same body.",
    keywords: ["bmr calculator", "basal metabolic rate", "mifflin st jeor", "harris benedict"],
    fields: [sex(), age(), heightCm(), weightKg()],
    compute: (v) => {
      const kg = num(v, "weight", 80);
      const cm = num(v, "height", 175);
      const years = num(v, "age", 35);
      const male = str(v, "sex", "male") === "male";
      const mif = mifflin(kg, cm, years, male);
      const hb = male
        ? 88.362 + 13.397 * kg + 4.799 * cm - 5.677 * years
        : 447.593 + 9.247 * kg + 3.098 * cm - 4.33 * years;
      const diff = ((mif - hb) / hb) * 100;
      return {
        primary: { label: "Basal metabolic rate", value: r0(mif), hint: "kcal a day at complete rest — before any movement" },
        secondary: [
          { label: "Per hour", value: `${r0(mif / 24)} kcal` },
          { label: "Harris-Benedict", value: `${r0(hb)} kcal` },
          { label: "Difference", value: `${diff > 0 ? "+" : ""}${r1(diff)}%` },
        ],
        rows: [
          { label: "Mifflin-St Jeor", value: `${r0(mif)} kcal`, note: "Recommended by the Academy of Nutrition and Dietetics" },
          { label: "Harris-Benedict (revised)", value: `${r0(hb)} kcal`, note: "Older equation; tends to run a little high" },
          { label: "Energy per kg", value: `${r1(mif / kg)} kcal/kg` },
          { label: "BMR as a share of a desk day", value: `${r0(mif)} of ${r0(mif * 1.2)} kcal`, note: "At a sedentary multiplier" },
        ],
        note: "BMR is not a target to eat below. It is the floor your body spends even on a rest day.",
      };
    },
    what: [
      "Basal metabolic rate is the energy cost of staying alive: breathing, circulation, cell repair, brain activity and temperature control. It makes up 60–70% of most people's daily burn, which is why it matters more than any single workout.",
      "The Mifflin-St Jeor equation, published in 1990, is the current default in clinical dietetics because it is more accurate than the older Harris-Benedict formula across a wide range of body types. Both are shown so you can see how much the choice of equation moves the number — usually 2–5%.",
      "Muscle, body size, thyroid function and diet history all shift real-world BMR. A very lean, muscular person usually measures higher than the equation predicts; someone who has lost a lot of weight may run lower for months.",
    ],
    how: [
      "Mifflin-St Jeor: 10 × kg + 6.25 × cm − 5 × age + 5 for men, − 161 for women.",
      "Harris-Benedict revised: 88.362 + 13.397 kg + 4.799 cm − 5.677 age for men; 447.593 + 9.247 kg + 3.098 cm − 4.330 age for women.",
      "Multiply the resting number by an activity factor to reach maintenance calories.",
    ],
    faqs: [
      {
        q: "Should I eat my BMR or my TDEE?",
        a: "Eat around your TDEE minus a sensible deficit. Eating at or below BMR for long periods makes the deficit hard to hold and tends to cost muscle.",
      },
      {
        q: "Why is my BMR lower than my friend's at the same weight?",
        a: "Age, height, muscle mass and sex all enter the equation. Two people at 80 kg can differ by 250 kcal a day before activity.",
      },
      {
        q: "Does fasting lower BMR permanently?",
        a: "Studies show a modest adaptive slowdown during long calorie restriction, not permanent damage. It recovers when intake and weight stabilise.",
      },
      {
        q: "Can I raise my BMR?",
        a: "Adding muscle raises it a little — roughly 13 kcal per kg of lean mass per day. Movement outside formal exercise (walking, standing, fidgeting) often changes daily burn more.",
      },
    ],
    offer: "javaburn",
    offerLine: "A coffee-additive powder marketed for metabolism, sold by a third-party publisher. Optional, and not part of the calculation.",
  },
  {
    slug: "calorie-deficit",
    category: "calorie-metabolism",
    name: "Calorie Deficit Calculator",
    tab: "Deficit",
    icon: "trending-down",
    hook: "How big a gap to hold, and how fast that gap actually moves the scale.",
    summary:
      "Set a calorie deficit against your maintenance needs and see the expected weekly loss, the time to your goal weight and whether the pace is sensible.",
    keywords: ["calorie deficit calculator", "how many calories to lose weight", "deficit for weight loss"],
    fields: [
      sex(),
      age(),
      heightCm(),
      weightKg(85),
      activity(),
      { kind: "number", key: "intake", label: "Calories you plan to eat", unit: "kcal/day", min: 800, max: 6000, step: 50, defaultValue: 1800 },
      { kind: "number", key: "goal", label: "Goal weight", unit: "kg", dim: "mass", min: 30, max: 300, step: 0.1, defaultValue: 75 },
    ],
    compute: (v) => {
      const kg = num(v, "weight", 85);
      const goal = num(v, "goal", 75);
      const intake = num(v, "intake", 1800);
      const cm = num(v, "height", 175);
      const years = num(v, "age", 35);
      const male = str(v, "sex", "male") === "male";
      const bmr = mifflin(kg, cm, years, male);
      const factor = ACTIVITY_FACTOR[str(v, "activity", "moderate")] ?? 1.55;
      const tdee = bmr * factor;
      const gap = tdee - intake;
      const weekly = (gap * 7) / KCAL_PER_KG;
      const toLose = Math.max(kg - goal, 0);
      const weeks = weekly > 0.05 ? toLose / weekly : Infinity;
      const pct = (gap / tdee) * 100;
      const feasible = gap > 0;
      return {
        primary: feasible
          ? { label: "Daily deficit", value: r0(gap), hint: `kcal · ${r1(pct)}% below maintenance (${r0(tdee)} kcal)` }
          : { label: "Daily surplus", value: r0(-gap), hint: `kcal above maintenance (${r0(tdee)} kcal) — this plan gains weight` },
        secondary: feasible
          ? [
              { label: "Weekly loss", value: `${r1(weekly)} kg` },
              { label: "Per month", value: `${r1(weekly * 4.33)} kg` },
              { label: "To goal", value: Number.isFinite(weeks) ? `${Math.ceil(weeks)} weeks` : "—" },
            ]
          : [
              { label: "Weekly gain", value: `${r1(-weekly)} kg` },
              { label: "Maintenance", value: `${r0(tdee)} kcal` },
              { label: "Suggested intake", value: `${r0(tdee - 400)} kcal` },
            ],
        rows: [
          { label: "Maintenance (TDEE)", value: `${r0(tdee)} kcal` },
          { label: "Your intake", value: `${r0(intake)} kcal` },
          { label: "Percent of maintenance", value: `${r1((intake / tdee) * 100)}%` },
          { label: "Weight to lose", value: `${r1(toLose)} kg (${r1(toLose * 2.2046)} lb)` },
          { label: "Projected finish", value: Number.isFinite(weeks) && weeks < 260 ? `about ${Math.ceil(weeks / 4.33)} months` : "—" },
        ],
        band: {
          tone: !feasible ? "high" : pct > 25 ? "watch" : pct < 8 ? "watch" : "good",
          title: !feasible
            ? "This intake is above maintenance"
            : pct > 25
              ? "That deficit is aggressive"
              : pct < 8
                ? "That deficit is very gentle"
                : "A workable deficit",
          detail: !feasible
            ? "Lower intake below your maintenance number or raise activity. Nothing else changes the direction of the scale."
            : pct > 25
              ? "Deficits over about 25% of maintenance are hard to hold, raise the risk of losing muscle and often end in a rebound. Try 15–20% and a longer timeline."
              : pct < 8
                ? "You will lose slowly, but adherence is usually excellent. Expect water-weight noise to hide progress week to week."
                : "Aim to lose 0.5–1% of body weight per week. Recalculate when you are 4–5 kg lighter, because maintenance falls with weight.",
        },
        note: "The 7,700 kcal per kg figure is an approximation. Early loss includes water and glycogen, so the first two weeks usually look faster than the maths.",
      };
    },
    what: [
      "A calorie deficit is the gap between the energy you eat and the energy you spend. Everything else — keto, fasting, low-fat, high-protein — works by making that gap easier or harder to keep.",
      "The useful question is not how large a deficit you can survive for a week, but how large a deficit you can hold for the number of weeks your goal needs. A 750 kcal gap that lasts ten days is worse than a 350 kcal gap that lasts ten weeks.",
      "This calculator sets your intake against an estimated maintenance and translates the gap into a weekly rate. Use it to sanity-check a plan you were about to copy from someone else's body.",
    ],
    how: [
      "Estimate maintenance with Mifflin-St Jeor and an activity factor.",
      "Subtract planned intake to get the daily gap, then multiply by seven and divide by 7,700 kcal per kg.",
      "Divide the weight you want to lose by the weekly rate to get the timeline.",
    ],
    faqs: [
      {
        q: "Is a 1,200 calorie diet safe?",
        a: "For most adults it is too low to supply protein, fibre and micronutrients without careful planning. Very low intakes belong under medical supervision, not a self-designed plan.",
      },
      {
        q: "Why has my loss stopped?",
        a: "Usually the gap shrank: smaller body, less incidental movement, or portions creeping up. Recalculate maintenance at your new weight before cutting further.",
      },
      {
        q: "Can I create the deficit with exercise only?",
        a: "You can, but it takes a lot of walking or running, and appetite often rises. Food is the cheaper lever; exercise protects muscle and health.",
      },
      {
        q: "Do I need a cheat day?",
        a: "No. A planned higher-calorie day can help adherence, but a 2,000 kcal binge can erase a week of a 300 kcal deficit. Build in a maintenance day instead.",
      },
    ],
    offer: "alpilean",
    offerLine: "A weight-management capsule sold by a third party, offered as an optional read. It does not change the maths of a deficit.",
  },
  {
    slug: "lean-body-mass",
    category: "calorie-metabolism",
    name: "Lean Body Mass Calculator",
    tab: "Lean mass",
    icon: "activity",
    hook: "How much of your weight is muscle, bone and organ — and how much is fat.",
    summary:
      "Estimate lean body mass and fat-free mass index from weight and body fat percentage, with a Boer-formula cross-check.",
    keywords: ["lean body mass calculator", "lbm calculator", "fat free mass", "ffmi"],
    fields: [
      sex(),
      heightCm(),
      weightKg(80),
      { kind: "number", key: "bodyfat", label: "Body fat", unit: "%", min: 3, max: 60, step: 0.1, defaultValue: 22, hint: "Use our body fat calculator if you do not know it" },
    ],
    compute: (v) => {
      const kg = num(v, "weight", 80);
      const cm = num(v, "height", 175);
      const bf = clamp(num(v, "bodyfat", 22), 2, 70);
      const male = str(v, "sex", "male") === "male";
      const fatMass = (kg * bf) / 100;
      const lbm = kg - fatMass;
      const ffmi = lbm / Math.pow(cm / 100, 2);
      const ffmiNorm = ffmi + 6.1 * (1.8 - cm / 100);
      const boer = male ? 0.407 * kg + 0.267 * cm - 19.2 : 0.252 * kg + 0.473 * cm - 48.3;
      return {
        primary: { label: "Lean body mass", value: r1(lbm), hint: `kg (${r1(lbm * 2.2046)} lb) · ${r1(100 - bf)}% of your weight` },
        secondary: [
          { label: "Fat mass", value: `${r1(fatMass)} kg` },
          { label: "FFMI", value: r1(ffmi) },
          { label: "Normalised FFMI", value: r1(ffmiNorm) },
        ],
        rows: [
          { label: "Lean mass", value: `${r1(lbm)} kg (${r1(lbm * 2.2046)} lb)`, note: "Muscle, bone, organs and water" },
          { label: "Fat mass", value: `${r1(fatMass)} kg (${r1(fatMass * 2.2046)} lb)` },
          { label: "FFMI", value: `${r1(ffmi)} kg/m²`, note: "Fat-free mass index" },
          { label: "Boer estimate", value: `${r1(boer)} kg`, note: "Calculated from height and weight alone" },
        ],
        band: {
          tone: ffmiNorm >= (male ? 18 : 15) && ffmiNorm <= (male ? 25 : 22) ? "good" : "watch",
          title:
            ffmiNorm >= (male ? 18 : 15) && ffmiNorm <= (male ? 25 : 22)
              ? "Lean mass in the typical trained range"
              : ffmiNorm > (male ? 25 : 22)
                ? "High fat-free mass index"
                : "Low fat-free mass index",
          detail:
            "Normalised FFMI adjusts for height. Typical untrained adults sit near 17–19 (men) and 14–16 (women); consistent training usually adds 1–3 points. Values above 25 in men are rare without pharmacological help.",
        },
        note: "Body fat percentage dominates this result. A 5-point error in body fat moves lean mass by about 4 kg at 80 kg.",
      };
    },
    what: [
      "Lean body mass (LBM) is everything that is not fat: skeletal muscle, organs, bone, connective tissue and body water. It is the tissue that burns energy at rest and the one you try to protect while losing weight.",
      "Knowing LBM turns a vague goal like 'lose 6 kg' into a measurable one: lose 6 kg of fat and keep lean mass. It also sets your protein target, because protein needs scale with lean tissue more than with total weight.",
      "The calculation needs a body fat percentage. Skinfold calipers, a DEXA scan, a smart scale or our Navy-tape calculator each give a different figure, so use the same method over time and compare against your own trend.",
    ],
    how: [
      "Fat mass = weight × body fat percentage.",
      "Lean body mass = weight − fat mass.",
      "FFMI = lean mass ÷ height(m)², then normalised to a 1.8 m reference.",
    ],
    faqs: [
      {
        q: "Is lean body mass the same as muscle mass?",
        a: "No. Muscle is roughly half of lean mass; the rest is organs, bone and water. Skeletal muscle mass is estimated separately.",
      },
      {
        q: "What is a good FFMI?",
        a: "About 18–20 for trained men and 15–17 for trained women. Above 25 in men is exceptionally rare naturally.",
      },
      {
        q: "How much lean mass can I expect to lose while dieting?",
        a: "With adequate protein (1.6–2.2 g/kg), resistance training and a moderate deficit, most of the loss can be fat. Aggressive deficits without training cost more muscle.",
      },
      {
        q: "Do smart scales measure this accurately?",
        a: "Bioimpedance scales are sensitive to hydration and usually read body fat 3–5 points off. They are useful for direction, not for absolute accuracy.",
      },
    ],
    offer: "shedplans",
    offerLine: "A published meal-plan service that builds a low-carb plan around your body numbers. Optional reading, sold by a third party.",
  },
  {
    slug: "body-fat-navy",
    category: "calorie-metabolism",
    name: "Body Fat Calculator (US Navy Tape Method)",
    tab: "Body fat",
    icon: "ruler",
    hook: "A tape measure and three numbers — no scale gymnastics required.",
    summary:
      "Estimate body fat percentage with the US Navy circumference formula, cross-checked against the BMI-based Deurenberg equation.",
    keywords: ["body fat calculator", "navy body fat", "body fat percentage", "tape measure body fat"],
    fields: [
      sex(),
      age(),
      heightCm(),
      weightKg(80),
      { kind: "number", key: "neck", label: "Neck", unit: "cm", dim: "length", min: 20, max: 70, step: 0.1, defaultValue: 38 },
      { kind: "number", key: "waist", label: "Waist at the navel", unit: "cm", dim: "length", min: 45, max: 200, step: 0.1, defaultValue: 85 },
      { kind: "number", key: "hip", label: "Hip at the widest point", unit: "cm", dim: "length", min: 60, max: 200, step: 0.1, defaultValue: 98, showIf: { key: "sex", equals: "female" } },
    ],
    compute: (v) => {
      const male = str(v, "sex", "male") === "male";
      const cm = num(v, "height", 175);
      const years = num(v, "age", 35);
      const kg = num(v, "weight", 80);
      const neck = Math.max(num(v, "neck", 38), 20);
      const waist = Math.max(num(v, "waist", 85), 45);
      const hip = Math.max(num(v, "hip", 98), 60);
      const log10 = Math.log10;
      let navy: number;
      if (male) {
        const inner = waist - neck;
        navy = inner > 0 ? 495 / (1.0324 - 0.19077 * log10(inner) + 0.15456 * log10(cm)) - 450 : 0;
      } else {
        const inner = waist + hip - neck;
        navy = inner > 0 ? 495 / (1.29579 - 0.35004 * log10(inner) + 0.221 * log10(cm)) - 450 : 0;
      }
      navy = clamp(navy, 2, 65);
      const bmi = kg / Math.pow(cm / 100, 2);
      const deurenberg = 1.2 * bmi + 0.23 * years - 10.8 * (male ? 1 : 0) - 5.4;
      const fatMass = (kg * navy) / 100;
      const category =
        male
          ? navy < 6
            ? "Essential fat"
            : navy < 14
              ? "Athletic"
              : navy < 18
                ? "Fitness"
                : navy < 25
                  ? "Average"
                  : "Above average"
          : navy < 14
            ? "Essential fat"
            : navy < 21
              ? "Athletic"
              : navy < 25
                ? "Fitness"
                : navy < 32
                  ? "Average"
                  : "Above average";
      const healthy = male ? navy >= 8 && navy <= 20 : navy >= 18 && navy <= 28;
      return {
        primary: { label: "Body fat", value: r1(navy), hint: `% · ${category} range for your sex` },
        secondary: [
          { label: "Fat mass", value: `${r1(fatMass)} kg` },
          { label: "Lean mass", value: `${r1(kg - fatMass)} kg` },
          { label: "BMI method", value: `${r1(deurenberg)}%` },
        ],
        rows: [
          { label: "Navy tape method", value: `${r1(navy)}%` },
          { label: "BMI-based estimate", value: `${r1(deurenberg)}%`, note: "Less accurate with high muscle mass" },
          { label: "Waist", value: `${r1(waist)} cm (${r1(waist / 2.54)} in)` },
          { label: "Waist-to-height", value: `${(waist / cm).toFixed(2)}` },
        ],
        band: {
          tone: healthy ? "good" : "watch",
          title: healthy ? `Inside the healthy range (${category})` : `${category} — outside the usual healthy band`,
          detail: male
            ? "For men, 8–20% is generally healthy, 6–13% is athletic, and above 25% is associated with higher metabolic risk."
            : "For women, 18–28% is generally healthy, 14–20% is athletic, and above 32% is associated with higher metabolic risk.",
        },
        note: "Measure at the same spot, first thing in the morning, with the tape snug but not compressing the skin. A 2.5 cm error at the waist moves the estimate by about 1.5 points.",
      };
    },
    what: [
      "Body fat percentage tells you the share of your weight that is fat tissue. Unlike BMI it separates a lean 95 kg athlete from a 95 kg sedentary adult, which is why it is the more useful number once you are tracking change.",
      "The US Navy method estimates body fat from circumference ratios. It was built for large groups and lands within about 3–4 percentage points of a DEXA scan for most people. It is cheap, repeatable and needs no equipment beyond a tape.",
      "The method struggles at the extremes: very lean people are often overestimated and very heavy people underestimated. If you are near either end, compare the trend over months rather than trusting one reading.",
    ],
    how: [
      "Men: 495 ÷ (1.0324 − 0.19077 × log10(waist − neck) + 0.15456 × log10(height)) − 450.",
      "Women: 495 ÷ (1.29579 − 0.35004 × log10(waist + hip − neck) + 0.221 × log10(height)) − 450.",
      "The BMI-based Deurenberg formula is shown alongside as a sanity check.",
    ],
    bands: [],
    faqs: [
      {
        q: "Where exactly do I measure the waist?",
        a: "For the Navy formula, men measure at the navel; women at the narrowest point of the waist. Keep the tape level and breathe out normally.",
      },
      {
        q: "How accurate is this compared with DEXA?",
        a: "Expect ±3–4 percentage points for most people. DEXA also has error, mainly from hydration and scan position.",
      },
      {
        q: "Why is my estimate higher than my smart scale?",
        a: "Bioimpedance scales read low when you are dehydrated and high after exercise. Neither device is a reference method; consistency matters more than the absolute number.",
      },
      {
        q: "What body fat should I aim for?",
        a: "Men commonly aim for 10–18%, women 20–28%. Health ranges are wider than aesthetic ones, and very low body fat carries its own risks.",
      },
    ],
    offer: "leanbiome",
    offerLine: "A gut-health capsule sold by a third party. Optional, and no substitute for measuring and tracking your own body.",
  },
  {
    slug: "macro-split",
    category: "calorie-metabolism",
    name: "Macro Calculator (Protein, Carbs, Fat)",
    tab: "Macros",
    icon: "pie-chart",
    hook: "Turn a calorie target into grams you can actually put on a plate.",
    summary:
      "Split daily calories into protein, carbohydrate and fat for balanced, high-protein, low-carb, keto or endurance eating.",
    keywords: ["macro calculator", "macro split", "protein carbs fat calculator", "iifym"],
    fields: [
      { kind: "number", key: "calories", label: "Daily calories", unit: "kcal", min: 1000, max: 6000, step: 50, defaultValue: 2200 },
      weightKg(80),
      {
        kind: "select",
        key: "split",
        label: "Split",
        options: [
          { value: "balanced", label: "Balanced — 30% protein / 40% carbs / 30% fat" },
          { value: "highprotein", label: "High protein — 40 / 30 / 30" },
          { value: "lowcarb", label: "Low carb — 30 / 20 / 50" },
          { value: "keto", label: "Keto — 25 / 5 / 70" },
          { value: "endurance", label: "Endurance — 25 / 55 / 20" },
        ],
        defaultValue: "balanced",
      },
    ],
    compute: (v) => {
      const cal = clamp(num(v, "calories", 2200), 800, 8000);
      const kg = num(v, "weight", 80);
      const table: Record<string, [number, number, number]> = {
        balanced: [0.3, 0.4, 0.3],
        highprotein: [0.4, 0.3, 0.3],
        lowcarb: [0.3, 0.2, 0.5],
        keto: [0.25, 0.05, 0.7],
        endurance: [0.25, 0.55, 0.2],
      };
      const [p, c, f] = table[str(v, "split", "balanced")] ?? table.balanced!;
      const protein = (cal * p) / 4;
      const carbs = (cal * c) / 4;
      const fat = (cal * f) / 9;
      const perKg = protein / kg;
      return {
        primary: { label: "Protein", value: r0(protein), hint: `g a day · ${r1(perKg)} g per kg of body weight` },
        secondary: [
          { label: "Carbs", value: `${r0(carbs)} g` },
          { label: "Fat", value: `${r0(fat)} g` },
          { label: "Calories", value: `${r0(cal)} kcal` },
        ],
        bars: [
          { label: "Protein", value: `${r0(protein)} g`, ratio: p },
          { label: "Carbs", value: `${r0(carbs)} g`, ratio: c },
          { label: "Fat", value: `${r0(fat)} g`, ratio: f },
        ],
        rows: [
          { label: "Protein", value: `${r0(protein)} g`, note: `${r0(cal * p)} kcal · 4 kcal per g` },
          { label: "Carbohydrate", value: `${r0(carbs)} g`, note: `${r0(cal * c)} kcal · 4 kcal per g` },
          { label: "Fat", value: `${r0(fat)} g`, note: `${r0(cal * f)} kcal · 9 kcal per g` },
          { label: "Protein per meal (4 meals)", value: `${r0(protein / 4)} g` },
        ],
        band: {
          tone: perKg < 1.2 ? "watch" : perKg > 3 ? "watch" : "good",
          title: perKg < 1.2 ? "Protein is on the low side" : perKg > 3 ? "Protein is very high" : "Protein in a useful range",
          detail:
            perKg < 1.2
              ? "Below about 1.2 g/kg, muscle retention during a diet and satiety both suffer. Most adults do well at 1.6–2.2 g/kg."
              : perKg > 3
                ? "There is no added muscle benefit above roughly 2.5 g/kg, and very high protein leaves little room for fibre and micronutrients."
                : "1.6–2.2 g/kg supports muscle retention in a deficit and training adaptation. Spread it over 3–5 meals.",
        },
        note: "Fibre belongs inside the carbohydrate number. Aim for 25–38 g a day regardless of the split.",
      };
    },
    what: [
      "Macros are the three energy-providing nutrients: protein (4 kcal/g), carbohydrate (4 kcal/g) and fat (9 kcal/g). Any calorie target can be expressed as grams of each, which is far easier to shop, cook and log.",
      "The split matters less than total calories and protein. Once protein is adequate and fat is above the minimum needed for hormones (about 0.5–0.8 g/kg), carbohydrate and fat can be traded to suit how you train and what you enjoy eating.",
      "Keto and very-low-carb splits work for some people because they reduce appetite, not because the macros bend physics. If a split makes you miserable, adherence falls and the deficit disappears.",
    ],
    how: [
      "Pick a calorie target from your TDEE and goal.",
      "Multiply by the split percentages, then divide protein and carbs by 4 and fat by 9 to get grams.",
      "Check protein per kg and fibre, which matter more than the exact ratio.",
    ],
    faqs: [
      {
        q: "Do I have to hit macros exactly?",
        a: "No. Getting within 10–15 g of protein and within a few hundred calories of your target is enough. Daily perfection is not required for a weekly average.",
      },
      {
        q: "Is keto better for fat loss?",
        a: "Head-to-head studies with equal calories and protein show similar fat loss. Keto can help adherence if you prefer low-carb food.",
      },
      {
        q: "How much protein is too much?",
        a: "There is no evidence of kidney harm in healthy people at 2–3 g/kg. People with existing kidney disease should follow medical advice.",
      },
      {
        q: "Where does alcohol fit?",
        a: "Alcohol supplies 7 kcal/g and is not a macro here. It displaces food and tends to increase intake, so count it as calories rather than as a food group.",
      },
    ],
    offer: "shedplans",
    offerLine: "A custom low-carb meal plan service sold by a third party. Optional — you can build the same grams yourself from the numbers above.",
  },
  {
    slug: "bulking-calories",
    category: "calorie-metabolism",
    name: "Bulking Calorie Calculator",
    tab: "Bulking",
    icon: "dumbbell",
    hook: "A surplus small enough to build muscle without a spare tyre.",
    summary:
      "Set a lean-gain surplus from your maintenance calories, with protein, fat and carbohydrate targets and a realistic monthly gain estimate.",
    keywords: ["bulking calculator", "lean bulk calories", "muscle gain surplus", "how many calories to bulk"],
    fields: [
      sex(),
      age(),
      heightCm(),
      weightKg(75),
      activity("active"),
      {
        kind: "select",
        key: "surplus",
        label: "Surplus",
        options: [
          { value: "10", label: "Conservative — +10%" },
          { value: "15", label: "Standard — +15%" },
          { value: "20", label: "Aggressive — +20%" },
        ],
        defaultValue: "15",
      },
    ],
    compute: (v) => {
      const kg = num(v, "weight", 75);
      const cm = num(v, "height", 175);
      const years = num(v, "age", 30);
      const male = str(v, "sex", "male") === "male";
      const bmr = mifflin(kg, cm, years, male);
      const factor = ACTIVITY_FACTOR[str(v, "activity", "active")] ?? 1.725;
      const tdee = bmr * factor;
      const pct = Number(str(v, "surplus", "15"));
      const target = tdee * (1 + pct / 100);
      const protein = kg * (pct >= 20 ? 2.2 : 2.0);
      const fat = (target * 0.25) / 9;
      const carbs = (target - protein * 4 - fat * 9) / 4;
      const monthly = ((target - tdee) * 7 * 30) / KCAL_PER_KG;
      return {
        primary: { label: "Bulking calories", value: r0(target), hint: `kcal a day · ${pct}% above ${r0(tdee)} kcal maintenance` },
        secondary: [
          { label: "Protein", value: `${r0(protein)} g` },
          { label: "Carbs", value: `${r0(carbs)} g` },
          { label: "Fat", value: `${r0(fat)} g` },
        ],
        rows: [
          { label: "Daily surplus", value: `${r0(target - tdee)} kcal` },
          { label: "Expected gain", value: `${r1(monthly)} kg a month`, note: "Mostly lean in the first year of training" },
          { label: "Protein per kg", value: `${r1(protein / kg)} g/kg` },
          { label: "Protein per meal (5 meals)", value: `${r0(protein / 5)} g` },
        ],
        band: {
          tone: pct > 20 ? "watch" : "good",
          title: pct > 20 ? "A larger surplus adds fat faster than muscle" : "A lean-gain surplus",
          detail:
            "Natural muscle gain is slow — roughly 0.5–1 kg a month for a beginner, less for an experienced lifter. A surplus of 10–15% covers it with less fat gain than a classic 500 kcal bulk.",
        },
        note: "Weigh in weekly. If the monthly rate exceeds about 1.5% of body weight, trim the surplus by 100–150 kcal.",
      };
    },
    what: [
      "A bulk works because muscle protein synthesis needs both training stimulus and available energy. The surplus supplies the energy; the training decides how much of the extra weight becomes muscle instead of fat.",
      "The old advice to eat 500 kcal above maintenance made sense for beginners lifting three times a week. For most people past the novice stage it mostly adds fat. A 10–15% surplus, protein around 2 g/kg and progressive overload is the better default.",
      "The scale is the referee. Aim for 0.25–0.5% of body weight gained per week. Faster than that is usually fat; slower is usually wasted training time.",
    ],
    how: [
      "Estimate maintenance with Mifflin-St Jeor and your activity level.",
      "Add 10–20% for the daily intake, then set protein at 2.0–2.2 g/kg and fat at 25% of calories.",
      "Fill the rest with carbohydrate, which supports training volume.",
    ],
    faqs: [
      {
        q: "Can I build muscle in a deficit?",
        a: "Beginners and people with high body fat can, especially with high protein and resistance training. For lean, experienced lifters a small surplus is much more reliable.",
      },
      {
        q: "How fast should I gain?",
        a: "About 0.25–0.5% of body weight per week. At 75 kg that is 190–375 g a week — slower than most people expect.",
      },
      {
        q: "Do I need a mass-gainer shake?",
        a: "No. It is just calories in liquid form. Food works as well and usually keeps you fuller.",
      },
      {
        q: "When should I stop bulking?",
        a: "When waist growth outpaces strength gains, or when you reach a body fat level you are not comfortable maintaining. Then hold at maintenance for a few weeks before a cut.",
      },
    ],
    offer: "mitolyn",
    offerLine: "A metabolism-support capsule sold by a third party. Optional reading; food and training do the work.",
  },
  {
    slug: "maintenance-calories",
    category: "calorie-metabolism",
    name: "Maintenance Calorie Calculator",
    tab: "Maintain",
    icon: "anchor",
    hook: "The number to eat at when you want the scale to stay where it is.",
    summary:
      "Estimate the calories that keep your weight stable using your resting rate, daily steps and training frequency.",
    keywords: ["maintenance calories", "how many calories to maintain weight", "calorie maintenance calculator"],
    fields: [
      sex(),
      age(),
      heightCm(),
      weightKg(80),
      { kind: "number", key: "steps", label: "Steps on an average day", unit: "steps", min: 500, max: 30000, step: 500, defaultValue: 7000 },
      {
        kind: "select",
        key: "workouts",
        label: "Training sessions a week",
        options: [
          { value: "0", label: "0" },
          { value: "1", label: "1–2" },
          { value: "3", label: "3–4" },
          { value: "5", label: "5–6" },
          { value: "7", label: "7 or more" },
        ],
        defaultValue: "3",
      },
    ],
    compute: (v) => {
      const kg = num(v, "weight", 80);
      const cm = num(v, "height", 175);
      const years = num(v, "age", 35);
      const male = str(v, "sex", "male") === "male";
      const bmr = mifflin(kg, cm, years, male);
      const steps = clamp(num(v, "steps", 7000), 0, 40000);
      const workouts = Number(str(v, "workouts", "3"));
      const stepFactor = clamp((steps / 10000) * 0.18, 0, 0.35);
      const workoutFactor = clamp(workouts * 0.018, 0, 0.14);
      const factor = clamp(1.2 + stepFactor + workoutFactor, 1.2, 1.95);
      const tdee = bmr * factor;
      return {
        primary: { label: "Maintenance calories", value: r0(tdee), hint: `kcal a day · activity × ${r1(factor)}` },
        secondary: [
          { label: "Resting burn", value: `${r0(bmr)} kcal` },
          { label: "Activity burn", value: `${r0(tdee - bmr)} kcal` },
          { label: "Weekly", value: `${r0(tdee * 7)} kcal` },
        ],
        bars: [
          { label: "Resting", value: `${r0(bmr)}`, ratio: 1 },
          { label: "Steps", value: `${r0(bmr * stepFactor)}`, ratio: stepFactor * bmr / bmr },
          { label: "Training", value: `${r0(bmr * workoutFactor)}`, ratio: workoutFactor * bmr / bmr },
        ],
        rows: [
          { label: "BMR", value: `${r0(bmr)} kcal` },
          { label: "Steps contribution", value: `${r0(bmr * stepFactor)} kcal`, note: `${r0(steps)} steps` },
          { label: "Training contribution", value: `${r0(bmr * workoutFactor)} kcal`, note: `${workouts} sessions a week` },
          { label: "Total", value: `${r0(tdee)} kcal` },
        ],
        note: "This model counts steps and training explicitly, so it tends to fit people whose activity is uneven across the week better than a single multiplier.",
      };
    },
    what: [
      "Maintenance is the intake at which your weight stays flat over weeks, not days. It is a moving target: it falls when you lose weight, rises when you add muscle, and shifts with how much you walk and stand.",
      "A step-based estimate is useful because walking is the biggest variable most people can change. Two desk workers with the same body can differ by 300 kcal a day purely on step count.",
      "Use this number as the anchor for everything else. A diet is maintenance minus a deficit; a bulk is maintenance plus a surplus. Get the anchor roughly right and you only need small corrections.",
    ],
    how: [
      "Start from the Mifflin-St Jeor resting rate.",
      "Add a step allowance (roughly 0.18 of BMR at 10,000 steps) and a training allowance (~1.8% per session).",
      "Cap the combined multiplier between 1.2 and 1.95.",
    ],
    faqs: [
      {
        q: "Why is my maintenance lower than a calculator told me?",
        a: "Most formulas overestimate activity. If you train hard but sit all day, the step term is small and the total should be lower than a blanket 'moderate' multiplier.",
      },
      {
        q: "Does maintenance drop as I lose weight?",
        a: "Yes. A smaller body burns less, and reduced incidental movement adds to the drop. Recalculate every 4–5 kg.",
      },
      {
        q: "Can I maintain on fewer meals?",
        a: "Meal frequency does not change maintenance. Total intake and activity do.",
      },
      {
        q: "How do I find my true maintenance?",
        a: "Eat an estimated maintenance for two weeks, log weight daily and average it. If the average is flat, you found it. If not, adjust by 150 kcal.",
      },
    ],
    offer: "teaburn",
    offerLine: "A herbal tea powder marketed for metabolism. Optional, sold by a third party, and no part of this estimate.",
  },
  {
    slug: "carb-cycling",
    category: "calorie-metabolism",
    name: "Carb Cycling Calculator",
    tab: "Carb cycling",
    icon: "repeat",
    hook: "High-carb training days, lower-carb rest days — same weekly calories.",
    summary:
      "Plan weekly carbohydrate intake with high and low days while keeping protein and fat steady and weekly calories at maintenance or a deficit.",
    keywords: ["carb cycling calculator", "carb cycling macros", "high low carb days"],
    fields: [
      { kind: "number", key: "calories", label: "Weekly average calories (per day)", unit: "kcal", min: 1000, max: 6000, step: 50, defaultValue: 2200 },
      weightKg(80),
      {
        kind: "select",
        key: "lowdays",
        label: "Low-carb days per week",
        options: [
          { value: "2", label: "2 low days / 5 high days" },
          { value: "3", label: "3 low days / 4 high days" },
          { value: "4", label: "4 low days / 3 high days" },
        ],
        defaultValue: "3",
      },
    ],
    compute: (v) => {
      const daily = clamp(num(v, "calories", 2200), 1200, 6000);
      const kg = num(v, "weight", 80);
      const lowDays = Number(str(v, "lowdays", "3"));
      const highDays = 7 - lowDays;
      const weekly = daily * 7;
      const proteinG = kg * 2.0;
      const fatG = kg * 0.8;
      const fixed = proteinG * 4 + fatG * 9;
      const lowCal = Math.max(daily * 0.8, fixed + 40 * 4);
      const highCal = (weekly - lowCal * lowDays) / highDays;
      const highCarbs = Math.max((highCal - fixed) / 4, 0);
      const lowCarbs = Math.max((lowCal - fixed) / 4, 0);
      const weeklyCarbs = (highCarbs * highDays + lowCarbs * lowDays) / 7;
      return {
        primary: { label: "High-day carbs", value: r0(highCarbs), hint: `g · ${r0(highCal)} kcal on training days` },
        secondary: [
          { label: "Low-day carbs", value: `${r0(lowCarbs)} g` },
          { label: "Low-day calories", value: `${r0(lowCal)} kcal` },
          { label: "Weekly average carbs", value: `${r0(weeklyCarbs)} g` },
        ],
        rows: [
          { label: "Protein (every day)", value: `${r0(proteinG)} g`, note: `${r1(proteinG / kg)} g/kg` },
          { label: "Fat (every day)", value: `${r0(fatG)} g`, note: `${r1(fatG / kg)} g/kg` },
          { label: "High-day carbs", value: `${r0(highCarbs)} g` },
          { label: "Low-day carbs", value: `${r0(lowCarbs)} g` },
          { label: "Weekly calories", value: `${r0(weekly)} kcal`, note: "Matches your daily average × 7" },
        ],
        note: "Put the high days on your hardest training sessions. On low days, fill the gap with protein, vegetables and fat rather than with more carbs.",
      };
    },
    what: [
      "Carb cycling moves carbohydrate around the week: more on days you train hard, less on rest days, with protein and fat held steady. Weekly calories stay the same, so it is a distribution strategy, not a new diet.",
      "The appeal is practical. Carbs fuel high-intensity work and refill glycogen; on rest days they are less necessary. For some people this also makes low days easier to tolerate because a high day is always close.",
      "Evidence for a metabolic advantage is thin. If total calories and protein match, fat loss is similar to a steady plan. Use it if the rhythm helps you train well and stay consistent.",
    ],
    how: [
      "Hold protein at about 2 g/kg and fat at 0.8 g/kg every day.",
      "Set low days at roughly 80% of your average calories; give the remaining weekly calories to high days.",
      "Convert each day's remaining calories into carbohydrate grams at 4 kcal per g.",
    ],
    faqs: [
      {
        q: "Does carb cycling burn more fat?",
        a: "Not by itself. Weekly calories decide fat loss. The benefit is training quality and adherence for people who prefer higher carbs on hard days.",
      },
      {
        q: "What counts as a high-carb day?",
        a: "Typically 3–5 g of carbohydrate per kg on training days and 0.5–1.5 g/kg on rest days, adjusted to your weekly calorie budget.",
      },
      {
        q: "Can I carb cycle while fasting?",
        a: "Yes. Combine the eating window with the day type: a shorter window on low days, a longer one on high days.",
      },
      {
        q: "Will I lose water weight on low days?",
        a: "Yes. Each gram of glycogen holds roughly 3 g of water, so low days can drop 0.5–1.5 kg on the scale without any fat loss.",
      },
    ],
    offer: "shedplans",
    offerLine: "A custom low-carb meal plan sold by a third party. Optional; the arithmetic above is enough on its own.",
  },
  {
    slug: "resting-metabolic-rate",
    category: "calorie-metabolism",
    name: "Resting Metabolic Rate Calculator",
    tab: "RMR",
    icon: "gauge",
    hook: "Three equations, one answer with a range — because no formula is exact.",
    summary:
      "Estimate resting metabolic rate with Mifflin-St Jeor, Katch-McArdle and Cunningham, and see how much the methods disagree.",
    keywords: ["resting metabolic rate", "rmr calculator", "katch mcardle", "cunningham equation"],
    fields: [
      sex(),
      age(),
      heightCm(),
      weightKg(80),
      { kind: "number", key: "bodyfat", label: "Body fat (optional)", unit: "%", min: 0, max: 60, step: 0.1, defaultValue: 22, hint: "Leave at 0 to skip the lean-mass equations" },
    ],
    compute: (v) => {
      const kg = num(v, "weight", 80);
      const cm = num(v, "height", 175);
      const years = num(v, "age", 35);
      const male = str(v, "sex", "male") === "male";
      const bf = clamp(num(v, "bodyfat", 22), 0, 60);
      const mif = mifflin(kg, cm, years, male);
      const lbm = kg * (1 - bf / 100);
      const katch = 370 + 21.6 * lbm;
      const cunningham = 500 + 22 * lbm;
      const low = Math.min(mif, katch, cunningham);
      const high = Math.max(mif, katch, cunningham);
      return {
        primary: { label: "Resting metabolic rate", value: r0(mif), hint: `kcal a day (Mifflin-St Jeor) · range ${r0(low)}–${r0(high)}` },
        secondary: [
          { label: "Katch-McArdle", value: `${r0(katch)} kcal` },
          { label: "Cunningham", value: `${r0(cunningham)} kcal` },
          { label: "Lean mass", value: `${r1(lbm)} kg` },
        ],
        rows: [
          { label: "Mifflin-St Jeor", value: `${r0(mif)} kcal`, note: "Uses weight, height, age and sex" },
          { label: "Katch-McArdle", value: `${r0(katch)} kcal`, note: `Based on ${r1(lbm)} kg lean mass` },
          { label: "Cunningham", value: `${r0(cunningham)} kcal`, note: "Athletic populations" },
          { label: "Per hour", value: `${r0(mif / 24)} kcal` },
          { label: "Per kg", value: `${r1(mif / kg)} kcal/kg` },
        ],
        band: {
          tone: high - low > 300 ? "watch" : "good",
          title: high - low > 300 ? "The equations disagree by more than 300 kcal" : "The equations broadly agree",
          detail: high - low > 300
            ? "A wide spread usually means high body fat or high muscle mass, where the weight-based and lean-mass-based equations diverge. Use the middle of the range and verify with two weeks of real weight data."
            : "Close agreement increases confidence in the estimate, but the only true test is your own weight trend over two to three weeks.",
        },
        note: "RMR is measured after an overnight fast and eight hours of sleep. Your real resting burn during the day is slightly higher.",
      };
    },
    what: [
      "Resting metabolic rate is the energy you spend at rest, awake, after an overnight fast. It is slightly higher than basal metabolic rate because it includes the cost of digestion and normal muscle tone.",
      "Three equations are shown because each assumes something different. Mifflin-St Jeor uses body size; Katch-McArdle and Cunningham use lean mass, which matters a lot for muscular or very lean people. For someone with 10% body fat, the lean-mass equations usually read higher and more accurately.",
      "Cluster the estimates, pick the middle, then verify with real data. Two weeks of consistent intake and daily weights will give you a better answer than any formula alone.",
    ],
    how: [
      "Mifflin-St Jeor: 10 kg + 6.25 cm − 5 age + 5 (men) or − 161 (women).",
      "Katch-McArdle: 370 + 21.6 × lean body mass in kg.",
      "Cunningham: 500 + 22 × lean body mass in kg.",
    ],
    faqs: [
      {
        q: "Is RMR the same as BMR?",
        a: "Almost. BMR is measured under stricter conditions (immediately after waking). In practice the terms are used interchangeably, with RMR a few percent higher.",
      },
      {
        q: "Does eating raise my RMR?",
        a: "Digestion uses about 10% of calories consumed, so eating more raises the absolute thermic effect. Frequent small meals do not raise it more than the same food in fewer meals.",
      },
      {
        q: "Can I measure RMR at home?",
        a: "Not accurately. Indirect calorimetry at a clinic or gym is the real test; some smart devices estimate it from heart rate and are not substitutes.",
      },
      {
        q: "Why does my RMR matter if I am dieting?",
        a: "It is the largest part of your daily burn. A deficit that drops intake below RMR for long stretches is hard to sustain and increases lean-mass loss.",
      },
    ],
    offer: "javaburn",
    offerLine: "A coffee-additive powder marketed for metabolism, sold by a third party. Optional and unrelated to these equations.",
  },
];
