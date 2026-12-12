"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { CalcIcon } from "./icons";

export interface IndexItem {
  slug: string;
  name: string;
  tab: string;
  hook: string;
  category: string;
  categoryName: string;
  icon: string;
  keys: string;
}

export function CalculatorIndex({ items, categories }: { items: IndexItem[]; categories: { id: string; name: string; short: string }[] }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<string>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      if (cat !== "all" && it.category !== cat) return false;
      if (!q) return true;
      return `${it.name} ${it.tab} ${it.hook} ${it.keys}`.toLowerCase().includes(q);
    });
  }, [items, query, cat]);

  const grouped = useMemo(() => {
    return categories
      .map((c) => ({ ...c, list: filtered.filter((i) => i.category === c.id) }))
      .filter((c) => c.list.length > 0);
  }, [filtered, categories]);

  return (
    <div>
      <div className="sticky top-[60px] z-20 -mx-[18px] border-b border-line bg-page/95 px-4 py-3 backdrop-blur sm:top-[64px] sm:mx-0 sm:rounded-2xl sm:border sm:px-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search: tdee, keto, sleep, a1c…"
            aria-label="Search calculators"
            className="input !h-11 !rounded-xl pl-10 pr-10 text-[0.9rem]"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-surface hover:text-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setCat("all")}
            className={`chip shrink-0 ${cat === "all" ? "!border-brand-line !bg-brand-soft !text-brand-ink" : ""}`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={`chip shrink-0 ${cat === c.id ? "!border-brand-line !bg-brand-soft !text-brand-ink" : ""}`}
            >
              {c.short}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-[0.78rem] font-semibold text-muted" aria-live="polite">
        {filtered.length} calculator{filtered.length === 1 ? "" : "s"}
      </p>

      {grouped.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-line bg-surface p-6 text-center">
          <p className="text-[0.9rem] font-bold text-ink">Nothing matched “{query}”.</p>
          <p className="mt-1 text-[0.82rem] text-body">
            Try a broader term such as calories, weight, fasting, sleep, water or sugar.
          </p>
        </div>
      ) : (
        <div className="mt-3 space-y-7">
          {grouped.map((group) => (
            <section key={group.id} aria-labelledby={`cat-${group.id}`}>
              <div className="flex items-baseline justify-between gap-2">
                <h2 id={`cat-${group.id}`} className="text-[1rem] font-extrabold text-ink">
                  {group.name}
                </h2>
                <Link href={`/categories/${group.id}/`} className="text-[0.75rem] font-semibold text-brand-ink hover:underline">
                  Category page
                </Link>
              </div>
              <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                {group.list.map((it) => (
                  <li key={it.slug}>
                    <Link
                      href={`/calculators/${it.slug}/`}
                      className="group flex h-full items-start gap-3 rounded-2xl border border-line bg-card p-3.5 transition-colors hover:border-brand-line hover:bg-brand-soft/40"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface text-body group-hover:bg-card group-hover:text-brand-ink">
                        <CalcIcon name={it.icon} className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[0.86rem] font-bold text-ink">{it.tab}</span>
                        <span className="mt-0.5 block text-[0.75rem] leading-snug text-muted">{it.hook}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
