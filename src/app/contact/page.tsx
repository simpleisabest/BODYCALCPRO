import type { Metadata } from "next";
import { ProsePage } from "@/components/prose-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact BodyCalcPro about a correction, a partnership or an advertising enquiry.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <ProsePage
      title="Contact"
      lede="One address for corrections, partnership questions and advertising enquiries. There is no contact form and no account."
      updated="13 December 2026"
    >
      <div className="not-prose mb-6 rounded-2xl border border-brand-line bg-brand-soft p-5">
        <p className="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-brand-ink">Email</p>
        <a href={`mailto:${site.email}`} className="mt-1 block text-[1.35rem] font-extrabold text-ink hover:underline">
          {site.email}
        </a>
        <p className="mt-1 text-[0.82rem] text-body">Replies usually within two business days.</p>
      </div>

      <h2>Corrections and factual errors</h2>
      <p>
        Include the calculator name, the figure you believe is wrong and — if you have one — a link to the primary
        source. Corrections with a citation are handled first.
      </p>

      <h2>Partnerships and advertising</h2>
      <p>
        Sponsored placements are limited, always labelled, and never placed inside a calculator result. We do not accept
        offers that require changing a formula, hiding a risk band or removing a medical disclaimer.
      </p>

      <h2>Press and licensing</h2>
      <p>
        You may quote a short extract with a link to the page. Republishing full pages or bulk-copying calculator
        content is not permitted without written permission.
      </p>

      <h2>What we cannot answer</h2>
      <p>
        We cannot give personal medical advice, interpret your lab results or comment on a treatment plan. For anything
        clinical, contact a licensed clinician. If you are in immediate danger, contact local emergency services.
      </p>
    </ProsePage>
  );
}
