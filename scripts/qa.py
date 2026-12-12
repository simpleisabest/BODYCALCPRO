"""Local QA for BodyCalcPro: every route, 390px overflow, console errors, interactivity.

Usage: python3 scripts/qa.py [base_url]
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:4180"
OUT = Path("/workspace/browser")
SHOTS = Path("/workspace/downloads")
OUT.mkdir(exist_ok=True)
SHOTS.mkdir(exist_ok=True)

CALCS = [
    "tdee", "bmr", "calorie-deficit", "lean-body-mass", "body-fat-navy", "macro-split",
    "bulking-calories", "maintenance-calories", "carb-cycling", "resting-metabolic-rate",
    "bmi", "ideal-weight", "waist-to-height-ratio", "waist-to-hip-ratio", "weight-loss-timeline",
    "ponderal-index", "frame-size", "body-surface-area", "muscle-mass", "step-calorie-burn",
    "fasting-16-8", "omad-meal-planner", "keto-macro", "net-carbs", "protein-intake",
    "water-intake", "electrolyte-balance", "refeed-day-calories", "fiber-target", "sugar-limit",
    "sleep-cycle", "sleep-debt", "caffeine-half-life", "circadian-anchor", "nap-optimizer",
    "hrv-readiness", "screen-curfew", "jet-lag", "melatonin-timing", "deep-sleep-target",
    "a1c-eag", "glycemic-load", "hydration-weather", "heart-rate-zones", "vo2max",
    "biological-age", "magnesium-vitamin-d", "cortisol-stress-load", "walking-pace-fat-burn",
    "sit-stand-timer",
]

CATS = ["calorie-metabolism", "weight-body", "fasting-keto", "sleep-recovery", "blood-sugar-longevity"]
STATIC = ["calculators", "about", "contact", "privacy", "terms", "disclaimer"]
FILES = ["sitemap.xml", "robots.txt", "ads.txt", "manifest.webmanifest", "og.png", "icons/icon-192.png"]

results = {"routes": [], "errors": [], "overflow": [], "console": []}


def check_overflow(page, label):
    width = page.evaluate("() => ({ scroll: document.documentElement.scrollWidth, inner: window.innerWidth })")
    if width["scroll"] > width["inner"] + 1:
        results["overflow"].append({"page": label, "scrollWidth": width["scroll"], "inner": width["inner"]})


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        ctx = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
        page = ctx.new_page()
        page.on("console", lambda msg: results["console"].append({"type": msg.type, "text": msg.text}) if msg.type == "error" else None)

        page.goto(BASE + "/", wait_until="networkidle")
        check_overflow(page, "/")
        page.screenshot(path=str(SHOTS / "bodycalcpro-home-390.png"), full_page=True)
        page.screenshot(path=str(OUT / "bcp-home-390.png"))

        # dark mode
        page.click('button[aria-label="Switch to dark mode"]')
        page.wait_for_timeout(400)
        theme = page.evaluate("() => document.documentElement.getAttribute('data-theme')")
        page.screenshot(path=str(SHOTS / "bodycalcpro-home-390-dark.png"))
        page.click('button[aria-label="Switch to light mode"]')
        page.wait_for_timeout(300)

        # share sheet
        page.click('button[aria-haspopup="dialog"]')
        page.wait_for_timeout(400)
        share_ok = page.locator('[role="dialog"]').count() > 0
        qr_ok = page.locator('img[alt="QR code for bodycalcpro.com"]').count() > 0
        page.screenshot(path=str(OUT / "bcp-share-390.png"))
        page.keyboard.press("Escape")
        page.wait_for_timeout(300)

        # calculator page: interaction + units
        page.goto(BASE + "/calculators/tdee/", wait_until="networkidle")
        check_overflow(page, "/calculators/tdee/")
        before = page.locator('[aria-live="polite"]').inner_text()
        page.fill("#tdee-weight", "100")
        page.wait_for_timeout(300)
        after = page.locator('[aria-live="polite"]').inner_text()
        page.click('button:has-text("lb · in")')
        page.wait_for_timeout(300)
        imperial = page.locator('[aria-live="polite"]').inner_text()
        page.screenshot(path=str(SHOTS / "bodycalcpro-tdee-390.png"), full_page=True)
        page.screenshot(path=str(OUT / "bcp-tdee-390.png"))

        # a time-based calculator + body-fat female field
        page.goto(BASE + "/calculators/sleep-cycle/", wait_until="networkidle")
        sleep_result = page.locator('[aria-live="polite"]').inner_text()
        page.goto(BASE + "/calculators/body-fat-navy/", wait_until="networkidle")
        page.select_option("#body-fat-navy-sex", "female")
        page.wait_for_timeout(300)
        hip_visible = page.locator("#body-fat-navy-hip").is_visible()

        routes = ["/"] + [f"/calculators/{c}/" for c in CALCS] + [f"/categories/{c}/" for c in CATS]
        routes += [f"/{s}/" for s in STATIC]
        for route in routes:
            resp = page.goto(BASE + route, wait_until="domcontentloaded")
            page.wait_for_timeout(120)
            ok = resp is not None and resp.status == 200
            h1 = page.locator("h1").count()
            results["routes"].append({"route": route, "status": resp.status if resp else None, "h1": h1})
            if not ok or h1 == 0:
                results["errors"].append({"route": route, "status": resp.status if resp else None, "h1": h1})
            check_overflow(page, route)

        # every calculator page has a live result with a value
        for c in CALCS:
            page.goto(BASE + f"/calculators/{c}/", wait_until="domcontentloaded")
            page.wait_for_timeout(80)
            text = page.locator('[aria-live="polite"]').inner_text().strip()
            if len(text) < 5:
                results["errors"].append({"calc": c, "issue": "empty result", "text": text})

        for f in FILES:
            resp = page.request.get(BASE + "/" + f)
            results["routes"].append({"file": f, "status": resp.status})

        print(json.dumps({
            "share_sheet": share_ok,
            "qr": qr_ok,
            "theme_toggled": theme,
            "tdee_changed": before != after,
            "imperial_changed": imperial != after,
            "sleep_result": sleep_result[:120],
            "hip_visible_for_female": hip_visible,
            "route_count": len(results["routes"]),
            "failures": results["errors"],
            "overflow": results["overflow"][:12],
            "overflow_count": len(results["overflow"]),
            "console_errors": results["console"][:12],
        }, indent=1))
        browser.close()


if __name__ == "__main__":
    main()
