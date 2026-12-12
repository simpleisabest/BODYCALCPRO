import type { Metadata } from "next";
import { ProsePage } from "@/components/prose-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Medical & affiliate disclaimer",
  description:
    "BodyCalcPro's medical disclaimer, limits of predictive equations, affiliate disclosure and results disclaimer.",
  alternates: { canonical: "/disclaimer/" },
};

export default function DisclaimerPage() {
  return (
    <ProsePage
      title="Medical & affiliate disclaimer"
      lede="Read this before acting on a number. It explains what the calculators can and cannot tell you, and how the site makes money."
      updated="13 December 2026"
    >
      <h2>Medical disclaimer</h2>
      <p>
        The content and calculators on BodyCalcPro are for general education. They are not medical advice and do not
        create a clinician–patient relationship. They cannot diagnose a condition, interpret a laboratory result or
        recommend a treatment.
      </p>
      <p>
        Do not start, stop or change medication, a prescribed diet, an exercise programme or a supplement based on this
        site. If you are pregnant or breastfeeding, managing diabetes, kidney disease, heart disease, an eating disorder
        or a thyroid condition, or taking prescription medication, speak to a qualified clinician first.
      </p>
      <p>
        If you think you have a medical emergency, contact local emergency services. Do not wait to use a calculator.
      </p>

      <h2>About predictive equations</h2>
      <ul>
        <li>
          Energy equations (Mifflin-St Jeor, Harris-Benedict, Katch-McArdle) have an individual error of roughly 10%.
        </li>
        <li>
          Body fat methods (Navy tape, BMI-based) are within about 3–5 percentage points of a DEXA scan for most people,
          and worse at the extremes.
        </li>
        <li>
          Heart-rate formulas for maximum heart rate carry an error of ±10–12 beats per minute.
        </li>
        <li>A1C conversion describes a population average; two people with the same A1C can have different patterns.</li>
      </ul>
      <p>
        Use the result as a starting hypothesis, then compare it with your own measurements over weeks. A calculator is
        a map, not the territory.
      </p>

      <h2>No guarantee of results</h2>
      <p>
        Weight, body composition, sleep and fitness outcomes depend on genetics, medical conditions, medication,
        adherence and factors this site cannot see. Nothing here promises that a particular calorie target, macro split
        or sleep schedule will produce a particular result.
      </p>

      <h2>Affiliate disclosure (FTC)</h2>
      <p>
        BodyCalcPro participates in affiliate programmes, including ClickBank and Digistore24. When you click a marked
        partner link and buy, we may receive a commission at no additional cost to you. Partner cards are labelled
        "Ad · Partner offer", links use <code>rel="sponsored nofollow"</code>, and the price and terms are the
        publisher's own.
      </p>
      <p>
        We do not sell or recommend products as treatment for a disease, and no affiliate relationship changes a
        formula, a risk threshold or an editorial conclusion. If a product is not relevant to a calculator, it is not
        placed there.
      </p>

      <h2>External links</h2>
      <p>
        Links to other websites are provided for reference. We are not responsible for their accuracy, claims or
        privacy practices.
      </p>

      <h2>Contact</h2>
      <p>
        Corrections, questions or a concern about a claim:{" "}
        <a href={`mailto:${site.email}`} className="font-semibold text-brand-ink hover:underline">
          {site.email}
        </a>
        .
      </p>
    </ProsePage>
  );
}
