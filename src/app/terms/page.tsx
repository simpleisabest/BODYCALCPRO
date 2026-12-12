import type { Metadata } from "next";
import { ProsePage } from "@/components/prose-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The terms that apply when you use BodyCalcPro's free calculators and content.",
  alternates: { canonical: "/terms/" },
};

export default function TermsPage() {
  return (
    <ProsePage
      title="Terms of use"
      lede="By using BodyCalcPro you accept these terms. They are short because the service is simple: free calculators, no account, no guarantee of accuracy for your individual case."
      updated="13 December 2026"
    >
      <h2>1. What the service is</h2>
      <p>
        BodyCalcPro provides free educational calculators and articles about health, nutrition, sleep and fitness. The
        service is provided as-is, without registration and without a service-level commitment.
      </p>

      <h2>2. Not medical advice</h2>
      <p>
        Nothing on this site is medical advice, diagnosis or treatment. Results are estimates from population equations
        and may be wrong for your body, condition or medication. Always consult a qualified clinician before changing
        diet, exercise, supplements or prescribed treatment. See the{" "}
        <a href="/disclaimer/" className="font-semibold text-brand-ink hover:underline">
          full disclaimer
        </a>
        .
      </p>

      <h2>3. Acceptable use</h2>
      <ul>
        <li>Use the calculators for personal, non-commercial purposes.</li>
        <li>Do not scrape, bulk-copy or republish the content without written permission.</li>
        <li>Do not attempt to disrupt the site, probe it for vulnerabilities or use it to distribute malware.</li>
        <li>Do not present results as clinical findings to another person.</li>
      </ul>

      <h2>4. Advertising and affiliate links</h2>
      <p>
        Pages contain display advertising and marked affiliate links. We may earn a commission when you buy through
        them, at no extra cost to you. Commercial relationships do not change the formulas, thresholds or editorial
        conclusions.
      </p>

      <h2>5. Third-party sites</h2>
      <p>
        Links to publishers, retailers and reference sources are provided for convenience. We do not control those
        sites and are not responsible for their content, claims, pricing or privacy practices.
      </p>

      <h2>6. Intellectual property</h2>
      <p>
        The text, layout and code of BodyCalcPro are protected by copyright. Short quotations with a link back are
        welcome. Republishing whole pages, or copying calculator content in bulk, requires permission.
      </p>

      <h2>7. Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, BodyCalcPro and its publisher are not liable for any loss or damage
        arising from use of the site or reliance on a result, including decisions about diet, training, supplements or
        medical care. Nothing in these terms limits liability that cannot lawfully be limited.
      </p>

      <h2>8. Changes</h2>
      <p>
        These terms may be updated as the site changes. The date at the top of this page shows the current version.
        Continued use after a change means you accept the updated terms.
      </p>

      <h2>9. Contact</h2>
      <p>
        Questions about these terms:{" "}
        <a href={`mailto:${site.email}`} className="font-semibold text-brand-ink hover:underline">
          {site.email}
        </a>
        .
      </p>
    </ProsePage>
  );
}
