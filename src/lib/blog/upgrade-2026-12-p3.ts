import type { Block, BlogPost } from "./types";

type Faq = { q: string; a: string };

type Upgrade = {
  sections: Block[];
  faq?: Faq[];
  position?: "before-faq" | "before-last-calc" | "before-short";
};

const deficit: Upgrade = {
  position: "before-short",
  sections: [
    { kind: "h2", text: "The body you are feeding gets smaller" },
    {
      kind: "p",
      text: "A fixed intake produces a shrinking deficit, because the body that burns the calories gets lighter. Take a man of 40, 180 cm, 90 kg, exercising lightly: Mifflin-St Jeor puts resting energy at 1,830 kcal and an activity factor of 1.4 puts daily burn at 2,562. An intake of 2,062 is a 500 kcal deficit, and it produces the 0.45 kg a week in the table above.",
    },
    {
      kind: "p",
      text: "Ten kilograms later the resting rate is 1,730 and the same activity factor gives 2,422, so the same 2,062 intake is a 360 kcal deficit — 0.33 kg a week rather than 0.45. At 70 kg it is 2,282 and a 220 kcal deficit, and at 60 kg it is 80 kcal, which is inside the noise the scale produces on its own. The plan did not fail; the body it was written for is gone.",
    },
    {
      kind: "p",
      text: "The fix is arithmetic rather than willpower. Hold the deficit and let the intake follow: at 80 kg a 500 kcal deficit is 1,922 kcal, at 70 kg it is 1,782. Re-run the calculation every 4 to 5 kg and the weekly rate stays where it was chosen instead of decaying quietly into a plateau.",
    },
    { kind: "h2", text: "The same deficit is a different rate on a different body" },
    {
      kind: "table",
      head: ["Body weight", "250 kcal", "500 kcal", "750 kcal", "1,000 kcal"],
      rows: [
        ["55 kg", "0.23 kg (0.4%/wk)", "0.45 kg (0.8%/wk)", "0.68 kg (1.2%/wk)", "0.91 kg (1.7%/wk)"],
        ["70 kg", "0.23 kg (0.3%/wk)", "0.45 kg (0.6%/wk)", "0.68 kg (1.0%/wk)", "0.91 kg (1.3%/wk)"],
        ["85 kg", "0.23 kg (0.3%/wk)", "0.45 kg (0.5%/wk)", "0.68 kg (0.8%/wk)", "0.91 kg (1.1%/wk)"],
        ["100 kg", "0.23 kg (0.2%/wk)", "0.45 kg (0.5%/wk)", "0.68 kg (0.7%/wk)", "0.91 kg (0.9%/wk)"],
      ],
      caption: "Weekly fat loss and the same loss as a share of body weight, at 7,700 kcal per kilogram.",
      note: "The kilograms are identical across the row because 7,700 kcal per kilogram does not depend on the body. The percentage is what changes, and the 0.5–1% band is a band on the percentage.",
    },
    {
      kind: "p",
      text: "A 500 kcal deficit is 0.45 kg a week on any body, because the conversion from kilocalories to fat does not care how much you weigh. What changes is what that 0.45 kg is worth as a share of you: half a per cent of a 90 kg body, more than 0.8% of a 55 kg one. That is why the same 500 kcal that is cautious at 90 kg is already aggressive at 55 kg, and why two people can follow identical advice and only one of them keeps their strength.",
    },
    {
      kind: "p",
      text: "Read the table the other way and it explains the stall that arrives around week ten. A 750 kcal deficit on a 55 kg body is 1.2% a week, well above the band, and it belongs to a person whose daily burn is roughly 1,900 kcal — an intake near 1,150, below the resting requirement of most adults. The deficit was chosen from a rule of thumb written for a heavier person.",
    },
    { kind: "h2", text: "What the deficit costs in muscle, in grams" },
    {
      kind: "p",
      text: "Muscle is not lost because of the deficit itself, but because the deficit makes protein and training optional. At 1.6 to 2.2 g of protein per kilogram, an 80 kg person needs 128 to 176 g, which is 512 to 704 kcal. On a 2,062 kcal intake that is a quarter to a third of everything eaten, before any carbohydrate to train on.",
    },
    {
      kind: "p",
      text: "That share is why aggressive deficits fail on adherence before they fail on physiology. At 1,200 kcal there is almost nothing left after protein and the vegetables that make the plan bearable, and the first thing to be dropped is the lifting session that was telling the body to keep the muscle. Two sessions a week at the same loads, protein at the top of the range while the deficit is large, and a rate under 1% of body weight a week is the combination that keeps most of the loss in fat.",
    },
    {
      kind: "p",
      text: "The scale cannot tell you which of the two happened. A tape measure at the waist, a photo once a month and a log of two lifts will: if the weights hold while the waist falls, the deficit is doing what it should, and if the weights fall while the waist holds, the deficit is being paid for in tissue you wanted to keep.",
    },
    { kind: "h2", text: "A diet break is arithmetic, not a reward" },
    {
      kind: "p",
      text: "Twelve weeks at a 500 kcal deficit is 5.5 kg of fat on paper. Nobody runs twelve weeks exactly, and two weeks at maintenance in the middle costs 0.9 kg of theoretical progress — 14 days of 500 kcal, or 7,000 kcal. What it buys is weeks that are actually run at the deficit rather than near it, which is a trade worth making once the alternative is a fifth week of eating at maintenance without admitting it.",
    },
    {
      kind: "p",
      text: "The arithmetic of the break is simple: maintenance is a deficit of zero, so the scale should be flat for two weeks and the training should feel easier in the first week back. If the scale climbs during the break, the maintenance figure was estimated too low, and that correction is worth more than the two weeks cost.",
    },
  ],
  faq: [
    {
      q: "Does the deficit have to be the same every day?",
      a: "No. A weekly total of 3,500 kcal works whether it is 500 a day, 700 on weekdays with maintenance at the weekend, or 250 a day plus one longer session. The body does not reset at midnight; the version you can repeat is the one that happens.",
    },
    {
      q: "Why is my weight unchanged after four weeks at a 500 deficit?",
      a: "Four weeks of a true 500 kcal deficit is about 1.8 kg, and water can move that much in a day. Compare seven-day averages first, then check the intake estimate: a 300 kcal undercount is 0.27 kg a week, which is most of the expected loss.",
    },
  ],
};

