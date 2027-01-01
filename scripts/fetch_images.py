"""Download each flavor's official photo once, save it as WebP in public/flavors,
and point data/weeks.json at our own copy. Run after adding a new week:
    python3 scripts/fetch_images.py
"""
import io, json, re, sys, urllib.request
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data" / "weeks.json"
OUT = ROOT / "public" / "flavors"
OUT.mkdir(parents=True, exist_ok=True)

def slug(s):
    s = s.lower().replace("'", "").replace("\u2019", "")
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")

def original(url):
    # Crumbl's resize links end with the original file URL; ask for a large copy.
    m = re.search(r"(https://crumbl\.video/[^/]+\.(png|jpg|jpeg|webp))$", url)
    src = m.group(1) if m else url
    return "https://crumbl.video/cdn-cgi/image/width=800,format=png,quality=90/" + src

data = json.loads(DATA.read_text())
done = 0
for week in data["weeks"]:
    for item in week["items"]:
        url = item.get("img")
        if not url or url.startswith("/"):
            continue
        name = slug(item["name"])
        req = urllib.request.Request(original(url), headers={"User-Agent": "Mozilla/5.0"})
        raw = urllib.request.urlopen(req, timeout=30).read()
        im = Image.open(io.BytesIO(raw)).convert("RGBA")
        bbox = im.getbbox()
        if bbox:
            im = im.crop(bbox)
        # Square canvas with transparent padding so every card lines up.
        side = max(im.size)
        canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
        canvas.paste(im, ((side - im.width) // 2, (side - im.height) // 2))
        for px in (480, 240):
            canvas.resize((px, px), Image.LANCZOS).save(OUT / f"{name}-{px}.webp", "WEBP", quality=82, method=6)
        item["img"] = f"/flavors/{name}-480.webp"
        item["img_small"] = f"/flavors/{name}-240.webp"
        item["img_source"] = url
        done += 1
        print("saved", name)

DATA.write_text(json.dumps(data, indent=1, ensure_ascii=False))
print(f"{done} images saved to public/flavors")
