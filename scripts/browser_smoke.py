"""Visit every library entry and exercise core navigation with Playwright."""

import argparse
import asyncio
import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import shutil
import threading

from playwright.async_api import async_playwright


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


async def check(base_url, site_root):
    catalog = json.loads((site_root / "assets/catalog.json").read_text())
    async with async_playwright() as playwright:
        chromium = shutil.which("chromium") or shutil.which("chromium-browser")
        browser = await playwright.chromium.launch(executable_path=chromium, headless=True)
        context = await browser.new_context(viewport={"width": 1440, "height": 1000})

        async def local_requests_only(route):
            if route.request.url.startswith(base_url):
                await route.continue_()
            else:
                await route.abort()

        await context.route("**/*", local_requests_only)
        page = await context.new_page()
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        await page.goto(base_url)
        await page.locator("#asset-count").filter(has_text=str(len(catalog["assets"]))).wait_for()
        await page.locator("#search").fill("How Reality Becomes Delusion")
        await page.locator("#asset-list a").first.wait_for()
        assert await page.locator("#asset-list").inner_text() != ""
        await page.locator("#search").fill("Digital Safety")
        assert "How Reality Becomes Delusion" in await page.locator("#asset-list").inner_text(), "Search must include every assigned topic"
        assert not errors, errors

        failures = []
        for asset in catalog["assets"]:
            errors.clear()
            await page.goto(base_url + "view.html?asset=" + asset["id"])
            await page.locator("#load-status").filter(has_text="ready.").wait_for(timeout=15000)
            await page.wait_for_timeout(500)
            if errors:
                failures.append((asset["id"], list(errors)))
        assert not failures, failures

        await page.goto(base_url + "view.html?asset=how-reality-becomes-delusion")
        await page.locator("#load-status").filter(has_text="ready.").wait_for()
        frame = page.frame_locator("#asset-frame")
        assert await frame.locator("img").evaluate("image => image.complete && image.naturalWidth === 1200")
        tabs = frame.get_by_role("tab")
        await tabs.first.focus()
        await tabs.first.press("End")
        assert await tabs.last.get_attribute("aria-selected") == "true"
        assert await frame.locator(".closing").inner_text() == "Verify the source. Or accept the programming."

        await page.set_viewport_size({"width": 375, "height": 812})
        await page.goto(base_url)
        assert await page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        assert not errors, errors
        await browser.close()
    print(f"Browser navigation, all {len(catalog['assets'])} entries, media controls, and mobile layout passed")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base-url")
    options = parser.parse_args()
    site_root = Path(__file__).resolve().parents[1] / "site"
    if options.base_url:
        asyncio.run(check(options.base_url.rstrip("/") + "/", site_root))
        return
    handler = functools.partial(QuietHandler, directory=str(site_root))
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        asyncio.run(check(f"http://127.0.0.1:{server.server_port}/", site_root))
    finally:
        server.shutdown()
        server.server_close()


if __name__ == "__main__":
    main()
