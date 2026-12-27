/* 複製到 stories/ 改檔名再寫。規則見 故事寫作規範.md。 */
TEA.stories.push({
  id: 'english-file-name',            // 只能用英文小寫和連字號,發布後不要再改
  title: '故事名|Title',
  blurb: '一兩句介紹，不劇透。|One or two lines, no spoilers.',
  region: 'europe',                   // 見 js/config.js 的 regions
  place: '國家或地方|Country or place',
  origin: '出處：最早在哪裡、什麼時候有記錄。|Where and when it was first recorded.',
  history: '演變：後來多了什麼、少了什麼、傳到哪裡。|What was added or lost, and where it travelled.',
  parts: ['開端', '出事', '日子', '轉折', '決定之前'],
  endings: [
    { id: 'a', title: '結尾一|Ending one', hint: '哪裡的說法：一句話。|As told somewhere: one line.', source: '出處|Source' },
    { id: 'b', title: '結尾二|Ending two', hint: '哪裡的說法：一句話。|As told somewhere: one line.', source: '出處|Source' },
    { id: 'c', title: '結尾三|Ending three', hint: '哪裡的說法：一句話。|As told somewhere: one line.', source: '出處|Source' }
  ],
  script: `
# open
a|idle|（開場）|(opening)
a|idle|（開場）|(opening)
@nadir
g|idle|（Nadir 的回應）|(reply)
g|idle|（Nadir 的回應）|(reply)
@ahd
g|idle|（Ahd 的回應）|(reply)
g|idle|（Ahd 的回應）|(reply)
@vellamo
g|idle|（Vellamo 的回應）|(reply)
g|idle|（Vellamo 的回應）|(reply)
@mizan
g|idle|（Mizan 的回應）|(reply)
g|idle|（Mizan 的回應）|(reply)
@chandani
g|idle|（Chandani 的回應）|(reply)
g|idle|（Chandani 的回應）|(reply)
@shirin
g|idle|（Shirin 的回應）|(reply)
g|idle|（Shirin 的回應）|(reply)

# recap
a|idle|（前情提要，說給聽過的客人）|(recap for a guest who has heard it)
a|idle|（前情提要）|(recap)
a|idle|（前情提要）|(recap)
a|idle|（前情提要）|(recap)
a|idle|（前情提要）|(recap)
a|idle|（前情提要）|(recap)
@nadir
g|idle|（回應）|(reply)
g|idle|（回應）|(reply)
@ahd
g|idle|（回應）|(reply)
g|idle|（回應）|(reply)
@vellamo
g|idle|（回應）|(reply)
g|idle|（回應）|(reply)
@mizan
g|idle|（回應）|(reply)
g|idle|（回應）|(reply)
@chandani
g|idle|（回應）|(reply)
g|idle|（回應）|(reply)
@shirin
g|idle|（回應）|(reply)
g|idle|（回應）|(reply)

# 1
s|caravan-road
a|idle|（故事）|(tale)
a|idle|狼說：「（對白）」|"(speech)," said the wolf.
a|idle|這一句是我自己加的：（Ariadne 加的句子）|I added this line myself: (Ariadne's addition)
a|idle|（故事）|(tale)
a|idle|（故事）|(tale)
a|idle|（故事）|(tale)
@nadir
g|idle|（Nadir 的回應）|(reply)
g|idle|（Nadir 的回應）|(reply)
g|idle|（Nadir 的回應）|(reply)
@ahd
g|idle|（Ahd 的回應）|(reply)
g|idle|（Ahd 的回應）|(reply)
g|idle|（Ahd 的回應）|(reply)
@vellamo
g|idle|（Vellamo 的回應）|(reply)
g|idle|（Vellamo 的回應）|(reply)
g|idle|（Vellamo 的回應）|(reply)
@mizan
g|idle|（Mizan 的回應）|(reply)
g|idle|（Mizan 的回應）|(reply)
g|idle|（Mizan 的回應）|(reply)
@chandani
g|idle|（Chandani 的回應）|(reply)
g|idle|（Chandani 的回應）|(reply)
g|idle|（Chandani 的回應）|(reply)
@shirin
g|idle|（Shirin 的回應）|(reply)
g|idle|（Shirin 的回應）|(reply)
g|idle|（Shirin 的回應）|(reply)

# 2
s|market-stall
a|idle|（故事）|(tale)
a|idle|（故事）|(tale)
a|idle|（故事）|(tale)
a|idle|（故事）|(tale)
a|idle|（故事）|(tale)
a|idle|（故事）|(tale)
@nadir
g|idle|（Nadir 的回應）|(reply)
g|idle|（Nadir 的回應）|(reply)
g|idle|（Nadir 的回應）|(reply)
@ahd
g|idle|（Ahd 的回應）|(reply)
g|idle|（Ahd 的回應）|(reply)
g|idle|（Ahd 的回應）|(reply)
@vellamo
g|idle|（Vellamo 的回應）|(reply)
g|idle|（Vellamo 的回應）|(reply)
g|idle|（Vellamo 的回應）|(reply)
@mizan
g|idle|（Mizan 的回應）|(reply)
g|idle|（Mizan 的回應）|(reply)
g|idle|（Mizan 的回應）|(reply)
@chandani
g|idle|（Chandani 的回應）|(reply)
g|idle|（Chandani 的回應）|(reply)
g|idle|（Chandani 的回應）|(reply)
@shirin
g|idle|（Shirin 的回應）|(reply)
g|idle|（Shirin 的回應）|(reply)
g|idle|（Shirin 的回應）|(reply)

# 3
s|private-courtyard
a|idle|（故事）|(tale)
a|idle|（故事）|(tale)
a|idle|（故事）|(tale)
a|idle|（故事）|(tale)
a|idle|（故事）|(tale)
a|idle|（故事）|(tale)
@nadir
g|idle|（Nadir 的回應）|(reply)
g|idle|（Nadir 的回應）|(reply)
g|idle|（Nadir 的回應）|(reply)
@ahd
g|idle|（Ahd 的回應）|(reply)
g|idle|（Ahd 的回應）|(reply)
g|idle|（Ahd 的回應）|(reply)
@vellamo
g|idle|（Vellamo 的回應）|(reply)
g|idle|（Vellamo 的回應）|(reply)
g|idle|（Vellamo 的回應）|(reply)
@mizan
g|idle|（Mizan 的回應）|(reply)
g|idle|（Mizan 的回應）|(reply)
g|idle|（Mizan 的回應）|(reply)
@chandani
g|idle|（Chandani 的回應）|(reply)
g|idle|（Chandani 的回應）|(reply)
g|idle|（Chandani 的回應）|(reply)
@shirin
g|idle|（Shirin 的回應）|(reply)
g|idle|（Shirin 的回應）|(reply)
g|idle|（Shirin 的回應）|(reply)

# 4
s|inn-room
a|idle|（故事）|(tale)
a|idle|（故事）|(tale)
a|idle|（故事）|(tale)
a|idle|（故事）|(tale)
a|idle|（故事）|(tale)
a|idle|（故事）|(tale)
@nadir
g|idle|（Nadir 的回應）|(reply)
g|idle|（Nadir 的回應）|(reply)
g|idle|（Nadir 的回應）|(reply)
@ahd
g|idle|（Ahd 的回應）|(reply)
g|idle|（Ahd 的回應）|(reply)
g|idle|（Ahd 的回應）|(reply)
@vellamo
g|idle|（Vellamo 的回應）|(reply)
g|idle|（Vellamo 的回應）|(reply)
g|idle|（Vellamo 的回應）|(reply)
@mizan
g|idle|（Mizan 的回應）|(reply)
g|idle|（Mizan 的回應）|(reply)
g|idle|（Mizan 的回應）|(reply)
@chandani
g|idle|（Chandani 的回應）|(reply)
g|idle|（Chandani 的回應）|(reply)
g|idle|（Chandani 的回應）|(reply)
@shirin
g|idle|（Shirin 的回應）|(reply)
g|idle|（Shirin 的回應）|(reply)
g|idle|（Shirin 的回應）|(reply)

# 5
s|shoreline-dusk|ocean
a|idle|（故事）|(tale)
a|idle|（故事）|(tale)
a|idle|（故事）|(tale)
a|idle|（故事）|(tale)
a|idle|（故事）|(tale)
a|idle|（故事）|(tale)
@nadir
g|idle|（Nadir 的回應）|(reply)
g|idle|（Nadir 的回應）|(reply)
g|idle|（Nadir 的回應）|(reply)
@ahd
g|idle|（Ahd 的回應）|(reply)
g|idle|（Ahd 的回應）|(reply)
g|idle|（Ahd 的回應）|(reply)
@vellamo
g|idle|（Vellamo 的回應）|(reply)
g|idle|（Vellamo 的回應）|(reply)
g|idle|（Vellamo 的回應）|(reply)
@mizan
g|idle|（Mizan 的回應）|(reply)
g|idle|（Mizan 的回應）|(reply)
g|idle|（Mizan 的回應）|(reply)
@chandani
g|idle|（Chandani 的回應）|(reply)
g|idle|（Chandani 的回應）|(reply)
g|idle|（Chandani 的回應）|(reply)
@shirin
g|idle|（Shirin 的回應）|(reply)
g|idle|（Shirin 的回應）|(reply)
g|idle|（Shirin 的回應）|(reply)

# fork
a|idle|（問要說哪一種）|(which one?)
a|idle|（問要說哪一種）|(which one?)

# end a
s|palace-court-dusk
a|idle|（結尾）|(ending)
a|idle|（結尾）|(ending)
a|idle|（結尾）|(ending)
a|idle|（結尾）|(ending)
a|idle|（結尾）|(ending)
a|idle|（結尾）|(ending)
@after
a|sad|（被遺忘的配角）|(the forgotten one)
a|sad|（被遺忘的配角）|(the forgotten one)
@nadir
g|idle|（Nadir 的回應）|(reply)
g|idle|（Nadir 的回應）|(reply)
g|idle|（Nadir 的回應）|(reply)
g|idle|（Nadir 的回應）|(reply)
g|idle|（Nadir 的回應）|(reply)
g|idle|（Nadir 的回應）|(reply)
@ahd
g|idle|（Ahd 的回應）|(reply)
g|idle|（Ahd 的回應）|(reply)
g|idle|（Ahd 的回應）|(reply)
g|idle|（Ahd 的回應）|(reply)
g|idle|（Ahd 的回應）|(reply)
g|idle|（Ahd 的回應）|(reply)
@vellamo
g|idle|（Vellamo 的回應）|(reply)
g|idle|（Vellamo 的回應）|(reply)
g|idle|（Vellamo 的回應）|(reply)
g|idle|（Vellamo 的回應）|(reply)
g|idle|（Vellamo 的回應）|(reply)
g|idle|（Vellamo 的回應）|(reply)
@mizan
g|idle|（Mizan 的回應）|(reply)
g|idle|（Mizan 的回應）|(reply)
g|idle|（Mizan 的回應）|(reply)
g|idle|（Mizan 的回應）|(reply)
g|idle|（Mizan 的回應）|(reply)
g|idle|（Mizan 的回應）|(reply)
@chandani
g|idle|（Chandani 的回應）|(reply)
g|idle|（Chandani 的回應）|(reply)
g|idle|（Chandani 的回應）|(reply)
g|idle|（Chandani 的回應）|(reply)
g|idle|（Chandani 的回應）|(reply)
g|idle|（Chandani 的回應）|(reply)
@shirin
g|idle|（Shirin 的回應）|(reply)
g|idle|（Shirin 的回應）|(reply)
g|idle|（Shirin 的回應）|(reply)
g|idle|（Shirin 的回應）|(reply)
g|idle|（Shirin 的回應）|(reply)
g|idle|（Shirin 的回應）|(reply)

# end b
s|palace-court-dusk
a|idle|（結尾）|(ending)
a|idle|（結尾）|(ending)
a|idle|（結尾）|(ending)
a|idle|（結尾）|(ending)
a|idle|（結尾）|(ending)
a|idle|（結尾）|(ending)
@after
a|sad|（被遺忘的配角）|(the forgotten one)
a|sad|（被遺忘的配角）|(the forgotten one)
@nadir
g|idle|（Nadir 的回應）|(reply)
g|idle|（Nadir 的回應）|(reply)
g|idle|（Nadir 的回應）|(reply)
g|idle|（Nadir 的回應）|(reply)
g|idle|（Nadir 的回應）|(reply)
g|idle|（Nadir 的回應）|(reply)
@ahd
g|idle|（Ahd 的回應）|(reply)
g|idle|（Ahd 的回應）|(reply)
g|idle|（Ahd 的回應）|(reply)
g|idle|（Ahd 的回應）|(reply)
g|idle|（Ahd 的回應）|(reply)
g|idle|（Ahd 的回應）|(reply)
@vellamo
g|idle|（Vellamo 的回應）|(reply)
g|idle|（Vellamo 的回應）|(reply)
g|idle|（Vellamo 的回應）|(reply)
g|idle|（Vellamo 的回應）|(reply)
g|idle|（Vellamo 的回應）|(reply)
g|idle|（Vellamo 的回應）|(reply)
@mizan
g|idle|（Mizan 的回應）|(reply)
g|idle|（Mizan 的回應）|(reply)
g|idle|（Mizan 的回應）|(reply)
g|idle|（Mizan 的回應）|(reply)
g|idle|（Mizan 的回應）|(reply)
g|idle|（Mizan 的回應）|(reply)
@chandani
g|idle|（Chandani 的回應）|(reply)
g|idle|（Chandani 的回應）|(reply)
g|idle|（Chandani 的回應）|(reply)
g|idle|（Chandani 的回應）|(reply)
g|idle|（Chandani 的回應）|(reply)
g|idle|（Chandani 的回應）|(reply)
@shirin
g|idle|（Shirin 的回應）|(reply)
g|idle|（Shirin 的回應）|(reply)
g|idle|（Shirin 的回應）|(reply)
g|idle|（Shirin 的回應）|(reply)
g|idle|（Shirin 的回應）|(reply)
g|idle|（Shirin 的回應）|(reply)

# end c
s|palace-court-dusk
a|idle|（結尾）|(ending)
a|idle|（結尾）|(ending)
a|idle|（結尾）|(ending)
a|idle|（結尾）|(ending)
a|idle|（結尾）|(ending)
a|idle|（結尾）|(ending)
@after
a|sad|（被遺忘的配角）|(the forgotten one)
a|sad|（被遺忘的配角）|(the forgotten one)
@nadir
g|idle|（Nadir 的回應）|(reply)
g|idle|（Nadir 的回應）|(reply)
g|idle|（Nadir 的回應）|(reply)
g|idle|（Nadir 的回應）|(reply)
g|idle|（Nadir 的回應）|(reply)
g|idle|（Nadir 的回應）|(reply)
@ahd
g|idle|（Ahd 的回應）|(reply)
g|idle|（Ahd 的回應）|(reply)
g|idle|（Ahd 的回應）|(reply)
g|idle|（Ahd 的回應）|(reply)
g|idle|（Ahd 的回應）|(reply)
g|idle|（Ahd 的回應）|(reply)
@vellamo
g|idle|（Vellamo 的回應）|(reply)
g|idle|（Vellamo 的回應）|(reply)
g|idle|（Vellamo 的回應）|(reply)
g|idle|（Vellamo 的回應）|(reply)
g|idle|（Vellamo 的回應）|(reply)
g|idle|（Vellamo 的回應）|(reply)
@mizan
g|idle|（Mizan 的回應）|(reply)
g|idle|（Mizan 的回應）|(reply)
g|idle|（Mizan 的回應）|(reply)
g|idle|（Mizan 的回應）|(reply)
g|idle|（Mizan 的回應）|(reply)
g|idle|（Mizan 的回應）|(reply)
@chandani
g|idle|（Chandani 的回應）|(reply)
g|idle|（Chandani 的回應）|(reply)
g|idle|（Chandani 的回應）|(reply)
g|idle|（Chandani 的回應）|(reply)
g|idle|（Chandani 的回應）|(reply)
g|idle|（Chandani 的回應）|(reply)
@shirin
g|idle|（Shirin 的回應）|(reply)
g|idle|（Shirin 的回應）|(reply)
g|idle|（Shirin 的回應）|(reply)
g|idle|（Shirin 的回應）|(reply)
g|idle|（Shirin 的回應）|(reply)
g|idle|（Shirin 的回應）|(reply)
`
});
