"""Visual and functional checks against the local static export.

Usage: python3 scripts/visual-check.py [base_url]
Writes PNGs to screenshots/ and a short JSON report to stdout.
"""
import asyncio
import json
import sys
from pathlib import Path

from playwright.async_api import async_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:4173"
OUT = Path("screenshots")
OUT.mkdir(exist_ok=True)

PAGES = [
    ("home", "/"),
    ("solo-pay", "/calc/solo-pay/"),
    ("ai-model-fee", "/calc/ai-model-fee/"),
    ("rate-pay", "/calc/rate-pay/"),
    ("guide", "/guide/"),
    ("guide-article", "/guide/how-self-employment-tax-works/"),
]

LOCALES = [
    "en", "ko", "ja", "zh-CN", "zh-TW", "es", "fr", "de", "it", "pt-BR",
    "ru", "ar", "hi", "id", "vi", "th", "tr", "nl", "pl", "uk",
    "sv", "da", "fi", "nb", "cs", "el", "he", "ms", "ro", "hu",
]


async def run() -> None:
    report: dict[str, object] = {"base": BASE, "pages": {}, "errors": []}
    async with async_playwright() as p:
        browser = await p.chromium.launch()

        desktop = await browser.new_context(viewport={"width": 1440, "height": 900}, locale="en-US")
        page = await desktop.new_page()
        errors: list[str] = []
        page.on("console", lambda m: errors.append(f"console:{m.type}:{m.text}") if m.type == "error" else None)
        page.on("requestfailed", lambda r: errors.append(f"failed:{r.url[:90]}:{r.failure}") if "adtrafficquality" not in r.url else None)

        for name, path in PAGES:
            await page.goto(f"{BASE}{path}", wait_until="networkidle")
            await page.screenshot(path=str(OUT / f"{name}-desktop.png"), full_page=False)
            report["pages"][name] = {
                "title": await page.title(),
                "h1": (await page.locator("h1").first.text_content() or "").strip(),
                "status": (await page.request.get(f"{BASE}{path}")).status,
            }

        # Header: one row, 44px circular share button.
        await page.goto(f"{BASE}/calc/solo-pay/", wait_until="networkidle")
        header_box = await page.locator("header").first.bounding_box()
        share_box = await page.locator("header button[aria-label='Share']").first.bounding_box()
        report["desktop_header"] = {"height": header_box["height"] if header_box else None,
                                    "share": share_box}

        # Calculator reacts to an input change.
        gross = page.locator("#gross")
        before = await page.locator("#main").inner_text()
        await gross.fill("")
        await gross.type("120000", delay=10)
        await page.wait_for_timeout(250)
        after = await page.locator("#main").inner_text()
        report["solo_reacts"] = before != after
        await page.screenshot(path=str(OUT / "solo-pay-desktop-changed.png"))

        # AI model switch changes the monthly figure.
        await page.goto(f"{BASE}/calc/ai-model-fee/", wait_until="networkidle")
        ai_before = await page.locator("#main").inner_text()
        await page.select_option("#model", "gpt-6-luna")
        await page.wait_for_timeout(250)
        ai_after = await page.locator("#main").inner_text()
        report["ai_reacts"] = ai_before != ai_after
        await page.screenshot(path=str(OUT / "ai-model-fee-desktop-gpt-luna.png"))

        # Rate tabs switch the panel.
        await page.goto(f"{BASE}/calc/rate-pay/", wait_until="networkidle")
        await page.get_by_role("tab", name="Pay converter").click()
        await page.wait_for_timeout(300)
        report["rate_tab_switches"] = (
            await page.get_by_role("tab", name="Pay converter").get_attribute("aria-selected")
        ) == "true" and await page.locator("#amount").is_visible()
        await page.screenshot(path=str(OUT / "rate-pay-convert-desktop.png"))

        # Language picker: 30 locales, two columns, and a real switch to Korean.
        await page.goto(f"{BASE}/", wait_until="networkidle")
        await page.locator("header button[aria-haspopup='dialog']").first.click()
        await page.wait_for_timeout(250)
        report["language_count"] = await page.locator("[role='dialog'] ul li").count()
        await page.screenshot(path=str(OUT / "language-picker-desktop.png"))
        await page.locator("[role='dialog'] button", has_text="한국어").click()
        await page.wait_for_timeout(300)
        report["korean_h1"] = (await page.locator("h1").first.text_content() or "").strip()
        report["html_lang"] = await page.evaluate("document.documentElement.lang")
        await page.screenshot(path=str(OUT / "home-desktop-korean.png"))
        await desktop.close()

        # Every locale renders a home page without leftover placeholders.
        locale_ctx = await browser.new_context(viewport={"width": 1200, "height": 800})
        lp = await locale_ctx.new_page()
        locale_report = {}
        for code in LOCALES:
            await lp.goto(f"{BASE}/", wait_until="domcontentloaded")
            await lp.evaluate(
                "code => localStorage.setItem('bizaito-calc-locale', code)", code
            )
            await lp.reload(wait_until="domcontentloaded")
            await lp.wait_for_timeout(60)
            h1 = (await lp.locator("h1").first.text_content() or "").strip()
            body = await lp.locator("body").inner_text()
            locale_report[code] = {
                "lang": await lp.evaluate("document.documentElement.lang"),
                "dir": await lp.evaluate("document.documentElement.dir"),
                "h1": h1[:40],
                "missing": "{date}" in body,
            }
        report["locales"] = locale_report
        await locale_ctx.close()

        # Mobile: 390x844, Korean browser language auto-detection.
        mobile = await browser.new_context(
            viewport={"width": 390, "height": 844},
            device_scale_factor=2,
            is_mobile=True,
            has_touch=True,
            locale="ko-KR",
        )
        mpage = await mobile.new_page()
        mpage.on("console", lambda m: errors.append(f"m-console:{m.type}:{m.text}") if m.type == "error" else None)
        mpage.on("requestfailed", lambda r: errors.append(f"m-failed:{r.url[:90]}:{r.failure}") if "adtrafficquality" not in r.url else None)

        await mpage.goto(f"{BASE}/", wait_until="networkidle")
        await mpage.wait_for_timeout(300)
        report["auto_korean"] = await mpage.evaluate("document.documentElement.lang")
        mheader = await mpage.locator("header").first.bounding_box()
        report["mobile_header_height"] = mheader["height"] if mheader else None
        await mpage.screenshot(path=str(OUT / "home-mobile.png"), full_page=False)
        await mpage.screenshot(path=str(OUT / "home-mobile-full.png"), full_page=True)

        for name, path in PAGES[1:4]:
            await mpage.goto(f"{BASE}{path}", wait_until="networkidle")
            await mpage.wait_for_timeout(250)
            await mpage.screenshot(path=str(OUT / f"{name}-mobile.png"), full_page=False)
            await mpage.screenshot(path=str(OUT / f"{name}-mobile-full.png"), full_page=True)

        overflow = {}
        for name, path in PAGES:
            await mpage.goto(f"{BASE}{path}", wait_until="networkidle")
            overflow[name] = await mpage.evaluate("document.documentElement.scrollWidth")
        report["mobile_scroll_width"] = overflow

        # Language sheet is a real bottom sheet inside the viewport.
        await mpage.goto(f"{BASE}/", wait_until="networkidle")
        await mpage.locator("header button[aria-haspopup='dialog']").first.click()
        await mpage.wait_for_timeout(250)
        await mpage.screenshot(path=str(OUT / "language-picker-mobile.png"))
        dialog = await mpage.locator("[role='dialog']").bounding_box()
        report["mobile_picker"] = {
            "box": dialog,
            "columns": await mpage.evaluate(
                "getComputedStyle(document.querySelector(\"[role='dialog'] ul\")).gridTemplateColumns"
            ),
        }

        # Share sheet opens above the page, not inside the 60px header.
        await mpage.keyboard.press("Escape")
        await mpage.wait_for_timeout(150)
        await mpage.locator("header button[aria-label='공유']").first.click()
        await mpage.wait_for_timeout(250)
        report["mobile_share_open"] = await mpage.locator("[role='dialog']").is_visible()
        await mpage.screenshot(path=str(OUT / "share-mobile.png"))
        await mobile.close()

        # Install button appears with a browser prompt, and hides in standalone mode.
        normal = await browser.new_context(viewport={"width": 900, "height": 800}, locale="en-US")
        np = await normal.new_page()
        await np.goto(f"{BASE}/", wait_until="networkidle")
        await np.evaluate("""() => {
            const e = new Event('beforeinstallprompt');
            e.prompt = async () => {};
            e.userChoice = Promise.resolve({outcome: 'dismissed'});
            window.dispatchEvent(e);
        }""")
        await np.wait_for_timeout(200)
        report["install_shown_with_prompt"] = (
            await np.locator("header button[aria-label^='Install']").count()
        )
        await normal.close()

        installed = await browser.new_context(viewport={"width": 900, "height": 800}, locale="en-US")
        await installed.add_init_script("""
            const realMatchMedia = window.matchMedia.bind(window);
            window.matchMedia = (query) =>
              query.includes("display-mode: standalone")
                ? { matches: true, media: query, addEventListener() {}, removeEventListener() {} }
                : realMatchMedia(query);
        """)
        ip = await installed.new_page()
        await ip.goto(f"{BASE}/", wait_until="networkidle")
        await ip.evaluate("""() => {
            const e = new Event('beforeinstallprompt');
            e.prompt = async () => {};
            e.userChoice = Promise.resolve({outcome: 'dismissed'});
            window.dispatchEvent(e);
        }""")
        await ip.wait_for_timeout(200)
        report["install_hidden_standalone"] = (
            await ip.locator("header button[aria-label^='Install']").count()
        ) == 0
        await installed.close()

        await browser.close()

    report["errors"] = errors[:10]
    print(json.dumps(report, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    asyncio.run(run())
