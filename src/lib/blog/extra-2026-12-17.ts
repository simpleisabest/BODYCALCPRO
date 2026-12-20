import type { BlogPost } from "./types";

/**
 * 2026-12-17 — protein per meal.
 * Figures come from published intake ranges (0.4 g/kg per meal, 1.2–2.0 g/kg/day);
 * everything else is arithmetic on an example body weight.
 */
export const proteinPerMeal: BlogPost = {
  slug: "protein-per-meal-arithmetic",
  title: "Protein per meal: turning 0.4 g/kg into food you will actually eat",
  description:
    "Guidance says 0.4 g of protein per kilogram per meal across three or four meals. What that means in grams of chicken, eggs, yoghurt and lentils.",
  lede: "The number is not the hard part. Fitting it into three meals without eating the same chicken breast twice a day is.",
  verdict: [
    "For an 80 kg adult, 0.4 g/kg per meal is 32 g of protein — about 150 g of chicken breast, or 5 eggs, or 400 g of Greek yoghurt, or 300 g of cooked lentils.",
    "A daily target of 1.2–2.0 g/kg covers most active adults; at 80 kg that is 96–160 g, and three meals of 32 g gets to 96 g, leaving a gap that a fourth meal or a protein snack has to close.",
    "Plant sources need larger portions and combining; 32 g from lentils is roughly three times the weight of 32 g from chicken.",
  ],
  category: "Calories",
  published: "2026-12-17",
  updated: "2026-12-17",
  readingMinutes: 8,
  keywords: [
    "protein per meal",
    "0.4 g per kg protein",
    "how much protein per meal",
    "protein 80 kg",
    "plant protein portions",
  ],
  body: [
    {
      kind: "p",
      text: "Protein recommendations usually arrive in two forms that do not connect. One is a daily total — somewhere between 1.2 and 2.0 grams per kilogram of body weight for active adults. The other is a per-meal figure, around 0.4 g/kg, repeated because intake spread across the day is used differently from intake in one sitting. Neither number tells you what to put on a plate.",
    },
    {
      kind: "p",
      text: "The translation step is simple arithmetic, and it is where most plans fall apart. Thirty-two grams of protein looks tiny in a table and looks like a whole chicken breast in a kitchen. This article turns the per-meal figure into real portions for an 80 kg adult, compares animal and plant sources by weight, and shows how the daily total is reached — or missed — across three meals.",
    },
    { kind: "h2", text: "The arithmetic for one body weight" },
    {
      kind: "p",
      text: "Take an 80 kg adult. The per-meal figure of 0.4 g/kg gives 32 g of protein per meal. Across three meals that is 96 g a day. The daily range of 1.2–2.0 g/kg gives 96–160 g. So three meals land at the bottom of the range, which is fine for a moderately active person and short for someone training hard or trying to preserve muscle while losing fat.",
    },
    {
      kind: "table",
      caption: "32 g of protein, by food (typical values; labels vary)",
      head: ["Food", "Portion for ~32 g protein", "Weight", "Notes"],
      rows: [
        ["Chicken breast, cooked", "about 150 g", "150 g", "~21–22 g protein per 100 g"],
        ["Eggs", "5 large eggs", "~250 g", "~6.3 g each"],
        ["Greek yoghurt, plain", "~400 g", "400 g", "~8–10 g per 100 g; check the label"],
        ["Milk", "~1 litre", "1,000 ml", "~3.4 g per 100 ml"],
        ["Tofu, firm", "~350 g", "350 g", "~9 g per 100 g"],
        ["Lentils, cooked", "~300 g", "300 g", "~11 g per 100 g, incomplete amino acid profile"],
        ["Whey or soy isolate", "~35 g powder", "35 g", "~80–90 g protein per 100 g"],
      ],
      note: "Values are typical composition figures and vary by product, cooking method and water loss. Use the label on the package you actually buy.",
    },
    { kind: "h2", text: "What three meals of 32 g looks like" },
    {
      kind: "p",
      text: "Breakfast is usually the meal that fails. Five eggs is a lot for most people, so a realistic breakfast is 200 g of Greek yoghurt with fruit (about 18 g) plus two eggs (12.6 g), which gets to about 31 g. Alternatively, 40 g of protein powder in milk reaches 32 g in one glass, which is convenient but leaves no room for the volume that keeps you full.",
    },
    {
      kind: "p",
      text: "Lunch is the easiest: 150 g of cooked chicken or fish with rice and vegetables. Dinner repeats the same pattern, which is exactly why plans fail by Thursday. Rotating sources — fish, tofu, lentils, cottage cheese — keeps the total the same while changing texture, and it also changes the micronutrients and fibre that come along with the protein.",
    },
    {
      kind: "table",
      caption: "Example day for an 80 kg adult (targets: 32 g per meal, 96–128 g per day)",
      head: ["Meal", "Food", "Protein"],
      rows: [
        ["Breakfast", "Greek yoghurt 200 g + 2 eggs + berries", "~31 g"],
        ["Lunch", "Chicken 150 g + rice + vegetables", "~33 g"],
        ["Snack", "Milk 300 ml + 20 g protein powder", "~26 g"],
        ["Dinner", "Firm tofu 250 g + edamame + rice", "~30 g"],
        ["Total", "—", "~120 g (1.5 g/kg)"],
      ],
      note: "Arithmetic example. Individual needs vary with training load, age, pregnancy and medical conditions; this is not medical advice.",
    },
    { kind: "h2", text: "Plant sources: the weight problem" },
    {
      kind: "p",
      text: "Thirty-two grams of protein from lentils weighs about 300 g cooked, roughly double the weight of the chicken portion and with more fibre and water. That is not a disadvantage — it is filling — but it changes the meal. A plate built around lentils needs a larger volume, more seasoning and usually a second protein source to reach 32 g without eating a kilogram of food.",
    },
    {
      kind: "p",
      text: "Combining matters for amino acids rather than for total protein: rice and beans, bread and hummus, lentils and yoghurt. In practice, most mixed diets already combine across the day, and the practical constraint is portion size, not pairing. Soy, quinoa and buckwheat are complete on their own and are the easiest plant options for hitting a per-meal number.",
    },
    {
      kind: "ul",
      items: [
        "Lentils or beans: about 300 g cooked for 32 g",
        "Firm tofu: about 350 g for 32 g",
        "Tempeh: about 180 g for 32 g",
        "Soy or pea isolate: about 35 g of powder for 32 g",
        "Add a second source (yoghurt, eggs, seeds) if the volume is too large",
      ],
    },
    {
      kind: "p",
      text: "Plant protein is not inferior, but the portion needed for a fixed gram target is larger. Plan the volume accordingly, and do not treat a smaller-than-target portion as a failure if the day's total still reaches the range.",
    },
    { kind: "h2", text: "Where people actually miss the target" },
    {
      kind: "p",
      text: "Three patterns account for most shortfalls. Breakfast with no protein source at all (toast and coffee: about 6 g). Lunch that is a salad with a small amount of cheese (about 12 g). Dinner that is large but protein-light — pasta with a tomato sauce, for example, at around 15 g. None of these meals is bad; the total simply lands at 60–70 g, well below the 96 g that three proper meals would produce.",
    },
    {
      kind: "p",
      text: "The fix is mechanical rather than motivational: anchor each meal with one protein source measured once. Weigh it for a week, then stop weighing and use the same portion by eye. After that the target holds without arithmetic, which is the only version that survives a busy month.",
    },
    {
      kind: "callout",
      label: "A note on numbers",
      text: "Protein figures per 100 g vary widely between brands and cooking methods — cooked meat loses water and concentrates protein, while sauces and marinades add weight without adding protein. If a plan matters to you, read the label on the product you buy rather than a generic table.",
    },
    {
      kind: "h2",
      text: "Timing around training",
    },
    {
      kind: "p",
      text: "If you train, the meal after the session is the one worth planning first. A session that ends at eight in the evening usually means dinner, and dinner is where a 32 g portion is easiest to reach and easiest to skip. Preparing the protein component before the session — chicken in the fridge, tofu marinated, yoghurt measured — removes the decision at the moment when you are least willing to make one.",
    },
    {
      kind: "p",
      text: "The pre-session meal matters less than the total, but a portion of 20–30 g two to three hours before training keeps hunger out of the session. If that timing is impossible, a smaller portion an hour before is acceptable; what does not work is training on no protein at all and then trying to make up the whole day's shortfall in one late meal.",
    },
    { kind: "h2", text: "Putting it together" },
    {
      kind: "p",
      text: "Start from body weight, not from a menu. Multiply by 0.4 for the per-meal target and by 1.2–2.0 for the daily range, then decide how many meals you actually eat. Two meals plus a snack is a different plan from four meals, and both can work. What does not work is a per-meal number that assumes a meal pattern you never follow.",
    },
    {
      kind: "p",
      text: "Once the portions are known, the shopping list writes itself: one protein anchor per meal, a backup that needs no cooking, and a plant option once or twice a week for variety and fibre. The arithmetic is the easy part; the rotation is what keeps it going past the first fortnight.",
    },
    {
      kind: "faq",
      items: [
        {
          q: "Is 0.4 g/kg per meal a rule?",
          a: "It is a practical distribution figure used in sports nutrition guidance, not a threshold you must hit exactly. Total daily intake matters most; spreading it across meals is a refinement.",
        },
        {
          q: "Can I eat all my protein in one meal?",
          a: "You can, and total daily intake still counts. But large single doses are harder to fit comfortably, and spreading intake is generally recommended for appetite control and muscle protein synthesis.",
        },
        {
          q: "Do I need protein powder?",
          a: "No. It is a convenience product that makes a fixed gram target easy on busy days. Whole foods provide the same amino acids with more fibre and micronutrients.",
        },
        {
          q: "Does this apply if I have kidney disease?",
          a: "No — protein targets can be different for people with kidney conditions. Follow the guidance of your clinician rather than a general figure.",
        },
      ],
    },
  ],
};
