/* 幫 index.html 裡的檔案加上版本號,瀏覽器才不會一直用以前存下來的舊檔。
   改了 js、css、故事或圖片以後,在這個資料夾執行:  node tools/stamp.js
   版本號是用檔案內容算的,沒改的檔案號碼不會變。加 --check 只檢查,不寫入。 */
const fs = require('fs'), path = require('path'), crypto = require('crypto'), R = path.join(__dirname, '..') + path.sep;
const sum = list => { const h = crypto.createHash('md5'); list.forEach(b => h.update(b)); return h.digest('hex').slice(0, 8); };
const text = f => fs.readFileSync(R + f, 'utf8').replace(/\r/g, '');
const dir = d => sum(fs.readdirSync(R + d).filter(f => f.endsWith('.webp')).sort().map(f => fs.readFileSync(R + d + '/' + f)));

const old = fs.readFileSync(R + 'index.html', 'utf8');
const art = { scenes: dir('assets/scenes') };
fs.readdirSync(R + 'assets/cast').sort().forEach(c => { if (fs.statSync(R + 'assets/cast/' + c).isDirectory()) art[c] = dir('assets/cast/' + c); });
const now = old
  .replace(/((?:src|href)=")((?:js|css|stories|assets)\/[\w./-]+\.(?:js|css))(?:\?v=\w+)?"/g, (_, a, f) => `${a}${f}?v=${sum([text(f)])}"`)
  .replace(/window\.TEA_V = \{.*?\};/, 'window.TEA_V = ' + JSON.stringify(art) + ';');
if (now === old) console.log('版本號都是新的');
else if (process.argv.includes('--check')) { console.log('版本號舊了,請執行 node tools/stamp.js'); process.exitCode = 1; }
else { fs.writeFileSync(R + 'index.html', now); console.log('版本號更新好了'); }
