import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock3 } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { blogCategories, formatDate, postPath, sortedPosts } from "@/lib/blog";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Journal — guides that show the arithmetic",
  description:
    "Practical guides to calorie deficits, TDEE, body fat, fasting windows, sleep timing and A1C — each one written around a published equation and a calculator that runs it.",
  keywords: ["health guides", "calorie deficit guide", "sleep cycle guide", "body fat guide", "a1c explained"],
  alternates: { canonical: "/blog/", types: { "application/rss+xml": `${site.url}/blog/rss.xml` } },
  openGraph: {
    title: "BodyCalcPro Journal — guides that show the arithmetic",
    description:
      "Calorie deficits, TDEE, body fat, fasting, sleep timing and A1C, each explained with the equation and a calculator that runs it.",
    url: `${site.url}/blog/`,
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "BodyCalcPro Journal" }],
  },
};

export default function BlogIndexPage() {
  const [lead, ...rest] = sortedPosts;

  return (
    <div className="wrap py-8 sm:py-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": `${site.url}/blog/#blog`,
          url: `${site.url}/blog/`,
          name: "BodyCalcPro Journal",
          description: "Guides to health numbers that show the formula behind the answer.",
          inLanguage: "en",
          publisher: { "@type": "Organization", name: site.name, url: site.url },
          blogPost: sortedPosts.map((post) => ({
            "@type": "BlogPosting",
            headline: post.title,
            url: `${site.url}${postPath(post.slug)}`,
            datePublished: post.published,
            dateModified: post.updated,
          })),
        }}
      />

      <nav aria-label="Breadcrumb" className="text-[0.75rem] text-muted">
        <Link href="/" className="hover:text-brand-ink">
          Home
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-body">Journal</span>
      </nav>

      <header className="mt-3 max-w-[62ch]">
        <p className="eyebrow flex items-center gap-1.5">
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          Journal · {sortedPosts.length} guides
        </p>
        <h1 className="mt-2 text-[1.9rem] font-extrabold leading-[1.15] tracking-[-0.035em] text-ink sm:text-[2.4rem]">
          The numbers, explained the way the calculators compute them.
        </h1>
        <p className="mt-2.5 text-[0.97rem] leading-relaxed text-body">
          Every guide below starts with a three-line verdict, prints the equation and the assumptions behind its table,
          and ends with the calculator that runs your own figures. No account, nothing stored.
        </p>
      </header>

      {lead ? (
        <section aria-labelledby="lead-post" className="mt-7">
          <h2 id="lead-post" className="sr-only">
            Latest guide
          </h2>
          <Link
            href={postPath(lead.slug)}
            className="group block rounded-[20px] border border-line bg-surface p-5 transition-colors hover:border-brand-line sm:p-6"
          >
            <div className="flex flex-wrap items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.08em] text-muted">
              <span className="rounded-full bg-brand-soft px-2 py-0.5 text-brand-ink">{lead.category}</span>
              <span className="inline-flex items-center gap-1">
                <Clock3 className="h-3 w-3" aria-hidden="true" />
                {lead.readingMinutes} min
              </span>
              <span>{formatDate(lead.updated)}</span>
            </div>
            <h3 className="mt-2.5 text-[1.3rem] font-extrabold leading-snug tracking-[-0.025em] text-ink sm:text-[1.55rem]">
              {lead.title}
            </h3>
            <p className="mt-1.5 max-w-[64ch] text-[0.92rem] leading-relaxed text-body">{lead.lede}</p>
            <span className="mt-3 inline-flex items-center gap-1.5 text-[0.85rem] font-bold text-brand-ink">
              Read the guide
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </Link>
        </section>
      ) : null}

      <section aria-labelledby="all-guides" className="mt-9">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="all-guides" className="text-[1.2rem] font-extrabold tracking-[-0.02em] text-ink">
            All guides
          </h2>
          <ul className="flex flex-wrap gap-1.5">
            {blogCategories.map((c) => (
              <li key={c.name}>
                <span className="chip !h-7 !text-[0.75rem]">
                  {c.name} · {c.count}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <ul className="mt-4 divide-y divide-line overflow-hidden rounded-[20px] border border-line bg-card">
          {rest.map((post) => (
            <li key={post.slug}>
              <Link href={postPath(post.slug)} className="group block px-4 py-4 transition-colors hover:bg-surface sm:px-5">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.7rem] font-bold uppercase tracking-[0.08em] text-muted">
                  <span className="text-brand-ink">{post.category}</span>
                  <span>{formatDate(post.updated)}</span>
                  <span>{post.readingMinutes} min</span>
                </div>
                <h3 className="mt-1 text-[1.02rem] font-extrabold leading-snug text-ink group-hover:text-brand-ink">
                  {post.title}
                </h3>
                <p className="mt-1 text-[0.86rem] leading-relaxed text-body">{post.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <aside className="mt-8 rounded-[18px] border border-line bg-surface p-4 sm:p-5">
        <p className="text-[0.7rem] font-bold uppercase tracking-[0.1em] text-muted">How this journal is funded</p>
        <p className="mt-1.5 text-[0.86rem] leading-relaxed text-body">
          Display advertising pays for hosting. Some guides carry a clearly marked partner link (ClickBank or
          Digistore24), and we may earn a commission if you buy through it — at no extra cost to you. No advertiser
          reviews or edits a calculator, and no formula has been changed to favour a product.
        </p>
        <p className="mt-2 text-[0.86rem] leading-relaxed text-body">
          Health information here is general and educational, never a diagnosis. See the{" "}
          <Link href="/disclaimer/" className="font-semibold text-brand-ink hover:underline">
            medical and affiliate disclaimer
          </Link>
          .
        </p>
      </aside>
    </div>
  );
}
