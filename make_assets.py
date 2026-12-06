#!/usr/bin/env python3
"""아이콘·OG 이미지 생성 — 오늘 뭐 먹지? (단단콩 미니 웹툴 10호)"""
import os, math
from PIL import Image, ImageDraw, ImageFilter, ImageFont

OUT = os.path.dirname(os.path.abspath(__file__))
FONT_B = "/workspace/fonts/NanumGothic-ExtraBold.ttf"
FONT_R = "/workspace/fonts/NanumGothic-Regular.ttf"

INK = (60, 51, 48)
INK2 = (110, 98, 92)
PEACH_D = (180, 104, 44)
SUB = (156, 144, 137)
WHITE = (255, 255, 255)
WEDGE = [
    (255, 226, 203), (255, 217, 228), (230, 221, 250),
    (216, 241, 228), (255, 242, 201), (255, 230, 218),
]


def grad(size, c1, c2, c3=None):
    import numpy as np
    w, h = size
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    t = np.clip(xx / max(1, w - 1) * 0.40 + yy / max(1, h - 1) * 0.60, 0, 1)
    c1 = np.array(c1, dtype=np.float32); c2 = np.array(c2, dtype=np.float32)
    if c3 is None:
        arr = c1[None, None, :] + (c2 - c1)[None, None, :] * t[:, :, None]
    else:
        c3 = np.array(c3, dtype=np.float32)
        lo = np.clip(t * 2, 0, 1)[:, :, None]
        hi = np.clip((t - .5) * 2, 0, 1)[:, :, None]
        arr = np.where(t[:, :, None] < .5,
                       c1[None, None, :] + (c2 - c1)[None, None, :] * lo,
                       c2[None, None, :] + (c3 - c2)[None, None, :] * hi)
    return Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGB")


def sparkle(d, cx, cy, r, col, alpha=220):
    d.polygon([(cx, cy - r), (cx + r * .26, cy - r * .26), (cx + r, cy),
               (cx + r * .26, cy + r * .26), (cx, cy + r),
               (cx - r * .26, cy + r * .26), (cx - r, cy),
               (cx - r * .26, cy - r * .26)], fill=col + (alpha,))


def wheel_art(im, cx, cy, R, shadow=True):
    d = ImageDraw.Draw(im, "RGBA")
    n = 6
    step = 360 / n
    if shadow:
        sh = Image.new("RGBA", im.size, (0, 0, 0, 0))
        sd = ImageDraw.Draw(sh)
        sd.ellipse([cx - R * .95, cy + R * .82, cx + R * .95, cy + R * 1.12], fill=(180, 104, 44, 55))
        sh = sh.filter(ImageFilter.GaussianBlur(R * .09))
        im.alpha_composite(sh)
        d = ImageDraw.Draw(im, "RGBA")

    # 바깥 링
    d.ellipse([cx - R * 1.12, cy - R * 1.12, cx + R * 1.12, cy + R * 1.12], fill=(255, 255, 255, 255))
    for i in range(n):
        a0 = -90 + i * step
        d.pieslice([cx - R, cy - R, cx + R, cy + R], a0, a0 + step,
                   fill=WEDGE[i % len(WEDGE)] + (255,))
    # 흰 구분선
    for i in range(n):
        a = math.radians(-90 + i * step)
        d.line([(cx, cy), (cx + math.cos(a) * R, cy + math.sin(a) * R)],
               fill=(255, 255, 255, 255), width=max(2, int(R * .035)))
    # 중심 허브
    hr = R * .27
    d.ellipse([cx - hr, cy - hr, cx + hr, cy + hr], fill=(255, 255, 255, 255),
              outline=(244, 226, 210, 255), width=max(2, int(R * .035)))
    # 포크·스푼 대신 작은 하트 점
    d.ellipse([cx - hr * .30, cy - hr * .30, cx + hr * .30, cy + hr * .30],
              fill=(222, 138, 76, 255))
    # 포인터
    pw = R * .17
    d.polygon([(cx, cy - R * 1.30), (cx - pw, cy - R * 1.03), (cx + pw, cy - R * 1.03)],
              fill=(180, 104, 44, 255))
    d.ellipse([cx - pw * .34, cy - R * 1.26, cx + pw * .34, cy - R * 1.12], fill=(255, 255, 255, 255))
    # 반짝이
    sparkle(d, cx + R * .98, cy - R * .92, R * .13, (255, 255, 255), 235)
    sparkle(d, cx - R * 1.00, cy + R * .78, R * .09, (255, 255, 255), 200)


