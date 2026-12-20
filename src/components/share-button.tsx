"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Copy, Link2, Share2, X } from "lucide-react";
import { site, shareCopy } from "@/lib/site";

export function ShareButton() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState<"none" | "link" | "message">("none");
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  const url = site.url;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (copied === "none") return;
    const t = window.setTimeout(() => setCopied("none"), 2200);
    return () => window.clearTimeout(t);
  }, [copied]);

  const copy = async (text: string, which: "link" | "message") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(which);
      return;
    } catch {
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      try {
        document.execCommand("copy");
        setCopied(which);
      } finally {
        document.body.removeChild(field);
      }
    }
  };

  const nativeShare = async () => {
    if (!navigator.share) {
      void copy(shareCopy.text, "message");
      return;
    }
    try {
      await navigator.share({ title: shareCopy.title, text: shareCopy.text, url });
      setOpen(false);
    } catch {
      /* closed the share sheet */
    }
  };

  const targets = [
    { label: "X", href: `https://x.com/intent/post?text=${encodeURIComponent(shareCopy.text)}`, mark: "X" },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, mark: "in" },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, mark: "f" },
    { label: "Email", href: `mailto:?subject=${encodeURIComponent(shareCopy.title)}&body=${encodeURIComponent(`${shareCopy.text}\n\n${url}`)}`, mark: "@" },
  ];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`Share ${site.name}`}
        data-share=""
        className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full border border-line bg-card px-3 text-[0.82rem] font-bold text-ink transition-colors hover:border-brand-line hover:bg-brand-soft hover:text-brand-ink sm:px-3.5"
      >
        <Share2 className="h-[17px] w-[17px]" aria-hidden="true" />
        <span className="hidden sm:inline">Share</span>
        <span className="sr-only sm:hidden">Share BodyCalcPro</span>
      </button>

      {open && mounted
        ? createPortal(
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#0b1220]/45 p-0 backdrop-blur-[2px] sm:items-start sm:justify-end sm:p-4 sm:pt-[68px]"
          role="presentation"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="share-title"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92dvh] w-full overflow-y-auto rounded-t-[22px] border border-line bg-card p-5 shadow-2xl sm:mr-2 sm:w-[23rem] sm:rounded-[20px]"
          >
            <div className="flex items-center justify-between">
              <h2 id="share-title" className="text-[1rem] font-extrabold text-ink">
                Share BodyCalcPro
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-surface hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-3 overflow-hidden rounded-2xl border border-line">
              <div className="bg-brand-soft px-4 py-5">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand text-[0.7rem] font-black text-white">B</span>
                  <span className="text-[0.8rem] font-bold text-brand-ink">bodycalcpro.com</span>
                </div>
                <p className="mt-2 text-[1rem] font-extrabold leading-snug text-ink">50 health calculators that show the math</p>
                <p className="mt-1 text-[0.78rem] leading-snug text-body">
                  Calories, body fat, fasting, sleep and blood sugar. Free, instant, no account.
                </p>
              </div>
              <div className="flex items-center gap-3 bg-card px-4 py-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/qr.png" alt="QR code for bodycalcpro.com" width={72} height={72} className="h-[72px] w-[72px] rounded-lg border border-line bg-white p-1" />
                <p className="text-[0.75rem] leading-snug text-muted">Scan with your phone camera to open bodycalcpro.com.</p>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-[0.72rem] font-bold uppercase tracking-[0.08em] text-muted">Message to paste</p>
              <p className="mt-1 rounded-xl bg-surface p-3 text-[0.8rem] leading-relaxed text-body">{shareCopy.text}</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button type="button" onClick={() => copy(shareCopy.text, "message")} className="btn btn-quiet !h-10 !text-[0.8rem]">
                  {copied === "message" ? <Check className="h-4 w-4 text-mint" /> : <Copy className="h-4 w-4" />}
                  {copied === "message" ? "Copied" : "Copy message"}
                </button>
                <button type="button" onClick={() => copy(url, "link")} className="btn btn-quiet !h-10 !text-[0.8rem]">
                  {copied === "link" ? <Check className="h-4 w-4 text-mint" /> : <Link2 className="h-4 w-4" />}
                  {copied === "link" ? "Copied" : "Copy link"}
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-4 gap-2">
              {targets.map((t) => (
                <a
                  key={t.label}
                  href={t.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 items-center justify-center rounded-xl border border-line bg-card text-[0.82rem] font-bold text-body transition-colors hover:border-line-strong hover:text-ink"
                  aria-label={`Share on ${t.label}`}
                >
                  {t.mark}
                </a>
              ))}
            </div>

            <button type="button" onClick={nativeShare} className="btn btn-primary mt-3 w-full">
              <Share2 className="h-4 w-4" aria-hidden="true" />
              Open phone share sheet
            </button>
            <p className="mt-2 text-center text-[0.7rem] text-muted">The link always opens the home page.</p>
          </div>
        </div>,
        document.body,
      )
        : null}
    </>
  );
}
