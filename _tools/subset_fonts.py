"""Rebuild web fonts from Jekyll output after PurgeCSS. Requires fonttools and brotli."""

import hashlib
import io
import re
import sys
from html import unescape
from pathlib import Path
from urllib.request import urlopen

from fontTools import subset
from fontTools.ttLib import TTFont

NOTO_URL = (
    "https://raw.githubusercontent.com/google/fonts/"
    "2894aab31764f10f29c421bdfd2340d3b382d384/ofl/notosanssc/NotoSansSC%5Bwght%5D.ttf"
)
NOTO_SHA256 = "a3041811a78c361b1de50f953c805e0244951c21c5bd412f7232ef0d899af0da"
CJK = re.compile(r"[\u2460-\u24ff\u2e80-\u9fff\uf900-\ufaff\ufe30-\ufe4f\uff00-\uffef\U00020000-\U000323af]")


def write_subset(font, points, path):
    cutter = subset.Subsetter()
    cutter.populate(unicodes=points)
    cutter.subset(font)
    font.flavor = "woff2"
    font.save(path)
    print(f"{path.name}: {len(font.getBestCmap())} characters, {path.stat().st_size} bytes")


def icon_points(css, prefix):
    # Sass emits escaped hexadecimal codes, literal private-use characters, or a literal hash.
    rules = re.findall(rf'\.{prefix}-[\w-]+(?:::?before)?\s*\{{\s*(?:content|--fa):\s*"([^"]+)"', css)
    points = set()
    for value in rules:
        if re.fullmatch(r"\\[0-9a-fA-F]{1,6}", value):
            points.add(int(value[1:], 16))
        else:
            points.update(map(ord, value.lstrip("\\")))
    return points


def icons(assets, output):
    css = (assets / "css/main.css").read_text(encoding="utf-8")
    academic = (assets / "css/academicons.min.css").read_text(encoding="utf-8")
    awesome = icon_points(css, "fa")
    for name, filename, points in [
        ("brands", "webfonts/fa-brands-400.ttf", awesome),
        ("solid", "webfonts/fa-solid-900.ttf", awesome),
        ("tabler", "fonts/tabler-icons.ttf", icon_points(css, "ti")),
        ("academic", "fonts/academicons.ttf", icon_points(academic, "ai")),
    ]:
        font = TTFont(assets / filename, recalcTimestamp=False)
        # Icons use explicit codepoints. The original Tabler ligature table is malformed.
        if name == "tabler":
            del font["GSUB"]
        if name == "academic":
            license_text = font["name"].getDebugName(13).strip()
            (output / "Academic-OFL.txt").write_text(
                "".join(line.rstrip() + "\n" for line in license_text.splitlines()), encoding="utf-8"
            )
        # Give the derivatives distinct names while retaining the upstream notices.
        family = "Site " + name
        for record in font["name"].names:
            if record.nameID in (1, 3, 4, 6, 16):
                record.string = family.replace(" ", "") if record.nameID == 6 else family
        write_subset(font, points & font.getBestCmap().keys(), output / f"{name}.woff2")


def chinese(site, output):
    # Keep titles and summaries in a small shared font. Only long articles need the rest.
    shared, text = set(), set()
    for page in site.rglob("*.html"):
        html = page.read_text(encoding="utf-8")
        html = re.sub(r"<!--.*?-->|<style\b.*?</style>", "", html, flags=re.S)
        target = text if 'class="post-content ' in html else shared
        target.update(CJK.findall(unescape(html)))
    for script in (site / "assets/js").glob("*.js"):
        text.update(CJK.findall(script.read_text(encoding="utf-8")))

    source = None
    for name, chars in [("noto-sc", shared), ("noto-sc-text", text - shared)]:
        path = output / f"{name}.woff2"
        points = set(map(ord, chars))
        if path.exists() and points == TTFont(path).getBestCmap().keys():
            continue
        if source is None:
            with urlopen(NOTO_URL, timeout=45) as response:
                source = response.read()
            if hashlib.sha256(source).hexdigest() != NOTO_SHA256:
                raise ValueError("Unexpected Noto Sans SC checksum")
        write_subset(TTFont(io.BytesIO(source), recalcTimestamp=False), points, path)


if __name__ == "__main__":
    root = Path(sys.argv[1])
    destination = root / "assets/fonts/site"
    icons(root / "assets", destination)
    chinese(root, destination)
