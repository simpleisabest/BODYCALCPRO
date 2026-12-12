"""Live checks against the Cloudflare test deployment."""
import asyncio
import json
from pathlib import Path

from playwright.async_api import async_playwright

BASE = "https://aipaycalc.blush-library.workers.dev"
OUT = Path("screenshots/live")
OUT.mkdir(parents=True, exist_ok=True)


async def run():
    report = {"base": BASE, "errors": []}
    async with async_playwright() as p:
        browser = await p.chromium.launch()

        desktop = await browser.new_context(viewport={"width": 1440, "height": 900}, locale="en-US")
        page = await desktop.new_page()
        page.on("console", lambda m: report["errors"].append(f"{m.type}:{m.text}") if m.type == "error" else None)
        await page.goto(BASE + "/", wait_until="networkidle")
        await page.screenshot(path=str(OUT / "home-desktop.png"))
        report["title"] = await page.title()
        report["meta_robots"] = await page.locator("meta[name='robots']").get_attribute("content")
        report["adsense_meta"] = await page.locator("meta[name='google-adsense-account']").get_attribute("content")
        report["manifest"] = await page.locator("link[rel='manifest']").get_attribute("href")

        await page.goto(BASE + "/calc/solo-pay/", wait_until="networkidle")
        before = await page.locator("main").inner_text()
        await page.locator("#gross").fill("")
        await page.locator("#gross").type("150000", delay=10)
        await page.wait_for_timeout(300)
        after = await page.locator("main").inner_text()
        report["solo_reacts"] = before != after
        report["take_home_line"] = [line for line in after.split("\n") if "Take-home pay" in line][:2]
        await page.screenshot(path=str(OUT / "solo-pay-desktop.png"))

        await page.goto(BASE + "/calc/ai-model-fee/", wait_until="networkidle")
        rows = await page.locator("table tbody tr").count()
        report["ai_rows"] = rows
        await page.screenshot(path=str(OUT / "ai-model-fee-desktop.png"))

        await page.goto(BASE + "/calc/rate-pay/", wait_until="networkidle")
        await page.get_by_role("tab", name="Pay converter").click()
        await page.wait_for_timeout(250)
        report["rate_tab"] = await page.locator("#amount").is_visible()
        await page.screenshot(path=str(OUT / "rate-pay-convert-desktop.png"))
        await desktop.close()

        mobile = await browser.new_context(
            viewport={"width": 390, "height": 844},
            device_scale_factor=2,
            is_mobile=True,
            has_touch=True,
            locale="ko-KR",
        )
        mp = await mobile.new_page()
        await mp.goto(BASE + "/", wait_until="networkidle")
        await mp.wait_for_timeout(400)
        report["auto_lang"] = await mp.evaluate("document.documentElement.lang")
        report["mobile_h1"] = (await mp.locator("h1").first.text_content() or "").strip()
        report["header_height"] = (await mp.locator("header").first.bounding_box())["height"]
        await mp.screenshot(path=str(OUT / "home-mobile.png"))
        await mp.screenshot(path=str(OUT / "home-mobile-full.png"), full_page=True)

        await mp.goto(BASE + "/calc/ai-model-fee/", wait_until="networkidle")
        await mp.wait_for_timeout(250)
        await mp.screenshot(path=str(OUT / "ai-model-fee-mobile.png"))
        await mp.screenshot(path=str(OUT / "ai-model-fee-mobile-full.png"), full_page=True)

        await mp.goto(BASE + "/calc/rate-pay/", wait_until="networkidle")
        await mp.wait_for_timeout(250)
        await mp.screenshot(path=str(OUT / "rate-pay-mobile-full.png"), full_page=True)

        # Service worker: install, then reload with the network off.
        await mp.goto(BASE + "/", wait_until="networkidle")
        await mp.wait_for_function("navigator.serviceWorker && navigator.serviceWorker.ready", timeout=15000)
        report["sw_active"] = await mp.evaluate(
            "navigator.serviceWorker.ready.then(r => Boolean(r.active))"
        )
        await mp.wait_for_timeout(1500)
        await mobile.set_offline(True)
        try:
            await mp.reload(wait_until="domcontentloaded", timeout=15000)
            report["offline_reload"] = (await mp.locator("h1").first.text_content() or "").strip()[:40]
        except Exception as exc:  # noqa: BLE001
            report["offline_reload"] = f"failed: {exc}"
        await mobile.set_offline(False)
        await mobile.close()

        await browser.close()
    print(json.dumps(report, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    asyncio.run(run())
