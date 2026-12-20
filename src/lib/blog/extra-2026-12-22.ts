import type { BlogPost } from "./types";

/**
 * 2026-12-22 — 82nd pre-draft batch (not registered in index.ts yet).
 * All rates and dollar figures are labelled illustrations; nothing here is a quote.
 */

export const glycemicLoadVersusGlycemicIndex: BlogPost = {
  "slug": "glycemic-load-versus-index-portion",
  "title": "Glycemic index is not the load: the multiplication that turns one number into the other",
  "description": "Glycemic index says how fast a food raises blood sugar; the load says how much. Index times carb grams divided by 100 — and portion size flips the answer.",
  "lede": "Watermelon has a higher glycemic index than many sweets. Its glycemic load for a normal slice is small — and that difference decides more meals than the index alone.",
  "verdict": [
    "Glycemic load is glycemic index multiplied by grams of carbohydrate in the serving, divided by 100. A load of 10 or less is usually called low, 11 to 19 moderate, 20 and above high.",
    "Watermelon at an index of about 72 with 6 g of carbohydrate in a 120 g slice is a load of about 4. White rice at 73 with 42 g is about 31.",
    "Portion size moves the load in a straight line and leaves the index alone — which is why a small serving of a high-index food can fit where a large one would not."
  ],
  "category": "Blood sugar",
  "published": "2026-12-22",
  "updated": "2026-12-22",
  "readingMinutes": 9,
  "keywords": [
    "glycemic load formula",
    "glycemic index vs glycemic load",
    "glycemic load food table",
    "gi gl difference",
    "portion glycemic load"
  ],
  "body": [
    {
      "kind": "p",
      "text": "A person who has just read a glycemic index chart pushes the watermelon away because its number is high — higher than many candies. The same chart says white rice is a moderate high too. Both foods are judged by the same single number, yet a normal slice of watermelon and a bowl of rice do not do the same thing to blood sugar. The index measures speed; it does not measure quantity."
    },
    {
      "kind": "p",
      "text": "The short version: glycemic load is glycemic index multiplied by the grams of carbohydrate in the serving, divided by 100. A load of 10 or less is usually called low, 11 to 19 moderate and 20 or more high. Watermelon lands at about 4 for a 120 g slice, while cooked white rice lands at about 31 for a 150 g serving. The multiplication is simple; using it well is about portions."
    },
    {
      "kind": "h2",
      "text": "One formula"
    },
    {
      "kind": "p",
      "text": "Glycemic load equals glycemic index times grams of available carbohydrate, divided by 100. The index is a property of the food and is measured against a reference — glucose or white bread — on a scale where 100 is the reference. The carbohydrate grams are a property of the serving in front of you. Multiply the two and divide by 100, and you have the load of that serving."
    },
    {
      "kind": "p",
      "text": "Available carbohydrate means the carbohydrate that is digested and absorbed — total carbohydrate minus most of the fibre. A food's label usually lists total carbohydrate and fibre separately, so subtract fibre from total carbohydrate before multiplying."
    },
    {
      "kind": "h2",
      "text": "Five foods worked through"
    },
    {
      "kind": "p",
      "text": "The index values below are common reference values. They are approximate: variety, ripeness, cooking time and processing all move the number, and individual responses vary widely even to the same food."
    },
    {
      "kind": "table",
      "caption": "Glycemic index and load for common foods — approximate reference values",
      "head": [
        "Food",
        "Serving",
        "Index",
        "Carbohydrate",
        "Load",
        "Band"
      ],
      "rows": [
        [
          "Watermelon",
          "120 g slice",
          "72",
          "6 g",
          "4.3",
          "Low"
        ],
        [
          "Apple",
          "1 medium",
          "36",
          "21 g",
          "7.6",
          "Low"
        ],
        [
          "Cooked oats",
          "1 cup",
          "55",
          "25 g",
          "13.8",
          "Moderate"
        ],
        [
          "White bread",
          "1 slice, 30 g",
          "75",
          "15 g",
          "11.3",
          "Moderate"
        ],
        [
          "Cooked white rice",
          "150 g",
          "73",
          "42 g",
          "30.7",
          "High"
        ],
        [
          "Baked potato",
          "1 medium",
          "78",
          "30 g",
          "23.4",
          "High"
        ]
      ],
      "note": "Approximate values for illustration. Index and load are averages; individual blood-sugar response depends on the person and the meal as a whole."
    },
    {
      "kind": "p",
      "text": "Watermelon is the clearest demonstration. Its index of about 72 puts it above white bread. But a 120 g slice holds only 6 g of carbohydrate, so 72 x 6 / 100 is 4.3 — a low load. The index punished the food for being fast; the load shows it arrives with very little fuel."
    },
    {
      "kind": "h2",
      "text": "Portion is the lever"
    },
    {
      "kind": "p",
      "text": "Portion size changes the load in a straight line and leaves the index untouched. Halve the serving and the load halves. That is why a small serving of a high-index food can fit into a meal where a large one would not."
    },
    {
      "kind": "p",
      "text": "Combining foods works on the same logic as portioning. A high-load staple served with vegetables, protein and a little fat arrives at the bloodstream more slowly than the same staple eaten alone. That is why the load of one item on a plate is less useful than the load of the plate."
    },
    {
      "kind": "p",
      "text": "White rice shows both directions. At 150 g the load is 30.7, in the high band. At 75 g the carbohydrate drops to 21 g and the load to 15.3 — moderate. A 300 g portion, by contrast, is 60 g of carbohydrate and a load of 43.8, which is high by any reading. The rice did not change; the serving did."
    },
    {
      "kind": "table",
      "caption": "The same rice at three portion sizes",
      "head": [
        "Serving of cooked white rice",
        "Carbohydrate",
        "Load (index 73)",
        "Band"
      ],
      "rows": [
        [
          "75 g",
          "21 g",
          "15.3",
          "Moderate"
        ],
        [
          "150 g",
          "42 g",
          "30.7",
          "High"
        ],
        [
          "300 g",
          "84 g",
          "61.3",
          "High"
        ]
      ],
      "note": "Values assume the same index for every serving. In practice the index of a food is fixed by the test, not by your plate."
    },
    {
      "kind": "h2",
      "text": "What moves the number in real life"
    },
    {
      "kind": "ul",
      "items": [
        "Fibre slows digestion; the same food with more fibre tends to give a flatter curve.",
        "Fat and protein eaten with carbohydrate slow stomach emptying and lower the peak.",
        "Ripeness and cooking raise the index: a ripe banana and a slightly green one are different foods for this purpose.",
        "Individual response varies — two people can respond to the same meal differently, so a home glucose meter or CGM gives the personal answer.",
        "One number for leisure is the point: the load is a planning tool, not a diagnosis."
      ]
    },
    {
      "kind": "h2",
      "text": "How to use it in a meal"
    },
    {
      "kind": "ol",
      "items": [
        "Start with the serving in front of you, not with the food's index.",
        "Multiply the index by the carbohydrate grams of that serving and divide by 100.",
        "Keep the total load of a meal in mind: several moderate items add up fast.",
        "Pair carbohydrate with fibre, protein or fat to slow the rise.",
        "If you monitor blood sugar, check the response after a familiar meal and adjust the portion, not the whole food group."
      ]
    },
    {
      "kind": "p",
      "text": "A meal of rice, vegetables and fish is not judged on the rice alone. The rice adds load; the vegetables add fibre and volume; the fish adds protein and fat. The total is what your blood sugar sees. That is also why swapping a large portion of a high-load staple for a smaller portion plus more vegetables is a smaller change than banning a food."
    },
    {
      "kind": "calc",
      "slug": "glycemic-load",
      "label": "Calculate the glycemic load of a serving",
      "note": "Enter the index and the carbohydrate grams from the label or the table."
    },
    {
      "kind": "calc",
      "slug": "net-carbs",
      "label": "Find the available carbohydrate on a label",
      "note": "Total carbohydrate minus fibre gives the grams to multiply."
    },
    {
      "kind": "calc",
      "slug": "a1c-eag",
      "label": "Translate an A1c into average glucose",
      "note": "Useful context when reviewing a blood-sugar trend with a clinician."
    },
    {
      "kind": "callout",
      "label": "The index is speed, the load is amount",
      "text": "A high-index food eaten in a small portion can carry a lower load than a moderate-index food eaten in a large one. Multiply before deciding, and keep the serving size honest."
    },
    {
      "kind": "h2",
      "text": "Frequently asked questions"
    },
    {
      "kind": "faq",
      "items": [
        {
          "q": "Is glycemic load better than glycemic index?",
          "a": "They answer different questions. The index measures how fast a fixed amount of carbohydrate raises blood sugar; the load combines that with how much you are eating. For planning a meal, the load is more useful."
        },
        {
          "q": "What counts as a low glycemic load?",
          "a": "Common cutoffs are 10 or less for low, 11 to 19 for moderate and 20 or more for high. The cutoffs are conventions, not precise thresholds."
        },
        {
          "q": "Can I eat watermelon if I watch my blood sugar?",
          "a": "For most people a normal slice carries a small glycemic load because it has little carbohydrate. Individual response varies, so check with your own meter if you monitor."
        },
        {
          "q": "Do I subtract fibre from the carbohydrate grams?",
          "a": "Yes. Use available carbohydrate — total carbohydrate minus most of the fibre — before multiplying by the index."
        },
        {
          "q": "Does cooking change glycemic load?",
          "a": "Cooking and processing change the index, and so the load. Pasta cooked al dente has a lower index than soft-cooked, and ripe fruit is higher than under-ripe."
        },
        {
          "q": "Is the glycemic index the same for everyone?",
          "a": "No. The published index is an average across test subjects. Individual responses can differ substantially, which is why the load is a guide and a glucose meter is the personal measure."
        },
        {
          "q": "Can I subtract fibre from the total carbohydrate on a label?",
          "a": "Yes, for the load calculation use available carbohydrate: total carbohydrate minus most of the fibre listed under it. If the label shows total carbohydrate only, use it as an upper estimate."
        },
        {
          "q": "Can I eat white rice and keep a moderate load?",
          "a": "Yes, at a smaller serving. Half a cup of cooked white rice carries about 21 g of carbohydrate and a load near 15 — in the moderate band — especially when served with vegetables and protein."
        }
      ]
    },
    {
      "kind": "p",
      "text": "Multiply the index by the carbohydrate grams and divide by 100. That one line turns a chart that bans foods into a tool for sizing portions — and explains why a watermelon slice and a bowl of white rice do not belong in the same sentence."
    }
  ]
};
