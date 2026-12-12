import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { CalculatorIndex } from "@/components/calculator-index";
import { FaqList } from "@/components/faq-list";
import { indexCategories, indexItems } from "@/lib/calc/index-data";
import { calculators, categories } from "@/lib/calc/registry";

const faqs = [
  {
    q: "How are these numbers calculated?",
    a: "Each page implements a published equation and writes it out under “How the number is built”. Where the evidence gives a range, the page shows the range instead of a single false precision point.",
  },
  {
    q: "Do I need to create an account?",
    a: "No. There is no sign-up, no email capture and no saved profile. Calculations happen in your browser and disappear when you close the tab.",
  },
  {
    q: "Is the site free?",
    a: "Yes. Ads and clearly marked affiliate links cover the hosting cost. The calculators are free, without a limit or paywall.",
  },
  {
    q: "Can I use this on a phone?",
    a: "Yes, it is built mobile-first. Install it from your browser menu and the calculators work offline after the first visit.",
  },
];

export const metadata = {
  title: "All 50 health calculators",
  description:
    "Browse all 50 BodyCalcPro calculators: TDEE, BMR, macros, body fat, BMI, fasting windows, keto macros, sleep cycles, caffeine cutoff, A1C, heart-rate zones and more.",
  alternates: { canonical: "/calculators/" },
};

export default function CalculatorsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "All BodyCalcPro health calculators",
          url: "https://bodycalcpro.com/calculators/",
          hasPart: calculators.map((c) => ({
            "@type": "WebApplication",
            name: c.name,
            url: `https://bodycalcpro.com/calculators/${c.slug}/`,
            applicationCategory: "HealthApplication",
            operatingSystem: "Any",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          })),
        }}
      />

      <div className="wrap py-8 sm:py-10">
        <nav aria-label="Breadcrumb" className="text-[0.75rem] text-muted">
          <Link href="/" className="hover:text-brand-ink">
            Home
          </Link>
          <span className="mx-1.5">/</span>
          <span className="text-body">Calculators</span>
        </nav>

        <h1 className="mt-3 text-[1.85rem] font-extrabold leading-tight tracking-[-0.035em] text-ink sm:text-[2.3rem]">
          All {calculators.length} calculators
        </h1>
        <p className="mt-2 max-w-[62ch] text-[0.95rem] leading-relaxed text-body">
          Search by what you want to know, or browse by category. Every calculator is free, works on a phone and shows
          the formula it uses.
        </p>

        <div className="mt-5">
          <CalculatorIndex items={indexItems} categories={indexCategories} />
        </div>

        <section className="mt-10">
          <h2 className="text-[1.15rem] font-extrabold text-ink">Questions</h2>
          <div className="mt-3">
            <FaqList items={faqs} />
          </div>
        </section>

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((c) => (
            <Link key={c.id} href={`/categories/${c.id}/`} className="chip">
              {c.name}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
    </>
  );
}
