"""Render scripts/home-preview.html to public/og/home.jpg, the social preview of the home page and /work.

Edit the HTML, then run:  python scripts/make_home_preview.py
Needs Playwright for Python and an installed Google Chrome.
Link previews are cached by address: after a visible change, use a new file name and update
seo.defaultImage in src/config/seo.config.ts.
"""
import io
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "scripts" / "home-preview.html"
TARGET = ROOT / "public" / "og" / "home.jpg"
SIZE = {"width": 1200, "height": 630}

with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome")
    page = browser.new_page(viewport=SIZE)
    page.goto(SOURCE.as_uri())
    page.evaluate("document.fonts.ready")
    if not page.evaluate("[...document.images].every(i => i.complete && i.naturalWidth)"):
        raise SystemExit("an image in home-preview.html did not load")
    png = page.screenshot()
    browser.close()

Image.open(io.BytesIO(png)).convert("RGB").save(TARGET, "JPEG", quality=90, optimize=True, progressive=True)
print(f"wrote {TARGET.relative_to(ROOT)} ({TARGET.stat().st_size // 1024} KB)")
