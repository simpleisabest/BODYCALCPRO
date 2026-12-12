import { ArrowUpRight } from "lucide-react";
import { disclosureShort, offers } from "@/lib/calc/offers";
import type { OfferId } from "@/lib/calc/types";

export function OfferCard({ id, line, compact = false }: { id: OfferId; line: string; compact?: boolean }) {
  const offer = offers[id];
  return (
    <aside
      aria-label="Partner offer"
      className={`relative overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface ${compact ? "p-4" : "p-5"}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="flex items-center gap-1.5 text-[0.68rem] font-bold uppercase tracking-[0.1em] text-muted">
            <span className="rounded bg-amber-soft px-1.5 py-0.5 text-amber">Ad</span>
            Partner offer
          </p>
          <h3 className="mt-2 text-[1rem] font-extrabold text-ink">{offer.name}</h3>
        </div>
        <span className="shrink-0 rounded-full border border-line bg-card px-2 py-0.5 text-[0.66rem] font-semibold text-muted">
          {offer.network}
        </span>
      </div>

      <p className="mt-1.5 text-[0.85rem] leading-relaxed text-body">{offer.line}</p>

      <a
        href={offer.url}
        target="_blank"
        rel="sponsored nofollow noopener noreferrer"
        className="btn btn-quiet mt-3 w-full !h-11 !text-[0.87rem]"
      >
        {offer.cta}
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </a>

      {offer.priceNote ? <p className="mt-2 text-[0.72rem] text-muted">{offer.priceNote}</p> : null}

      <p className="mt-2 border-t border-line pt-2 text-[0.68rem] leading-relaxed text-muted">
        {disclosureShort} {offer.disclosure}
      </p>
    </aside>
  );
}

export function OfferGrid({ ids }: { ids: string[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {ids.map((id) => (
        <OfferCard key={id} id={id as OfferId} line="Chosen for this category. Opens the publisher's own page." />
      ))}
    </div>
  );
}
