"""Generate the derived web images for every project cover in src/config/studio.config.ts.

- public/og/<project-id>.jpg      1200x630 social preview (JPEG works on every preview crawler): the whole
                                  screenshot in a frame, because its logo stands at the very top;
                                  covers drawn by scripts/client-covers/build.py get theirs there
- public/studio/<cover>-720.webp  720px-wide card image for phones and small grids
- public/studio/<cover>-stage.webp  the screens of a home-page cover without its title column, for phones
- src/config/og-versions.ts     a version of each preview, so that a new picture gets a new address

Run after adding or changing a cover:  python scripts/make_web_images.py
Originals are never modified. Outputs are overwritten, so the script is safe to rerun.
"""
import hashlib
import io
import re
import sys
import time
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
CONFIG = ROOT / "src" / "config" / "studio.config.ts"
HERO_CONFIG = ROOT / "src" / "config" / "hero.config.ts"
DRAWN_COVERS = ROOT / "scripts" / "client-covers" / "build.py"
VERSIONS = ROOT / "src" / "config" / "og-versions.ts"
PUBLIC = ROOT / "public"
OG_SIZE = (1200, 630)
CARD_WIDTH = 720
STAGE = (585, 80, 1375, 880)  # the picture part of a 1440x960 cover from scripts/client-covers/build.py
STAGE_WIDTH = 640
BACKGROUND = (9, 12, 11)  # --s-bg, behind a framed screenshot and where a cover has transparency
FRAME_SPACE, FRAME_RADIUS, FRAME_GLOW = 28, 14, 22
FRAME_LINE, FRAME_LIGHT = (84, 110, 95), (38, 74, 56)
# Drawn covers carry the same visible tag on social previews as on the site.
TAGS = {"illustration": "ILLUSTRATION", "reference": "REFERENCE"}


def project_images():
    """Return (id, cover, imageKind) for each project with a cover, in config order."""
    projects = []
    for match in re.finditer(r'"(id|image|imageKind)":\s*"([^"]+)"', CONFIG.read_text(encoding="utf-8")):
        key, value = match.groups()
        if key == "id":
            projects.append({"id": value})
        elif projects:
            projects[-1].setdefault(key, value)
    return [(p["id"], p["image"], p.get("imageKind", "screenshot")) for p in projects if "image" in p]


def tag(image, text):
    draw = ImageDraw.Draw(image)
    font = ImageFont.load_default(size=17)
    left, top, right, bottom = draw.textbbox((0, 0), text, font=font)
    pad = 9
    x, y = OG_SIZE[0] - 14 - (right - left) - pad * 2, 14
    draw.rectangle((x, y, x + right - left + pad * 2, y + bottom - top + pad * 2), fill=BACKGROUND, outline=(60, 72, 66))
    draw.text((x + pad - left, y + pad - top), text, font=font, fill=(217, 232, 222))
    return image


def save(image, target, fmt, **options):
    """Encode in memory, then write; Windows scanners lock fresh files on this drive, sometimes for seconds."""
    buffer = io.BytesIO()
    image.save(buffer, fmt, **options)
    for pause in (0.5, 1, 2, 4, 8, 0):
        try:
            target.write_bytes(buffer.getvalue())
            return
        except OSError:
            if not pause:
                raise
            time.sleep(pause)


def flatten(image):
    if image.mode in ("RGBA", "LA", "P"):
        image = image.convert("RGBA")
        canvas = Image.new("RGB", image.size, BACKGROUND)
        canvas.paste(image, mask=image.split()[-1])
        return canvas
    return image.convert("RGB")


