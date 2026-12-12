export type Values = Record<string, number | string>;

export type Dim = "mass" | "length";

export interface NumberField {
  kind: "number";
  key: string;
  label: string;
  /** Unit shown next to the input, in the default (metric) reading. */
  unit?: string;
  /** When set, the value follows the calculator's metric/imperial toggle. */
  dim?: Dim;
  min?: number;
  max?: number;
  step?: number;
  defaultValue: number;
  hint?: string;
  /** Only rendered when another field has this value (e.g. hip circumference for women). */
  showIf?: { key: string; equals: string };
}

export interface SelectField {
  kind: "select";
  key: string;
  label: string;
  options: { value: string; label: string }[];
  defaultValue: string;
  hint?: string;
  showIf?: { key: string; equals: string };
}

export interface TimeField {
  kind: "time";
  key: string;
  label: string;
  defaultValue: string;
  hint?: string;
  showIf?: { key: string; equals: string };
}

export type Field = NumberField | SelectField | TimeField;

export type Tone = "good" | "watch" | "high";

export interface CalcResult {
  primary: { label: string; value: string; hint?: string };
  secondary?: { label: string; value: string }[];
  band?: { tone: Tone; title: string; detail: string };
  rows?: { label: string; value: string; note?: string }[];
  bars?: { label: string; value: string; ratio: number; caption?: string }[];
  note?: string;
}

export type CategoryId =
  | "calorie-metabolism"
  | "weight-body"
  | "fasting-keto"
  | "sleep-recovery"
  | "blood-sugar-longevity";

export type OfferId =
  | "mitolyn"
  | "alpilean"
  | "teaburn"
  | "leanbiome"
  | "javaburn"
  | "gluco6"
  | "shedplans"
  | "sleep-hacking"
  | "water-guide"
  | "garden-kit";

export interface Calc {
  slug: string;
  category: CategoryId;
  name: string;
  tab: string;
  icon: string;
  hook: string;
  summary: string;
  keywords: string[];
  fields: Field[];
  compute: (v: Values) => CalcResult;
  /** Two or three short paragraphs of original explanation. */
  what: string[];
  /** How the result is produced, as a short numbered list. */
  how: string[];
  bands?: { range: string; label: string; tone: Tone }[];
  faqs: { q: string; a: string }[];
  offer: OfferId;
  offerLine: string;
}

export interface Category {
  id: CategoryId;
  name: string;
  short: string;
  icon: string;
  blurb: string;
}

export const categories: Category[] = [
  {
    id: "calorie-metabolism",
    name: "Calorie & Metabolism",
    short: "Calories",
    icon: "flame",
    blurb:
      "What your body burns at rest, what it burns on a normal day, and how big a deficit you can actually hold.",
  },
  {
    id: "weight-body",
    name: "Weight & Body Composition",
    short: "Body",
    icon: "scale",
    blurb:
      "BMI, body fat, waist ratios and goal timelines — the numbers that describe your body instead of guessing.",
  },
  {
    id: "fasting-keto",
    name: "Intermittent Fasting & Keto",
    short: "Fasting",
    icon: "timer",
    blurb:
      "Eating windows, macros, protein targets and hydration for low-carb and time-restricted eating.",
  },
  {
    id: "sleep-recovery",
    name: "Sleep & Recovery",
    short: "Sleep",
    icon: "moon",
    blurb:
      "Bedtimes that fit 90-minute cycles, caffeine cutoffs, sleep debt and recovery readiness.",
  },
  {
    id: "blood-sugar-longevity",
    name: "Blood Sugar, Hydration & Longevity",
    short: "Vitals",
    icon: "heart",
    blurb:
      "A1C, glycemic load, heart-rate zones, VO2 max and the daily habits that move long-term risk.",
  },
];
