#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Mirrors the real support-garden UI: dark sage background, glass arch
header, big coverage index, five garden beds (one per role) with
sprout chips and a soil strip; the emergency bed is empty.
Deterministic: fixed fictional demo values, no randomness.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (11, 19, 14)
PANEL = (24, 38, 28)
LINE = (62, 92, 70)
SAGE = (168, 195, 160)
NEON = (183, 228, 168)
DEEP = (127, 174, 139)
AMBER = (217, 194, 122)
SOIL = (70, 54, 37)
TEXT = (238, 246, 234)
MUTED = (167, 191, 169)

# (role, coverage, status, [people]) — same values as the demo.
BEDS = [
    ("Listen", 84, "Thriving", ["Maya", "Ana", "June"]),
    ("Practical help", 70.33, "Thriving", ["Leo", "Ravi", "Priya"]),
    ("Advice", 38.67, "Thin", ["Ana", "Tom"]),
    ("Company", 86.67, "Thriving", ["Maya", "Sam", "Ravi"]),
    ("Emergency", 0, "Empty", []),
]
STATS = [("55.93", "Coverage index"), ("8", "People in the garden"),
         ("4/5", "Roles covered"), ("2", "Beds to tend"),
         ("3", "Check-ins due")]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if Path(n).exists():
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def sprout(d, x, y, scale=1.0, color=NEON):
    d.line([(x, y), (x, y - 16 * scale)], fill=color, width=max(2, int(3 * scale)))
    d.polygon([(x, y - 12 * scale), (x - 15 * scale, y - 26 * scale),
               (x - 16 * scale, y - 12 * scale), (x - 3 * scale, y - 8 * scale)], fill=SAGE)
    d.polygon([(x, y - 12 * scale), (x + 15 * scale, y - 26 * scale),
               (x + 16 * scale, y - 12 * scale), (x + 3 * scale, y - 8 * scale)], fill=color)


def bed(d, x, y, w, h, role, cov, status, people, glow=False):
    edge = NEON if glow else (AMBER if status in ("Thin", "Empty") else LINE)
    d.rounded_rectangle([x, y, x + w, y + h], radius=20, fill=PANEL,
                        outline=edge, width=3 if glow else 2)
    d.text((x + 16, y + 14), role, font=font(16, True), fill=TEXT)
    tag = status
    tw = d.textlength(tag, font=font(13, True)) + 18
    d.rounded_rectangle([x + w - tw - 12, y + 54, x + w - 12, y + 80],
                        radius=13, outline=AMBER if status in ("Thin", "Empty") else DEEP)
    d.text((x + w - tw - 3, y + 58), tag, font=font(13, True),
           fill=AMBER if status in ("Thin", "Empty") else NEON)
    d.text((x + 16, y + 48), f"{cov:g}", font=font(34, True), fill=TEXT)
    d.text((x + 16 + d.textlength(f"{cov:g}", font=font(34, True)) + 8, y + 66),
           "/ 100", font=font(13), fill=MUTED)
    # coverage meter
    mx, my, mw = x + 16, y + 96, w - 32
    d.rounded_rectangle([mx, my, mx + mw, my + 9], radius=5, fill=(40, 58, 44))
    fill_w = max(10, mw * cov / 100)
    d.rounded_rectangle([mx, my, mx + fill_w, my + 9], radius=5,
                        fill=AMBER if status in ("Thin", "Empty") else NEON)
    cy = y + 122
    if not people:
        d.rounded_rectangle([x + 14, cy, x + w - 14, cy + 56], radius=14,
                            outline=AMBER)
        d.text((x + 24, cy + 8), "Empty bed — nobody", font=font(14), fill=AMBER)
        d.text((x + 24, cy + 30), "in this role yet.", font=font(14), fill=AMBER)
    for name in people:
        d.rounded_rectangle([x + 14, cy, x + w - 14, cy + 40], radius=13,
                            fill=(16, 28, 20), outline=(44, 66, 50))
        sprout(d, x + 38, cy + 32, 0.85)
        d.text((x + 60, cy + 10), name, font=font(16, True), fill=TEXT)
        cy += 50
    # soil strip
    for sx in range(int(x) + 6, int(x + w) - 20, 30):
        d.rounded_rectangle([sx, y + h - 16, sx + 24, y + h - 5], radius=5, fill=SOIL)


def scene(w=1280, h=800, glow=-1, caption=None):
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img)
    # soft radial-ish glow top right
    for r in range(420, 0, -60):
        shade = tuple(min(255, c + 4) for c in BG)
        d.ellipse([w - r, -r // 2, w + r // 3, r], fill=shade)
    # arch header
    d.rounded_rectangle([36, 30, 900, 196], radius=80, fill=PANEL, outline=LINE, width=2)
    d.rounded_rectangle([70, 52, 352, 80], radius=14, outline=DEEP)
    d.text((86, 57), "SUPPORT GARDEN · LOCAL ONLY", font=font(12, True), fill=NEON)
    d.text((70, 92), "Healthy Relationships Support", font=font(37, True), fill=TEXT)
    d.text((70, 142), "Tend your support garden: who listens, who helps,",
           font=font(17), fill=MUTED)
    d.text((70, 166), "who you call — and which beds are empty.",
           font=font(17), fill=MUTED)
    for i, lang in enumerate(["EN", "PT", "ES"]):
        x = 950 + i * 92
        d.rounded_rectangle([x, 44, x + 78, 84], radius=20,
                            fill=SAGE if i == 0 else PANEL, outline=LINE)
        d.text((x + 24, 54), lang, font=font(17, True),
               fill=(16, 32, 15) if i == 0 else MUTED)
    sprout(d, 1090, 190, 2.2)
    # stats row
    sx = 36
    for i, (num, label) in enumerate(STATS):
        sw = 300 if i == 0 else 218
        d.rounded_rectangle([sx, 222, sx + sw, 330], radius=20, fill=PANEL, outline=LINE)
        d.text((sx + 20, 240), num, font=font(52 if i == 0 else 42, True), fill=NEON)
        d.text((sx + 20, 302), label, font=font(15), fill=MUTED)
        sx += sw + 14
    d.text((36, 356), "Garden beds, one per role", font=font(23, True), fill=TEXT)
    bw = (w - 72 - 4 * 14) // 5
    for i, (role, cov, status, people) in enumerate(BEDS):
        bed(d, 36 + i * (bw + 14), 398, bw, 330, role, cov, status, people,
            glow=(i == glow))
    if caption:
        d.rounded_rectangle([36, h - 58, 36 + d.textlength(caption, font=font(17, True)) + 36, h - 16],
                            radius=20, fill=(16, 32, 15), outline=DEEP)
        d.text((54, h - 48), caption, font=font(17, True), fill=NEON)
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    scene().save(ASSETS / "print.png")
    captions = [
        "Coverage per role: listen, practical, advice, company, emergency",
        "The emergency bed is empty — a gap to tend",
        "Advice is thin: Ana and Tom, both overdue for a check-in",
        "Add someone new and the garden recomputes instantly",
        "EN · PT · ES — local only on 127.0.0.1:11930",
    ]
    frames = []
    for i in range(15):
        glow = i % 5
        frames.append(scene(glow=glow, caption=captions[i // 3]).resize((960, 600)))
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=700, loop=0)
    print("wrote", ASSETS / "print.png", "and", ASSETS / "demo.gif")


if __name__ == "__main__":
    main()
