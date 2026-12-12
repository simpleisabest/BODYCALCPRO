"""Builds BodyCalcPro's icons, social image and QR code.

Run from the project root: python3 scripts/make-images.py
Requires Pillow and qrcode. Icons are full-bleed: the brand square reaches
every edge, with the gauge mark inside so nothing looks inset on a home screen.
"""

from __future__ import annotations

import os
from PIL import Image, ImageDraw, ImageFont

BRAND = (49, 130, 246)
BRAND_DARK = (27, 100, 218)
INK = (25, 31, 40)
BODY = (78, 89, 104)
MUTED = (139, 149, 161)
LINE = (232, 235, 238)
SOFT = (232, 242, 255)
WHITE = (255, 255, 255)

FONT_BOLD = "/workspace/.fonts/Pretendard-Bold.otf"
FONT_BLACK = "/workspace/.fonts/Pretendard-Black.otf"
SANS = "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"
SANS_BOLD = "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC = os.path.join(ROOT, "public")


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


def mark(draw: ImageDraw.ImageDraw, size: int, *, inset: float = 0.0, ink=WHITE) -> None:
    """Draw the pulse mark inside a size x size square, centred."""
    pad = size * inset
    span = size - 2 * pad
    x0 = pad
    y0 = pad

    def pt(fx: float, fy: float) -> tuple[float, float]:
        return (x0 + fx * span, y0 + fy * span)

    points = [pt(0.10, 0.52), pt(0.31, 0.52), pt(0.39, 0.38), pt(0.50, 0.72), pt(0.60, 0.28), pt(0.70, 0.52), pt(0.90, 0.52)]
    width = max(3, int(span * 0.075))
    draw.line(points, fill=ink + (255,), width=width, joint="curve")
    r = width / 2
    for x, y in (points[0], points[-1]):
        draw.ellipse((x - r, y - r, x + r, y + r), fill=ink + (255,))


def icon(size: int, inset: float = 0.0) -> Image.Image:
    scale = 4
    s = size * scale
    img = Image.new("RGBA", (s, s), BRAND + (255,))
    draw = ImageDraw.Draw(img, "RGBA")
    # Soft depth: a very subtle darker band at the bottom, no gradients needed.
    draw.rectangle((0, int(s * 0.82), s, s), fill=BRAND + (255,))
    mark(draw, s, inset=inset)
    return img.resize((size, size), Image.LANCZOS)


def save(img: Image.Image, name: str) -> None:
    path = os.path.join(PUBLIC, name)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    img.save(path, optimize=True)
    print("wrote", path, img.size)


def build_icons() -> None:
    save(icon(192), "icons/icon-192.png")
    save(icon(512), "icons/icon-512.png")
    save(icon(180), "icons/apple-touch-icon.png")
    save(icon(512, inset=0.14), "icons/icon-maskable-512.png")

    ico_sizes = [16, 32, 48]
    frames = [icon(n) for n in ico_sizes]
    frames[0].save(os.path.join(PUBLIC, "favicon.ico"), sizes=[(n, n) for n in ico_sizes])
    print("wrote favicon.ico")


def build_og() -> None:
    W, H = 1200, 630
    img = Image.new("RGB", (W, H), WHITE)
    draw = ImageDraw.Draw(img)

    # Left brand rail
    draw.rectangle((0, 0, 14, H), fill=BRAND)

    # Mark + wordmark
    badge = 44
    bx, by = 72, 64
    draw.rounded_rectangle((bx, by, bx + badge, by + badge), radius=12, fill=BRAND)
    m = Image.new("RGBA", (badge * 4, badge * 4), (0, 0, 0, 0))
    md = ImageDraw.Draw(m)
    mark(md, badge * 4, inset=0.18)
    img.paste(m.resize((badge, badge), Image.LANCZOS), (bx, by), m.resize((badge, badge), Image.LANCZOS))
    draw.text((bx + badge + 14, by + 4), "BodyCalcPro", font=font(FONT_BOLD, 34), fill=INK)

    # Headline
    draw.text((72, 186), "50 health calculators", font=font(FONT_BLACK, 78), fill=INK)
    draw.text((72, 276), "that show the math.", font=font(FONT_BLACK, 78), fill=BRAND)

    # Subline
    draw.text(
        (74, 392),
        "Calories · Body fat · Fasting · Sleep · Blood sugar",
        font=font(FONT_BOLD, 30),
        fill=BODY,
    )

    # Result strip
    card = (72, 462, 760, 566)
    draw.rounded_rectangle(card, radius=18, fill=SOFT)
    draw.text((98, 482), "MAINTENANCE CALORIES", font=font(FONT_BOLD, 17), fill=BRAND_DARK)
    draw.text((98, 506), "2,410 kcal", font=font(FONT_BLACK, 40), fill=INK)
    draw.text((356, 522), "·   fat loss 1,910  ·  lean gain 2,710", font=font(SANS_BOLD, 20), fill=BODY)

    # Right-side chips
    chips = ["Free", "No sign-up", "Works offline"]
    cy = 470
    for i, label in enumerate(chips):
        w = draw.textlength(label, font=font(FONT_BOLD, 21)) + 34
        x = 1130 - w
        y = cy + i * 46
        draw.rounded_rectangle((x, y, 1130, y + 36), radius=18, outline=LINE, fill=WHITE, width=2)
        draw.text((x + 17, y + 7), label, font=font(FONT_BOLD, 21), fill=BODY)

    # Footer
    draw.line((72, 596, 1128, 596), fill=LINE, width=2)
    draw.text((72, 604), "bodycalcpro.com", font=font(SANS_BOLD, 20), fill=MUTED)
    draw.text((1000, 604), "Free · instant", font=font(SANS, 19), fill=MUTED)

    save(img, "og.png")


def build_qr() -> None:
    import qrcode

    qr = qrcode.QRCode(version=2, box_size=12, border=2, error_correction=qrcode.constants.ERROR_CORRECT_M)
    qr.add_data("https://bodycalcpro.com")
    qr.make(fit=True)
    img = qr.make_image(fill_color="#191f28", back_color="white").convert("RGB")
    img = img.resize((480, 480), Image.NEAREST)
    save(img, "qr.png")


if __name__ == "__main__":
    build_icons()
    build_og()
    build_qr()
