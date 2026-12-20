import type { BlogPost } from "./types";

/**
 * 2026-12-16 발행분 — 단백질 섭취량.
 * 수치는 공개 문헌(WHO/FAO/UNU 2007 안전섭취량, 2018 국제 합의문, 2022 메타분석)만 인용한다.
 */
export const extra20261216: BlogPost[] = [
  {
    slug: "protein-is-1-6-per-kilo-not-0-8",
    title: "Protein is 1.6 g/kg, not 0.8 — the number the RDA never claimed",
    description:
      "0.8 g/kg was set to stop deficiency, not to build muscle. The training literature lands at 1.6 g/kg for most adults — and 30 g per meal is the part missed.",
    lede: "The RDA is the amount that keeps a sedentary adult out of deficit. Everything you have read about building or keeping muscle sits above it, and the gap is about double.",
    verdict: [
      "0.8 g/kg is the WHO/FAO safe intake for a healthy sedentary adult — a floor, not an optimum. Trained adults land near 1.6 g/kg, and most of the benefit arrives by about 1.6, not 2.5.",
      "Per-meal distribution matters more than most people expect: 25–35 g per sitting, three to four times, if the goal is muscle protein synthesis rather than a monthly total.",
      "Above roughly 2.2 g/kg there is no measured added benefit for hypertrophy, and for anyone with reduced kidney function the ceiling is a conversation with a clinician, not a calculator.",
    ],
    category: "Body composition",
    published: "2026-12-16",
    updated: "2026-12-16",
    readingMinutes: 9,
    keywords: [
      "protein per kg body weight",
      "1.6 g/kg protein muscle",
      "how much protein per meal",
      "protein RDA 0.8 myth",
      "protein for older adults",
    ],
    body: [
      {
        kind: "p",
        text: "Somewhere in your twenties you learned 0.8 grams per kilogram. It appears on hospital forms, in diet apps and on the back of a protein tub, usually without the sentence that explains what it is: the minimum that prevents nitrogen loss in a healthy, sedentary adult. It was never a recommendation for someone lifting four days a week, and it was never a recommendation for a 67-year-old trying not to lose muscle.",
      },
      {
        kind: "p",
        text: "The confusion is not a conspiracy. A minimum intake and an optimal intake are two different quantities, and only one of them got a daily value printed on a label. Here is what the literature actually says, where the numbers come from, and what the arithmetic looks like for a 70 kg and a 90 kg adult.",
      },
      { kind: "h2", text: "Where each number comes from" },
      {
        kind: "table",
        head: ["Source", "Figure", "What it was set for"],
        rows: [
          ["WHO/FAO/UNU 2007", "0.83 g/kg", "Nitrogen balance in healthy adults; rounded to 0.8 in labelling"],
          ["Standard bodybuilding consensus", "1.4–2.0 g/kg", "Resistance-trained adults adding or holding muscle"],
          ["Morton et al., 2018 meta-analysis", "1.6 g/kg", "Point where hypertrophy gains flattened across 49 trials"],
          ["Older adults (PROT-AGE / ESPEN)", "1.0–1.2 g/kg", "Age-related muscle loss; higher where illness or frailty"],
          ["Weight-loss dieting", "1.6–2.4 g/kg", "Preserving lean mass in an energy deficit"],
        ],
        caption:
          "Ranges are the ones the cited bodies publish; the point of the table is that 0.8 and 1.6 answer different questions.",
        note: "Protein figures scale with body weight or lean mass depending on the study. For someone with a high body-fat percentage, calculations off lean mass give a lower, often more realistic target.",
      },
      {
        kind: "p",
        text: "The 2018 meta-analysis is the useful one for anyone who trains. Across 49 randomised trials and 1,863 participants, protein intake increased gains in fat-free mass up to about **1.6 g/kg per day**, with a confidence interval that reached roughly 2.2 and no measurable benefit beyond it. That is not a license to eat 2.5 grams per kilo; it is evidence that the ceiling arrives earlier than supplement marketing implies.",
      },
      {
        kind: "calc",
        slug: "protein-intake",
        label: "Run your own weight through the range",
        note: "The calculator shows the 0.8 floor, the 1.6 target and the 2.2 ceiling side by side so you can see what the difference costs in grams per day.",
      },
      { kind: "h2", text: "Per meal, not per month" },
      {
        kind: "p",
        text: "Muscle protein synthesis responds to a single dose of protein, and the response in healthy young adults plateaus at roughly 20–25 g of high-quality protein per meal — a figure that rises to about 30–35 g in older adults because of anabolic resistance. A day that contains the same 120 g in two sittings produces a smaller and shorter cumulative response than four sittings of 30 g, because the surplus in a single meal is oxidised rather than stored as muscle.",
      },
      {
        kind: "table",
        head: ["Sitting", "Protein", "What it looks like"],
        rows: [
          ["Breakfast", "30 g", "Three eggs plus 200 g Greek yoghurt, or 250 g cottage cheese"],
          ["Lunch", "30–35 g", "150 g cooked chicken or 200 g tofu with a pulse side"],
          ["Dinner", "35–40 g", "180 g fish or lean beef"],
          ["Optional fourth", "20–25 g", "A scoop of whey, or 250 ml milk with 100 g edamame"],
        ],
        caption: "Gram figures assume cooked weights and a mixed diet; plant sources need roughly 20–30% more grams for the same leucine dose.",
      },
      {
        kind: "callout",
        label: "The number that decides it",
        text: "If you only fix one thing, fix breakfast. Most people eat 8–12 g of protein before noon and 60 g after six, which is exactly backwards from how the day is used.",
      },
      { kind: "h2", text: "What changes with age and with dieting" },
      {
        kind: "p",
        text: "Two situations push the target up without any training involved. The first is age: from roughly 60 onward, the muscle of an older adult responds less strongly to the same protein dose, so the per-meal threshold rises and the daily total drifts toward 1.0–1.2 g/kg even for people who never enter a gym. The second is an energy deficit: when you eat less than you burn, part of the weight lost is lean tissue unless protein is high and resistance training is present, which is why weight-loss guidance sits at 1.6–2.4 g/kg rather than at maintenance levels.",
      },
      {
        kind: "embed",
        label: "While you are here",
        note: "A unit converter for the gram and ounce figures on labels, and a short memory game if you want a two-minute break.",
        tool: { src: "https://neostools.com/en/converter/unit", title: "Unit converter — weight and volume" },
        game: { src: "https://challenzia.com/memory?embed=1", title: "Memory game — 10 rounds, about 90 seconds" },
      },
      { kind: "h2", text: "The part that gets skipped: sources and timing around training" },
      {
        kind: "p",
        text: "The old advice to eat within 30 minutes of training has softened. The anabolic window is wider than the supplement aisle suggested — several hours, provided protein is spread across the day — but the practical version still holds: a 25–40 g dose somewhere near the session is easy to hit and easy to forget. What matters more is that the day's total exists at all.",
      },
      {
        kind: "ul",
        items: [
          "**Animal sources** carry all essential amino acids at higher density: 100 g cooked chicken is about 27 g, 100 g cooked salmon about 25 g, one large egg about 6 g.",
          "**Dairy** is the cheapest high-quality option per gram: 200 g Greek yoghurt is 18–20 g, 250 ml milk about 8 g, 100 g cottage cheese about 11 g.",
          "**Plant sources** work but need volume and pairing: 100 g cooked lentils is about 9 g, 100 g firm tofu 12–16 g, 100 g tempeh about 19 g. Soy and pea isolate close the gap cheaply.",
          "**Fibre and calories come along** with the plant route, which is a benefit for most people and a problem for someone already eating 3,500 kcal.",
        ],
      },
      {
        kind: "calc",
        slug: "macro-split",
        label: "Turn the gram target into a macro split",
        note: "Enter the protein grams and total calories to see what is left for carbohydrate and fat.",
      },
      { kind: "h2", text: "Where the arithmetic breaks" },
      {
        kind: "p",
        text: "Three honest caveats. Protein needs are lower in people with reduced kidney function, and higher protein is not something to start unilaterally with diagnosed kidney disease. Protein powders are food, not a requirement — they exist because 30 g at 7 a.m. is easier as a shake than as three eggs. And a high-protein diet does not by itself cause weight loss: it protects lean mass inside a deficit that has to exist for other reasons.",
      },
      {
        kind: "offer",
        id: "shedplans",
        line: "If the blocker is that you do not know what to cook to reach the number, a published meal-plan service can do the arithmetic for you. Read the publisher's refund terms before buying — it is a digital meal plan, not dietetic care.",
      },
      { kind: "h2", text: "The short version" },
      {
        kind: "p",
        text: "Take your body weight in kilograms, multiply by 1.6, and treat that as the daily target if you train and want to keep muscle. Split it across three to four sittings of 25–40 g and put a real portion at breakfast. If you are over 60, aim at the lower end of the range but do not go below 1.0 g/kg. Everything above 2.2 g/kg is a preference, not a requirement.",
      },
      {
        kind: "faq",
        items: [
          {
            q: "Is 0.8 g/kg wrong, then?",
            a: "It is correct for what it measures: the intake that keeps a healthy sedentary adult in nitrogen balance. It is simply not the intake that maximises muscle retention or gain, and no guideline claims it is.",
          },
          {
            q: "Do I need 2 g per kilogram?",
            a: "Not for hypertrophy. The meta-analytic plateau is around 1.6 g/kg, with the upper confidence bound near 2.2. Higher intakes are used during aggressive dieting and by some strength athletes, not because the muscle gain is larger.",
          },
          {
            q: "Can I get there on a plant-based diet?",
            a: "Yes. Plant proteins are lower in leucine per gram, so the usual advice is roughly 20–30% more grams and a deliberate pairing of grains with pulses, or a soy or pea isolate at the meal where volume is the problem.",
          },
          {
            q: "Does protein damage healthy kidneys?",
            a: "In people with normal kidney function, higher protein intakes in the range discussed here have not been shown to cause kidney damage in the literature reviewed to date. With existing kidney disease, the ceiling is set by a clinician.",
          },
          {
            q: "How long before I see a difference?",
            a: "Strength and lean-mass changes are measured over months, not weeks. What moves within two weeks is usually glycogen, water and how much you can eat without feeling hungry.",
          },
          {
            q: "Do I count protein in vegetables and grains?",
            a: "Yes, they contribute, but at low density. A day of ordinary vegetables and grains adds 15–25 g. Counting only the obvious sources is why many people underestimate their shortfall at breakfast.",
          },
        ],
      },
    ],
  },
];
