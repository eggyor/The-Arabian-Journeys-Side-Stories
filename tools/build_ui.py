# -*- coding: utf-8 -*-
"""產生羊皮紙底圖(assets/ui)。想調顏色就改 LIGHT / DARK / EDGE 再跑一次。
需要: pip install pillow numpy"""
import os
import numpy as np
from PIL import Image

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'assets', 'ui')
LIGHT, DARK, EDGE = (240, 224, 188), (214, 189, 140), (139, 98, 52)
rng = np.random.default_rng(1001)


def noise(w, h, cell, octaves=5):
    out, amp, tot = np.zeros((h, w), np.float32), 1.0, 0
    for _ in range(octaves):
        g = rng.random((max(2, int(h / cell) + 2), max(2, int(w / cell) + 2)), dtype=np.float32)
        out += amp * np.asarray(Image.fromarray(g).resize((w, h), Image.BICUBIC))
        tot += amp; amp *= 0.55; cell = max(1.5, cell / 2.1)
    return out / tot


def sheet(name, w, h, torn):
    n, fine = noise(w, h, 210), noise(w, h, 5, 2)
    fibre = np.asarray(Image.fromarray(rng.random((h, max(2, w // 26)), dtype=np.float32)).resize((w, h), Image.BICUBIC))
    k = np.clip((n - 0.33) * 2.4 + (fine - 0.5) * 0.35 + (fibre - 0.5) * 0.13, 0, 1)[..., None]
    rgb = np.array(LIGHT) * (1 - k) + np.array(DARK) * k
    a = np.ones((h, w), np.float32)
    if torn:
        y, x = np.mgrid[0:h, 0:w].astype(np.float32)
        d = np.minimum(np.minimum(x, w - 1 - x), np.minimum(y, h - 1 - y))
        d -= 3 + (noise(w, h, 60, 5) - 0.3) * 17
        a = np.clip(d / 1.6, 0, 1)
        burn = np.exp(-np.clip(d, 0, None) / 13)[..., None] * 0.62
        rgb = rgb * (1 - burn) + np.array(EDGE) * burn
    im = np.dstack([np.clip(rgb, 0, 255), a * 255]).astype(np.uint8)
    im = Image.fromarray(im, 'RGBA')
    (im if torn else im.convert('RGB')).save(os.path.join(OUT, name), 'WEBP', quality=86)


os.makedirs(OUT, exist_ok=True)
sheet('wide.webp', 1320, 290, True)
sheet('tall.webp', 640, 840, True)
sheet('page-tall.webp', 1040, 860, True)
sheet('slip.webp', 760, 130, True)
sheet('page.webp', 1200, 800, False)
