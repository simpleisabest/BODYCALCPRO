import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Database, FlaskConical, Smartphone, WifiOff } from "lucide-react";
import { QuickSearch } from "@/components/quick-search";
import { CalculatorIndex } from "@/components/calculator-index";
import { CalculatorCard } from "@/components/calculator-card";
import { FaqList } from "@/components/faq-list";
import { OfferGrid } from "@/components/offer-card";
import { JsonLd } from "@/components/json-ld";
import { CalcIcon } from "@/components/icons";
import { indexCategories, indexItems } from "@/lib/calc/index-data";
import { calculators, calcCount, categories, getCalc } from "@/lib/calc/registry";
import { postPath as journalPath, sortedPosts } from "@/lib/blog";
import { site } from "@/lib/site";

const journalPicks = sortedPosts.slice(0, 3);

export const metadata: Metadata = {
  title: "50 free health calculators that show the math",
  description:
    "Calories, body fat, BMI, fasting, keto macros, sleep cycles, hydration and blood sugar. Instant results, formulas shown, nothing stored.",
  alternates: { canonical: "/" },
};

const homeFaqs = [
  {
    q: "Are these calculators accurate?",
    a: "They implement published equations — Mifflin-St Jeor, the US Navy body fat formula, Karvonen zones, the ADAG A1C conversion and others. Predictive equations carry about a 10% individual error, which is why every page shows the formula and a range rather than a single magic number.",
  },
  {
    q: "Do you store what I enter?",
    a: "No. Every calculation runs in your browser. Nothing you type is sent to a server, saved to an account or attached to a profile. Your only stored setting is the light or dark theme, kept in your own browser.",
  },
  {
    q: "Is this medical advice?",
    a: "No. BodyCalcPro is an educational tool. It cannot diagnose a condition, interpret a lab result or replace a clinician. If a number worries you, take it to a doctor rather than acting on it alone.",
  },
  {
    q: "Why are there ads and affiliate links?",
    a: "Ads and marked partner links pay for hosting and keep the calculators free. Affiliate links carry an Ad label, use rel=sponsored, and never change the price you pay. They do not influence the formulas.",
  },
  {
    q: "Does it work offline?",
    a: "Yes, after the first visit. The site is a PWA, so the pages and calculators are cached in your browser. Add it to your home screen and the calculators keep working without a connection.",
  },
  {
    q: "Can I use it on my phone?",
    a: "It is built mobile-first for 390 px screens. Use the share button to send it to yourself, or install it from your browser menu to get an app icon without an app store.",
  },
];

