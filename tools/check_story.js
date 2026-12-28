/* 檢查劇本。在 tea-stories 資料夾執行:  node tools/check_story.js [故事檔名...]
   ✗ = 一定要改    △ = 建議看一下 */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..') + path.sep;
global.window = global;
const run = f => (0, eval)(fs.readFileSync(R + f, 'utf8'));
run('assets/models.js'); run('js/config.js');
const scenes = new Set(fs.readdirSync(R + 'assets/scenes').map(f => f.replace('.webp', '')));
const files = process.argv.slice(2).length ? process.argv.slice(2).map(f => path.basename(f)) : fs.readdirSync(R + 'stories').filter(f => f.endsWith('.js'));
/* 句數範圍:[最少, 最多] */
const N = { open: [2, 3], openG: [2, 4], recap: [5, 8], recapG: [1, 3], tale: [6, 8], reply: [2, 4], fork: [2, 3], end: [6, 9], after: [2, 4], talk: [6, 9], hello: [3, 4], bye: [2, 3], wait: [25, 40] };
const BAD = /很久|很輕|很穩(?!定)|停頓|嘀咕|咱們|信息|質量|立馬|（(笑|愣|嘆氣|臉紅|沉默|想了想|頓了頓)[^）]*）|。{2}|\.{3}/;
/* 這些「說，」不是在帶對白 */
const SAY_OK = /(這樣|老實|快|點|沒有?|都沒|不用|不|自己)(說|問)|說了，|(對|朝)[^，]{1,6}喊，/g;
let err = 0, warn = 0;
const E = (f, l, m) => { err++; console.log(`✗ ${f}${l ? ':' + l : ''}  ${m}`); }, W = (f, l, m) => { warn++; console.log(`△ ${f}${l ? ':' + l : ''}  ${m}`); };
const isSound = k => k !== 'bgm' && !!TEA.sounds[k] && fs.existsSync(R + 'assets/sounds/' + k + '.mp3');
const faces = id => TEA_MODELS[id].layers.find(l => l.face).face;

