import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CalcIcon } from "./icons";
import { categoryOf, type Calc } from "@/lib/calc/registry";

export function RelatedCalculators({ items }: { items: Calc[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((c) => (
        <Link
          key={c.slug}
          href={`/calculators/${c.slug}/`}
          className="group card flex items-start gap-3 p-4 transition-colors hover:border-brand-line"
        >
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-ink">
            <CalcIcon name={c.icon} className="h-[18px] w-[18px]" />
          </span>
          <span className="min-w-0">
            <span className="flex items-center gap-1 text-[0.88rem] font-bold text-ink">
              {c.tab}
              <ArrowRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
            <span className="mt-0.5 block text-[0.76rem] leading-snug text-muted">{c.hook}</span>
            <span className="mt-1 block text-[0.68rem] font-semibold uppercase tracking-[0.06em] text-muted">
              {categoryOf(c).short}
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}
