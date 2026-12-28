/* 流程:wait(等客人)→ talk(進門寒暄)→ pick(選故事)→ talk(五段,說一段回一段)
        → fork(選結尾)→ talk(結尾、回到家、討論)→ after → talk(道別)→ wait(倒數) */
(function () {
  const $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  const el = function (tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const store = { get: function (k) { try { return JSON.parse(localStorage.getItem('tea.' + k)); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem('tea.' + k, JSON.stringify(v)); } catch (e) {} } };
  const Q = new URLSearchParams(location.search);
  const WAIT = (Q.has('wait') ? +Q.get('wait') : TEA.waitMinutes) * 60000;
  const MAX = { zh: 30, en: 110 }, CPS = { zh: 26, en: 56 };
  const S = { mode: 'wait', lang: 'zh', story: null, guest: '', queue: [], step: null, pages: [], pi: 0, chars: 0, typed: true, auto: false, log: [], done: 0, ending: null, next: 0 };
  const act = { host: null, guest: null, solo: null };

  /* ---------- 語言 ---------- */
  function L(s) { if (!s) return ''; const i = s.indexOf('|'); return i < 0 ? s : S.lang === 'en' ? s.slice(i + 1) : s.slice(0, i); }
  function T(k, v) { return L(TEA.ui[k]).replace(/\{(\w)\}/g, function (_, n) { return v && v[n] != null ? v[n] : _; }); }
  const nameOf = function (id) { return TEA.cast[id].name; };
  function setLang(l) {
    S.lang = l; store.set('lang', l); document.documentElement.lang = l === 'en' ? 'en' : 'zh-Hant';
    $$('[data-t]').forEach(function (e) { e.textContent = T(e.dataset.t); });
    $$('[data-label]').forEach(function (e) { e.setAttribute('aria-label', T(e.dataset.label)); });
    $$('.lang').forEach(function (e) { e.textContent = l === 'en' ? '中文' : 'English'; e.lang = l === 'en' ? 'zh-Hant' : 'en'; });
    lastLeft = null; clock(); murmur(true);
    if (S.mode === 'talk' && S.step) page(0);
    if (S.mode === 'pick') paintPick();
    if (S.mode === 'book') paintBook();
    if (S.mode === 'fork') openFork();
    if (S.mode === 'ask') paintAsk();
    if (S.mode === 'after') paintAfter();
    if (S.mode === 'gallery') galleryMoods();
    fit();
  }

  /* ---------- 劇本 ---------- */
  function split(text) {
    const max = MAX[S.lang];
    if (text.length <= max) return [text];
    const re = S.lang === 'en' ? /[^.!?,;…]*[.!?,;…]+["”’)]*\s*|[^.!?,;…]+$/g : /[^。！？，、；]*[。！？，、；]+[」』]?|[^。！？，、；]+$/g;
    const out = []; let cur = '';
    (text.match(re) || [text]).forEach(function (seg) { if (cur && (cur + seg).trim().length > max) { out.push(cur.trim()); cur = ''; } cur += seg; });
    if (cur.trim()) out.push(cur.trim());
    return out;
  }
  function parse(src, id) {
    const R = {}; let sec, who, ask = null; // ask = 正在讀的那一題的選項
    src.split('\n').forEach(function (raw, i) {
      const s = raw.trim(); if (!s) return;
      if (s[0] === '#' || s[0] === '@') ask = null;
      if (s[0] === '#') { sec = R[s.slice(1).trim()] = { tale: [] }; who = 'tale'; return; }
      if (s[0] === '@') { who = s.slice(1).trim(); sec[who] = []; return; }
      const c = s.split('|');
      if (c[0] === 's') { sec[who].push({ scene: c[1].trim(), sound: (c[2] || '').trim() }); return; }
      if (c[0] === 'q') { if (c[1] === 'end') { ask = null; return; } sec[who].push({ ask: c[1] + '|' + c[2], opts: [] }); ask = sec[who][sec[who].length - 1].opts; return; }
      if (c[0] === 'o') { ask.push({ text: c[1] + '|' + c[2], lines: [] }); return; }
      if (c[0] === 'r') { sec[who].push({ reply: true }); return; }
      if (c[0] === 'k') { sec[who].push({ recall: +c[1] }); return; }
      if (c[0] === 'm') { ask[ask.length - 1].memo = { who: 'a', mood: c[1], text: c[2] + '|' + c[3] }; return; }
      if (c[0] === 'b') { sec[who].push({ amb: c[1].trim() }); return; }
      if (c[0] === 'n') { sec[who].push({ who: 'n', text: c[1] + '|' + (c[2] || c[1]) }); return; }
      if (!/^[ag]$/.test(c[0]) || c.length < 3) { console.warn(id + ' 第 ' + (i + 1) + ' 行看不懂:', s); return; }
      (ask && ask.length ? ask[ask.length - 1].lines : sec[who]).push({ who: c[0], mood: c[1], text: c[2] + '|' + (c[3] || c[2]) });
    });
    return R;
  }
  const part = function (sec, k) { return (sec && sec[k]) || []; };
  const V = parse(TEA.visits, '_visits');
  /* 隨機挑一組,不和上一次重複 */
  function pickOne(prefix) {
    const all = Object.keys(V).filter(function (k) { return k.indexOf(prefix + ' ') === 0 && V[k][S.guest]; });
    const seen = store.get('seen') || {}, k = prefix + '/' + S.guest, id = any(all, seen[k]); seen[k] = id; store.set('seen', seen);
    return part(V[id], S.guest);
  }
  function any(list, not) { const l = list.length > 1 ? list.filter(function (x) { return x !== not; }) : list; return l[Math.floor(Math.random() * l.length)]; }

  /* ---------- 舞台 ---------- */
  const cache = {}, cv = { host: $('#c-host'), guest: $('#c-guest') };
  function actor(id) { return cache[id] || (cache[id] = Live25D.load(id)); }
  const home = function () { const h = new Date().getHours(); return h >= 6 && h < 17 ? 'home' : 'home-dusk'; };
  let vw, vh, dpr;
  /* 用舞台的大小,不用 innerWidth:Android 會把超出畫面的立繪也算進 innerWidth,整頁就縮小歪掉 */
  function resize() { vw = $('#stage').clientWidth; vh = $('#stage').clientHeight; dpr = Math.min(devicePixelRatio || 1, vw < 760 ? 2 : 1.5); Backdrop.size(vw + 24, vh + 24); drawThread(); fit(); }
  /* 電腦版:放不下就把字縮小一點,讓一屏看得完。縮到 LEAST 還放不下,才用滾動條。
     故事列表會一直變長,只縮到 LIST,留大一點的字,用滾的看。
     手機版的大小在 css 裡調,這裡不動。 */
  const LEAST = 0.76, LIST = 0.9;
  function shrink(box, inner, z) {
    const least = inner ? LIST : LEAST;
    const set = function (v) { box.style.setProperty('--z', v); };
    const over = function () { return box.scrollHeight > box.clientHeight + 1 || inner && inner.scrollHeight > inner.clientHeight + 1; };
    set(z); while (z > least && over()) set(z = Math.max(least, Math.round((z - 0.02) * 100) / 100));
    return z;
  }
  let fitBusy = false;
  function fit() {
    if (fitBusy || !['wait', 'pick', 'book', 'gallery', 'after'].includes(S.mode)) return; fitBusy = true;
    if (vw <= 760) $$('#wait,#pick,#after,.g-mood,#book .index,#book article').forEach(function (e) { e.style.removeProperty('--z'); });
    else if (S.mode === 'book') { S.bookZ = 0; // 每個故事用一樣大的字,照最長的那個算
      shrink($('#book .index'), $('#book .list'), 1); let z = 1;
      TEA.stories.forEach(function (st) { if (st.relay) return; fillPage(st); z = shrink($('#book article'), null, z); }); S.bookZ = z; if (S.page) fillPage(S.page);
    } else if (S.mode === 'pick') shrink($('#pick'), $('#pick .list'), 1);
    else shrink($(S.mode === 'gallery' ? '.g-mood' : '#' + S.mode), null, 1);
    fitBusy = false;
  }
  if (document.fonts) { document.fonts.ready.then(function () { fit(); }); document.fonts.addEventListener('loadingdone', function () { fit(); }); }
  let zoom = false;
  function frameOf(slot) {
    const narrow = vw <= 760;
    if (S.mode === 'gallery') {
      const H = zoom ? vh * 2.1 : narrow ? Math.min(vh * (vh < 600 ? 0.36 : vh < 700 ? 0.4 : 0.44), vw * 1.7) : vh * 0.93;
      if (narrow && zoom) { // 手機近看:頭像列和介紹之間,剛好放下半身
        const y = Math.max(vh * 0.11, 68), z = Math.max(vh * 0.6, ($('.g-mood').offsetTop - y) / 0.5);
        return { x: vw / 2, H: z, top: y, W: Math.min(vw, z * 0.84) };
      }
      return { x: narrow ? vw / 2 : vw / 2 - Math.max(0, 60 - (vw - 1280) / 8), H: H, top: zoom ? vh * 0.05 : narrow ? Math.max(vh * 0.11, 68) : vh * 0.045, W: Math.min(vw, H * 0.84) };
    }
    const H = Math.min(vh * 1.5, vw * (narrow ? 1.5 : 0.95)), high = S.mode === 'wait' || S.mode === 'pick' || S.mode === 'after' || S.mode === 'book';
    const off = narrow ? 0.24 : Math.max(0.2, Math.min(0.28, 0.17 + 130 / vw));
    return { x: vw * (slot === 'host' ? 0.5 - off : 0.5 + off), H: H, top: narrow ? (high ? vh * 0.07 : Math.max(vh * 0.1, vh * 0.88 - H)) : vh * 0.095, W: H * 0.76 };
  }
  function paint(slot, a, id) {
    const c = cv[slot], f = frameOf(slot), H = f.H * TEA.cast[id].tall / (a.foot - a.head), w = Math.round(f.W * dpr), h = Math.round(vh * dpr);
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; c.style.width = f.W + 'px'; }
    c.style.left = f.x - f.W / 2 + 'px';
    const g = c.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, f.W, vh);
    a.draw(g, f.W / 2, f.top + f.H - H * a.foot, H); // 鞋底對齊同一條線
  }
  let last = 0;
  function tick(now) {
    const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now;
    Backdrop.tick(dt);
    if (S.mode === 'gallery') { if (act.solo) { act.solo.update(dt); paint('host', act.solo, S.solo); } }
    else {
      if (act.host) { act.host.update(dt); paint('host', act.host, 'ariadne'); }
      if (act.guest) { act.guest.update(dt); paint('guest', act.guest, S.guest); }
    }
    if (mouth > 0 && (mouth -= dt) <= 0) hush();
    type(dt); requestAnimationFrame(tick);
  }
  addEventListener('pointermove', function (e) {
    const x = e.clientX / vw * 2 - 1, y = e.clientY / vh * 2 - 1;
    ['host', 'guest', 'solo'].forEach(function (k) { if (act[k]) act[k].look(x, y); });
  });
  addEventListener('resize', resize);
  function mode(m) { S.mode = document.body.dataset.mode = m; if (m !== 'talk') document.body.classList.remove('bare'); resize(); }
  function light(slot) { ['host', 'guest'].forEach(function (k) { cv[k].classList.toggle('rest', !!slot && slot !== k); }); }
  function hush() { mouth = 0; ['host', 'guest'].forEach(function (k) { if (act[k]) act[k].talking = false; }); }
  function pose(slot, mood) { if (act[slot]) act[slot].expr = mood; }
  /* 嘴巴動多久:跟著句子長度,最長 7 秒。括號裡的動作不算說話。 */
  let mouth = 0;
  function speak(slot, text) {
    const n = text.replace(/（[^）]*）|\([^)]*\)/g, '').trim().length;
    hush(); if (!n || !act[slot]) return;
    mouth = Math.min(7, Math.max(1.4, n * (S.lang === 'en' ? 0.066 : 0.235))); act[slot].talking = true;
  }
  function scene(id, now, sound) {
    Sound.ambient(sound);
    const real = id === 'home' ? home() : id;
    document.body.classList.toggle('tale', id !== 'home');
    return Backdrop.go(real, now);
  }

  /* ---------- 等客人 ---------- */
  function press(box, btn) { box.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b === btn); }); }
  function faceBtn(id) {
    const b = el('button', 'face'), im = el('img'); im.alt = ''; im.src = 'assets/cast/' + id + '/icon.webp?v=' + TEA_V[id];
    b.append(im, nameOf(id)); b.style.setProperty('--c', TEA.cast[id].color); b.dataset.id = id; return b;
  }
  function invite(id) {
    S.invite = id; store.set('guest', id); $$('#wait [data-id]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.id === id); });
    if (id !== 'random') actor(id); lastLeft = null; clock();
  }
  let lastLeft = null;
  function clock() {
    if (!S.invite) return;
    const left = Math.max(0, Math.ceil((S.next - Date.now()) / 1000)), rnd = S.invite === 'random', n = rnd ? '' : nameOf(S.invite);
    if (left === lastLeft) return; lastLeft = left;
    const t = Math.floor(left / 60) + ':' + ('0' + left % 60).slice(-2), b = $('#open');
    b.disabled = left > 0; b.textContent = left ? T('wait', { t: t }) : rnd ? T('peek') : T('open', { n: n });
    $('#status').textContent = left ? T('waiting', { t: t }) : rnd ? T('who') : T('ready', { n: n });
    document.title = (S.mode === 'wait' && !left && document.hidden ? '● ' : '') + T('title');
  }
  setInterval(clock, 500);
  /* 等客人時的獨白和小動作:洗牌後一條一條播,全部播完再洗 */
  let deck = [], mur = null, murT = 0;
  function murmur(same) {
    clearTimeout(murT); if (S.mode !== 'wait') return;
    if (same !== true || !mur) {
      if (!deck.length) deck = part(V.wait, 'tale').filter(function (q) { return q !== mur; }).map(function (q) { return [Math.random(), q]; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; });
      mur = deck.pop(); pose('host', mur.mood); speak('host', L(mur.text));
    }
    const t = L(mur.text), p = $('#murmur'), only = /^[（(][^）)]*[）)]$/.test(t);
    p.textContent = only ? t.slice(1, -1) : t; p.classList.toggle('act', only);
    murT = setTimeout(murmur, TEA.murmurSeconds * 1000);
  }
  function toWait() {
    clearTimeout(autoT); S.queue = []; S.step = null; S.story = null; hush(); light(null); document.body.classList.remove('shift');
    cv.guest.classList.add('away'); scene('home'); mode('wait'); lastLeft = null; clock(); murmur();
  }
  function arrive() {
    if (Date.now() < S.next) return;
    const id = S.guest = S.invite === 'random' ? any(TEA.guests, store.get('last')) : S.invite; store.set('last', id); $('#open').disabled = true;
    Promise.all([actor('ariadne'), actor(id)]).then(function (r) {
      act.guest = r[1]; act.guest.talking = false; pose('guest', 'happy');
      S.log = []; S.done = 0; S.story = S.ending = null;
      cv.guest.classList.remove('away'); mode('talk'); document.body.classList.add('shift');
      S.queue = pickOne('hello').concat({ go: openPick });
      autoT = setTimeout(next, 700);
    });
  }

  /* ---------- 選故事 ---------- */
  const heard = function () { return store.get('heard') || {}; };
  const key = function (st, e) { return st.id + '/' + e.id + '/' + S.guest; };
  const count = function (st) { const H = heard(); return st.endings.filter(function (e) { return H[key(st, e)]; }).length; };
  const hasRecap = function (st) { return count(st) > 0 && /^\s*#\s*recap\s*$/m.test(st.script); };
  const regionOf = function (st) { return TEA.regions[st.region] ? st.region : 'other'; };
  /* 接力故事(relay):每一段固定說給一位朋友,照順序收集,集滿了才有結局。
     tea.relay = { 故事: { n: 收集到第幾段, picks: { 段: 懷疑的選項 } } } */
  const relay = function (st) { return (store.get('relay') || {})[st.id] || { n: 0, picks: {} }; };
  function keep(st, f) { const A = store.get('relay') || {}; A[st.id] = f(relay(st)); store.set('relay', A); }
  const mine = function (st) { return st.chapters.findIndex(function (c) { return c.guest === S.guest; }); };
  const full = function (st) { return relay(st).n >= st.chapters.length; };
  /* 選故事的分組:0 沒聽過、1 還有、2 都聽過、3 接力故事還沒輪到這位客人、4 接力故事輪到他了 */
  function group(st) {
    if (!st.relay) { const n = count(st); return !n ? 0 : n < st.endings.length ? 1 : 2; }
    if (full(st)) return count(st) ? 2 : 1;
    return mine(st) === relay(st).n ? 4 : 3;
  }
  const nextUp = function (st) { return T('relayNext', { n: nameOf(st.chapters[relay(st).n].guest) }); };
  /* 紅線上打了幾個結 = 聽過幾種結尾(接力故事是收集到幾段) */
  function knots(st) {
    const n = st.relay ? relay(st).n : count(st), m = st.relay ? st.chapters.length : st.endings.length, e = el('span', 'knots'); let h = '<svg viewBox="0 0 ' + (m * 18) + ' 16" width="' + m * 18 + '" height="16" aria-hidden="true"><path d="M0 8H' + m * 18 + '"/>';
    for (let i = 0; i < m; i++) h += '<circle cx="' + (i * 18 + 9) + '" cy="8" r="' + (i < n ? 5.5 : 4) + '" class="' + (i < n ? 'on' : '') + '"/>';
    e.innerHTML = h + '</svg>'; e.title = st.relay ? T('relayCount', { a: n, b: m }) : T('heard', { n: nameOf(S.guest), a: n, b: m }); e.setAttribute('role', 'img'); e.setAttribute('aria-label', e.title); return e;
  }
  function openPick() {
    S.step = null; hush(); light(null); mode('pick'); pose('host', 'happy'); S.region = ''; S.sel = null; paintPick();
  }
  function paintPick(focus) {
    /* 分三組:沒聽過、還有結尾、都聽過。同一組照地區排。 */
    const order = Object.keys(TEA.regions), used = order.filter(function (r) { return TEA.stories.some(function (st) { return regionOf(st) === r; }); });
    const chips = $('#pick .chips'), left = chips.scrollLeft; chips.innerHTML = '';
    if (used.length > 1) [''].concat(used).forEach(function (r) {
      const b = el('button', '', r ? L(TEA.regions[r]) : T('all')); b.setAttribute('aria-pressed', S.region === r);
      b.onclick = function () { S.region = r; S.sel = null; paintPick(); }; chips.append(b);
    });
    chips.scrollLeft = left;
    const show = TEA.stories.filter(function (st) { return !S.region || regionOf(st) === S.region; }).sort(function (a, b) { return order.indexOf(regionOf(a)) - order.indexOf(regionOf(b)); });
    const G = [[], [], [], [], []]; show.forEach(function (st) { G[group(st)].push(st); });
    if (!S.sel) S.sel = G[4].concat(G[0], G[1], G[2], G[3])[0];
    const box = $('#pick .list'), top = box.scrollTop; box.innerHTML = '';
    [4, 0, 1, 2, 3].forEach(function (g) { // 輪到這位客人的接力故事放最上面
      const list = G[g]; if (!list.length) return;
      box.append(el('h3', '', T('g' + g, { n: nameOf(S.guest) })));
      list.forEach(function (st) {
        const on = S.sel === st, it = el('div', 'item' + (on ? ' on' : '')), b = el('button', 'row'); b.setAttribute('aria-expanded', on);
        b.append(el('b', '', L(st.title)), el('span', 'place', L(st.place)), knots(st));
        b.onclick = function () { if (S.sel !== st) { S.sel = st; paintPick(true); } }; it.append(b);
        if (on && st.relay) it.append(relayMore(st));
        else if (on) {
          const short = hasRecap(st), go = el('button', 'go', T('tell')), m = el('div', 'more');
          m.append(el('p', '', L(st.blurb))); if (short) m.append(el('p', 'tip', T('short')));
          go.onclick = function () { start(st, short); }; m.append(go);
          if (short) { const f = el('button', 'quiet', T('full')); f.onclick = function () { start(st); }; m.append(f); }
          it.append(m);
        }
        box.append(it);
      });
    });
    fit(); box.scrollTop = focus === true ? top : 0;
    if (focus === true) { const it = $('#pick .item.on'); it.querySelector('.row').focus({ preventScroll: true }); it.scrollIntoView({ block: 'nearest' }); }
    $('#any').hidden = TEA.stories.length < 2;
  }
  function relayMore(st) {
    const m = el('div', 'more'), k = mine(st), n = relay(st).n, done = full(st);
    const btn = function (cls, text, i) { const b = el('button', cls, text); b.onclick = function () { startRelay(st, i); }; m.append(b); };
    m.append(el('p', '', L(st.blurb)), el('p', 'tip', done ? T('relayReady') : k === n ? T('relayCount', { a: n, b: st.chapters.length }) : nextUp(st)));
    if (done) btn('go', T('relayFinal'), -1); else if (k === n) btn('go', T('relayTell', { a: k + 1, x: L(st.chapters[k].title) }), k);
    if (k < n) btn('quiet', T('relayAgain', { x: L(st.chapters[k].title) }), k);
    return m;
  }
  /* i = 第幾段(從 0 開始),-1 = 結局 */
  function startRelay(st, i) {
    const R = begin(st), g = S.guest; S.chapter = i;
    if (i >= 0) { S.done = i; S.queue = part(R[i + 1], 'tale').concat({ knot: i + 1 }, { go: openAfter }); }
    else {
      const e = S.R['end ' + st.endings[0].id]; S.done = st.chapters.length; S.ending = st.endings[0]; S.queue = part(R.final, 'tale');
      st.chapters.forEach(function (c) { S.queue = S.queue.concat(part(c.guest === g ? R.yours : R.notes, c.guest)); }); // 在場的這位自己說,其他人的由 Ariadne 轉述
      S.queue = S.queue.concat(part(e, 'tale'), part(e, 'after'), part(e, g), { go: openAfter });
    }
    mode('talk'); next();
  }
  /* Ariadne 會先挑這位客人沒聽過的,再來是還有結尾沒聽的 */
  $('#any').onclick = function () {
    const p = [0, 1, 2].map(function (g) { return TEA.stories.filter(function (st) { return group(st) % 4 === g; }); }).find(function (x) { return x.length; });
    const st = any(p); if (st.relay) startRelay(st, full(st) ? -1 : mine(st)); else start(st, hasRecap(st));
  };

  /* ---------- 故事集 ---------- */
  function openBook() { $('#book').classList.remove('reading'); hush(); clearTimeout(murT); if (!S.page) S.page = TEA.stories[0]; mode('book'); pose('host', 'idle'); paintBook(); fit(); }
  function paintBook(turn) {
    const box = $('#book .list'), top = box.scrollTop, st = S.page; box.innerHTML = '';
    $('#book .count').textContent = T('count', { n: TEA.stories.length });
    Object.keys(TEA.regions).forEach(function (r) {
      const list = TEA.stories.filter(function (x) { return regionOf(x) === r; }); if (!list.length) return;
      box.append(el('h3', '', L(TEA.regions[r])));
      list.forEach(function (x) {
        const b = el('button', 'entry', L(x.title)); if (x === st) b.setAttribute('aria-current', 'page');
        b.onclick = function () { S.page = x; $('#book').classList.add('reading'); paintBook(true); }; box.append(b);
      });
    });
    box.scrollTop = top; fillPage(st);
    if (turn && vw > 760) $('#book [aria-current]').focus({ preventScroll: true });
  }
  function fillPage(st) {
    const art = $('#book article'), H = heard(), told = st.endings.some(function (e) { return TEA.guests.some(function (g) { return H[st.id + '/' + e.id + '/' + g]; }); });
    const info = st.veil && !told ? st.veil : st; let again = null; art.innerHTML = ''; // veil = 聽過結局以前先顯示的介紹,免得破梗
    art.append(el('h2', '', L(st.title)), el('p', 'place', L(st.place)), el('h3', '', T('origin2')), el('p', '', L(info.origin)), el('h3', '', T('history')), el('p', '', L(info.history)), el('h3', '', T('ends')));
    const ul = el('ul');
    st.endings.forEach(function (e) {
      const li = el('li'), who = TEA.guests.filter(function (g) { return H[st.id + '/' + e.id + '/' + g]; }), w = el('span', 'who');
      li.append(el('b', '', L(e.title)), el('span', 'src', T('from', { s: L(e.source) })));
      who.forEach(function (g) { const im = el('img'); im.src = 'assets/cast/' + g + '/icon.webp?v=' + TEA_V[g]; im.alt = im.title = nameOf(g); w.append(im); });
      if (!who.length) { w.textContent = T('noone'); w.classList.add('none'); } li.append(w); ul.append(li);
    });
    if (st.relay) { ul.className = 'relay'; const o = relay(st), m = st.chapters.length; art.querySelector('h3:last-of-type').textContent = (st.heading ? L(st.heading) : T('relayParts')).replace('{a}', Math.min(o.n, m)).replace('{b}', m);
      st.chapters.slice().reverse().forEach(function (c, k) {
        const i = m - 1 - k, on = i < o.n, li = el('li', on ? '' : 'off'), w = el('span', 'who'), im = el('img'); im.src = 'assets/cast/' + c.guest + '/icon.webp?v=' + TEA_V[c.guest]; im.alt = im.title = nameOf(c.guest); w.append(im);
        li.append(el('b', '', L(c.title)), el('span', 'src', on ? L(c.clue) + (o.picks[i] ? T('suspect', { x: L(o.picks[i]) }) : '') : i === o.n ? nextUp(st) : T('unheard')), w); ul.prepend(li);
      });
      const end = ul.lastChild, fresh = !!end.querySelector('.none'); if (fresh && !full(st)) end.remove(); else if (fresh) end.querySelector('.src').textContent = T('relayReady');
      if (!fresh && o.n) again = againBox(st);
    }
    const up = el('button', 'quiet up', T('index')); up.onclick = function () { $('#book').classList.remove('reading'); };
    art.append(ul); if (again) art.append(again); art.append(up); art.scrollTop = 0;
    if (vw > 760 && S.bookZ) { if (st.relay && S.page === st) shrink(art, null, S.bookZ); else art.style.setProperty('--z', S.bookZ); }
  }
  /* 聽過結局以後,可以把六段的進度和選擇清掉,從頭收集。聽過結局的紀錄會留著 */
  function againBox(st) {
    const box = el('div', 'again'), ask = el('button', 'quiet', T('relayAnew'));
    ask.onclick = function () {
      const yes = el('button', 'go', T('relayYes')), no = el('button', 'quiet', T('relayNo')); box.innerHTML = '';
      yes.onclick = function () { keep(st, function () { return { n: 0, picks: {} }; }); fillPage(st); };
      no.onclick = function () { box.replaceWith(againBox(st)); };
      box.append(el('p', '', T('relaySure')), yes, no); box.scrollIntoView({ block: 'nearest' }); no.focus({ preventScroll: true });
    };
    box.append(ask); return box;
  }
  function begin(st) {
    S.story = st; S.done = 0; S.ending = S.pick = S.chapter = null; S.R = parse(st.script, st.id);
    (st.script.match(/^\s*s\|[\w-]+/gm) || []).forEach(function (x) { const id = x.split('|')[1]; Backdrop.preload(id === 'home' ? home() : id); });
    return S.R;
  }
  function start(st, short) {
    const R = begin(st), g = S.guest;
    if (short) {
      const tale = part(R.recap, 'tale'), n = st.parts.length; S.queue = [];
      tale.forEach(function (q, i) { S.queue.push(q); // 紅線跟著提要一起往前走
        const k = Math.floor((i + 1) * n / tale.length); if (k > Math.floor(i * n / tale.length)) S.queue.push({ knot: k }); });
      S.queue = S.queue.concat(part(R.recap, g));
    } else S.queue = part(R.open, 'tale').concat(part(R.open, g));
    if (!short) st.parts.forEach(function (_, i) { const sec = R[i + 1]; S.queue = S.queue.concat(part(sec, 'tale'), part(sec, g), part(sec, 'then'), { knot: i + 1 }); });
    S.queue = S.queue.concat({ scene: 'home' }, part(R.fork, 'tale'), { go: openFork });
    mode('talk'); next();
  }

  /* ---------- 對話 ---------- */
  let autoT = 0;
  function next() {
    clearTimeout(autoT);
    const q = S.queue.shift(); if (!q) return;
    if (q.go) return q.go();
    if (q.knot) { S.done = q.knot; drawThread(); return next(); }
    if (q.ask) return openAsk(q);
    if (q.reply) { S.queue = (S.pick ? S.pick.lines : []).concat(S.queue); return next(); }
    if (q.recall) { // 接力故事:玩家在第幾段選了什麼,結局就說那個選項的 m
      const o = [].concat.apply([], S.R[q.recall].tale.map(function (x) { return x.opts || []; })), p = relay(S.story).picks[q.recall - 1];
      S.queue.unshift((o.find(function (x) { return x.text === p; }) || o[0]).memo); return next();
    }
    if (q.amb) { Sound.ambient(q.amb); return next(); }
    if (q.scene) {
      const ms = scene(q.scene, false, q.sound); if (!ms) return next();
      S.step = null; hush(); light(null); document.body.classList.add('shift'); autoT = setTimeout(next, ms); return;
    }
    document.body.classList.remove('shift');
    S.step = q; S.log.push(q);
    const box = $('#talk'), id = q.who === 'a' ? 'ariadne' : S.guest, slot = q.who === 'a' ? 'host' : 'guest';
    box.className = q.who === 'n' ? 'note' : ''; box.style.setProperty('--c', TEA.cast[id].color);
    box.querySelector('.name').textContent = q.who === 'n' ? '' : nameOf(id);
    if (q.who === 'n') light(null);
    else { pose(slot, q.mood); light(slot); }
    page(0);
  }
  function page(i) {
    clearTimeout(autoT); hush();
    S.pages = split(L(S.step.text)); S.pi = i; S.chars = 0; S.typed = false;
    if (S.step.who !== 'n') speak(S.step.who === 'a' ? 'host' : 'guest', S.pages[i]);
    render();
  }
  function render() {
    const t = S.pages[S.pi], n = Math.floor(S.chars), p = $('.line'); p.textContent = t.slice(0, n);
    if (n < t.length) p.append(el('u', '', t.slice(n)));
  }
  function type(dt) {
    if (S.mode !== 'talk' || !S.step || S.typed) return;
    const before = Math.floor(S.chars), t = S.pages[S.pi];
    S.chars += dt * CPS[S.lang] * (/[。，！？…,.]/.test(t[before - 1] || '') ? 0.35 : 1);
    if (S.chars >= t.length) finish(); else if (Math.floor(S.chars) !== before) render();
  }
  function finish() {
    const t = S.pages[S.pi]; S.chars = t.length; S.typed = true; render();
    if (S.auto) autoT = setTimeout(forward, 900 + Math.max(mouth * 1000, t.length * (S.lang === 'en' ? 36 : 85)));
  }
  function forward() { if (S.pi + 1 < S.pages.length) page(S.pi + 1); else next(); }
  function advance() {
    if (document.body.classList.contains('bare')) return bare();
    if (S.mode !== 'talk' || !S.step || document.body.classList.contains('shift')) return;
    if (!S.typed) finish(); else forward();
  }

  /* 線:說完一段打一個結,最後分成幾股 */
  function drawThread() {
    const svg = $('#thread'), st = S.story; svg.innerHTML = ''; if (!st || S.mode !== 'talk') return;
    const w = svg.clientWidth, y = 41, n = st.parts.length, end = w * 0.82, X = function (i) { return end * i / n; }, m = st.endings.length, dim = '#80512f';
    let h = '<path d="M0 ' + y + 'H' + end + '" stroke="' + dim + '" stroke-width="3"/>';
    st.endings.forEach(function (e, i) {
      const yy = y - (m - 1 - i) * 15, on = S.ending === e, c = end + w * 0.07;
      h += '<path fill="none" d="M' + end + ' ' + y + 'C' + c + ' ' + y + ' ' + c + ' ' + yy + ' ' + w + ' ' + yy + '" stroke="' + (on ? '#a02d2b' : dim) + '" stroke-width="' + (on ? 4 : 2) + '"/>';
    });
    h += '<path d="M0 ' + y + 'H' + X(S.done) + '" stroke="#a02d2b" stroke-width="4"/>';
    for (let i = 1; i <= n; i++) h += '<circle cx="' + X(i) + '" cy="' + y + '" r="' + (i <= S.done ? 7.5 : 4.5) + '" fill="' + (i <= S.done ? '#a02d2b' : dim) + '"/>';
    svg.innerHTML = h;
  }

  /* ---------- 猜答案 ----------
     選了以後先記著,演到劇本裡的 r 那一行,才說這個選項的反應 */
  function openAsk(q) { S.asked = q; S.step = null; hush(); light(null); mode('ask'); paintAsk(); }
  function paintAsk() {
    const q = S.asked, box = $('#ask .opts'); box.innerHTML = ''; $('#ask h2').textContent = L(q.ask);
    q.opts.forEach(function (o, i) {
      const b = el('button'); b.append(el('b', '', L(o.text)));
      b.onclick = function () { S.pick = o; if (S.chapter >= 0 && S.story.relay) S.guess = o.text; S.log.push({ who: 'n', text: T2('guessed', o.text) }); mode('talk'); next(); }; box.append(b);
    });
  }
  function T2(k, s) { const u = TEA.ui[k].split('|'), t = s.split('|'); return u[0].replace('{x}', t[0]) + '|' + u[1].replace('{x}', t[1]); }

  /* ---------- 結尾 ---------- */
  function openFork() {
    S.step = null; hush(); light(null); mode('fork'); pose('host', 'happy');
    const box = $('#fork .opts'), H = heard(), svg = $('#fork svg'); box.innerHTML = '';
    S.story.endings.forEach(function (e, i) {
      const b = el('button'); if (H[key(S.story, e)]) b.append(el('em', '', T('told')));
      b.append(el('b', '', L(e.title)), el('span', '', L(e.hint)));
      const hot = function (v) { return function () { if (svg.children[i]) svg.children[i].classList.toggle('hot', v); }; };
      b.onmouseenter = b.onfocus = hot(true); b.onmouseleave = b.onblur = hot(false);
      b.onclick = function () { tell(e); }; box.append(b);
    });
    const W = svg.clientWidth, mid = box.clientHeight / 2;
    svg.innerHTML = [].map.call(box.children, function (b) {
      const y = b.offsetTop + b.offsetHeight / 2;
      return '<path d="M-60 ' + mid + 'H0C' + W * 0.6 + ' ' + mid + ' ' + W * 0.4 + ' ' + y + ' ' + W + ' ' + y + '"/>';
    }).join('');
  }
  function tell(e) {
    S.ending = e; pose('guest', 'idle'); S.done = S.story.parts.length; const sec = S.R['end ' + e.id];
    S.queue = part(sec, 'tale').concat({ scene: 'home' }, part(sec, 'after'), part(sec, S.guest), { go: openAfter });
    mode('talk'); next();
  }
  const headline = function (t) { const h = L(S.story.title); return h + (S.lang === 'en' ? (/[?!]$/.test(h) ? ' ' : ': ') : '：') + L(t); };
  function paintAfter() {
    if (S.story.relay && S.chapter >= 0) {
      const c = S.story.chapters[S.chapter], a = $('#after .acts'), bye = el('button', 'go', T('bye', { n: nameOf(S.guest) })); bye.onclick = farewell; a.innerHTML = '';
      $('#after h2').textContent = headline(c.title); $('#after .src').textContent = T('relayKept');
      a.append(el('p', 'src', full(S.story) ? T('relayReady') : nextUp(S.story)), bye); return;
    }
    $('#after h2').textContent = headline(S.ending.title);
    $('#after .src').textContent = T('from', { s: L(S.ending.source) });
    const a = $('#after .acts'); a.innerHTML = '';
    const bye = el('button', 'go', T('bye', { n: nameOf(S.guest) })); bye.onclick = farewell;
    a.append(el('p', 'src', T(S.story.relay ? 'relayHint' : 'later'))); a.append(bye);
  }
  function rest() { S.next = Date.now() + WAIT; store.set('next', S.next); }
  function remember() {
    if (S.story.relay && S.chapter >= 0) { keep(S.story, function (o) { if (S.guess) o.picks[S.chapter] = S.guess; o.n = Math.max(o.n, S.chapter + 1); return o; }); S.guess = null; return rest(); }
    const H = heard(); H[key(S.story, S.ending)] = 1; store.set('heard', H); rest();
  }
  function openAfter() {
    S.step = null; hush(); light(null); remember();
    mode('after'); paintAfter();
  }
  function farewell() {
    S.queue = pickOne('bye').concat({ go: function () { rest(); toWait(); } }); S.story = null; mode('talk'); next();
  }

  /* ---------- 右上角 ---------- */
  function bare() { const v = document.body.classList.toggle('bare'); $('#t-hide').setAttribute('aria-pressed', v); }
  $('#advance').onclick = advance;
  $('#t-hide').onclick = bare;
  $('#t-leave').onclick = function () { if (S.story && S.ending) remember(); toWait(); }; // 結尾已經開始說,就算說過一次
  $$('.lang').forEach(function (b) { b.onclick = function () { setLang(S.lang === 'en' ? 'zh' : 'en'); }; });
  ['music', 'ambient'].forEach(function (k) {
    const r = $('#sound [data-kind=' + k + ']'), v = (store.get('volume') || {})[k]; if (v != null) Sound.volume(k, v);
    r.value = Sound.volume(k); r.oninput = function () { Sound.volume(k, +r.value); const o = store.get('volume') || {}; o[k] = +r.value; store.set('volume', o); };
  });
  $$('.snd').forEach(function (b) { b.onclick = function () { $('#sound').showModal(); }; });
  $('#t-auto').onclick = function () {
    S.auto = !S.auto; this.setAttribute('aria-pressed', S.auto);
    if (S.mode !== 'talk' || !S.step) return; clearTimeout(autoT); if (S.auto && S.typed) forward();
  };
  $('#t-log').onclick = function () {
    if (S.step) clearTimeout(autoT);
    const d = $('#log'), b = d.querySelector('div'); b.innerHTML = '';
    S.log.forEach(function (q) {
      const p = el('p'), id = q.who === 'a' ? 'ariadne' : S.guest, n = el('b', '', q.who === 'n' ? '' : nameOf(id));
      n.style.setProperty('--c', TEA.cast[id].color); p.append(n, L(q.text)); b.append(p);
    });
    d.showModal(); b.scrollTop = b.scrollHeight;
  };
  $('#log').addEventListener('close', function () { if (S.auto && S.mode === 'talk' && S.step && S.typed) autoT = setTimeout(forward, 900); });
  addEventListener('keydown', function (e) {
    if ($('#log').open || $('#sound').open) return;
    if (e.key === 'Escape' && S.mode === 'gallery') return closeGallery();
    if (e.key === 'Escape' && S.mode === 'book') return toWait();
    if (S.mode !== 'talk' || (e.target.tagName === 'BUTTON' && e.target.id !== 'advance')) return;
    if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') { e.preventDefault(); if (!e.repeat) advance(); }
  });

  /* ---------- 看立繪 ---------- */
  function openGallery() {
    const box = $('.g-cast');
    if (!box.children.length) ['ariadne'].concat(TEA.guests).forEach(function (id) { const b = faceBtn(id); b.onclick = function () { show(id); }; box.append(b); });
    hush(); mode('gallery'); show(TEA.cast[S.invite] ? S.invite : S.guest || 'ariadne');
  }
  function closeGallery() { if (act.solo) { act.solo.talking = false; } act.solo = null; toWait(); }
  function show(id) {
    S.solo = id; press($('.g-cast'), $('.g-cast [data-id=' + id + ']'));
    actor(id).then(function (a) {
      if (S.solo !== id || S.mode !== 'gallery') return;
      if (act.solo && act.solo !== a) act.solo.talking = false;
      act.solo = a; a.expr = 'idle'; galleryMoods();
    });
  }
  function galleryMoods() {
    const a = act.solo, box = $('.g-mood'); box.innerHTML = ''; if (!a) return;
    const btn = function (label, on, f) { const b = el('button', '', label); if (on != null) b.setAttribute('aria-pressed', on); b.onclick = f; box.append(b); return b; };
    const id = S.solo, p = TEA.profile[id], card = el('div', 'g-info'), dl = el('dl');
    card.style.setProperty('--c', TEA.cast[id].color);
    card.append(el('h2', '', nameOf(id)), el('span', 'age', T('age', { n: p.age })));
    [['role', p.role], ['origin', p.from]].forEach(function (x) { dl.append(el('dt', '', T(x[0])), el('dd', '', L(x[1]))); });
    card.append(dl, el('p', '', L(p.about))); box.append(card, el('hr'));
    box.append(el('h3', '', T('mood')));
    a.moods().forEach(function (m) { btn(L(TEA.moods[m]), a.expr === m, function () { a.expr = m; galleryMoods(); }); });
    box.append(el('hr'));
    btn(T('talk'), a.talking, function () { a.talking = !a.talking; galleryMoods(); });
    btn(T('near'), zoom, function () { zoom = !zoom; galleryMoods(); });
    btn(T('back'), null, closeGallery).className = 'back';
  }

  /* ---------- 開始 ---------- */
  resize(); scene('home', true);
  TEA.guests.forEach(function (id) { const b = faceBtn(id); b.onclick = function () { invite(id); }; $('#guests').append(b); });
  $('#random').onclick = function () { invite('random'); };
  S.next = Math.min(store.get('next') || 0, Date.now() + WAIT);
  const want = Q.get('guest') || store.get('guest');
  invite(TEA.guests.includes(want) ? want : 'random');
  setLang(Q.get('lang') || store.get('lang') || (/^zh/i.test(navigator.language || 'zh') ? 'zh' : 'en'));
  $('#open').onclick = arrive; $('#to-gallery').onclick = openGallery; $('#to-book').onclick = openBook; $('#book-back').onclick = toWait;
  actor('ariadne').then(function (a) { act.host = a; murmur(); });
  requestAnimationFrame(tick);
})();
