/* 〈浦島太郎〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js */
TEA.stories.push({
  id: 'urashima',
  title: '浦島太郎|Urashima Taro',
  blurb: '漁夫救了一隻烏龜，被請去海底作客。臨走時，他收到一個不能打開的盒子。|A fisherman saves a turtle and is invited beneath the sea. He goes home with a box he must never open.',
  region: 'eastasia', place: '日本|Japan',
  origin: '日本最古老的故事之一，八世紀的《丹後國風土記》《日本書紀》和《萬葉集》都有記載。那時候主角叫浦島子，釣到一隻五色烏龜，烏龜變成女子，帶他去了仙人住的地方。|One of the oldest stories in Japan, written down in the eighth century in the Tango Fudoki, the Nihon Shoki and the Man\'yoshu. Back then the hero caught a five-coloured turtle on his line. It turned into a woman and took him to the land of the immortals.',
  history: '到了中世的圖畫書《御伽草子》，仙境成了四面有四季的龍宮，漁夫最後變成鶴。「從孩子手中救下烏龜」是比較晚才有的開頭。近代的兒童讀本拿掉了變成鶴的結尾，只留下白煙和老人，也就是現在最多人知道的樣子。|In the medieval picture tales the enchanted land became a Dragon Palace with a season on every side, and the fisherman ended as a crane. Saving the turtle from children is a later beginning. Modern readers for children dropped the crane and kept only the smoke and the old man, which is the version most people know.',
  parts: ['烏龜', '海底的宮殿', '四扇窗', '盒子', '沒有人認得'],
  endings: [
    { id: 'smoke', title: '白色的煙|White Smoke', hint: '最多人知道的說法：海那邊傳來公主的聲音。|The best-known telling: the princess\'s voice comes from the sea.', source: '日本近代流傳最廣的版本|the version best known in Japan today' },
    { id: 'crane', title: '鶴與烏龜|The Crane and the Turtle', hint: '圖畫書裡的說法：到這裡還沒有結束。|As the picture books have it: that isn\'t the end.', source: '日本的《御伽草子》|the Otogizoshi, Japan\'s old picture tales' },
    { id: 'stars', title: '星星的孩子|The Children of the Stars', hint: '最古老的說法：風裡有一首歌。|The oldest telling: there\'s a song on the wind.', source: '日本八世紀的《丹後國風土記》|the Tango Fudoki, eighth-century Japan' }
  ],
  script: `
# open
a|idle|今天說一個漁夫。他做了一件好事，收到一份禮物。|Today, a fisherman. He did a good deed and was given a present.
a|idle|故事是從很東邊的海上傳來的，船要走好幾個月。|It comes from the sea far to the east, many months away by ship.
@nadir
g|surprised|多東邊？比太陽出來的地方還東邊？|How far east? Farther than where the sun comes up?
a|happy|那裡的人說太陽就是從他們家門口出來的。|The people there say it comes up right outside their door.
g|idle|每個地方的人都這樣說。|People say that everywhere.
@ahd
g|idle|做好事，收到禮物。這麼簡單？|A good deed, and then a present. That simple?
a|idle|沒有這麼簡單。|Not quite that simple.
g|idle|嗯。我想也是。|Mm. I thought not.
@vellamo
g|happy|海上的故事！先說好，我聽到船就會開始暈。|A sea story! I should warn you, I get queasy at the word "ship."
a|idle|這次不坐船。坐別的。|Nobody goes by ship in this one. They ride something else.
g|surprised|坐別的？！|Something else?!
@mizan
g|idle|禮物是什麼形狀？|What shape is the present?
a|idle|方的。一個盒子。|Square. It's a box.
g|happy|那裡面呢？裡面不一定是方的。|And inside? The inside needn't be square.
@chandani
g|nervous|有沒有小動物？|Are there any animals?
a|happy|有。一開始就有。|Yes. Right from the start.
g|happy|那我要坐近一點！|Then I'm sitting closer!
@shirin
g|happy|禮物！誰送的？|A present! Who from?
a|idle|一位公主。|A princess.
g|lovestruck|公主，送漁夫！快說快說！|A princess, to a fisherman! Go on, go on!

# recap
a|idle|漁夫的故事，前面我再說一次。很快。|The fisherman's story. Let me go over the beginning. It won't take long.
s|underwater
a|idle|有個年輕漁夫，救了一隻小烏龜。牠其實是海底的公主。|A young fisherman saved a little turtle. She was really the princess of the sea.
a|idle|公主請他去海底的宮殿。那裡太好玩，他忘了時間。|She invited him to her palace under the water. It was so lovely that he lost track of time.
a|idle|三天後他想念母親。公主送他一個盒子，叫他不要打開。|After three days he missed his mother. The princess gave him a box and told him not to open it.
s|shoreline-dusk|ocean
a|idle|他回到岸上，家不見了。大家說那個漁夫失蹤三百年了。|He went back, and his home was gone. That fisherman, people said, had been missing three hundred years.
a|idle|他坐在沙灘上，手裡只剩那個盒子。|He sat down on the sand. The box was all he had left.
@nadir
g|idle|一天等於一百年。我後來畫成一張表。|One day is a hundred years. I made a table of it afterwards.
g|nervous|表很整齊。看了心情不太好。|It's a very neat table. It isn't nice to look at.
@ahd
g|idle|他會打開。|He's going to open it.
g|sad|換成我，也會。|So would I.
@vellamo
g|nervous|上次聽到他找不到家，我把茶喝到鼻子裡了。|Last time, when he couldn't find his house, I got tea up my nose.
g|idle|這次我先把杯子放下。好，你說。|I'm putting the cup down this time. Right, go on.
@mizan
g|idle|盒子還是關著的。|The box is still closed.
g|happy|這是它最好看的時候。|That's when it's at its loveliest.
@chandani
g|sad|他的媽媽還在等他……|His mama's still waiting for him…
g|nervous|這、這次可以快一點回家嗎？|C-could he go home sooner this time?
@shirin
g|sad|去玩三天，回來過了三百年。哪有這種事。|You go away for three days, and it's three hundred years. How is that fair?
g|happy|好了，開盒子吧。我準備好了！|All right, open the box. I'm ready!

# 1
s|shoreline|ocean
a|idle|從前有個年輕漁夫，和母親住在海邊。家裡就他們兩個人。|Once a young fisherman lived by the sea with his mother. There were only the two of them.
a|idle|有一天，他看見幾個孩子圍著一隻小烏龜，用樹枝戳牠。|One day he saw some children poking a little turtle with sticks.
a|idle|他拿出身上的銅錢，把烏龜買下來，放回海裡。|He took out what coppers he had, bought the turtle from them, and let it go in the sea.
a|idle|第二天，海上浮起一隻大烏龜。牠說：「昨天那隻是我們的公主。」|The next day a great turtle rose from the water. "That was our princess yesterday," it said.
a|idle|牠又說：「公主想當面謝謝你，請坐到我背上來。」|"She would like to thank you in person," it went on. "Please climb on my back."
a|idle|我沒見過能坐人的烏龜。我想，大概有一頭驢子那麼大。|I've never seen a turtle you could ride. I imagine it was about the size of a donkey.
a|sad|這一句是我自己加的：他走的時候，母親在門口補網，沒有看見。|I added this line myself: when he left, his mother was mending nets by the door and didn't see.
@nadir
g|happy|海龜可以閉氣好幾個小時，很適合載人去海底！|Sea turtles can hold their breath for hours. They're perfect for carrying people to the bottom of the sea!
a|idle|那漁夫呢？|And the fisherman?
g|surprised|……啊。人只能閉一下下。|…Oh. People can only manage a moment.
g|nervous|牠應該先說明清楚。|It ought to have explained that first.
@ahd
g|surprised|他用買的。|He bought it.
g|idle|我會直接把樹枝搶走。可是那樣，孩子明天會去戳另一隻。|I'd have grabbed the sticks. But then tomorrow they'd find another one to poke.
a|idle|他給了錢，他們就高高興興走了。|He paid them, and off they went, quite happy.
g|happy|……他比我聰明。|…He's cleverer than I am.
@vellamo
g|happy|騎烏龜！不會暈船，也不用買船票！|Riding a turtle! No seasickness, and no fare!
g|nervous|等等，他沒有跟媽媽說一聲？|Wait, he didn't tell his mother?
a|sad|他以為很快就回來。|He thought he'd be back soon.
g|sad|大家出門的時候，都是這樣以為的。|Everybody thinks that when they leave.
@mizan
g|happy|龜殼中間的格子，是六邊形。|The plates in the middle of a turtle's shell are hexagons.
g|happy|六邊形可以一直拼下去，一點縫都沒有。我最喜歡六。|You can fit hexagons together forever without a gap. Six is my favourite.
a|happy|那你坐上去，大概不會看海。|If you rode it, I don't suppose you'd look at the sea.
g|nervous|……不會。我會一直低頭看。|…No. I'd be looking down the whole time.
@chandani
g|angry|怎麼可以戳牠！牠又沒有怎樣！|You can't poke him! He wasn't doing anything!
a|idle|你也會把牠買下來嗎？|Would you have bought him, too?
g|nervous|我、我會先大叫。然後再買下來。|I'd y-yell first. Then I'd buy him.
@shirin
g|idle|身上只剩幾個銅錢，拿去買烏龜，再把牠放走。|His last few coppers, and he spends them on a turtle, and then he lets it go.
g|surprised|這種客人來我的櫃檯，我會勸他三次。|If he came to my counter, I'd try to talk him out of it three times.
a|idle|勸不動呢？|And if you couldn't?
g|happy|那我就偷偷幫他墊。|Then I'd quietly put in the money myself.

# 2
s|underwater
a|idle|烏龜帶著他往下游。水越來越藍，他卻一點都不覺得悶。|The turtle swam down with him. The water grew bluer and bluer, yet he could breathe quite easily.
a|idle|海底有一座宮殿。聽說牆是珊瑚做的，屋頂鋪滿珍珠。|At the bottom stood a palace. They say the walls were coral and the roof was covered in pearls.
a|idle|我沒有去過海底，就把我見過最大的王宮，整座泡進水裡。|I've never been to the bottom of the sea. So I take the biggest palace I know and sink it, whole.
s|palace-hall
a|idle|公主出來接他，說：「謝謝你，昨天的烏龜就是我。」|The princess came out to meet him. "Thank you," she said. "I was the turtle yesterday."
a|idle|她請他吃飯，魚群在旁邊跳舞。桌上的菜，他一道都叫不出名字。|She gave him dinner while the fish danced. He couldn't name a single dish on the table.
a|idle|她說：「你想住多久，就住多久。」|"Stay as long as you like," she said.
a|idle|漁夫心想：「就住一天。明天回去，要把這些講給母親聽。」|"Just one day," he thought. "Tomorrow I'll go home and tell Mother all about it."
@nadir
g|surprised|那麼深的地方，水很重。珍珠屋頂會被壓碎！|The water's so heavy down there. A pearl roof would be crushed!
g|idle|除非裡面也都是水。裡外一樣重，就不會碎。|Unless it's full of water inside, too. If both sides weigh the same, it won't break.
a|happy|所以是一座裝滿水的宮殿。|So it's a palace full of water.
g|happy|嗯！那就合理了。|Mm! Then it makes sense.
@ahd
g|nervous|我不會游泳。|I can't swim.
a|surprised|那公主要謝你，怎麼辦？|Then how would the princess thank you?
g|idle|我在岸上跟她說：「不用謝。」|I'd stand on the shore and tell her, "There's no need."
g|nervous|……腳可以放進去。只有腳。|…I could put my feet in. Only my feet.
@vellamo
g|idle|「想住多久，就住多久」。這句話要小心。|"Stay as long as you like." Watch out for that one.
a|idle|為什麼？|Why?
g|happy|旅館老闆也都這樣講，最後都是算天數的！|Innkeepers say it, too, and they always charge by the day!
@mizan
g|idle|魚群跳舞的時候，會轉成一個大圓球。好幾千隻一起。|When fish dance, they turn together in one great ball. Thousands of them.
a|surprised|你看過？|Have you seen it?
g|nervous|沒有。有個水手告訴我的。我想了三天。|No. A sailor told me. I thought about it for three days.
@chandani
g|surprised|烏龜就是公主？！那、那我要對阿芒更好一點……|The turtle was the princess?! Th-then I'd better be nicer to Amang…
a|happy|你懷疑阿芒是公主？|You think Amang's a princess?
g|nervous|是王子啦！|A prince!
g|laughing|難怪牠吃東西那麼挑！哇嘎嘎！|No wonder he's so fussy about his food! Wakakaka!
@shirin
g|lovestruck|珍珠屋頂，公主親自來接，還有飯吃！|A pearl roof, a princess at the door, and dinner!
g|sad|我們錢莊中午只有硬掉的餅。|All we get for lunch at the bank is stale bread.
a|happy|換成你，會住幾天？|How long would you stay?
g|happy|先住一天。然後每天都說：「再住一天。」|One day. And then every day I'd say, "Just one more."

# 3
s|palace-court
a|idle|宮殿的四面，各有一扇大窗。每一扇外面，是不同的季節。|There was a great window on each side of the palace, and outside each one was a different season.
a|idle|東邊是春天，花都開了。南邊是夏天，有蟬在叫。|To the east it was spring, all in flower. To the south it was summer, and the cicadas were singing.
a|idle|西邊的葉子紅了。北邊下著雪，安安靜靜的。|To the west the leaves had turned red. To the north it was snowing, without a sound.
a|idle|公主帶他一扇一扇看過去。看完一圈，又想從頭再看。|The princess took him from window to window. When they'd been all the way round, he wanted to start again.
a|idle|他覺得，自己只在那裡過了三天。|He thought he'd been there three days.
a|idle|第三天，他停在下雪的窗前，心想：「母親一個人，窗關好了嗎？」|On the third day he stopped at the snowy window. "Mother's all alone," he thought. "Are her windows shut?"
a|sad|大家都記得那四扇窗。我會想到岸上那一扇，母親每晚替他留著燈。|Everyone remembers those four windows. I think of the one on shore, where his mother kept a lamp lit for him.
@nadir
g|surprised|四個季節同時在四邊？那太陽要有四個！|Four seasons on four sides, all at once? They'd need four suns!
g|happy|要是我，就把桌子放在正中間，四邊各記一本筆記。|I'd put my desk right in the middle and keep a notebook for each side.
a|idle|你會忘記回家。|You'd forget to come home.
g|nervous|……不會。你會來叫我吃飯。|…No, I wouldn't. You'd come and call me for dinner.
@ahd
g|idle|這地方好得過頭了。|This place is too good.
g|idle|不用做事，也沒有人說要付什麼。|He doesn't have to work, and nobody's mentioned a price.
a|idle|你會不放心？|It would worry you?
g|sad|我會睡不著。|I wouldn't sleep.
@vellamo
g|happy|一次看完春夏秋冬，這趟太划算了！|All four seasons in one trip! What a bargain!
g|sad|可是我懂。玩得最開心的時候，會忽然想到家裡的窗戶。|I get it, though. You're having the time of your life, and suddenly you think of the windows at home.
a|idle|然後呢？|And then?
g|nervous|然後就玩得沒有那麼開心了。|And then it isn't quite the time of your life.
@mizan
g|idle|春夏秋冬在四邊。他站在正中間。|The seasons are on the four sides. He's standing in the centre.
g|idle|所以時間沒有往前走，只是繞著他轉。|So time isn't going forward. It's only going round him.
a|surprised|……這樣說，我有點怕那個房間了。|…Now I'm a little afraid of that room.
g|nervous|嗯。很漂亮。可是你沒有提到門。|Mm. It's beautiful. But you haven't mentioned a door.
@chandani
g|happy|下雪那邊可以堆雪驢子！|You could build a snow donkey on the snowy side!
a|happy|搬到夏天那邊，就會融掉。|It would melt if you took it round to summer.
g|nervous|那、那他媽媽呢？有人幫她提水嗎？|B-but what about his mama? Is anyone helping her carry water?
a|sad|故事沒有提到。|The story doesn't mention it.
@shirin
g|lovestruck|公主每天陪他看窗外的風景……這就是約會嘛！|The princess looks out of the windows with him every day… That's courting!
g|sad|可是他想媽媽了。唉。|But he misses his mother. Oh dear.
a|idle|你會勸他留下來嗎？|Would you ask him to stay?
g|idle|不會。心已經走了，人留著，飯也不會好吃。|No. Once his heart's gone, dinner's no good, even if he's sitting there.

# 4
s|palace-hall-dusk
a|idle|漁夫說：「我想回去看看母親，過幾天再來。」|"I'd like to go and see my mother," he said. "I'll come back in a few days."
a|idle|公主沒有攔他。她拿出一個漂亮的盒子，放到他手上。|The princess didn't stop him. She brought out a beautiful box and put it in his hands.
a|idle|她說：「帶著它。可是不管發生什麼事，都不要打開。」|"Keep this with you," she said. "But whatever happens, don't open it."
a|idle|漁夫問：「裡面是什麼？」公主只是笑了笑。|"What's in it?" he asked. The princess only smiled.
s|underwater-dusk
a|idle|她送他到門口，看著烏龜越游越遠。|She went with him as far as the gate, and watched the turtle swim away.
a|idle|他一路把盒子抱在胸前。裡面一點聲音都沒有。|He held the box against his chest the whole way. There wasn't a sound from inside.
a|sad|如果是我寫，公主會多說一句。她知道他回去會看到什麼。|If I were writing it, the princess would say one thing more. She knew what he was going back to.
@nadir
g|idle|叫他不要打開，又不說為什麼。這樣不行。|She tells him not to open it, and doesn't say why. That won't do.
a|idle|為什麼不行？|Why not?
g|idle|他不知道危險在哪裡，就不知道要小心什麼。|If he doesn't know what the danger is, he doesn't know what to be careful of.
@ahd
g|angry|她知道，卻沒有說。|She knew, and she didn't say.
g|idle|應該告訴他，外面過了多少年。然後讓他自己選。|She should have told him how many years had gone by. Then let him choose.
a|idle|也許她不敢說。|Perhaps she didn't dare.
g|headache|……她是怕他難過，還是怕他不回來？|…Was she afraid he'd be hurt, or afraid he wouldn't come back?
@vellamo
g|idle|「不管發生什麼事，都不要打開」。好，這個盒子一定會開。|"Whatever happens, don't open it." Right, that box is getting opened.
a|happy|這麼肯定？|You're that sure?
g|happy|你說說看，哪個故事裡的盒子最後沒有開！|Name me one story where the box stays shut!
@mizan
g|idle|不能打開的盒子，其實有兩個。|When you can't open a box, there are really two of them.
a|idle|兩個？|Two?
g|idle|一個在手上，一個在心裡。心裡那個會越來越大。|One in your hands, and one in your mind. The one in your mind keeps getting bigger.
@chandani
g|nervous|會不會是吃的？放太久壞掉了，所以不能開？|Could it be food? And it's gone off, so he mustn't open it?
a|idle|你猜是什麼？|What do you think it is?
g|happy|蘿蔔！|Radishes!
a|happy|我想，應該沒有蘿蔔。|I don't think there are any radishes.
@shirin
g|sad|她還送他到門口……明明捨不得，還要笑。|She even walked him to the gate… She couldn't bear it, and she still smiled.
g|angry|直接說嘛！說一句「我會想你」有這麼難嗎！|Just say it! Is "I'll miss you" really so hard?
a|nervous|……有時候，很難。|…Sometimes it is.
g|surprised|等一下！你剛剛在想誰？！|Hang on! Who were you thinking of just now?!

# 5
s|white-salt-port-window
a|idle|他回到岸上。海灣還是那個海灣，山也還是那座山。|He came back to shore. The bay was the same bay, and the mountain was the same mountain.
a|idle|可是家不見了。那裡有一棵大樹，要兩個人才抱得住。|But his house was gone. There was a great tree in its place, so big it took two people to reach round it.
a|idle|路上的人，他一個都不認得。|He didn't know anyone he passed.
a|idle|他問：「住在這裡的漁夫呢？他的母親呢？」|"Where's the fisherman who lived here?" he asked. "Where's his mother?"
a|idle|有人說：「我爺爺講過這個故事。那個漁夫失蹤三百年了。」|"My grandfather used to tell that story," someone said. "That fisherman vanished three hundred years ago."
s|shoreline-dusk|ocean
a|idle|他走回沙灘坐下。手裡只剩那個盒子。|He walked back to the beach and sat down. The box was all he had left.
a|sad|沒有人說母親等了他幾年。我每次說到這裡，都想替她數。|Nobody says how many years his mother waited. Every time I get here, I want to count them for her.
@nadir
g|surprised|三天等於三百年。所以一天，就是一百年！|Three days is three hundred years. So one day is a hundred years!
g|nervous|他多看一會兒窗戶，岸上就有人從小孩變成老人。|He looks out of a window a bit longer, and on shore some child has turned into an old man.
a|sad|嗯。|Mm.
g|sad|……這個算出來了，可是我不喜歡。|…I worked it out. But I don't like it.
@ahd
g|sad|他只是想回家。|He only wanted to go home.
g|headache|沒有人做壞事。我不知道要怪誰。|Nobody did anything wicked. I don't know who to blame.
a|sad|這個故事裡，也許沒有那個人。|Perhaps there isn't anyone, in this story.
g|idle|那我陪他坐一會兒。|Then I'll sit with him for a while.
@vellamo
g|sad|那棵樹好可惡。|I hate that tree.
a|idle|樹？|The tree?
g|sad|它長得那麼好，好像什麼事都沒有發生過。|It's doing so well. As if nothing ever happened there.
g|nervous|……今天不打分數。你繼續。|…No marks today. Go on.
@mizan
g|idle|海灣沒有變，山沒有變。外面的形狀都一樣。|The bay hasn't changed, and the mountain hasn't changed. The outside is all the same shape.
g|sad|只有裡面換掉了。|Only the inside is different.
a|surprised|像一個盒子。|Like a box.
g|nervous|嗯。他坐在一個盒子裡，抱著另一個。|Mm. He's sitting in one box and holding another.
@chandani
g|sad|媽媽沒有等到他……|His mama never saw him come back…
g|sad|她一定每天都煮兩個人的飯。|I bet she made dinner for two every day.
a|sad|我也是這樣想的。|That's what I think, too.
g|nervous|姊姊，我可以坐你旁邊嗎？|Ariadne, can I sit next to you?
@shirin
g|surprised|三百年？！他才去了三天！|Three hundred years?! He was only gone three days!
g|angry|公主怎麼不講清楚！這種事要寫在合約第一行！|Why didn't she explain? That goes on the first line of the contract!
a|idle|你們錢莊會寫在第一行？|Does your bank put it on the first line?
g|nervous|……寫在最後一行。字很小。|…On the last one. In very small writing.

# fork
a|idle|每一種說法裡，他最後都打開了盒子。|In every telling, he opens the box in the end.
a|idle|不一樣的是，裡面飄出來的東西。今天說哪一種呢？|What's different is what comes out. Which shall it be today?

# end smoke
s|shoreline-dusk|ocean
a|idle|這是最多人知道的一種。盒子裡，只有一縷白色的煙。|This is the one most people know. There was nothing in the box but a wisp of white smoke.
a|idle|煙碰到他的臉。他的頭髮白了，背彎了，手上全是皺紋。|It touched his face. His hair went white, his back bent, and his hands were all wrinkles.
a|idle|原來他少掉的那三百年，公主都收在盒子裡，替他保管。|Those three hundred missing years were in the box. The princess had been keeping them for him.
a|idle|海那邊傳來公主的聲音：「我不是叫你不要打開嗎？」|Her voice came from across the water. "Didn't I tell you not to open it?"
a|idle|她說得很小聲，浪一來，就蓋過去了。|She said it so quietly that the next wave covered it.
a|idle|他抱著空盒子，在沙灘上一直坐到天黑。|He sat on the sand with the empty box in his arms until it was dark.
@after
a|idle|故事說到他變老，就停了。可是那天晚上，他還是要吃飯睡覺。|The story stops when he turns old. But that night he'd still have needed supper, and somewhere to sleep.
a|sad|在村裡的人眼裡，只是沙灘上多了一個不認識的老人。|To the people of the village, there was simply an old man on the beach they'd never seen before.
a|idle|如果是我寫，會有人走過去問他：「要不要來我家喝碗湯？」|If it were mine, someone would go over and ask him, "Would you like to come home for a bowl of soup?"
@nadir
g|idle|煙那麼輕，會往上飄。可是三百年應該很重才對。|Smoke's so light, it floats up. But three hundred years ought to be heavy.
a|idle|你覺得歲月有重量？|You think years weigh something?
g|idle|有。不然他的背不會彎。|They do. Or his back wouldn't have bent.
g|nervous|公主是在幫他保管。她只是忘了附說明。|She was looking after them for him. She just forgot to put in the instructions.
a|surprised|你不怪她？|You don't blame her?
g|nervous|我寫筆記也常常忘記寫說明。|I'm always leaving out the explanations in my notes.
g|happy|我今天回去就補。每一頁都補。|I'm going home to put them in tonight. On every page.
@ahd
g|idle|他答應過，不打開。|He was told not to open it.
a|idle|你覺得他做錯了？|You think he was wrong?
g|idle|錯了。可是我知道為什麼。|He was wrong. But I know why he did it.
g|sad|手上只剩一樣東西的時候，會想知道那是什麼。|When you've only got one thing left, you want to know what it is.
a|sad|……嗯。|…Mm.
g|idle|那碗湯，我來煮。|I'll make the soup.
a|nervous|你煮？|You will?
g|nervous|……我去買。|…I'll buy it.
@vellamo
g|idle|四扇窗、雪、盒子，最後全部收回來了。故事很緊湊。|The four windows, the snow, the box. It all comes back in at the end. That's tightly made.
a|idle|可是你的點心都沒有動。|But you haven't touched your sweets.
g|sad|因為太殘忍了啦！他只是去作客！|Because it's so cruel! He was only a guest!
g|sad|我有次出門太久，回來發現常去的茶攤不見了。|Once I was away so long that when I got back, my favourite tea stall was gone.
g|idle|我站在那裡一下午，不知道該去跟誰說。|I stood there all afternoon. I didn't know who to tell.
a|idle|你現在說了。|You've told someone now.
g|happy|對耶。……他煮的茶好難喝。我好想喝喔。|So I have. …His tea was terrible. I miss it so much.
@mizan
g|idle|煙沒有形狀。它一出來，就一直在變。|Smoke has no shape. As soon as it's out, it keeps changing.
g|happy|方方的盒子裡，裝著沒有形狀的東西。很有趣。|A square box, holding something with no shape at all. I like that.
a|idle|換成你，會打開嗎？|Would you have opened it?
g|idle|不會。我會先量它的外面。|No. I'd measure the outside first.
g|sad|……可是三百年，一個人量，太久了。|…But three hundred years is a long time to be measuring alone.
a|idle|你在難過嗎？|Are you sad?
g|nervous|好像是。從那碗湯開始的。|I think so. It started with the soup.
@chandani
g|sad|他變成老爺爺了……|He turned into an old grandpa…
g|idle|我們棚子裡也有一頭老驢子，名字就叫老爺爺。|There's an old donkey in our shed, too. His name's Grandpa.
a|idle|你都怎麼照顧牠？|How do you look after him?
g|idle|給牠吃軟的草，走路等牠，晚上多蓋一條毯子。|Soft hay, and I wait for him when we walk, and he gets an extra blanket at night.
g|happy|所以我會照顧漁夫！我有經驗！|So I can take care of the fisherman! I've had practice!
a|happy|那他就交給你了。|Then he's in your hands.
g|happy|好！湯要煮軟一點！|Okay! The soup has to be nice and soft!
@shirin
g|sad|所以公主一直在聽。她也在等他。|So the princess was listening all along. She was waiting, too.
a|idle|嗯。可是浪太大聲了。|Mm. But the waves were too loud.
g|angry|兩個人都在等，就是沒有人先開口！|They're both waiting, and neither of them says a word!
g|idle|我有個客人，每個月來問有沒有他的信。寄信的人就住隔壁街。|One customer comes every month to ask for a letter. The person who'd be writing it lives one street over.
a|surprised|隔壁街？|One street over?
g|happy|我受不了，直接帶他走過去了。|I couldn't stand it. I walked him there myself.
a|happy|後來呢？|And then?
g|lovestruck|後來他們請我吃喜糖！|And then they gave me wedding sweets!

# end crane
s|shoreline-dusk|ocean
a|idle|這是圖畫書裡的說法。海底過了三年，岸上過了七百年。|This is how the picture books tell it. Three years went by under the sea, and seven hundred on land.
a|idle|岸邊有座很舊的墳，是村裡替失蹤的漁夫立的。有個老人在看守。|On the shore was a very old grave, put up by the village for the lost fisherman. An old man was tending it.
a|idle|漁夫看著自己的墳，打開了盒子。|The fisherman looked at his own grave, and opened the box.
a|idle|三縷紫色的雲飄出來。他一下子老了七百歲。|Three wisps of purple cloud drifted out. All at once he was seven hundred years older.
s|sky-dusk|wind
a|idle|可是還沒有結束。他的手臂變成翅膀，整個人變成了一隻鶴。|But that wasn't the end. His arms became wings, and he turned into a crane.
a|idle|海面上浮起一隻烏龜。公主游出來找他了。|Down on the water, a turtle came up. The princess had swum out to find him.
a|idle|那裡的人說鶴能活一千年，烏龜能活一萬年。他們還在一起。|A crane lives a thousand years, people say there, and a turtle ten thousand. They're together still.
@after
a|idle|看守的老人，是我自己加的。總要有人記得去掃落葉。|I added the old man myself. Somebody has to remember to sweep up the leaves.
a|sad|他替一個不認識的人守著墳。那個人回來了，他也不知道。|He looked after the grave of someone he'd never met. And when that person came back, he never knew.
a|idle|如果是我寫，那隻鶴飛走以前，會先在他頭上繞一圈。|If it were mine, the crane would circle once above his head before it flew away.
@nadir
g|happy|鶴可以飛得很高，連雪山都飛得過去！|Cranes can fly really high. They even get over the snow mountains!
g|idle|可是一千年和一萬年，差了九千年。|But a thousand years and ten thousand are nine thousand apart.
a|surprised|你算了。|You worked it out.
g|nervous|後面那九千年，烏龜要自己過。|The turtle has to spend the last nine thousand by herself.
a|sad|那怎麼辦？|What should they do?
g|idle|前面那一千年，要過得很慢很慢。|Go very, very slowly through the first thousand.
@ahd
g|idle|這次是她來找他。|This time she came to him.
a|idle|嗯。她游出來了。|Mm. She swam out.
g|happy|這樣才公平。上次是他去。|That's only fair. He went to her last time.
g|idle|守墳的老人，也應該拿到工錢。|The old man at the grave ought to be paid, too.
a|happy|一隻鶴，要怎麼付工錢呢？|How does a crane pay someone?
g|idle|……一根羽毛。掉在他掃好的地上。|…One feather. Dropped where he's just swept.
a|happy|這個我要寫進去。|I'm putting that in.
@vellamo
g|surprised|變成鶴？！我完全沒有猜到！|A crane?! I never saw that coming!
a|idle|你不喜歡？|You don't like it?
g|happy|喜歡！一點道理都沒有，可是好好看！|I love it! It makes no sense at all, and it's gorgeous!
g|sad|也好啦。回不了家，有翅膀，哪裡都可以停。|Maybe it's for the best. He can't go home, but with wings he can stop anywhere.
a|idle|你呢？你想變成什麼？|What about you? What would you turn into?
g|happy|駱駝！走得很慢，可是哪裡都去過！|A camel! Slow, but it's been everywhere!
@mizan
g|idle|一個在天上，一個在海裡。|One's in the sky, and one's in the sea.
g|idle|鶴的影子會落在水面。烏龜游到影子裡，就是在一起。|The crane's shadow falls on the water. When the turtle swims into it, they're together.
a|surprised|我可以寫下來嗎？|May I write that down?
g|happy|可以。不過這個形狀，晴天才有。|You may. But you only get that shape on sunny days.
a|idle|陰天的時候呢？|And on cloudy days?
g|idle|陰天，就等。他們很會等。|On cloudy days they wait. They're good at it.
@chandani
g|happy|他變成小動物了！這個結局最好！|He turned into an animal! This is the best ending!
a|happy|你這麼喜歡？|You like it that much?
g|happy|當然！當動物，每天只要想吃什麼就好！|Of course! When you're an animal, all you have to think about is what to eat!
g|nervous|可是鶴飛累了怎麼辦？有地方休息嗎？|But what if he gets tired of flying? Is there somewhere to rest?
a|idle|也許會停在誰的屋頂上。|Perhaps he stops on somebody's roof.
g|happy|那我在屋頂放一盆水！|Then I'll put a bowl of water on ours!
g|laughing|烏龜也可以來！我們有水桶！哇嘎嘎！|The turtle can come, too! We've got a bucket! Wakakaka!
@shirin
g|lovestruck|她來找他了！變成烏龜，也要來找他！|She came for him! She turned into a turtle and came for him!
g|surprised|而且他變成老爺爺，她也沒有嫌棄！|And he'd turned into an old man, and she didn't even mind!
a|idle|那時候，他已經是一隻鶴了。|He was a crane by then.
g|happy|鶴很好看啊！脖子長，走路又優雅，我可以！|Cranes are handsome! Long neck, elegant walk. That works for me!
a|nervous|你可以什麼？|What works for you?
g|nervous|我是說這個結局！我可以接受這個結局！|The ending, I mean! I can accept the ending!

# end stars
s|sky
a|idle|這是最古老的說法。那座宮殿不在海底，在海上的一座仙島。|This is the oldest telling. The palace isn't under the sea, but on an enchanted island far out on the water.
a|idle|門口有十五個孩子來接他。他們都是天上的星星變的。|Fifteen children came to the gate to meet him. They were stars from the sky.
a|idle|七個是昴宿，八個是畢宿。他們喊：「烏龜公主的丈夫來了！」|Seven were the Pleiades, and eight were the Hyades. "The turtle princess's husband is here!" they called.
s|shoreline-dusk|ocean
a|idle|後來他回到岸上，打開盒子。飄出來的是一陣香氣。|Later, back on shore, he opened the box. What came out was a sweet scent.
a|idle|香氣變成公主的樣子，跟著雲飛走了。他再也見不到她了。|It took the shape of the princess and went away with the clouds. He would never see her again.
b|wind
a|idle|他朝著海的那一頭，唱了一首想念她的歌。|He turned to the far side of the sea and sang to her of how he missed her.
a|idle|過了一會兒，風把她的歌也送了回來。|After a while, the wind brought back a song from her.
@after
a|idle|我會想到那十五個星星的孩子。他們那天好高興。|I think of those fifteen star children. They were so happy that day.
a|sad|他要走的時候，沒有人寫他們怎麼了。也許他們還在門口等。|Nobody wrote what became of them when he left. Perhaps they're still waiting at the gate.
a|idle|如果是我寫，風會先繞到門口，讓他們也聽見那首歌。|If it were mine, the wind would go round by the gate first, so they could hear the song, too.
@nadir
g|surprised|昴宿和畢宿！那是真的！冬天晚上就看得到！|The Pleiades and the Hyades! They're real! You can see them on winter nights!
g|happy|它們在天上也是鄰居，一前一後，一起往西邊走！|They're neighbours up there, too. One goes ahead and the other follows, all the way west!
a|happy|所以那些孩子，今天晚上也在。|Then the children are there tonight as well.
g|idle|昴宿其實不只七顆。眼睛好的人，可以數到九顆。|There are more than seven in the Pleiades, actually. If your eyes are good, you can count nine.
g|nervous|多的那兩顆，可能是後來才跑到門口的。|The other two might've been late getting to the gate.
a|surprised|……我要把這句寫在頁邊。|…I'm writing that in the margin.
g|nervous|不要寫了。出來看比較快。|Don't write it. It's quicker to come outside and look.
@ahd
g|sad|他見不到她了，還是唱了。|He'd never see her again, and he still sang.
a|idle|你覺得有用嗎？|Do you think it helped?
g|idle|有。她回答了。|Yes. She answered.
g|headache|可是沒有人做錯，還是要分開。這裡我想不通。|But nobody did wrong, and they still have to part. I can't make sense of that.
a|idle|你想改哪裡？|What would you change?
g|idle|盒子。換成一個可以打開很多次的。|The box. I'd make it one you can open many times.
a|happy|裡面放什麼呢？|What would you put in it?
g|nervous|……放聲音。像你說故事的那種。|…A voice. The way you sound when you tell a story.
@vellamo
g|sad|只剩下聲音了喔。|So there's only her voice left.
a|idle|還有風。|And the wind.
g|idle|很會收尾。不讓他們見面，可是也沒有全部拿走。|That's a good way to end it. They don't get to meet, but it doesn't take everything away.
g|happy|我在船上試過！對著海大喊，過一會兒真的有回音！|I tried that on a ship once! I shouted at the sea, and after a bit there really was an echo!
a|happy|你喊了什麼？|What did you shout?
g|nervous|「有沒有人」。回來的也是「有沒有人」。|"Is anybody there?" And what came back was "Is anybody there?"
g|sad|……當時全船的人都笑了。|…The whole ship laughed at the time.
@mizan
g|idle|香氣沒有形狀。可是它記得公主的形狀。|A scent has no shape. But it remembered hers.
a|idle|這一點，沒有人解釋過。|No one's ever explained that part.
g|happy|不用解釋。這樣很好看。|It doesn't need explaining. It's lovely as it is.
g|idle|他的歌過去，她的歌回來。中間那一塊，就是海。|His song goes over, and hers comes back. What lies between them is the sea.
g|sad|……好大。|…It's so big.
a|sad|嗯。|Mm.
g|idle|幸好歌飛得過去。|It's a good thing songs can cross it.
@chandani
g|happy|星星小朋友！十五個！他們會排隊嗎？|Star children! Fifteen of them! Do they line up?
a|happy|七個一排，八個一排。|Seven in one row, and eight in the other.
g|nervous|可是漁夫沒有回去，他們會不會一直站著？腳會痠。|But the fisherman never went back. What if they're still standing there? Their feet will hurt.
a|sad|我也在想這個。|I was wondering that, too.
g|happy|那我們唱給他們聽！大聲一點，風就會送過去！|Then let's sing to them! If we're loud enough, the wind'll take it!
a|surprised|現在嗎？|What, now?
g|laughing|啦啦啦——！哇嘎嘎！阿芒也在外面叫！|La la laaa! Wakakaka! Amang's singing outside, too!
@shirin
g|sad|再也見不到，只能互相唱歌。我的心都要碎了。|They'll never meet again, and all they can do is sing. It's too much for me.
g|lovestruck|可是她有回耶！她真的有回！|But she answered! She really did answer!
a|idle|你也有一封信還沒有回吧。|You've a letter you haven't answered, I think.
g|nervous|我寫了十二張，都不敢寄。|I've written twelve. I don't dare send any of them.
a|idle|漁夫連郵差都沒有，還是唱了。|The fisherman didn't even have a messenger, and he still sang.
g|surprised|……你說得對！|…You're right!
g|happy|我明天就寄！寄第七張，那張字最漂亮！|I'm sending one tomorrow! Number seven. It's got the best handwriting!
`
});