const UPGRADE: Record<string, Upgrade> = {
  "calorie-deficit-size": deficit,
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
    const shortIndex = post.body.findLastIndex((b) => b.kind === "h2" && b.text === "The short version");

    if (position === "before-short" && shortIndex !== -1) {
      body.splice(shortIndex, 0, ...upgrade.sections);
    } else if (position === "before-faq" && faqIndex !== -1) {
      const original = post.body[faqIndex] as FaqBlock;
      const items: Faq[] = upgrade.faq ? [...original.items, ...upgrade.faq] : original.items;
      body.splice(faqIndex, 1, ...upgrade.sections, { kind: "faq", items });
    } else if (position === "before-last-calc" && kinds.lastIndexOf("calc") !== -1) {
      body.splice(kinds.lastIndexOf("calc"), 0, ...upgrade.sections);
    } else {
      body.push(...upgrade.sections);
    }

    if (upgrade.faq) {
      const at = body.findLastIndex((b) => b.kind === "faq");
      if (at !== -1) {
        const original = body[at] as FaqBlock;
        body.splice(at, 1, { kind: "faq", items: [...original.items, ...upgrade.faq] });
      }
    }

    return {
      ...post,
      body,
      updated: "2026-12-16",
      readingMinutes: post.readingMinutes + 4,
    };
  });
}

export const applyUpgrade202612P3 = withUpgrade;
