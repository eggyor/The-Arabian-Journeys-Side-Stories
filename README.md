# 故事之外的茶席

Ariadne 在家裡煮茶、說故事，玩家決定請哪一位朋友來聽、說哪一種結尾。中英雙語。純 HTML／JavaScript，雙擊 `index.html` 就能玩。

## 放上 GitHub Pages

只上傳這個 `tea-stories` 資料夾裡的東西，不要連外層一起傳（外層有主遊戲的劇透文件和原始素材）。
推上去之後，在 repo 的 Settings → Pages，Source 選 Deploy from a branch，再選 main 和 / (root)。

## 檔案

| 路徑 | 內容 |
|---|---|
| `docs/故事寫作規範.md` | 寫新故事的規則 |
| `docs/故事範本.js` | 空白範本 |
| `stories/*.js` | 故事，一個故事一個檔案 |
| `stories/_visits.js` | 寒暄、道別、等客人時的自言自語 |
| `js/config.js` | 等待時間、介面文字（中英）、角色顏色、身高和介紹 |
| `js/app.js` | 流程和畫面 |
| `js/backdrop.js` | 背景和漣漪轉場 |
| `js/sound.js` | 背景音樂和場景音 |
| `js/live25d.js` | 2.5D 立繪播放器 |
| `css/style.css` | 樣式 |
| `assets/` | 由 `tools/` 裡的程式產生，不要手改 |

## 常用

- 故事集與選故事的列表會自動讀每個故事檔案開頭的介紹，不用另外登記。地區名單在 `js/config.js` 的 `regions`。
- 等待時間：`js/config.js` 的 `waitMinutes`。獨白多久換一條：`murmurSeconds`。
- 測試時跳過等待：網址加 `?wait=0`。也可以加 `&guest=shirin`、`&lang=en`。
- 檢查劇本：`node tools/check_story.js`
- 換了立繪或場景：`python tools/build_assets.py`（要先 `pip install pillow`）
- 換了音樂或場景音：`python tools/build_sounds.py`（要先裝 ffmpeg）。音量在 `js/config.js` 的 `sounds`
- 調羊皮紙顏色：`python tools/build_ui.py`（要先 `pip install pillow numpy`）
- 玩家的語言、倒數和聽過的結尾存在瀏覽器裡，清掉網站資料就會重來。

字型：IM Fell English、EB Garamond、Noto Serif TC（皆為 SIL Open Font License）。
