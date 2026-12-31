"""Render scripts/home-preview.html to public/og/founder.jpg, the social preview of the home page and /work.

Edit the HTML, then run:  python scripts/make_home_preview.py
Needs Playwright for Python and an installed Google Chrome.
Link previews are cached by address: the script gives the new picture a new version in
src/config/og-versions.ts. Earlier names stay in OLD_NAMES and OLD_PNG and get the same picture,
because links shared before still point to them.
"""
import io
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

from make_web_images import write_versions

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "scripts" / "home-preview.html"
TARGET = ROOT / "public" / "og" / "founder.jpg"
OLD_NAMES = ("home.jpg",)
OLD_PNG = ROOT / "public" / "og-image.png"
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

picture = Image.open(io.BytesIO(png)).convert("RGB")
picture.save(TARGET, "JPEG", quality=90, optimize=True, progressive=True)
picture.quantize(256, method=Image.Quantize.MEDIANCUT).save(OLD_PNG, optimize=True)
for name in OLD_NAMES:
    TARGET.with_name(name).write_bytes(TARGET.read_bytes())
write_versions()
print(f"wrote {TARGET.relative_to(ROOT)} ({TARGET.stat().st_size // 1024} KB)")
