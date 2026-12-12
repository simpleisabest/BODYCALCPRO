import { Plus } from "lucide-react";

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line overflow-hidden rounded-[var(--radius-card)] border border-line bg-card">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-3 px-4 py-3.5 text-[0.9rem] font-bold text-ink hover:bg-surface sm:px-5">
            <span>{item.q}</span>
            <Plus
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-open:rotate-45"
            />
          </summary>
          <p className="px-4 pb-4 text-[0.86rem] leading-relaxed text-body sm:px-5">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
