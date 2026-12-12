import type { Calc } from "./types";
import { num, str, r0, r1, r2, clamp } from "./helpers";
import { sex, age, weightKg, heightCm } from "./common";

export const vitalCalculators: Calc[] = [
  {
    slug: "a1c-eag",
    category: "blood-sugar-longevity",
    name: "A1C to Average Glucose Calculator",
    tab: "A1C → eAG",
    icon: "droplet",
    hook: "What your A1C means in the numbers on a glucose meter.",
    summary:
      "Convert HbA1c to estimated average glucose in mg/dL and mmol/L, with the standard reference ranges.",
    keywords: ["a1c to eag", "a1c calculator", "estimated average glucose", "hba1c conversion"],
    fields: [
      { kind: "number", key: "a1c", label: "HbA1c", unit: "%", min: 3, max: 18, step: 0.1, defaultValue: 5.7 },
      {
        kind: "select",
        key: "context",
        label: "Context",
        options: [
          { value: "none", label: "No known diabetes" },
          { value: "treated", label: "Treated diabetes" },
        ],
        defaultValue: "none",
      },
    ],
    compute: (v) => {
      const a1c = clamp(num(v, "a1c", 5.7), 3, 20);
      const eag = 28.7 * a1c - 46.7;
      const mmol = (eag / 18.0182);
      const ifcc = (a1c - 2.15) * 10.929;
      const treated = str(v, "context", "none") === "treated";
      const band = treated
        ? a1c < 7
          ? { label: "At the usual treatment target", tone: "good" as const, detail: "Most guidelines aim for A1C under 7% for adults with diabetes, individualised by age and other conditions." }
          : a1c < 8
            ? { label: "Above the usual target", tone: "watch" as const, detail: "A1C 7–8% is above the common target. Discuss medication, diet and monitoring with your clinician rather than adjusting alone." }
            : { label: "Well above target", tone: "high" as const, detail: "A1C above 8% carries higher risk of complications. This is a conversation for your care team, not a calculator." }
        : a1c < 5.7
          ? { label: "Normal range", tone: "good" as const, detail: "Below 5.7% is the usual normal range for adults without diabetes." }
          : a1c < 6.5
            ? { label: "Prediabetes range", tone: "watch" as const, detail: "5.7–6.4% is the prediabetes range. Lifestyle changes reduce progression to type 2 diabetes by roughly half in trials." }
            : { label: "Diabetes range", tone: "high" as const, detail: "6.5% or above on a standardised test is the diabetes threshold. A single result should be confirmed by a clinician." };
      return {
        primary: { label: "Estimated average glucose", value: r0(eag), hint: `mg/dL · ${r1(mmol)} mmol/L · from A1C ${r1(a1c)}%` },
        secondary: [
          { label: "mmol/L", value: r1(mmol) },
          { label: "IFCC", value: `${r0(ifcc)} mmol/mol` },
          { label: "Category", value: band.label },
        ],
        rows: [
          { label: "A1C", value: `${r1(a1c)}%` },
          { label: "eAG (US)", value: `${r0(eag)} mg/dL` },
          { label: "eAG (international)", value: `${r1(mmol)} mmol/L` },
          { label: "IFCC standardised", value: `${r0(ifcc)} mmol/mol` },
          { label: "Normal A1C", value: "under 5.7%" },
          { label: "Prediabetes", value: "5.7–6.4%" },
          { label: "Diabetes threshold", value: "6.5% and above" },
        ],
        band: { tone: band.tone, title: band.label, detail: band.detail },
        note: "eAG is a population average: two people with the same A1C can have very different daily glucose patterns. It is not a diagnosis or a substitute for your clinician.",
      };
    },
    what: [
      "HbA1c reflects the share of haemoglobin that has glucose attached, which tracks average blood glucose over the previous two to three months. Because red blood cells live about 120 days, the test is weighted toward the last four weeks.",
      "Estimated average glucose converts A1C into the same units a glucose meter shows, using the ADAG study equation: eAG (mg/dL) = 28.7 × A1C − 46.7. It makes an A1C of 7% easier to picture as roughly 154 mg/dL day and night.",
      "Conditions that change red-cell lifespan — anaemia, recent blood loss, some haemoglobin variants and pregnancy — can make A1C misleading. In those cases a clinician may use fructosamine or continuous monitoring instead.",
    ],
    how: [
      "eAG (mg/dL) = 28.7 × A1C − 46.7.",
      "eAG (mmol/L) = 1.59 × A1C − 2.59.",
      "IFCC units: (A1C − 2.15) × 10.929 mmol/mol.",
    ],
    faqs: [
      {
        q: "What A1C is normal?",
        a: "Under 5.7% for adults without diabetes. 5.7–6.4% is prediabetes and 6.5% or above is the diabetes threshold on a standardised test.",
      },
      {
        q: "Can I use this to adjust my medication?",
        a: "No. Never change diabetes medication based on a calculator. Talk to your clinician, who will consider your glucose logs and other conditions.",
      },
      {
        q: "Why is my eAG higher than my meter average?",
        a: "Meters sample mostly waking hours and often miss post-meal peaks and overnight periods. A1C includes all of it.",
      },
      {
        q: "Does A1C change quickly?",
        a: "It responds over weeks, not days. A 1% change in A1C reflects roughly a 29 mg/dL change in average glucose.",
      },
    ],
    offer: "gluco6",
    offerLine: "A blood-sugar support capsule sold by a third party. It is not a treatment and does not replace prescribed care.",
  },
  {
    slug: "glycemic-load",
    category: "blood-sugar-longevity",
    name: "Glycemic Load Calculator",
    tab: "Glycemic load",
    icon: "chart-line",
    hook: "GI is not enough — portion size changes everything.",
    summary:
      "Calculate glycemic load from a food's glycemic index and carbohydrate amount, with low, medium and high bands.",
    keywords: ["glycemic load calculator", "glycemic index", "gl calculator", "low gi foods"],
    fields: [
      { kind: "number", key: "gi", label: "Glycemic index", unit: "GI", min: 1, max: 110, step: 1, defaultValue: 65, hint: "White rice ≈ 73, whole wheat bread ≈ 69, lentils ≈ 32" },
      { kind: "number", key: "carbs", label: "Carbohydrate in the serving", unit: "g", min: 0, max: 300, step: 0.1, defaultValue: 45 },
      { kind: "number", key: "servings", label: "Servings", unit: "×", min: 0.25, max: 10, step: 0.25, defaultValue: 1 },
    ],
    compute: (v) => {
      const gi = clamp(num(v, "gi", 65), 1, 120);
      const carbs = clamp(num(v, "carbs", 45), 0, 400);
      const servings = clamp(num(v, "servings", 1), 0.1, 20);
      const gl = (gi * carbs * servings) / 100;
      const band =
        gl <= 10
          ? { label: "Low glycemic load", tone: "good" as const, detail: "A single serving of 10 or less has a modest effect on blood glucose. Several per day is fine for most people." }
          : gl <= 20
            ? { label: "Medium glycemic load", tone: "watch" as const, detail: "11–19 is a moderate load. Pair it with protein, fat or fibre to flatten the glucose response." }
            : { label: "High glycemic load", tone: "high" as const, detail: "Above 20 is a large glucose load in one sitting. Smaller portions, more fibre or a lower-GI swap reduce it." };
      return {
        primary: { label: "Glycemic load", value: r0(gl), hint: `${band.label} · ${gi} GI × ${r1(carbs * servings)} g carbs` },
        secondary: [
          { label: "Carbs in serving", value: `${r1(carbs * servings)} g` },
          { label: "Glycemic index", value: `${r0(gi)}` },
          { label: "Daily budget check", value: gl <= 80 ? "Fits a 100 GL day" : "Large share of a 100 GL day" },
        ],
        bars: [
          { label: "Your load", value: r0(gl), ratio: clamp(gl / 30, 0, 1) },
          { label: "Low (10)", value: "10", ratio: 10 / 30 },
          { label: "High (20)", value: "20", ratio: 20 / 30 },
        ],
        rows: [
          { label: "Formula", value: "GL = GI × carbohydrate ÷ 100" },
          { label: "Per serving", value: `${r0((gi * carbs) / 100)}` },
          { label: "Total", value: `${r0(gl)}` },
          { label: "Daily target (general)", value: "under 100", note: "Lower if you are managing blood sugar" },
        ],
        band: { tone: band.tone, title: band.label, detail: band.detail },
        note: "Glycemic index values vary by cooking, ripeness and brand. The load figure is more useful than GI alone because it includes portion size.",
      };
    },
    what: [
      "The glycemic index ranks carbohydrate foods by how quickly they raise blood glucose compared with a reference. The glycemic load multiplies that ranking by the amount of carbohydrate actually eaten, which makes it far more practical.",
      "Watermelon has a high GI but little carbohydrate per slice, so its load is low. White rice has a similar GI but a large amount of carbohydrate in a bowl, so its load is high. GI alone would rank them oddly.",
      "For meals, aim for a total load under about 20 per sitting and under 100 per day for general health. Adding protein, fat, fibre or acid lowers the glucose response to the same carbohydrate.",
    ],
    how: [
      "Multiply the food's GI by grams of carbohydrate in the serving.",
      "Divide by 100.",
      "Multiply by the number of servings.",
    ],
    faqs: [
      {
        q: "Is glycemic load better than GI?",
        a: "For real meals, yes. It accounts for portion size, which GI ignores.",
      },
      {
        q: "Do I need to count GL every meal?",
        a: "Most people do not. Use it to identify the biggest glucose contributors in your diet, then swap or shrink them.",
      },
      {
        q: "Does cooking change GI?",
        a: "Yes. Pasta cooked al dente has a lower GI than overcooked pasta; ripe bananas have a higher GI than green ones.",
      },
      {
        q: "Is a low-GL diet better for weight loss?",
        a: "Evidence is mixed. Low-GL diets can help appetite and blood sugar, but total calories still decide weight.",
      },
    ],
    offer: "gluco6",
    offerLine: "A blood-sugar support capsule sold by a third party. Optional; portion and fibre choices move glucose more.",
  },
  {
    slug: "hydration-weather",
    category: "blood-sugar-longevity",
    name: "Hydration by Weather Calculator",
    tab: "Hydration",
    icon: "sun-medium",
    hook: "Heat and sweat change the target — here is the adjustment.",
    summary:
      "Adjust daily fluid needs for temperature, humidity, exercise and altitude, with a sweat-rate estimate.",
    keywords: ["hydration calculator", "water needs in heat", "sweat rate", "fluid replacement"],
    fields: [
      weightKg(80),
      { kind: "number", key: "temp", label: "Temperature", unit: "°C", min: -10, max: 45, step: 1, defaultValue: 26 },
      {
        kind: "select",
        key: "humidity",
        label: "Humidity",
        options: [
          { value: "low", label: "Low — dry air" },
          { value: "normal", label: "Normal" },
          { value: "high", label: "High — humid" },
        ],
        defaultValue: "normal",
      },
      { kind: "number", key: "exercise", label: "Exercise", unit: "min/day", min: 0, max: 300, step: 5, defaultValue: 45 },
    ],
    compute: (v) => {
      const kg = num(v, "weight", 80);
      const temp = clamp(num(v, "temp", 26), -20, 50);
      const humidity = str(v, "humidity", "normal");
      const exercise = clamp(num(v, "exercise", 45), 0, 400);
      const heatAdd = temp > 30 ? 0.9 : temp > 25 ? 0.5 : temp > 20 ? 0.25 : temp > 10 ? 0.1 : 0;
      const humidityAdd = humidity === "high" ? 0.3 : humidity === "low" ? 0.1 : 0;
      const exerciseAdd = (exercise / 60) * 0.7;
      const base = kg * 0.033;
      const total = base + heatAdd + humidityAdd + exerciseAdd;
      const sweatRate = exerciseAdd * 1000 + (temp > 25 ? 300 : 100);
      return {
        primary: { label: "Fluid target", value: r1(total), hint: `litres · ${r0(temp)}°C, ${humidity} humidity, ${r0(exercise)} min exercise` },
        secondary: [
          { label: "Base", value: `${r1(base)} L` },
          { label: "Heat & humidity", value: `+${r1(heatAdd + humidityAdd)} L` },
          { label: "Exercise", value: `+${r1(exerciseAdd)} L` },
        ],
        rows: [
          { label: "Estimated sweat loss", value: `${r0(sweatRate)} ml`, note: "For your exercise time" },
          { label: "Drink before exercise", value: "400–600 ml", note: "1–2 hours before" },
          { label: "During exercise", value: `${r0(exerciseAdd * 1000)} ml`, note: "Sip every 15–20 minutes" },
          { label: "Electrolytes", value: temp > 30 || exercise > 60 ? "Add sodium" : "Usually not needed" },
        ],
        band: {
          tone: total > base + 1.5 ? "watch" : "good",
          title: total > base + 1.5 ? "A large replacement target" : "A moderate adjustment",
          detail:
            "In heat, sweat can reach 1–2 litres an hour, and plain water alone can dilute sodium during long sessions. Add a pinch of salt or an electrolyte drink when you sweat heavily for over an hour.",
        },
        note: "People with heart or kidney disease, and anyone on fluid restriction, should follow medical advice instead of this estimate.",
      };
    },
    what: [
      "Fluid needs rise with temperature, humidity and sweat. Above about 25°C, sweat losses climb quickly, and high humidity reduces evaporation so the body sweats more for the same cooling.",
      "A practical way to find your own sweat rate is to weigh yourself nude before and after an hour of exercise, then add the fluid you drank. A loss of 1 kg equals about 1 litre of sweat.",
      "Drinking to thirst is adequate for most daily life. For exercise over an hour in heat, planned drinking and sodium replacement prevent the drop in performance and the headache that follows.",
    ],
    how: [
      "Start at 33 ml per kg of body weight.",
      "Add 0.25–0.9 L for heat, 0.1–0.3 L for humidity and about 0.7 L per hour of exercise.",
      "Estimate sweat loss from the exercise allowance and replace it over the following hours.",
    ],
    faqs: [
      {
        q: "How do I know if I am dehydrated?",
        a: "Dark yellow urine, thirst, headache and fatigue. A simple check is urine colour: pale straw is well hydrated.",
      },
      {
        q: "Should I drink electrolytes in hot weather?",
        a: "If you sweat heavily for more than an hour or see salt stains on clothes, yes. Otherwise, food covers sodium.",
      },
      {
        q: "Can I drink too much during exercise?",
        a: "Yes. Drinking several litres of plain water in a few hours can cause hyponatraemia. Drink to thirst and include sodium for long sessions.",
      },
      {
        q: "Does coffee count toward fluids?",
        a: "Yes. Tea, coffee, milk and soup all contribute; alcohol is a poor choice for hydration.",
      },
    ],
    offer: "water-guide",
    offerLine: "A printed water-supply guide sold by a third party. Optional reading alongside your daily target.",
  },
  {
    slug: "heart-rate-zones",
    category: "blood-sugar-longevity",
    name: "Heart Rate Zone Calculator",
    tab: "HR zones",
    icon: "heart",
    hook: "Five zones from your own resting and maximum heart rate.",
    summary:
      "Calculate training zones with the Karvonen method from age, resting heart rate and maximum heart rate.",
    keywords: ["heart rate zones", "karvonen calculator", "zone 2 heart rate", "max heart rate"],
    fields: [
      age(35),
      { kind: "number", key: "resting", label: "Resting heart rate", unit: "bpm", min: 30, max: 120, step: 1, defaultValue: 60 },
      {
        kind: "select",
        key: "maxMethod",
        label: "Maximum heart rate",
        options: [
          { value: "tanaka", label: "Tanaka — 208 − 0.7 × age" },
          { value: "classic", label: "Classic — 220 − age" },
          { value: "measured", label: "Measured — I will enter it" },
        ],
        defaultValue: "tanaka",
      },
      { kind: "number", key: "measured", label: "Measured max HR (optional)", unit: "bpm", min: 120, max: 230, step: 1, defaultValue: 0, hint: "Only used with the 'measured' option" },
    ],
    compute: (v) => {
      const years = clamp(num(v, "age", 35), 10, 100);
      const resting = clamp(num(v, "resting", 60), 30, 130);
      const method = str(v, "maxMethod", "tanaka");
      const measured = num(v, "measured", 0);
      const maxHr = method === "measured" && measured > 100 ? measured : method === "classic" ? 220 - years : Math.round(208 - 0.7 * years);
      const reserve = Math.max(maxHr - resting, 20);
      const zone = (lo: number, hi: number) => `${Math.round(resting + reserve * lo)}–${Math.round(resting + reserve * hi)} bpm`;
      const zones = [
        { name: "Zone 1 — recovery", range: zone(0.5, 0.6), use: "Warm-up, easy walking" },
        { name: "Zone 2 — aerobic base", range: zone(0.6, 0.7), use: "Long easy sessions, fat use" },
        { name: "Zone 3 — tempo", range: zone(0.7, 0.8), use: "Steady effort, improve endurance" },
        { name: "Zone 4 — threshold", range: zone(0.8, 0.9), use: "Intervals, raise lactate threshold" },
        { name: "Zone 5 — maximum", range: zone(0.9, 1), use: "Short sprints, VO2 max" },
      ];
      return {
        primary: { label: "Zone 2 (aerobic base)", value: zone(0.6, 0.7), hint: `bpm · max HR ${maxHr}, resting ${resting}` },
        secondary: [
          { label: "Max HR", value: `${maxHr} bpm` },
          { label: "Heart rate reserve", value: `${reserve} bpm` },
          { label: "Zone 4", value: zone(0.8, 0.9) },
        ],
        rows: zones.map((z) => ({ label: z.name, value: z.range, note: z.use })),
        band: {
          tone: "good",
          title: "Most weekly volume belongs in zone 1–2",
          detail:
            "A common endurance split is 80% easy (zones 1–2) and 20% hard (zones 4–5). Training zone 3 every day produces fatigue without the adaptations of either end.",
        },
        note: "Formulas for maximum heart rate carry a ±10–12 bpm error. A measured field test or lab test is far more accurate.",
      };
    },
    what: [
      "Heart rate zones describe intensity as a percentage of your capacity. The Karvonen method uses heart rate reserve — the gap between resting and maximum — which makes the zones personal rather than a fixed chart.",
      "Zone 2, roughly 60–70% of reserve, is the intensity where the body uses a high share of fat and builds aerobic base without much fatigue. Most endurance plans put the majority of training there.",
      "Maximum heart rate formulas are estimates. Tanaka's 208 − 0.7 × age is more accurate across ages than the classic 220 − age, but a measured value from a hard effort or a lab test is better still.",
    ],
    how: [
      "Estimate max heart rate: Tanaka 208 − 0.7 × age, or use a measured value.",
      "Calculate reserve: max HR − resting HR.",
      "Zone bounds = resting HR + reserve × (50–100%).",
    ],
    faqs: [
      {
        q: "What is zone 2 exactly?",
        a: "About 60–70% of heart rate reserve — a pace where you can hold a conversation but would rather not.",
      },
      {
        q: "How much zone 2 do I need?",
        a: "For general health, 150 minutes a week of moderate activity. For endurance, 3–5 hours a week is common.",
      },
      {
        q: "Is the 220 − age formula wrong?",
        a: "It is a rough population average with a wide error. Use Tanaka or a measured maximum.",
      },
      {
        q: "Do medications change heart rate zones?",
        a: "Yes. Beta blockers and some other drugs lower heart rate and make zone calculations unreliable. Ask your doctor about target intensity.",
      },
    ],
    offer: "mitolyn",
    offerLine: "A metabolism-support capsule sold by a third party. Optional; zones come from your own heart.",
  },
  {
    slug: "vo2max",
    category: "blood-sugar-longevity",
    name: "VO2 Max Estimator",
    tab: "VO2 max",
    icon: "wind",
    hook: "A cardiorespiratory fitness estimate from two heart rates.",
    summary:
      "Estimate VO2 max from resting and maximum heart rate, with fitness categories by age and sex.",
    keywords: ["vo2 max calculator", "cardio fitness", "vo2max estimate", "aerobic capacity"],
    fields: [
      sex(),
      age(35),
      { kind: "number", key: "resting", label: "Resting heart rate", unit: "bpm", min: 30, max: 120, step: 1, defaultValue: 60 },
      { kind: "number", key: "maxHr", label: "Maximum heart rate", unit: "bpm", min: 120, max: 230, step: 1, defaultValue: 185 },
    ],
    compute: (v) => {
      const male = str(v, "sex", "male") === "male";
      const years = clamp(num(v, "age", 35), 15, 90);
      const resting = clamp(num(v, "resting", 60), 30, 120);
      const maxHr = clamp(num(v, "maxHr", 185), 120, 230);
      const vo2 = 15 * (maxHr / resting);
      const table: number[] = male ? [55, 50, 45, 40, 35] : [49, 44, 39, 34, 30];
      const ageAdjust = Math.max(0, (years - 20) * 0.3);
      const thresholds = table.map((t) => t - ageAdjust);
      const level =
        vo2 >= thresholds[0]!
          ? "Excellent"
          : vo2 >= thresholds[1]!
            ? "Very good"
            : vo2 >= thresholds[2]!
              ? "Good"
              : vo2 >= thresholds[3]!
                ? "Fair"
                : vo2 >= thresholds[4]!
                  ? "Below average"
                  : "Low";
      return {
        primary: { label: "Estimated VO2 max", value: r0(vo2), hint: `ml/kg/min · ${level} for a ${r0(years)}-year-old ${male ? "man" : "woman"}` },
        secondary: [
          { label: "Fitness level", value: level },
          { label: "Heart rate reserve", value: `${maxHr - resting} bpm` },
          { label: "Max HR ÷ resting HR", value: r1(maxHr / resting) },
        ],
        bars: [
          { label: "Your estimate", value: `${r0(vo2)}`, ratio: clamp(vo2 / 60, 0, 1) },
          { label: "Good threshold", value: `${r0(thresholds[2]!)}`, ratio: clamp(thresholds[2]! / 60, 0, 1) },
        ],
        rows: [
          { label: "Excellent", value: `≥ ${r0(thresholds[0]!)}` },
          { label: "Very good", value: `≥ ${r0(thresholds[1]!)}` },
          { label: "Good", value: `≥ ${r0(thresholds[2]!)}` },
          { label: "Fair", value: `≥ ${r0(thresholds[3]!)}` },
          { label: "Below average", value: `< ${r0(thresholds[4]!)}` },
        ],
        band: {
          tone: vo2 >= thresholds[2]! ? "good" : "watch",
          title: `${level} cardiorespiratory fitness`,
          detail:
            "VO2 max is one of the strongest predictors of long-term health, stronger than blood pressure or smoking status in some cohorts. Zone 2 volume plus one hard interval session a week raises it reliably.",
        },
        note: "This resting-HR method is a rough estimate with a meaningful error range. A field test or lab test is more accurate; use the trend across months.",
      };
    },
    what: [
      "VO2 max is the maximum rate at which your body can use oxygen during hard exercise, expressed in millilitres per kilogram per minute. It sets the ceiling on aerobic performance and tracks cardiorespiratory fitness.",
      "There are several field estimates. The one used here relies on the ratio of maximum to resting heart rate, which correlates with VO2 max because a fitter heart pumps more per beat and beats more slowly at rest.",
      "Higher VO2 max is associated with lower all-cause mortality, and improving it from a low starting point yields large benefits. Consistency matters more than equipment: 30 minutes of easy effort four times a week plus one interval session moves it.",
    ],
    how: [
      "Take your maximum and resting heart rate.",
      "VO2 max ≈ 15 × (max HR ÷ resting HR).",
      "Compare with age- and sex-based categories.",
    ],
    faqs: [
      {
        q: "How accurate is this estimate?",
        a: "Within roughly 10–15% for most people. It is best used to track your own trend rather than to compare with others.",
      },
      {
        q: "Can I raise VO2 max after 50?",
        a: "Yes. Older adults respond to interval training, though the rate of improvement is slower.",
      },
      {
        q: "What is a good VO2 max?",
        a: "For a 40-year-old man, about 45 ml/kg/min is good; for a woman, about 39. Excellent is roughly 5–10 points higher.",
      },
      {
        q: "Should I use a lab test?",
        a: "If you are training seriously or have heart disease, yes. A cardiopulmonary exercise test is the reference method.",
      },
    ],
    offer: "sleep-hacking",
    offerLine: "A sleep program sold by a third party. Optional; VO2 max responds to training, not supplements.",
  },
  {
    slug: "biological-age",
    category: "blood-sugar-longevity",
    name: "Biological Age Lifestyle Score",
    tab: "Bio age",
    icon: "hourglass",
    hook: "How your daily habits add or subtract years on paper.",
    summary:
      "Score sleep, movement, diet, stress, smoking and alcohol against longevity research to see an estimated lifestyle age.",
    keywords: ["biological age calculator", "lifestyle age score", "longevity score", "health age"],
    fields: [
      age(45),
      { kind: "number", key: "sleep", label: "Sleep", unit: "hours/night", min: 3, max: 12, step: 0.5, defaultValue: 7 },
      { kind: "number", key: "exercise", label: "Exercise", unit: "days/week", min: 0, max: 7, step: 1, defaultValue: 3 },
      { kind: "number", key: "veg", label: "Fruit and vegetables", unit: "servings/day", min: 0, max: 10, step: 1, defaultValue: 3 },
      {
        kind: "select",
        key: "smoking",
        label: "Smoking",
        options: [
          { value: "never", label: "Never" },
          { value: "former", label: "Former" },
          { value: "current", label: "Current" },
        ],
        defaultValue: "never",
      },
      {
        kind: "select",
        key: "alcohol",
        label: "Alcohol",
        options: [
          { value: "none", label: "None" },
          { value: "moderate", label: "1–7 drinks a week" },
          { value: "heavy", label: "More than 7" },
        ],
        defaultValue: "moderate",
      },
      {
        kind: "select",
        key: "stress",
        label: "Stress",
        options: [
          { value: "low", label: "Low" },
          { value: "medium", label: "Medium" },
          { value: "high", label: "High" },
        ],
        defaultValue: "medium",
      },
    ],
    compute: (v) => {
      const years = clamp(num(v, "age", 45), 18, 90);
      const sleep = clamp(num(v, "sleep", 7), 3, 12);
      const exercise = clamp(num(v, "exercise", 3), 0, 7);
      const veg = clamp(num(v, "veg", 3), 0, 12);
      const smoking = str(v, "smoking", "never");
      const alcohol = str(v, "alcohol", "moderate");
      const stress = str(v, "stress", "medium");
      let delta = 0;
      delta += sleep >= 7 && sleep <= 10 ? -1 : sleep >= 6 ? 0 : 1.5;
      delta += exercise >= 5 ? -2 : exercise >= 3 ? -1 : exercise >= 1 ? 0 : 1.5;
      delta += veg >= 5 ? -1.5 : veg >= 3 ? -0.5 : 0.5;
      delta += smoking === "never" ? -0.5 : smoking === "former" ? 0 : 4;
      delta += alcohol === "none" ? -0.5 : alcohol === "moderate" ? 0 : 1.5;
      delta += stress === "low" ? -0.5 : stress === "medium" ? 0 : 1;
      const bio = years + delta;
      const score = clamp(Math.round(100 - delta * 8), 20, 100);
      const band =
        delta <= -3
          ? { label: "Younger than your years", tone: "good" as const, detail: "The habits in this list are the ones with the strongest evidence behind them. Keep them." }
          : delta < 1
            ? { label: "About your age", tone: "good" as const, detail: "A neutral profile. One or two small improvements — more vegetables, more walking, steadier sleep — move this meaningfully." }
            : delta < 4
              ? { label: "Older than your years", tone: "watch" as const, detail: "The biggest levers here are usually smoking, sleep and exercise days. Pick one and change it for a month." }
              : { label: "Substantially older", tone: "high" as const, detail: "Several habits are pulling in the same direction. A GP conversation and one sustained change beat a complete lifestyle overhaul." };
      return {
        primary: { label: "Lifestyle age", value: r0(bio), hint: `years · ${delta >= 0 ? "+" : ""}${r1(delta)} vs your age of ${r0(years)}` },
        secondary: [
          { label: "Score", value: `${score}/100` },
          { label: "Driver", value: smoking === "current" ? "Smoking" : exercise < 3 ? "Movement" : sleep < 6.5 ? "Sleep" : "Balanced" },
          { label: "Years vs age", value: `${delta >= 0 ? "+" : ""}${r1(delta)}` },
        ],
        rows: [
          { label: "Sleep", value: `${r1(sleep)} h`, note: sleep >= 7 && sleep <= 9 ? "In the recommended range" : "Outside 7–9 h" },
          { label: "Exercise", value: `${r0(exercise)} days`, note: "150 minutes a week is the guideline" },
          { label: "Fruit & vegetables", value: `${r0(veg)} servings`, note: "5 a day is the common target" },
          { label: "Smoking", value: smoking },
          { label: "Alcohol", value: alcohol },
          { label: "Stress", value: stress },
        ],
        band: { tone: band.tone, title: band.label, detail: band.detail },
        note: "This is a lifestyle score, not a biological age measured in a lab. It does not include genetics, blood markers or medical history.",
      };
    },
    what: [
      "Biological age is the idea that people of the same calendar age can differ in how well their bodies function. Researchers measure it with DNA methylation clocks, blood markers and fitness tests — none of which this calculator can do.",
      "What this score does is translate the lifestyle factors with the strongest evidence into a rough direction: sleep duration, exercise days, vegetable intake, smoking, alcohol and stress. It is a mirror, not a measurement.",
      "The useful output is the weakest link. Smoking swamps everything else; after that, movement and sleep have the largest effect. Fixing one habit for a month beats a full overhaul that lasts a week.",
    ],
    how: [
      "Start from your calendar age.",
      "Add or subtract years for each habit based on cohort-study effect sizes.",
      "Read the weakest category as the next action.",
    ],
    faqs: [
      {
        q: "Is this a real biological age?",
        a: "No. It is a lifestyle score expressed in years. Real biological age requires blood or DNA tests and is still a research tool.",
      },
      {
        q: "Which habit matters most?",
        a: "Not smoking, by a wide margin. After that, regular movement and 7–9 hours of sleep.",
      },
      {
        q: "Can I reverse it?",
        a: "Some markers improve within weeks of quitting smoking, exercising or sleeping better. This score will move faster than real biology.",
      },
      {
        q: "Does the score include diet quality?",
        a: "Only fruit and vegetables. Fibre, protein, ultra-processed food and total calories also matter but are not captured here.",
      },
    ],
    offer: "garden-kit",
    offerLine: "A herb seed kit sold by a third party. Optional; vegetables from a garden count toward your servings.",
  },
  {
    slug: "magnesium-vitamin-d",
    category: "blood-sugar-longevity",
    name: "Magnesium & Vitamin D Estimator",
    tab: "Mg & vitamin D",
    icon: "sun",
    hook: "Two nutrients most people fall short on — and how much sun that is.",
    summary:
      "Estimate magnesium needs and vitamin D from sun exposure, age and dietary intake, with safe upper limits.",
    keywords: ["magnesium calculator", "vitamin d calculator", "vitamin d from sun", "magnesium rda"],
    fields: [
      sex(),
      age(35),
      {
        kind: "select",
        key: "sun",
        label: "Sun exposure",
        options: [
          { value: "high", label: "Most days, 20+ minutes outdoors" },
          { value: "moderate", label: "A few times a week" },
          { value: "low", label: "Rarely outdoors / office-bound" },
        ],
        defaultValue: "moderate",
      },
      {
        kind: "select",
        key: "skin",
        label: "Skin tone",
        options: [
          { value: "light", label: "Light — burns easily" },
          { value: "medium", label: "Medium" },
          { value: "dark", label: "Dark — rarely burns" },
        ],
        defaultValue: "medium",
      },
      {
        kind: "select",
        key: "diet",
        label: "Magnesium-rich food",
        options: [
          { value: "high", label: "Daily nuts, seeds, beans or greens" },
          { value: "medium", label: "A few times a week" },
          { value: "low", label: "Rarely" },
        ],
        defaultValue: "medium",
      },
    ],
    compute: (v) => {
      const male = str(v, "sex", "male") === "male";
      const years = clamp(num(v, "age", 35), 18, 100);
      const magnesiumRda = male ? (years > 30 ? 420 : 400) : years > 30 ? 320 : 310;
      const diet = str(v, "diet", "medium");
      const dietGap = diet === "high" ? 0 : diet === "medium" ? 60 : 130;
      const sun = str(v, "sun", "moderate");
      const skin = str(v, "skin", "medium");
      const sunMinutes = (skin === "dark" ? 30 : skin === "light" ? 10 : 18) * (sun === "high" ? 1 : sun === "moderate" ? 1.6 : 2.4);
      const vitaminD = sun === "high" ? 1000 : sun === "moderate" ? 600 : 400;
      return {
        primary: { label: "Magnesium target", value: r0(magnesiumRda), hint: `mg/day · food gap estimated at ${r0(dietGap)} mg` },
        secondary: [
          { label: "Vitamin D", value: `${r0(vitaminD)} IU` },
          { label: "Sun minutes", value: `${r0(sunMinutes)} min/day` },
          { label: "Magnesium gap", value: `${r0(dietGap)} mg` },
        ],
        rows: [
          { label: "Magnesium RDA", value: `${r0(magnesiumRda)} mg`, note: "Food first: nuts, seeds, beans, greens, cocoa" },
          { label: "Supplement upper limit", value: "350 mg", note: "From supplements only; food is not limited" },
          { label: "Vitamin D target", value: "600–800 IU", note: "Adults 19–70; 800 IU after 70" },
          { label: "Safe upper limit", value: "4,000 IU", note: "Long-term supplemental" },
          { label: "Sun estimate", value: `${r0(sunMinutes)} min`, note: "Midday, arms exposed, no sunscreen for that window" },
        ],
        band: {
          tone: vitaminD < 600 ? "watch" : "good",
          title: vitaminD < 600 ? "Low sun exposure — vitamin D may need a top-up" : "Likely adequate sun exposure",
          detail:
            "Sun through a window does not make vitamin D, and sunscreen blocks most of the synthesis. In winter at high latitudes, intake from food or a supplement becomes the main source. Ask for a blood test before high-dose supplementation.",
        },
        note: "This is a population estimate, not a blood test. Magnesium supplements can interact with antibiotics, diuretics and kidney disease; check with a pharmacist.",
      };
    },
    what: [
      "Magnesium is involved in over 300 enzyme reactions, including energy production, muscle contraction and blood pressure regulation. The RDA is 400–420 mg for men and 310–320 mg for women, more after 30.",
      "Vitamin D is made in the skin from sunlight and obtained from a few foods. The RDA is 600–800 IU, but many people in northern latitudes or indoor jobs fall short in winter. Blood 25(OH)D is the only way to know.",
      "Both nutrients are easy to over-supplement. Magnesium above 350 mg from supplements causes diarrhoea; vitamin D above 4,000 IU long term can raise calcium to harmful levels. Food first, then test, then supplement.",
    ],
    how: [
      "Take the age- and sex-based magnesium RDA.",
      "Estimate the food gap from your diet pattern.",
      "Estimate vitamin D from sun exposure, skin tone and time outdoors, capped at safe limits.",
    ],
    faqs: [
      {
        q: "How much vitamin D do I need?",
        a: "600–800 IU a day from food and supplements for most adults, 800 IU after 70. A blood test is the only way to know if you need more.",
      },
      {
        q: "Can I get vitamin D from a window?",
        a: "No. Glass blocks UVB, which is the wavelength the skin needs.",
      },
      {
        q: "Which magnesium is best absorbed?",
        a: "Magnesium citrate, glycinate and malate are well absorbed. Magnesium oxide is cheap but poorly absorbed and more likely to cause loose stools.",
      },
      {
        q: "Is magnesium good for sleep?",
        a: "Evidence is modest and mainly in older adults or people with low intake. It is not a sleeping pill.",
      },
    ],
    offer: "garden-kit",
    offerLine: "A herb seed kit sold by a third party. Optional; leafy greens are a magnesium source you can grow.",
  },
  {
    slug: "cortisol-stress-load",
    category: "blood-sugar-longevity",
    name: "Cortisol Stress Load Check",
    tab: "Stress load",
    icon: "brain",
    hook: "A short check on the load your body is carrying.",
    summary:
      "Score sleep, stress, caffeine, training and recovery to estimate cumulative stress load and what to change first.",
    keywords: ["cortisol calculator", "stress load", "burnout check", "stress score"],
    fields: [
      {
        kind: "select",
        key: "sleep",
        label: "Sleep quality",
        options: [
          { value: "good", label: "Good — I wake rested" },
          { value: "ok", label: "OK — some restless nights" },
          { value: "poor", label: "Poor — I wake tired" },
        ],
        defaultValue: "ok",
      },
      {
        kind: "select",
        key: "stress",
        label: "Daytime stress",
        options: [
          { value: "low", label: "Low" },
          { value: "medium", label: "Medium" },
          { value: "high", label: "High — most days" },
        ],
        defaultValue: "medium",
      },
      { kind: "number", key: "caffeine", label: "Caffeine", unit: "mg/day", min: 0, max: 800, step: 10, defaultValue: 200 },
      { kind: "number", key: "training", label: "Hard training", unit: "sessions/week", min: 0, max: 14, step: 1, defaultValue: 3 },
      {
        kind: "select",
        key: "recovery",
        label: "Recovery practices",
        options: [
          { value: "good", label: "Regular — walks, breathing, rest days" },
          { value: "some", label: "Sometimes" },
          { value: "none", label: "Rarely" },
        ],
        defaultValue: "some",
      },
    ],
    compute: (v) => {
      const sleep = str(v, "sleep", "ok");
      const stress = str(v, "stress", "medium");
      const caffeine = clamp(num(v, "caffeine", 200), 0, 1200);
      const training = clamp(num(v, "training", 3), 0, 20);
      const recovery = str(v, "recovery", "some");
      let score = 20;
      score += sleep === "poor" ? 25 : sleep === "ok" ? 12 : 0;
      score += stress === "high" ? 25 : stress === "medium" ? 12 : 0;
      score += caffeine > 400 ? 15 : caffeine > 200 ? 10 : caffeine > 0 ? 4 : 0;
      score += training > 5 ? 15 : training > 3 ? 8 : 2;
      score += recovery === "none" ? 15 : recovery === "some" ? 7 : 0;
      score = clamp(score, 0, 100);
      const band =
        score < 40
          ? { label: "Low load", tone: "good" as const, detail: "The basics are in place. Keep the recovery habits that are working." }
          : score < 65
            ? { label: "Moderate load", tone: "watch" as const, detail: "One or two areas are carrying the score. Usually sleep or caffeine is the quickest win." }
            : { label: "High load", tone: "high" as const, detail: "Several stressors are stacking. Reduce training intensity for a week, cut caffeine after midday and protect sleep before adding anything else." };
      return {
        primary: { label: "Stress load", value: `${score}`, hint: `out of 100 · ${band.label}` },
        secondary: [
          { label: "Sleep", value: sleep },
          { label: "Stress", value: stress },
          { label: "Caffeine", value: `${r0(caffeine)} mg` },
        ],
        bars: [
          { label: "Sleep", value: sleep, ratio: sleep === "poor" ? 1 : sleep === "ok" ? 0.5 : 0.1 },
          { label: "Stress", value: stress, ratio: stress === "high" ? 1 : stress === "medium" ? 0.5 : 0.1 },
          { label: "Caffeine", value: `${r0(caffeine)}`, ratio: clamp(caffeine / 500, 0, 1) },
          { label: "Training load", value: `${r0(training)}`, ratio: clamp(training / 7, 0, 1) },
        ],
        rows: [
          { label: "Biggest contributor", value: sleep === "poor" ? "Sleep" : stress === "high" ? "Daytime stress" : caffeine > 400 ? "Caffeine" : training > 5 ? "Training" : "Recovery gaps" },
          { label: "First change", value: sleep === "poor" ? "Fixed wake time + 30 min earlier bed" : stress === "high" ? "Two 10-minute walks outdoors" : "Caffeine cutoff at 12:00" },
          { label: "Training advice", value: score >= 65 ? "Keep intensity low for a week" : "Train as planned" },
        ],
        band: { tone: band.tone, title: band.label, detail: band.detail },
        note: "Cortisol is not a villain — it is a normal hormone that follows a daily rhythm. This score reflects lifestyle load, not a blood or saliva measurement.",
      };
    },
    what: [
      "Cortisol is the body's main stress hormone. It rises in the morning to wake you and falls through the day, with spikes during exercise, illness and psychological stress. A single measurement says little; the pattern and the load behind it matter.",
      "Chronic high load shows up as poor sleep, irritability, slower recovery, cravings and a flattened morning peak. The causes are usually stacked: short sleep plus high caffeine plus hard training plus no rest days.",
      "The fix is subtractive. Reduce one input at a time — caffeine after midday, one hard session fewer, a fixed bedtime — rather than adding supplements on top of the same load.",
    ],
    how: [
      "Score sleep, perceived stress, caffeine, hard training and recovery practices.",
      "Weight the strongest inputs and total the score out of 100.",
      "Read the biggest contributor as the first thing to change.",
    ],
    faqs: [
      {
        q: "Can I test my cortisol?",
        a: "Blood, saliva and urine tests exist but are easy to misread. They are useful for suspected disorders, not for everyday optimisation.",
      },
      {
        q: "Does caffeine raise cortisol?",
        a: "Acutely, yes, especially in people who do not habitually use it. The effect is modest and habituates.",
      },
      {
        q: "Is high cortisol causing belly fat?",
        a: "Cushing's syndrome does cause central fat gain, but it is rare. In everyday life, sleep debt, alcohol and calorie surplus explain more.",
      },
      {
        q: "What lowers stress load fastest?",
        a: "Sleep, daylight walks and slow breathing. Supplements are a distant fourth.",
      },
    ],
    offer: "sleep-hacking",
    offerLine: "A sleep program sold by a third party. Optional; sleep is usually the largest input in this score.",
  },
  {
    slug: "walking-pace-fat-burn",
    category: "blood-sugar-longevity",
    name: "Walking Pace & Fat Burn Calculator",
    tab: "Walking",
    icon: "footprints",
    hook: "The pace where fat use peaks — and why it is easier than you think.",
    summary:
      "Estimate calories, METs and the fat-burning zone for your walking pace and body weight.",
    keywords: ["walking pace calculator", "fat burning zone", "walking calories", "met walking"],
    fields: [
      weightKg(80),
      {
        kind: "select",
        key: "pace",
        label: "Walking pace",
        options: [
          { value: "2.5", label: "Slow — 4 km/h / 2.5 mph" },
          { value: "4", label: "Normal — 4.8 km/h / 3 mph" },
          { value: "5.5", label: "Brisk — 5.6 km/h / 3.5 mph" },
          { value: "6.4", label: "Fast — 6.4 km/h / 4 mph" },
        ],
        defaultValue: "5.5",
      },
      { kind: "number", key: "minutes", label: "Duration", unit: "min", min: 5, max: 240, step: 5, defaultValue: 45 },
      {
        kind: "select",
        key: "terrain",
        label: "Terrain",
        options: [
          { value: "flat", label: "Flat" },
          { value: "hills", label: "Hills or stairs" },
        ],
        defaultValue: "flat",
      },
    ],
    compute: (v) => {
      const kg = num(v, "weight", 80);
      const pace = Number(str(v, "pace", "5.5"));
      const minutes = clamp(num(v, "minutes", 45), 1, 400);
      const hills = str(v, "terrain", "flat") === "hills";
      const metBase = pace <= 2.5 ? 2.8 : pace <= 4 ? 3.5 : pace <= 5.5 ? 4.3 : 5;
      const met = metBase * (hills ? 1.35 : 1);
      const kcal = ((met * 3.5 * kg) / 200) * minutes;
      const fatShare = pace <= 4 ? 0.6 : pace <= 5.5 ? 0.5 : 0.4;
      const fatGrams = (kcal * fatShare) / 9;
      return {
        primary: { label: "Calories", value: r0(kcal), hint: `kcal in ${r0(minutes)} min at ${pace <= 4 ? "an easy" : "a brisk"} pace` },
        secondary: [
          { label: "MET", value: r1(met) },
          { label: "Fat oxidised", value: `${r0(fatGrams)} g` },
          { label: "Per minute", value: `${r1(kcal / minutes)} kcal` },
        ],
        bars: [
          { label: "Slow", value: `${r0((2.8 * 3.5 * kg / 200) * minutes)}`, ratio: 2.8 / 5 },
          { label: "Normal", value: `${r0((3.5 * 3.5 * kg / 200) * minutes)}`, ratio: 3.5 / 5 },
          { label: "Brisk", value: `${r0((4.3 * 3.5 * kg / 200) * minutes)}`, ratio: 4.3 / 5 },
          { label: "Fast", value: `${r0((5 * 3.5 * kg / 200) * minutes)}`, ratio: 1 },
        ],
        rows: [
          { label: "Pace", value: `${pace} km/h`, note: `${r1(pace * 0.6214)} mph` },
          { label: "Calories per km", value: `${r0(kcal / (pace * (minutes / 60) || 1))} kcal` },
          { label: "Fat share of fuel", value: `${r0(fatShare * 100)}%`, note: "Lower intensity uses proportionally more fat" },
          { label: "Talk test", value: pace <= 4 ? "Full sentences" : pace <= 5.5 ? "Short sentences" : "A few words" },
        ],
        band: {
          tone: "good",
          title: "The fat-burning zone is a percentage, not a total",
          detail:
            "Walking slower burns a higher share of fat but fewer total calories. For fat loss, total energy and consistency matter more than the fuel mix at any one pace. Walk at a speed you can repeat daily.",
        },
        note: "MET values are population averages. Hills, heat and carrying a pack all raise the real cost.",
      };
    },
    what: [
      "Walking at a moderate pace uses roughly 3.5 METs, or about 3.5 times the energy you spend sitting still. At a brisk 5.5 km/h it rises to about 4.3 METs; hills add roughly a third.",
      "The 'fat-burning zone' refers to lower-intensity exercise where fat supplies a larger share of the fuel. That does not mean it burns more fat overall — a harder walk burns more total calories, just with a lower fat percentage.",
      "Walking is the most sustainable fat-loss exercise because it barely raises appetite, needs no recovery and fits into a commute. The best pace is the one you can hold for 40 minutes most days.",
    ],
    how: [
      "Assign a MET value to your pace: 2.8 slow, 3.5 normal, 4.3 brisk, 5.0 fast.",
      "Calories = MET × 3.5 × weight(kg) ÷ 200 × minutes.",
      "Multiply by 1.35 for hills or stairs.",
    ],
    faqs: [
      {
        q: "Is walking better than running for fat loss?",
        a: "Per minute, running burns more. Per week, walking often wins because it is easier to sustain and does not drive hunger as much.",
      },
      {
        q: "What is the ideal speed?",
        a: "About 5–6 km/h for most adults — fast enough to feel warm, slow enough to talk in short sentences.",
      },
      {
        q: "Does the fat-burning zone matter?",
        a: "For total fat loss, not much. For endurance and recovery, easy volume matters a lot.",
      },
      {
        q: "How many steps is 45 minutes?",
        a: "Roughly 4,500–5,500 at a normal pace, depending on stride length.",
      },
    ],
    offer: "teaburn",
    offerLine: "A herbal tea powder marketed for metabolism. Optional, sold by a third party, and no substitute for walking.",
  },
  {
    slug: "sit-stand-timer",
    category: "blood-sugar-longevity",
    name: "Sit-Stand Break Calculator",
    tab: "Sit-stand",
    icon: "armchair",
    hook: "Sitting is not the problem — sitting for hours without moving is.",
    summary:
      "Plan break intervals and standing time for a desk day, based on the evidence on uninterrupted sitting.",
    keywords: ["sitting calculator", "stand up reminder", "sedentary breaks", "desk breaks"],
    fields: [
      { kind: "number", key: "hours", label: "Sitting per workday", unit: "hours", min: 1, max: 14, step: 0.5, defaultValue: 8 },
      {
        kind: "select",
        key: "activity",
        label: "Movement outside work",
        options: [
          { value: "active", label: "I exercise most days" },
          { value: "some", label: "A few times a week" },
          { value: "none", label: "Rarely" },
        ],
        defaultValue: "some",
      },
      {
        kind: "select",
        key: "goal",
        label: "Goal",
        options: [
          { value: "health", label: "General health" },
          { value: "back", label: "Back or neck discomfort" },
          { value: "glucose", label: "Blood sugar after meals" },
        ],
        defaultValue: "health",
      },
    ],
    compute: (v) => {
      const hours = clamp(num(v, "hours", 8), 1, 16);
      const activity = str(v, "activity", "some");
      const goal = str(v, "goal", "health");
      const interval = goal === "glucose" ? 30 : goal === "back" ? 25 : 45;
      const breaks = Math.floor((hours * 60) / interval);
      const standHours = goal === "glucose" ? 2 : 3;
      const stepAdd = activity === "active" ? 2000 : activity === "some" ? 4000 : 6000;
      return {
        primary: { label: "Break every", value: `${interval} min`, hint: `about ${breaks} breaks across ${r1(hours)} sitting hours` },
        secondary: [
          { label: "Break length", value: "2–3 min" },
          { label: "Standing target", value: `${r0(standHours)} h` },
          { label: "Extra steps", value: `${r0(stepAdd)}` },
        ],
        rows: [
          { label: "Break interval", value: `${interval} min`, note: goal === "glucose" ? "Walk for 2–3 minutes after eating" : "Stand, walk, or stretch" },
          { label: "Number of breaks", value: `${breaks}` },
          { label: "Standing or walking", value: `${r0(standHours)} h`, note: "Split into 20–30 minute blocks" },
          { label: "Daily steps to add", value: `${r0(stepAdd)}`, note: "A 10-minute walk is about 1,000 steps" },
          { label: "After-meal walk", value: goal === "glucose" ? "10–15 min" : "Optional", note: "Lowers post-meal glucose" },
        ],
        band: {
          tone: hours > 9 && activity === "none" ? "watch" : "good",
          title: hours > 9 && activity === "none" ? "Long sitting with little movement" : "A manageable desk day",
          detail:
            "Breaking up sitting every 30–45 minutes improves glucose control and reduces back discomfort more than a single workout later. Standing desks help, but standing still for hours is not much better than sitting.",
        },
        note: "If you have back pain that radiates, numbness or weakness, see a clinician rather than adjusting your chair.",
      };
    },
    what: [
      "Long uninterrupted sitting is associated with higher cardiovascular and metabolic risk, independent of how much you exercise. The mechanism is partly reduced blood flow and lower glucose uptake in large muscles.",
      "The good news is that the pattern matters as much as the total. Standing up and moving for two to three minutes every half hour improves post-meal glucose and reduces stiffness without any equipment.",
      "A standing desk is not a fix on its own. Alternating 30 minutes standing with 30 minutes sitting, plus short walks, does more than standing all day in one position.",
    ],
    how: [
      "Divide your sitting hours into 25–45 minute blocks depending on your goal.",
      "Plan a 2–3 minute movement break between blocks.",
      "Add a 10-minute walk after the largest meal if blood sugar is the concern.",
    ],
    faqs: [
      {
        q: "Is standing all day better?",
        a: "No. Prolonged standing causes its own problems — fatigue, varicose veins and low back strain. Alternate.",
      },
      {
        q: "Does exercise cancel out sitting?",
        a: "It reduces but does not fully erase the risk. Both matter: a daily workout and regular breaks.",
      },
      {
        q: "How long should a break be?",
        a: "Two to three minutes of walking or stretching is enough to change glucose and muscle activity.",
      },
      {
        q: "Do walking pads help?",
        a: "At 1.5–3 km/h they add steps and energy expenditure. They are useful if you can type while walking slowly.",
      },
    ],
    offer: "teaburn",
    offerLine: "A herbal tea powder marketed for metabolism. Optional, sold by a third party, and no replacement for moving.",
  },
];
