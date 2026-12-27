/* 〈三個王子與蘋果〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js */
TEA.stories.push({
  id: 'three-princes',
  title: '三個王子與蘋果|The Three Princes and the Apple',
  blurb: '三個兄弟，各帶一件寶物回家，一起救了一個人。那麼，功勞算誰的？|Three brothers each bring home a treasure, and together they save someone\'s life. So who gets the credit?',
  region: 'arab', place: '《一千零一夜》|The Arabian Nights',
  origin: '出自《一千零一夜》的〈阿赫瑪德王子與仙女〉。一七〇九年，敘利亞人漢納‧迪亞卜在巴黎把它講給法國譯者加朗聽，加朗寫進了他的譯本。後來的學者找不到更早的阿拉伯文原稿，所以叫它「孤兒故事」。|From "Prince Ahmed and the Fairy" in the Arabian Nights. In 1709 a Syrian, Hanna Diyab, told it in Paris to the French translator Antoine Galland, who put it in his edition. No earlier manuscript has ever been found, so scholars call it an "orphan tale".',
  history: '三件寶物救一個人，再爭論功勞算誰的，這種故事許多地方都有。猶太人和伊朗的說法裡，水果用掉就沒有了，公主就選了那一個人。非洲各地的說法把蘋果換成藥或牛尾巴，常常講到一半就停下來，讓聽的人自己去吵。|Many places tell of three treasures, one rescue, and a quarrel over the credit. In Jewish and Iranian tellings the fruit gets used up, so the princess picks the man who gave it. Across Africa the apple may be a medicine or a cow\'s tail, and the teller often stops there and leaves the listeners to argue it out.',
  parts: ['國王的難題', '四十袋錢的地毯', '象牙管和蘋果', '看一眼', '功勞算誰的'],
  endings: [
    { id: 'arrow', title: '找不到的箭|The Arrow No One Could Find', hint: '書上的說法：國王叫他們去射箭。|As the book tells it: the king has them shoot for it.', source: '《一千零一夜》的〈阿赫瑪德王子與仙女〉|"Prince Ahmed and the Fairy", from the Arabian Nights' },
    { id: 'core', title: '只剩果核|Nothing Left but the Core', hint: '另一邊的說法：公主自己問了一個問題。|As told elsewhere: the princess asks a question of her own.', source: '猶太人與伊朗流傳的〈誰治好了公主〉|"Who Cured the Princess?", as told by Jewish and Iranian storytellers' },
    { id: 'fire', title: '輪到你說|Your Turn to Say', hint: '南方營火邊的說法：說故事的人不說了。|As told round southern fires: the storyteller stops.', source: '非洲各地流傳的「難題故事」|the dilemma tales told across Africa' }
  ],
  script: `
# open
a|idle|今天的故事不用走遠。就是我們這裡的人說的。|We needn't go far today. This one's told by our own people.
a|idle|《一千零一夜》裡，有三個王子，和一顆蘋果。|It's in the Thousand and One Nights. Three princes, and an apple.
@nadir
g|surprised|只有一顆？三個人要怎麼分？|Only one? How do three people share it?
a|happy|這就是問題了。|That's just the trouble.
@ahd
g|idle|三個王子。你先說哪一個會惹事。|Three princes. Tell me first which one causes trouble.
a|happy|三個都是好人。|All three of them are decent.
g|surprised|……那問題在哪裡？|…Then where's the trouble?
@vellamo
g|surprised|啊！這個我小時候聽過！|Oh! I heard this one when I was little!
a|idle|那你知道結局？|Then you know how it ends?
g|nervous|……每次聽到一半就睡著了。後面怎麼樣，我想了十年。|…I always fell asleep halfway. I've been wondering for ten years.
@mizan
g|idle|三和一。很穩定的開頭。|Three and one. That's a steady way to begin.
a|idle|等一下就不穩了。|It won't stay steady.
@chandani
g|happy|蘋果！阿芒最喜歡蘋果！|An apple! Amang loves apples!
a|idle|這一顆很貴。|This one's very expensive.
g|nervous|那不要讓牠聽到。（往窗外看了一下）|Then don't let him hear. (Glancing out of the window)
@shirin
g|lovestruck|三個王子！這篇我最熟了！我整本書都翻到快散掉！|Three princes! I know this one best of all! My copy's nearly falling to bits!
a|idle|那你不要先說出來。|Then don't give it away.
g|nervous|（用兩隻手摀住嘴巴）|(Clapping both hands over her mouth)

# recap
a|idle|前面你聽過了。我說快一點。|You've heard the first part, so I'll be quick.
s|palace-hall
a|idle|三個王子都愛公主。國王說：「誰帶回最稀奇的東西，誰就娶她。」|Three princes all loved the princess. "Whoever brings back the rarest thing may marry her," said the king.
a|idle|大王子買了會飛的地毯，二王子買了看得到遠方的管子。|The eldest bought a flying carpet. The second bought a tube that could see anything, however far.
a|idle|小王子買了一顆蘋果，生病的人聞一聞就會好。|The youngest bought an apple. One sniff, and the sick got well.
s|sky|wind
a|idle|他們從管子裡看見公主快要死了，坐上地毯飛回去，用蘋果救了她。|Through the tube they saw the princess dying. They flew home on the carpet, and saved her with the apple.
s|palace-court-dusk
a|idle|現在三個人站在國王面前。功勞該算誰的？|Now all three stand before the king. Who gets the credit?
@nadir
g|happy|我這幾天都在想那根管子要怎麼做。畫了六張，全部不對。|I've been working out how to build that tube. I've drawn six, and they're all wrong.
g|idle|先聽故事好了。換一下腦袋。|I'd better listen to the story. It'll clear my head.
@ahd
g|idle|三個人都做了該做的事。還是不知道該給誰。|All three did what they should. I still don't know who it ought to be.
g|happy|再試一種看看。|Let's try another one.
@vellamo
g|happy|我上次從頭到尾都沒有睡著！我跟我們商會每一個人都說了！|I stayed awake the whole way through last time! I've told everyone at the guild!
g|idle|今天也不會。你看，我坐得很直。|I shall today, too. Look how straight I'm sitting.
@mizan
g|idle|三條線，連到同一個點。我把它畫在桌腳了。|Three lines that meet at one point. I've drawn it on the table leg.
g|nervous|……是我們家的桌子。不是你的。|…My own table. Not yours.
@chandani
g|happy|我買了一顆蘋果！讓小黑聞！|I bought an apple! I let Blackie sniff it!
g|nervous|牠沒有生病，可是牠把蘋果吃掉了……|He wasn't ill, but he ate it anyway…
@shirin
g|happy|我把三個王子畫下來了！不過三個都長得好像樂師……|I drew all three princes! Only, they've all come out looking like musicians…
g|nervous|不要問是哪一個樂師。快說故事！|Don't ask which musician. On with the story!

# 1
s|palace-hall
a|idle|印度有個國王，生了三個兒子。他還有一個姪女，從小養在宮裡。|There was a king in India with three sons. His niece had grown up in the palace with them.
a|idle|四個孩子一起長大。長大以後，三個王子都想娶她。|The four of them grew up together. And when they were grown, all three princes wanted to marry her.
a|idle|國王誰都捨不得拒絕。他想了一個辦法，叫他們去旅行一年。|The king couldn't bear to refuse any of them. So he had an idea. He sent them travelling for a year.
a|idle|他說：「誰帶回最稀奇的東西，公主就嫁給誰。」|"Whoever brings back the rarest thing in the world," he said, "will marry the princess."
a|idle|三兄弟約好，一年以後在一間旅店會合，再一起回家。|The brothers agreed to meet at an inn when the year was up, and go home together.
a|idle|隔天早上，他們走到三岔路口，互相抱了一下，就分開了。|Next morning they came to a place where the road split in three. They hugged each other, and went their ways.
a|sad|我每次說到這裡，都會停一下。沒有一個人去問過公主。|I always stop for a moment here. Nobody had asked the princess.
@nadir
g|idle|「最稀奇」要怎麼量？沒有單位啊。|How do you measure "rarest"? There's no unit for it.
a|idle|國王大概沒有想過這個。|I don't suppose the king had thought of that.
g|happy|那他們出發以前應該先問清楚！不然帶回來才吵！|They should've asked before they set off! Otherwise they'll only quarrel when they're back!
@ahd
g|idle|國王不想得罪兒子，就把決定丟給路。|The king didn't want to upset his sons, so he left it to the road to decide.
a|happy|這句說得好像你認識他。|You sound as if you know him.
g|idle|我認識很多不想決定的人。|I know a lot of people who don't want to decide.
@vellamo
g|happy|公費旅行一年！還不用寫報告！|A year's travel, all paid for! And no reports to write!
a|idle|要帶東西回來。|They had to bring something back.
g|happy|我每次都有帶啊！商會說那個叫亂買！|I always do! The guild calls it wasting money!
@mizan
g|happy|一條路分成三條。約好了，一年後再變成一條。|One road turns into three. And in a year, by agreement, it turns back into one.
g|idle|形狀像一片葉子。|It's the shape of a leaf.
@chandani
g|happy|他們有抱一下！感情好好！|They hugged! They really like each other!
g|nervous|可是、可是喜歡同一個人……這樣以後會不會吵架？|But… but if they all love the same person, won't they fight later on?
a|idle|國王也在擔心這個。|That's what the king was worried about.
@shirin
g|lovestruck|三個一起長大的王子！每一個都癡情！這要怎麼選！|Three princes she grew up with! And every one of them devoted! How would you choose?
a|idle|你會選哪一個？|Which would you choose?
g|happy|先看他們旅行回來有沒有曬黑！|I'd wait and see who comes back with a tan!

# 2
s|cambay-window
a|idle|大王子往南走，走了三個月，到了一座好大的城。我把它想成坎貝。|The eldest went south for three months, and came to a great city. I picture it as Cambay.
a|idle|市集上有人扛著一塊舊地毯叫賣，六尺見方，花色普通。|In the market a man was hawking an old carpet. It was six feet square, with nothing special about the pattern.
a|idle|他喊的價錢是四十袋錢。|He was asking forty purses for it.
a|idle|王子說：「地毯哪裡值這麼多。」那個人笑了笑，請他坐上來。|"No carpet's worth that," said the prince. The man only smiled, and asked him to sit on it.
a|idle|他說：「心裡想著你住的旅店。」|"Think of the inn where you're staying," he said.
a|idle|王子才想完，兩個人連地毯，已經在旅店的房間裡了。|The prince had barely thought of it, and there they both were, carpet and all, in his room at the inn.
a|idle|他馬上付了四十袋錢，又多給了二十枚金幣。|He paid the forty purses on the spot, and twenty gold pieces on top.
@nadir
g|happy|所以是用想的！不是用飛的！那風阻怎麼算？|So it goes by thinking! Not by flying! Then what about the wind?
a|idle|書上說一下子就到了。|The book says they were there all at once.
g|surprised|那更厲害！中間的路不見了耶！它去哪裡了？|That's even better! The road in between disappeared! Where did it go?
@ahd
g|nervous|……坐上去，就離開地面了？|…You sit down, and you leave the ground?
a|idle|嗯。可以飛得好高。|Mm. It can go very high.
g|idle|我走路就好。走路很好。|I'll walk. Walking's fine.
a|happy|……我沒有要你坐。|…I wasn't going to make you.
@vellamo
g|happy|哎，這個賣東西的人好會！不解釋，直接讓客人試！|Oh, that seller knows his business! He doesn't explain. He just lets the customer try it!
g|idle|我教學徒也是這樣教。東西好，就閉嘴。|It's what I teach the apprentices. If the goods are good, keep your mouth shut.
@mizan
g|surprised|花色普通？|Nothing special about the pattern?
a|idle|書上沒有細寫。|The book doesn't go into it.
g|idle|會飛的東西，邊一定要對稱。不然會一直繞圈。|A thing that flies must have matching edges. Otherwise it would go round and round.
g|happy|……不過一直繞圈，也很好看。|…Though going round and round would be lovely, too.
@chandani
g|happy|是坎貝！市集我認識！賣布的旁邊是賣糖的！|It's Cambay! I know that market! The sweet seller's next to the cloth seller!
a|happy|你有看過會飛的地毯嗎？|Have you ever seen a flying carpet there?
g|idle|沒有。可是有一塊地毯，每次驢子踩上去都會自己跑掉。|No. But there was one that ran away every time a donkey stepped on it.
g|laughing|後來發現是下面有貓！哇嘎嘎！|Then we found there was a cat underneath! Wakakaka!
@shirin
g|surprised|四十袋！不用趕路，不用住店，不用餵駱駝……|Forty purses! No travelling, no inns, no camels to feed…
g|happy|三年就回本了！買！|It pays for itself in three years! Buy it!
a|surprised|你算得比王子快。|You worked that out faster than the prince.
g|happy|他是王子嘛。我是櫃檯。|Well, he's a prince. I'm the counter.

# 3
s|market-stall
a|idle|二王子到了設拉子，看見有人在賣一根象牙管，要三十袋錢。|The second prince went to Shiraz, and saw a man selling an ivory tube for thirty purses.
a|idle|往裡面看，想看誰就看得到誰，不管離多遠。他買了。|Look into it and you could see anyone you liked, however far away. He bought it.
s|kashgar-window
a|idle|小王子到了撒馬爾罕，遇到一顆蘋果，要三十五袋錢。|The youngest went to Samarkand, and there he met with an apple. It cost thirty-five purses.
a|idle|病得多重，只要聞一聞就會好。他找了病人來試，真的好了。|However ill you were, one sniff would cure you. He tried it on a sick man, and it worked.
a|idle|做蘋果的是一位學者，花了一輩子研究藥草。|It was made by a scholar who'd spent his whole life studying herbs.
a|sad|可是他自己病倒的那天，太突然了，蘋果來不及拿到他面前。|But when he was struck down himself, it was so sudden that no one could bring it to him in time.
a|sad|他太太要養孩子，只好把它賣掉。這一段好短，我總會多看幾遍。|His wife had children to feed, so she sold it. It's such a short passage. I always read it twice.
@nadir
g|surprised|看得到遠方的管子？！可以看多遠？看得到月亮嗎？！|A tube for seeing far away?! How far? Could you see the moon?!
a|happy|想看什麼就看得到什麼。|You can see whatever you wish to see.
g|happy|那我要看昴宿！不對，先看土星！不對……（掰著手指在排順序）|Then I'd look at the Pleiades! No, Saturn first! No… (Counting them off on his fingers)
@ahd
g|sad|他救得了每一個人。就差他自己。|He could save anybody. Anybody but himself.
a|sad|嗯。|Mm.
g|idle|他太太賣了三十五袋。應該有人告訴她，那顆蘋果後來救了誰。|His wife got thirty-five purses. Someone ought to tell her who that apple saved.
@vellamo
g|happy|設拉子我去過！那邊的人連賣一根湯匙，都會先唸兩句詩！|I've been to Shiraz! They can't sell you a spoon without a line or two of poetry first!
g|sad|不過蘋果那段……我小時候就是在這裡睡著的。原來錯過這個。|But that part about the apple… This is where I used to fall asleep. So that's what I missed.
@mizan
g|idle|一塊方的，一根長的，一顆圓的。|One square, one long, one round.
g|happy|三兄弟沒有商量過，買回來的形狀卻都不一樣。|They never discussed it, and they all came back with a different shape.
a|happy|要是買到兩塊地毯，就沒有故事了。|If they'd bought two carpets, there'd be no story.
@chandani
g|surprised|聞一聞就會好？！那可以先給生病的驢子聞嗎？|One sniff and you're better?! Could the sick donkeys go first?
a|idle|聞完還會在。可以一直聞。|It's still there afterwards. You can go on sniffing it.
g|happy|那我要排隊！全部的驢子都要排隊！|Then we'll queue! All the donkeys will queue!
g|nervous|……要有人看著，不能吃。|…Someone has to stand guard, though. No eating.
@shirin
g|idle|三十五袋。那位太太賣便宜了。|Thirty-five purses. That lady sold it too cheap.
a|surprised|你沒有先問二王子帥不帥。|You haven't asked if the second prince is handsome.
g|idle|王子等一下再看。她一個人帶孩子，賣的是先生一輩子的心血。|The princes can wait. She's alone with her children, selling the work of her husband's whole life.
g|sad|她要是來我的櫃檯，我會叫她坐下，喝杯茶，不要急著賣。|If she'd come to my counter, I'd have sat her down with some tea and told her not to rush.

# 4
s|inn-dining-hall
a|idle|一年到了，三兄弟在旅店會合，把寶物擺在桌上，互相炫耀。|The year was up. The brothers met at the inn, set out their treasures, and showed off to one another.
a|idle|二王子把管子遞過去說：「來，看一眼你最想看的人。」|The second prince passed the tube round. "Here," he said. "Look at whoever you most want to see."
a|idle|大王子看了，笑容忽然不見了。公主躺在床上，旁邊的人都在哭。|The eldest looked, and his smile was gone. The princess lay in bed, and everyone round her was weeping.
a|idle|小王子說：「只要趕得上，我的蘋果可以救她。」|"If we can only get there in time," said the youngest, "my apple can save her."
a|idle|大王子把地毯鋪開說：「都坐上來。」|The eldest spread out the carpet. "Get on," he said. "All of you."
s|sky-dusk|wind
a|idle|三個人才坐好，就到了公主的房間。|They'd hardly sat down before they were in the princess's room.
a|idle|小王子把蘋果放到她鼻子前。她睜開眼說：「我睡了好久喔。」|The youngest held the apple under her nose. She opened her eyes and said, "What a long sleep I've had."
@nadir
g|sad|如果我有那根管子……|If I had that tube…
a|idle|你說要先看土星。|You said Saturn first.
g|nervous|……我改了。先看你有沒有在家。再看土星。|…I've changed my mind. First I'd check that you were safe at home. Then Saturn.
a|sad|……好。|…All right.
@ahd
g|happy|沒有人先說價錢，也沒有人先說條件。|Nobody named a price. Nobody made conditions.
a|idle|三個人都忘記是在比賽了。|They'd all forgotten it was a contest.
g|happy|嗯。這一刻，他們三個都做對了。|Mm. Just then, all three of them got it right.
@vellamo
g|surprised|太緊湊了！三樣東西，一樣接一樣，一個都不能少！|That's so tight! Three things, one after another, and you can't lose a single one!
g|happy|我以前居然睡得著！我要回去罵小時候的我！|How did I ever sleep through that! I want to go back and scold little me!
@mizan
g|idle|管子，地毯，蘋果。看見，抵達，治好。|Tube, carpet, apple. See, arrive, heal.
g|happy|三塊剛好拼起來，中間沒有縫。|Three pieces that fit exactly, with no gap in between.
a|idle|接下來有人要把它拆開。|Someone's about to pull it apart.
g|nervous|……不要拆比較好。|…It's better not to.
@chandani
g|happy|趕上了！她說睡了好久！好可愛！|They made it! She said what a long sleep! That's so sweet!
g|happy|我以前發燒，醒來也以為天亮了。結果已經過了兩天！|When I had a fever, I woke up thinking it was morning. It was two days later!
a|surprised|兩天？那驢子呢？|Two days? What about the donkeys?
g|laughing|全部擠在我旁邊！臭臭的！哇嘎嘎！|They were all squashed in beside me! So smelly! Wakakaka!
@shirin
g|nervous|（把手上的開心果放回盤子裡）|(Putting the pistachio in her hand back on the plate)
a|idle|你不是看過好多遍了嗎？|Haven't you read this a hundred times?
g|nervous|看過啊！可是每次到這裡，我還是怕地毯遲到！|I have! And every time, I'm still afraid the carpet will be late!

# 5
s|palace-court-dusk
a|idle|公主好了。國王高興了一會兒，才想起還有一件事沒有決定。|The princess was well, and the king was happy. Then he remembered there was still something to settle.
a|idle|大王子說：「沒有我的地毯，我們趕不回來。」|"Without my carpet," said the eldest, "we'd never have got here in time."
a|idle|二王子說：「沒有我的管子，我們根本不知道她病了。」|"Without my tube," said the second, "we'd never have known she was ill."
a|idle|小王子說：「沒有我的蘋果，看到了、趕到了，也救不了她。」|"Without my apple," said the youngest, "seeing her and reaching her would have been no use."
a|idle|國王聽完，覺得每一個都對。|The king listened, and every one of them seemed right to him.
a|idle|他來回走了一整個下午，把院子的石板都走熱了。|He paced up and down all afternoon, until the paving stones were warm.
a|sad|公主在窗邊，聽得見他們說話。如果是我寫，會有人抬頭看她。|The princess sat at the window, listening to them. If I were writing it, someone would look up.
@nadir
g|idle|這像三個數相乘。少了哪一個，答案都是零。|It's like multiplying three numbers. Take away any one, and the answer's zero.
g|happy|所以沒有辦法比哪個比較大！它們是一起的！|So you can't say which is bigger! They only work together!
a|happy|國王要是有請你就好了。|I wish the king had sent for you.
@ahd
g|headache|三個都對。那就不能用對錯來判。|They're all right. So you can't judge it by right and wrong.
a|idle|你會怎麼辦？|What would you do?
g|headache|……我需要多一點茶。|…I need more tea.
@vellamo
g|angry|國王自己出的題目！出題的人沒有準備答案，這不是搞笑嗎！|The king set the question himself! Who sets a question without having an answer? It's ridiculous!
g|idle|我考學徒，至少會先自己寫一遍。|When I test the apprentices, I at least try it myself first.
@mizan
g|idle|三角形的三個角，哪一個最重要？|Which corner of a triangle matters most?
a|idle|……沒有哪一個。|…None of them.
g|happy|嗯。可是國王想拿走兩個角，留一個。|Mm. But the king wants to take away two of the corners and keep one.
@chandani
g|idle|我知道怎麼辦！三樣都送給公主。|I know what to do! Give all three to the princess.
g|idle|她有管子，想看誰就看誰。有地毯，想去就去。有蘋果，不怕生病。|With the tube she can see anyone. With the carpet she can go anywhere. With the apple she won't get ill.
g|happy|然後她就不用一直坐在窗邊了！|Then she won't have to sit at that window all the time!
a|surprised|……Chandani，你比國王聰明。|…Chandani, you're cleverer than the king.
@shirin
g|happy|我每次看到這裡，都站二王子！他會想到先看一眼，多細心！|Every time I get here, I'm for the second prince! He thought to take a look! So thoughtful!
g|nervous|可是地毯那個好可靠。蘋果那個又好溫柔。|But the carpet one's so dependable. And the apple one's so gentle.
a|idle|所以？|So?
g|sad|所以我從十二歲選到現在，還沒有選好。|So I've been choosing since I was twelve, and I still haven't chosen.

# fork
a|idle|國王走到天黑也沒有答案。所以後面的事，各個地方說的都不同。|The king paced till dark, and still had no answer. So what comes next is different everywhere.
a|idle|我聽過三種。今天說哪一種呢？|I've heard three. Which shall it be today?

# end arrow
s|caravan-road
a|idle|這是書上的說法。國王說：「射箭吧。誰射得最遠，誰娶公主。」|This is how the book goes. "We'll settle it by archery," said the king. "Whoever shoots farthest marries her."
a|idle|大王子射得遠，二王子射得更遠。小王子的箭，沒有人找得到。|The eldest shot far. The second shot farther. The youngest's arrow flew off, and no one could find it.
a|idle|找不到就不能算。所以，二王子贏了。|If it can't be found, it can't be counted. So the second prince won.
a|idle|大王子沒有去喝喜酒。他離開王宮，一個人到山裡修行。|The eldest didn't go to the wedding. He left the palace, and went to live alone in the hills as a holy man.
s|cave
a|idle|小王子一直走，想找他的箭。最後在好幾里外的岩壁下找到了。|The youngest walked and walked, looking for his arrow. He found it miles away, at the foot of a cliff.
a|idle|岩壁上有一扇門，門裡住著一位仙女。|There was a door in the cliff, and a fairy lived behind it.
a|idle|她說：「箭是我在半空中接住，再送過來的。這樣你才會來。」|"I caught your arrow in the air," she said, "and sent it here. So that you'd come."
a|idle|他們就在那裡辦了婚禮。|And they held their wedding there.
@after
a|sad|二王子有公主，小王子有仙女。大家說到這裡就散場了。|The second prince has the princess, and the youngest has the fairy. That's when people get up and go home.
a|sad|我會想到大王子。他的地毯哪裡都能去，最後他選了一個地方坐下。|I think of the eldest. He had a carpet that could go anywhere, and he chose one place, and sat down.
a|idle|如果是我寫，兩個弟弟會常常去看他，自己帶茶。|If it were mine, his brothers would visit him often, and bring their own tea.
@nadir
g|surprised|找不到就不算？！那是找的人不夠認真！|It doesn't count if you can't find it?! They didn't look hard enough!
g|idle|有些星星要用管子才看得到。看不到，不代表它沒有在那裡。|Some stars you'd need that tube to see. Not seeing them doesn't mean they aren't there.
a|happy|他們手上明明就有管子。|And they had the tube right there.
g|surprised|對耶！拿起來看一下就好了啊！|They did! They only had to pick it up and look!
g|happy|那我知道了。二王子一定有看到，只是沒有說。|I've got it, then. The second prince must've looked, and kept quiet.
a|surprised|……你剛剛改變了整個故事。|…You've just changed the whole story.
@ahd
g|idle|三個都有道理，國王不判，改比力氣。這個我不同意。|All three had a point, and instead of judging, the king made it a test of strength. I don't agree with that.
a|idle|射箭也要技術。|Archery takes skill, too.
g|idle|射得遠，跟會不會對她好，沒有關係。|How far you shoot has nothing to do with whether you'll be good to her.
a|sad|大王子呢？你覺得他做得對嗎？|What about the eldest? Do you think he did right?
g|idle|他輸了，沒有吵，也沒有害弟弟。他走得很乾淨。|He lost, and he didn't make a fuss or harm his brothers. He left cleanly.
g|sad|……不過你說帶茶去看他，我贊成。山上晚上很冷。|…But I'm for taking him tea, as you said. It gets cold up there at night.
@vellamo
g|happy|原來後面有仙女！十年了，我終於知道了！|So there's a fairy! Ten years, and at last I know!
g|surprised|而且箭是她接走的！這不是作弊嗎！|And she's the one who took the arrow! Isn't that cheating?
a|happy|好像是。|I think it is.
g|happy|作得好！加分！喜歡就去接，不要在那邊等！|Good for her! Extra points! If you like him, go and catch his arrow. Don't sit there waiting!
g|idle|扣分的是比賽。前面吵得那麼精彩，最後比射箭，編劇累了吧。|Points off for the contest, though. All that lovely arguing, and then they just shoot arrows? Lazy writing.
g|sad|大王子我就不評了。……他那塊地毯，後來有人坐嗎。|I won't score the eldest. …I wonder if anyone ever sat on that carpet again.
@mizan
g|idle|三支箭。一支近，一支遠，一支不見了。|Three arrows. One near, one far, one gone.
g|happy|不見的那一支最有意思。它的線一直沒有畫完。|The one that's gone is the interesting one. Its line was never finished.
a|idle|後來小王子去把它畫完了。|The youngest went and finished it.
g|idle|嗯。走到最後，那裡有一扇門。|Mm. And at the end of it, there was a door.
g|happy|以後我畫線畫到紙的邊邊，也不要停。說不定外面有人接住。|From now on, when my line gets to the edge of the paper, I won't stop. Someone out there might catch it.
a|happy|我會在外面。|I'll be out there.
@chandani
g|surprised|她在空中把箭接住？！徒手？！|She caught the arrow in the air?! With her hand?!
a|idle|應該是。|I believe so.
g|happy|我要學！這個當護衛超好用的！|I want to learn that! It'd be so useful for a guard!
g|nervous|……我先從接蘿蔔開始好了。箭有一點尖。|…I'll start with catching radishes. Arrows are a bit pointy.
a|happy|大王子呢？你想不想去看他？|And the eldest? Would you go and see him?
g|happy|想！我帶阿芒去！山上沒有人跟他說話，阿芒很會聽！|Yes! I'll bring Amang! He's got no one to talk to up there, and Amang's a very good listener!
@shirin
g|happy|這版我背得出來！「箭是我接住的」！我每次唸到都會尖叫！|I know this one by heart! "I caught your arrow"! I shriek every single time!
a|happy|你剛剛也有。|You just did.
g|lovestruck|她看上他了嘛！不寫信，不託人，直接把箭帶走！多有氣勢！|She'd set her heart on him! No letters, no go-between, she just took the arrow! Such style!
g|idle|不過小時候我都跳過大王子。長大再看，反而會停在他那一頁。|When I was little, I used to skip the eldest. Now I'm grown, his is the page I stop at.
a|sad|為什麼？|Why?
g|sad|因為我現在知道了，不去喝喜酒的那個人，也有好好送禮。|Because now I know that the one who stays away from the wedding still sent a proper present.

# end core
s|palace-court-dusk
a|idle|有些地方的人這樣說。那裡的蘋果，要吃下去才有用。|Some places tell it like this. There, the apple only works if you eat it.
a|idle|國王走累了。窗戶忽然開了，公主說：「我可以問個問題嗎？」|The king was tired of pacing. Then the window opened. "May I ask a question?" said the princess.
s|palace-court
a|idle|她問大王子：「你的地毯還在嗎？」他說：「還在，還能飛。」|"Do you still have your carpet?" she asked the eldest. "I do," he said, "and it still flies."
a|idle|她問二王子：「你的管子還在嗎？」他說：「還在，還看得到。」|"Do you still have your tube?" she asked the second. "I do," he said, "and I can still see with it."
a|idle|她問小王子：「你的蘋果呢？」他說：「你吃完了，只剩果核。」|"And your apple?" she asked the youngest. "You ate it all," he said. "There's only the core."
a|idle|她說：「你們都救了我，我會謝你們一輩子。」|"You all saved me," she said, "and I'll be grateful as long as I live."
a|idle|她又說：「可是只有他，為了我把自己的東西用完了。我選他。」|"But he's the only one who used up what he had for me," she said. "I choose him."
@after
a|sad|我會想到撒馬爾罕那位太太。她先生的蘋果只有一顆，現在沒有了。|I think of the wife in Samarkand. There was only one of her husband's apples in the world. And now it's gone.
a|idle|如果是我寫，公主會把果核種在院子裡。隔年春天，寄一枝花給她。|If it were mine, the princess would plant the pips. And next spring, she'd send her a branch in flower.
@nadir
g|happy|種下去就對了！一個果核裡面有好幾顆種子！|Plant it, yes! There are lots of pips in one core!
g|idle|不過蘋果的種子，種出來常常跟原本的不一樣。不一定會治病。|Only, apples grown from pips often don't come out the same. They might not cure anybody.
a|idle|那也沒關係。|That's all right.
g|idle|嗯。會變成新的種類。那位學者應該也會想看。|Mm. It'd be a new kind. I think that scholar would like to see it.
g|happy|……我可以幫忙澆水。我會記錄。|…I could help water it. I'd take notes.
a|happy|公主一定很高興。|The princess would be delighted.
@ahd
g|happy|她自己問，自己選。早就該這樣。|She asked, and she chose. That's how it should have gone from the start.
a|idle|花了一整年，才有人想到。|It took them a whole year to think of it.
g|idle|而且她問得公平。每個人都問同一句。|And she asked fairly. She put the same question to each of them.
g|surprised|……用完了的那一個。|…The one who used it up.
a|idle|嗯？|Mm?
g|idle|有的東西，送出去就不會回來了。還是送。這種人很少。|Some things don't come back once you give them away. And he gave it. There aren't many like that.
g|nervous|……你看著我幹什麼。喝茶。|…What are you looking at me for? Drink your tea.
@vellamo
g|surprised|哇，這個公主好會問！三個一模一樣的問題，三個不一樣的答案！|Oh, she's good! Three questions exactly the same, and three different answers!
g|happy|滿分！商會談判就該請她來！|Full marks! The guild should have her do our negotiating!
a|happy|一分都不扣？|Not one point off?
g|idle|硬要說的話，地毯那個有點冤。他也有出力，只是東西比較耐用。|If I had to pick at something, I'm sorry for the carpet one. He helped as much. His thing was only sturdier.
g|nervous|買到耐用的，居然輸了……這要我怎麼跟客人說。|He bought the one that lasts, and he lost… How am I supposed to explain that to customers?
a|idle|就說：「有時候用完的比較貴重。」|Tell them, "Sometimes the thing that's used up is worth more."
@mizan
g|idle|地毯還是方的。管子還是長的。蘋果不圓了。|The carpet's still square. The tube's still long. The apple isn't round any more.
g|happy|她是看形狀有沒有變。|She looked to see whose shape had changed.
a|idle|你會用同樣的方法選嗎？|Would you choose the same way?
g|idle|會。東西用在人身上，會少一塊。那一塊不見了，可是有用。|Yes. When you use a thing for someone, you lose a piece of it. The piece is gone, but it did something.
g|sad|（看著自己盤子上的杏乾，拿起一塊，推過來）這個給你。|(Looking at the dried apricots, then pushing one across the table) This is for you.
a|surprised|……你盤子上剩兩塊了。|…You've only got two left.
g|happy|嗯。剛好。|Mm. Just right.
@chandani
g|happy|吃掉了！我就說蘋果是拿來吃的！|She ate it! I knew apples were for eating!
g|happy|小王子好好喔！全部給她，一口都沒有留！|The youngest is so nice! He gave her all of it, and didn't keep a bite!
a|idle|你會留一口嗎？|Would you keep a bite?
g|nervous|……我會很想。可是不會。如果是姊姊生病，我連核都不會舔。|…I'd want to. But I wouldn't. If you were ill, I wouldn't even lick the core.
a|sad|……謝謝你。|…Thank you.
g|happy|種子可以種在驢棚旁邊嗎？以後每一頭都有得吃！|Can we plant the pips by the donkey shelter? Then one day there'd be enough for everybody!
@shirin
g|lovestruck|「我選他」！她自己說的！窗戶一開，直接說！|"I choose him"! She said it herself! Opened the window, and out it came!
g|happy|這版書上沒有！我要抄回去夾在書裡！|This one isn't in my book! I'm copying it out and tucking it in!
a|happy|我寫一份給你。|I'll write you a copy.
g|idle|而且她算得對。地毯跟管子是借她用，蘋果是送她。|And her sums are right. The carpet and the tube were a loan. The apple was a gift.
g|happy|我在錢莊分得很清楚。借的要還，送的要記在心裡。|I'm very strict about that at the bank. You pay back a loan. You remember a gift.
a|idle|你最近有收到什麼嗎？|Has anyone given you something lately?
g|happy|有啊。你每次都替我留最後一塊點心。|Yes. You always save me the last pastry.

# end fire
s|caravan-road-dusk
a|idle|沙漠再往南，有些地方的人圍著火說這個故事。|South of the desert there are places where people tell this story round a fire.
a|idle|那裡是三個村裡的年輕人。蘋果換成牛尾巴，揮一揮，人就醒了。|There, it's three young men from a village. And the apple's a cow's tail. One wave of it, and she wakes.
a|idle|女孩醒了，三個人也吵起來了。到這裡，都跟我們說的一樣。|The girl wakes, and the three of them start to argue. So far it's the same as ours.
a|idle|然後，說故事的人不說了。他撥一撥柴火，問：「你們說呢？」|And then the storyteller stops. He gives the fire a poke, and asks, "Well, what do you say?"
a|idle|老人站地毯，小孩站管子，有人為了牛尾巴站起來。|The old people are for the carpet, the children for the tube, and somebody stands up for the cow's tail.
a|idle|他們會吵一整個晚上，吵到火都滅了。隔天，還要再說一次。|They'll argue all night, until the fire's out. And next evening they'll want to hear it again.
a|happy|所以，這一種沒有結尾。輪到你說了。|So this one has no ending. It's your turn to say.
@after
a|sad|不過大家吵得好熱鬧的時候，我會想到剛醒來的那個女孩。|But while they're all having such a lovely argument, I think of the girl who's just woken up.
a|idle|如果是我寫，天快亮時會有人忽然說：「咦，是不是該問她？」|If it were mine, just before dawn somebody would say, "Hang on. Shouldn't we ask her?"
@nadir
g|happy|管子！當然是管子！|The tube! Of course it's the tube!
g|idle|沒有看見，後面就不會開始。所有事情，都是從有人抬頭看開始的。|If no one had seen, the other two would never have begun. Everything starts with somebody looking up.
a|idle|要是看見了，可是太遠了呢？|And if you saw, but it was too far away?
g|nervous|……那會很難過。可是至少知道要往哪邊走。|…That would be awful. But at least you'd know which way to walk.
g|happy|天文都是這樣。先看見，過了好多年，才有人想到怎麼去。|Astronomy's always like that. First you see it. Then years later, somebody works out how to get there.
a|happy|好。我把你算在管子那邊。|All right. I'll put you down for the tube.
@ahd
g|idle|問她。|Ask her.
a|happy|這麼快？|That quickly?
g|idle|三個人救她，都是應該的。救了人，不代表可以要那個人。|They were right to save her, all three. Saving someone doesn't mean you get to have her.
g|idle|她想嫁就嫁。不想的話，說聲謝謝，請他們吃一頓飯。|If she wants to marry, she will. If she doesn't, she says thank you, and gives them a good dinner.
a|sad|……要是那天晚上你在火堆旁邊，大概一下子就吵完了。|…If you'd been at that fire, I think they'd have been done arguing in no time.
g|surprised|會讓大家掃興嗎？|Would I have spoiled their evening?
a|happy|不會。他們會隔天再來找你吵。|No. They'd be back next day to argue with you.
@vellamo
g|surprised|哪有這樣的！說到一半不說了！退錢！|You can't do that! You can't just stop! I want my money back!
a|happy|你沒有付錢。|You haven't paid.
g|happy|好，那我說！三個都不要嫁！四個人合夥開商隊！|Fine, then I'll say it! She marries none of them! The four of them start a caravan!
g|happy|管子找客人，地毯送貨，蘋果賣給病人，公主管賬！|The tube finds the customers, the carpet delivers, the apple heals, and the princess keeps the books!
a|surprised|……聽起來會賺錢。|…That sounds as if it would make money.
g|idle|一定賺。不過要先寫清楚，地毯髒了誰洗。|It's bound to. But we'd better get it in writing who washes the carpet.
g|nervous|這個我有經驗。上次是駱駝。|I learned that the hard way. Last time it was a camel.
@mizan
g|idle|不用選。|You don't have to choose.
a|idle|不選的話，他們會一直吵。|If nobody chooses, they'll go on arguing.
g|happy|嗯。那堆火就會一直有人圍著。|Mm. And there'll always be people round that fire.
g|idle|選好了，大家就回家了。圓就散了。|Once it's settled, everybody goes home. The circle comes apart.
a|surprised|所以說故事的人，是故意的。|So the storyteller does it on purpose.
g|happy|（把椅子往前挪了半步）我也還沒有想好。明天再問我一次。|(Moving the chair half a step closer) I haven't made up my mind, either. Ask me again tomorrow.
a|happy|好。我會問。|All right. I will.
@chandani
g|happy|牛尾巴！我站牛尾巴！|The cow's tail! I'm for the cow's tail!
a|idle|因為是小動物？|Because it's an animal?
g|nervous|嗯……可是牛的尾巴不見了，牠怎麼趕蒼蠅？|Mm… But if the cow's lost its tail, how does it keep off the flies?
a|surprised|……從來沒有人問過這個。|…Nobody's ever asked that.
g|idle|那我改。先把尾巴還給牛。然後大家一起謝謝牛。|Then I'll change it. First they give the cow its tail back. Then everyone says thank you to the cow.
g|happy|女孩呢，她可以養那頭牛！牛會陪她！|And the girl can keep the cow! It'll be company for her!
a|happy|這個結局，我真的沒有聽過。|I've truly never heard that ending before.
@shirin
g|surprised|我？我可以決定？！|Me? I get to decide?!
g|nervous|等一下，我需要點心。這個很重要。|Wait, I need a pastry. This is important.
a|idle|慢慢來。|Take your time.
g|happy|好！每一個先約會一個月！一個月以後，她再決定！|Right! She walks out with each of them for a month! Then she decides!
g|idle|不要一醒來就叫人家選嘛。剛生完病的時候，看誰都很順眼。|You can't make her choose the minute she wakes up. When you've just been ill, everyone looks lovely.
a|surprised|……這句好有道理。|…That's very wise.
g|happy|對吧！我每次感冒好了，都差點答應隔壁賣瓜的！|Isn't it? Every time I get over a cold, I nearly say yes to the melon seller next door!
`
});
