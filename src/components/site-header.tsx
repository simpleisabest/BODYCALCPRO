"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { LogoLink } from "./logo";
import { ShareButton } from "./share-button";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "/calculators/", label: "All calculators" },
  { href: "/blog/", label: "Journal" },
  { href: "/categories/sleep-recovery/", label: "Sleep" },
  { href: "/about/", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page/92 backdrop-blur-md">
      <div className="wrap flex h-[60px] items-center gap-2 sm:h-[64px]">
        <LogoLink />

        <nav aria-label="Primary" className="ml-4 hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-full px-3 py-1.5 text-[0.84rem] font-semibold transition-colors ${
                  active ? "bg-brand-soft text-brand-ink" : "text-body hover:bg-surface hover:text-ink"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <ThemeToggle />
          <ShareButton />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-body md:hidden"
          >
            {open ? <X className="h-[18px] w-[18px]" aria-hidden="true" /> : <Menu className="h-[18px] w-[18px]" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-line bg-card md:hidden">
          <nav aria-label="Mobile" className="wrap flex flex-col py-2">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl px-2 py-3 text-[0.95rem] font-semibold text-ink hover:bg-surface"
              >
                {l.label}
                <ChevronDown className="h-4 w-4 -rotate-90 text-muted" aria-hidden="true" />
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
