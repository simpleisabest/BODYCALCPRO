import type { Metadata } from "next";
import { ProsePage } from "@/components/prose-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About & editorial standards",
  description:
    "Who runs BodyCalcPro, how the formulas are chosen, how corrections are handled and why the calculators are free.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <ProsePage
      title="About & editorial standards"
      lede="BodyCalcPro is an independent reference site: fifty calculators, one formula per question, no account and no paywall."
      updated="13 December 2026"
    >
      <h2>What this site is</h2>
      <p>
        BodyCalcPro publishes free health calculators for the numbers people actually track — calories, body
        composition, fasting windows, sleep timing, hydration, heart rate and blood sugar. Each calculator implements a
        named, published equation and shows it on the page, so a result can be checked rather than trusted.
      </p>
      <p>
        The site is reader-supported. Display advertising and clearly marked affiliate links cover hosting and
        maintenance. No advertiser reviews, approves or edits a calculator, and no formula has been changed to favour a
        product.
      </p>

      <h2>How formulas are chosen</h2>
      <ul>
        <li>
          <strong>Prefer the current standard.</strong> For resting energy that is Mifflin-St Jeor; for body fat from
          tape measurements, the US Navy circumference equation; for A1C conversion, the ADAG study equation.
        </li>
        <li>
          <strong>Show the range.</strong> Predictive equations are population averages. Where the literature gives an
          error band, the page shows a range instead of false precision.
        </li>
        <li>
          <strong>Name the alternative.</strong> Where two equations are common (Harris-Benedict vs Mifflin, Tanaka vs
          220 minus age), both appear so the difference is visible.
        </li>
        <li>
          <strong>No invented thresholds.</strong> Risk bands come from published guidance — WHO, AHA, NICE, ACSM — not
          from a marketing deck.
        </li>
      </ul>

      <h2>Corrections</h2>
      <p>
        Health guidance changes, and equations get superseded. If a page is out of date, misstates a threshold or has an
        arithmetic error, write to{" "}
        <a href={`mailto:${site.email}`} className="font-semibold text-brand-ink hover:underline">
          {site.email}
        </a>{" "}
        with the calculator name and the specific problem. Corrections are reviewed against the primary source and the
        page is updated with a new review date.
      </p>

      <h2>What this site is not</h2>
      <p>
        It is not a clinic, a diagnostic service or a substitute for professional care. It does not collect lab results,
        store health records or provide personalised medical advice. The{" "}
        <a href="/disclaimer/" className="font-semibold text-brand-ink hover:underline">
          full disclaimer
        </a>{" "}
        explains the limits.
      </p>

      <h2>Privacy in one paragraph</h2>
      <p>
        Calculations run in your browser. We do not ask for an account, an email address or a name, and we do not
        transmit your inputs to a server. See{" "}
        <a href="/privacy/" className="font-semibold text-brand-ink hover:underline">
          Privacy
        </a>{" "}
        for the details on hosting, ads and affiliate cookies.
      </p>
    </ProsePage>
  );
}
