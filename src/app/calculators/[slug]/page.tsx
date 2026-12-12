import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, Info, Lock, ShieldCheck } from "lucide-react";
import { CalculatorCard } from "@/components/calculator-card";
import { FaqList } from "@/components/faq-list";
import { RelatedCalculators } from "@/components/related-calculators";
import { JsonLd } from "@/components/json-ld";
import { calculators, categoryOf, getCalc, relatedTo } from "@/lib/calc/registry";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return calculators.map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const calc = getCalc(slug);
  if (!calc) return {};
  return {
    title: `${calc.name} — free & instant`,
    description: calc.summary,
    keywords: calc.keywords,
    alternates: { canonical: `/calculators/${calc.slug}/` },
    openGraph: {
      title: `${calc.name} — free and instant`,
      description: calc.summary,
      url: `${site.url}/calculators/${calc.slug}/`,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: calc.name }],
    },
  };
}

export default async function CalculatorPage({ params }: Props) {
  const { slug } = await params;
  const calc = getCalc(slug);
  if (!calc) notFound();

  const category = categoryOf(calc);
  const related = relatedTo(calc, 4);

  const faqLd = {
    "@type": "FAQPage",
    mainEntity: calc.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebApplication",
              name: calc.name,
              url: `${site.url}/calculators/${calc.slug}/`,
              description: calc.summary,
              applicationCategory: "HealthApplication",
              operatingSystem: "Any",
              browserRequirements: "Requires JavaScript",
              isAccessibleForFree: true,
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
              featureList: calc.keywords,
              publisher: { "@id": `${site.url}/#org` },
            },
            faqLd,
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: site.url },
                { "@type": "ListItem", position: 2, name: category.name, item: `${site.url}/categories/${category.id}/` },
                { "@type": "ListItem", position: 3, name: calc.name, item: `${site.url}/calculators/${calc.slug}/` },
              ],
            },
          ],
        }}
      />

      <div className="wrap py-7 sm:py-9">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-[0.75rem] text-muted">
          <Link href="/" className="hover:text-brand-ink">
            Home
          </Link>
          <span>/</span>
          <Link href={`/categories/${category.id}/`} className="hover:text-brand-ink">
            {category.name}
          </Link>
          <span>/</span>
          <span className="text-body">{calc.tab}</span>
        </nav>

        <header className="mt-3 max-w-3xl">
          <h1 className="text-[1.9rem] font-extrabold leading-[1.08] tracking-[-0.04em] text-ink sm:text-[2.4rem]">
            {calc.name}
          </h1>
          <p className="mt-2 text-[1rem] leading-relaxed text-body">{calc.hook}</p>
          <ul className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[0.74rem] font-semibold text-muted">
            <li className="inline-flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-mint" aria-hidden="true" /> Calculated in your browser
            </li>
            <li className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-mint" aria-hidden="true" /> Formula shown
            </li>
            <li className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" /> Reviewed December 2026
            </li>
            <li className="inline-flex items-center gap-1.5">
              <Info className="h-3.5 w-3.5 text-muted" aria-hidden="true" /> Partner links are marked and earn a commission
            </li>
          </ul>
        </header>

        <div className="mt-6">
          <CalculatorCard slug={calc.slug} />
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
          <div className="min-w-0">
            <section aria-labelledby="what">
              <h2 id="what" className="text-[1.2rem] font-extrabold tracking-[-0.02em] text-ink">
                What this number means
              </h2>
              <div className="prose-body mt-2">
                {calc.what.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
            </section>

            {calc.bands && calc.bands.length > 0 ? (
              <section className="mt-7" aria-labelledby="bands">
                <h2 id="bands" className="text-[1.2rem] font-extrabold tracking-[-0.02em] text-ink">
                  Reading the result
                </h2>
                <div className="mt-2 overflow-hidden rounded-2xl border border-line">
                  <table className="w-full text-left text-[0.85rem]">
                    <thead className="bg-surface text-[0.72rem] uppercase tracking-wide text-muted">
                      <tr>
                        <th scope="col" className="px-4 py-2 font-bold">
                          Range
                        </th>
                        <th scope="col" className="px-4 py-2 font-bold">
                          What it generally means
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line bg-card">
                      {calc.bands.map((b) => (
                        <tr key={b.range}>
                          <td className="whitespace-nowrap px-4 py-2.5 font-semibold text-ink">{b.range}</td>
                          <td className="px-4 py-2.5 text-body">{b.label}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            ) : null}

            <section className="mt-7" aria-labelledby="how">
              <h2 id="how" className="text-[1.2rem] font-extrabold tracking-[-0.02em] text-ink">
                How the number is built
              </h2>
              <ol className="mt-2 space-y-2">
                {calc.how.map((step, i) => (
                  <li key={step.slice(0, 24)} className="flex gap-3 rounded-xl border border-line bg-card px-3.5 py-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-[0.7rem] font-bold text-brand-ink">
                      {i + 1}
                    </span>
                    <span className="text-[0.86rem] leading-relaxed text-body">{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="mt-7" aria-labelledby="faq">
              <h2 id="faq" className="text-[1.2rem] font-extrabold tracking-[-0.02em] text-ink">
                Frequently asked
              </h2>
              <div className="mt-2">
                <FaqList items={calc.faqs} />
              </div>
            </section>

            <section className="mt-7" aria-labelledby="related">
              <div className="flex items-end justify-between gap-3">
                <h2 id="related" className="text-[1.2rem] font-extrabold tracking-[-0.02em] text-ink">
                  Related calculators
                </h2>
                <Link href={`/categories/${category.id}/`} className="flex items-center gap-1 text-[0.78rem] font-bold text-brand-ink hover:underline">
                  All {category.short.toLowerCase()}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
              <div className="mt-2">
                <RelatedCalculators items={related} />
              </div>
            </section>
          </div>

          <aside className="space-y-3">
            <div className="rounded-2xl border border-amber-line bg-amber-soft p-4">
              <p className="text-[0.72rem] font-bold uppercase tracking-[0.09em] text-amber">Not medical advice</p>
              <p className="mt-1 text-[0.8rem] leading-relaxed text-body">
                This calculator is an educational estimate. It cannot diagnose a condition or replace a clinician. Do
                not change medication, treatment or a prescribed diet based on it.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-4">
              <p className="text-[0.72rem] font-bold uppercase tracking-[0.09em] text-muted">Quick links</p>
              <ul className="mt-2 space-y-1.5 text-[0.82rem]">
                <li>
                  <Link href="/" className="text-body hover:text-brand-ink">
                    All calculators
                  </Link>
                </li>
                <li>
                  <a href={`mailto:${site.email}?subject=${encodeURIComponent(`Correction: ${calc.name}`)}`} className="text-body hover:text-brand-ink">
                    Report a correction
                  </a>
                </li>
                <li>
                  <Link href="/disclaimer/" className="text-body hover:text-brand-ink">
                    Full disclaimer
                  </Link>
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-line bg-card p-4">
              <p className="text-[0.72rem] font-bold uppercase tracking-[0.09em] text-muted">Evidence note</p>
              <p className="mt-1 text-[0.78rem] leading-relaxed text-body">
                Predictive equations give a central estimate for a population, not an exact value for one person.
                Treat every result as a starting point to test against your own measurements.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
