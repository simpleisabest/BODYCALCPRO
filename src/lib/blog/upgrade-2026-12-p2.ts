import type { Block, BlogPost } from "./types";

/**
 * 2026-12-16 보강 (36차) — 12월 13일 발행분 `16-8-fasting-hours` 1편.
 * 원문(posts.ts)은 수정하지 않는다. 새 섹션은 FAQ 앞에 끼워 넣고 updated를 오늘로 올린다.
 * 멱등: map만 하므로 여러 번 불러도 결과가 같다.
 * 수치는 문헌·표시 기준으로 다시 계산한 값이며(단백질 4 kcal/g, 지방 9 kcal/g,
 * 우유 61 kcal/100 ml, 버터 717 kcal/100 g), 추정임을 caption·note에 밝힌다.
 */

type Faq = { q: string; a: string };

type Upgrade = {
  sections: Block[];
  faq?: Faq[];
  position?: "before-faq" | "before-last-calc" | "before-last-callout";
};

const fasting: Upgrade = {
  position: "before-faq",
  sections: [
    { kind: "h2", text: "Two meals, costed in grams" },
    {
      kind: "p",
      text: "Take a 75 kg adult eating 2,200 kcal, with protein at 1.6 g per kg. The day has to deliver 120 g of protein inside two meals, which is 480 kcal. Fat at 70 g is 630 kcal and carbohydrate at 272 g is 1,088, so the three macros close at 2,198 kcal — within two calories of the target. The arithmetic is not the hard part. Fitting it into a window is.",
    },
    {
      kind: "p",
      text: "Split the day 55/45 so the second meal is not the catch-up meal. The first, around 1,200 kcal, carries 70 g of protein, 145 g of carbohydrate and 38 g of fat. The second carries the remaining 50 g, 127 g and 32 g. The protein floor of 30 g per meal is cleared in both, which is the condition for keeping muscle while the deficit runs.",
    },
    {
      kind: "table",
      head: ["Meal", "Calories", "Protein", "Carbohydrate", "Fat"],
      rows: [
        ["First meal", "1,202 kcal", "70 g", "145 g", "38 g"],
        ["Second meal", "996 kcal", "50 g", "127 g", "32 g"],
        ["Day total", "2,198 kcal", "120 g", "272 g", "70 g"],
      ],
      caption:
        "A 75 kg adult at 2,200 kcal and 1.6 g of protein per kg. Protein and carbohydrate are counted at 4 kcal per gram, fat at 9.",
      note: "1.6 g per kg is the training range for adults; a sedentary adult needs less, and anyone with reduced kidney function should take clinical advice rather than a calculator.",
    },
    {
      kind: "p",
      text: "In food, 120 g of protein is 200 g of cooked chicken breast at about 62 g, two eggs at 12.6 g, 200 g of Greek yogurt at 20 g and 150 g of salmon at 30 g. That is four items and 125 g. It also shows why two meals only work when one of them is built around a large protein portion rather than a garnish: a chicken thigh and a slice of cheese is 30 g, and two of those are 60.",
    },
    {
      kind: "p",
      text: "The failure mode is a window that fits the clock but not the protein. Two meals of toast and coffee deliver about 15 g, and the deficit then costs muscle before it costs fat. If the second meal cannot hold 50 g, the window is too short for that body weight, and a twelve-hour fast with three meals is the better schedule for the same person.",
    },
    { kind: "h2", text: "What a splash of milk costs, and what it does not" },
    {
      kind: "p",
      text: "A 30 ml splash of whole milk in coffee is 18 kcal. A 200 ml latte made with 150 ml of milk is 92 kcal. A bulletproof coffee with 15 g of butter and 15 ml of MCT oil is 223 kcal. None of these is a metabolic event at 18 kcal; the 223 kcal cup is a meal, and calling it part of the fast is where the arithmetic and the story part company.",
    },
    {
      kind: "p",
      text: "The labelling rule behind much of the confusion: in the United States a serving with less than 5 kcal may be printed as zero, so a product can say zero calories and still carry a few. If the definition of the fast is behavioural — nothing with calories — the splash breaks it. If the definition is metabolic — no meaningful calorie or insulin load — 18 kcal does not. Pick one definition and keep it for the whole sixteen hours, because switching definitions mid-fast is how people conclude that fasting does not work.",
    },
    {
      kind: "p",
      text: "Sweeteners are the other half of the question. A zero-calorie sweetener adds nothing to the calorie count and the insulin studies are mixed at best, but a sweet drink keeps the habit of tasting sweet during the fast. That is a behaviour cost rather than a metabolic one, and behaviour is what decides whether the window survives a bad week.",
    },
    { kind: "h2", text: "The window has to fit the sleep, not the other way round" },
    {
      kind: "p",
      text: "A mixed meal leaves the stomach over roughly two to four hours, and lying down on a full stomach is what produces the reflux people blame on fasting. If lights out is 23:00, the last meal belongs at 19:30 rather than 21:45. That single constraint decides the window more often than hunger does: 12:00 to 20:00 is comfortable before a 23:00 bedtime, and 14:00 to 22:00 is not.",
    },
    {
      kind: "p",
      text: "For shift workers the clock is movable and the arithmetic is not. Anchor the window to the sleep block rather than to the sun: an eight-hour window that ends two hours before the main sleep period works on nights as well as days. What fails is trying to keep a social dinner schedule and a 06:00 wake-up at once — the second meal lands too late, sleep shortens, and the appetite that follows undoes the deficit the window created.",
    },
    {
      kind: "p",
      text: "The same logic explains why the schedule is easier in the first month than in the sixth. A 300 kcal daily reduction from dropped snacks is about 0.27 kg a week at 7,700 kcal per kg, which looks convincing for four weeks and then stops looking like anything at all once the meals grow to fill the window. The window did its job; the meals took it back.",
    },
  ],
  faq: [
    {
      q: "Do I have to count calories to lose weight on 16:8?",
      a: "No, but the window only works when it lowers intake. Two meals that grow to replace the meals they replaced leave the total where it was, so the check is a weekly average weight rather than a food log.",
    },
    {
      q: "Is a protein shake during the fast acceptable?",
      a: "It is 100 to 150 kcal, so it breaks a behavioural fast. If the aim is the muscle-sparing effect, put the shake inside the window with the meals rather than in the middle of the sixteen hours.",
    },
  ],
};

const UPGRADE: Record<string, Upgrade> = {
  "16-8-fasting-hours": fasting,
};

type FaqBlock = Extract<Block, { kind: "faq" }>;

function withUpgrade(posts: BlogPost[]): BlogPost[] {
  return posts.map((post) => {
    const upgrade = UPGRADE[post.slug];
    if (!upgrade) return post;
    const body: Block[] = [...post.body];
    const kinds = post.body.map((b) => b.kind);
    const position = upgrade.position ?? "before-faq";
    const faqIndex = kinds.lastIndexOf("faq");

    if (position === "before-faq" && faqIndex !== -1) {
      const original = post.body[faqIndex] as FaqBlock;
      const items: Faq[] = upgrade.faq ? [...original.items, ...upgrade.faq] : original.items;
      body.splice(faqIndex, 1, ...upgrade.sections, { kind: "faq", items });
    } else if (position === "before-last-calc" && kinds.lastIndexOf("calc") !== -1) {
      body.splice(kinds.lastIndexOf("calc"), 0, ...upgrade.sections);
    } else {
      body.push(...upgrade.sections);
    }

    return {
      ...post,
      body,
      updated: "2026-12-16",
      readingMinutes: post.readingMinutes + 4,
    };
  });
}

export const applyUpgrade202612P2 = withUpgrade;
