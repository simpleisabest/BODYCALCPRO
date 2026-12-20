import type { Metadata } from "next";
import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock3, RefreshCw } from "lucide-react";
import { BlogBody } from "@/components/blog/blog-body";
import { JsonLd } from "@/components/json-ld";
import { formatDate, getPost, postPath, posts, relatedPosts, type Block } from "@/lib/blog";
import { site } from "@/lib/site";
import type { CSSProperties } from "react";
import {
  BlogInteractiveDock,
  DockCompare,
  FaqSolutionLink,
  InlinePick,
  QuickVerdictLink,
  UpdatedBadge,
  type DockNextTool,
} from "@/components/BlogInteractiveDock";
import { partnerDiagnostic, partnerOffers } from "@/lib/partner-offers";
import { quizzes } from "@/lib/blog/quiz";

const DOCK_SKIP = /faq|frequently asked|further reading|related|conclusion|summary|quick answer|\?$|？$/i;
const DOCK_FALLBACK = [
  "I used my own numbers, not a generic daily calorie figure",
  "I checked the section that applies to my goal before changing anything",
  "I know which number in this guide I can measure myself",
  "I wrote down the one figure I still need to confirm",
  "I tried the calculator below with my own numbers",
];

/** 글 내용(소제목·짧은 목록)에서 자가진단 5~8문항을 뽑는다(2026-12-19). */
function checklistItems(blocks: readonly Block[]): string[] {
  const out: string[] = [];
  const add = (raw: string, max = 68) => {
    const t = raw.replace(/^\d+[.)]\s*/, "").replace(/\s+/g, " ").trim().replace(/[.。]+$/, "");
    if (t.length < 4 || t.length > max || DOCK_SKIP.test(t)) return;
    if (out.some((x) => x === t || x.includes(t) || t.includes(x))) return;
    out.push(t);
  };
  for (const b of blocks) if (b.kind === "h2" && b.text) add(b.text);
  if (out.length < 5) {
    for (const b of blocks) {
      if ((b.kind !== "ul" && b.kind !== "ol") || !b.items) continue;
      for (const item of b.items) if (out.length < 8) add(item, 60);
    }
  }
  for (const f of DOCK_FALLBACK) {
    if (out.length >= 5) break;
    out.push(f);
  }
  return out.slice(0, 8);
}

/** 본문 40% 지점에서 가장 가까운 소제목 앞에 위젯을 끼워 넣는다. */
function dockInsertIndex(blocks: readonly Block[]): number {
  const n = blocks.length;
  const target = Math.floor(n * 0.4);
  const isHead = (i: number) => blocks[i]?.kind === "h2";
  for (let i = target; i < n - 2; i++) if (isHead(i)) return i;
  for (let i = target; i > 1; i--) if (isHead(i)) return i;
  return Math.max(1, Math.min(n - 1, target));
}


/** 108차 전환 장치: 첫 H2 아래 비교표 · 첫 300단어 안 인라인 링크 · FAQ 끝 해결 링크 삽입 */
function blockWords(b: unknown): number {
  const anyB = b as { text?: string; items?: string[] };
  if (Array.isArray(anyB.items)) return anyB.items.join(" ").split(/\s+/).length;
  if (typeof anyB.text === "string") return anyB.text.split(/\s+/).length;
  return 0;
}

const DOCK_NEXT: DockNextTool[] = [
  { href: "/calculators/tdee/", label: "TDEE Calculator", note: "The calories you burn on an ordinary day", badge: "TDEE" },
  { href: "/calculators/calorie-deficit/", label: "Calorie Deficit Calculator", note: "How big a gap to hold and how fast the scale moves", badge: "Deficit" },
  { href: "/calculators/protein-intake/", label: "Protein Intake Calculator", note: "Grams a day by goal, weight and meal", badge: "Protein" },
];

