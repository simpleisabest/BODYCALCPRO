import type { BlogPost } from "./types";

/**
 * BodyCalcPro blog — six launch guides in the NerdWallet/Healthline shape:
 * a three-line verdict, a comparison table with the assumptions printed, and a
 * direct link into the calculator that answers the reader's next question.
 * Every figure is either a published equation or a threshold from WHO, ADA, ACE,
 * ACSM or NICE; nothing here is an invented statistic.
 */
import { extra20261216 } from "./extra-2026-12-16";
import { proteinPerMeal } from "./extra-2026-12-17";
import { sleepDebtWeekend, bmiAsianCutoffs, a1cEagMath } from "./extra-2026-12-18";
import { fiberTargetFourteen, alcoholBedtimeSleep, caffeineCutoffArithmetic } from "./extra-2026-12-19";
import { zone2HeartRateKarvonen } from "./extra-2026-12-20";

export const posts: BlogPost[] = [
  zone2HeartRateKarvonen,
  ...extra20261216,
  proteinPerMeal,
  sleepDebtWeekend,
  bmiAsianCutoffs,
  a1cEagMath,
  fiberTargetFourteen,
  alcoholBedtimeSleep,
  caffeineCutoffArithmetic,
{
  "slug": "sixteen-eight-window-arithmetic",
  "title": "16:8 fasting is a schedule, not a diet — the arithmetic of the eating window",
  "description": "Most of what 16:8 changes is when you eat, not what. Here is what an eight-hour window does to meal size, protein per meal and the calories that quietly disappear.",
  "lede": "An eight-hour window does not burn fat by itself. It removes two eating occasions, and occasions are where most unplanned calories live.",
  "verdict": [
    "16:8 removes roughly one to two eating occasions a day; if those occasions held 400–600 kcal, the deficit explains the early weight change without any metabolic effect.",
    "Protein needs do not shrink with the window — three meals of 30–40 g are harder to fit than four, so plan protein first.",
    "The window is only useful if it is sustainable; a schedule that costs you sleep or makes you overeat at the last meal is worse than no schedule."
  ],
  "category": "Fasting",
  "published": "2026-12-15",
  "updated": "2026-12-15",
  "readingMinutes": 8,
  "keywords": [
    "16:8 fasting calculator",
    "intermittent fasting window",
    "how many calories in eating window",
    "protein per meal fasting"
  ],
  "body": [
    {
      "kind": "p",
      "text": "Sixteen hours without eating, eight with. The number sounds like a metabolic switch. In practice it is a subtraction problem: two eating occasions leave the day, and with them whatever those occasions usually carried."
    },
    {
      "kind": "h2",
      "text": "What actually leaves the day"
    },
    {
      "kind": "table",
      "head": [
        "Eating pattern",
        "Occasions",
        "Typical intake",
        "What 16:8 removes"
      ],
      "rows": [
        [
          "Three meals + two snacks",
          "5",
          "2,450 kcal",
          "Breakfast and the evening snack"
        ],
        [
          "Three meals, no snacks",
          "3",
          "2,100 kcal",
          "Breakfast, or the evening meal"
        ],
        [
          "Two meals + one snack",
          "3",
          "1,800 kcal",
          "One occasion, often the snack"
        ],
        [
          "Grazer, 5–6 small meals",
          "6",
          "2,300 kcal",
          "Two occasions"
        ]
      ],
      "caption": "Intake figures are illustrative for an adult maintaining roughly 2,300–2,500 kcal; the point is which occasions disappear, not the exact number.",
      "note": "If the remaining meals grow to compensate, the deficit disappears. That is the most common reason 16:8 stops working after six weeks."
    },
    {
      "kind": "calc",
      "slug": "fasting-16-8",
      "label": "Map your own window and meals",
      "note": "Enter the times you actually eat, not the ones you intend."
    },
    {
      "kind": "h2",
      "text": "The protein problem"
    },
    {
      "kind": "p",
      "text": "Protein is the nutrient most likely to fall short when the number of meals falls. A common target is 1.6 g per kg of body weight for someone training; at 75 kg that is 120 g. Across three meals that is 40 g each, which is a substantial portion of meat, fish, eggs or dairy at every sitting."
    },
    {
      "kind": "table",
      "head": [
        "Body weight",
        "Protein target (1.6 g/kg)",
        "Across 2 meals",
        "Across 3 meals"
      ],
      "rows": [
        [
          "60 kg",
          "96 g",
          "48 g per meal",
          "32 g per meal"
        ],
        [
          "75 kg",
          "120 g",
          "60 g per meal",
          "40 g per meal"
        ],
        [
          "90 kg",
          "144 g",
          "72 g per meal",
          "48 g per meal"
        ]
      ],
      "caption": "Targets are for physically active adults; people with kidney conditions should follow clinical advice instead.",
      "note": "Two meals of 60–72 g protein are achievable but require planning: a palm-sized portion of meat is roughly 25–30 g."
    },
    {
      "kind": "callout",
      "label": "Build the window around protein, not around time",
      "text": "Decide the two or three meals first, put protein in each, then set the clock so the meals fit. The reverse order produces a window full of coffee and toast."
    },
    {
      "kind": "h2",
      "text": "What the window does to the last meal"
    },
    {
      "kind": "p",
      "text": "The meal at the end of the window carries a predictable risk: it becomes the day's catch-up. Hunger accumulated over eight hours arrives at once, and the last meal grows by the amount the first one lost. The result is the same intake in fewer sittings — which is fine for adherence, and useless for a deficit."
    },
    {
      "kind": "ul",
      "items": [
        "**Plan the last meal before you are hungry.** Decide it in the morning, not at 7pm.",
        "**Keep it slower than the first.** Twenty minutes minimum; satiety lags intake.",
        "**Do not drink the deficit.** Calories in a glass are the fastest way to erase the arithmetic.",
        "**Protect sleep.** A very late last meal pushes bedtime and shortens sleep, which raises appetite the next day."
      ]
    },
    {
      "kind": "calc",
      "slug": "calorie-deficit",
      "label": "Check the deficit the window creates",
      "note": "If the number is zero, the window changed nothing but the schedule."
    },
    {
      "kind": "h2",
      "text": "Who should not use it"
    },
    {
      "kind": "p",
      "text": "Anyone pregnant or breastfeeding, anyone with a history of an eating disorder, people on insulin or sulfonylureas, and people with type 1 diabetes should not start a fasting schedule without clinical guidance. The same applies to anyone whose work involves operating machinery on a schedule that cannot move."
    },
    {
      "kind": "table",
      "head": [
        "Situation",
        "Risk",
        "Better option"
      ],
      "rows": [
        [
          "On insulin or a sulfonylurea",
          "Hypoglycaemia",
          "Adjust medication first, with a clinician"
        ],
        [
          "History of disordered eating",
          "Restriction can escalate",
          "Regular meals; no fasting windows"
        ],
        [
          "Pregnancy or breastfeeding",
          "Higher energy needs",
          "No fasting schedule"
        ],
        [
          "Shift work with rotating hours",
          "Window drifts, sleep suffers",
          "Fixed meal times rather than a fixed window"
        ],
        [
          "High training volume",
          "Protein and energy shortfall",
          "Shorter fast (12–14 h) or none"
        ]
      ],
      "caption": "This is general information, not medical advice. Medication timing is a clinical decision."
    },
    {
      "kind": "calc",
      "slug": "protein-intake",
      "label": "Set the protein number first",
      "note": "Then divide it across the meals the window allows."
    },
    {
      "kind": "h2",
      "text": "The honest summary"
    },
    {
      "kind": "p",
      "text": "If your day currently contains breakfast you do not want, an 11am snack you do not remember, and a late evening raid on the cupboard, 16:8 removes three occasions and asks nothing else of you. That is a real benefit and it is not metabolic magic."
    },
    {
      "kind": "p",
      "text": "If your day already has three planned meals and no snacks, the window mostly renames lunch. In that case the thing to change is the content of the meals, not the clock — and a fasting schedule will produce a few weeks of water-weight change and then nothing."
    },
    {
      "kind": "faq",
      "items": [
        {
          "q": "Does 16:8 boost metabolism?",
          "a": "The evidence for a meaningful metabolic advantage over the same intake spread differently is weak. Most of the early weight change is reduced intake and water, not a faster metabolism."
        },
        {
          "q": "Can I drink coffee during the fast?",
          "a": "Plain coffee and tea are fine for most people. Milk, sugar and cream break the fast in the sense that matters — calories."
        },
        {
          "q": "Is a longer fast better?",
          "a": "Longer is not automatically better, and it raises the risk of overeating at the first meal and of poor sleep. Eight hours is a starting point, not a target to beat."
        },
        {
          "q": "What if I train in the morning?",
          "a": "Training fasted is tolerable for easy sessions; hard sessions usually go better with some carbohydrate beforehand. Shift the window rather than train hungry."
        },
        {
          "q": "How long before I see a change?",
          "a": "Water weight moves in the first week. Fat change tracks the deficit — roughly 500 kcal a day is about half a kilogram a week, whatever the schedule."
        }
      ]
    }
  ]
},
  {
    slug: "calorie-deficit-size",
    title: "How big a calorie deficit should you actually run?",
    description:
      "A 500-calorie deficit is a rule of thumb, not a prescription. What 250, 500, 750 and 1,000 kcal deficits do to weekly weight, hunger and muscle.",
    lede: "The size of the deficit decides how fast the scale moves and how much of that loss is muscle. Pick it deliberately.",
    verdict: [
      "Aim for 0.5–1% of body weight lost per week; that is roughly a 500–750 kcal daily deficit for most people.",
      "Suits anyone lifting or dieting for more than two months: small deficits protect muscle better than aggressive ones.",
      "At 7,700 kcal per kilogram of fat, a 500 kcal deficit is about 0.45 kg a week — and a 1,000 kcal deficit is not twice as good, just twice as hard.",
    ],
    category: "Calories",
    published: "2026-12-13",
    updated: "2026-12-13",
    readingMinutes: 8,
    keywords: [
      "calorie deficit",
      "how many calories to lose weight",
      "500 calorie deficit",
      "weight loss rate",
      "calorie deficit calculator",
    ],
    body: [
      {
        kind: "p",
        text: "Almost every diet article starts with \"cut 500 calories a day and lose a pound a week.\" The number is not wrong, but it is not a target either — it is one point on a curve. A deficit that is too small stalls, one that is too large takes muscle with it, and the point where that flips depends on how much you weigh, how much you lift, and how long you plan to diet.",
      },
      {
        kind: "p",
        text: "Here is the arithmetic first, then the table that turns it into a decision.",
      },
      { kind: "h2", text: "The three numbers behind every weight-loss plan" },
      {
        kind: "ol",
        items: [
          "**Resting energy (BMR).** Mifflin-St Jeor: 10 × weight in kg + 6.25 × height in cm − 5 × age + 5 for men, − 161 for women.",
          "**Daily burn (TDEE).** BMR × an activity factor between 1.2 (desk-bound) and 1.725 (hard training most days).",
          "**The deficit.** TDEE minus intake. Only this gap moves the scale; meal timing, food choice and supplements do not change it.",
        ],
      },
      {
        kind: "p",
        text: "One kilogram of body fat stores roughly 7,700 kcal. So a 500 kcal daily deficit is 3,500 kcal a week, or 0.45 kg. If you weigh 90 kg, that is 0.5% of body weight a week — right in the band the evidence supports. If you weigh 55 kg, the same 500 kcal is 0.8% and already fast.",
      },
      {
        kind: "table",
        head: ["Daily deficit", "Fat lost / week", "What it feels like", "Best for"],
        rows: [
          ["250 kcal", "≈ 0.23 kg", "Barely noticeable; scale noise can hide it", "Slow recomposition, people near their goal weight"],
          ["500 kcal", "≈ 0.45 kg", "Manageable hunger, stable training", "The default for most diets"],
          ["750 kcal", "≈ 0.68 kg", "Hungrier evenings, strength may dip", "A deadline, with high protein and lifting"],
          ["1,000 kcal", "≈ 0.91 kg", "Poor sleep, low energy, muscle risk", "Short blocks under supervision, not months"],
        ],
        note: "Assumes 7,700 kcal per kg of fat and an unchanged TDEE. Adaptive thermogenesis lowers TDEE as you lose weight, so weekly loss slows even if intake stays identical.",
      },
      {
        kind: "callout",
        label: "Why 1,000 is not twice as good as 500",
        text: "Aggressive deficits raise cortisol and appetite, cut spontaneous movement (the largest variable part of TDEE) and make lean mass the easiest fuel to reach. The result is a faster first three weeks and a slower year.",
      },
      { kind: "h2", text: "Run your own numbers" },
      {
        kind: "p",
        text: "Two calculators settle the plan in about a minute: the deficit calculator shows the weekly rate for a given intake, and the TDEE calculator gives the burn figure the deficit is measured against. Use the same activity factor in both — that is the single input people change to make the maths work, and it is the one that makes the plan fail.",
      },
      { kind: "calc", slug: "calorie-deficit", label: "Set a deficit and see the weekly rate" },
      { kind: "calc", slug: "tdee", label: "Get the TDEE the deficit comes from" },
      { kind: "h2", text: "What to change when the scale stops" },
      {
        kind: "ul",
        items: [
          "**Check the trend, not the day.** Weigh daily and compare seven-day averages; water shifts 1–2 kg in either direction.",
          "**Hold protein at 1.6–2.2 g per kg** of body weight. It is the input that most reliably protects muscle in a deficit.",
          "**Cut 100–150 kcal, not 400.** After a stall, a small trim plus a re-measured TDEE beats a new crash diet.",
          "**Keep lifting.** Two sessions a week at the same loads tells the body the muscle is still being used.",
        ],
      },
      { kind: "h2", text: "Where a meal plan helps, and where it does not" },
      {
        kind: "p",
        text: "The hard part of a deficit is not the arithmetic — it is repeating the same decision three times a day for months. A structured plan removes that decision. It does not change the equation, and no plan can promise a rate of loss; check any publisher's claims against your own TDEE.",
      },
      {
        kind: "offer",
        id: "shedplans",
        line: "A published custom meal-plan service that builds a low-carb plan around your numbers. Digital product, delivered by the publisher — read their refund terms before buying.",
      },
      { kind: "h2", text: "The short version" },
      {
        kind: "p",
        text: "Take your TDEE, subtract 500 kcal, keep protein high, lift twice a week, and re-check the TDEE every 4–5 kg. That is the whole method; everything else is adherence.",
      },
      {
        kind: "faq",
        items: [
          {
            q: "Is a 1,200-calorie diet safe for everyone?",
            a: "No. 1,200 kcal sits below the resting requirement of most adults, and very low intakes make nutrient and muscle loss likely without supervision. It is a clinical starting point for some people, not a general default.",
          },
          {
            q: "Why did I lose 2 kg in the first week?",
            a: "Glycogen and the water bound to it. Each gram of stored glycogen holds roughly 3 g of water, so the first week is mostly water, not fat.",
          },
          {
            q: "Can I lose weight without counting calories?",
            a: "Yes, if the food pattern reliably lowers intake — more protein and fibre, fewer liquid calories. Counting is a measuring tool, not a requirement.",
          },
          {
            q: "Does a bigger deficit burn more fat per week?",
            a: "It burns more in the short term. Over months the gap narrows because TDEE falls and adherence drops, and lean mass loss rises.",
          },
        ],
      },
    ],
  },
  {
    slug: "tdee-vs-bmr",
    title: "TDEE vs BMR: which number should you eat against?",
    description:
      "BMR is what your body burns at rest; TDEE is that plus everything you do. The gap is usually 20–60%, which is why eating at your BMR stalls a diet. Worked example inside.",
    lede: "One number describes a body lying still. The other describes your actual day. Eating against the wrong one is the most common diet error.",
    verdict: [
      "Eat against TDEE, not BMR. TDEE is BMR multiplied by an activity factor of 1.2 to 1.725.",
      "For anyone training three or more times a week, or walking a lot at work — the gap is too large to ignore.",
      "For an 80 kg, 178 cm, 35-year-old man the two figures are about 1,743 and 2,700 kcal: a 950 kcal difference.",
    ],
    category: "Calories",
    published: "2026-12-13",
    updated: "2026-12-13",
    readingMinutes: 7,
    keywords: ["tdee vs bmr", "basal metabolic rate", "total daily energy expenditure", "activity multiplier", "how many calories should I eat"],
    body: [
      {
        kind: "p",
        text: "BMR is the energy a body needs to stay alive at complete rest: breathing, circulation, cell repair, brain activity. It is measured in a lab, under a canopy, before breakfast. TDEE is that same body over 24 real hours, including the walk to the station, the stairs, the gym and the fidgeting.",
      },
      {
        kind: "p",
        text: "The difference is not a technicality. Eating at your BMR when your TDEE is 2,700 kcal means a 950 kcal daily deficit you never intended — which explains a lot of \"I'm eating 1,700 and still starving\" weeks.",
      },
      { kind: "h2", text: "Worked example, one body, two numbers" },
      {
        kind: "p",
        text: "Take a man of 80 kg, 178 cm, 35 years old. Mifflin-St Jeor gives 10 × 80 + 6.25 × 178 − 5 × 35 + 5 = **1,743 kcal**. Now multiply by the activity factor that matches his week:",
      },
      {
        kind: "table",
        head: ["Activity factor", "Week it describes", "TDEE for this body"],
        rows: [
          ["1.2", "Desk job, no training", "2,091 kcal"],
          ["1.375", "Light training 1–3 days", "2,396 kcal"],
          ["1.55", "Training 3–5 days", "2,701 kcal"],
          ["1.725", "Hard training 6–7 days, or a physical job", "3,006 kcal"],
        ],
        note: "BMR 1,743 kcal × factor. Harris-Benedict, the older equation, returns a figure about 5% higher for the same person; the difference matters less than picking one and using it consistently.",
      },
      {
        kind: "calc",
        slug: "tdee",
        label: "Get your own TDEE with the activity factor included",
      },
      { kind: "h2", text: "Which BMR equation, and does it matter?" },
      {
        kind: "ul",
        items: [
          "**Mifflin-St Jeor (1990)** is the current default and what this site uses. It is the most accurate of the simple equations for the general population.",
          "**Harris-Benedict (1919, revised 1984)** runs about 5% high on average. Older diet books are built on it, which is one reason their numbers look generous.",
          "**Katch-McArdle** uses lean body mass instead of total weight: 370 + 21.6 × lean kg. It is the better choice when you know your body-fat percentage, especially if you are very muscular or carry a lot of fat.",
        ],
      },
      {
        kind: "p",
        text: "If you have a body-fat number, run both. A 100 kg man at 20% fat has 80 kg of lean mass, and Katch-McArdle returns a lower BMR than Mifflin on the same total weight — because fat is metabolically quiet.",
      },
      {
        kind: "calc",
        slug: "bmr",
        label: "Compare the BMR equations side by side",
      },
      {
        kind: "calc",
        slug: "resting-metabolic-rate",
        label: "Resting metabolic rate, with the lean-mass version",
      },
      { kind: "h2", text: "The activity factor is the weak link" },
      {
        kind: "p",
        text: "Every TDEE error comes from this one input, because people rate themselves by their intentions rather than their week. A useful calibration: pick a factor, eat at that TDEE for two weeks, weigh daily, and compare seven-day averages. If weight is flat, the factor was right. If it fell faster than 1% a week, step the factor down one level.",
      },
      {
        kind: "callout",
        label: "A two-week test beats any equation",
        text: "Equations predict a population; your scale measures you. Two weeks of stable weight at a known intake is a better TDEE estimate than any formula, and it costs nothing.",
      },
      {
        kind: "offer",
        id: "mitolyn",
        line: "A metabolism-support capsule sold through ClickBank. Whatever a supplement claims, TDEE is set by body size and movement — treat this as a product page to read, not a fix for the equation.",
      },
      { kind: "h2", text: "What to do with the number" },
      {
        kind: "p",
        text: "Maintenance is TDEE. Fat loss is TDEE minus 300–750 kcal. Muscle gain is TDEE plus 150–300 kcal. Anything outside those ranges is a bulk, a crash diet or a rounding error — and the calculator will show you which one you are about to run.",
      },
      {
        kind: "faq",
        items: [
          {
            q: "Should I eat my exercise calories back?",
            a: "They are already inside TDEE if you chose the right activity factor. Adding them twice is the second most common cause of a stalled diet.",
          },
          {
            q: "Does metabolism slow with age?",
            a: "BMR falls by roughly 1–2% per decade after 20 in the equations, mostly through lost muscle. Strength training changes that slope more than any supplement.",
          },
          {
            q: "Why is my TDEE estimate higher than what I eat?",
            a: "Because your intake estimate is probably low. Under-reporting of 20–30% is well documented in dietary surveys; the seven-day average test settles it.",
          },
        ],
      },
    ],
  },
  {
    slug: "body-fat-vs-bmi",
    title: "BMI says obese, the tape says fit: reading body fat properly",
    description:
      "BMI cannot tell muscle from fat. The US Navy tape method and waist-to-height ratio can. Here are both formulas, the category bands, and when each measure misleads.",
    lede: "Two numbers describe the same body very differently. Knowing which one to trust is the difference between a useful plan and a panic.",
    verdict: [
      "Use BMI as a first screen, then confirm with a tape measure: waist-to-height under 0.5 and the Navy body-fat estimate.",
      "For lifters, athletes and anyone over 50 — BMI misclassifies often enough to be misleading on its own.",
      "The Navy formula needs three tape measurements (waist, neck, height) and returns a body-fat percentage within a few points of a DEXA scan.",
    ],
    category: "Body composition",
    published: "2026-12-13",
    updated: "2026-12-13",
    readingMinutes: 8,
    keywords: ["bmi vs body fat", "navy body fat formula", "waist to height ratio", "body fat percentage chart", "body fat calculator"],
    body: [
      {
        kind: "p",
        text: "BMI is one division: weight in kilograms divided by height in metres squared. It was designed in the 1830s to describe populations, not people, and it has no idea whether the kilos are muscle, bone or fat. That is why a 95 kg rugby player and a 95 kg sedentary office worker share a BMI of 29 and share almost nothing else.",
      },
      {
        kind: "p",
        text: "It is still worth knowing, because it is the number your doctor and your insurance form use. The fix is not to throw it out — it is to pair it with a measure of where the weight sits.",
      },
      { kind: "h2", text: "The Navy tape formula, in full" },
      {
        kind: "p",
        text: "Measured in inches, at the navel for the waist and just below the larynx for the neck:",
      },
      {
        kind: "ul",
        items: [
          "**Men:** %fat = 495 ÷ (1.0324 − 0.19077 × log₁₀(waist − neck) + 0.15456 × log₁₀(height)) − 450",
          "**Women:** %fat = 495 ÷ (1.29579 − 0.35004 × log₁₀(waist + hip − neck) + 0.22100 × log₁₀(height)) − 450",
        ],
      },
      {
        kind: "p",
        text: "A man with a 36 in waist, a 15 in neck and a height of 70 in lands at 495 ÷ (1.0324 − 0.19077 × log₁₀ 21 + 0.15456 × log₁₀ 70) − 450, which is **about 14.6%**. At 90 kg and 1.73 m the same man has a BMI of 30.1 — the \"obese\" band — while his body fat sits in the fitness range. Both numbers are mathematically correct; only one describes his risk well.",
      },
      {
        kind: "calc",
        slug: "body-fat-navy",
        label: "Run the Navy formula on your own measurements",
      },
      { kind: "h2", text: "The three measures, side by side" },
      {
        kind: "table",
        head: ["Measure", "What it captures", "Cost", "Fails when"],
        rows: [
          ["BMI", "Weight relative to height", "Free, one input", "Muscular builds, older adults with lost muscle, pregnancy"],
          ["Waist-to-height", "Central fat, the part linked to metabolic risk", "Free, one tape", "Very tall or very short frames at the margins"],
          ["Navy body fat", "Estimated fat percentage from circumference", "Free, three tapes", "Neck or waist measured loosely; very lean or very heavy bodies"],
          ["DEXA / BodPod", "Fat mass, lean mass, bone, regional fat", "Paid scan", "Availability and cost, not accuracy"],
        ],
        note: "NICE (2022) recommends waist-to-height alongside BMI, with 0.5 as the action threshold. ACE publishes the body-fat category bands used below.",
      },
      {
        kind: "table",
        head: ["Category", "Men (% fat)", "Women (% fat)"],
        rows: [
          ["Essential", "2–5", "10–13"],
          ["Athletes", "6–13", "14–20"],
          ["Fitness", "14–17", "21–24"],
          ["Average", "18–24", "25–31"],
          ["Obese", "25+", "32+"],
        ],
        note: "American Council on Exercise bands. They describe populations; a single reading within a point of a boundary is not a diagnosis.",
      },
      { kind: "h2", text: "Which one to track" },
      {
        kind: "p",
        text: "Track waist-to-height for health risk, body fat for composition, and BMI only because other people ask for it. Then measure all three the same way, at the same time of day, once a week — technique drift moves the number more than a week of dieting does.",
      },
      {
        kind: "calc",
        slug: "waist-to-height-ratio",
        label: "Check waist-to-height against the 0.5 threshold",
      },
      {
        kind: "calc",
        slug: "bmi",
        label: "Get BMI, and the healthy weight range for your height",
      },
      {
        kind: "calc",
        slug: "waist-to-hip-ratio",
        label: "Waist-to-hip, the older central-fat measure",
      },
      {
        kind: "callout",
        label: "The one-line rule",
        text: "If BMI and the tape disagree, believe the tape for risk and the mirror-plus-lifts for progress.",
      },
      {
        kind: "offer",
        id: "leanbiome",
        line: "A gut-health capsule sold in a multi-bottle bundle through ClickBank. Body-fat change comes from energy balance; read the label against your own medications before considering any supplement.",
      },
      { kind: "h2", text: "What actually moves body fat" },
      {
        kind: "p",
        text: "A deficit for fat loss, protein and resistance training to keep lean mass, and time. Tape measurements every two weeks is the honest feedback loop: a 1 cm waist drop with stable weight is a real result even when BMI has not moved.",
      },
      {
        kind: "faq",
        items: [
          {
            q: "Is BMI useless then?",
            a: "No — it is a fast, free first screen that correlates with risk across populations. It is a poor description of one individual, which is why the tape is the second step.",
          },
          {
            q: "Where exactly do I measure the waist?",
            a: "Men at the navel; women at the narrowest point. Keep the tape level, breathe out normally, and do not pull it tight enough to indent the skin.",
          },
          {
            q: "How accurate is the Navy method?",
            a: "Studies put it within roughly 3–4 percentage points of DEXA for most adults — good enough to track direction and band, not good enough to argue about a single decimal.",
          },
          {
            q: "Why does my body fat read higher in the evening?",
            a: "Hydration and food volume change waist circumference by 1–2 cm. Measure in the morning, before eating, and compare like with like.",
          },
        ],
      },
    ],
  },
  {
    slug: "16-8-fasting-hours",
    title: "16:8 fasting, hour by hour: what is documented and what is not",
    description:
      "A 16-hour fast is mostly a schedule for eating less, not a metabolic switch. What happens at hours 4, 8, 12 and 16, what the evidence supports, and how to keep muscle.",
    lede: "The window is easy to explain and hard to do well. Here is the timeline without the mythology.",
    verdict: [
      "16:8 works for fat loss mainly because a shorter window lowers intake; the fat-loss maths is unchanged.",
      "Suits people who dislike breakfast and can eat enough protein in two meals; poor fit for early trainers and anyone with a history of disordered eating.",
      "Expect hunger to peak around hour 12–14 and fade; glycogen runs low from 12–24 hours, and the human evidence for autophagy timing is still thin.",
    ],
    category: "Fasting",
    published: "2026-12-13",
    updated: "2026-12-13",
    readingMinutes: 7,
    keywords: ["16:8 intermittent fasting", "intermittent fasting hours", "fasting timeline", "16 8 fasting results", "fasting calculator"],
    body: [
      {
        kind: "p",
        text: "Intermittent fasting research is consistent on one point: when calories and protein are matched, 16:8 and a normal eating pattern produce similar fat loss. The advantage is behavioural — a rule that removes a meal also removes the calories in it. That is worth having, as long as you know what the schedule is and is not doing.",
      },
      { kind: "h2", text: "The 16 hours, in stages" },
      {
        kind: "table",
        head: ["Hours since last meal", "What is documented", "What is often claimed"],
        rows: [
          ["0–4", "Digestion and absorption; blood glucose and insulin rise then fall", "—"],
          ["4–8", "Insulin returns to baseline; the body draws on liver glycogen", "—"],
          ["8–12", "Fat oxidation rises as glycogen falls; hunger usually peaks here", "\"Fat burning begins\""],
          ["12–16", "Liver glycogen is low; ketones begin to rise measurably", "\"Autophagy switches on\""],
          ["16–24", "Ketones keep rising; most people report hunger settling", "\"Stem cells reset\""],
        ],
        note: "The left column summarises textbook physiology. Autophagy has been demonstrated in rodents and in human muscle after longer fasts; the exact hour it starts in a person is not established, and no calculator can tell you.",
      },
      {
        kind: "p",
        text: "Two facts make the window practical. First, hunger is partly a habit signal: it arrives at the times you usually eat and fades within 20–30 minutes if you drink water and move. Second, the eating window has to fit the protein target — 1.6 g per kg of body weight — or the fast costs muscle.",
      },
      {
        kind: "calc",
        slug: "fasting-16-8",
        label: "Map a 16:8 window onto your own day",
      },
      { kind: "h2", text: "Making two meals carry the day" },
      {
        kind: "ul",
        items: [
          "**Protein first in both meals.** 40–50 g per meal is realistic for most adults; 30 g is the usual floor for muscle protein synthesis.",
          "**Do not break the fast with a binge.** The first meal sets the day: protein, vegetables, a real carbohydrate portion.",
          "**Train inside the window if you can.** Sessions at the end of the fast are fine for some and miserable for others; lifts usually go better fed.",
          "**Water, black coffee and plain tea do not break the fast.** Anything with calories does, including milk and most \"zero\" creamers.",
        ],
      },
      {
        kind: "calc",
        slug: "protein-intake",
        label: "Work out the protein target your window has to fit",
      },
      {
        kind: "calc",
        slug: "omad-meal-planner",
        label: "Considering one meal a day? Check what it has to cover",
      },
      {
        kind: "callout",
        label: "Who should not run 16:8",
        text: "Anyone pregnant or breastfeeding, anyone with a history of disordered eating, people on insulin or sulfonylureas without medical supervision, and adolescents. Fasting is a schedule, not a treatment.",
      },
      { kind: "h2", text: "Caffeine and the window" },
      {
        kind: "p",
        text: "A 200 mg coffee at 14:00 still leaves about 100 mg in the body at 19:00, because caffeine's half-life is roughly five hours and ranges from three to seven. If sleep is the reason the diet is failing, the coffee timing is a cheaper fix than the fasting window.",
      },
      {
        kind: "calc",
        slug: "caffeine-half-life",
        label: "See when your last coffee is still in the blood",
      },
      {
        kind: "offer",
        id: "teaburn",
        line: "A herbal tea powder marketed for metabolism and sold through ClickBank. It is a supplement, not a fasting aid; the schedule above is what changes energy balance.",
      },
      { kind: "h2", text: "How to judge whether it is working" },
      {
        kind: "p",
        text: "Weigh daily, compare seven-day averages, and measure waist every two weeks. If weekly loss is under 0.2% of body weight for three weeks, the window is not short enough to matter — either tighten the intake or drop the schedule and count calories instead. A fasting window that does not lower intake is just a skipped breakfast.",
      },
      {
        kind: "faq",
        items: [
          {
            q: "Does black coffee break a fast?",
            a: "No — it has essentially no calories. It does raise cortisol and can worsen hunger in some people, and caffeine after mid-afternoon is a sleep problem, not a fasting one.",
          },
          {
            q: "Can I drink zero-calorie sweeteners?",
            a: "Most have no calories and do not meaningfully raise insulin. They may keep sweet cravings going, which is a behaviour question rather than a metabolic one.",
          },
          {
            q: "Will 16:8 slow my metabolism?",
            a: "Not by itself. Metabolic rate falls with weight loss and with very low intake, not with the clock. A 16-hour fast with adequate calories does not trigger \"starvation mode\".",
          },
          {
            q: "Do I need electrolytes?",
            a: "For a 16-hour fast, usually not. Longer fasts and heavy sweating are where sodium, potassium and magnesium start to matter.",
          },
        ],
      },
    ],
  },
  {
    slug: "sleep-cycle-timing",
    title: "Waking up rested is a subtraction problem",
    description:
      "Sleep runs in ~90-minute cycles. Set the alarm to the end of one, not the middle. Bedtime table for a 06:30 wake-up, plus caffeine and light rules.",
    lede: "You cannot choose how fast you fall asleep. You can choose when the alarm lands — and that is most of the difference.",
    verdict: [
      "Sleep in 90-minute cycles and allow about 15 minutes to fall asleep; count back from the alarm, not forward from bedtime.",
      "For anyone waking at a fixed time for work or school and feeling groggy despite \"eight hours\".",
      "A 06:30 alarm means lights out at 22:15, 23:45 or 01:15 — five, four or three cycles.",
    ],
    category: "Sleep",
    published: "2026-12-13",
    updated: "2026-12-13",
    readingMinutes: 6,
    keywords: ["sleep cycle calculator", "what time should I go to bed", "90 minute sleep cycles", "wake up refreshed", "sleep calculator"],
    body: [
      {
        kind: "p",
        text: "Sleep is not a uniform pool of hours. It moves through cycles of roughly 90 minutes — light sleep, deep sleep, then REM — and waking in the middle of deep sleep produces the heavy, disoriented feeling people call \"sleep inertia\". Waking at the end of a cycle, even after fewer total hours, usually feels cleaner.",
      },
      { kind: "h2", text: "Counting back from the alarm" },
      {
        kind: "p",
        text: "Take the wake time, subtract 15 minutes for falling asleep, then subtract 90-minute blocks. For a 06:30 alarm:",
      },
      {
        kind: "table",
        head: ["Cycles", "Time asleep", "Lights out", "How it usually feels"],
        rows: [
          ["6", "9 h 00", "22:15", "Generous; hard to fit on a work night"],
          ["5", "7 h 30", "23:45", "The usual target for adults"],
          ["4", "6 h 00", "01:15", "Workable for one night, not a habit"],
          ["3", "4 h 30", "02:45", "Survival only"],
        ],
        note: "Cycle length varies between about 70 and 110 minutes by person and across the night, so treat these as a good starting grid, not a guarantee. Adjust by 15 minutes after a week of records.",
      },
      {
        kind: "calc",
        slug: "sleep-cycle",
        label: "Get the bedtimes for your own alarm",
      },
      { kind: "h2", text: "The three inputs that decide whether it works" },
      {
        kind: "ul",
        items: [
          "**Light in the morning.** Ten minutes of daylight within an hour of waking anchors the body clock and makes the next bedtime easier.",
          "**Caffeine cut-off.** Half-life around five hours: a 16:00 coffee leaves a quarter of its dose at 02:00.",
          "**A fixed wake time, even after a bad night.** The wake time sets the clock; the bedtime follows it. Sleeping in on Sunday is what makes Monday hard.",
        ],
      },
      {
        kind: "calc",
        slug: "caffeine-half-life",
        label: "Find your caffeine cut-off time",
      },
      {
        kind: "calc",
        slug: "circadian-anchor",
        label: "Set a morning light anchor",
      },
      { kind: "h2", text: "Naps: short or full cycle" },
      {
        kind: "p",
        text: "A 20-minute nap stays in light sleep and clears alertness without inertia. A 90-minute nap completes a cycle and helps after a short night. Anything in between — 40 to 60 minutes — wakes you from deep sleep and is the worst of both.",
      },
      {
        kind: "calc",
        slug: "nap-optimizer",
        label: "Time a nap that ends before deep sleep",
      },
      {
        kind: "callout",
        label: "When to stop optimising",
        text: "Loud snoring, gasping, or daytime sleepiness that survives seven hours in bed are reasons to see a doctor, not to tune a calculator. Sleep apnoea is common and treatable, and no bedtime table fixes it.",
      },
      {
        kind: "offer",
        id: "sleep-hacking",
        line: "A sleep-training program sold through Digistore24, listed at about $113.61 with the publisher's 60-day refund terms. It is educational material, not a diagnosis or treatment for a sleep disorder.",
      },
      { kind: "h2", text: "Seven days of records beat any single night" },
      {
        kind: "p",
        text: "Note bedtime, wake time and a one-word morning rating for a week. Most people find their own cycle length within 5–10 minutes of the 90-minute average, and their real sleep need somewhere between 7 and 8.5 hours. The calculator gives the grid; the week gives the answer.",
      },
      {
        kind: "faq",
        items: [
          {
            q: "Is 6 hours of sleep enough?",
            a: "For most adults, no. Consensus guidance is 7–9 hours, and repeated 6-hour nights accumulate a sleep debt that shows up in attention and glucose handling before it shows up in how you feel.",
          },
          {
            q: "Does the 90-minute rule actually work?",
            a: "It works better than ignoring cycles, because waking from light sleep is easier. It is a heuristic: cycle length varies, and sleep inertia also depends on how much deep sleep you got.",
          },
          {
            q: "Should I go to bed earlier or wake later?",
            a: "Earlier, for most people. A fixed wake time plus morning light moves bedtime earlier on its own; sleeping later tends to push the whole clock back.",
          },
          {
            q: "Why do I wake at 03:00?",
            a: "Often a blood-sugar dip, alcohol, or a temperature problem. Alcohol shortens REM and fragments the second half of the night, which is why a nightcap feels like sleep and is not.",
          },
        ],
      },
    ],
  },
  {
    slug: "a1c-average-glucose",
    title: "A1C is an average — here is the glucose behind it",
    description:
      "The ADAG equation turns A1C into estimated average glucose: eAG = 28.7 × A1C − 46.7. What 5.7, 6.5 and 8.0 mean in mg/dL and mmol/L, and why the average hides the spikes.",
    lede: "One number, four months of red blood cells. It is useful precisely because it cannot be gamed by a good week.",
    verdict: [
      "Convert A1C to average glucose with eAG (mg/dL) = 28.7 × A1C − 46.7, the ADAG study equation.",
      "For anyone handed an A1C result and wondering what it means day to day; 5.7–6.4% is the prediabetes band, 6.5%+ diabetes, per ADA.",
      "A1C 6.0% is an average of about 126 mg/dL (7.0 mmol/L); 8.0% is about 183 mg/dL (10.2 mmol/L).",
    ],
    category: "Blood sugar",
    published: "2026-12-13",
    updated: "2026-12-13",
    readingMinutes: 6,
    keywords: ["a1c to average glucose", "eag calculator", "a1c chart", "prediabetes range", "a1c 6.5 meaning"],
    body: [
      {
        kind: "p",
        text: "Haemoglobin A1C measures the share of red blood cells carrying glucose. Because red cells live about 120 days, the result is a weighted average of the previous two to three months — which is why one careful week does not move it much, and why it is the number clinicians trust.",
      },
      { kind: "h2", text: "The conversion, and the chart" },
      {
        kind: "p",
        text: "The ADAG study (Nathan et al., 2008) established the relationship used worldwide: **eAG (mg/dL) = 28.7 × A1C − 46.7**. To get mmol/L, divide by 18.0.",
      },
      {
        kind: "table",
        head: ["A1C", "eAG (mg/dL)", "eAG (mmol/L)", "ADA category"],
        rows: [
          ["5.0%", "97", "5.4", "Normal"],
          ["5.7%", "117", "6.5", "Prediabetes (lower bound)"],
          ["6.0%", "126", "7.0", "Prediabetes"],
          ["6.4%", "137", "7.6", "Prediabetes (upper bound)"],
          ["6.5%", "140", "7.8", "Diabetes (diagnostic threshold)"],
          ["7.0%", "154", "8.6", "Common treatment target"],
          ["8.0%", "183", "10.2", "Above target"],
          ["9.0%", "212", "11.8", "Above target"],
        ],
        note: "ADA Standards of Care: normal below 5.7%, prediabetes 5.7–6.4%, diabetes 6.5% and above on a standardised assay. The 7% target is for many adults with diabetes, not all — targets are individualised.",
      },
      {
        kind: "calc",
        slug: "a1c-eag",
        label: "Convert your own A1C to average glucose",
      },
      { kind: "h2", text: "Why the average is not the whole story" },
      {
        kind: "p",
        text: "Two people can share an A1C of 6.8%: one flat at 145 mg/dL all day, one at 110 mg/dL with two hours above 200 after dinner. The average is identical, the risk profile is not. That is what a continuous monitor shows and what a single lab test cannot.",
      },
      {
        kind: "ul",
        items: [
          "**Glycaemic load** matters more than glycaemic index alone: carrots have a high index and a trivial load, because a portion contains little carbohydrate.",
          "**Post-meal walks** blunt the peak after a carbohydrate meal; ten minutes is enough to show up in a monitor trace.",
          "**Sleep and stress** raise fasting glucose through cortisol, independent of diet.",
        ],
      },
      {
        kind: "calc",
        slug: "glycemic-load",
        label: "Check the load of a meal, not just its index",
      },
      {
        kind: "calc",
        slug: "cortisol-stress-load",
        label: "See the stress side of the same number",
      },
      {
        kind: "callout",
        label: "What this page is not",
        text: "It is not a diagnosis. A1C must be read with your history, medication and other tests by a clinician. A result in the diabetes range needs a doctor this week, not a calculator.",
      },
      {
        kind: "offer",
        id: "gluco6",
        line: "A blood-sugar support capsule sold as a multi-bottle offer through ClickBank. It is not a medicine and does not replace prescribed treatment — talk to your doctor before adding any supplement.",
      },
      { kind: "h2", text: "What actually moves A1C" },
      {
        kind: "p",
        text: "Weight loss of 5–7% of body weight, more fibre and protein at meals, resistance training twice a week, and sleep. In prediabetes those changes reduce progression to diabetes; no supplement has been shown to do the same in a large trial. Use the calculator to understand a result, and a clinician to act on it.",
      },
      {
        kind: "faq",
        items: [
          {
            q: "Does one high reading change my A1C?",
            a: "Barely. A1C is a 2–3 month average, so a single day of high readings moves it by a small fraction of a percent.",
          },
          {
            q: "Can A1C be wrong?",
            a: "Yes. Anaemia, recent blood loss, pregnancy, some haemoglobin variants and kidney disease can shift it. A result that disagrees with your own readings is worth repeating.",
          },
          {
            q: "Is 6.4% diabetes?",
            a: "No — 6.4% is the top of the prediabetes band. Diabetes is 6.5% and above, usually confirmed on a second test.",
          },
          {
            q: "How fast can A1C fall?",
            a: "Red cells turn over continuously, so a change shows within 4–6 weeks and is largely complete at three months. Expect a few tenths of a percent per month with consistent changes.",
          },
        ],
      },
    ],
  },
  {
    slug: "after-dinner-walk-glucose",
    title: "The after-dinner walk: what ten minutes actually does, in numbers",
    description:
      "A slow walk after eating moves glucose into muscle without extra insulin. How to read the effect honestly, and the pace and minutes that fit an ordinary evening.",
    lede: "The advice is old enough to be boring: take a walk after dinner. What is less boring is why it works, and how little of it is required before the arithmetic starts to show. Ten minutes at an easy pace is not exercise in the training sense. It is a physiological lever.",
    verdict: [
      "A 15-minute moderate walk moves about 60 kcal in a 70 kg adult — small, but it lands exactly when blood glucose is peaking.",
      "Contraction moves glucose into muscle through a pathway that does not require insulin, which is why timing matters more than intensity.",
      "Ten to fifteen minutes starting within an hour of the last bite is the version most people can actually keep.",
    ],
    category: "Blood sugar",
    published: "2026-12-14",
    updated: "2026-12-14",
    readingMinutes: 6,
    keywords: [
      "walking after dinner blood sugar",
      "post meal walk glucose",
      "how long to walk after eating",
      "after dinner walk benefits",
      "lower blood sugar naturally after meals",
    ],
    body: [
      {
        kind: "p",
        text: "The evening is when most people's glucose curve gets the least attention and does the most work. Dinner is often the largest meal, it is followed by the longest period of sitting, and the body has the whole night to deal with whatever arrived. A short walk changes the second half of that sentence.",
      },
      {
        kind: "p",
        text: "Here is the mechanism in one paragraph, without overclaiming. When muscle contracts, glucose transporters move to the cell surface and take glucose in through a route that does not depend on insulin. That means the working muscle pulls glucose out of the blood while it is still elevated from the meal, instead of waiting for the slower insulin response to finish the job. The effect is largest in the first hour after eating, which is precisely when most people sit down.",
      },
      { kind: "calc", slug: "glycemic-load", label: "Estimate the load your dinner actually carries" },
      { kind: "h2", text: "What ten to fifteen minutes is worth" },
      {
        kind: "p",
        text: "Energy numbers are easy to check and worth having, as long as nobody pretends they are the whole story. For a 70 kg adult, easy walking costs roughly 2.8 metabolic equivalents, moderate walking 3.5, brisk 4.3 — one MET being about 1 kcal per kilogram per hour. Fifteen minutes therefore lands between 49 and 75 kcal depending on pace.",
      },
      {
        kind: "table",
        head: ["Pace", "Speed", "Steps in 15 min", "kcal (70 kg)", "Minutes to offset a 150 kcal dessert"],
        rows: [
          ["Easy", "3.2 km/h", "1,350", "49", "46"],
          ["Moderate", "4.8 km/h", "1,725", "61", "37"],
          ["Brisk", "6.4 km/h", "2,025", "75", "30"],
        ],
        caption: "Energy cost of walking, at three paces, for a 70 kg adult.",
        note: "Calories = MET × weight (kg) × hours. Step counts assume roughly 90, 115 and 135 steps per minute. These are arithmetic estimates, not measurements of your own metabolism, and they say nothing about the glucose effect, which is larger than the calorie number implies.",
      },
      {
        kind: "callout",
        label: "The point is not the calories",
        text: "Sixty calories is a biscuit. If the benefit were only caloric, nobody would bother. The reason the walk is worth the shoes is that it removes glucose from circulation at the moment it is highest, using muscle contraction rather than insulin. That is a different benefit from the energy total and it does not appear in the table.",
      },
      { kind: "h2", text: "The timing question" },
      {
        kind: "p",
        text: "Three windows, in order of usefulness. Within 30 minutes of finishing the meal is the strongest, because glucose is rising fastest. Within 60 minutes is nearly as good for most people. Two hours later is better than nothing, but the peak has already passed, so the walk is working on the tail rather than the crest.",
      },
      {
        kind: "p",
        text: "If dinner is late and the alternative is no walk at all, walk anyway. The second-best window is still a window — and a routine that survives a late Tuesday is worth more than one that only works on ideal days.",
      },
      { kind: "h2", text: "A ten-minute version that actually happens" },
      {
        kind: "ol",
        items: [
          "**Put on the shoes before you sit down.** The walk that starts after the sofa starts later or not at all.",
          "**Leave the phone at home or keep it in a pocket.** Scrolling slows the pace to a shuffle, and pace is the variable that matters.",
          "**Pick a loop with a fixed end.** Around the block, to the corner and back — a route with a known length removes the decision every evening.",
          "**Do it after the largest meal, not every meal.** One walk placed well beats three that get skipped.",
          "**Take the stairs on the way back.** Two flights add a minute of harder work at the end, which is where the muscle has the most glucose to take up.",
        ],
      },
      { kind: "h2", text: "What this does not replace" },
      {
        kind: "p",
        text: "A walk after dinner does not replace medication, does not reverse a diagnosis, and does not cancel a diet of refined carbohydrate at every meal. If you monitor glucose, the honest way to judge it is to compare two identical dinners on two evenings — one with a walk, one without — and look at your own numbers rather than at a general claim. Individual responses vary widely, which is exactly why the personal test beats the average.",
      },
      {
        kind: "p",
        text: "This article is general information, not medical advice. If you take glucose-lowering medication, including insulin, discuss changes in activity with your clinician — a walk that lowers glucose can interact with a dose that was set without it.",
      },
      { kind: "calc", slug: "step-calorie-burn", label: "Turn your own steps into energy" },
      {
        kind: "offer",
        id: "gluco6",
        line: "Some readers ask about blood-sugar support supplements after reading this. Gluco6 is a ClickBank product sold as a multi-bottle offer; it is not a medicine and it does not replace a walk, a diet or a prescription. Details on the public offer page.",
      },
      {
        kind: "faq",
        items: [
          {
            q: "How long after eating should I walk?",
            a: "Within 30 to 60 minutes of the last bite, when glucose is rising fastest. Ten to fifteen minutes at a moderate pace is enough to matter; longer is better but not required.",
          },
          {
            q: "Is walking or sitting better for glucose?",
            a: "Walking, clearly, and the comparison is not close when the walk happens inside the first hour. Even standing and light movement beat sitting still, because muscle activity is the mechanism.",
          },
          {
            q: "Do I need to walk fast?",
            a: "Moderate is enough. Brisk adds a little more per minute, but a pace you will keep for fifteen minutes beats a sprint you will abandon after three.",
          },
          {
            q: "Does a walk cancel dessert?",
            a: "Not in calorie terms — a 150 kcal dessert needs 30 to 46 minutes depending on pace. It does change how the glucose from that dessert is handled, which is a different and more interesting claim.",
          },
          {
            q: "Can I split the walk into pieces?",
            a: "Yes. Three short walks after three meals is at least as good as one long one, because each lands in a post-meal window. The total minutes matter less than the timing.",
          },
        ],
      },
      { kind: "h2", text: "The short version" },
      {
        kind: "p",
        text: "Ten to fifteen minutes of moderate walking, started within an hour of dinner, moves glucose into muscle while it is still high, using a pathway that does not need insulin. The calories are trivial; the timing is the point. Shoes before the sofa, a fixed loop, twice a week to start.",
      },
    ],
  },
  {
  "slug": "ten-thousand-steps-was-a-pedometer-slogan",
  "title": "10,000 steps came from a 1965 pedometer, not a study — what the cohorts measured",
  "description": "The round number is a product name from 1965. Three cohort studies since 2020 put the survival benefit plateau at 6,000–8,000 steps, and cadence matters.",
  "lede": "Ten thousand is a marketing number from a Japanese step counter. The mortality data collected since then lands lower — and says how fast you walk matters more than the count.",
  "verdict": [
    "The 10,000-step target has no trial behind it. It was the name of a 1965 Japanese pedometer released for the Tokyo Olympics walking boom.",
    "In the largest cohort (16,741 older women, 2020) all-cause mortality fell up to roughly 7,500 steps a day and flattened from there; a 2022 meta-analysis of about 47,000 adults put the plateau at 6,000–8,000 for people over 60 and 8,000–10,000 for younger adults.",
    "Two people with the same step count can get different results, because cadence is the missing column: about 100 steps a minute is where moderate intensity starts, and a day of errands contains almost none of it."
  ],
  "category": "Body composition",
  "published": "2026-12-15",
  "updated": "2026-12-15",
  "readingMinutes": 9,
  "keywords": [
    "10000 steps a day study",
    "how many steps should I walk",
    "walking cadence moderate intensity",
    "steps per day mortality",
    "brisk walking 3000 steps"
  ],
  "body": [
    {
      "kind": "p",
      "text": "The 10,000 figure did not come from a trial. It came from a product. In 1965 a Japanese company released a step counter called the **Manpo-kei** — literally \"10,000-step meter\" — to ride the walking boom that surrounded the Tokyo Olympics. The character 万 (*man*, ten thousand) was picked because it reads well on a box and sounds like a goal, and the number was large enough to feel ambitious and small enough to be reachable. No cohort, no randomised trial, no guideline committee produced it."
    },
    {
      "kind": "p",
      "text": "That matters because the number is now treated as a threshold, and thresholds get used as permission: 9,400 steps is a failure, 10,100 is a pass. The research that arrived fifty years later does not support a cliff at ten thousand. It supports a curve that rises, then flattens several thousand steps earlier — and it says the pace of those steps is a separate variable that most step counters still hide."
    },
    {
      "kind": "h2",
      "text": "What the cohorts actually measured"
    },
    {
      "kind": "p",
      "text": "The first large test came in 2020. I-Min Lee and colleagues followed 16,741 women with a mean age of 72, wearing hip accelerometers, for a median of about four years. Against the least active group at roughly 2,700 steps a day, all-cause mortality fell steadily up to about 7,500 steps and then stopped falling. There was no further survival advantage at 10,000 steps. A 2022 meta-analysis in *Lancet Public Health* pooled 15 cohorts and roughly 47,000 adults and found the same shape: benefit up to 6,000–8,000 steps a day for people aged 60 and over, and up to 8,000–10,000 for younger adults, with no measurable gain beyond that."
    },
    {
      "kind": "table",
      "head": [
        "Study",
        "Who was measured",
        "Where the benefit flattened"
      ],
      "rows": [
        [
          "Lee et al., NEJM 2020",
          "16,741 women, mean age 72, hip accelerometer",
          "About 7,500 steps/day"
        ],
        [
          "Paluch et al., Lancet Public Health 2022",
          "15 cohorts, about 47,000 adults",
          "6,000–8,000 (60+), 8,000–10,000 (under 60)"
        ],
        [
          "Saint-Maurice et al., JAMA 2020",
          "4,840 adults, mean age 57, NHANES",
          "About 8,000 steps/day"
        ],
        [
          "Yamasa Manpo-kei, 1965",
          "A shoebox and a marketing team",
          "No data — the number was the product name"
        ]
      ],
      "caption": "Groups are averages from wearable data, not prescriptions. A step count is a proxy for total movement and does not separate walking from other activity.",
      "note": "Every one of these studies is observational. People who walk more also differ in ways wearables cannot see, so read the plateau as a direction, not a guarantee."
    },
    {
      "kind": "p",
      "text": "The shape of the curve is the practical finding. The distance from 2,700 steps to 4,400 steps carries a large part of the total benefit in older adults, and it is the stretch a beginner can reach in a week or two. The distance from 8,000 to 12,000 carries almost none, and it is the stretch people argue about at 11 p.m. on a phone."
    },
    {
      "kind": "h2",
      "text": "Steps measure distance. They do not measure effort."
    },
    {
      "kind": "p",
      "text": "Two people can both log 8,000 steps and get very different things from them. Gait research puts the start of moderate intensity — about 3 METs, where the \"brisk walking\" language in physical activity guidelines begins — at roughly **100 steps per minute** for most adults. Thirty minutes at that cadence is about 3,000 steps. The same 8,000 steps spread across a day of shuffling between desk, kitchen and car averages perhaps 60 to 70 steps a minute, which is light activity. The total looks identical; the stimulus is not."
    },
    {
      "kind": "table",
      "head": [
        "Average cadence",
        "What it feels like",
        "Steps in 30 minutes",
        "Intensity"
      ],
      "rows": [
        [
          "70 steps/min",
          "Errands, phone in hand, stopping often",
          "2,100",
          "Light — counts toward movement, not fitness"
        ],
        [
          "100 steps/min",
          "Purposeful, can talk but not sing",
          "3,000",
          "Moderate — the guideline threshold"
        ],
        [
          "120 steps/min",
          "Brisk, uphill, arms swinging",
          "3,600",
          "Vigorous for most adults"
        ]
      ],
      "caption": "Cadence figures follow the gait literature on walking intensity thresholds; individual stride length shifts the step count, not the effort."
    },
    {
      "kind": "calc",
      "slug": "step-calorie-burn",
      "label": "Turn your own step count and weight into calories",
      "note": "The estimate scales with body weight and pace. Use it to compare two weeks, not to justify dessert."
    },
    {
      "kind": "embed",
      "label": "Try it while you read",
      "note": "A unit converter for the numbers in this article (kg to lb, cm to inches) and a short memory game for a two-minute break.",
      "tool": {
        "src": "https://neostools.com/en/converter/unit",
        "title": "Unit converter — weight and height"
      },
      "game": {
        "src": "https://challenzia.com/memory?embed=1",
        "title": "Memory game — 10 rounds, about 90 seconds"
      }
    },
    {
      "kind": "h2",
      "text": "What the number is genuinely good for"
    },
    {
      "kind": "ul",
      "items": [
        "**Adherence.** It is a single number you can read without thinking, and the cheapest feedback loop in health. A pedometer beats a gym membership you skip.",
        "**Non-exercise movement.** Steps capture the walking that formal exercise misses — the ten minutes to the station, the stairs, the loop around the block after dinner. For desk workers that is most of the day.",
        "**A baseline you can defend.** If you know your current weekly average, you can add 500 to 1,000 steps rather than starting from a slogan and failing by Thursday.",
        "**Honest tracking.** Hip and wrist counters differ by 10 to 20 percent on the same walk, so compare yourself to yourself, on the same device, not to a stranger's screenshot."
      ]
    },
    {
      "kind": "h2",
      "text": "Where 10,000 is the wrong target"
    },
    {
      "kind": "p",
      "text": "For an adult over 70 who currently walks 2,000 steps a day, the jump to 10,000 is a 400 percent increase in load, and the most likely outcome is a sore Achilles, not a longer life. The cohort data says the useful move is 2,000 to 4,000, then 4,000 to 6,000. For someone with knee osteoarthritis or a recent injury, cadence and surface matter more than volume; flat, even ground at a conversational pace beats a hilly 10,000. And for a person already running 30 miles a week, the step target adds nothing except a reason to feel behind on rest days."
    },
    {
      "kind": "callout",
      "label": "The three-line version",
      "text": "Ten thousand is a 1965 product name. The mortality curve flattens around 6,000–8,000 steps depending on age. Cadence — about 100 steps a minute for 20 to 30 minutes — is the part that changes fitness rather than just distance."
    },
    {
      "kind": "h2",
      "text": "How to use this on a normal Tuesday"
    },
    {
      "kind": "p",
      "text": "Keep the number you already walk. Add one 15-minute walk at a purposeful pace, ideally after the largest meal, which is about 1,500 steps at 100 a minute and roughly a third of the moderate-intensity minutes the guidelines ask for. On days when that fails, the errand steps still count toward the plateau, and the plateau starts lower than the slogan told you. The goal was never ten thousand. The goal was a week you can repeat."
    },
    {
      "kind": "h2",
      "text": "The short version"
    },
    {
      "kind": "p",
      "text": "The 10,000-step target is a pedometer's name from 1965. Cohorts since 2020 show mortality falling to about 7,500 steps in older adults and flattening afterwards, with 6,000–8,000 as the practical range over 60 and 8,000–10,000 under 60. Pace is the hidden variable: 100 steps a minute is where moderate intensity starts, and 30 minutes of it is 3,000 steps that count differently from 8,000 steps of errands."
    },
    {
      "kind": "faq",
      "items": [
        {
          "q": "Do I need exactly 10,000 steps?",
          "a": "No study produces that threshold. The mortality benefit in large cohorts flattens between 6,000 and 8,000 steps for people over 60 and between 8,000 and 10,000 for younger adults. 10,000 is a fine goal and a poor pass mark."
        },
        {
          "q": "Is walking 5,000 steps still worth it?",
          "a": "Yes. Most of the benefit in older adults appears between about 2,700 and 4,400 steps, because that is where the least active group sits. Going from 3,000 to 5,000 is a bigger change in risk than going from 8,000 to 10,000."
        },
        {
          "q": "How many steps is a 30-minute walk?",
          "a": "About 2,100 at a casual 70 steps per minute, 3,000 at a purposeful 100, and 3,600 at a brisk 120. If you cannot talk in full sentences you are above moderate."
        },
        {
          "q": "Does pace really matter, or is total volume enough?",
          "a": "Both matter and they measure different things. Volume tracks total movement and energy; cadence tracks the intensity that builds cardiorespiratory fitness. A brisk 3,000 inside a day of 8,000 is the combination the guidelines describe."
        },
        {
          "q": "Why does my watch disagree with my phone?",
          "a": "Placement and algorithm. Wrist devices pick up arm movement, hip devices pick up stride, and phones in a bag miss both. Differences of 10 to 20 percent on the same walk are normal, so track trends on one device."
        }
      ]
    }
  ]
}
];
