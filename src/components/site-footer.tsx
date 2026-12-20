import Link from "next/link";
import { Logo } from "./logo";
import { site } from "@/lib/site";
import { categories } from "@/lib/calc/registry";

const popular = [
  { href: "/calculators/tdee/", label: "TDEE calculator" },
  { href: "/calculators/body-fat-navy/", label: "Body fat (Navy)" },
  { href: "/calculators/bmi/", label: "BMI" },
  { href: "/calculators/sleep-cycle/", label: "Sleep cycle" },
  { href: "/calculators/water-intake/", label: "Water intake" },
];

const siteLinks = [
  { href: "/blog/", label: "Journal" },
  { href: "/about/", label: "About & editorial standards" },
  { href: "/contact/", label: "Contact" },
  { href: "/privacy/", label: "Privacy" },
  { href: "/terms/", label: "Terms" },
  { href: "/disclaimer/", label: "Medical & affiliate disclaimer" },
];

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line bg-surface">
      <div className="wrap py-10 sm:py-12">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-3 max-w-[26ch] text-[0.85rem] leading-relaxed text-body">
              Fifty health calculators that show the formula behind the answer. Free, instant, and nothing stored.
            </p>
            <p className="mt-3 text-[0.75rem] leading-relaxed text-muted">
              Educational tool only. Not a diagnosis, prescription or substitute for a clinician.
            </p>
          </div>

          <div>
            <h2 className="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-muted">Popular</h2>
            <ul className="mt-3 space-y-2">
              {popular.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[0.85rem] text-body hover:text-brand-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-muted">Categories</h2>
            <ul className="mt-3 space-y-2">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link href={`/categories/${c.id}/`} className="text-[0.85rem] text-body hover:text-brand-ink">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-muted">Site</h2>
            <ul className="mt-3 space-y-2">
              {siteLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[0.85rem] text-body hover:text-brand-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={`mailto:${site.email}`}
              className="mt-3 inline-block text-[0.85rem] font-semibold text-brand-ink hover:underline"
            >
              {site.email}
            </a>
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-2 border-t border-line pt-5 text-[0.72rem] leading-relaxed text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {site.copyrightYear} BodyCalcPro. All rights reserved.</p>
          <p>
            Affiliate links are marked and earn a commission. Health information is general, not medical advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