export default function HomePage() {
  const tdee = getCalc("tdee");

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_85%_0%,var(--brand-soft),transparent_70%)]" aria-hidden="true" />
        <div className="wrap relative py-10 sm:py-14 lg:py-16">
          <div className="grid items-center gap-9 lg:grid-cols-[1.08fr_0.92fr]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 text-[0.72rem] font-bold uppercase tracking-[0.08em] text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-mint" aria-hidden="true" />
                Free · No account · Nothing stored
              </p>
              <h1 className="mt-4 text-[2.15rem] font-extrabold leading-[1.04] tracking-[-0.04em] text-ink sm:text-[3rem]">
                Your body, in numbers
                <br className="hidden sm:block" /> you can act on.
              </h1>
              <p className="mt-4 max-w-[46ch] text-[1rem] leading-relaxed text-body">
                {calcCount} calculators for calories, body fat, fasting, sleep and blood sugar. Instant answers, the
                formula behind every one, and nothing that leaves your browser.
              </p>

              <div className="mt-6">
                <QuickSearch items={indexItems} />
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                {categories.map((c) => (
                  <Link key={c.id} href={`/categories/${c.id}/`} className="chip">
                    <CalcIcon name={c.icon} className="h-3.5 w-3.5" />
                    {c.short}
                  </Link>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.76rem] font-semibold text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-mint" aria-hidden="true" /> {calcCount} calculators
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Database className="h-3.5 w-3.5 text-mint" aria-hidden="true" /> No data collected
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <WifiOff className="h-3.5 w-3.5 text-mint" aria-hidden="true" /> Works offline
                </span>
              </div>
            </div>

            <div className="relative hidden sm:block">
              <div className="card overflow-hidden">
                <div className="flex items-center justify-between border-b border-line px-4 py-3">
                  <span className="inline-flex items-center gap-2 text-[0.78rem] font-bold text-ink">
                    <CalcIcon name="flame" className="h-4 w-4 text-brand" />
                    TDEE calculator
                  </span>
                  <span className="rounded-full bg-mint-soft px-2 py-0.5 text-[0.64rem] font-bold uppercase tracking-wide text-mint">
                    Live result
                  </span>
                </div>
                <div className="px-4 py-4">
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.1em] text-muted">Maintenance calories</p>
                  <p className="tnum mt-1 text-[2.6rem] font-extrabold leading-none tracking-[-0.04em] text-ink">
                    2,410
                  </p>
                  <p className="mt-1 text-[0.78rem] text-body">kcal a day · moderately active · BMR 1,555 kcal</p>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {[
                      { l: "Fat loss", v: "1,910" },
                      { l: "Maintain", v: "2,410" },
                      { l: "Lean gain", v: "2,710" },
                    ].map((s) => (
                      <div key={s.l} className="rounded-xl border border-line bg-surface px-2.5 py-2">
                        <p className="text-[0.65rem] font-semibold text-muted">{s.l}</p>
                        <p className="tnum text-[0.85rem] font-bold text-ink">{s.v}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 space-y-2">
                    {[
                      { l: "Fat loss", w: 71 },
                      { l: "Maintain", w: 89 },
                      { l: "Lean gain", w: 100 },
                    ].map((b) => (
                      <div key={b.l} className="flex items-center gap-2">
                        <span className="w-16 text-[0.68rem] font-semibold text-muted">{b.l}</span>
                        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-2">
                          <span className="block h-full rounded-full bg-brand" style={{ width: `${b.w}%` }} />
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 rounded-lg bg-surface px-2.5 py-2 text-[0.7rem] leading-snug text-muted">
                    Example output, not a saved profile. Enter your own numbers on the TDEE page.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap py-10 sm:py-12" aria-labelledby="start-here">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Start here</p>
            <h2 id="start-here" className="mt-1 text-[1.45rem] font-extrabold tracking-[-0.03em] text-ink sm:text-[1.7rem]">
              The three numbers most people need first
            </h2>
          </div>
          <Link href="/calculators/" className="hidden shrink-0 items-center gap-1 text-[0.82rem] font-bold text-brand-ink hover:underline sm:flex">
            All {calcCount} calculators <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            { slug: "tdee", label: "Calories", text: "What you burn on a normal day, and what to eat to change it." },
            { slug: "body-fat-navy", label: "Body fat", text: "A tape measure and three numbers — no scale gymnastics." },
            { slug: "sleep-cycle", label: "Sleep", text: "Bedtimes that end on a 90-minute cycle instead of mid-dream." },
          ].map((item) => {
            const calc = getCalc(item.slug);
            if (!calc) return null;
            return (
              <Link
                key={item.slug}
                href={`/calculators/${calc.slug}/`}
                className="group card p-4 transition-all hover:-translate-y-0.5 hover:border-brand-line hover:shadow-[var(--shadow-lift)]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand-ink">
                  <CalcIcon name={calc.icon} />
                </span>
                <p className="mt-3 text-[0.68rem] font-bold uppercase tracking-[0.09em] text-muted">{item.label}</p>
                <p className="mt-0.5 text-[1rem] font-extrabold text-ink">{calc.tab}</p>
                <p className="mt-1 text-[0.8rem] leading-relaxed text-body">{item.text}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-[0.78rem] font-bold text-brand-ink">
                  Open calculator
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section id="calculators" className="border-t border-line bg-surface/60">
        <div className="wrap py-10 sm:py-12">
          <div className="mb-4">
            <p className="eyebrow">The full set</p>
            <h2 className="mt-1 text-[1.45rem] font-extrabold tracking-[-0.03em] text-ink sm:text-[1.7rem]">
              All {calcCount} calculators
            </h2>
            <p className="mt-1 max-w-[62ch] text-[0.9rem] leading-relaxed text-body">
              Five categories, ten calculators each. Search by what you want to know — every page works the same way:
              enter your numbers, read the result, see the formula.
            </p>
          </div>
          <CalculatorIndex items={indexItems} categories={indexCategories} />
        </div>
      </section>

      <section className="wrap py-10 sm:py-12" aria-labelledby="how">
        <p className="eyebrow">How it works</p>
        <h2 id="how" className="mt-1 text-[1.45rem] font-extrabold tracking-[-0.03em] text-ink sm:text-[1.7rem]">
          No account, no upload, no guesswork
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            {
              icon: FlaskConical,
              title: "Published formulas only",
              body: "Each calculator names its equation — Mifflin-St Jeor, US Navy, Karvonen, ADAG. You can check the arithmetic.",
            },
            {
              icon: Database,
              title: "Calculated in your browser",
              body: "Your height, weight and lab values never leave the device. There is no account and no database of users.",
            },
            {
              icon: Smartphone,
              title: "Built for a phone",
              body: "390 px first, tap targets at 44 px, and a light or dark mode that follows your choice. Install it like an app.",
            },
          ].map((f) => (
            <div key={f.title} className="card p-4">
              <f.icon className="h-5 w-5 text-brand" aria-hidden="true" />
              <h3 className="mt-2.5 text-[0.95rem] font-extrabold text-ink">{f.title}</h3>
              <p className="mt-1 text-[0.82rem] leading-relaxed text-body">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-surface/60">
        <div className="wrap py-10 sm:py-12" aria-labelledby="journal">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Journal</p>
              <h2 id="journal" className="mt-1 text-[1.45rem] font-extrabold tracking-[-0.03em] text-ink sm:text-[1.7rem]">
                The arithmetic behind the answer
              </h2>
              <p className="mt-1 max-w-[62ch] text-[0.86rem] leading-relaxed text-body">
                Guides that print the equation, the assumptions and the calculator — so a result can be checked rather
                than trusted.
              </p>
            </div>
            <Link href="/blog/" className="inline-flex items-center gap-1 text-[0.86rem] font-bold text-brand-ink">
              All guides
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {journalPicks.map((post) => (
              <Link
                key={post.slug}
                href={journalPath(post.slug)}
                className="group card flex flex-col p-4 transition-colors hover:border-brand-line"
              >
                <p className="text-[0.66rem] font-bold uppercase tracking-[0.1em] text-brand-ink">{post.category}</p>
                <h3 className="mt-1 text-[0.98rem] font-extrabold leading-snug text-ink group-hover:text-brand-ink">
                  {post.title}
                </h3>
                <p className="mt-1 line-clamp-3 text-[0.82rem] leading-relaxed text-body">{post.description}</p>
                <span className="mt-auto pt-2 text-[0.76rem] font-semibold text-muted">{post.readingMinutes} min read</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-surface/60">
        <div className="wrap py-10 sm:py-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Partner offers</p>
              <h2 className="mt-1 text-[1.35rem] font-extrabold tracking-[-0.03em] text-ink">
                Optional products, clearly marked
              </h2>
              <p className="mt-1 max-w-[62ch] text-[0.86rem] leading-relaxed text-body">
                These are the offers we place next to relevant calculators. They are ads: we may earn a commission, the
                price is the publisher's, and nothing here is needed to use the site.
              </p>
            </div>
          </div>
          <div className="mt-4">
            <OfferGrid ids={["sleep-hacking", "shedplans", "gluco6"]} />
          </div>
        </div>
      </section>

      <section className="wrap py-10 sm:py-12" aria-labelledby="faq">
        <p className="eyebrow">Questions</p>
        <h2 id="faq" className="mt-1 text-[1.45rem] font-extrabold tracking-[-0.03em] text-ink sm:text-[1.7rem]">
          Straight answers
        </h2>
        <div className="mt-4 max-w-3xl">
          <FaqList items={homeFaqs} />
        </div>
      </section>

      <section className="wrap pb-4">
        <div className="card p-5 sm:p-6">
          <p className="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-muted">Medical note</p>
          <p className="mt-2 max-w-[80ch] text-[0.82rem] leading-relaxed text-body">
            BodyCalcPro provides general health information and estimates. It is not medical advice, diagnosis or
            treatment, and it does not replace a consultation with a qualified clinician. If you are pregnant, managing
            a chronic condition, taking prescription medication or worried about a result, talk to a doctor before
            changing your diet, training or supplements.
          </p>
          <p className="mt-2 text-[0.82rem] text-body">
            Questions or a correction?{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-brand-ink hover:underline">
              {site.email}
            </a>
          </p>
        </div>
      </section>

      <div className="hidden lg:block">
        <div className="wrap pb-10">
          <div className="card p-5">
            <p className="eyebrow">Try it now</p>
            <div className="mt-3">
              <CalculatorCard slug={tdee ? tdee.slug : "tdee"} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
