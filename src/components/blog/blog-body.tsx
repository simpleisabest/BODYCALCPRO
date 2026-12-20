import Link from "next/link";
import { ArrowRight, Calculator, Info } from "lucide-react";
import { getCalc } from "@/lib/calc/registry";
import { OfferCard } from "@/components/offer-card";
import type { Block } from "@/lib/blog/types";

/** Inline markup: `**bold**` and `[label](href)`. No HTML is injected. */
function rich(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean);
  return tokens.map((token, i) => {
    if (token.startsWith("**") && token.endsWith("**")) {
      return (
        <strong key={i} className="font-bold text-ink">
          {token.slice(2, -2)}
        </strong>
      );
    }
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
    if (link) {
      const label = link[1] ?? "";
      const href = link[2] ?? "";
      const external = href.startsWith("http");
      if (external) {
        return (
          <a
            key={i}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand-ink underline decoration-brand-line underline-offset-2 hover:decoration-brand-ink"
          >
            {label}
          </a>
        );
      }
      return (
        <Link key={i} href={href} className="font-semibold text-brand-ink underline decoration-brand-line underline-offset-2 hover:decoration-brand-ink">
          {label}
        </Link>
      );
    }
    return <span key={i}>{token}</span>;
  });
}

function DataTable({ head, rows, caption, note }: Extract<Block, { kind: "table" }>) {
  return (
    <figure className="my-5">
      <div className="overflow-x-auto rounded-[14px] border border-line bg-card">
        <table className="w-full min-w-[34rem] border-collapse text-left text-[0.85rem]">
          <thead>
            <tr className="bg-surface">
              {head.map((h) => (
                <th key={h} scope="col" className="whitespace-nowrap px-3 py-2.5 text-[0.72rem] font-bold uppercase tracking-[0.06em] text-muted">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, ri) => (
              <tr key={ri} className="border-t border-line align-top">
                {row.map((cell, ci) => (
                  <td
                    key={ci}
                    className={`px-3 py-2.5 ${ci === 0 ? "font-bold text-ink" : "text-body"} ${ci > 0 ? "tnum" : ""}`}
                  >
                    {rich(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption ? <figcaption className="mt-2 text-[0.75rem] text-muted">{caption}</figcaption> : null}
      {note ? (
        <p className="mt-2 flex gap-1.5 text-[0.75rem] leading-relaxed text-muted">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{rich(note)}</span>
        </p>
      ) : null}
    </figure>
  );
}

function CalcCard({ slug, label, note }: Extract<Block, { kind: "calc" }>) {
  const calc = getCalc(slug);
  if (!calc) return null;
  return (
    <div className="my-4 rounded-[16px] border border-brand-line bg-brand-soft p-4">
      <p className="flex items-center gap-1.5 text-[0.68rem] font-bold uppercase tracking-[0.1em] text-brand-ink">
        <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
        Run your numbers
      </p>
      <p className="mt-1.5 text-[0.95rem] font-extrabold leading-snug text-ink">{label ?? calc.tab}</p>
      {note ? <p className="mt-1 text-[0.8rem] leading-relaxed text-body">{note}</p> : null}
      <Link href={`/calculators/${calc.slug}/`} className="btn btn-primary mt-3 !h-11 w-full !text-[0.88rem]">
        Open the {calc.name.toLowerCase()}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  );
}


function EmbedTools({ label, note, tool, game }: Extract<Block, { kind: "embed" }>) {
  return (
    <section className="my-6 rounded-[16px] border border-line bg-card p-3 sm:p-4">
      <p className="text-[0.7rem] font-bold uppercase tracking-[0.08em] text-brand-ink">
        {label ?? "Try it yourself"}
      </p>
      {note ? <p className="mt-1 text-[0.8rem] leading-relaxed text-body">{note}</p> : null}
      {tool ? (
        <div className="mt-3">
          <p className="text-[0.86rem] font-extrabold text-ink">{tool.title}</p>
          <iframe
            src={tool.src}
            title={tool.title}
            loading="lazy"
            className="mt-2 w-full rounded-[12px] border border-line bg-card"
            style={{ height: 520 }}
          />
        </div>
      ) : null}
      {game ? (
        <div className="mt-3">
          <p className="text-[0.86rem] font-extrabold text-ink">{game.title}</p>
          <iframe
            src={game.src}
            title={game.title}
            loading="lazy"
            className="mt-2 w-full rounded-[12px] border border-line bg-card"
            style={{ height: 560 }}
          />
        </div>
      ) : null}
      <div className="mt-3 flex flex-wrap gap-2">
        <a href="https://neostools.com/en" target="_blank" rel="noopener" className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1.5 text-[0.78rem] font-bold text-ink hover:bg-surface">
          More free tools
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        <a href="https://challenzia.com" target="_blank" rel="noopener" className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1.5 text-[0.78rem] font-bold text-ink hover:bg-surface">
          More games
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export function BlogBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose-blog">
      {blocks.map((block, i) => {
        switch (block.kind) {
          case "p":
            return (
              <p key={i} className="mb-3.5 text-[0.97rem] leading-[1.78] text-body">
                {rich(block.text)}
              </p>
            );
          case "h2":
            return (
              <h2
                key={i}
                id={block.id}
                className="mt-8 mb-2.5 text-[1.18rem] font-extrabold tracking-[-0.022em] text-ink sm:text-[1.3rem]"
              >
                {block.text}
              </h2>
            );
          case "ul":
            return (
              <ul key={i} className="mb-4 list-disc space-y-1.5 pl-5">
                {block.items.map((item, j) => (
                  <li key={j} className="text-[0.93rem] leading-relaxed text-body">
                    {rich(item)}
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="mb-4 list-decimal space-y-1.5 pl-5">
                {block.items.map((item, j) => (
                  <li key={j} className="text-[0.93rem] leading-relaxed text-body">
                    {rich(item)}
                  </li>
                ))}
              </ol>
            );
          case "table":
            return <DataTable key={i} {...block} />;
          case "callout":
            return (
              <aside key={i} className="my-5 rounded-[16px] border border-line bg-surface p-4">
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.1em] text-muted">{block.label}</p>
                <p className="mt-1.5 text-[0.92rem] leading-relaxed text-body">{rich(block.text)}</p>
              </aside>
            );
          case "embed":
            return <EmbedTools key={i} {...block} />;
          case "calc":
            return <CalcCard key={i} {...block} />;
          case "offer":
            return (
              <div key={i} className="my-5">
                <OfferCard id={block.id} line={block.line} />
              </div>
            );
          case "faq":
            return (
              <div key={i} className="mt-8">
                <h2 className="mb-2 text-[1.18rem] font-extrabold tracking-[-0.022em] text-ink sm:text-[1.3rem]">
                  Questions people ask
                </h2>
                <div className="divide-y divide-line overflow-hidden rounded-[16px] border border-line bg-card">
                  {block.items.map((item) => (
                    <details key={item.q} className="group px-4 py-3">
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-3 text-[0.92rem] font-bold text-ink">
                        {item.q}
                        <span className="mt-0.5 text-muted transition-transform group-open:rotate-45" aria-hidden="true">
                          +
                        </span>
                      </summary>
                      <p className="mt-2 text-[0.88rem] leading-relaxed text-body">{rich(item.a)}</p>
                    </details>
                  ))}
                </div>
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
