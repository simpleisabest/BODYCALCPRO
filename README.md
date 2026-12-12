# BodyCalcPro

50 free health, diet, sleep and blood-sugar calculators. Next.js 16 (App Router, static export) + TypeScript + Tailwind CSS v4, deployed as static files to Cloudflare Pages.

Live: https://bodycalcpro.com

## What is in here

```
src/app/                     routes (home, calculator index, 50 calculator pages, 5 category pages, legal)
src/app/calculators/[slug]/  one statically generated page per calculator
src/lib/calc/                formulas, fields, offers and copy (one file per category)
src/components/              calculator form/result, share sheet, theme toggle, offer card, search
public/                      ads.txt, icons, QR, OG image, service worker, headers, redirects
scripts/make-images.py       regenerates icons, OG image and QR code (Pillow + qrcode)
scripts/qa.py                Playwright QA: every route, 390 px overflow, console errors, interactivity
```

## Commands

```bash
npm run dev          # local dev
npm run build        # static export to out/
npm run typecheck    # tsc --noEmit
npm run assets       # rebuild icons, og.png and qr.png
python3 scripts/qa.py http://127.0.0.1:4180   # QA against the preview server
```

## Deploy

```bash
npm run build
CLOUDFLARE_API_TOKEN=... CLOUDFLARE_ACCOUNT_ID=... \
  wrangler pages deploy out --project-name=bodycalcpro --branch=main
```

Custom domains `bodycalcpro.com` and `www.bodycalcpro.com` are attached to the Pages project. `www` redirects to the apex through `public/_redirects`.

## Editorial rules

- Every calculator names its equation and shows the formula.
- Calculations run in the browser; nothing the reader enters is transmitted or stored.
- Health content is educational, with a medical disclaimer on every calculator page.
- Partner links use `rel="sponsored nofollow noopener"`, carry an Ad label and an FTC disclosure.
- No personal name, phone number or business registration number is published; contact is `simpleisabest@gmail.com`.

## Adding a calculator

1. Add an entry to the relevant `src/lib/calc/<category>.ts` file (fields, compute, copy, FAQ, offer).
2. `npm run build` — the page, sitemap entry and search index pick it up automatically.
