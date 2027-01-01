"""Build the homepage hero collage from the current week's flavor photos.
    python3 scripts/make_hero.py 2026-12-28
Writes public/hero/crumbl-menu-<start>.webp and saves the path in data/weeks.json."""
import json, sys
from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data" / "weeks.json"
OUT = ROOT / "public" / "hero"
OUT.mkdir(parents=True, exist_ok=True)

start = sys.argv[1]
data = json.loads(DATA.read_text())
week = next(w for w in data["weeks"] if w["start"] == start)
items = [i for i in week["items"] if i.get("img")]
rot = [i for i in items if i["slot"] == "rotating"][:7]

W = H = 1000
canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))
# (center x, center y, size) from back to front; the middle one is drawn last.
spots = [(230, 230, 340), (770, 230, 340), (200, 660, 340), (800, 660, 340),
         (500, 800, 320), (500, 190, 300), (500, 490, 420)]
order = rot[1:] + rot[:1]  # first flavor of the week goes in the middle, on top
for item, (cx, cy, size) in zip(order, spots[-len(order):] if len(order) < 7 else spots):
    im = Image.open(ROOT / "public" / item["img"].lstrip("/")).convert("RGBA")
    im = im.resize((size, size), Image.LANCZOS)
    shadow = Image.new("RGBA", im.size, (59, 42, 26, 0))
    shadow.putalpha(im.getchannel("A").point(lambda a: int(a * 0.28)))
    shadow = shadow.filter(ImageFilter.GaussianBlur(14))
    canvas.alpha_composite(shadow, (cx - size // 2 + 8, cy - size // 2 + 14))
    canvas.alpha_composite(im, (cx - size // 2, cy - size // 2))

name = f"crumbl-menu-{start}"
for px, tag in ((900, "lg"), (560, "sm")):
    canvas.resize((px, px), Image.LANCZOS).save(OUT / f"{name}-{tag}.webp", "WEBP", quality=80, method=6)
week["hero"] = f"/hero/{name}-lg.webp"
week["hero_small"] = f"/hero/{name}-sm.webp"
DATA.write_text(json.dumps(data, indent=1, ensure_ascii=False))
print("saved", week["hero"], week["hero_small"])
