import asyncio, json
from playwright.async_api import async_playwright
BASE="https://aipaycalc.blush-library.workers.dev"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        c=await b.new_context(viewport={"width":1200,"height":900}, locale="en-US", permissions=["clipboard-read","clipboard-write"])
        pg=await c.new_page()
        await pg.goto(BASE+"/calc/solo-pay/", wait_until="networkidle")
        await pg.get_by_role("button", name="Copy result").click()
        await pg.wait_for_timeout(300)
        text=await pg.evaluate("navigator.clipboard.readText()")
        print(json.dumps({"length":len(text),"has_markdown":"#" in text or "**" in text,"head":text[:180]}, ensure_ascii=False, indent=1))
        await pg.screenshot(path="screenshots/live/solo-copy-state.png")
        await b.close()
asyncio.run(main())
