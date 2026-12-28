/* 2.5D 立繪播放器。由 2.5D 工具匯出的 live25d_runtime.js 改寫:
   - 圖層已裁邊,用 box 記位置(tools/build_assets.py 產生)
   - 不用 fetch / ES module,直接雙擊 index.html 也能跑
   - 飄動幅度跟著顯示大小縮放 */
(function () {
  const REF_H = 900; // model.json 的參數是在約 900px 高的預覽裡調的
  const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function loadImg(src) {
    return new Promise(function (ok) {
      const im = new Image();
      im.onload = function () { ok(im); };
      im.onerror = function () { console.warn('圖片讀不到:', src); ok(null); };
      im.src = src;
    });
  }

  class Live25D {
    constructor(model, base) {
      this.m = model; this.base = base; this.p = model.physics;
      /* 頭頂和鞋底在畫布上的位置(0～1),用來對齊身高 */
      const all = [].concat.apply([], model.layers.map(function (l) { return l.face ? [l.face.idle] : [l]; }));
      this.head = Math.min.apply(null, all.map(function (e) { return e.box[1]; }));
      const b = model.layers.find(function (l) { return l.id === 'torso'; }).box; this.foot = b[1] + b[3];
      this.t = Math.random() * 9; this.mx = this.my = this.tx = this.ty = 0;
      this.expr = 'idle'; this.talking = false; this.mouth = false; this.talkT = 0;
      this.closed = false; this.blinkT = 1 + Math.random() * 3; this.again = false;
    }
    static load(id) {
      const m = window.TEA_MODELS[id], base = 'assets/cast/' + id + '/';
      const c = new Live25D(m, base), jobs = [];
      m.layers.forEach(function (l) {
        (l.face ? Object.values(l.face) : [l]).forEach(function (e) {
          jobs.push(loadImg(base + e.src + '?v=' + TEA_V[id]).then(function (im) { e.im = im; }));
        });
      });
      return Promise.all(jobs).then(function () { return c; });
    }
    moods() {
      const f = this.m.layers.find(function (l) { return l.face; }).face;
      return Object.keys(f).filter(function (k) { return k !== 'blink' && !/_talk$/.test(k); });
    }
    look(x, y) { if (!calm) { this.tx = x; this.ty = y; } }
    update(dt) {
      const p = this.p;
      this.t += dt * (calm ? 0.25 : 1);
      const k = Math.min(1, dt * 7);
      this.mx += (this.tx - this.mx) * k; this.my += (this.ty - this.my) * k;
      this.blinkT -= dt;
      if (this.blinkT <= 0) {
        if (this.closed) {
          this.closed = false;
          this.blinkT = this.again ? 0.11 : p.blinkInterval * (0.65 + Math.random() * 0.7);
        } else {
          this.closed = true; this.blinkT = p.blinkDuration / 1000;
          this.again = !this.again && p.blinkDouble && Math.random() < 0.24;
        }
      }
      if (this.talking) {
        this.talkT -= dt;
        if (this.talkT <= 0) {
          this.mouth = !this.mouth;
          const b = p.talkInterval / 1000, r = p.talkRandom / 100;
          this.talkT = b * (1 + (Math.random() * 2 - 1) * 0.45 * r) + (!this.mouth && Math.random() < 0.25 * r ? b * 1.4 : 0);
        }
      } else this.mouth = false;
    }
    face(f) {
      return (this.closed && f.blink) || (this.mouth && (f[this.expr + '_talk'] || f.idle_talk)) || f[this.expr] || f.idle;
    }
    /* cx = 中線, top = 頭頂畫布上緣, H = 整個角色的高度(px) */
    draw(ctx, cx, top, H) {
      const p = this.p, u = H / REF_H, par = p.parallax * u, tas = p.tasselSway * u;
      const breath = Math.sin(this.t * 2.1 * p.breathSpeed) * p.breathAmp / 100;
      const wind = this.t * 2.4 * p.windSpeed;
      for (let i = this.m.layers.length - 1; i >= 0; i--) {
        const l = this.m.layers[i], e = l.face ? this.face(l.face) : l;
        if (!e || !e.im || !e.box) continue;
        const h = H * l.scale, w = h * this.m.w / this.m.h;
        const x0 = cx - w / 2 + l.offsetX * u, y0 = top + (H - h) / 2 + l.offsetY * u;
        const bx = e.box[0] * w, by = e.box[1] * h, bw = e.box[2] * w, bh = e.box[3] * h;
        const pm = l.parallaxMul, ph = l.phase || 0, lift = this.my * par * 0.45 * pm - breath * h * 0.35;
        ctx.globalAlpha = l.opacity == null ? 1 : l.opacity;
        if (l.physicsMode === 'rigid') {
          const pin = h * (l.pinY || 20) / 100;
          ctx.save();
          ctx.translate(x0 + w / 2 + this.mx * par * pm, y0 + pin + lift);
          ctx.rotate(Math.sin(wind + ph) * 0.018 * l.swayMul);
          ctx.drawImage(e.im, bx - w / 2, by - pin, bw, bh);
          ctx.restore();
          continue;
        }
        const N = Math.max(8, Math.ceil(36 * e.box[3])), ih = e.im.naturalHeight, iw = e.im.naturalWidth;
        for (let s = 0; s < N; s++) {
          const a = s / N, b = (s + 1) / N, v = e.box[1] + (a + b) / 2 * e.box[3];
          let dx = 0, dy = 0, sx = 1;
          if (l.physicsMode === 'capePinBottom') {
            const st = 1 - (l.pinBottom || 18) / 100, k = v >= st ? 0 : Math.pow(1 - v / st, 1.35);
            dx = this.mx * par * pm * k; dy = lift * k;
            sx = 1 + Math.sin(wind + v * 4.5 + ph) * p.capeFlutter * 0.0022 * l.swayMul * k + breath * 0.35 * k;
          } else if (l.physicsMode === 'hangingTail') {
            const pin = (l.pinY || 38) / 100;
            dx = this.mx * par * pm; dy = lift;
            if (v > pin) { const q = (v - pin) / Math.max(0.05, 1 - pin); dx += Math.sin(wind * 1.15 - q * 3.2 + ph) * tas * q * q * l.swayMul; }
          } else {
            const pin = (l.pinY || 24) / 100, f = this.mx * par * 0.55;
            dy = this.my * par * 0.45 * 0.55 - breath * h * 0.35;
            if (v <= pin) { dx = f; sx = 0.992; }
            else { const q = (v - pin) / Math.max(0.05, 1 - pin); dx = f * (1 - q) + this.mx * par * pm * q + Math.sin(wind * 0.95 - q * 3.8 + ph) * tas * 0.85 * q * q * l.swayMul; }
          }
          ctx.drawImage(e.im, 0, a * ih, iw, (b - a) * ih,
            x0 + w / 2 + (bx - w / 2) * sx + dx, y0 + by + a * bh + dy, bw * sx, (b - a) * bh + 0.8);
        }
      }
      ctx.globalAlpha = 1;
    }
  }
  window.Live25D = Live25D;
})();
