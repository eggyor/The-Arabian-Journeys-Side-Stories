/* 角色、等待時間、介面文字。中英文一律寫成 '中文|English'。 */
window.TEA = {
  stories: [],
  murmurSeconds: 12,         // 等客人時,Ariadne 的獨白和小動作幾秒換一條
  waitMinutes: 5,            // 送走客人之後,下一位多久才到(分鐘)
  /* 聲音:volume 是玩家音量在 60 時的大小;overlap 是循環時頭尾重疊幾秒;duck 是有場景音時音樂降到幾成 */
  sounds: {
    duck: 0.65,
    bgm: { volume: 0.4 },
    ocean: { volume: 0.7, overlap: 2 },
    rain: { volume: 0.75, overlap: 2 },
    wind: { volume: 0.6, overlap: 2 }
  },
  /* 故事的地區,順序就是故事集裡的順序。要加新的地區就加在這裡。 */
  regions: {
    arab: '阿拉伯與波斯|Arabia and Persia', southasia: '南亞|South Asia', eastasia: '東亞|East Asia', europe: '歐洲|Europe',
    africa: '非洲|Africa', america: '美洲|The Americas', pacific: '太平洋群島|The Pacific Islands',
    other: '更遠的地方|Farther away', world: '世界各地|All over the world'
  },
  /* tall = 身高,從頭頂量到鞋底,以 Ariadne 為 1 */
  cast: {
    ariadne:  { name: 'Ariadne',  color: '#2c4585', tall: 1 },
    nadir:    { name: 'Nadir',    color: '#4a6280', tall: 0.99 },
    ahd:      { name: 'Ahd',      color: '#98282b', tall: 1.025 },
    vellamo:  { name: 'Vellamo',  color: '#3d6b3a', tall: 1 },
    mizan:    { name: 'Mizan',    color: '#7d5c22', tall: 0.995 },
    chandani: { name: 'Chandani', color: '#b0541a', tall: 0.985 },
    shirin:   { name: 'Shirin',   color: '#17706a', tall: 1 }
  },
  /* 「看立繪」右邊的角色介紹。role 身份、from 出身、about 性格。不要寫到主遊戲的劇透。 */
  profile: {
    ariadne: { age: 19, role: '學者、說書人，正在學做生意|Scholar and storyteller, learning to trade', from: '紅塔學城|Redtower',
      about: '看起來文靜淡漠，其實多愁善感，對每個人的故事都很好奇。喜歡寫詩，也喜歡想沒有答案的問題。非常不擅長處理錢。|Quiet and a little distant on the surface, tender underneath, and curious about everyone\'s story. She writes poems and likes questions with no answers. Hopeless with money.' },
    nadir: { age: 16, role: 'Ariadne 的弟弟，學天文的學生|Ariadne\'s younger brother, a student of the stars', from: '紅塔學城|Redtower',
      about: '在陌生人面前很害羞，說話小小聲。聊到自然科學就停不下來，尤其是星星。很關心姊姊，只是不太懂得怎麼表達。|Shy and soft-spoken with strangers, unstoppable on the natural sciences, stars above all. He cares a great deal about his sister and isn\'t sure how to show it.' },
    ahd: { age: 19, role: '帶著彎刀獨自旅行的人|A lone traveller with a scimitar', from: '青金山城|Blue Lapis Mountain',
      about: '正義感很強，認定的事很難改變。話少，眼神銳利，看起來有點兇。其實很會照顧人，也意外地容易害羞。|A strong sense of justice, and hard to move once her mind\'s made up. Few words, sharp eyes, a slightly fierce look. She\'s good at taking care of people, and surprisingly easy to fluster.' },
    vellamo: { age: 18, role: '商會導師，Ariadne 的啟蒙老師|Guild tutor, and Ariadne\'s first teacher in trade', from: '雙河穀倉|Twin Rivers Granary',
      about: '溫暖親切，有點天然呆，也很愛吐槽。走過不少地方，對市場的感覺很準。喜歡拍照、收集紋章，心裡偶爾有點孤單。|Warm, a bit scatterbrained, and quick with a quip. She\'s well travelled and reads a market by instinct. She takes photographs, collects crests, and is sometimes a little lonely.' },
    mizan: { age: 16, role: '學院的數學家|Mathematician at the academy', from: '錫吉爾馬薩|Sijilmasa',
      about: '平靜隨和，總是掛著淡淡的微笑。喜歡觀察人事物裡的規律，特別喜歡漂亮的幾何形狀。有人突然靠近，就會慌張地往後退。|Calm and easygoing, with a faint smile that never quite leaves. Mizan likes finding the patterns in things, beautiful shapes most of all, and backs away in alarm if anyone comes too close.' },
    chandani: { age: 15, role: '驢子牧人，將來想當傭兵|Donkey herder who means to be a mercenary', from: '坎貝|Cambay',
      about: '怕生，很容易緊張，熟了以後愛撒嬌，笑聲有點魔性。非常喜歡小動物，總想著保護身邊的人。純樸善良，也有點冒失。|Nervous around strangers and clingy once she knows you, with a rather alarming laugh. She adores animals and wants to protect everyone she loves. Good-hearted and a bit reckless.' },
    shirin: { age: 19, role: '錢莊的銀行家|Banker', from: '喀什噶爾|Kashgar',
      about: '開朗健談，跟誰都能聊。工作時很專業，心裡一直想著要去哪裡玩。感情豐富，一說到戀愛和好看的人就停不下來。|Cheerful and chatty with absolutely anyone. Thoroughly professional at work, while planning her next holiday. She feels everything deeply and can\'t stop once the subject is romance or good looks.' }
  },
  guests: ['nadir', 'ahd', 'vellamo', 'mizan', 'chandani', 'shirin'],
  moods: { idle: '平常|Calm', happy: '開心|Happy', angry: '生氣|Angry', sad: '難過|Sad', surprised: '驚訝|Surprised', nervous: '緊張|Nervous', headache: '頭痛|Headache', laughing: '大笑|Laughing', lovestruck: '花癡|Lovestruck' },
  ui: {
    title: '故事之外的茶席|A Tea Table Outside the Story',
    lead: 'Ariadne 在家裡煮茶、說故事。今天請誰來？|Ariadne is at home with tea and a story. Who will you invite?',
    guests: '請哪一位朋友|Invite a friend',
    random: '隨機來一位|Surprise me', who: '有人到門口了。會是誰呢？|Someone is at the door. Who could it be?', peek: '開門看看|Open the door',
    open: '請 {n} 進來|Let {n} in',
    ready: '{n} 到門口了。|{n} is at the door.',
    waiting: '下一位客人還在路上，{t} 後到。|The next guest is on the way. {t} to go.',
    wait: '再等 {t}|{t} to go',
    gallery: '看立繪|View the characters',
    pick: '今天說哪一個|Which story today?', all: '全部|All',
    g0: '{n} 還沒聽過|New to {n}', g1: '還有別的結尾|More endings to hear', g2: '都聽過了|Heard every ending',
    tell: '說這個故事|Tell this one', short: '會先說前情提要，再選結尾。|Starts with a short recap, then you choose an ending.', any: '交給 Ariadne 決定|Let Ariadne choose',
    book: '故事集|Story collection', index: '回到目錄|Back to the list', origin2: '出處|Where it comes from', history: '演變|How it changed', ends: '三種結尾|Three endings', noone: '還沒有人聽過|No one has heard it yet', count: '{n} 個故事|{n} stories',
    g3: '要先請別的朋友|Waiting for someone else',
    relayParts: '六個人的說法（{a}／{b}）|Six accounts ({a} of {b})', relayCount: '收集到 {a}／{b} 段|{a} of {b} parts collected', unheard: '還沒有聽到|Not heard yet',
    relayTell: '說第 {a} 段：{x}|Tell part {a}: {x}', relayAgain: '再聽一次{x}|Hear {x} again', relayFinal: '說結局|Tell the ending',
    relayNext: '下一段要說給 {n} 聽。|The next part is for {n}.', relayReady: '六段都收集好了，可以請任何一位朋友來聽結局。|You have all six parts. Invite anyone you like to hear the ending.',
    g4: '輪到 {n} 了|It\'s {n}\'s turn', relayAnew: '從頭再收集一次|Collect them all again', relayYes: '從頭開始|Start again', relayNo: '先不要|Not now',
    relaySure: '六段的進度和選過的答案都會清掉。聽過結局的紀錄會留著。|This clears all six parts and the answers you chose. The record of who has heard the ending will stay.',
    relayHint: '想換別的選擇，可以在故事集裡從頭再收集一次。|To make different choices, you can collect the parts again from the story collection.',
    relayKept: '這一段記進故事集了。|This part\'s now in the story collection.', suspect: '（你選：{x}）| (You chose: {x})',
    heard: '{n} 聽過 {a}／{b} 種結尾|{n} has heard {a} of {b} endings',
    full: '從頭再說一次|Tell it from the beginning',
    ask: '猜答案|Make a guess', guessed: '（你選：{x}）|(You chose: {x})',
    fork: '選擇結尾|Choose an ending', told: '說過了|Told',
    from: '取材自{s}|From {s}',
    later: '別的結尾，下次來訪再說。|The other endings will keep for another visit.', bye: '送 {n} 出門|See {n} to the door',
    auto: '自動|Auto', log: '回看|Log', hide: '隱藏對話|Hide text', leave: '結束來訪|End visit',
    sound: '聲音|Sound', music: '背景音樂|Music', ambient: '場景音|Ambience',
    said: '說過的話|What was said', close: '關閉|Close', next: '下一句|Next line',
    cast: '角色|Characters', mood: '表情|Expressions', age: '{n} 歲|Age {n}', role: '身份|Role', origin: '出身|From', talk: '說話|Talk', near: '近看|Close-up', back: '回到茶席|Back to the tea table'
  }
};
