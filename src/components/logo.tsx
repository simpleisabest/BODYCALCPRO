import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg width="30" height="30" viewBox="0 0 34 34" aria-hidden="true" className="shrink-0">
        <rect width="34" height="34" rx="9" fill="var(--brand)" />
        <path
          d="M5.5 17.5h5.8l2.4-4.3 3.3 9.6 2.9-12 3.2 6.7h5.4"
          fill="none"
          stroke="#fff"
          strokeWidth="2.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-[1.02rem] font-extrabold tracking-[-0.03em] text-ink">
        BodyCalc<span className="text-brand">Pro</span>
      </span>
    </span>
  );
}

export function LogoLink() {
  return (
    <Link href="/" aria-label="BodyCalcPro home" className="inline-flex items-center">
      <Logo />
    </Link>
  );
}
