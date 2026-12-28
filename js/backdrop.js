/* 背景與漣漪轉場。用 2D canvas 畫,直接雙擊 index.html 也能跑。 */
(function () {
  const cv = document.getElementById('bg'), g = cv.getContext('2d'), cache = {};
  const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LEN = 1.9;                       // 一次轉場幾秒
  let W = 0, H = 0, cur = null, old = null, t = 1, want = '', dirty = true;

  function load(id) {
    return cache[id] || (cache[id] = new Promise(function (ok) {
      const im = new Image();
      im.onload = function () { ok(im); };
      im.onerror = function () { console.warn('找不到場景:', id); ok(null); };
      im.src = 'assets/scenes/' + id + '.webp?v=' + TEA_V.scenes;
    }));
  }
  function put(im, s, cx, cy) {
    const k = Math.max(W / im.naturalWidth, H / im.naturalHeight) * 1.03, w = im.naturalWidth * k, h = im.naturalHeight * k;
    const x = (W - w) / 2, y = (H - h) * 0.42;
    g.drawImage(im, cx + (x - cx) * s, cy + (y - cy) * s, w * s, h * s);
  }
  function ring(im, a, b, s, cx, cy) {
    g.save(); g.beginPath(); g.arc(cx, cy, b, 0, 7); if (a > 0) g.arc(cx, cy, a, 0, 7, true);
    g.clip(); put(im, s, cx, cy); g.restore();
  }
  function draw() {
    if (!cur) return;
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (t >= 1 || !old) return put(cur, 1, W / 2, H / 2);
    if (calm) { put(old, 1, 0, 0); g.globalAlpha = t; put(cur, 1, 0, 0); g.globalAlpha = 1; return; }
    const cx = W / 2, cy = H * 0.62, far = Math.hypot(W, H) * 0.62, band = Math.max(W, H) * 0.2;
    const e = t * t * (3 - 2 * t), R = e * (far + band * 2) - band * 0.4;
    put(old, 1, cx, cy);
    if (R > 0) ring(cur, 0, R, 1, cx, cy);
    const N = 26, step = band * 2 / N;
    for (let i = 0; i < N; i++) {
      const a = R - band + i * step, b = a + step + 1, q = (i + 0.5) / N * 2 - 1;
      if (b <= 0) continue;
      const s = 1 + Math.sin(q * 9.4 - t * 6) * 0.055 * (1 - q * q);
      ring(q < 0 ? cur : old, Math.max(0, a), b, s, cx, cy);
    }
  }
  window.Backdrop = {
    preload: load,
    size: function (w, h) { W = cv.width = Math.round(w); H = cv.height = Math.round(h); dirty = true; },
    /* 換場景。回傳要等幾毫秒才適合接下一句。 */
    go: function (id, now) {
      if (want === id) return 0;
      want = id;
      load(id).then(function (im) { if (want !== id || !im) return; old = now ? null : cur; cur = im; t = old ? 0 : 1; dirty = true; });
      return now ? 0 : LEN * 680;
    },
    tick: function (dt) {
      if (t < 1) { t = Math.min(1, t + dt / LEN); cv.style.filter = 'blur(' + (1.2 + Math.sin(Math.PI * t) * 7).toFixed(1) + 'px)'; dirty = true; if (t >= 1) old = null; }
      if (dirty) { draw(); dirty = false; }
    }
  };
})();
