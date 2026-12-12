import type { IndexItem } from "@/components/calculator-index";
import { calculators, categories, categoryOf } from "@/lib/calc/registry";

export const indexItems: IndexItem[] = calculators.map((c) => ({
  slug: c.slug,
  name: c.name,
  tab: c.tab,
  hook: c.hook,
  category: c.category,
  categoryName: categoryOf(c).name,
  icon: c.icon,
  keys: c.keywords.join(" "),
}));

export const indexCategories = categories.map((c) => ({ id: c.id, name: c.name, short: c.short }));
