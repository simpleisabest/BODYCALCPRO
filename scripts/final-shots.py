import asyncio
from playwright.async_api import async_playwright
BASE="https://aipaycalc.blush-library.workers.dev"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        d=await b.new_context(viewport={"width":1440,"height":900}, locale="en-US")
        pg=await d.new_page(); await pg.goto(BASE+"/guide/what-llm-api-costs-per-month/", wait_until="networkidle")
        await pg.screenshot(path="screenshots/live/guide-article-desktop.png")
        await d.close()
        m=await b.new_context(viewport={"width":390,"height":844}, device_scale_factor=2, is_mobile=True, locale="en-US")
        mp=await m.new_page(); await mp.goto(BASE+"/guide/what-llm-api-costs-per-month/", wait_until="networkidle")
        await mp.screenshot(path="screenshots/live/guide-article-mobile-full.png", full_page=True)
        await m.close(); await b.close()
asyncio.run(main())
