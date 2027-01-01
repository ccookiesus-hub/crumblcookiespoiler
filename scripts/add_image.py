"""Host a flavor photo you saved yourself:
    python3 scripts/add_image.py "Strawberry Tres Leches Cake" path/to/photo.png
Saves square WebP copies in public/flavors and points data/weeks.json at them."""
import json, re, sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data" / "weeks.json"
OUT = ROOT / "public" / "flavors"
OUT.mkdir(parents=True, exist_ok=True)

def slug(s):
    s = s.lower().replace("'", "").replace("\u2019", "")
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")

name, path = sys.argv[1], sys.argv[2]
im = Image.open(path).convert("RGBA")
bbox = im.getbbox()
if bbox:
    im = im.crop(bbox)
side = max(im.size)
canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
canvas.paste(im, ((side - im.width) // 2, (side - im.height) // 2))
s = slug(name)
big = min(480, side)
for px, tag in ((big, "lg"), (240, "sm")):
    canvas.resize((px, px), Image.LANCZOS).save(OUT / f"{s}-{tag}.webp", "WEBP", quality=82, method=6)

data = json.loads(DATA.read_text())
hits = 0
for week in data["weeks"]:
    for item in week["items"]:
        if slug(item["name"]) == s:
            item["img"] = f"/flavors/{s}-lg.webp"
            item["img_small"] = f"/flavors/{s}-sm.webp"
            hits += 1
DATA.write_text(json.dumps(data, indent=1, ensure_ascii=False))
print(f"saved /flavors/{s}-lg.webp ({big}px) and -sm.webp; updated {hits} menu entries")
