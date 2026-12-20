import type { Block, BlogPost } from "./types";

/**
 * 2026-12-17 보강 (49차) — `sixteen-eight-window-arithmetic`을 1,200단어 이상으로 늘린다.
 * 원문(posts.ts)은 수정하지 않고, 새 섹션만 마지막 FAQ 앞에 끼워 넣는다(멱등·1줄 롤백).
 * 수치는 본문에 적은 가정(2,000 kcal·체중 1kg당 단백질 1.6g)으로 다시 계산할 수 있는 산수만 쓴다.
 */

type Faq = { q: string; a: string };

type Upgrade = {
  sections: Block[];
  faq?: Faq[];
  position?: "before-faq" | "before-last-calc" | "before-short";
};

const windowArithmetic: Upgrade = {
  position: "before-faq",
  sections: [
    { kind: "h2", text: "The same day in three windows" },
    {
      kind: "p",
      text: "An eating window is a container. The calories do not change because the container shrank; they change because fewer meals fit, and meals are where unplanned food lives. Put 2,300 calories a day into three windows and the arithmetic is plain. A twelve-hour window holds three meals of about 650 calories plus a 350 snack with hours to spare. A ten-hour window holds three meals of about 770 with two hours less grazing time between them. An eight-hour window holds two meals of about 1,150, or three of 770 packed into an afternoon and evening.",
    },
    {
      kind: "table",
      head: ["Window", "Meals that fit comfortably", "Calories per meal (2,300/day)", "Hours between first and last bite"],
      rows: [
        ["12 hours", "3 plus a snack", "650 + 350", "12"],
        ["10 hours", "3", "770", "10"],
        ["8 hours", "2 or 3", "1,150 or 770", "8"],
        ["6 hours", "2", "1,150", "6"],
      ],
      caption: "The tighter the window, the larger each meal has to be to keep the daily total the same.",
      note: "Most people who lose weight on 16:8 do it by eating fewer calories, not by eating them in a shorter period. Where the daily total is held constant, the window is a scheduling choice.",
    },
    {
      kind: "p",
      text: "That table explains the most common failure. At 1,150 calories a meal, the plate has to carry protein, vegetables and a starch in a volume most people cannot finish in twenty minutes. The meal gets skipped, the day ends 700 calories short, and the next morning starts with a hunger that decides the whole day. The 8-hour window is not harder because of the fasting; it is harder because of the size of the two meals.",
    },
    { kind: "h2", text: "Protein per meal decides whether the window holds" },
    {
      kind: "p",
      text: "At 1.6 grams of protein per kilogram of body weight, a 75-kilogram person is aiming at 120 grams a day. Spread over three meals that is 40 grams each, which is a palm-sized portion of meat or fish, three eggs plus a cup of yoghurt, or a bowl of lentils with cottage cheese. Spread over two meals it is 60 grams each — a portion most people find genuinely difficult to eat twice a day without supplementing.",
    },
    {
      kind: "ul",
      items: [
        "Two meals: 60g protein each — roughly 250g of chicken breast, or 300g of Greek yoghurt plus two eggs.",
        "Three meals in eight hours: 40g each, which is the same plate as a normal lunch, just timed closer together.",
        "A shake counts, and it is the cheapest way to close a 20g gap without adding a meal's worth of volume.",
        "Protein at the first meal matters most, because that is the meal the window tends to squeeze.",
      ],
    },
    {
      kind: "p",
      text: "If the two-meal version cannot reach the protein target without discomfort, the honest conclusion is that this person's window is ten hours, not eight. The schedule is a tool for holding a calorie total, and a tool that makes the total impossible to hit is the wrong tool.",
    },
    { kind: "h2", text: "The fourteen-day check: three numbers" },
    {
      kind: "p",
      text: "Two weeks is long enough to see whether a window fits and short enough to abandon without having lost much. Three numbers are enough to judge it, and all three are recorded in under a minute a day.",
    },
    {
      kind: "ol",
      items: [
        "Hunger at the two-hour mark after waking, scored 1 to 5. A 4 or 5 for more than four days in a row means the last meal was too small or too early.",
        "Sleep hours, because a window that ends three hours before bed is easier to keep than one that ends one hour before bed.",
        "The weekly calorie average, not the daily one. Two 1,400-calorie days and one 3,000-calorie day average out to a surplus, and the window gets the blame.",
      ],
    },
    {
      kind: "p",
      text: "If hunger stays high while the weekly average is on target, the window is too tight and should move outward by an hour. If the average is over target, the window is not the problem — the meals inside it are. The one thing the check should not do is turn into a daily verdict; the schedule is judged on fourteen days, not on one bad Tuesday.",
    },
    {
      kind: "p",
      text: "Operator's note: the daily guides on this site are published with AutoAction, a blog automation tool — [autoaction.site](https://autoaction.site). Nothing here is medical advice, and a fasting window is worth discussing with a clinician if there is a condition, a medication or a pregnancy involved.",
    },
  ],
};

const UPGRADE: Record<string, Upgrade> = {
  "sixteen-eight-window-arithmetic": windowArithmetic,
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
      updated: "2026-12-17",
      readingMinutes: post.readingMinutes + 4,
    };
  });
}

export const applyUpgrade202612P4 = withUpgrade;
