import type { Calc } from "./types";
import { num, str, r0, r1, r2, clamp } from "./helpers";
import { sex, age, weightKg, heightCm } from "./common";

const KCAL_PER_KG = 7700;

export const bodyCalculators: Calc[] = [
  {
    slug: "bmi",
    category: "weight-body",
    name: "BMI Calculator (Adult & Athlete)",
    tab: "BMI",
    icon: "scale",
    hook: "The two-number check every clinic starts with — and what it misses in athletes.",
    summary:
      "Calculate adult BMI with WHO categories and the healthy weight range, then read it against body fat and fat-free mass index for muscular builds.",
    keywords: ["bmi calculator", "body mass index", "bmi chart", "healthy weight range", "athlete bmi", "ffmi"],
    fields: [heightCm(), weightKg(80), { kind: "number", key: "bodyfat", label: "Body fat (optional, for athletes)", unit: "%", min: 0, max: 60, step: 0.1, defaultValue: 0, hint: "Leave at 0 for standard BMI. Add it to see fat-free mass index." }],
    compute: (v) => {
      const kg = num(v, "weight", 80);
      const cm = clamp(num(v, "height", 175), 100, 250);
      const m = cm / 100;
      const bmi = kg / (m * m);
      const bf = clamp(num(v, "bodyfat", 0), 0, 60);
      const lbm = kg * (1 - bf / 100);
      const ffmi = bf > 0 ? lbm / (m * m) : 0;
      const athleteReading = bf > 0 && bmi >= 25 && bf < 18 ? "High BMI from muscle" : bf > 0 && bmi >= 25 ? "High BMI and high body fat" : "";
      const prime = bmi / 25;
      const low = 18.5 * m * m;
      const high = 24.9 * m * m;
      const category =
        bmi < 16
          ? "Severely underweight"
          : bmi < 18.5
            ? "Underweight"
            : bmi < 25
              ? "Healthy weight"
              : bmi < 30
                ? "Overweight"
                : bmi < 35
                  ? "Obesity class I"
                  : bmi < 40
                    ? "Obesity class II"
                    : "Obesity class III";
      const tone = bmi < 18.5 || bmi >= 30 ? "high" : bmi >= 25 ? "watch" : "good";
      return {
        primary: { label: "BMI", value: r1(bmi), hint: `kg/m² · ${category}` },
        secondary: [
          { label: "Healthy range", value: `${r1(low)}–${r1(high)} kg` },
          { label: "BMI prime", value: r2(prime) },
          { label: "To healthy range", value: bmi > 24.9 ? `−${r1(kg - high)} kg` : bmi < 18.5 ? `+${r1(low - kg)} kg` : "Inside" },
        ],
        bars: [
          { label: "Your BMI", value: r1(bmi), ratio: clamp(bmi / 40, 0, 1) },
          { label: "Healthy top (24.9)", value: "24.9", ratio: 24.9 / 40 },
        ],
        rows: [
          { label: "Height", value: `${r0(cm)} cm (${r0(cm / 2.54)} in)` },
          { label: "Weight", value: `${r1(kg)} kg (${r1(kg * 2.2046)} lb)` },
          { label: "Healthy weight range", value: `${r1(low)}–${r1(high)} kg`, note: "BMI 18.5–24.9" },
          { label: "BMI prime", value: r2(prime), note: "1.0 is the top of the healthy range" },
          ...(bf > 0
            ? [
                { label: "Body fat entered", value: `${r1(bf)}%` },
                { label: "Fat-free mass index", value: `${r1(ffmi)} kg/m²`, note: "Trained men 18–22, trained women 15–18" },
                { label: "Athlete reading", value: athleteReading },
              ]
            : []),
        ],
        band: {
          tone,
          title: category,
          detail:
            bmi < 18.5
              ? "Low BMI carries its own risks, including low bone density and reduced immune function. A nutrition review is more useful than a diet."
              : bmi < 25
                ? "WHO's healthy range. BMI says nothing about body fat or muscle, so combine it with a waist measurement."
                : bmi < 30
                  ? "Overweight by BMI. Waist size and body fat percentage tell you whether the risk is real for your build."
                  : "Obesity by BMI is associated with higher metabolic risk. Small, sustained losses of 5–10% of body weight already improve blood pressure and blood sugar.",
        },
        note: "BMI was designed for populations. It mislabels muscular people as overweight and can miss excess fat in people with low muscle mass.",
      };
    },
    what: [
      "Body mass index is weight in kilograms divided by height in metres squared. It has been used for over a century because it needs only a scale and a tape, and because across large populations it tracks health risk reasonably well.",
      "For an individual it is a first screen, not a verdict. A 90 kg lifter at 12% body fat and a 90 kg sedentary adult share a BMI but not a risk profile. Age matters too: at 70, a BMI of 25–27 is often associated with better outcomes than 20.",
      "Use BMI with two other numbers: waist circumference and body fat percentage. If BMI says overweight but your waist is under half your height and your body fat is in the fitness range, BMI is probably the outlier.",
    ],
    how: [
      "BMI = weight(kg) ÷ height(m)².",
      "WHO categories: under 18.5 underweight, 18.5–24.9 healthy, 25–29.9 overweight, 30+ obesity.",
      "The healthy weight range is the weight that would put you at BMI 18.5 and 24.9 for your height.",
    ],
    faqs: [
      {
        q: "What is a healthy BMI?",
        a: "WHO defines 18.5–24.9 as healthy for adults. Many clinicians treat 18.5–27 as acceptable for older adults, where a little reserve is protective.",
      },
      {
        q: "Does BMI work for athletes?",
        a: "Poorly. Muscle is denser than fat, so muscular people often land in 'overweight' with low body fat. Enter your body fat above to see fat-free mass index, which separates a big frame or big muscles from excess fat.",
      },
      {
        q: "What is a good FFMI?",
        a: "Trained men usually sit at 18–22 and trained women at 15–18. Values above 25 in men are rare without pharmacological help.",
      },
      {
        q: "Is BMI different for men and women?",
        a: "The formula is the same. Women generally carry more essential fat at the same BMI, so body fat percentage is the better comparison.",
      },
      {
        q: "Should children use this?",
        a: "No. Children and teenagers need age- and sex-specific percentile charts, not adult categories.",
      },
    ],
    offer: "alpilean",
    offerLine: "A weight-management capsule sold by a third party. Optional reading; BMI itself needs no product.",
  },
  {
    slug: "ideal-weight",
    category: "weight-body",
    name: "Ideal Weight Calculator",
    tab: "Ideal weight",
    icon: "target",
    hook: "Four classic formulas and a healthy BMI range — not one magic number.",
    summary:
      "Compare Devine, Robinson, Miller and Hamwi ideal weight formulas with the weight range for a BMI of 18.5–24.9.",
    keywords: ["ideal weight calculator", "ideal body weight", "devine formula", "healthy weight for height"],
    fields: [sex(), heightCm()],
    compute: (v) => {
      const male = str(v, "sex", "male") === "male";
      const cm = clamp(num(v, "height", 175), 120, 230);
      const inches = cm / 2.54;
      const over60 = Math.max(inches - 60, 0);
      const devine = (male ? 50 : 45.5) + 2.3 * over60;
      const robinson = (male ? 52 : 49) + (male ? 1.9 : 1.7) * over60;
      const miller = (male ? 56.2 : 53.1) + (male ? 1.41 : 1.36) * over60;
      const hamwi = (male ? 48 : 45.5) + (male ? 2.7 : 2.2) * over60;
      const m = cm / 100;
      const low = 18.5 * m * m;
      const high = 24.9 * m * m;
      const bmi22 = 22 * m * m;
      const avg = (devine + robinson + miller + hamwi) / 4;
      return {
        primary: { label: "Devine ideal weight", value: r1(devine), hint: `kg (${r1(devine * 2.2046)} lb) · the formula most clinics use` },
        secondary: [
          { label: "Robinson", value: `${r1(robinson)} kg` },
          { label: "Miller", value: `${r1(miller)} kg` },
          { label: "Hamwi", value: `${r1(hamwi)} kg` },
        ],
        rows: [
          { label: "Four-formula average", value: `${r1(avg)} kg (${r1(avg * 2.2046)} lb)` },
          { label: "BMI 22 midpoint", value: `${r1(bmi22)} kg` },
          { label: "Healthy BMI range", value: `${r1(low)}–${r1(high)} kg`, note: "WHO 18.5–24.9" },
          { label: "Height", value: `${r0(cm)} cm · ${Math.floor(inches / 12)} ft ${r0(inches % 12)} in` },
        ],
        band: {
          tone: "good",
          title: "A 6–8 kg spread is normal",
          detail:
            "The formulas disagree because they were fitted on different insurance populations a century apart. Treat the healthy BMI range as the target zone and the formulas as central tendencies.",
        },
        note: "These equations were built for medication dosing, not aesthetics. They do not account for muscle mass or frame size.",
      };
    },
    what: [
      "Ideal body weight formulas come from mid-20th-century life-insurance data. They answer a narrow question: at this height, what weight was associated with the lowest mortality in that population?",
      "The most quoted is Devine, published in 1974 for drug dosing. Robinson, Miller and Hamwi are variations that produce slightly different numbers for the same person. All four assume a medium frame and average muscle.",
      "A healthy BMI range is usually more useful than a single ideal weight because it acknowledges that healthy bodies come in different builds. If you lift weights or have a large frame, the upper half of that range may suit you better.",
    ],
    how: [
      "Convert height to inches above 5 ft (60 in).",
      "Apply the formula: Devine 50 kg + 2.3 kg per inch (men), 45.5 + 2.3 (women).",
      "Compare with the BMI 18.5–24.9 weight range for your height.",
    ],
    faqs: [
      {
        q: "Which ideal weight formula is best?",
        a: "For health, the BMI range. For clinical dosing, Devine. For an individual, none of them beat your own stable weight with good markers.",
      },
      {
        q: "Why is my ideal weight lower than I feel good at?",
        a: "The formulas ignore muscle. If you train, your healthy weight is often 3–6 kg above the formula figure.",
      },
      {
        q: "Do these formulas work for very tall people?",
        a: "They extrapolate poorly above about 190 cm because they were fitted on a narrower range. Use BMI at that height.",
      },
      {
        q: "How much does frame size change it?",
        a: "A large frame can add roughly 10% to a formula weight, a small frame subtract about 10%.",
      },
    ],
    offer: "shedplans",
    offerLine: "A custom meal plan sold by a third party. Optional; the range above is the useful target.",
  },
  {
    slug: "waist-to-height-ratio",
    category: "weight-body",
    name: "Waist-to-Height Ratio Calculator",
    tab: "Waist/height",
    icon: "ruler",
    hook: "Keep your waist under half your height — the simplest risk check there is.",
    summary:
      "Calculate waist-to-height ratio and see the risk bands used by NICE and public health guidance.",
    keywords: ["waist to height ratio", "whtr calculator", "waist half height", "central obesity"],
    fields: [
      heightCm(),
      { kind: "number", key: "waist", label: "Waist at the navel", unit: "cm", dim: "length", min: 45, max: 200, step: 0.1, defaultValue: 85 },
    ],
    compute: (v) => {
      const cm = clamp(num(v, "height", 175), 120, 230);
      const waist = clamp(num(v, "waist", 85), 40, 200);
      const ratio = waist / cm;
      const target = 0.5 * cm;
      const band =
        ratio < 0.4
          ? { label: "Below the usual range", tone: "watch" as const, detail: "A ratio under 0.40 can indicate low muscle or low weight. Check that you are eating and training enough." }
          : ratio < 0.5
            ? { label: "Healthy", tone: "good" as const, detail: "Under half your height is the target used by NICE and most public health bodies. Keep it there." }
            : ratio < 0.6
              ? { label: "Increased risk", tone: "watch" as const, detail: "Central fat raises metabolic risk even when BMI is normal. Losing 3–5 cm from the waist usually moves you back under 0.5." }
              : { label: "High risk", tone: "high" as const, detail: "Above 0.6 is associated with substantially higher cardiometabolic risk. A GP visit and a plan are worth more than another calculator." };
      return {
        primary: { label: "Waist-to-height ratio", value: r2(ratio), hint: `${band.label} · target waist ≤ ${r1(target)} cm` },
        secondary: [
          { label: "Waist", value: `${r1(waist)} cm` },
          { label: "Height", value: `${r0(cm)} cm` },
          { label: "To target", value: waist > target ? `−${r1(waist - target)} cm` : "Already there" },
        ],
        bars: [
          { label: "Your ratio", value: r2(ratio), ratio: clamp(ratio / 0.7, 0, 1) },
          { label: "0.50 target", value: "0.50", ratio: 0.5 / 0.7 },
        ],
        rows: [
          { label: "Waist in inches", value: `${r1(waist / 2.54)} in` },
          { label: "Target waist at 0.5", value: `${r1(target)} cm (${r1(target / 2.54)} in)` },
          { label: "Waist-to-hip", value: "See the separate calculator", note: "Uses hip circumference too" },
        ],
        band: { tone: band.tone, title: band.label, detail: band.detail },
        note: "Measure at the navel, at the end of a normal breath out, without pulling the tape tight.",
      };
    },
    what: [
      "Waist-to-height ratio compares your waist circumference with your height. It needs no scale, no age and no sex adjustment, which is why schools and clinics use it as a quick screen.",
      "The rule is unusually simple: keep your waist under half your height. NICE adopted this in 2022 after reviewing evidence that it predicts cardiometabolic risk at least as well as BMI, and better for people with low muscle mass.",
      "It also flags risk that BMI misses. Someone at BMI 23 with a large waist can carry more visceral fat than someone at BMI 27 with a wide frame and narrow waist.",
    ],
    how: [
      "Measure waist at the navel, breathing out normally.",
      "Divide waist by height in the same unit.",
      "Read the ratio: under 0.5 healthy, 0.5–0.6 increased, above 0.6 high.",
    ],
    faqs: [
      {
        q: "Where should I measure?",
        a: "At the navel, or the widest point of the abdomen. Keep the tape horizontal and do not suck in.",
      },
      {
        q: "Does waist-to-height work for athletes?",
        a: "Mostly. A very muscular person can have a larger waist without excess fat, so combine it with body fat percentage.",
      },
      {
        q: "Is it better than BMI?",
        a: "For predicting metabolic risk it is usually as good or better, especially in older adults and people with low muscle mass.",
      },
      {
        q: "How fast can the waist change?",
        a: "Faster than the scale: 2–3 cm in a few weeks is common when you start a deficit, partly from reduced bloating and visceral fat.",
      },
    ],
    offer: "teaburn",
    offerLine: "A herbal tea powder marketed for metabolism, sold by a third party. Optional; the tape measure is the tool that counts.",
  },
  {
    slug: "waist-to-hip-ratio",
    category: "weight-body",
    name: "Waist-to-Hip Ratio Calculator",
    tab: "Waist/hip",
    icon: "circle",
    hook: "Where you store fat matters as much as how much you store.",
    summary:
      "Calculate waist-to-hip ratio and compare it with WHO risk thresholds for men and women.",
    keywords: ["waist to hip ratio", "whr calculator", "apple vs pear shape", "visceral fat risk"],
    fields: [
      sex(),
      { kind: "number", key: "waist", label: "Waist at the navel", unit: "cm", dim: "length", min: 45, max: 200, step: 0.1, defaultValue: 85 },
      { kind: "number", key: "hip", label: "Hip at the widest point", unit: "cm", dim: "length", min: 60, max: 200, step: 0.1, defaultValue: 100 },
    ],
    compute: (v) => {
      const male = str(v, "sex", "male") === "male";
      const waist = clamp(num(v, "waist", 85), 40, 200);
      const hip = clamp(num(v, "hip", 100), 50, 200);
      const ratio = waist / hip;
      const bands = male
        ? [
            { max: 0.9, label: "Low risk", tone: "good" as const },
            { max: 0.99, label: "Moderate risk", tone: "watch" as const },
            { max: 99, label: "High risk", tone: "high" as const },
          ]
        : [
            { max: 0.8, label: "Low risk", tone: "good" as const },
            { max: 0.84, label: "Moderate risk", tone: "watch" as const },
            { max: 99, label: "High risk", tone: "high" as const },
          ];
      const band = bands.find((b) => ratio < b.max) ?? bands[bands.length - 1]!;
      return {
        primary: { label: "Waist-to-hip ratio", value: r2(ratio), hint: `${band.label} · WHO thresholds for ${male ? "men" : "women"}` },
        secondary: [
          { label: "Waist", value: `${r1(waist)} cm` },
          { label: "Hip", value: `${r1(hip)} cm` },
          { label: "Shape", value: ratio >= (male ? 0.95 : 0.85) ? "Apple" : "Pear / even" },
        ],
        rows: [
          { label: "Waist in inches", value: `${r1(waist / 2.54)} in` },
          { label: "Hip in inches", value: `${r1(hip / 2.54)} in` },
          { label: male ? "Low-risk threshold" : "Low-risk threshold", value: male ? "below 0.90" : "below 0.80" },
        ],
        band: {
          tone: band.tone,
          title: band.label,
          detail: male
            ? "For men, WHO sets 0.90 as the low-risk threshold, 0.90–0.99 as moderate and 1.0 or above as high risk."
            : "For women, WHO sets 0.80 as the low-risk threshold, 0.80–0.84 as moderate and 0.85 or above as high risk.",
        },
        note: "Waist-to-hip ratio reflects fat distribution. A high ratio means more fat around the organs, which is more metabolically active than hip or thigh fat.",
      };
    },
    what: [
      "Waist-to-hip ratio compares the narrowest part of your middle with the widest part of your hips. It describes where you store fat rather than how much you have.",
      "Fat around the organs — visceral fat — releases fatty acids and inflammatory signals directly into the liver's blood supply. Fat on the hips and thighs is more subcutaneous and less strongly linked to metabolic disease. That is why an apple shape carries more risk than a pear shape at the same weight.",
      "WHO thresholds are 0.90 for men and 0.85 for women as the upper end of acceptable, with 0.90–0.99 and 0.80–0.84 as moderate-risk bands. Ethnic differences exist, and waist-to-height is a useful companion measure.",
    ],
    how: [
      "Measure waist at the navel and hips at the widest point, feet together.",
      "Divide waist by hip.",
      "Compare with WHO thresholds for your sex.",
    ],
    faqs: [
      {
        q: "Is waist-to-hip still used?",
        a: "Yes, mainly as a marker of fat distribution. WHO kept it in its 2008 waist-circumference guidance alongside BMI.",
      },
      {
        q: "Can I change my ratio?",
        a: "Partly. Losing visceral fat shrinks the waist faster than the hips, so the ratio usually falls with weight loss.",
      },
      {
        q: "Does a low ratio mean I am healthy?",
        a: "Not automatically. A low ratio with a very large waist can still mean high risk; check waist-to-height as well.",
      },
      {
        q: "Why does the threshold differ by sex?",
        a: "Women store more fat subcutaneously on the hips and thighs, so the same waist-to-hip ratio implies different visceral fat in men and women.",
      },
    ],
    offer: "gluco6",
    offerLine: "A blood-sugar support capsule sold by a third party. Optional, and not a treatment for any condition.",
  },
  {
    slug: "weight-loss-timeline",
    category: "weight-body",
    name: "Weight Loss Timeline Calculator",
    tab: "Timeline",
    icon: "calendar",
    hook: "Real weeks, not wishful weeks — what a daily deficit actually buys.",
    summary:
      "Turn a daily calorie deficit into kilograms per week, a total timeline and the pace as a percentage of body weight.",
    keywords: ["weight loss timeline", "how long to lose weight", "weight loss calculator weeks"],
    fields: [
      weightKg(90),
      { kind: "number", key: "goal", label: "Goal weight", unit: "kg", dim: "mass", min: 30, max: 300, step: 0.1, defaultValue: 78 },
      { kind: "number", key: "deficit", label: "Daily deficit", unit: "kcal", min: 100, max: 1500, step: 50, defaultValue: 500 },
    ],
    compute: (v) => {
      const kg = num(v, "weight", 90);
      const goal = clamp(num(v, "goal", 78), 25, 300);
      const deficit = clamp(num(v, "deficit", 500), 50, 2000);
      const toLose = kg - goal;
      const weekly = (deficit * 7) / KCAL_PER_KG;
      const weeks = toLose > 0 ? toLose / weekly : 0;
      const pctWeek = (weekly / kg) * 100;
      return {
        primary:
          toLose > 0
            ? { label: "Time to goal", value: `${Math.ceil(weeks)} weeks`, hint: `≈ ${r1(weeks / 4.33)} months at ${r1(weekly)} kg a week` }
            : { label: "Already at or below goal", value: "0 weeks", hint: "Set a goal below your current weight to see a timeline" },
        secondary: [
          { label: "Total to lose", value: `${r1(Math.max(toLose, 0))} kg` },
          { label: "Weekly rate", value: `${r1(weekly)} kg` },
          { label: "% of body weight", value: `${r1(pctWeek)}% a week` },
        ],
        rows: [
          { label: "Daily deficit", value: `${r0(deficit)} kcal` },
          { label: "Weekly deficit", value: `${r0(deficit * 7)} kcal` },
          { label: "Weekly loss", value: `${r1(weekly)} kg (${r1(weekly * 2.2046)} lb)` },
          { label: "Monthly loss", value: `${r1(weekly * 4.33)} kg` },
          { label: "Total", value: `${r1(Math.max(toLose, 0))} kg` },
        ],
        band: {
          tone: pctWeek > 1 ? "high" : pctWeek > 0.75 ? "watch" : pctWeek > 0.2 ? "good" : "watch",
          title:
            pctWeek > 1
              ? "Faster than 1% of body weight a week"
              : pctWeek > 0.75
                ? "At the top of the usual range"
                : pctWeek > 0.2
                  ? "A sustainable pace"
                  : "A very slow pace",
          detail:
            pctWeek > 1
              ? "Above about 1% of body weight per week, muscle loss accelerates and the plan is hard to hold. Reduce the deficit unless a clinician is supervising."
              : pctWeek > 0.2
                ? "0.5–1% of body weight per week is the common recommendation. Slower is fine if adherence is better."
                : "Very small deficits are easy to keep but progress is easy to miss. Use a weekly average weight, not a single morning reading.",
        },
        note: "The timeline assumes the deficit stays constant. As you lose weight, maintenance falls; recalculate every 4–5 kg to keep the pace on track.",
      };
    },
    what: [
      "A timeline converts a deficit into time. It is the most honest way to plan weight loss, because it forces the weekly rate into view instead of a vague target date.",
      "The arithmetic uses about 7,700 kcal per kilogram of fat. Real life adds noise: water, glycogen, gut contents and the slow decline of maintenance as you get lighter. Expect the first two weeks to look faster and later weeks slower than this line.",
      "A reasonable rate for most people is 0.5–1% of body weight per week. For a 90 kg person that is 450–900 g, or a daily deficit of roughly 500–1,000 kcal.",
    ],
    how: [
      "Multiply the daily deficit by seven to get weekly energy.",
      "Divide by 7,700 kcal per kg for the weekly loss.",
      "Divide the weight to lose by the weekly loss for the number of weeks.",
    ],
    faqs: [
      {
        q: "Why am I not losing at this rate?",
        a: "Either the deficit is smaller than assumed, or water retention is masking fat loss. Check portion sizes and average your weight over seven days.",
      },
      {
        q: "Can I speed it up with exercise?",
        a: "Yes, but walking and daily movement add more sustainable energy expenditure than hard cardio sessions that increase appetite.",
      },
      {
        q: "Is the 7,700 kcal figure exact?",
        a: "No. It is a useful approximation for fat tissue. Early loss includes water; later loss includes some lean tissue unless you train and eat protein.",
      },
      {
        q: "Should I take diet breaks?",
        a: "Planned maintenance weeks every 8–12 weeks can help adherence and reduce the adaptive slowdown. They add time to the timeline.",
      },
    ],
    offer: "shedplans",
    offerLine: "A custom meal-plan service sold by a third party. Optional; the timeline is yours to run either way.",
  },
  {
    slug: "ponderal-index",
    category: "weight-body",
    name: "Ponderal Index Calculator",
    tab: "Ponderal",
    icon: "box",
    hook: "BMI's quieter cousin, built for very tall and very short bodies.",
    summary:
      "Calculate the ponderal index (weight ÷ height³) and see why it handles extremes of height better than BMI.",
    keywords: ["ponderal index", "ponderal index calculator", "bmi alternative"],
    fields: [heightCm(), weightKg(80)],
    compute: (v) => {
      const kg = num(v, "weight", 80);
      const cm = clamp(num(v, "height", 175), 100, 250);
      const m = cm / 100;
      const pi = kg / Math.pow(m, 3);
      const bmi = kg / (m * m);
      const band =
        pi < 11
          ? { label: "Low", tone: "watch" as const, detail: "Below 11 suggests low weight for height. Check whether that reflects leanness or undernutrition." }
          : pi < 14
            ? { label: "Typical", tone: "good" as const, detail: "11–14 is the usual adult range and lines up with a healthy BMI for most heights." }
            : pi < 17
              ? { label: "Above typical", tone: "watch" as const, detail: "14–17 usually corresponds to overweight. Waist measurement tells you whether it is fat or muscle." }
              : { label: "High", tone: "high" as const, detail: "Above 17 usually corresponds to obesity. Small sustained losses improve metabolic markers." };
      return {
        primary: { label: "Ponderal index", value: r1(pi), hint: `kg/m³ · ${band.label}` },
        secondary: [
          { label: "BMI", value: r1(bmi) },
          { label: "Height", value: `${r0(cm)} cm` },
          { label: "Weight", value: `${r1(kg)} kg` },
        ],
        rows: [
          { label: "Weight per metre cubed", value: `${r2(pi)} kg/m³` },
          { label: "Typical adult range", value: "11–14 kg/m³" },
          { label: "BMI equivalent", value: r1(bmi), note: "For comparison" },
        ],
        band: { tone: band.tone, title: band.label, detail: band.detail },
        note: "The ponderal index is the standard measure for newborns. In adults it is a niche check that behaves better at height extremes.",
      };
    },
    what: [
      "The ponderal index divides weight by height cubed instead of squared. Because body volume scales with the cube of height, it is theoretically the more consistent way to compare bodies of different sizes.",
      "In practice BMI and the ponderal index agree closely for most adults. They diverge at the extremes: very tall people get a flatter BMI reading, and very short people get a higher one. The ponderal index partly corrects that.",
      "It is not a diagnostic tool for adults. Use it when BMI seems implausible — for a very tall or very short person — and confirm with waist and body fat.",
    ],
    how: [
      "Convert height to metres.",
      "Divide weight in kilograms by height cubed.",
      "Read 11–14 as typical for adults; compare it with BMI.",
    ],
    faqs: [
      {
        q: "Is the ponderal index better than BMI?",
        a: "It is more consistent across height extremes, but BMI has far more research behind it. Use BMI first and the ponderal index as a cross-check.",
      },
      {
        q: "Why cubed?",
        a: "Because a body is three-dimensional. Weight scales roughly with volume, and volume scales with the cube of a linear dimension.",
      },
      {
        q: "What does 12 mean?",
        a: "It is mid-range. At 1.75 m, 12 kg/m³ corresponds to about 64 kg, which is a BMI of 21.",
      },
      {
        q: "Can children use this?",
        a: "The index is used for newborns, but children need age-specific growth charts rather than adult ranges.",
      },
    ],
    offer: "alpilean",
    offerLine: "A weight-management capsule sold by a third party. Optional and unrelated to the calculation.",
  },
  {
    slug: "frame-size",
    category: "weight-body",
    name: "Frame Size Calculator",
    tab: "Frame size",
    icon: "hand",
    hook: "Wrist measurement, three categories, and what a bigger frame means for target weight.",
    summary:
      "Estimate whether you have a small, medium or large frame from wrist circumference and height, and adjust ideal weight accordingly.",
    keywords: ["frame size calculator", "body frame", "wrist size", "small medium large frame"],
    fields: [
      sex(),
      heightCm(),
      { kind: "number", key: "wrist", label: "Wrist circumference", unit: "cm", dim: "length", min: 10, max: 30, step: 0.1, defaultValue: 17 },
    ],
    compute: (v) => {
      const male = str(v, "sex", "male") === "male";
      const cm = clamp(num(v, "height", 175), 120, 230);
      const wrist = clamp(num(v, "wrist", 17), 10, 30);
      const ratio = cm / wrist;
      const smallCut = male ? 10.4 : 11;
      const largeCut = male ? 9.6 : 10.1;
      const frame = ratio > smallCut ? "Small" : ratio < largeCut ? "Large" : "Medium";
      const m = cm / 100;
      const base = 22 * m * m;
      const adjust = frame === "Large" ? 1.1 : frame === "Small" ? 0.9 : 1;
      return {
        primary: { label: "Frame size", value: frame, hint: `height ÷ wrist = ${r1(ratio)}` },
        secondary: [
          { label: "Adjusted target", value: `${r1(base * adjust)} kg` },
          { label: "BMI 22 weight", value: `${r1(base)} kg` },
          { label: "Wrist", value: `${r1(wrist)} cm` },
        ],
        rows: [
          { label: "Height-to-wrist ratio", value: r1(ratio) },
          { label: male ? "Small frame (men)" : "Small frame (women)", value: male ? "ratio > 10.4" : "ratio > 11.0" },
          { label: male ? "Large frame (men)" : "Large frame (women)", value: male ? "ratio < 9.6" : "ratio < 10.1" },
          { label: "Target weight at BMI 22", value: `${r1(base * adjust)} kg`, note: frame === "Medium" ? "No adjustment" : frame === "Large" ? "+10% for frame" : "−10% for frame" },
        ],
        band: {
          tone: "good",
          title: `${frame} frame`,
          detail:
            frame === "Large"
              ? "A larger frame supports more lean mass and bone. Your comfortable healthy weight sits in the upper part of the BMI range."
              : frame === "Small"
                ? "A smaller frame often means a lower comfortable weight. The lower half of the BMI range may suit you better."
                : "A medium frame sits in the middle of the healthy BMI range, which is where most reference weights are set.",
        },
        note: "Wrist circumference is a proxy for bone structure. It correlates with frame, but muscle and fat at the wrist add noise.",
      };
    },
    what: [
      "Frame size describes bone structure. It is estimated from the relationship between height and wrist circumference, because wrist bones carry little fat and change little with weight.",
      "It matters for one practical reason: two people of the same height can have healthy weights 8 kg apart. A large frame carries more bone and lean mass, so the upper end of the BMI range is appropriate; a small frame often sits lower.",
      "The categories are coarse and based on mid-century anthropometry. Use them to calibrate a target, not to diagnose anything.",
    ],
    how: [
      "Measure the wrist just above the wrist bone, on the dominant arm.",
      "Divide height in centimetres by wrist in centimetres.",
      "Men: above 10.4 small, 9.6–10.4 medium, below 9.6 large. Women: above 11.0, 10.1–11.0, below 10.1.",
    ],
    faqs: [
      {
        q: "Does frame size change with weight?",
        a: "No. Bone structure is fixed. Wrist measurement changes only slightly with fat and muscle.",
      },
      {
        q: "Is frame size accurate?",
        a: "It is a rough proxy. Elbow breadth measured with calipers is more precise but needs equipment.",
      },
      {
        q: "Should I aim for a higher weight with a large frame?",
        a: "It is reasonable to target the upper half of the healthy BMI range, especially if you also carry muscle.",
      },
      {
        q: "Does a large frame mean I cannot lose weight?",
        a: "No. Frame affects the target, not the mechanism. Deficit and protein still decide fat loss.",
      },
    ],
    offer: "leanbiome",
    offerLine: "A gut-health capsule sold by a third party. Optional; frame size is a tape-measure question.",
  },
  {
    slug: "body-surface-area",
    category: "weight-body",
    name: "Body Surface Area Calculator",
    tab: "BSA",
    icon: "layers",
    hook: "The number used for drug dosing, burns and cardiac output.",
    summary:
      "Calculate body surface area with the Mosteller, Du Bois and Haycock formulas from height and weight.",
    keywords: ["body surface area", "bsa calculator", "mosteller formula", "du bois"],
    fields: [heightCm(), weightKg(80)],
    compute: (v) => {
      const cm = clamp(num(v, "height", 175), 100, 250);
      const kg = num(v, "weight", 80);
      const mosteller = Math.sqrt((cm * kg) / 3600);
      const dubois = 0.007184 * Math.pow(cm, 0.725) * Math.pow(kg, 0.425);
      const haycock = 0.024265 * Math.pow(cm, 0.3964) * Math.pow(kg, 0.5378);
      return {
        primary: { label: "Body surface area", value: r2(mosteller), hint: `m² · Mosteller · average of three formulas ${r2((mosteller + dubois + haycock) / 3)} m²` },
        secondary: [
          { label: "Du Bois", value: `${r2(dubois)} m²` },
          { label: "Haycock", value: `${r2(haycock)} m²` },
          { label: "Average", value: `${r2((mosteller + dubois + haycock) / 3)} m²` },
        ],
        rows: [
          { label: "Mosteller", value: `${r2(mosteller)} m²`, note: "Square root of height × weight ÷ 3600" },
          { label: "Du Bois", value: `${r2(dubois)} m²`, note: "The classic 1916 formula" },
          { label: "Haycock", value: `${r2(haycock)} m²`, note: "Often used in paediatrics" },
          { label: "Typical adult", value: "1.6–2.0 m²" },
        ],
        note: "BSA is used to scale drug doses, burn extent and some cardiac measurements. It is not a fitness or body fat measure.",
      };
    },
    what: [
      "Body surface area estimates the total area of your skin in square metres. It is used wherever a dose or a physiological measure has to scale with body size rather than weight alone — chemotherapy, burn resuscitation, cardiac index.",
      "The Mosteller formula is the most used because it is simple: the square root of height times weight divided by 3,600. Du Bois and Haycock are older and more complex; all three agree within a few percent for most adults.",
      "For health tracking, BSA is not useful. It does not distinguish fat from muscle and it does not predict risk. It is here because it appears in clinical calculations and people search for it.",
    ],
    how: [
      "Mosteller: √(height cm × weight kg ÷ 3600).",
      "Du Bois: 0.007184 × height^0.725 × weight^0.425.",
      "Haycock: 0.024265 × height^0.3964 × weight^0.5378.",
    ],
    faqs: [
      {
        q: "Why is BSA used instead of weight for dosing?",
        a: "Because many drugs distribute with surface area and organ size rather than with total mass, and BSA captures both height and weight.",
      },
      {
        q: "Does BSA change with muscle?",
        a: "Barely. It is driven almost entirely by height and weight, not composition.",
      },
      {
        q: "What is a normal BSA?",
        a: "About 1.6–2.0 m² for adults, with taller and heavier people above 2.0.",
      },
      {
        q: "Can I use BSA for calories?",
        a: "Some older equations do. Modern practice uses Mifflin-St Jeor or measured indirect calorimetry instead.",
      },
    ],
    offer: "garden-kit",
    offerLine: "A herb seed kit sold by a third party. Optional, and unrelated to clinical body surface area.",
  },
  {
    slug: "muscle-mass",
    category: "weight-body",
    name: "Muscle Mass Calculator",
    tab: "Muscle mass",
    icon: "activity",
    hook: "An estimate of skeletal muscle — and what counts as low for your height.",
    summary:
      "Estimate skeletal muscle mass with the Janssen equation and see your skeletal muscle index against age- and sex-based thresholds.",
    keywords: ["muscle mass calculator", "skeletal muscle mass", "smi calculator", "how much muscle do i have"],
    fields: [sex(), age(), heightCm(), weightKg(80)],
    compute: (v) => {
      const male = str(v, "sex", "male") === "male";
      const kg = num(v, "weight", 80);
      const cm = clamp(num(v, "height", 175), 120, 230);
      const years = clamp(num(v, "age", 35), 18, 100);
      const smm = 0.244 * kg + 7.8 * (cm / 100) - 0.098 * years + (male ? 6.6 : 0) - 3.3;
      const pct = (smm / kg) * 100;
      const smi = smm / Math.pow(cm / 100, 2);
      const low = male ? 10 < smi : smi < 8.7;
      const lowCut = male ? 10 : 8.7;
      return {
        primary: { label: "Skeletal muscle mass", value: r1(smm), hint: `kg (${r1(smm * 2.2046)} lb) · ${r1(pct)}% of body weight` },
        secondary: [
          { label: "Skeletal muscle index", value: r1(smi) },
          { label: "Low threshold", value: `${lowCut} kg/m²` },
          { label: "Lean mass approx.", value: `${r1(smm / 0.55)} kg` },
        ],
        rows: [
          { label: "Estimated muscle", value: `${r1(smm)} kg` },
          { label: "Share of weight", value: `${r1(pct)}%` },
          { label: "SMI", value: `${r1(smi)} kg/m²`, note: "Muscle mass ÷ height²" },
          { label: "Typical range", value: male ? "35–45% of weight" : "28–38% of weight" },
        ],
        band: {
          tone: low ? "watch" : "good",
          title: low ? "Below the usual muscle index" : "Muscle index in the usual range",
          detail: low
            ? "SMI below about 10 (men) or 8.7 (women) is the threshold used for low muscle mass in sarcopenia research. Resistance training and adequate protein are the two proven levers."
            : "The estimate is in the range associated with normal function. Keep resistance training twice a week to preserve it with age.",
        },
        note: "Janssen's equation was derived from whole-body MRI in adults and carries several kilograms of error for any one person. Compare your own trend, not the raw number.",
      };
    },
    what: [
      "Skeletal muscle mass is the muscle you can train and lose: arms, legs, trunk. It is about half of total lean mass, with organs, bone and water making up the rest.",
      "The Janssen equation estimates it from weight, height, age and sex. It was built against MRI measurements and is reasonably accurate across a population, but it cannot see your actual training history.",
      "Muscle matters for more than appearance. It is the main glucose sink after a meal, it protects joints and bone, and it predicts independence in later life. A normal-weight person with low muscle — sometimes called sarcopenic obesity — can carry more metabolic risk than the scale suggests.",
    ],
    how: [
      "SMM = 0.244 × weight + 7.8 × height(m) − 0.098 × age + 6.6 (male) − 3.3.",
      "Divide by height squared for the skeletal muscle index.",
      "Compare with 10 kg/m² (men) and 8.7 kg/m² (women) as low thresholds.",
    ],
    faqs: [
      {
        q: "How accurate is this estimate?",
        a: "Within about 3–4 kg for most adults. DEXA or a body composition scan is the practical reference.",
      },
      {
        q: "How much muscle can I gain in a year?",
        a: "A beginner can add 4–8 kg in the first year with good training and nutrition; experienced lifters 1–2 kg.",
      },
      {
        q: "Can I gain muscle after 50?",
        a: "Yes. Muscle protein synthesis responds to training at any age; the rate is slower but the adaptation is real.",
      },
      {
        q: "What protein intake supports muscle?",
        a: "1.6–2.2 g per kg of body weight, spread over three to five meals, with resistance training two or more times a week.",
      },
    ],
    offer: "mitolyn",
    offerLine: "A metabolism-support capsule sold by a third party. Optional; training and protein are what build muscle.",
  },
  {
    slug: "step-calorie-burn",
    category: "weight-body",
    name: "Steps to Calories Calculator",
    tab: "Step calories",
    icon: "footprints",
    hook: "What 8,000 steps really costs — and why walking beats a single hard workout.",
    summary:
      "Convert daily steps into calories burned and distance walked using your weight, height and walking pace.",
    keywords: ["steps to calories", "calories burned walking", "10000 steps calories", "step calculator"],
    fields: [
      weightKg(80),
      heightCm(),
      { kind: "number", key: "steps", label: "Steps", unit: "steps", min: 100, max: 50000, step: 100, defaultValue: 8000 },
      {
        kind: "select",
        key: "pace",
        label: "Walking pace",
        options: [
          { value: "slow", label: "Slow stroll — 2.5 mph / 4 km/h" },
          { value: "normal", label: "Normal — 3 mph / 4.8 km/h" },
          { value: "brisk", label: "Brisk — 3.5 mph / 5.6 km/h" },
          { value: "fast", label: "Fast — 4 mph / 6.4 km/h" },
        ],
        defaultValue: "normal",
      },
    ],
    compute: (v) => {
      const kg = num(v, "weight", 80);
      const cm = clamp(num(v, "height", 175), 120, 230);
      const steps = clamp(num(v, "steps", 8000), 0, 60000);
      const met: Record<string, number> = { slow: 2.8, normal: 3.5, brisk: 4.3, fast: 5 };
      const m = met[str(v, "pace", "normal")] ?? 3.5;
      const minutes = steps / 100;
      const kcal = (m * 3.5 * kg) / 200 * minutes;
      const stride = (cm * 0.415) / 100;
      const distance = (steps * stride) / 1000;
      return {
        primary: { label: "Calories burned", value: r0(kcal), hint: `kcal walking ${r0(steps)} steps` },
        secondary: [
          { label: "Distance", value: `${r1(distance)} km` },
          { label: "Time", value: `${r0(minutes)} min` },
          { label: "Per 1,000 steps", value: `${r0(kcal / (steps / 1000 || 1))} kcal` },
        ],
        rows: [
          { label: "Distance", value: `${r1(distance)} km (${r1(distance * 0.6214)} mi)` },
          { label: "Stride length", value: `${r0(stride * 100)} cm`, note: "Estimated at 41.5% of height" },
          { label: "Calories per km", value: `${r0(kcal / (distance || 1))} kcal` },
          { label: "Activity level", value: m >= 4.3 ? "Moderate" : "Light", note: `${m} MET` },
        ],
        band: {
          tone: steps >= 7000 ? "good" : "watch",
          title: steps >= 10000 ? "Above the 10,000-step mark" : steps >= 7000 ? "In the range linked to lower mortality" : "Below the range linked to lower mortality",
          detail:
            "Large cohort studies find mortality benefits plateauing around 7,000–9,000 steps a day for adults over 60, and around 10,000 for younger adults. The first 4,000 steps carry most of the benefit.",
        },
        note: "These calories are already included in your TDEE activity estimate. Do not add them again on top of a maintenance figure that already counts your steps.",
      };
    },
    what: [
      "Walking burns energy in proportion to your weight, the pace and the distance. Step counters turn that into a daily number, which makes it the easiest form of activity to measure and increase.",
      "The common target of 10,000 steps started as a marketing slogan in 1960s Japan. Modern cohort data suggests the benefit curve flattens earlier than that — around 7,000–9,000 steps for older adults — but more steps certainly do not hurt.",
      "Because walking is low-impact and easy to spread through the day, it usually adds more weekly energy expenditure than a single gym session. It also does not increase appetite as much as hard cardio.",
    ],
    how: [
      "Estimate walking minutes at about 100 steps per minute.",
      "Calories per minute = MET × 3.5 × weight(kg) ÷ 200.",
      "Distance = steps × stride, with stride estimated at 41.5% of height.",
    ],
    faqs: [
      {
        q: "How accurate is the calories-per-step figure?",
        a: "Within 10–15% for steady walking. Hilly routes, carrying loads and intervals raise the real cost.",
      },
      {
        q: "Do I need 10,000 steps?",
        a: "It is a useful round target, not a threshold. Going from 3,000 to 6,000 steps delivers a large share of the benefit.",
      },
      {
        q: "Do I subtract step calories from my food?",
        a: "Only if your calorie target came from a sedentary estimate. If it already includes your usual steps, no.",
      },
      {
        q: "Does walking count as exercise?",
        a: "For cardiovascular health and energy expenditure, yes. For muscle and bone, add resistance training.",
      },
    ],
    offer: "teaburn",
    offerLine: "A herbal tea powder marketed for metabolism. Optional, sold by a third party, and no substitute for walking.",
  },
];
