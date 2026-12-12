import Link from "next/link";

export function ProsePage({
  title,
  lede,
  updated,
  children,
}: {
  title: string;
  lede: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="wrap py-8 sm:py-10">
      <nav aria-label="Breadcrumb" className="text-[0.75rem] text-muted">
        <Link href="/" className="hover:text-brand-ink">
          Home
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-body">{title}</span>
      </nav>
      <h1 className="mt-3 text-[1.85rem] font-extrabold tracking-[-0.035em] text-ink sm:text-[2.2rem]">{title}</h1>
      <p className="mt-2 max-w-[64ch] text-[0.97rem] leading-relaxed text-body">{lede}</p>
      <p className="mt-1.5 text-[0.75rem] text-muted">Last updated {updated}</p>
      <div className="prose-body mt-6 max-w-[70ch] [&_h2]:mt-7 [&_h2]:text-[1.15rem] [&_h2]:font-extrabold [&_h2]:tracking-[-0.02em] [&_h2]:text-ink [&_h2]:mb-2 [&_li]:mb-1.5 [&_li]:text-[0.93rem] [&_li]:leading-relaxed [&_li]:text-body [&_ul]:mb-3 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
    </div>
  );
}
