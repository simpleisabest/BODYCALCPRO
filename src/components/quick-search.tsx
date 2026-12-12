"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { CalcIcon } from "./icons";
import type { IndexItem } from "./calculator-index";

export function QuickSearch({ items }: { items: IndexItem[] }) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return items.filter((it) => `${it.name} ${it.tab} ${it.hook} ${it.keys}`.toLowerCase().includes(q)).slice(0, 6);
  }, [items, query]);

  return (
    <div className="relative w-full max-w-xl">
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search: tdee, keto, sleep, a1c…"
          aria-label="Search calculators"
          className="input !h-[54px] !rounded-2xl pl-11 pr-4 text-[0.95rem] shadow-[var(--shadow-card)]"
        />
      </div>

      {query ? (
        <div className="absolute inset-x-0 top-[60px] z-30 overflow-hidden rounded-2xl border border-line bg-card shadow-[var(--shadow-lift)]">
          {results.length ? (
            <ul className="divide-y divide-line">
              {results.map((it) => (
                <li key={it.slug}>
                  <Link href={`/calculators/${it.slug}/`} className="flex items-center gap-3 px-4 py-2.5 hover:bg-surface">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-ink">
                      <CalcIcon name={it.icon} className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.86rem] font-bold text-ink">{it.tab}</span>
                      <span className="block truncate text-[0.73rem] text-muted">{it.hook}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-3 text-[0.82rem] text-body">
              No match. Try “calories”, “fasting”, “sleep” or “water”.
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}
