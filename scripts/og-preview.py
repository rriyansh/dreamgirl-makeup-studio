"""Render the production social card from the original heart and local font.

Run from the repository root with Python 3 and Pillow (with FreeType/Woff2).
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public/og-preview.png"
SCALE = 2
WIDTH, HEIGHT = 1200, 630
TEXT = "Dream Girl Makeup And Studio"

canvas = Image.new("RGB", (WIDTH * SCALE, HEIGHT * SCALE), "#000000")
logo = Image.open(ROOT / "public/media/dream-girl-logo.png").convert("RGBA")
logo = logo.crop(logo.getbbox())
logo.thumbnail((350 * SCALE, 297 * SCALE), Image.Resampling.LANCZOS)
canvas.paste(logo, ((canvas.width - logo.width) // 2, 79 * SCALE), logo)
draw = ImageDraw.Draw(canvas)
for size in range(70, 40, -1):
    font = ImageFont.truetype(str(ROOT / "src/app/fonts/plus-jakarta-sans.woff2"), size * SCALE)
    font.set_variation_by_axes([800])
    if draw.textlength(TEXT, font=font) <= 1090 * SCALE:
        break
x, y = (canvas.width - draw.textlength(TEXT, font=font)) / 2, 416 * SCALE
draw.text((x, y + SCALE), TEXT, font=font, fill="#C7A463")
draw.text((x, y), TEXT, font=font, fill="#FFFFFF")
canvas.resize((WIDTH, HEIGHT), Image.Resampling.LANCZOS).save(OUT, optimize=True)
