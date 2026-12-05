"""Render the pink social card using the original logo and local DM Sans."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public/og-preview.png"
SCALE = 2
WIDTH, HEIGHT = 1200, 630
TEXT = "Dream Girl Makeup and Studio"
SUBTITLE = "Luxury Salon | Best Celebrity Signature"

# A broad diagonal blush gradient with no textures, borders, or extra copy.
stops = ((255, 247, 251), (253, 230, 241), (249, 204, 224))
background = Image.new("RGB", (WIDTH, HEIGHT))
pixels = background.load()
for y in range(HEIGHT):
    for x in range(WIDTH):
        position = 0.64 * x / (WIDTH - 1) + 0.36 * y / (HEIGHT - 1)
        segment = int(position > 0.52)
        t = position / 0.52 if segment == 0 else (position - 0.52) / 0.48
        pixels[x, y] = tuple(round(a + (b - a) * t) for a, b in zip(stops[segment], stops[segment + 1]))

canvas = background.resize((WIDTH * SCALE, HEIGHT * SCALE), Image.Resampling.BICUBIC)
logo = Image.open(ROOT / "public/media/dream-girl-logo.png").convert("RGBA")
logo = logo.crop(logo.getchannel("A").getbbox())
logo.thumbnail((310 * SCALE, 283 * SCALE), Image.Resampling.LANCZOS)
canvas.paste(logo, ((canvas.width - logo.width) // 2, 89 * SCALE), logo)

draw = ImageDraw.Draw(canvas)
font_path = ROOT / "src/app/fonts/dm-sans.woff2"
for size in range(66, 40, -1):
    font = ImageFont.truetype(str(font_path), size * SCALE)
    font.set_variation_by_axes([700])
    if draw.textlength(TEXT, font=font) <= 1050 * SCALE:
        break
draw.text((canvas.width // 2, 435 * SCALE), TEXT, anchor="mm", font=font, fill="#481c37")
subtitle_font = ImageFont.truetype(str(font_path), 33 * SCALE)
subtitle_font.set_variation_by_axes([550])
draw.text((canvas.width // 2, 503 * SCALE), SUBTITLE, anchor="mm",
          font=subtitle_font, fill="#62354e")
canvas.resize((WIDTH, HEIGHT), Image.Resampling.LANCZOS).save(OUT, optimize=True)
