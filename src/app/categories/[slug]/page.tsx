import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { CalcIcon } from "@/components/icons";
import { OfferGrid } from "@/components/offer-card";
import { categories, byCategory } from "@/lib/calc/registry";
import { categoryCopy } from "@/lib/calc/category-copy";
import { site } from "@/lib/site";
import type { CategoryId } from "@/lib/calc/types";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.id }));
}

type Props = { params: Promise<{ slug: string }> };

const isCategory = (value: string): value is CategoryId => categories.some((c) => c.id === value);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isCategory(slug)) return {};
  const cat = categories.find((c) => c.id === slug)!;
  return {
    title: `${cat.name} calculators`,
    description: `Ten free ${cat.name.toLowerCase()} calculators with instant results and the formula shown. ${cat.blurb}`.slice(0, 158),
    alternates: { canonical: `/categories/${cat.id}/` },
  };
}

const offerByCategory: Record<CategoryId, "sleep-hacking" | "shedplans" | "gluco6" | "mitolyn" | "water-guide"> = {
  "calorie-metabolism": "mitolyn",
  "weight-body": "shedplans",
  "fasting-keto": "shedplans",
  "sleep-recovery": "sleep-hacking",
  "blood-sugar-longevity": "gluco6",
};

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  if (!isCategory(slug)) notFound();
  const category = categories.find((c) => c.id === slug)!;
  const list = byCategory(category.id);
  const copy = categoryCopy[category.id];
  const others = categories.filter((c) => c.id !== category.id);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `${category.name} calculators`,
          url: `${site.url}/categories/${category.id}/`,
          description: category.blurb,
          hasPart: list.map((c) => ({
            "@type": "WebApplication",
            name: c.name,
            url: `${site.url}/calculators/${c.slug}/`,
            applicationCategory: "HealthApplication",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          })),
        }}
      />

      <div className="wrap py-7 sm:py-10">
        <nav aria-label="Breadcrumb" className="text-[0.75rem] text-muted">
          <Link href="/" className="hover:text-brand-ink">
            Home
          </Link>
          <span className="mx-1.5">/</span>
          <Link href="/calculators/" className="hover:text-brand-ink">
            Calculators
          </Link>
          <span className="mx-1.5">/</span>
          <span className="text-body">{category.name}</span>
        </nav>

        <header className="mt-3 max-w-3xl">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-soft text-brand-ink">
            <CalcIcon name={category.icon} className="h-[22px] w-[22px]" />
          </span>
          <h1 className="mt-3 text-[1.9rem] font-extrabold leading-tight tracking-[-0.04em] text-ink sm:text-[2.35rem]">
            {category.name} calculators
          </h1>
          <p className="mt-2 text-[1rem] leading-relaxed text-body">{category.blurb}</p>
        </header>

        <div className="prose-body mt-5 max-w-3xl">
          {copy.intro.map((p) => (
            <p key={p.slice(0, 32)}>{p}</p>
          ))}
        </div>

        <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
          {list.map((c, i) => (
            <li key={c.slug}>
              <Link
                href={`/calculators/${c.slug}/`}
                className="group card flex h-full items-start gap-3 p-4 transition-colors hover:border-brand-line"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface text-body group-hover:bg-brand-soft group-hover:text-brand-ink">
                  <CalcIcon name={c.icon} className="h-[18px] w-[18px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="text-[0.92rem] font-bold text-ink">{c.tab}</span>
                    <span className="text-[0.66rem] font-semibold text-muted">{String(i + 1).padStart(2, "0")}</span>
                  </span>
                  <span className="mt-0.5 block text-[0.78rem] leading-snug text-body">{c.hook}</span>
                </span>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>

        <section className="mt-9 max-w-3xl" aria-labelledby="cat-faq">
          <h2 id="cat-faq" className="text-[1.2rem] font-extrabold tracking-[-0.02em] text-ink">
            Common questions
          </h2>
          <div className="mt-2">
            <FaqList items={copy.faqs} />
          </div>
        </section>

        <section className="mt-9">
          <h2 className="text-[1rem] font-extrabold text-ink">Also in the partner offers</h2>
          <p className="mt-1 max-w-[62ch] text-[0.8rem] text-muted">
            An ad placed next to this category. We may earn a commission; nothing here is needed to use the calculators.
          </p>
          <div className="mt-3">
            <OfferGrid ids={[offerByCategory[category.id]]} />
          </div>
        </section>

        <section className="mt-9">
          <h2 className="text-[1rem] font-extrabold text-ink">Other categories</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {others.map((c) => (
              <Link key={c.id} href={`/categories/${c.id}/`} className="chip">
                <CalcIcon name={c.icon} className="h-3.5 w-3.5" />
                {c.name}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