function read(f, src, base, chapters) {
  const sec = {}; let cur, who, ask = null, any = false; const recalls = [], memos = {}; // ask = 正在讀的那一題
  const done = n => { if (ask && (ask.opts.length < 2 || ask.opts.length > 4)) E(f, n, `一題要有 2～4 個選項,這題有 ${ask.opts.length} 個`); if (ask) ask.opts.forEach(o => { if (!o) E(f, n, '每個選項底下至少要有一句反應'); }); ask = null; };
  src.split('\n').forEach((raw, i) => {
    const s = raw.trim(), n = base + i; if (!s) return;
    if (s[0] === '#' || s[0] === '@') done(n);
    if (s[0] === '#') { cur = s.slice(1).trim(); who = 'tale'; sec[cur] = { tale: [] }; return; }
    if (s[0] === '@') { who = s.slice(1).trim(); if (!TEA.guests.includes(who) && who !== 'after' && who !== 'then') E(f, n, '沒有這位客人: ' + who); sec[cur][who] = []; return; }
    const c = s.split('|');
    if (c[0] === 's') { if (c[1] !== 'home' && !scenes.has(c[1])) E(f, n, '沒有這個場景: ' + c[1]); if (c[2] && !isSound(c[2])) E(f, n, '沒有這個場景音: ' + c[2]); return; }
    if (c[0] === 'q' || c[0] === 'o') {
      if (c[1] === 'end') return done(n);
      if (c.length !== 3 || !c[1] || !c[2]) return E(f, n, '欄位數不對(要有中文和英文): ' + s);
      if (c[0] === 'q') { done(n); ask = { opts: [] }; sec[cur].asked = any = true; } else if (!ask) return E(f, n, 'o 要寫在 q 底下: ' + s); else ask.opts.push(0);
      return;
    }
    if (c[0] === 'k') { if (!chapters || !chapters[c[1] - 1]) E(f, n, 'k 後面要寫第幾段: ' + s); recalls.push([+c[1], n]); return; }
    if (c[0] === 'm') { if (!ask || !ask.opts.length) return E(f, n, 'm 要寫在 o 底下: ' + s); if (c.length !== 4 || !faces('ariadne')[c[1]]) E(f, n, 'm 的格式是 m|表情|中文|English: ' + s); memos[cur] = (memos[cur] || 0) + 1; return; }
    if (c[0] === 'r') { done(n); if (!any) E(f, n, 'r 前面沒有題目'); return; }
    if (c[0] === 'b') { if (c[1] !== 'off' && !isSound(c[1])) E(f, n, '沒有這個場景音: ' + c[1]); return; }
    if (!/^[agn]$/.test(c[0])) return E(f, n, '開頭要是 a、g、n、s、b、q、o 或 r: ' + s);
    const t = c[0] === 'n' ? [c[1], c[2]] : [c[2], c[3]];
    if (c.length !== (c[0] === 'n' ? 3 : 4)) return E(f, n, '欄位數不對(要有中文和英文): ' + s);
    if (c[0] !== 'n') {
      const m = c[1], ch = chapters && (/^\d+$/.test(cur) ? [chapters[cur - 1].guest] : who === 'tale' ? TEA.guests : null); // 接力故事:每段固定一位客人,結局誰都可能在場
      const ids = c[0] === 'a' ? ['ariadne'] : ch || (TEA.guests.includes(who) ? [who] : []);
      if (c[0] === 'g' && !ids.length) E(f, n, 'g 只能寫在 @客人 底下');
      ids.forEach(id => { if (!faces(id)[m]) E(f, n, `${id} 沒有表情 ${m}`); });
    }
    if (t[0].length > 30) W(f, n, `中文 ${t[0].length} 字,會分成兩次顯示: ${t[0]}`);
    if (t[1].length > 110) W(f, n, `英文 ${t[1].length} 字元,會分成兩次顯示: ${t[1]}`);
    const b = t[0].match(BAD); if (b) W(f, n, `用字「${b[0]}」: ${t[0]}`);
    const cnt = (s, x) => s.split(x).length - 1, bare = t[0].replace(/「[^」]*」/g, '').replace(SAY_OK, '');
    if (cnt(t[0], '「') !== cnt(t[0], '」')) E(f, n, '中文引號不成對: ' + t[0]);
    if (cnt(t[1], '"') % 2) E(f, n, '英文引號不成對: ' + t[1]);
    if (/：「/.test(t[0]) && !/"/.test(t[1])) W(f, n, '中文有對白,英文沒有引號: ' + t[1]);
    if (/(說|問|喊)，/.test(bare)) W(f, n, '對白要寫成 誰說：「……」,轉述則不加逗號: ' + t[0]);
    if (/這一?句是我(自己)?加的。/.test(t[0])) W(f, n, '自己加的句子,用冒號帶出來: ' + t[0]);
    if (ask) { if (!ask.opts.length) return E(f, n, 'q 後面要先寫 o: ' + s); ask.opts[ask.opts.length - 1]++; return; } // 選項的反應不算進句數
    sec[cur][who].push({ who: c[0], text: t[0] });
  });
  recalls.forEach(([i, n]) => { if ((memos[i] || 0) < 2) E(f, n, `第 ${i} 段的選項沒有寫 m`); });
  return sec;
}
const cnt = (f, where, list, [a, b]) => { const n = (list || []).length; if (!n) E(f, 0, where + ' 沒有內容'); else if (n < a || n > b) W(f, 0, `${where} 有 ${n} 句,建議 ${a}～${b}`); };

for (const f of files) {
  const raw = fs.readFileSync(R + 'stories/' + f, 'utf8'), before = TEA.stories.length;
  run('stories/' + f);
  const at = raw.slice(0, raw.indexOf('`')).split('\n').length;
  if (TEA.stories.length === before) {
    const V = read(f, TEA.visits, at);
    for (const p of ['hello', 'bye']) for (const g of TEA.guests) { const n = Object.keys(V).filter(k => k.startsWith(p + ' ') && V[k][g]).length; if (n < 5) W(f, 0, `@${g} 的 ${p} 只有 ${n} 組,規範是 5 組`); }
    cnt(f, '# wait', V.wait && V.wait.tale, N.wait);
    for (const k in V) for (const g of TEA.guests) if (/^(hello|bye)/.test(k)) cnt(f, `${k} @${g}`, V[k][g], N[k.split(' ')[0]]);
    continue;
  }
  const st = TEA.stories[before], S = read(f, st.script, at, st.chapters);
  if (!st.relay && st.parts.length !== 5) W(f, 0, `parts 有 ${st.parts.length} 段,規範是 5 段`);
  if (!st.relay && st.endings.length !== 3) W(f, 0, `endings 有 ${st.endings.length} 個,規範是 3 個`);
  [st.title, st.blurb].concat(...st.endings.map(e => [e.title, e.hint, e.source])).forEach(x => { if (!/^[^|]+\|[^|]+$/.test(x || '')) E(f, 0, '缺中文或英文: ' + x); });
  if (!TEA.regions[st.region]) E(f, 0, 'region 要是其中一個: ' + Object.keys(TEA.regions).join('、'));
  for (const [k, a, b, o = st] of [['place', 1, 12], ['origin', 50, 130], ['history', 60, 160]].concat(st.veil ? [['origin', 50, 130, st.veil], ['history', 60, 160, st.veil]] : [])) {
    const t = (o[k] || '').split('|'); if (t.length !== 2 || !t[0] || !t[1]) E(f, 0, k + ' 缺中文或英文'); else if (t[0].length < a || t[0].length > b) W(f, 0, `${k} 中文 ${t[0].length} 字,建議 ${a}～${b}`);
  }
  if (st.relay) { // 接力故事
    if (st.chapters.length !== TEA.guests.length || new Set(st.chapters.map(c => c.guest)).size !== TEA.guests.length) E(f, 0, '六位客人要剛好各有一段');
    st.chapters.forEach((c, i) => { cnt(f, `# ${i + 1} ${c.guest}`, S[i + 1] && S[i + 1].tale, [24, 40]); if (!(S[i + 1] || {}).asked) W(f, 0, `# ${i + 1} 沒有題目`); [c.title, c.clue].forEach(x => { if (!/^[^|]+\|[^|]+$/.test(x || '')) E(f, 0, '缺中文或英文: ' + x); }); });
    cnt(f, '# final', S.final && S.final.tale, [2, 5]); const e = S['end ' + st.endings[0].id] || {}; cnt(f, '# end 故事', e.tale, [6, 18]); cnt(f, '@after', e.after, N.after);
    TEA.guests.forEach(g => { cnt(f, '# notes @' + g, S.notes && S.notes[g], [1, 2]); cnt(f, '# yours @' + g, S.yours && S.yours[g], [1, 2]); cnt(f, '# end @' + g, e[g], N.talk); });
    continue;
  }
  cnt(f, '# open', S.open && S.open.tale, N.open); cnt(f, '# fork', S.fork && S.fork.tale, N.fork);
  cnt(f, '# recap', S.recap && S.recap.tale, N.recap);
  TEA.guests.forEach(g => { cnt(f, '# recap @' + g, S.recap && S.recap[g], N.recapG); const n = ((S.recap || {}).tale || []).length + ((S.recap || {})[g] || []).length; if (n > 10) W(f, 0, `前情提要加上 ${g} 的回應有 ${n} 句,上限 10 句`); });
  let aside = 0;
  st.parts.forEach((p, i) => {
    const s = S[i + 1] || {}; cnt(f, `# ${i + 1}(${p})故事`, s.tale, N.tale);
    if ((s.tale || []).some(x => /如果是我|我每次|我自己加|我會|我總/.test(x.text))) aside++;
    TEA.guests.forEach(g => cnt(f, `# ${i + 1} @${g}`, s[g], N.reply));
  });
  if (aside < 2) W(f, 0, 'Ariadne 在五段裡提到被遺忘的配角不到兩次');
  TEA.guests.forEach(g => cnt(f, '# open @' + g, S.open && S.open[g], N.openG));
  st.endings.forEach(e => {
    const s = S['end ' + e.id] || {}; cnt(f, `# end ${e.id} 故事`, s.tale, N.end); cnt(f, `# end ${e.id} @after`, s.after, N.after);
    TEA.guests.forEach(g => cnt(f, `# end ${e.id} @${g}`, s[g], N.talk));
  });
}
console.log(err || warn ? `\n${err} 個錯誤,${warn} 個提醒` : '全部通過');
process.exitCode = err ? 1 : 0;
