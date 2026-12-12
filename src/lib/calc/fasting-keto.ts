import type { Calc } from "./types";
import { num, str, r0, r1, clamp, toMinutes, toClock, clock12 } from "./helpers";
import { sex, age, weightKg, heightCm, mifflin } from "./common";

export const fastingCalculators: Calc[] = [
  {
    slug: "fasting-16-8",
    category: "fasting-keto",
    name: "16:8 Fasting Window Calculator",
    tab: "16:8 window",
    icon: "timer",
    hook: "Your last bite sets the clock — here is when you eat again.",
    summary:
      "Pick your fasting length and last meal time to see the exact eating window, next meal time and what happens hour by hour.",
    keywords: ["16 8 fasting calculator", "intermittent fasting window", "eating window calculator", "fasting schedule"],
    fields: [
      { kind: "time", key: "lastMeal", label: "Last bite of the day", defaultValue: "20:00" },
      {
        kind: "select",
        key: "hours",
        label: "Fasting length",
        options: [
          { value: "12", label: "12 hours — gentle" },
          { value: "14", label: "14 hours — standard" },
          { value: "16", label: "16 hours — the classic 16:8" },
          { value: "18", label: "18 hours — 18:6" },
          { value: "20", label: "20 hours — 20:4" },
        ],
        defaultValue: "16",
      },
    ],
    compute: (v) => {
      const last = toMinutes(str(v, "lastMeal", "20:00")) ?? 1200;
      const hours = Number(str(v, "hours", "16"));
      const end = last + hours * 60;
      const eatStart = end;
      const eatHours = 24 - hours;
      return {
        primary: { label: "First meal", value: clock12(eatStart), hint: `${hours} hours after your last bite · ${eatHours}-hour eating window` },
        secondary: [
          { label: "Eating window", value: `${clock12(eatStart)} – ${clock12(last)}` },
          { label: "Fasting ends", value: clock12(end) },
          { label: "Window length", value: `${eatHours} h` },
        ],
        rows: [
          { label: "Last bite", value: clock12(last) },
          { label: "Overnight fast", value: `${hours} h` },
          { label: "First meal", value: clock12(eatStart) },
          { label: "Last meal deadline", value: clock12(last) },
          { label: "Water, black coffee, plain tea", value: "Allowed during the fast", note: "Anything with calories breaks the fast" },
        ],
        band: {
          tone: hours > 18 ? "watch" : "good",
          title: hours > 18 ? "A long window to start with" : "A common, sustainable window",
          detail:
            hours > 18
              ? "18–20 hour fasts leave little room for protein and fibre unless meals are planned. Start at 14–16 hours and extend only if sleep, training and mood stay good."
              : "Most people tolerate 14–16 hours well. The eating window should still cover your protein target and most of your calories.",
        },
        note: "The clock matters less than the total calories and protein you eat inside the window. A 16:8 schedule with a 1,200 kcal intake is still a very low-calorie diet.",
      };
    },
    what: [
      "16:8 means fasting for 16 hours and eating within an eight-hour window. Most people run it overnight: last meal around 8 pm, first meal around noon. The fasting period includes sleep, which is why it feels easier than it sounds.",
      "During the fast, insulin falls and the body draws on liver glycogen and then fat. That is normal metabolism, not a special state that burns fat faster than a calorie deficit. The practical benefit is that skipping a meal removes calories and often makes the daily deficit easier to hold.",
      "The window is a container, not a diet. If you eat the same calories in eight hours as you used to eat in fourteen, nothing changes. Protein, fibre and total intake still decide the result.",
    ],
    how: [
      "Take your last bite time and add the fasting length in hours.",
      "That gives your first meal time; the eating window runs from there back to the last bite.",
      "Cross midnight automatically: a 20:00 last meal plus 16 hours ends at 12:00 the next day.",
    ],
    faqs: [
      {
        q: "Can I drink coffee while fasting?",
        a: "Black coffee, plain tea and water have essentially no calories and do not meaningfully break a fast. Milk, sugar, cream and most 'zero' drinks with sweeteners vary — check the label.",
      },
      {
        q: "Does 16:8 burn more fat than normal eating?",
        a: "With equal calories and protein, studies show similar fat loss. It helps when it makes your intake easier to control.",
      },
      {
        q: "What breaks a fast?",
        a: "Anything with calories: food, milk, juice, sugary drinks, most protein shakes. A few calories from supplements is a grey area and rarely matters.",
      },
      {
        q: "Who should not fast 16 hours?",
        a: "People who are pregnant or breastfeeding, have a history of eating disorders, take medication that must be taken with food, or have type 1 diabetes should get medical advice first.",
      },
    ],
    offer: "shedplans",
    offerLine: "A custom low-carb meal plan service sold by a third party — useful if you want the window filled in advance. Optional.",
  },
  {
    slug: "omad-meal-planner",
    category: "fasting-keto",
    name: "OMAD Meal Planner",
    tab: "OMAD",
    icon: "utensils",
    hook: "One meal, one hour — can you actually fit the protein in?",
    summary:
      "Plan a one-meal-a-day routine: the calories, protein and volume you need in a single sitting, with a realistic window.",
    keywords: ["omad calculator", "one meal a day", "omad calories", "omad meal plan"],
    fields: [
      sex(),
      age(),
      heightCm(),
      weightKg(80),
      {
        kind: "select",
        key: "activity",
        label: "Activity",
        options: [
          { value: "sedentary", label: "Sedentary" },
          { value: "light", label: "Light exercise" },
          { value: "moderate", label: "Moderate exercise" },
          { value: "active", label: "Very active" },
        ],
        defaultValue: "light",
      },
      { kind: "time", key: "meal", label: "Meal time", defaultValue: "18:00" },
    ],
    compute: (v) => {
      const kg = num(v, "weight", 80);
      const cm = num(v, "height", 175);
      const years = num(v, "age", 35);
      const male = str(v, "sex", "male") === "male";
      const factors: Record<string, number> = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725 };
      const f = factors[str(v, "activity", "light")] ?? 1.375;
      const tdee = mifflin(kg, cm, years, male) * f;
      const target = tdee * 0.85;
      const protein = kg * 1.8;
      const mealTime = toMinutes(str(v, "meal", "18:00")) ?? 1080;
      const proteinShare = (protein * 4) / target;
      return {
        primary: { label: "One-meal calories", value: r0(target), hint: `kcal in a single sitting at ${clock12(mealTime)}` },
        secondary: [
          { label: "Protein", value: `${r0(protein)} g` },
          { label: "Protein share", value: `${r0(proteinShare * 100)}% of calories` },
          { label: "Fat", value: `${r0((target * 0.35) / 9)} g` },
        ],
        rows: [
          { label: "Daily calories", value: `${r0(target)} kcal`, note: "15% below estimated maintenance" },
          { label: "Protein", value: `${r0(protein)} g`, note: "1.8 g per kg" },
          { label: "Carbs", value: `${r0((target - protein * 4 - (target * 0.35)) / 4)} g` },
          { label: "Fat", value: `${r0((target * 0.35) / 9)} g` },
          { label: "Meal window", value: `${clock12(mealTime - 30)} – ${clock12(mealTime + 30)}` },
        ],
        band: {
          tone: proteinShare > 0.45 ? "watch" : "good",
          title: proteinShare > 0.45 ? "Protein dominates this meal" : "A workable one-meal target",
          detail:
            proteinShare > 0.45
              ? "When protein is more than 45% of a single meal's calories, it crowds out fat and fibre and is hard to eat in one sitting. Consider 18:6 or two meals instead."
              : "Keep the meal to real food first — a palm-sized protein source, vegetables, then starch and fat. A shake can top up protein if you fall short.",
        },
        note: "One meal a day makes it hard to reach fibre and micronutrient targets. It suits short stretches, not necessarily years.",
      };
    },
    what: [
      "OMAD — one meal a day — is the extreme end of time-restricted eating: a 23:1 window, usually dinner. People use it for simplicity, appetite control or because they dislike eating in the morning.",
      "The difficulty is not the fasting, it is the meal. Most people need 1.6–2.2 g of protein per kg, plus 25–38 g of fibre, plus enough total calories. Trying to fit 120 g of protein and 30 g of fibre into one sitting is uncomfortable and often results in undershooting.",
      "This planner sets a one-meal calorie target below maintenance, sizes the protein and shows the share of calories protein takes. If that share is over about 45%, two meals or a slightly longer window will work better.",
    ],
    how: [
      "Estimate maintenance from Mifflin-St Jeor and your activity level.",
      "Set the meal at 15% below maintenance for fat loss.",
      "Size protein at 1.8 g/kg, fat at 35% of calories, and fill the rest with carbohydrate.",
    ],
    faqs: [
      {
        q: "Is OMAD safe?",
        a: "For healthy adults, short periods are generally tolerated. It is not recommended during pregnancy, for people with eating disorders, or for anyone on medication that needs food.",
      },
      {
        q: "Can I build muscle on OMAD?",
        a: "It is possible but harder: one meal makes it difficult to hit both calories and protein. Two meals in an 8-hour window is usually more effective.",
      },
      {
        q: "Will OMAD slow my metabolism?",
        a: "A large one-meal deficit can produce a modest adaptive slowdown, mostly from reduced weight and movement rather than meal timing itself.",
      },
      {
        q: "What should the meal contain?",
        a: "Start with 40–50 g of protein, add two large servings of vegetables, then starch and fat to reach your calories. Eat slowly — the window is short but the meal should not be a race.",
      },
    ],
    offer: "shedplans",
    offerLine: "A custom meal plan sold by a third party, which can size the single meal for you. Optional.",
  },
  {
    slug: "keto-macro",
    category: "fasting-keto",
    name: "Keto Macro Calculator",
    tab: "Keto macros",
    icon: "beef",
    hook: "Five percent carbs, enough protein, fat to fill the rest.",
    summary:
      "Calculate ketogenic macros in grams from your calories and weight, with net carbs and a protein floor.",
    keywords: ["keto calculator", "keto macros", "ketogenic diet calculator", "net carbs keto"],
    fields: [
      { kind: "number", key: "calories", label: "Daily calories", unit: "kcal", min: 1200, max: 5000, step: 50, defaultValue: 2000 },
      weightKg(80),
      {
        kind: "select",
        key: "protein",
        label: "Protein level",
        options: [
          { value: "1.4", label: "Lower — 1.4 g/kg" },
          { value: "1.8", label: "Standard — 1.8 g/kg" },
          { value: "2.2", label: "Higher — 2.2 g/kg (training)" },
        ],
        defaultValue: "1.8",
      },
    ],
    compute: (v) => {
      const cal = clamp(num(v, "calories", 2000), 1000, 6000);
      const kg = num(v, "weight", 80);
      const pPerKg = Number(str(v, "protein", "1.8"));
      const protein = kg * pPerKg;
      const carbs = (cal * 0.05) / 4;
      const fat = (cal - protein * 4 - carbs * 4) / 9;
      const fatPct = ((fat * 9) / cal) * 100;
      return {
        primary: { label: "Fat", value: r0(fat), hint: `g a day · ${r0(fatPct)}% of calories` },
        secondary: [
          { label: "Protein", value: `${r0(protein)} g` },
          { label: "Net carbs", value: `${r0(carbs)} g` },
          { label: "Calories", value: `${r0(cal)} kcal` },
        ],
        bars: [
          { label: "Fat", value: `${r0(fat)} g`, ratio: (fat * 9) / cal },
          { label: "Protein", value: `${r0(protein)} g`, ratio: (protein * 4) / cal },
          { label: "Carbs", value: `${r0(carbs)} g`, ratio: (carbs * 4) / cal },
        ],
        rows: [
          { label: "Fat", value: `${r0(fat)} g`, note: `${r0(fat * 9)} kcal` },
          { label: "Protein", value: `${r0(protein)} g`, note: `${r0(protein * 4)} kcal · ${pPerKg} g/kg` },
          { label: "Total carbs", value: `${r0(carbs)} g`, note: "Net carbs ≈ total − fibre − sugar alcohols" },
          { label: "Fibre allowance", value: "25–38 g", note: "Counts toward total carbs but not net carbs" },
        ],
        band: {
          tone: protein / kg > 2.4 ? "watch" : "good",
          title: protein / kg > 2.4 ? "Protein is very high for keto" : "A standard ketogenic split",
          detail:
            "Ketosis usually needs net carbs under 20–50 g a day. Protein does not need to be low; too little protein costs muscle. Fat fills whatever calories remain.",
        },
        note: "Keto is not required for fat loss. It helps when the low-carb appetite effect makes a deficit easier to keep.",
      };
    },
    what: [
      "A ketogenic diet keeps net carbohydrate low enough — usually under 20–50 g a day — that the liver produces ketones and the body shifts much of its fuel use to fat. The classic macro split is 70–75% fat, 20–25% protein, 5% carbs.",
      "Protein is the one number worth setting deliberately. Older keto advice pushed protein low to 'protect ketosis', but studies show higher protein does not meaningfully block ketone production and does protect muscle. Set it at 1.6–2.2 g/kg and let fat absorb the rest.",
      "The first one to two weeks often bring headaches, fatigue and a 1–3 kg drop on the scale from water and glycogen. Electrolytes — sodium, potassium, magnesium — prevent most of the symptoms.",
    ],
    how: [
      "Set protein from body weight: 1.4–2.2 g per kg.",
      "Allocate 5% of calories to net carbs (about 20–50 g).",
      "Give all remaining calories to fat, divided by 9 kcal per gram.",
    ],
    faqs: [
      {
        q: "How many carbs break ketosis?",
        a: "Varies by person, activity and genetics. Most people stay in ketosis under 30–50 g of net carbs a day; some need under 20 g.",
      },
      {
        q: "Do I need to count calories on keto?",
        a: "For weight loss, yes — keto reduces appetite but does not repeal energy balance. Many people hit a deficit without counting because protein and fat are filling.",
      },
      {
        q: "Is keto safe long term?",
        a: "For most healthy adults it appears safe for months to years with attention to fibre, micronutrients and blood lipids. People with kidney disease, gallbladder issues or on diabetes medication need medical supervision.",
      },
      {
        q: "Why am I tired on keto?",
        a: "Usually sodium and water loss. Add 2–3 g of sodium and a potassium-rich food, and give it two weeks before judging.",
      },
    ],
    offer: "shedplans",
    offerLine: "A publisher-built custom keto meal plan. Handy for the first month; optional, and the macros above are enough on their own.",
  },
  {
    slug: "net-carbs",
    category: "fasting-keto",
    name: "Net Carbs Calculator",
    tab: "Net carbs",
    icon: "minus-circle",
    hook: "Total carbs minus fibre minus sugar alcohols — label maths without the guesswork.",
    summary:
      "Calculate net carbs from total carbohydrate, fibre and sugar alcohols, with the EU/US label conventions explained.",
    keywords: ["net carbs calculator", "how to count net carbs", "net carbs vs total carbs", "sugar alcohol"],
    fields: [
      { kind: "number", key: "total", label: "Total carbohydrate", unit: "g", min: 0, max: 300, step: 0.1, defaultValue: 30 },
      { kind: "number", key: "fiber", label: "Fibre", unit: "g", min: 0, max: 100, step: 0.1, defaultValue: 8 },
      { kind: "number", key: "sugarAlcohols", label: "Sugar alcohols", unit: "g", min: 0, max: 100, step: 0.1, defaultValue: 0 },
      {
        kind: "select",
        key: "alcoholType",
        label: "Sugar alcohol type",
        options: [
          { value: "erythritol", label: "Erythritol — count 0%" },
          { value: "xylitol", label: "Xylitol — count 60%" },
          { value: "sorbitol", label: "Sorbitol / maltitol — count 50%" },
          { value: "none", label: "None / not sure — count 100%" },
        ],
        defaultValue: "erythritol",
      },
      {
        kind: "select",
        key: "label",
        label: "Which label convention?",
        options: [
          { value: "us", label: "US — fibre is included in total carbs" },
          { value: "eu", label: "EU / UK / KR — fibre is listed separately" },
        ],
        defaultValue: "us",
      },
    ],
    compute: (v) => {
      const total = Math.max(num(v, "total", 30), 0);
      const fiber = Math.max(num(v, "fiber", 8), 0);
      const sa = Math.max(num(v, "sugarAlcohols", 0), 0);
      const eu = str(v, "label", "us") === "eu";
      const saFactor: Record<string, number> = { erythritol: 0, xylitol: 0.6, sorbitol: 0.5, none: 1 };
      const factor = saFactor[str(v, "alcoholType", "erythritol")] ?? 0;
      const effectiveAlcohols = sa * factor;
      const net = Math.max((eu ? total : total - fiber) - effectiveAlcohols, 0);
      return {
        primary: { label: "Net carbs", value: r1(net), hint: `g per serving · ${eu ? "EU-style label" : "US label"}` },
        secondary: [
          { label: "Total carbs", value: `${r1(total)} g` },
          { label: "Fibre", value: `${r1(fiber)} g` },
          { label: "Sugar alcohols", value: `${r1(effectiveAlcohols)} g counted` },
        ],
        rows: [
          { label: "Total carbohydrate", value: `${r1(total)} g` },
          { label: "Minus fibre", value: eu ? "Already excluded on this label" : `−${r1(fiber)} g` },
          { label: "Minus sugar alcohols", value: sa > 0 ? `−${r1(effectiveAlcohols)} g` : "none" },
          { label: "Net carbs", value: `${r1(net)} g` },
          { label: "Ash-free check", value: net <= 50 ? "Within a typical keto day at this serving" : "High for keto at this serving" },
        ],
        band: {
          tone: net > 50 ? "watch" : "good",
          title: net > 50 ? "A large net-carb serving" : "A low net-carb serving",
          detail:
            "Net carbs are a practical label tool, not a law of metabolism. Fibre and most sugar alcohols are poorly absorbed, so they raise blood glucose less than the same grams of starch.",
        },
        note: "On US labels, total carbohydrate already includes fibre. On EU, UK and Korean labels, fibre is listed separately and not included in carbohydrate. Mixing the two is the most common counting error.",
      };
    },
    what: [
      "Net carbs are total carbohydrate minus fibre and minus the portion of sugar alcohols that the body does not absorb. The idea is to count only the carbohydrate that raises blood glucose.",
      "Label conventions differ. In the US, 'total carbohydrate' includes fibre, so you subtract it. In the EU, UK and Korea, fibre is a separate line and carbohydrate already excludes it — subtracting again double-counts.",
      "Sugar alcohols are not equal. Erythritol is largely excreted unchanged and counts as zero; xylitol and sorbitol are partly absorbed and count as roughly half to two-thirds. Maltitol behaves more like sugar than most people expect.",
    ],
    how: [
      "Start from total carbohydrate on the label.",
      "US labels: subtract fibre. EU labels: fibre is already out.",
      "Subtract erythritol fully, or 50–60% of xylitol and sorbitol.",
    ],
    faqs: [
      {
        q: "Do I have to count net carbs?",
        a: "Only if you are targeting ketosis or a very-low-carb diet. For general health, total carbohydrate and fibre are enough.",
      },
      {
        q: "Does fibre really not count?",
        a: "Most fibre is not digested into glucose, though some fermentable fibres contribute a little. For label purposes, subtracting it is the accepted convention.",
      },
      {
        q: "Why does maltitol upset my stomach?",
        a: "Sugar alcohols ferment in the gut. Erythritol is usually the gentlest; maltitol and sorbitol cause more gas and laxative effect above 10–20 g.",
      },
      {
        q: "Are net carbs on food labels official?",
        a: "No. The FDA does not define 'net carbs'. Manufacturers calculate them, and some subtract more than is justified.",
      },
    ],
    offer: "shedplans",
    offerLine: "A low-carb meal plan sold by a third party. Optional; this calculator covers the label side.",
  },
  {
    slug: "protein-intake",
    category: "fasting-keto",
    name: "Protein Intake Calculator",
    tab: "Protein",
    icon: "drumstick",
    hook: "How much protein you actually need — by goal, weight and meal.",
    summary:
      "Set a daily protein target for weight loss, muscle gain, endurance training or general health, with grams per meal.",
    keywords: ["protein calculator", "how much protein per day", "protein for weight loss", "protein per kg"],
    fields: [
      weightKg(80),
      {
        kind: "select",
        key: "goal",
        label: "Goal",
        options: [
          { value: "sedentary", label: "General health — 0.8–1.2 g/kg" },
          { value: "loss", label: "Fat loss while keeping muscle — 1.6–2.2 g/kg" },
          { value: "muscle", label: "Muscle gain — 1.6–2.2 g/kg" },
          { value: "endurance", label: "Endurance training — 1.2–1.8 g/kg" },
          { value: "older", label: "Over 65 — 1.0–1.5 g/kg" },
        ],
        defaultValue: "loss",
      },
      {
        kind: "select",
        key: "meals",
        label: "Meals a day",
        options: [
          { value: "2", label: "2" },
          { value: "3", label: "3" },
          { value: "4", label: "4" },
          { value: "5", label: "5" },
        ],
        defaultValue: "3",
      },
    ],
    compute: (v) => {
      const kg = num(v, "weight", 80);
      const goal = str(v, "goal", "loss");
      const meals = Number(str(v, "meals", "3"));
      const ranges: Record<string, [number, number]> = {
        sedentary: [0.8, 1.2],
        loss: [1.6, 2.2],
        muscle: [1.6, 2.2],
        endurance: [1.2, 1.8],
        older: [1.0, 1.5],
      };
      const [lo, hi] = ranges[goal] ?? ranges.loss!;
      const mid = (lo + hi) / 2;
      return {
        primary: { label: "Daily protein", value: `${r0(kg * lo)}–${r0(kg * hi)} g`, hint: `g a day · ${lo}–${hi} g per kg · target ${r0(kg * mid)} g` },
        secondary: [
          { label: "Per meal", value: `${r0((kg * mid) / meals)} g` },
          { label: "Upper target", value: `${r0(kg * hi)} g` },
          { label: "Calories from protein", value: `${r0(kg * mid * 4)} kcal` },
        ],
        bars: [
          { label: "Lower", value: `${r0(kg * lo)} g`, ratio: lo / hi },
          { label: "Target", value: `${r0(kg * mid)} g`, ratio: mid / hi },
          { label: "Upper", value: `${r0(kg * hi)} g`, ratio: 1 },
        ],
        rows: [
          { label: "Body weight", value: `${r1(kg)} kg (${r1(kg * 2.2046)} lb)` },
          { label: "Grams per kg", value: `${lo}–${hi}` },
          { label: "Per meal", value: `${r0((kg * mid) / meals)} g`, note: `${meals} meals` },
          { label: "Food equivalent", value: `${r0((kg * mid) / 25)} palm-sized servings`, note: "≈ 25 g protein each" },
        ],
        band: {
          tone: mid * kg > 200 ? "watch" : "good",
          title: mid * kg > 200 ? "A very high total" : "Within the evidence-based range",
          detail:
            "Protein needs scale with body weight, not with calories. Spread intake over at least three meals of 25–40 g, which is where muscle protein synthesis responds best.",
        },
        note: "If you carry a lot of excess fat, base the calculation on goal weight or lean mass rather than total weight; otherwise the target is inflated.",
      };
    },
    what: [
      "Protein supplies the amino acids for muscle repair, enzymes, immune cells and bone matrix. Unlike fat and carbohydrate, the body has no dedicated storage, so a daily supply matters.",
      "The old 0.8 g/kg RDA is a minimum to prevent deficiency, not an optimum. For people losing weight or training, 1.6–2.2 g/kg preserves muscle better and keeps hunger lower. Above about 2.5 g/kg there is no extra muscle benefit.",
      "Distribution helps. Three to five meals of 25–40 g each stimulate muscle protein synthesis more effectively than one large dose at dinner, especially for older adults.",
    ],
    how: [
      "Pick a goal range in grams per kilogram of body weight.",
      "Multiply by your weight to get the daily range.",
      "Divide the target by meals to see how much each plate needs.",
    ],
    faqs: [
      {
        q: "Is 2 g/kg of protein safe?",
        a: "Yes for healthy kidneys. People with chronic kidney disease should follow their nephrologist's advice.",
      },
      {
        q: "Can I absorb only 30 g per meal?",
        a: "The '30 g limit' is a myth. Absorption is slower at higher doses, but the body uses more than 30 g. Spreading it out is still practical.",
      },
      {
        q: "Do plant proteins count?",
        a: "Yes. Soy, legumes, grains and nuts all supply protein; combining sources across the day covers the amino acid profile.",
      },
      {
        q: "Does protein raise blood sugar?",
        a: "Protein has a small effect on glucose and a larger one on insulin. In a mixed meal it usually blunts the glucose spike from carbohydrate.",
      },
    ],
    offer: "alpilean",
    offerLine: "A weight-management capsule sold by a third party. Optional; protein from food is the point here.",
  },
  {
    slug: "water-intake",
    category: "fasting-keto",
    name: "Daily Water Intake Calculator",
    tab: "Water",
    icon: "droplets",
    hook: "A water target based on your body, not a blanket eight glasses.",
    summary:
      "Estimate daily fluid needs from body weight, exercise, climate and caffeine, with a per-hour drinking plan.",
    keywords: ["water intake calculator", "how much water should i drink", "daily water needs", "hydration calculator"],
    fields: [
      weightKg(80),
      { kind: "number", key: "exercise", label: "Exercise", unit: "min/day", min: 0, max: 300, step: 5, defaultValue: 30 },
      {
        kind: "select",
        key: "climate",
        label: "Climate",
        options: [
          { value: "cold", label: "Cold — under 10°C" },
          { value: "temperate", label: "Temperate — 10–24°C" },
          { value: "warm", label: "Warm — 25–32°C" },
          { value: "hot", label: "Hot or humid — above 32°C" },
        ],
        defaultValue: "temperate",
      },
      {
        kind: "select",
        key: "caffeine",
        label: "Caffeine",
        options: [
          { value: "0", label: "None" },
          { value: "1", label: "1–2 cups" },
          { value: "3", label: "3–5 cups" },
        ],
        defaultValue: "1",
      },
    ],
    compute: (v) => {
      const kg = num(v, "weight", 80);
      const exercise = clamp(num(v, "exercise", 30), 0, 400);
      const climateAdd: Record<string, number> = { cold: 0, temperate: 0.1, warm: 0.3, hot: 0.5 };
      const cafAdd: Record<string, number> = { "0": 0, "1": 0, "3": 0.15 };
      const base = kg * 0.033;
      const ex = (exercise / 30) * 0.35;
      const climate = climateAdd[str(v, "climate", "temperate")] ?? 0.1;
      const caffeine = cafAdd[str(v, "caffeine", "1")] ?? 0;
      const total = base + ex + climate + caffeine;
      return {
        primary: { label: "Daily fluids", value: r1(total), hint: `litres · about ${r0((total * 1000) / 250)} glasses of 250 ml` },
        secondary: [
          { label: "Base need", value: `${r1(base)} L` },
          { label: "Exercise", value: `+${r1(ex)} L` },
          { label: "Climate & caffeine", value: `+${r1(climate + caffeine)} L` },
        ],
        rows: [
          { label: "Per hour awake", value: `${r0((total * 1000) / 16)} ml`, note: "Spread across 16 waking hours" },
          { label: "Before exercise", value: "400–600 ml", note: "Two hours before" },
          { label: "During exercise", value: `${r0((exercise / 30) * 500)} ml`, note: "More in heat" },
          { label: "Urine check", value: "Pale straw", note: "Dark yellow means drink more" },
        ],
        band: {
          tone: total > 4.5 ? "watch" : "good",
          title: total > 4.5 ? "A high fluid target" : "A typical adult target",
          detail:
            "Fluid needs include water in food, tea and coffee. Drinking far beyond thirst can dilute sodium; spread intake through the day instead of forcing large volumes at once.",
        },
        note: "People with heart or kidney conditions, and anyone on diuretics, should follow medical fluid advice rather than this estimate.",
      };
    },
    what: [
      "Water needs scale roughly with body size, sweat losses and climate. A common estimate is 30–35 ml per kilogram of body weight, plus replacement for exercise and heat.",
      "The eight-glasses rule has no strong evidence behind it. Large studies find wide individual variation, and much of the daily total comes from food — fruit, vegetables, soup, yoghurt and even rice.",
      "Thirst and urine colour are decent guides for healthy adults. Pale straw is the target; dark yellow after the first morning void suggests you are behind.",
    ],
    how: [
      "Base: 33 ml per kg of body weight.",
      "Add about 350 ml per 30 minutes of exercise, scaled by climate.",
      "Spread the total across waking hours rather than drinking it all at once.",
    ],
    faqs: [
      {
        q: "Does coffee dehydrate you?",
        a: "Not meaningfully at normal intakes. Caffeine has a mild diuretic effect that is largely offset by the water in the drink.",
      },
      {
        q: "Can I drink too much water?",
        a: "Yes. Several litres within a few hours can dilute blood sodium (hyponatraemia), which is dangerous. Spread intake out.",
      },
      {
        q: "Does drinking more help weight loss?",
        a: "A glass before meals can reduce intake slightly. Water itself does not raise metabolism in a meaningful way.",
      },
      {
        q: "What counts as fluid?",
        a: "Water, tea, coffee, milk and soup all count. Alcohol is a poor hydrator; sugary drinks add calories.",
      },
    ],
    offer: "water-guide",
    offerLine: "A printed guide about household water supply and storage, sold by a third party. Optional and unrelated to your daily intake.",
  },
  {
    slug: "electrolyte-balance",
    category: "fasting-keto",
    name: "Electrolyte Balance Calculator",
    tab: "Electrolytes",
    icon: "zap",
    hook: "Sodium, potassium and magnesium — the fix for keto flu and long fasts.",
    summary:
      "Estimate daily sodium, potassium and magnesium needs for low-carb eating, fasting and sweaty training.",
    keywords: ["electrolyte calculator", "sodium potassium magnesium", "keto electrolytes", "fasting electrolytes"],
    fields: [
      weightKg(80),
      {
        kind: "select",
        key: "diet",
        label: "Diet style",
        options: [
          { value: "standard", label: "Standard mixed diet" },
          { value: "lowcarb", label: "Low-carb / keto" },
          { value: "fasting", label: "Fasting 16–24 hours" },
        ],
        defaultValue: "lowcarb",
      },
      {
        kind: "select",
        key: "sweat",
        label: "Sweat level",
        options: [
          { value: "low", label: "Low — desk work, cool climate" },
          { value: "normal", label: "Normal — some walking, moderate climate" },
          { value: "high", label: "High — training daily or hot climate" },
        ],
        defaultValue: "normal",
      },
    ],
    compute: (v) => {
      const kg = num(v, "weight", 80);
      const diet = str(v, "diet", "lowcarb");
      const sweat = str(v, "sweat", "normal");
      const sodiumBase = diet === "fasting" ? 3000 : diet === "lowcarb" ? 3000 : 2300;
      const sweatAdd = { low: 0, normal: 500, high: 1500 }[sweat] ?? 500;
      const sodium = sodiumBase + sweatAdd;
      const potassium = Math.round(kg * (diet === "standard" ? 40 : 45));
      const magnesium = diet === "fasting" ? 400 : 350;
      return {
        primary: { label: "Sodium", value: r0(sodium), hint: `mg a day · about ${r1(sodium / 2.3 / 1000)} tsp of salt` },
        secondary: [
          { label: "Potassium", value: `${r0(potassium)} mg` },
          { label: "Magnesium", value: `${r0(magnesium)} mg` },
          { label: "Water", value: `${r1(kg * 0.035)} L` },
        ],
        rows: [
          { label: "Sodium", value: `${r0(sodium)} mg`, note: "≈ 1 tsp salt per 2,300 mg sodium" },
          { label: "Potassium", value: `${r0(potassium)} mg`, note: "Leafy greens, avocado, beans, potatoes" },
          { label: "Magnesium", value: `${r0(magnesium)} mg`, note: "Nuts, seeds, cocoa, whole grains" },
          { label: "Sodium per litre of water", value: `${r0(sodium / (kg * 0.035))} mg/L` },
        ],
        band: {
          tone: sodium > 5000 ? "watch" : "good",
          title: sodium > 5000 ? "A high sodium target" : "A standard low-carb electrolyte plan",
          detail:
            "Low-carb diets and fasting flush sodium and water. Headache, fatigue, dizziness and cramps in the first week are usually sodium, not a lack of willpower. Salt food to taste and add a potassium-rich vegetable.",
        },
        note: "People with hypertension, heart failure or kidney disease should not increase sodium without medical advice. This is a general estimate, not a prescription.",
      };
    },
    what: [
      "Electrolytes are minerals that carry an electrical charge: mainly sodium, potassium, magnesium and calcium. They set water balance, nerve signals and muscle contraction.",
      "When carbohydrate intake drops, insulin falls and the kidneys excrete more sodium and water. That is why low-carb diets produce a fast 1–3 kg weight drop and why some people feel awful in the first week. Replacing sodium, and eating potassium-rich food, fixes most cases.",
      "Sweat losses vary enormously — from 0.5 to 2 litres an hour in heat. Weighing yourself before and after a session is the most reliable way to estimate your own sweat rate.",
    ],
    how: [
      "Start sodium from diet style: 2,300 mg standard, 3,000 mg low-carb or fasting.",
      "Add 500–1,500 mg for sweat level.",
      "Set potassium near 40–45 mg/kg and magnesium at 350–400 mg.",
    ],
    faqs: [
      {
        q: "How much salt is 3,000 mg of sodium?",
        a: "About 7.5 g of salt, or roughly 1.3 teaspoons. Salt is about 40% sodium by weight.",
      },
      {
        q: "Do electrolyte drinks break a fast?",
        a: "Plain sodium, potassium and magnesium salts with no calories do not. Sweetened sports drinks do.",
      },
      {
        q: "Can I get potassium from food?",
        a: "Yes, and it is preferable: avocado, spinach, beans, potatoes, bananas and tomatoes are all high in potassium.",
      },
      {
        q: "Are electrolyte supplements necessary?",
        a: "Not for most people on a mixed diet. They help during the first week of keto, long fasts, and heavy sweating.",
      },
    ],
    offer: "water-guide",
    offerLine: "A published guide about household water and storage, sold by a third party. Optional reading on hydration.",
  },
  {
    slug: "refeed-day-calories",
    category: "fasting-keto",
    name: "Refeed Day Calculator",
    tab: "Refeed day",
    icon: "refresh-cw",
    hook: "A planned high-carb day that protects training without erasing the week.",
    summary:
      "Plan a refeed day inside a weekly calorie budget, with carbohydrate and protein targets for the day.",
    keywords: ["refeed day calculator", "carb refeed", "diet break calories", "refeed macros"],
    fields: [
      { kind: "number", key: "tdee", label: "Maintenance calories", unit: "kcal", min: 1400, max: 5000, step: 50, defaultValue: 2400 },
      weightKg(80),
      {
        kind: "select",
        key: "deficit",
        label: "Normal deficit on other days",
        options: [
          { value: "20", label: "20%" },
          { value: "25", label: "25%" },
          { value: "30", label: "30%" },
        ],
        defaultValue: "20",
      },
      {
        kind: "select",
        key: "length",
        label: "Refeed length",
        options: [
          { value: "1", label: "1 day" },
          { value: "2", label: "2 days" },
        ],
        defaultValue: "1",
      },
    ],
    compute: (v) => {
      const tdee = clamp(num(v, "tdee", 2400), 1200, 6000);
      const kg = num(v, "weight", 80);
      const deficit = Number(str(v, "deficit", "20")) / 100;
      const days = Number(str(v, "length", "1"));
      const normal = tdee * (1 - deficit);
      const weeklyBudget = normal * (7 - days) + tdee * days * 1.1;
      const refeed = (weeklyBudget - normal * (7 - days)) / days;
      const protein = kg * 2;
      const fat = kg * 0.7;
      const carbs = (refeed - protein * 4 - fat * 9) / 4;
      const weeklyAvg = weeklyBudget / 7;
      return {
        primary: { label: "Refeed calories", value: r0(refeed), hint: `kcal for ${days} day${days > 1 ? "s" : ""} · about ${r0((refeed / tdee - 1) * 100)}% above maintenance` },
        secondary: [
          { label: "Carbs", value: `${r0(carbs)} g` },
          { label: "Protein", value: `${r0(protein)} g` },
          { label: "Fat", value: `${r0(fat)} g` },
        ],
        rows: [
          { label: "Normal day", value: `${r0(normal)} kcal`, note: `${deficit * 100}% below maintenance` },
          { label: "Weekly average", value: `${r0(weeklyAvg)} kcal`, note: "Still below maintenance" },
          { label: "Carbs on refeed", value: `${r0(carbs)} g`, note: `${r1(carbs / kg)} g/kg` },
          { label: "Weight change", value: "Expect +0.5–1.5 kg on the morning after", note: "Water and glycogen, not fat" },
        ],
        band: {
          tone: refeed > tdee * 1.35 ? "watch" : "good",
          title: refeed > tdee * 1.35 ? "That refeed is large" : "A controlled refeed",
          detail:
            "A refeed raises carbohydrate while keeping fat low, so the extra calories go to glycogen. It works best on a training day, and it should not become a weekly binge.",
        },
        note: "Refeed days add time to a diet. They help adherence and training quality, not the weekly energy deficit.",
      };
    },
    what: [
      "A refeed day is a planned increase in calories — mostly carbohydrate — inside an otherwise consistent diet. It is usually placed on a heavy training day and scheduled one to two weeks apart.",
      "The point is physiological and psychological. Glycogen refills, training performance recovers, leptin and thyroid signalling improve slightly, and the plan feels survivable. The weekly calorie budget still decides fat loss.",
      "A refeed is not a cheat day. Cheat days usually add fat and calories without control; a refeed raises carbs, keeps protein high and fat low, and stays within a planned weekly total.",
    ],
    how: [
      "Set maintenance and your usual deficit.",
      "Hold the weekly calorie budget by trimming the other days slightly.",
      "Give the extra calories to carbohydrate, keep protein at 2 g/kg and fat near 0.7 g/kg.",
    ],
    faqs: [
      {
        q: "How often should I refeed?",
        a: "Every 1–2 weeks for most people, more often when lean and training hard, less often when new to dieting.",
      },
      {
        q: "Will a refeed stop fat loss?",
        a: "Not if the weekly average stays in a deficit. The scale may jump 1 kg from water, then settle.",
      },
      {
        q: "What should I eat on a refeed?",
        a: "Rice, potatoes, bread, fruit and other low-fat carbohydrate sources. Keep fat low so the calories go to glycogen rather than fat storage.",
      },
      {
        q: "Is a diet break the same thing?",
        a: "No. A diet break is a week or more at maintenance; a refeed is one or two higher-carb days.",
      },
    ],
    offer: "shedplans",
    offerLine: "A custom meal plan sold by a third party. Optional; a refeed is a calendar decision as much as a food one.",
  },
  {
    slug: "fiber-target",
    category: "fasting-keto",
    name: "Daily Fiber Calculator",
    tab: "Fibre",
    icon: "wheat",
    hook: "The one number most diets miss — and how to reach it without bloating.",
    summary:
      "Calculate a daily fibre target from calories, age and sex, with food-based ways to reach it gradually.",
    keywords: ["fiber calculator", "how much fiber per day", "daily fiber target", "soluble insoluble fiber"],
    fields: [
      sex(),
      age(),
      { kind: "number", key: "calories", label: "Daily calories", unit: "kcal", min: 1200, max: 5000, step: 50, defaultValue: 2000 },
    ],
    compute: (v) => {
      const male = str(v, "sex", "male") === "male";
      const years = clamp(num(v, "age", 35), 14, 100);
      const cal = clamp(num(v, "calories", 2000), 1000, 6000);
      const perKcal = (cal / 1000) * 14;
      const base = years > 50 ? (male ? 30 : 21) : male ? 38 : 25;
      const target = Math.max(perKcal, 20);
      const upper = Math.max(target, base);
      return {
        primary: { label: "Daily fibre", value: `${r0(target)}–${r0(upper)} g`, hint: `g a day · 14 g per 1,000 kcal, with age-based minimum` },
        secondary: [
          { label: "Per meal (3)", value: `${r0(target / 3)} g` },
          { label: "Soluble target", value: `${r0(target * 0.3)} g` },
          { label: "Water needed", value: "2–3 L", note: "Fibre without fluid causes constipation" },
        ],
        rows: [
          { label: "Calorie-based target", value: `${r0(perKcal)} g`, note: "14 g per 1,000 kcal" },
          { label: "Age/sex minimum", value: `${r0(base)} g` },
          { label: "Practical target", value: `${r0(target)}–${r0(upper)} g` },
          { label: "Food equivalent", value: `${r0(target / 7)} cups of beans or lentils`, note: "≈ 7 g fibre per half cup" },
        ],
        band: {
          tone: "good",
          title: "Most adults eat about half this",
          detail:
            "Average intake in Western countries is 15–17 g a day. Increase by 5 g a week rather than all at once, and add fluid, to avoid gas and bloating.",
        },
        note: "Fibre counts differ between labels and databases. Aim for the range, not an exact gram.",
      };
    },
    what: [
      "Fibre is the part of plant food that resists digestion. It feeds gut bacteria, slows glucose absorption, lowers LDL cholesterol and keeps bowel movements regular.",
      "The standard target is 14 g per 1,000 kcal, which lands near 25 g for women and 38 g for men on typical intakes. After 50, needs fall slightly as intake usually falls too.",
      "Most people eat about half of that. The gap matters: low fibre is linked to higher risk of heart disease, type 2 diabetes and colon cancer. The fix is beans, lentils, oats, whole grains, fruit, vegetables, nuts and seeds — not a supplement alone.",
    ],
    how: [
      "Multiply daily calories by 14 and divide by 1,000.",
      "Take the higher of that and the age/sex minimum.",
      "Split it across meals and increase gradually with fluid.",
    ],
    faqs: [
      {
        q: "Can I get fibre on keto?",
        a: "Yes — leafy greens, avocado, chia, flax, broccoli and almonds are low in net carbs and high in fibre.",
      },
      {
        q: "Does fibre make me bloated?",
        a: "Sudden increases do. Raise intake by about 5 g a week and drink enough fluid; the gut adapts in two to four weeks.",
      },
      {
        q: "Are fibre supplements enough?",
        a: "They help but lack the vitamins, minerals and polyphenols in whole plant foods. Use them to fill a gap, not as the base.",
      },
      {
        q: "Soluble or insoluble?",
        a: "Both matter. Soluble fibre (oats, beans, apples) lowers cholesterol and blunts glucose; insoluble (wheat bran, vegetables) adds bulk.",
      },
    ],
    offer: "garden-kit",
    offerLine: "A herb seed kit sold by a third party. Optional; beans and oats are cheaper fibre.",
  },
  {
    slug: "sugar-limit",
    category: "fasting-keto",
    name: "Added Sugar Limit Calculator",
    tab: "Sugar limit",
    icon: "candy",
    hook: "How many grams of added sugar fit in your day — and what that looks like.",
    summary:
      "Set an added-sugar limit from AHA and WHO guidance, as grams, teaspoons and a share of your calories.",
    keywords: ["added sugar limit", "how much sugar per day", "sugar calculator", "aha sugar recommendation"],
    fields: [
      sex(),
      { kind: "number", key: "calories", label: "Daily calories", unit: "kcal", min: 1200, max: 5000, step: 50, defaultValue: 2000 },
      {
        kind: "select",
        key: "goal",
        label: "Guideline",
        options: [
          { value: "aha", label: "AHA — strict (women 25 g / men 36 g)" },
          { value: "who10", label: "WHO — under 10% of calories" },
          { value: "who5", label: "WHO — under 5% of calories" },
        ],
        defaultValue: "aha",
      },
    ],
    compute: (v) => {
      const male = str(v, "sex", "male") === "male";
      const cal = clamp(num(v, "calories", 2000), 1000, 6000);
      const goal = str(v, "goal", "aha");
      const aha = male ? 36 : 25;
      const who10 = (cal * 0.1) / 4;
      const who5 = (cal * 0.05) / 4;
      const limit = goal === "aha" ? Math.min(aha, who10) : goal === "who5" ? who5 : who10;
      return {
        primary: { label: "Added sugar limit", value: r0(limit), hint: `g a day · about ${r1(limit / 4)} teaspoons` },
        secondary: [
          { label: "AHA guideline", value: `${aha} g` },
          { label: "10% of calories", value: `${r0(who10)} g` },
          { label: "5% of calories", value: `${r0(who5)} g` },
        ],
        bars: [
          { label: "5% (ideal)", value: `${r0(who5)} g`, ratio: who5 / who10 },
          { label: "10% (limit)", value: `${r0(who10)} g`, ratio: 1 },
          { label: "AHA", value: `${aha} g`, ratio: aha / who10 },
        ],
        rows: [
          { label: "Grams", value: `${r0(limit)} g` },
          { label: "Teaspoons", value: `${r1(limit / 4)} tsp`, note: "4 g per level teaspoon" },
          { label: "Share of calories", value: `${r1((limit * 4 * 100) / cal)}%` },
          { label: "One 330 ml cola", value: "≈ 35 g", note: "Close to a full day for many adults" },
        ],
        band: {
          tone: "good",
          title: "Added sugar, not total sugar",
          detail:
            "Fruit and milk contain sugar with fibre, water and protein. The limit applies to sugar added in processing — syrups, juice concentrates, honey and cane sugar all count.",
        },
        note: "The AHA limits are for adults. Children should stay under 25 g, and under 6 g before age two.",
      };
    },
    what: [
      "Added sugar is sugar put into food during processing or preparation: in soft drinks, baked goods, sauces, flavoured yoghurt, cereal and coffee. Whole fruit and plain milk are not counted, because their sugar comes packaged with fibre, water and protein.",
      "The American Heart Association recommends no more than 25 g a day for women and 36 g for men. WHO suggests keeping free sugars under 10% of calories, with additional benefit under 5%.",
      "Sugar itself is not uniquely fattening, but liquid sugar is easy to overconsume and adds calories with little satiety. A single sweetened drink can use a full day's allowance.",
    ],
    how: [
      "Take your calorie intake and the guideline you want to follow.",
      "Convert calories to grams at 4 kcal per gram, or use the AHA fixed limits.",
      "Divide by four for teaspoons to make labels easier to picture.",
    ],
    faqs: [
      {
        q: "Does honey count as added sugar?",
        a: "Yes for these guidelines. Honey, maple syrup, agave and fruit juice concentrate all count as free or added sugar.",
      },
      {
        q: "Is sugar from fruit a problem?",
        a: "Whole fruit is not. It comes with fibre and water, and studies link fruit intake to better health outcomes, not worse.",
      },
      {
        q: "What about artificial sweeteners?",
        a: "They do not count as added sugar. Evidence on long-term effects is mixed; they are generally useful as a short-term swap for sugary drinks.",
      },
      {
        q: "How do I read added sugar on a label?",
        a: "In the US, the 'added sugars' line gives it directly. Elsewhere, look for sugar, syrup, dextrose, maltose and juice concentrate in the ingredients.",
      },
    ],
    offer: "gluco6",
    offerLine: "A blood-sugar support capsule sold by a third party. Optional; reducing liquid sugar does more than any supplement.",
  },
];
