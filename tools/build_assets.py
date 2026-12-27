# -*- coding: utf-8 -*-
"""把原始素材資料夾裡的 2.5D、scenes、characters 轉成網頁用的輕量版。
在網頁資料夾執行:  python tools/build_assets.py [cast] [scenes]
原始素材資料夾叫「The Arabian Journeys_Side Stories」,會自動在附近找。
找不到時用環境變數 TEA_SRC 指定完整路徑。
需要:  pip install pillow
原始素材只讀不寫。換了立繪或背景,再跑一次就好。

做的事:
 1. 每個圖層裁掉透明邊,只留有畫東西的範圍,並記下位置(box)。
 2. 立繪高度超過 MAX_H 的縮到 MAX_H,頭像縮到 ICON。背景維持原尺寸,只重新壓縮。
    (1920x1080 全螢幕時立繪大約 1:1、背景已經放大 1.7 倍,尺寸再小就會模糊。)
 3. 補上 model.json 漏接的檔案(見 FIX)。
 4. 產生 assets/models.js(所有角色設定,一個檔案)。
"""
import json, os, sys
from PIL import Image

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NAME = 'The Arabian Journeys_Side Stories'
UP = os.path.dirname(HERE)
SRC = next((d for d in (os.environ.get('TEA_SRC'), UP, os.path.join(UP, NAME), os.path.join(os.path.dirname(UP), NAME))
            if d and os.path.isdir(os.path.join(d, '2.5D'))), None)
if not SRC:
    sys.exit('找不到原始素材資料夾,請用環境變數 TEA_SRC 指定')
OUT = os.environ.get('TEA_OUT') or os.path.join(HERE, 'assets')
MAX_H = 1872
ICON = 160          # 頭像最大顯示 78px,留兩倍給高解析度螢幕
Q_CAST, Q_SCENE = 82, 72
CAST = ['Ariadne', 'Nadir', 'Ahd', 'Vellamo', 'Mizan', 'Chandani', 'Shirin']
# model.json 裡指到不存在的檔案 → 實際檔案
FIX = {('Nadir', 'accessories_top'): 'hair_chain.webp',
       ('Vellamo', 'accessories_top'): 'headpiece.webp'}
SPECIAL = {'Ahd': 'headache', 'Shirin': 'lovestruck', 'Chandani': 'laughing'}
MOODS = ['idle', 'happy', 'angry', 'sad', 'surprised', 'nervous']


def bbox(im):
    return im.getchannel('A').point(lambda a: 255 if a > 4 else 0).getbbox()


def cut(src, dst):
    im = Image.open(src).convert('RGBA')
    W, H = im.size
    b = bbox(im)
    if not b:
        return None
    b = (max(0, b[0] - 2), max(0, b[1] - 2), min(W, b[2] + 2), min(H, b[3] + 2))
    im = im.crop(b)
    if H > MAX_H:
        k = MAX_H / H
        im = im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS)
    im.save(dst, 'WEBP', quality=Q_CAST, alpha_quality=90, method=6)
    return [round(b[0] / W, 5), round(b[1] / H, 5), round((b[2] - b[0]) / W, 5), round((b[3] - b[1]) / H, 5)]


def cast():
    models = {}
    for name in CAST:
        cid = name.lower()
        d = os.path.join(SRC, '2.5D', name)
        o = os.path.join(OUT, 'cast', cid)
        os.makedirs(o, exist_ok=True)
        m = json.load(open(os.path.join(d, 'model.json'), encoding='utf-8'))
        w, h = Image.open(os.path.join(d, 'body.webp')).size
        layers = []
        for l in m['layers']:
            if not l.get('visible', True):
                continue
            q = {k: l[k] for k in ('id', 'offsetX', 'offsetY', 'scale', 'opacity', 'physicsMode',
                                   'pinY', 'pinBottom', 'parallaxMul', 'swayMul', 'phase') if k in l}
            if l.get('isFaceMulti'):
                keys = ['blink'] + [x + t for x in MOODS + ([SPECIAL[name]] if name in SPECIAL else []) for t in ('', '_talk')]
                q['face'] = {}
                for k in keys:
                    p = os.path.join(d, k + '.webp')
                    if os.path.exists(p):
                        f = 'face_' + k + '.webp'
                        q['face'][k] = {'src': f, 'box': cut(p, os.path.join(o, f))}
                    else:
                        print('  缺表情', name, k)
            else:
                f = l['filename']
                if not os.path.exists(os.path.join(d, f)):
                    f = FIX.get((name, l['id']))
                if not f:
                    print('  缺圖層', name, l['id'])
                    continue
                g = f.replace(' ', '_')
                q['src'], q['box'] = g, cut(os.path.join(d, f), os.path.join(o, g))
            layers.append(q)
        ph = {k: v for k, v in m['physics'].items() if k not in ('bgMode', 'stardust')}
        models[cid] = {'w': w, 'h': h, 'physics': ph, 'layers': layers}
        ic = os.path.join(SRC, 'characters', cid, cid + '_idle_icon.webp')
        Image.open(ic).convert('RGBA').resize((ICON, ICON), Image.LANCZOS).save(os.path.join(o, 'icon.webp'), 'WEBP', quality=85, method=6)
        print(name, 'ok')
    with open(os.path.join(OUT, 'models.js'), 'w', encoding='utf-8') as f:
        f.write('/* 由 tools/build_assets.py 產生,不要手改 */\nwindow.TEA_MODELS = ' + json.dumps(models, ensure_ascii=False) + ';\n')


def scenes():
    o = os.path.join(OUT, 'scenes')
    os.makedirs(o, exist_ok=True)
    for sub in ('cities', 'window-scenes', 'general-scenes'):
        d = os.path.join(SRC, 'scenes', sub)
        for f in sorted(os.listdir(d)):
            if f.endswith('.webp') and 'overlay' not in f:
                Image.open(os.path.join(d, f)).convert('RGB').save(os.path.join(o, f), 'WEBP', quality=Q_SCENE, method=6)


if __name__ == '__main__':
    what = sys.argv[1:] or ['cast', 'scenes']
    if 'cast' in what: cast()
    if 'scenes' in what: scenes()
