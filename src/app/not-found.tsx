import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[52vh] flex-col items-start justify-center py-12">
      <p className="eyebrow">404</p>
      <h1 className="mt-2 text-[1.9rem] font-extrabold tracking-[-0.035em] text-ink">That page is not here.</h1>
      <p className="mt-2 max-w-[52ch] text-[0.95rem] leading-relaxed text-body">
        The calculator you followed may have moved. Every tool lives under the calculator index.
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        <Link href="/calculators/" className="btn btn-primary">
          Browse all calculators <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link href="/" className="btn btn-quiet">
          Home
        </Link>
      </div>
    </div>
  );
}
