import type { Calc, Category, CategoryId } from "./types";
import { categories } from "./types";
import { calorieCalculators } from "./calorie-metabolism";
import { bodyCalculators } from "./weight-body";
import { fastingCalculators } from "./fasting-keto";
import { sleepCalculators } from "./sleep-recovery";
import { vitalCalculators } from "./vitals";

export const calculators: Calc[] = [
  ...calorieCalculators,
  ...bodyCalculators,
  ...fastingCalculators,
  ...sleepCalculators,
  ...vitalCalculators,
];

export const calcCount = calculators.length;

export const getCalc = (slug: string): Calc | undefined => calculators.find((c) => c.slug === slug);

export const byCategory = (id: CategoryId): Calc[] => calculators.filter((c) => c.category === id);

export const categoryOf = (calc: Calc): Category =>
  categories.find((c) => c.id === calc.category) ?? categories[0]!;

export const relatedTo = (calc: Calc, count = 4): Calc[] => {
  const same = calculators.filter((c) => c.category === calc.category && c.slug !== calc.slug);
  if (same.length >= count) return same.slice(0, count);
  const others = calculators.filter((c) => c.category !== calc.category && c.slug !== calc.slug);
  return [...same, ...others].slice(0, count);
};

export { categories };
export type { Calc, Category, CategoryId };
