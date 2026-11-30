#!/usr/bin/env python3
"""Render render/page.html to entry.png with headless Chromium, then verify the gate limits."""
import subprocess
import sys
from pathlib import Path

from PIL import Image

ROOT = Path('/home/hatch/workspace/competitions/makefun-news-image-20261129')
CHROME = '/home/hatch/.cache/ms-playwright/chromium-1148/chrome-linux/chrome'
PAGE = ROOT / 'render' / 'page.html'
OUT = ROOT / 'entry.png'

cmd = [
    CHROME, '--headless=new', '--disable-gpu', '--no-sandbox',
    '--hide-scrollbars', '--force-device-scale-factor=1',
    '--window-size=1024,1024',
    f'--screenshot={OUT}', f'file://{PAGE}',
]
r = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
print('chrome rc:', r.returncode)
if r.returncode != 0:
    print(r.stdout[-2000:])
    print(r.stderr[-2000:])
    sys.exit(1)

im = Image.open(OUT)
print('entry.png:', im.size, im.mode, OUT.stat().st_size, 'bytes')
print('limit: <=1048576 bytes and <=1024x1024 px')
ok = OUT.stat().st_size <= 1048576 and im.size[0] <= 1024 and im.size[1] <= 1024
# clipping guard: no dark content in the last 14 rows (footer must sit above them)
import numpy as np
a = np.asarray(im.convert('L'))
rows = np.where((a < 100).any(axis=1))[0]
last = rows[-1] + 1 if len(rows) else 0
print('last dark row:', last)
if last > 1010:
    print('CLIPPED: content runs past row 1010')
    ok = False
print('WITHIN LIMITS' if ok else 'OVER LIMIT')
sys.exit(0 if ok else 1)