def framed(picture):
    """The whole picture on the site's background, with round corners, a thin line and a soft light behind it."""
    room = (OG_SIZE[0] - 2 * FRAME_SPACE, OG_SIZE[1] - 2 * FRAME_SPACE)
    scale = min(room[0] / picture.width, room[1] / picture.height)
    picture = picture.resize((round(picture.width * scale), round(picture.height * scale)), Image.LANCZOS)
    left, top = (OG_SIZE[0] - picture.width) // 2, (OG_SIZE[1] - picture.height) // 2
    right, bottom = left + picture.width, top + picture.height
    canvas = Image.new("RGB", OG_SIZE, BACKGROUND)
    ImageDraw.Draw(canvas).rounded_rectangle((left - 6, top - 6, right + 6, bottom + 6), FRAME_RADIUS + 6, fill=FRAME_LIGHT)
    canvas = canvas.filter(ImageFilter.GaussianBlur(FRAME_GLOW))
    ImageDraw.Draw(canvas).rounded_rectangle((left - 1, top - 1, right, bottom), FRAME_RADIUS + 1, fill=FRAME_LINE)
    corners = Image.new("L", (picture.width * 4, picture.height * 4), 0)
    ImageDraw.Draw(corners).rounded_rectangle((0, 0, corners.width - 1, corners.height - 1), FRAME_RADIUS * 4, fill=255)
    canvas.paste(picture, (left, top), corners.resize(picture.size, Image.LANCZOS))
    return canvas


def og_image(source, target, kind):
    image = framed(flatten(Image.open(source)))
    if kind in TAGS:
        image = tag(image, TAGS[kind])
    save(image, target, "JPEG", quality=84, optimize=True, progressive=True)


def card_image(source, target):
    image = Image.open(source)
    image = image.convert("RGBA") if image.mode in ("RGBA", "LA", "P") else image.convert("RGB")
    width, height = image.size
    if width > CARD_WIDTH:
        image = image.resize((CARD_WIDTH, round(height * CARD_WIDTH / width)), Image.LANCZOS)
    save(image, target, "WEBP", quality=80, method=6)


def hero_covers():
    """Covers of the turning cards at the top of the home page."""
    return sorted(set(re.findall(r'image:\s*"(/studio/[^"]+\.webp)"', HERO_CONFIG.read_text(encoding="utf-8"))))


def stage_image(source, target):
    image = Image.open(source).convert("RGB").crop(STAGE)
    height = round(image.height * STAGE_WIDTH / image.width)
    save(image.resize((STAGE_WIDTH, height), Image.LANCZOS), target, "WEBP", quality=82, method=6)


def drawn_covers():
    """Covers that the drawing script renders: it also draws their previews, in the right shape."""
    return set(re.findall(r'^COVERS\["([a-z0-9-]+)"\]', DRAWN_COVERS.read_text(encoding="utf-8"), re.MULTILINE))


def write_versions():
    """Give each preview a version made from its content. seo.config.ts puts it into the address,
    because LinkedIn, Facebook and WhatsApp remember a picture by its address."""
    rows = "".join(
        f'  "{file.stem}": "{hashlib.sha256(file.read_bytes()).hexdigest()[:8]}",\n'
        for file in sorted((PUBLIC / "og").glob("*.jpg"), key=lambda file: file.stem)
    )
    VERSIONS.write_text(
        "// Written by scripts/make_web_images.py: the version of each picture in public/og, made from its content.\n"
        f"export const ogVersions: Record<string, string> = {{\n{rows}}};\n",
        encoding="utf-8", newline="\n",
    )


def main():
    (PUBLIC / "og").mkdir(exist_ok=True)
    pairs = project_images()
    if not pairs:
        sys.exit("no project covers found in studio.config.ts")
    drawn = drawn_covers()
    for project_id, image_path, kind in pairs:
        source = PUBLIC / image_path.lstrip("/")
        if not source.is_file():
            sys.exit(f"missing cover for {project_id}: {source}")
        if source.stem not in drawn:
            og_image(source, PUBLIC / "og" / f"{project_id}.jpg", kind)
        card_image(source, source.with_name(f"{source.stem}-720.webp"))
    heroes = hero_covers()
    for image_path in heroes:
        source = PUBLIC / image_path.lstrip("/")
        stage_image(source, source.with_name(f"{source.stem}-stage.webp"))
    write_versions()
    previews = sum(Path(image).stem not in drawn for _, image, _ in pairs)
    print(f"wrote {previews} social previews, {len(pairs)} card images and {len(heroes)} phone pictures")


if __name__ == "__main__":
    main()
