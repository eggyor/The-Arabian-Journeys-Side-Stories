# -*- coding: utf-8 -*-
"""把 ../sounds 的原檔做成網頁用的版本(assets/sounds)。需要 ffmpeg。
在 tea-stories 資料夾執行:  python tools/build_sounds.py
 - 背景音樂:只拿掉檔案裡的封面圖,音質不變。
 - 場景音:切掉頭尾空白,把大小聲調成一致。
新增場景音:在 AMBIENT 加一行,再到 js/config.js 的 sounds 加同樣的名字。"""
import os, re, subprocess

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT = os.path.join(os.path.dirname(HERE), 'sounds'), os.path.join(HERE, 'assets', 'sounds')
BGM = 'Inn.mp3'
AMBIENT = {'ocean': 'ocean waves.mp3', 'rain': 'rain sound.mp3', 'wind': 'wind gust sfx.mp3'}
LEVEL = -27  # 場景音的平均音量(dB)


def ff(*a):
    return subprocess.run(['ffmpeg', '-y', '-hide_banner', '-nostats'] + list(a), stderr=subprocess.PIPE, check=True).stderr.decode('utf-8', 'ignore')


os.makedirs(OUT, exist_ok=True)
ff('-i', os.path.join(SRC, BGM), '-map', '0:a', '-map_metadata', '-1', '-c:a', 'copy', os.path.join(OUT, 'bgm.mp3'))
trim = 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse'
for k, f in AMBIENT.items():
    p = os.path.join(SRC, f)
    mean = float(re.search(r'mean_volume: (-?[\d.]+)', ff('-i', p, '-af', trim + ',volumedetect', '-f', 'null', '-')).group(1))
    ff('-i', p, '-map', '0:a', '-map_metadata', '-1', '-af', '%s,volume=%.1fdB,alimiter=limit=0.7:level=false' % (trim, LEVEL - mean),
       '-c:a', 'libmp3lame', '-b:a', '112k', os.path.join(OUT, k + '.mp3'))
    print(k, 'ok')