/** 도크 색을 사이트 테마(라이트·다크) 변수에 맞춘다. */
const DOCK_STYLE = {
  "--bid-bg": "var(--card)",
  "--bid-surface": "var(--surface)",
  "--bid-ink": "var(--ink)",
  "--bid-muted": "var(--muted)",
  "--bid-line": "var(--line)",
} as CSSProperties;


export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: postPath(post.slug) },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `${site.url}${postPath(post.slug)}`,
      publishedTime: `${post.published}T09:00:00Z`,
      modifiedTime: `${post.updated}T09:00:00Z`,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: ["/og.png"],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = relatedPosts(post, 2);
  const dockAt = dockInsertIndex(post.body);
  const dockItems = checklistItems(post.body);
  const faqBlock = post.body.find((b) => b.kind === "faq");
  const faqItems = faqBlock && faqBlock.kind === "faq" ? faqBlock.items : [];

  const QUIZ = quizzes[post.slug];
  const bodyBlocks = post.body;
  const firstH2 = bodyBlocks.findIndex((b) => b.kind === "h2");
  let wordRun = 0;
  let inlineAt = -1;
  for (let i = 0; i < bodyBlocks.length; i++) {
    wordRun += blockWords(bodyBlocks[i]!);
    if (wordRun >= 140) {
      inlineAt = i;
      break;
    }
  }
  const faqAt = bodyBlocks.findIndex((b) => b.kind === "faq");
  const inserts: Record<number, ReactNode[]> = {};
  const addIns = (i: number, node: ReactNode) => {
    if (i >= 0) (inserts[i] ??= []).push(node);
  };
  addIns(firstH2, <DockCompare key="cmp" offers={partnerOffers} />);
  addIns(inlineAt, <InlinePick key="inline" offers={partnerOffers} />);
  addIns(faqAt, <FaqSolutionLink key="faq" offers={partnerOffers} />);
  const renderBody = (from: number, to: number) => {
    const out: ReactNode[] = [];
    let start = from;
    for (let i = from; i < to; i++) {
      if (inserts[i]) {
        if (i + 1 > start) out.push(<BlogBody key={`bb-${start}`} blocks={bodyBlocks.slice(start, i + 1)} />);
        out.push(<Fragment key={`ins-${i}`}>{inserts[i]}</Fragment>);
        start = i + 1;
      }
    }
    if (start < to) out.push(<BlogBody key={`bb-${start}`} blocks={bodyBlocks.slice(start, to)} />);
    return out;
  };

  return (
    <div className="wrap py-8 sm:py-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BlogPosting",
              "@id": `${site.url}${postPath(post.slug)}#article`,
              headline: post.title,
              description: post.description,
              datePublished: `${post.published}T09:00:00Z`,
              dateModified: `${post.updated}T09:00:00Z`,
              inLanguage: "en",
              articleSection: post.category,
              keywords: post.keywords.join(", "),
              wordCount: post.body.reduce((n, b) => n + ("text" in b ? b.text.split(" ").length : 0), 0),
              author: { "@type": "Organization", name: site.name, url: site.url },
              publisher: {
                "@type": "Organization",
                name: site.name,
                url: site.url,
                logo: { "@type": "ImageObject", url: `${site.url}/icons/icon-512.png` },
              },
              mainEntityOfPage: { "@type": "WebPage", "@id": `${site.url}${postPath(post.slug)}` },
              isAccessibleForFree: true,
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
                { "@type": "ListItem", position: 2, name: "Journal", item: `${site.url}/blog/` },
                { "@type": "ListItem", position: 3, name: post.title, item: `${site.url}${postPath(post.slug)}` },
              ],
            },
            ...(faqItems.length
              ? [
                  {
                    "@type": "FAQPage",
                    mainEntity: faqItems.map((f) => ({
                      "@type": "Question",
                      name: f.q,
                      acceptedAnswer: { "@type": "Answer", text: f.a },
                    })),
                  },
                ]
              : []),
          ],
        }}
      />

      <nav aria-label="Breadcrumb" className="text-[0.75rem] text-muted">
        <Link href="/" className="hover:text-brand-ink">
          Home
        </Link>
        <span className="mx-1.5">/</span>
        <Link href="/blog/" className="hover:text-brand-ink">
          Journal
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-body">{post.category}</span>
      </nav>

      <article className="mt-3">
        <header className="max-w-[66ch]">
          <p className="eyebrow text-brand-ink">{post.category}</p>
          <h1 className="mt-1.5 text-[1.85rem] font-extrabold leading-[1.16] tracking-[-0.035em] text-ink sm:text-[2.35rem]">
            {post.title}
          </h1>
          <div className="mt-1.5">
            <UpdatedBadge date={post.updated} />
          </div>
          <p className="mt-2 max-w-[62ch] text-[1rem] leading-relaxed text-body">{post.lede}</p>
          <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.75rem] text-muted">
            <span className="inline-flex items-center gap-1">
              <RefreshCw className="h-3 w-3" aria-hidden="true" />
              Updated {formatDate(post.updated)}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock3 className="h-3 w-3" aria-hidden="true" />
              {post.readingMinutes} min read
            </span>
            <span>By the {site.name} editorial desk</span>
          </div>
        </header>

        <section
          aria-labelledby="verdict"
          className="mt-5 rounded-[18px] border border-brand-line bg-brand-soft p-4 sm:p-5"
        >
          <h2 id="verdict" className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-brand-ink">
            The short version
          </h2>
          <ul className="mt-2 space-y-1.5">
            {post.verdict.map((line) => (
              <li key={line} className="flex gap-2 text-[0.9rem] font-semibold leading-relaxed text-ink">
                <span aria-hidden="true" className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
          <QuickVerdictLink offers={partnerOffers} />
        </section>

        <div className="mt-6 max-w-[70ch]">
          {renderBody(0, dockAt)}
          <BlogInteractiveDock
            slug={post.slug}
            lang="en"
            accent="var(--brand)"
            style={DOCK_STYLE}
            checklist={{
              title: `${post.category} self-check — tick what you have covered`,
              items: dockItems,
            }}
            nextTools={DOCK_NEXT}
            partnerOffers={partnerOffers}
            quiz={QUIZ}
            diagnostic={partnerDiagnostic}
            summary={post.verdict}
          />
          {renderBody(dockAt, bodyBlocks.length)}
        </div>

        <div className="mt-6 max-w-[70ch] rounded-[18px] border border-line bg-surface p-4">
          <p className="text-[0.86rem] leading-relaxed text-body">
            General health information, not medical advice. Some links in this guide are partner links (ClickBank,
            Digistore24) marked with an <span className="font-bold text-amber">Ad</span> label; we may earn a commission
            at no extra cost to you. Read the{" "}
            <Link href="/disclaimer/" className="font-semibold text-brand-ink hover:underline">
              full disclaimer
            </Link>
            .
          </p>
        </div>
      </article>

      {related.length ? (
        <section aria-labelledby="related" className="mt-9">
          <h2 id="related" className="text-[1.2rem] font-extrabold tracking-[-0.02em] text-ink">
            Read next
          </h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={postPath(item.slug)}
                className="group rounded-[18px] border border-line bg-card p-4 transition-colors hover:border-brand-line"
              >
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.1em] text-brand-ink">{item.category}</p>
                <h3 className="mt-1 text-[1rem] font-extrabold leading-snug text-ink group-hover:text-brand-ink">
                  {item.title}
                </h3>
                <p className="mt-1 text-[0.84rem] leading-relaxed text-body">{item.description}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-[0.82rem] font-bold text-brand-ink">
                  Read
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <div className="mt-8 flex flex-wrap gap-2">
        <Link href="/calculators/" className="btn btn-primary">
          All 50 calculators
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link href="/blog/" className="btn btn-quiet">
          Back to the journal
        </Link>
      </div>
    </div>
  );
}