def icon(size, maskable=False):
    im = grad((size, size), (255, 246, 236), (255, 232, 240), (240, 231, 250)).convert("RGBA")
    if not maskable:
        mask = Image.new("L", (size, size), 0)
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, size, size], radius=int(size * .235), fill=255)
        im.putalpha(mask)
    d = ImageDraw.Draw(im, "RGBA")
    for (px, py, pr) in [(.15, .19, .022), (.85, .76, .018), (.2, .84, .013), (.74, .16, .012)]:
        d.ellipse([size * (px - pr), size * (py - pr), size * (px + pr), size * (py + pr)],
                  fill=(255, 255, 255, 120))
    S = size * (.27 if maskable else .30)
    wheel_art(im, size * .5, size * .55, S, shadow=False)
    return im


def og():
    W, H = 1200, 630
    im = grad((W, H), (255, 250, 244), (255, 240, 229), (244, 236, 252)).convert("RGBA")
    blob = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    bd = ImageDraw.Draw(blob)
    bd.ellipse([W * .60, -H * .52, W * 1.10, H * .48], fill=(255, 208, 175, 120))
    bd.ellipse([-W * .16, H * .56, W * .40, H * 1.26], fill=(206, 232, 218, 120))
    blob = blob.filter(ImageFilter.GaussianBlur(70))
    im.alpha_composite(blob)

    ic = icon(330)
    im.alpha_composite(ic, (86, 150))

    d = ImageDraw.Draw(im, "RGBA")
    f_kicker = ImageFont.truetype(FONT_R, 25)
    f_title = ImageFont.truetype(FONT_B, 72)
    f_sub = ImageFont.truetype(FONT_R, 30)
    f_chip = ImageFont.truetype(FONT_B, 24)
    f_foot = ImageFont.truetype(FONT_R, 23)

    x = 478
    d.text((x, 118), "단단콩 · 자취생 3분 레시피", font=f_kicker, fill=(180, 104, 44, 235))
    d.text((x, 160), "오늘 뭐 먹지?", font=f_title, fill=INK)
    d.text((x, 250), "돌려돌려 메뉴 룰렛 · 냉장고 파먹기", font=f_sub, fill=INK2)

    chips = ["한식", "중식", "일식", "양식", "야식", "초간단"]
    cx = x
    for ch in chips:
        tw = d.textlength(ch, font=f_chip)
        w = tw + 34
        d.rounded_rectangle([cx, 312, cx + w, 362], radius=25,
                            fill=(255, 255, 255, 215), outline=(240, 206, 178, 255), width=2)
        d.text((cx + 17, 322), ch, font=f_chip, fill=PEACH_D)
        cx += w + 8

    d.text((x, 400), "1인분 칼로리·예산·추천 반찬까지 한 번에", font=f_sub, fill=INK2)
    d.text((x, 448), "재료 고르면 지금 만들 수 있는 3분 레시피", font=f_sub, fill=INK2)

    d.text((86, 546), "dandankong95.github.io/dandan-what-to-eat", font=f_foot, fill=(180, 104, 44, 225))
    d.text((86, 578), "광고 없음 · 회원가입 없음 · 기록은 내 폰에만", font=f_foot, fill=(156, 144, 137, 235))

    return im.convert("RGB")


if __name__ == "__main__":
    os.makedirs(os.path.join(OUT, "icons"), exist_ok=True)
    icon(192).save(os.path.join(OUT, "icons", "icon-192.png"))
    icon(512).save(os.path.join(OUT, "icons", "icon-512.png"))
    icon(512, maskable=True).save(os.path.join(OUT, "icons", "icon-maskable-512.png"))
    icon(180).save(os.path.join(OUT, "apple-touch-icon.png"))
    og().save(os.path.join(OUT, "og.png"), optimize=True)
    print("done")
