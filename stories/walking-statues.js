/* 〈會走路的石像〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   復活節島(拉帕努伊)。「老婆婆沒分到龍蝦,石像就倒了」出自勞特利奇 1919 年的書,1930 年代也有別人記過一樣的故事。
   重點:讓石像走路的不是國王,是煮飯的奶奶;大家都忘記她。
   停在:奶奶拿著空的龍蝦殼,看著路上還在走的石像。
   結尾:全部倒下(原本的傳說)／繩子和歌(2012 年十八個人真的讓一尊複製品走了一百公尺)／留了一隻腳(Ariadne 自己想的)。
   石像是當地人的祖先,用尊重的口吻。 */
TEA.stories.push({
  id: 'walking-statues',
  title: '會走路的石像|The Statues That Walked',
  blurb: '有一座島，山上刻了好多好大的石頭人。它們不是用搬的，是自己走到海邊去的。有一天，它們忽然不走了，因為一隻龍蝦。|There\'s an island where they carved great stone people out of a mountain. Nobody carried them. They walked down to the sea by themselves. And one day they stopped, because of a lobster.',
  region: 'pacific', place: '復活節島|Rapa Nui (Easter Island)',
  origin: '復活節島的傳說，當地人叫這座島「拉帕努伊」。一九一四年，一位英國女士在島上住了十七個月，把奶奶和龍蝦的故事寫進書裡。那些石像真的在，有將近一千尊，好多還躺在路邊。|A legend of Easter Island, which its own people call Rapa Nui. In 1914 an Englishwoman came, and stayed for seventeen months, and she put the story of the old woman and the lobster in her book. The statues are quite real. There are nearly a thousand, and many are still lying beside the road.',
  history: '讓石像走路的人，每個人說的都不一樣：有的說是首領，有的說是神，有的說是會唱咒語的人，也有人說是煮飯的奶奶。二〇一二年，十八個人用三條繩子，真的讓一尊複製品一晃一晃地走了一百公尺。留下一隻龍蝦腳的小學徒，是 Ariadne 加的。|People don\'t agree on who made them walk. Some say that it was a chief, and some say a god, and some say priests, chanting. And some say that it was the old woman who did the cooking. In 2012, eighteen people with three ropes really did get a copy to walk, rocking from side to side, for a hundred metres. The boy who saves a lobster leg is Ariadne\'s.',
  parts: ['山上的石頭人', '是誰叫它們走的', '一晃一晃', '大龍蝦', '空的殼'],
  endings: [
    { id: 'fall', title: '全部倒下|They All Fell Down', hint: '奶奶走到外面，說了一句話。|The old woman went outside, and said one thing.', source: '復活節島的傳說，勞特利奇一九一九年記錄|a legend of Rapa Nui, recorded by Katherine Routledge, 1919' },
    { id: 'ropes', title: '繩子和歌|Ropes and a Song', hint: '好幾百年以後，有人想知道，石像到底會不會走。|Hundreds of years later, somebody wanted to know if a statue could really walk.', source: '二〇一二年的實驗，當地也有唱石像走路的歌|an experiment of 2012; the island has a song about the walking statues, too' },
    { id: 'leg', title: '留了一隻腳|One Leg Left', hint: '有一個小學徒，手一直放在背後。|There was a boy who kept his hands behind his back.', source: 'Ariadne 自己想的|made up by Ariadne' }
  ],
  script: `
# open
a|happy|今天的故事裡，有好幾百個好大的石頭人。它們會走路。|There are hundreds of great stone people in today's story. They can walk.
a|idle|然後有一天，它們不走了。因為一頓飯。|And then one day they stopped. It was because of a meal.
@nadir
g|surprised|石頭會走路？！用什麼走？！它們有膝蓋嗎？！|Stones that walk?! What with?! Have they got knees?!
a|happy|沒有膝蓋，也沒有腳。|No knees. No feet, either.
g|happy|太好了！這題我要自己想！|Brilliant! I want to work this one out!
@ahd
g|idle|因為一頓飯。|Because of a meal.
a|happy|嗯。|Mm.
g|idle|那我懂。飯很重要。|I can understand that. Meals matter.
@vellamo
g|happy|會自己走路的貨！！不用駱駝！！我要訂一百個！！|Cargo that walks by itself!! No camels!! I'll take a hundred!!
a|nervous|它、它們有的比三層樓還高。|S-some of them are taller than a house.
g|happy|那訂五十個就好！|Then fifty will do!
@mizan
g|idle|石頭走路的時候，地會知道嗎？|When a stone walks, does the ground know?
a|happy|應該會。每一步都很重。|I should think so. They're heavy steps.
@chandani
g|happy|石頭人！！大大的！！可以抱嗎？！|Stone people!! Big ones!! Can you hug them?!
a|happy|抱得到一隻腳——啊，它們沒有腳。|You could hug a foot— Oh. They haven't got feet.
g|happy|那我抱肚子！|Then I'll hug the tummy!
@shirin
g|happy|石頭都會走路了，信怎麼還沒有到！|Even the stones can walk, and my letter still hasn't come!
a|happy|信、信可能也在路上一晃一晃的。|P-perhaps it's on its way, rocking from side to side.
g|happy|好，我原諒它！說吧！|All right, I forgive it! Go on!

# recap
a|idle|前面我說快一點。|I'll go quickly over the first part.
s|farmland
a|idle|島上的人在山上刻祖先的石像，要送到海邊去。石像會自己走，一晃一晃的。|The people of the island carved their ancestors out of the mountain, and sent them down to the sea. The statues walked by themselves, rocking from side to side.
a|happy|叫它們走的，不是國王，是煮飯的奶奶。可是從來沒有人注意到她。|It wasn't a king who told them to. It was the old woman who did the cooking. But nobody ever noticed her.
a|idle|石像還沒有眼睛，要走到海邊，站好了，才會放上去。|The statues had no eyes yet. Those were only put in when they'd reached the sea.
s|shoreline|ocean
a|nervous|有一天，大家抓到一隻好大的龍蝦，全部吃光了。奶奶回來，只看到空的殼。|One day the men caught a huge lobster, and ate it all up. When the old woman came back, there was only the empty shell.
@nadir
g|happy|我在家裡試過了！我學石像走路，從房間走到廚房！|I've been trying it out at home! I walked like a statue, from my room to the kitchen!
g|nervous|然後把一個花瓶撞倒了。快說奶奶怎麼了。|And I knocked over a vase. Quick, what does she do?
@ahd
g|idle|空的殼。我記得。|The empty shell. I remember.
g|idle|我那天回去，看了一下是誰在洗碗。|I went home, and had a look at who was doing the washing up.
@vellamo
g|nervous|我回去，把我們煮飯的大叔請到最前面坐！他嚇得湯都灑了！|I went back, and gave our cook the best seat! He got such a fright that he spilled the soup!
g|happy|他問我他是不是要被開除了！快說！|He thought that he'd got the sack! Go on!
@mizan
g|idle|路上的石像還在走。上次停在那裡。|The statues were still walking. That's where you left it.
g|happy|我有聽到它們的聲音。咚。……咚。|I could hear them. Thump. …Thump.
@chandani
g|sad|奶奶還餓著肚子！！我好擔心！！|She still hasn't had her dinner!! I've been so worried!!
g|happy|我帶了一塊餅來！不能給她，可是我帶了！|I brought some cake! I can't give it to her, but I brought it!
@shirin
g|sad|沒有人留給她……我想到這個就生氣，又想哭……|Nobody saved her any… It makes me so cross, and it makes me want to cry…
g|happy|好了，我兩種都準備好了！說吧！|Right, I'm ready for both! Go on!

# 1
s|shoreline|ocean
a|idle|大海的正中間有一座島，離哪裡都好遠。站在上面看出去，四面都是水。|There's an island right in the middle of the ocean, a long way from anywhere. Whichever way you look, there's only water.
a|idle|島上的人很想念他們的祖先。他們就到一座山上，用石頭刻出祖先的樣子。|The people there missed their ancestors. So they went to a mountain, and carved them out of the stone.
s|cave
a|happy|長長的臉，高高的鼻子，肚子圓圓的，兩隻手放在肚子旁邊。小的跟人一樣高，大的比三層樓還高。|They had long faces, and high noses, and round tummies, with a hand on either side. The small ones were as tall as a man. The big ones were taller than a house.
a|idle|刻一尊，要好多人敲好久。叩，叩，叩，整座山都是這個聲音。|It took a great many men, and a great many days. Tap, tap, tap. The whole mountain was full of it.
a|surprised|刻好以後，它們的臉上有一個地方是空的，要等走到海邊，站好了，才會放上去。|When they were finished, there was still something missing from their faces. It wasn't put in until they were standing by the sea.
q|石像的臉上，少了什麼？|What was missing?
o|嘴巴|The mouth
a|happy|嘴巴！嘴巴早就刻好了，閉得緊緊的。它們看起來都有一點嚴肅。|The mouth! They'd got those, shut very tight. They all look rather stern.
a|surprised|少的是眼睛。要等站好了，才放上白白的眼睛。大家說，那個時候祖先才會看見你。|It was the eyes. They put in white ones, once it was standing in its place. And only then, people said, could your ancestor see you.
o|眼睛|The eyes
a|surprised|眼睛，對了！要等站好了，才放上白白的眼睛。大家說，那個時候祖先才會看見你。|The eyes is right! They put in white ones, once it was standing in its place. And only then, people said, could your ancestor see you.
o|鬍子|The beard
a|happy|鬍子！石頭鬍子一定很重，走路會往前倒。|A beard! A stone one would be so heavy that they'd fall on their noses.
a|surprised|少的是眼睛。要等站好了，才放上白白的眼睛。大家說，那個時候祖先才會看見你。|It was the eyes. They put in white ones, once it was standing in its place. And only then, people said, could your ancestor see you.
q|end
r
a|idle|可是山在島的這一邊，海邊好遠。這麼重的石頭，要怎麼過去呢？|But the mountain was a long way from the shore. And they were so heavy. How were they going to get there?
@nadir
g|happy|所以它們走路的時候都沒有眼睛！閉著眼睛走！我也會！走三步！|So they've got no eyes when they walk! They do it blind! I can do that! For three steps!
g|idle|到了才睜開。那它們第一眼看到的，就是家裡的人。|And then they open them. So the first thing they see is their family.
@ahd
g|idle|想念的人，刻得那麼大。|They missed them, and they made them that big.
g|idle|這樣從很遠的地方，就看得到有人在。|So you can see from far away that there's someone there.
@vellamo
g|happy|好嚴肅的臉！！跟我們商會開會的時候一模一樣！！|What stern faces!! They're just like the guild, when we have a meeting!!
g|happy|而且他們也都沒有在看！哈哈哈！|And they aren't looking at anything, either! Ha ha ha!
@mizan
g|happy|眼睛最後才放。我畫臉也是。|They leave the eyes till last. So do I, when I draw a face.
g|idle|放上去以前是石頭。放上去以後，要跟它打招呼。|Before that, it's a stone. And after that, you've got to say hello.
@chandani
g|happy|肚子圓圓的！！手放在肚子旁邊！！好像剛吃飽！！|Round tummies!! With their hands on them!! They look as if they've just had dinner!!
g|happy|小驢子吃飽也是這樣！只是牠是躺著的！|Little donkeys do that, too! Only they lie down for it!
@shirin
g|idle|四面都是水……寫信也寄不出去，對不對？|Only water, all round… You couldn't post a letter, could you?
g|sad|所以他們才把想念的人刻出來。|So they carved the ones that they missed.

# 2
s|farmland
a|happy|島上的人都知道答案：石像是自己走過去的。|Everybody on the island knew the answer. The statues walked there.
a|idle|不過，要有人叫它們，它們才會走。那個人有一種力量，看不見，可是大家都感覺得到。|But they wouldn't walk until somebody told them to. It had to be someone with a certain power. You couldn't see it, but everyone could feel it.
a|surprised|她只要說：「起來。走吧。」石頭人就會從山上站起來，抖一抖灰塵，慢慢地走出去。|She only had to say, "Up you get. Off you go." And the stone people would stand up, and shake off the dust, and slowly walk away.
q|這個人是誰？|Who was she?
o|島上的女王|The queen
a|happy|女王！聽起來很對。不過女王的手很乾淨，這個人的手，都是煙的味道。|The queen! That sounds right. But a queen's got clean hands. This person's smelled of smoke.
a|surprised|是一位奶奶。她在山腳下，替刻石頭的人煮飯。|It was an old woman. She lived at the foot of the mountain, and cooked for the carvers.
o|力氣最大的石匠|The strongest carver
a|happy|力氣最大的！他推過。他推了一個早上，石像連眉毛都沒有動。|The strongest! He'd tried. He pushed for a whole morning, and the statue never moved so much as an eyebrow.
a|surprised|是一位奶奶。她在山腳下，替刻石頭的人煮飯。|It was an old woman. She lived at the foot of the mountain, and cooked for the carvers.
o|煮飯的奶奶|The old woman who did the cooking
a|surprised|煮飯的奶奶，對了！她住在山腳下，每天替刻石頭的人煮飯。|The cook is right! She lived at the foot of the mountain, and cooked for the carvers every day.
q|end
r
a|idle|她早上生火，煮地瓜，烤魚。吃完了，她把手擦一擦，走到外面，叫石像去走路。再回來洗碗。|In the morning she lit the fire, and boiled sweet potatoes, and baked fish. When they'd eaten she wiped her hands, and went outside, and set the statues walking. And then she came back and washed up.
a|happy|石像走遠了，她的碗也剛好洗完。|By the time the statues were out of sight, she'd just be drying the last bowl.
a|sad|刻石頭的人都很有名。大家記得哪一尊是誰刻的。奶奶的名字，寫書的人沒有記下來。|The carvers were famous. Everyone knew who'd made which. The old woman's name isn't in the book.
@nadir
g|surprised|叫石像走路，然後回去洗碗？！她把神蹟排在中飯後面？！|She makes statues walk, and then she goes and does the dishes?! She fits in a miracle after lunch?!
g|happy|這才是真正的高手！|Now that's a real expert!
@ahd
g|happy|煮飯的人最厲害。本來就是。|The cook's the strongest. Of course she is.
g|idle|他們有沒有跟她說過謝謝？|Did they ever thank her?
@vellamo
g|idle|我們商隊誰都可以換，就是煮飯的大叔不能換。他病了兩天，全部的人都在吵架。|I could replace anybody in my caravan, except for the cook. He was ill for two days, and everyone was at each other's throats.
g|happy|駱駝也是他在餵！仔細想想，整個商隊是他叫去走路的！|He feeds the camels, too! Come to think of it, he's the one who makes the whole thing walk!
@mizan
g|happy|手上都是煙的味道。|Her hands smell of smoke.
g|idle|她碰石頭的時候，石頭會覺得暖暖的。所以才想站起來。|When she touched the stone, it must have felt warm. That's why it wanted to get up.
@chandani
g|happy|奶奶一叫，它們就起來！！我也是這樣！！|She calls them, and up they get!! It's just like me!!
g|happy|我早上叫名字，三十三頭就站起來，抖一抖，走出去！|I call their names in the morning, and all thirty-three of them stand up, and shake themselves, and walk out!
@shirin
g|idle|大家都知道是誰刻的，不知道是誰煮飯的……|They all know who carved it, and nobody knows who cooked…
g|sad|書上連名字都沒有……那位寫書的女士怎麼不問一下啦！|There isn't even a name… Why didn't that lady ask?!

# 3
s|caravan-road
a|happy|石像走路的時候，全島的小孩都跑出來看。它們沒有腳，也沒有輪子，直直地站著，往前走。|When the statues walked, all the children on the island ran out to watch. They'd got no feet, and no wheels. They stood up straight, and they went forward.
q|石像是怎麼走的？|How did they walk?
o|左邊晃一下，右邊晃一下|A rock to the left, a rock to the right
a|surprised|一晃一晃，對了！左邊往前一點，右邊再往前一點。咚。咚。像一個吃太飽的人。|Rocking is right! A bit to the left, and a bit to the right. Thump. Thump. Like someone who's had too much dinner.
o|一跳一跳|They hopped
a|happy|用跳的！好好笑。可是跳一下，整座島都會震一下，晚上大家就不用睡了。|They hopped! That'd be so funny. But the whole island would have shaken, and nobody would have got any sleep.
a|surprised|它們是左邊晃一下，右邊晃一下。咚。咚。像一個吃太飽的人。|They rocked, a bit to the left, and a bit to the right. Thump. Thump. Like someone who's had too much dinner.
o|躺下來用滾的|They lay down, and rolled
a|happy|用滾的！到了海邊，鼻子就磨平了。祖先會生氣的。|Rolled! They'd have had no noses left by the time they reached the sea. Their ancestors would've been cross.
a|surprised|它們是左邊晃一下，右邊晃一下。咚。咚。像一個吃太飽的人。|They rocked, a bit to the left, and a bit to the right. Thump. Thump. Like someone who's had too much dinner.
q|end
r
a|idle|走得很慢。一天走一點點，累了就站在路邊休息，頭上停一隻鳥。|They went very slowly, only a little way in a day. When they were tired they'd have a rest by the road, with a bird on their heads.
a|idle|小孩跟在旁邊，學它們走路，走到吃晚飯的時間，才被叫回家。|The children followed along, copying their walk, till they were called in to supper.
a|happy|有的石像會自己選地方。走到一個喜歡的海灣，就轉過身，不走了。|Some of them chose their own place. They'd come to a bay that they liked, and turn round, and stay.
a|happy|傍晚，奶奶會站在門口看，好像在看自己的小孩放學。|In the evening the old woman would stand at her door and watch, as if they were her own children, coming home from school.
a|happy|放學那一句是我自己加的：我覺得，叫它們起床的人，也會想知道它們走到哪裡了。|I made up that last bit: if you're the one who gets them up, you'd like to know how far they've got.
@nadir
g|happy|（站起來，兩隻手貼著肚子，左邊晃一下，右邊晃一下）|(standing up, with his hands on his tummy, and rocking to the left, and to the right)
g|surprised|真的會往前！！每晃一下，底下就轉一點點！！這個很合理！！不用膝蓋！！|I'm going forward!! Every time you rock, you turn a tiny bit!! It makes sense!! You don't need knees!!
@ahd
g|happy|頭上停一隻鳥。|A bird on its head.
g|idle|走得慢，沒有人催。這樣很好。|They go slowly, and nobody hurries them. That's good.
@vellamo
g|happy|左邊，右邊，咚，咚！！這就是我卸完貨走去客棧的樣子！！|Left, right, thump, thump!! That's me, walking to the inn when we've unloaded!!
g|happy|而且我也會自己選地方坐下來，然後不走了！|And I pick my own spot, too, and sit down, and nobody can shift me!
@mizan
g|happy|走到喜歡的海灣，就轉過身。|They came to a bay that they liked, and turned round.
g|idle|它們沒有眼睛，可是知道哪裡好看。|They'd got no eyes, and they still knew where it was beautiful.
@chandani
g|happy|哈哈哈！！吃太飽的石頭！！我要學！！|Wakakaka!! A stone that's had too much dinner!! Let me try!!
g|happy|（一晃一晃，走到窗邊，又一晃一晃走回來）|(rocking all the way to the window, and rocking all the way back)
@shirin
g|happy|這個走法我知道！我第一次穿高跟鞋就是這樣去上班的！|I know that walk! That's how I got to work, the first time that I wore heels!
g|happy|咚，咚，咚！主管還以為是來查賬的！|Thump, thump, thump! My manager thought that it was the auditors!

# 4
s|shoreline|ocean
a|idle|有一天，奶奶去山的另一邊挖地瓜，要到晚上才回來。她把飯先煮好，放在火旁邊。|One day the old woman went to the far side of the mountain, to dig sweet potatoes. She'd be gone till evening. She'd cooked their meal, and left it by the fire.
a|surprised|那天下午，有一個人潛到海裡，在石頭洞裡看到兩根長長的鬚。是一隻龍蝦，比他的手臂還長。|That afternoon, one of the men was diving. And in a hole in the rocks he saw two long feelers. It was a lobster, longer than his arm.
s|cave
a|happy|三個人才把它抬回山上。大家生了火，整座山都是香味。敲石頭的聲音，一個一個停下來了。|It took three men to get it back up the mountain. They lit a fire, and the smell went everywhere. And one by one, the hammers fell silent.
a|happy|他們一邊吃，一邊笑，手上都是油。有人說：「要不要留一點？」有人說：「有啊，還有好多。」|They ate, and they laughed, and their fingers were all greasy. "Shouldn't we save some?" said someone. "There's plenty," said somebody else.
a|sad|我總會想，問要不要留一點的那個人，後來是不是一直記得自己問過。|I always wonder about the one who asked. Did he remember, afterwards, that he'd thought of it?
a|idle|然後就沒有了。連最小的一隻腳，都吸得乾乾淨淨。|And then there wasn't. They'd sucked it clean, right down to the very smallest leg.
q|吃完以後，他們忘記做什麼？|What did they forget to do?
o|把火弄熄|Put out the fire
a|idle|火他們有弄熄，刻石頭的人很小心。可是有一樣東西，還在火旁邊。|They did put it out. Carvers are careful. But there was something still lying beside it.
a|surprised|他們忘記把殼藏起來。紅紅的，好大一個，就放在奶奶每天坐的地方。|They forgot to hide the shell. There it was, bright red, and enormous, right in the place where she always sat.
o|把殼藏起來|Hide the shell
a|surprised|藏殼，對了！紅紅的，好大一個，就放在奶奶每天坐的地方。|The shell is right! There it was, bright red, and enormous, right in the place where she always sat.
o|再去抓一隻|Catch another
a|idle|再抓一隻！如果他們有想到，天黑以前還來得及。沒有人想到。|Catch another! If they'd thought of it, there was still time before dark. Nobody did.
a|surprised|他們忘記把殼藏起來。紅紅的，好大一個，就放在奶奶每天坐的地方。|They forgot to hide the shell. There it was, bright red, and enormous, right in the place where she always sat.
q|end
r
@nadir
g|nervous|「有啊，還有好多。」我知道這句！每個人都以為別人會留！|"There's plenty." I know that one! Everybody thinks that somebody else is saving some!
g|sad|姊，上次的核桃餅……我以為你吃過了。|Sis, about that walnut cake… I thought you'd had yours.
@ahd
g|idle|有人問了。「要不要留一點？」|One of them did ask. "Shouldn't we save some?"
g|angry|問完，他也繼續吃。|And then he went on eating.
@vellamo
g|nervous|完了完了完了。|Oh no, oh no, oh no.
g|idle|我寧願得罪收稅的，得罪海盜，也不要得罪煮飯的。這個連小孩都知道！|I'd sooner cross a tax man, or a pirate, than cross the cook. Every child knows that!
@mizan
g|sad|放在她每天坐的地方。|In the place where she always sat.
g|idle|他們知道她坐哪裡。可是吃的時候，沒有看到那裡是空的。|They knew where she sat. But all through that meal, they never saw that it was empty.
@chandani
g|surprised|都沒有留！！一口都沒有！！|They didn't save any!! Not one bite!!
g|sad|餵飯的時候，誰還沒來，我都會先把牠的放旁邊。這不是最簡單的事嗎……|At feeding time, if somebody isn't there, I put theirs to one side. Isn't that the easiest thing in the world…
@shirin
g|sad|我們辦公室訂點心，也漏掉過一個人。她說「沒關係，我不餓」。|We ordered cakes at the office, once, and left somebody out. "It's all right," she said, "I'm not hungry."
g|sad|沒有人真的「沒關係」啦！！|Nobody ever really means "it's all right"!!

# 5
s|farmland-dusk
a|idle|奶奶背著一大袋地瓜，走了好遠的路回來。她遠遠就聞到香味了。她想：今天有好吃的。|The old woman came home a long way, with a great sack of sweet potatoes on her back. She could smell it from far off. There's something good tonight, she thought.
a|happy|她走快了一點。|She walked a little faster.
s|private-courtyard-dusk
a|sad|火旁邊沒有人。只有一個好大的紅色的殼，放在她的位子上。她把袋子放下來，彎下腰，看了看裡面。|There was nobody by the fire. There was only a huge red shell, in her place. She put down her sack, and bent over, and looked inside.
q|奶奶說了什麼？|What did the old woman say?
o|「沒關係，我不餓」|"It's all right, I'm not hungry"
a|sad|她以前都是這樣說的。說了好多年。可是這一次，她說不出來。|She'd always said that. She'd been saying it for years. But this time, it wouldn't come out.
a|sad|她說的是：「連一隻腳，都沒有留給我。」|What she said was, "They didn't even leave me a leg."
o|「連一隻腳都沒有留給我」|"They didn't even leave me a leg"
a|sad|連一隻腳……對了。她說得很小聲，沒有人聽到。|Not even a leg… That's right. She said it very quietly, and nobody heard.
o|「是誰吃的？」|"Who ate it?"
a|idle|她不用問。每一個人的手指頭都油油的，每一個人都不敢看她。|She didn't need to ask. They'd all got greasy fingers, and not one of them would look at her.
a|sad|她說的是：「連一隻腳，都沒有留給我。」|What she said was, "They didn't even leave me a leg."
q|end
r
a|idle|每次寫到這裡，我都想先把書放下，去煮一碗湯給她。|Whenever I get to this part, I want to put down the book, and go and make her some soup.
a|idle|山洞裡，大家你看我，我看你。沒有人先走出去。|In the caves, the men looked at one another. Nobody wanted to be the first to go out.
a|nervous|她站起來，把手擦一擦，走到外面。路上還有好多石像，一晃一晃，正在往海邊走。咚。咚。|She stood up, and wiped her hands, and went outside. There were a great many statues still out on the road, rocking down to the sea. Thump. Thump.
@nadir
g|nervous|她要說話了。她每次擦完手就要說話了。|She's going to say something. She always does, when she's wiped her hands.
g|sad|她本來走得很快的……因為她以為有留她的……|She'd been walking faster… She thought that they'd saved her some…
@ahd
g|sad|「今天有好吃的。」|"There's something good tonight."
g|idle|不是龍蝦的事。|It isn't about the lobster.
@vellamo
g|sad|……我笑不出來了。|…I can't laugh at this.
g|idle|她不是第一天生氣。是第一天有證據。|It isn't the first day that she's been angry. It's the first day that she's had proof.
@mizan
g|sad|她彎下腰，看了看裡面。她還是有看一下。|She bent over, and looked inside. She did still look.
g|idle|石像沒有眼睛，它們還不知道。|The statues haven't got any eyes. They don't know yet.
@chandani
g|sad|（把自己的餅剝一半，放在旁邊的空椅子上）|(breaking her cake in half, and putting one piece on the empty chair beside her)
a|idle|……給奶奶的？|…Is that for her?
g|idle|嗯。先放著。|Mm. I'll just leave it there.
@shirin
g|sad|她走快了一點……你為什麼要寫這一句啦……|She walked a little faster… Why did you have to put that in…
g|angry|一隻腳！！一隻腳有多難！！|One leg!! How hard is it to leave one leg?!

# fork
a|idle|天快黑了。奶奶站在門口，看著那些石頭人。大家都躲在山洞裡，不敢出來。|It was nearly dark. The old woman stood at her door, and looked at the stone people. The carvers were all in the caves, and didn't dare come out.
a|idle|後來怎麼樣，有三種說法。你選。|There are three ways to go on from there. You choose.

# end fall
s|caravan-road-dusk|wind
a|nervous|奶奶說：「倒下來。不要再走了。」|"Fall down," said the old woman. "Don't walk any more."
a|surprised|咚。第一尊倒下來了，臉朝下，趴在草地上。第二尊，第三尊，從山腳一直到海邊，一尊一尊，全部倒了。|Thump. The first one went down, flat on its face in the grass. Then the second, and the third. From the mountain to the sea, one after another, they all fell.
a|nervous|颳起大風，下起大雨。刻石頭的人把石斧丟在地上，全部跑了，再也沒有回來。|A great wind got up, and it poured. The carvers dropped their stone axes, and ran, and never came back.
s|cave
a|idle|石斧到現在還在那裡。山上還有好多刻到一半的石像，鼻子刻好了，耳朵還沒有。|The axes are still lying there. And up on the mountain there are still a great many statues half done, with a nose, and no ears.
s|shoreline-dusk|ocean
a|sad|躺在路上的那些，眼睛一直沒有放上去。它們到現在，還沒有看過海。|The ones that fell on the road never got their eyes. They still haven't seen the sea.
a|happy|後來的事是我自己加的：下過雨，奶奶拿了一塊布，去幫它們把臉上的泥巴擦掉。她不是生它們的氣。|I made up what came next: after the rain, the old woman took a cloth, and went and wiped the mud from their faces. She wasn't angry with them.
@after
a|idle|那位英國女士去看的時候，光是一條路上，就躺著二十幾尊。她一尊一尊地量，畫了好久的地圖。|When the Englishwoman went to look, there were more than twenty lying along just one of the roads. She measured every one, and spent months on her map.
a|sad|她在書裡寫，沒有人說得出來它們是怎麼動的。可是有一位老人告訴她，是因為龍蝦。|Nobody could tell her how they'd been moved, she says. But they did tell her about the lobster.
@nadir
g|sad|全部的石像……鼻子刻好了，耳朵還沒有……|All those statues… With a nose, and no ears…
a|sad|嗯。|Mm.
g|idle|他們一直在算石頭有多重，要多少人推。沒有人把奶奶算進去。算式裡少了一項，答案就倒了。|They were always working out how heavy the stone was, and how many men they'd need. Nobody put her in the sum. There was something missing, and so the answer fell over.
a|surprised|……對。|…Yes.
g|idle|姊，我們家的算式，你是不是也沒有把自己放進去？|Sis, in the sum for our house, have you left yourself out, too?
a|nervous|……我、我有。放在後面。|…N-no. I'm in it. I'm at the end.
g|happy|放前面！核桃餅我去買！買兩塊！|Go to the front! I'm going to go and buy a walnut cake! Two!
@ahd
g|idle|她說「不要再走了」。|"Don't walk any more," she said.
a|sad|嗯。|Mm.
g|idle|她可以叫石像去壓他們。她沒有。她只是不做了。|She could have told the statues to fall on them. She didn't. She just stopped doing it.
g|headache|然後大家才發現，一直是她在做。|And then they found out that it had been her, all along.
a|idle|你覺得她後悔嗎？|Do you think she was sorry?
g|idle|石像的部分，有。所以她去擦臉。人的部分，沒有。|About the statues, yes. That's why she wiped their faces. About the men, no.
@vellamo
g|sad|一隻龍蝦，換了全島的石像。這是我聽過最貴的一頓飯。|One lobster, for all the statues on the island. That's the most expensive dinner I've ever heard of.
a|sad|嗯。|Mm.
g|idle|其實不是龍蝦貴。是那麼多年都沒有付，利息一次算清。|It isn't the lobster. They hadn't paid for years. And it all came due at once.
g|happy|好！我決定了！明天開始，煮飯的大叔第一個吃！|Right! I've decided! From tomorrow, the cook eats first!
a|happy|他會說「不用啦」。|He'll say, "Oh, no need."
g|happy|我就說：「你去看看那些石頭！」|And I'll say, "Go and look at those statues!"
@mizan
g|sad|還沒有看過海。|They haven't seen the sea.
a|sad|只差一點點路。|They'd nearly got there.
g|idle|趴著的那些，臉對著草。它們會聽到草長的聲音。|The ones that fell on their faces are looking at the grass. They must be able to hear it grow.
g|idle|奶奶幫它們擦臉。那個時候，它們知道是她。手上有煙的味道。|She wiped their faces. They'd have known that it was her. Her hands smelled of smoke.
a|surprised|……嗯。|…Yes.
g|happy|那就不是一個人倒在那裡。|Then they weren't lying there all alone.
@chandani
g|sad|石頭人好可憐……它們又沒有吃龍蝦……|The poor stone people… They never had any lobster…
a|sad|嗯，它們什麼都沒有做。|No. They hadn't done anything.
g|happy|可是奶奶有去擦臉！我就知道她很好！她是肚子餓又難過，才會那樣說的！|But she went and wiped their faces! I knew that she was nice! She was hungry, and sad, and that's why she said it!
g|idle|我肚子餓的時候也會對小黑大聲。後來我會去跟牠說對不起，再一起吃。|When I'm hungry I shout at Blackie, too. And then I say sorry, and we have our dinner.
a|happy|那幾個人應該帶著龍蝦去找她的。|Those men ought to have taken her a lobster.
g|happy|對！！兩隻！！|Yes!! Two!!
@shirin
g|sad|石斧還丟在地上……他們寧願跑掉，也不肯回去說一句對不起……|Their axes are still lying there… They'd rather run away than go back and say sorry…
a|sad|說對不起，好像比刻石頭還難。|It seems to be harder than carving.
g|idle|我們後來有補買點心給那個同事。可是大家都放在她桌上就跑了，沒有人說話。|We did buy that girl a cake, afterwards. But everyone just put it on her desk and ran. Nobody said a word.
a|idle|你也跑了嗎？|Did you run, too?
g|sad|……我跑第一個。|…I ran first.
g|happy|明天我去跟她說。隔了兩年也要說！|I'm going to tell her tomorrow. It's been two years, and I'm still going to!

# end ropes
s|sky
a|idle|好幾百年過去了。外面的人坐船來，坐飛機來，看著那些石像，一直搖頭：這麼重，怎麼可能會走？|Hundreds of years went by. People came from outside, on ships, and later through the air. They looked at the statues, and shook their heads. They're so heavy. How could they walk?
a|idle|有人說是用滾的，有人說是用拖的，還有人說是天上的人幫忙搬的。島上的人每次都說：「它們是走過去的。」沒有人相信。|They'd been rolled, said some. They'd been dragged, said others. Some said that people from the sky had done it. "They walked," said the islanders, every time. Nobody believed them.
s|caravan-road
a|surprised|後來有兩個人想，為什麼不先相信他們呢？他們照著做了一尊，把繩子綁在頭上，左邊一群人，右邊一群人，後面一群人。|And then two men thought, why don't we try believing them? They made a copy, and tied ropes to its head. There was one lot of people on the left, and one lot on the right, and one lot behind.
a|happy|左邊拉一下，右邊拉一下。大家一起喊，喊成一首歌。石像晃了晃，咚，往前走了一步。|They pulled to the left, and they pulled to the right. They all called out together, till it turned into a song. The statue rocked. Thump. And it took a step.
a|surprised|只有十八個人。他們讓四噸重的石頭人，走了一百公尺。|There were only eighteen of them. And they walked a stone man of four tons for a hundred metres.
a|happy|島上本來就有一首歌，唱石像走路的事，一直都有人在唱。|There'd always been a song on the island, about the statues walking. People had been singing it all along.
@after
a|idle|也有人不同意，說那只是表演。大家到現在還在吵。|Not everyone agrees. Some say that it was only a stunt. They're still arguing about it.
a|happy|這一句是我自己加的：十八個人拉了那麼久的繩子，總要有人煮飯。所以奶奶還是在裡面。|I'll add this myself: if eighteen people have been pulling on ropes all day, then somebody's got to cook. So she's still in it.
@nadir
g|surprised|真的走了！！真的走了！！跟我剛才想的一樣！！|It really walked!! It really walked!! It's just what I worked out!!
a|happy|嗯，你晃到窗邊的時候，我就很想告訴你。|I was longing to tell you, when you were rocking about.
g|happy|而且他們為什麼會去試？因為他們先當作島上的人說的是真的！！|And why did they try it? They began by supposing that the islanders were telling the truth!!
g|idle|其他人都說「不可能」，然後就去想別的。最重要的線索，有人每天在唱給他們聽耶。|Everybody else said, "Impossible," and went off to think of something else. The best clue there was, and people were singing it to them every day.
a|idle|你會寫在筆記本第幾頁？|Which page are you going to put that on?
g|happy|封面！|The cover!
@ahd
g|idle|島上的人說了好幾百年。沒有人相信。|They'd been saying it for hundreds of years. And nobody believed them.
a|sad|嗯。|Mm.
g|idle|不是沒有證據。是不想聽他們說。|It isn't that there wasn't any proof. They didn't want to hear it from them.
g|happy|後來那兩個人先聽，再做。順序對了，石頭就走了。|Then those two listened first, and did it after. They got it in the right order, and the stone walked.
a|happy|你喜歡這個結尾嗎？|Do you like this ending?
g|happy|嗯。十八個人，一起喊。有一點想去拉。|Mm. Eighteen people, all calling out together. I'd rather like to pull.
@vellamo
g|happy|一起喊，喊成一首歌！！我就說！！搬東西一定要唱歌！！|They all called out, and it turned into a song!! What did I tell you!! You can't shift a thing without singing!!
a|happy|你真的說過。|You did.
g|happy|那個後面拉繩子的最重要！前面的人都在往前，要有一個人負責不要讓它倒！|The ones behind matter most! Everyone else is pulling it forward, and somebody's got to stop it falling on its face!
g|idle|……我們商隊，後面那個就是煮飯的大叔。他都走最後一個。|…In my caravan, that's the cook. He always walks last.
a|surprised|所以還是他。|So it's him again.
g|happy|還是他！！我要給他加薪！！|It's him again!! I'm giving him a raise!!
@mizan
g|happy|繩子綁在頭上，左邊，右邊。遠遠看，它像在跳舞。|With ropes round its head, going left, and right. From a long way off it'd look as if it was dancing.
a|happy|大家也是。|So would the people.
g|idle|拉繩子的人，也要跟著它晃。不然會被拉倒。|You've got to rock with it, when you pull. Or else you'd fall over.
g|idle|所以不是人讓石頭走。是人跟石頭，一起找到一個拍子。|So they didn't make it walk. They and the stone found a rhythm together.
a|surprised|……我覺得奶奶會說一樣的話。|…I think that's what the old woman would say.
g|happy|她會說得比較短。「走吧。」|She'd say it shorter. "Off you go."
@chandani
g|happy|走了！！走了！！它又走了！！|It walked!! It walked!! It's walking again!!
a|happy|隔了好幾百年。|After hundreds of years.
g|happy|它一定很高興！躺那麼久，腳都麻了！|I bet it was so happy! After lying down for all that time, its legs must have gone to sleep!
a|happy|它沒有腳。|It hasn't got any legs.
g|happy|肚子麻了！！|Its tummy had gone to sleep!!
g|idle|而且有好多人陪它走。以前是自己走，現在有人牽。這樣也很好。|And there were all those people with it. It used to walk by itself, and now there's somebody holding on. That's nice, too.
@shirin
g|happy|哇……島上的人聽到，一定想說：「我就說嘛！！」|Oh… The islanders must have wanted to say, "We told you so!!"
a|happy|應該說了。|I expect that they did.
g|happy|說大聲一點！！我幫你們說！！「我！就！說！嘛！！」|Say it louder!! I'll say it for you!! "WE! TOLD! YOU! SO!!"
g|idle|錢莊也有這種事。倒茶的伯伯說那個櫃子會倒，說了五年，沒有人理他。|We had one of those at the bank. The old man who does the tea said that a cupboard was going to fall over. He said it for five years, and nobody took any notice.
a|nervous|後、後來呢？|And th-then?
g|happy|倒了！裡面全部都是主管的獎盃！他只說了一句：「茶要涼了。」|It fell over! It was full of my manager's trophies! And all he said was, "Your tea's getting cold."

# end leg
s|private-courtyard-dusk
a|nervous|這個時候，山洞裡走出一個人。是最小的學徒，兩隻手一直放在背後，臉紅紅的。|And just then, somebody came out of the caves. It was the youngest of the carvers, with a red face, and both hands behind his back.
a|surprised|他說：「奶奶，我、我本來要早一點拿來的。可是他們說，只留一隻腳，更丟臉。」|"I w-wanted to bring it sooner, Grandmother," he said. "But they said that one leg's worse than nothing."
a|sad|他把手伸出來。一片葉子包著一隻龍蝦腳，小小的，已經冷掉了。|He held out his hands. There was a leaf, and wrapped up in it was one lobster leg. It was very small, and it had gone cold.
a|idle|奶奶看了好久。她坐下來，把那隻腳剝開，一點一點吃。吃了好久好久。誰都不敢說話。|The old woman looked at it for a long time. And then she sat down, and cracked it, and ate it, a tiny bit at a time. She took ages. Nobody dared say a word.
a|happy|吃完，她說：「好吃。」又說：「明天你們煮。」|When she'd finished, she said, "That was good." And then she said, "Tomorrow, you're cooking."
s|caravan-road-dusk
a|idle|路上的石像都停在那裡，沒有倒，也沒有走。它們在等她吃完飯。|Out on the road the statues had all stopped. They hadn't fallen, and they weren't walking. They were waiting for her to finish her dinner.
s|farmland
a|happy|第二天，刻石頭的人煮了一鍋好難吃的湯。奶奶坐在最中間的位子，喝完了，擦擦手，說：「走吧。」咚。咚。|The next day the carvers made a really horrible soup. The old woman sat in the middle, and drank it all up, and wiped her hands. "Off you go," she said. Thump. Thump.
@after
a|happy|這個結尾，整個都是我自己想的。書裡沒有這個小學徒。|I made up this whole ending. There's no boy in the book.
a|idle|可是我一直在想：那麼多人裡面，真的沒有一個人想到她嗎？也許有，只是他不好意思拿出來。|But I kept thinking, out of all those men, did nobody really think of her? Perhaps somebody did. Only he was too embarrassed to say so.
@nadir
g|happy|他有留！！有一個人有留！！|He saved some!! Somebody saved some!!
a|happy|一隻腳。|One leg.
g|idle|「只留一隻腳，更丟臉。」……我懂。我有時候想道歉，可是覺得只說一句對不起太少了，就都沒有說。|"One leg's worse than nothing…" I know that one. Sometimes I want to say sorry, and I think that just sorry's too small. And so I don't say anything.
a|idle|後來呢？|And then what?
g|happy|後來發現，零跟一差很多！一跟二差不多！|And then I found out that there's a huge difference between none and one! Between one and two there's hardly any!
a|surprised|……你今天好會算。|…You're very good at sums today.
g|happy|對不起，核桃餅是我吃的！兩塊都是！|I'm sorry, I ate the walnut cake! Both pieces!
@ahd
g|idle|他把手放在背後。|He'd got his hands behind his back.
a|happy|嗯。|Mm.
g|idle|拿出來，要很大的膽子。大家都在看，而且那麼小一隻。|It took a lot of courage, to hold it out. With everybody looking, and it was so small.
g|happy|奶奶也懂。她吃了好久。她是在讓大家看清楚。|She knew that, too. That's why she took so long. She was letting them all have a good look.
a|surprised|……我寫的時候，只是覺得她捨不得吃完。|…When I wrote it, I only thought that she didn't want it to be over.
g|idle|也是。|That, too.
@vellamo
g|happy|「明天你們煮。」！！哈哈哈哈！！好！！這個奶奶好！！|"Tomorrow, you're cooking!!" Ha ha ha!! Oh, good for her!!
a|happy|而且她把難喝的湯喝完了。|And she drank up that horrible soup.
g|happy|當然要喝完！人家第一次煮！我第一個學徒煮的湯，裡面有一隻襪子！我也喝了！|Of course she did! It was their first try! My first apprentice made a soup with a sock in it! And I drank it, too!
a|surprised|襪、襪子？！|A s-sock?!
g|happy|他一直在找那隻襪子！我喝到最後才找到的！|He'd been looking for it everywhere! I found it when I got to the bottom!
g|idle|後來他煮得很好。現在換他帶學徒了。|He turned into a good cook. He's got apprentices of his own now.
@mizan
g|happy|石像停下來，等她吃完飯。|The statues stopped, and waited for her to finish.
a|happy|嗯。|Mm.
g|idle|它們沒有眼睛。可是聽得到她在吃。|They'd got no eyes. But they could hear her eating.
g|idle|全島都安靜了，只有剝殼的聲音，很小，很小。喀。|The whole island was quiet. There was only the sound of the shell, very, very small. Crack.
a|happy|那天晚上的聲音，跟平常都不一樣。|It was a different sort of sound from any other night.
g|happy|嗯。第一次大家都在聽她。|Mm. It was the first time that they'd all listened to her.
@chandani
g|happy|有留！！他有留！！（跳起來）|He did!! He did save some!! (jumping up)
a|happy|你剛才放的餅，好像有用。|I think that cake of yours must have helped.
g|happy|（看看旁邊的空椅子）……奶奶，有人留給你了！那這塊我可以吃了嗎？|(looking at the empty chair) …Somebody saved you some, Grandmother! So can I have this now?
a|happy|她說可以。|She says yes.
g|happy|（剝一半，給 Ariadne）我們一人一半！以後都一人一半！|(breaking it in two, and giving Ariadne a piece) Half each! And it's always going to be half each!
g|happy|我現在就回去看，今天有沒有誰還沒吃！……等一下，我先把茶喝完！|I'm going home right now, to see if anybody hasn't had their dinner! …Wait, I'll finish my tea first!
@shirin
g|sad|（把手帕遮在臉上）那個小學徒……手一直放在背後……|(with her handkerchief over her face) That boy… He'd got it behind his back all the time…
a|idle|嗯。|Mm.
g|sad|我那個同事……其實那天我有留半塊點心給她。可是我覺得半塊好奇怪，就放在抽屜裡，後來壞掉了。|That girl at work… I really did save her half a cake that day. But I thought that half was silly, and I put it in my drawer. And it went off.
a|surprised|你有留。|You did save her some.
g|sad|我沒有拿出來啊……|But I never gave it to her…
a|happy|明天可以跟她說，你有留過。|You could tell her, tomorrow, that you'd saved it.
g|happy|……好。我帶一整塊新的去，然後告訴她，本來有半塊。|…All right. I'll take her a whole new one. And I'll tell her about the half.
`
});
