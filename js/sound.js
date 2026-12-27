/* 背景音樂和場景音。瀏覽器規定要先點一下畫面才能出聲,所以第一次點擊後才開始播。
   音量倍率在 js/config.js 的 sounds。 */
(function () {
  const C = TEA.sounds, STEP = 60, FADE = 1.6;   // FADE = 淡入淡出幾秒
  const vol = { music: 60, ambient: 60 };
  let awake = false, now = null;
  const tracks = {};

  function make(id) {
    const c = C[id], n = c.overlap ? 2 : 1, els = [];
    for (let i = 0; i < n; i++) { const a = new Audio('assets/sounds/' + id + '.mp3'); a.preload = 'auto'; a.loop = !c.overlap; els.push(a); }
    return { c: c, els: els, i: 0, gain: 0, goal: 0 };
  }
  function play(a) { const p = a.play(); if (p && p.catch) p.catch(function () {}); }
  function stop(t) { t.els.forEach(function (a) { a.pause(); }); }
  function step() {
    if (!awake || document.hidden) return;
    for (const id in tracks) {
      const t = tracks[id], kind = id === 'bgm' ? 'music' : 'ambient', d = STEP / 1000 / FADE;
      t.gain += Math.max(-d, Math.min(d, t.goal - t.gain));
      const v = Math.min(1, t.gain * t.c.volume * vol[kind] / 60);
      if (v < 0.002) { stop(t); if (!t.goal) t.els.forEach(function (a) { if (a.currentTime) a.currentTime = 0; }); continue; }
      const a = t.els[t.i]; if (a.paused && !a.ended) play(a);
      const o = t.c.overlap;
      if (!o) { a.volume = v; continue; }
      /* 場景音:快播完時,另一份從頭淡入,接起來沒有縫 */
      t.els.forEach(function (e) { const len = e.duration || 1e9; e.volume = Math.max(0, Math.min(1, v * Math.min(1, (e.currentTime + 0.05) / o, (len - e.currentTime) / o))); });
      if (a.duration && a.duration - a.currentTime < o) { t.i ^= 1; const b = t.els[t.i]; b.currentTime = 0; b.volume = 0; play(b); }
    }
  }
  function mix() {
    if (!tracks.bgm) tracks.bgm = make('bgm');
    tracks.bgm.goal = now ? C.duck : 1;
    if (now && !tracks[now]) tracks[now] = make(now);
    for (const id in tracks) if (id !== 'bgm') tracks[id].goal = id === now ? 1 : 0;
  }
  function wake() { if (awake) return; awake = true; mix(); step(); setInterval(step, STEP); removeEventListener('pointerup', wake); removeEventListener('keydown', wake); }
  addEventListener('pointerup', wake); addEventListener('keydown', wake);
  document.addEventListener('visibilitychange', function () { if (document.hidden) for (const id in tracks) stop(tracks[id]); });

  window.Sound = {
    /* 換場景音;不給名字就是停掉 */
    ambient: function (id) { now = id && C[id] ? id : null; if (awake) mix(); },
    volume: function (kind, v) { if (v != null) { vol[kind] = v; } return vol[kind]; },
    tracks: tracks
  };
})();
