/* 〈木頭做的人〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   馬雅古書《波波爾．烏》裡,神做人失敗了好幾次。跟〈六間屋子〉是同一本書。
   前四段都是「猜這次哪裡做錯了」,第 4 段翻過來,換鍋子和狗說話。
   原書裡鍋子和動物很兇,會咬人、磨人的臉,這裡改成撞、追、趕出去,Ariadne 會承認。
   停在:木頭人沒有地方可以逃,神也在問自己是不是做錯了。
   結尾:樹上的猴子(原書)／玉米做的人(原書,眼睛被吹了一口霧)／洗鍋子的小孩(Ariadne 自己想的)。
   這本書現在還是基切人很重要的書,神用尊重、轉述的口吻。 */
TEA.stories.push({
  id: 'wooden-people',
  title: '木頭做的人|The People Made of Wood',
  blurb: '世界剛做好的時候，神想做一種會說話的人，可是一直做壞。泥巴的不行，木頭的好像可以。直到有一天，他們家的鍋子開口了。|When the world was new, the gods wanted to make people who could talk. They kept getting it wrong. Mud was no good. Wood seemed to work. And then one day the cooking pots spoke up.',
  region: 'america', place: '瓜地馬拉|Guatemala',
  origin: '出自馬雅基切人的古書《波波爾．烏》，大約四百七十年前用基切語寫下來。〈六間屋子〉也在同一本書裡。到現在，它還是基切人很重要的一本書。|From the Popol Vuh, the old book of the K\'iche\' Maya, written down in their own language about 470 years ago. The Six Houses comes from the same book. It still matters a great deal to the K\'iche\' people today.',
  history: '動物、泥巴、木頭、玉米，做人的順序是照書上寫的，鍋子和狗抱怨主人也是。原書那一夜可怕得多，Ariadne 改輕了。第三個結局裡洗鍋子的小孩，書裡沒有，是她自己想的。|Animals, mud, wood and maize: that\'s the order in the book. So are the complaints of the pots and the dogs. The night itself is a good deal more frightening there, and Ariadne has softened it. The child who washes the pot, in the third ending, isn\'t in the book. She made him up.',
  parts: ['動物不會說', '泥巴人', '木頭人', '鍋子開口了', '沒有地方可以去'],
  endings: [
    { id: 'monkeys', title: '樹上的猴子|Monkeys in the Trees', hint: '木頭人爬到樹上，就沒有再下來。|The wooden people climbed the trees, and never came down.', source: '《波波爾．烏》，十六世紀|the Popol Vuh, 16th century' },
    { id: 'maize', title: '玉米做的人|The People of Maize', hint: '神又試了一次。這次做得太好了。|The gods tried again. This time they did it too well.', source: '《波波爾．烏》，十六世紀|the Popol Vuh, 16th century' },
    { id: 'child', title: '洗鍋子的小孩|The Child Who Washed the Pot', hint: '有一個小木頭人，鍋子沒有撞他。|There was one little wooden child whom the pots left alone.', source: 'Ariadne 自己想的，接在《波波爾．烏》後面|made up by Ariadne, to follow on from the Popol Vuh' }
  ],
  script: `
# open
a|happy|今天的故事，是世界剛做好的時候。連人都還沒有。|Today's story's from when the world was new. There weren't any people yet.
a|idle|神想做人，可是一直做壞。|The gods wanted to make some. But they kept getting it wrong.
@nadir
g|surprised|神也會做壞？！|Gods get things wrong?!
a|happy|這本書裡會。而且壞了好幾次。|In this book they do. More than once.
g|happy|太好了！我第一次覺得神跟我很像！|That's wonderful! I've never felt so close to a god!
@ahd
g|idle|做壞了，怎麼辦？|What do they do when it goes wrong?
a|idle|再做一次。|They try again.
g|happy|嗯。那可以聽。|Mm. I'll listen to that.
@vellamo
g|happy|做壞的那些呢？可以賣便宜一點嗎？|What about the bad ones? Do they sell them off cheap?
a|nervous|那、那是人耶。|Th-they're people.
g|happy|我是說第一批嘛！做生意的都知道，第一批最便宜！|I mean the first batch! Everybody in the trade knows that the first batch goes cheap!
@mizan
g|idle|沒有人的時候，世界是什麼樣子？|What was the world like, with nobody in it?
a|idle|書上說好安靜。只有天空，還有海。|The book says that it was very quiet. There was only the sky, and the sea.
g|happy|那一頁一定很好畫。|That must be a nice page to draw.
@chandani
g|happy|沒有人！那有沒有驢子？|No people! Were there any donkeys?
a|happy|有鹿，有鳥，還有大貓。|There were deer, and birds, and big cats.
g|happy|那就好了啊！還要人做什麼？|Then it's fine! What did they need people for?
@shirin
g|happy|做人！那第一個人長得好不好看？|Making people! Was the first one good-looking?
a|nervous|第一個……臉是歪的。|The first one's… f-face was crooked.
g|surprised|啊，好可憐！有沒有鏡子？不要給他看！|Oh, poor thing! Has he got a mirror? Don't let him see!

# recap
a|idle|我翻回前面，唸幾行就好。|I'll turn back a few pages, and read you a line or two.
s|sky
a|idle|神想做會說話、會記得他們的人。動物不會說，泥巴人會化掉。|The gods wanted people who could talk, and would remember them. Animals couldn't talk, and mud people melted.
s|farmland
a|idle|木頭人很結實，也會說話，可是沒有心，對鍋子和狗都很壞。|The wooden ones were strong, and they could talk. But they'd no hearts, and they were horrid to their pots and their dogs.
s|private-courtyard-dusk
a|nervous|有一天晚上，鍋子和狗全部開口了，把他們趕出去。屋子、樹、山洞，都不讓他們躲。|One night all the pots and dogs spoke up, and chased them out. The houses, the trees and the caves wouldn't let them hide.
a|sad|神在天上看著，說：「是他們不好，還是我們做得不好？」|The gods looked down. "Is it their fault," they said, "or did we make them badly?"
@nadir
g|nervous|我那天回去，把椅子都擦了一遍。我怕它們記得。|I went home that day, and wiped down all my chairs. I'm afraid that they remember.
g|happy|好了，擦完了！可以繼續了！|Right, they're clean! You can go on!
@ahd
g|idle|我記得神問的那一句。會這樣問的，不多。|I remember what the gods asked. Not many would.
@vellamo
g|happy|我跟我的鍋子道歉了！它沒有說話！我當作它原諒我了！|I said sorry to my cooking pot! It didn't answer! I'm taking that as a yes!
g|happy|快說後來！|What happens next?!
@mizan
g|idle|他們站在雨裡。上次是這樣。|They were standing in the rain. That's where we were.
g|idle|木頭淋到雨，會變重。|Wood gets heavy when it's wet.
@chandani
g|nervous|小狗有沒有淋到雨？有人幫牠們擦乾嗎？|Did the dogs get wet? Has somebody dried them?
a|happy|牠們在屋子裡。這次換牠們在屋子裡。|They're indoors. It's their turn to be indoors.
g|happy|那我可以聽了！|Then I'm ready!
@shirin
g|nervous|我在錢莊蓋章的時候，都蓋得輕輕的了。我怕印章記仇。|I stamp things very gently at the bank now. I don't want the stamp to hold a grudge.
g|happy|主管問我是不是手痛！|My manager asked if I'd hurt my hand!

# 1
s|sky
a|idle|一開始，什麼都沒有，只有天空和海。神說：「地。」地就從水裡升上來了。|In the beginning there was nothing, only the sky and the sea. "Earth," said the gods. And up it came from the water.
s|forest
a|happy|有了山，有了樹，可是好安靜。他們就做了動物：鹿，鳥，山獅，蛇。|Then there were mountains, and trees. But it was very quiet. So they made the animals. There were deer, and birds, and pumas, and snakes.
a|idle|神給每一種動物一個家，說：「鹿睡在河邊，鳥睡在樹上。」|They gave each of them a home. "Deer, you'll sleep by the river," they said. "Birds, you'll sleep in the trees."
a|happy|然後神說：「好了，現在說說看，我們叫什麼名字？」|"Now, then," said the gods. "Tell us. What are our names?"
a|idle|做了這麼多東西，他們希望有人可以說話，有人會記得他們。|They'd made so many things. They wanted somebody to talk to, and somebody who'd remember them.
q|動物怎麼回答？|How did the animals answer?
o|大家都不敢說話|They didn't dare to speak
a|happy|不敢說！剛好相反。牠們一點都不怕，而且好大聲。|Didn't dare! It was just the opposite. They weren't at all afraid, and they were very loud.
a|surprised|牠們叫了，可是每一隻叫的都不一樣。啾啾，吼，嘶嘶，呦呦。沒有一個是名字。|They did call out. But every one of them made a different noise. Tweet. Roar. Hiss. Bleat. And none of it was a name.
o|各叫各的，亂成一團|They all made different noises
a|surprised|各叫各的，對了！啾啾，吼，嘶嘶，呦呦。好熱鬧，可是沒有一個是名字。|Different noises is right! Tweet. Roar. Hiss. Bleat. It was very lively. But none of it was a name.
o|只有鸚鵡答對了|Only the parrot got it right
a|happy|鸚鵡！牠應該可以！書上沒有寫牠，說不定牠那天在睡覺。|The parrot! It ought to have managed! The book doesn't mention it. Perhaps it was asleep that day.
a|surprised|牠們都叫了，可是每一隻叫的都不一樣。啾啾，吼，嘶嘶，呦呦。沒有一個是名字。|They all called out. But every one of them made a different noise. Tweet. Roar. Hiss. Bleat. And none of it was a name.
q|end
r
a|sad|神等了一下，說：「牠們不會叫我們的名字。我們再做一種。」動物就這樣留在山裡了。|The gods waited a little. "They can't say our names," they said. "We'll have to make something else." And so the animals stayed in the hills.
@nadir
g|happy|第一次實驗：會動，會叫，不會說話！記下來，換材料！|First experiment. It moves, and it makes a noise, but it can't talk! Write it down, and try another material!
g|idle|不過，題目有一點怪。他們只考一題，就是自己的名字。|It's a funny sort of test, though. There's only one question, and it's their own name.
@ahd
g|idle|鹿有回答。只是他們聽不懂。|The deer did answer. They just couldn't understand it.
a|surprised|……書上沒有這樣寫。|…The book doesn't say that.
g|idle|嗯。我說的。|No. I do.
@vellamo
g|happy|開場就全體大合唱！吵死了，我喜歡！|A full chorus, right at the start! What a racket, I love it!
g|idle|那個「有人記得我」……我懂啦。我賣完東西也會問：「記得是跟誰買的喔？」|And wanting to be remembered… I do understand that. When I've sold a thing I always say, "You won't forget who you bought it from?"
@mizan
g|happy|一說「地」，地就來了。那它本來就在旁邊等。|They said, "Earth," and it came. So it was waiting there all along.
g|idle|啾，吼，嘶。我覺得那都是名字。是牠們自己的。|Tweet, roar, hiss. I think that those are names. They're their own.
@chandani
g|happy|牠們有回答啊！！「呦呦」就是「你好」！！|But they did answer!! "Bleat" means "hello"!!
g|sad|神好笨喔……啊，可以這樣說嗎？|The gods are silly… Oh. Am I allowed to say that?
@shirin
g|happy|「說說看，我叫什麼名字？」這個問題好可怕！我遇過客人這樣問！|"Tell us, what are our names?" What a frightening question! I've had customers do that to me!
g|nervous|我只好說：「您今天看起來特別年輕！」然後趕快去翻賬簿。|All I could do was say, "How young you look today!" and go and look in the ledger.

# 2
s|farmland
a|idle|第二次，神用泥巴。泥巴很軟，要什麼樣子，就捏成什麼樣子。|The second time, the gods used mud. It's nice and soft. You can make any shape you like.
a|happy|他們捏了頭，捏了手，捏了腳，把他立起來。看起來真的很像人。|They made a head, and hands, and feet, and stood him up. He looked very like a person.
a|surprised|而且他會說話！神好高興，趕快靠過去聽。|And he could talk! The gods were delighted, and bent down to listen.
a|nervous|可是他說的話，自己都不知道是什麼意思。他的頭也轉不過來，只能一直看旁邊。|But he didn't know what he was saying. And he couldn't turn his head. He could only look to one side.
a|idle|這個時候，天黑了，開始下雨。|And just then it grew dark, and it began to rain.
q|泥巴人怎麼了？|What happened to the mud man?
o|他長出一棵小樹|A little tree grew out of him
a|happy|長出小樹！泥巴加上水，真的有可能。再等久一點，說不定會。|A little tree! Mud and rain. It could happen. If they'd only waited a bit longer.
a|surprised|他變軟了。先是耳朵，再來是鼻子，慢慢地，全部化成一灘泥巴水。|He went soft. First his ears went, and then his nose. And bit by bit, he turned into a puddle.
o|他被大風吹走了|The wind blew him away
a|happy|吹走！他太重了，風吹不動。不過雨可以。|Blew him away! He was too heavy for that. But the rain wasn't the wind.
a|surprised|他變軟了。先是耳朵，再來是鼻子，慢慢地，全部化成一灘泥巴水。|He went soft. First his ears went, and then his nose. And bit by bit, he turned into a puddle.
o|他一碰到水就化掉了|He melted in the rain
a|surprised|化掉了，對了。先是耳朵，再來是鼻子，慢慢地，全部變成一灘泥巴水。|Melted is right. First his ears went, and then his nose. And bit by bit, he turned into a puddle.
q|end
r
a|sad|我每次寫到這裡，都會想幫他撐一把傘。他才活了一天，還沒學會自己的名字。|I always want to hold an umbrella over him when I get here. He'd only lived a day. He hadn't even learned his own name.
@nadir
g|nervous|防水！！第一個要測的就是防水！！|Waterproofing!! You've got to test for that first of all!!
g|happy|我做過一個紙船，沒有測，放下去三秒就沒了。我懂神的心情。|I made a paper boat, once. I didn't test it, and it lasted three seconds. I know just how they felt.
@ahd
g|sad|……一天。|…One day.
g|idle|下雨的時候，應該有人拿東西蓋住他。|When it started to rain, somebody ought to have covered him.
@vellamo
g|happy|頭轉不過來，只能看旁邊！我睡壞脖子的時候就是這樣！|He couldn't turn his head! I'm just like that when I've slept on it wrong!
g|sad|然後就下雨了……那個時機也太差。|And then the rain… What rotten timing.
@mizan
g|idle|他變成水，流到地裡面去了。後來的樹，應該有喝到他。|He turned to water, and went into the ground. The trees must have drunk him, afterwards.
g|happy|那他還是長出小樹了。|So he did grow a little tree.
@chandani
g|sad|不要化掉！！快進來！！|Don't melt!! Come inside, quick!!
g|idle|小驢子剛生下來也是軟軟的，站不好，頭歪歪的。擦乾了就好了。他們怎麼不擦乾他……|Donkeys are all soft, too, when they're born. They wobble, and their heads flop. You only need to dry them. Why didn't they dry him…
@shirin
g|sad|他說的話沒有人懂，連他自己都不懂……|Nobody understood what he said, not even himself…
g|nervous|我第一次在大家面前唸報告就是這樣。幸好那天沒有下雨。|That was me, the first time I read a report out to everyone. It's a good thing that it wasn't raining.

# 3
s|forest
a|idle|第三次，神學乖了。他們先去問兩位很老很老的神，一位奶奶，一位爺爺。|The third time they were more careful. They went to ask two very, very old gods, a grandmother and a grandfather.
a|happy|奶奶把玉米粒撒在地上，看了看，說：「用木頭吧。木頭好。」|The grandmother scattered some maize on the ground, and looked at it. "Use wood," she said. "Wood will do."
s|farmland
a|surprised|木頭真的好！站得直，走得動，淋雨也不怕，還會說話。|And it did! They stood up straight, and they walked. They didn't mind the rain, and they could talk.
a|idle|他們蓋房子，養狗，生了好多小木頭人，沒多久就住滿了整個地方。|They built houses, and kept dogs, and had lots of little wooden children. Before long they were everywhere.
a|nervous|神在天上看了一陣子。奇怪，他們什麼都會，可是好像少了一樣東西。|The gods watched for a while. It was odd. They could do everything. But there seemed to be something missing.
q|木頭人少了什麼？|What was missing?
o|心|A heart
a|surprised|心，對了。他們的胸口是空的，敲一敲，叩叩叩。從來沒有想過是誰做了他們。|A heart is right. Their chests were hollow. Knock, knock. They'd never once wondered who'd made them.
o|頭髮|Hair
a|happy|頭髮！光光的木頭，好像真的沒有。不過神比較擔心另外一件事。|Hair! Smooth wood. No, I don't suppose they had any. But the gods were worried about something else.
a|surprised|少的是心。他們的胸口是空的，敲一敲，叩叩叩。從來沒有想過是誰做了他們。|It was a heart. Their chests were hollow. Knock, knock. They'd never once wondered who'd made them.
o|影子|A shadow
a|happy|影子！他們有影子，直直的，硬硬的。是別的東西。|A shadow! They'd got those. They were very straight and stiff. No, it was something else.
a|surprised|少的是心。他們的胸口是空的，敲一敲，叩叩叩。從來沒有想過是誰做了他們。|It was a heart. Their chests were hollow. Knock, knock. They'd never once wondered who'd made them.
q|end
r
a|sad|他們也不壞，只是不會想到別人。鍋子燒黑了，沒有人洗。狗在門口等飯，就被踢開。|They weren't wicked. It just never crossed their minds. Nobody washed the pots when they were burnt black. And when the dogs sat by the door, hoping for dinner, they got a kick.
@nadir
g|idle|防水通過，走路通過，說話通過。可是沒有人想到要測「心」。|They passed for rain, and for walking, and for talking. And nobody thought of testing for a heart.
g|nervous|這個要怎麼測？我想不出來。|How would you test for that? I can't think of a way.
@ahd
g|angry|踢狗。|They kicked the dogs.
g|idle|有沒有心，看這個就知道了。|That's all you need to know about their hearts.
@vellamo
g|idle|我帶過這樣的夥計。做事又快又好，可是你跌倒了，他會從你旁邊走過去。|I've had a man like that on the road. He was quick, and he was good. And if you fell over, he'd walk right past.
g|sad|他沒有討厭你，他真的沒看到。那個比較難教。|He didn't dislike you. He really didn't see. That's the hard sort to teach.
@mizan
g|idle|叩叩叩。裡面有回聲。|Knock, knock. There's an echo inside.
g|idle|空的地方，本來可以放東西的。沒有人跟他們說。|You can put something in an empty space. Nobody ever told them.
@chandani
g|angry|踢狗？！不可以！！|They kicked them?! You mustn't do that!!
g|angry|小狗在門口等飯，是因為相信你耶！！|The dog's sitting by the door because it trusts you!!
@shirin
g|idle|沒有心也可以活得好好的，什麼都會……|They'd no hearts, and they were getting on perfectly well…
g|nervous|我認識兩個這樣的客戶。還有一個主管。|I know two customers like that. And one manager.

# 4
s|private-courtyard-dusk
a|nervous|有一天晚上，天黑得特別早，又下起了大雨。木頭人都躲在屋子裡。|One evening it got dark very early, and it poured. The wooden people were all indoors.
a|surprised|爐子上的鍋子，忽然自己轉過來了。它有一張黑黑的臉。它開口說話了。|And the pot on the stove turned round, all by itself. It had a black face. And it opened its mouth.
q|鍋子說了什麼？|What did the pot say?
o|「我肚子餓了」|"I'm hungry"
a|happy|肚子餓！它每天裝那麼多好吃的，自己都沒有吃到，說不定真的餓。|Hungry! All that good food goes into it, and it never gets a bite. It might well be.
a|surprised|它說的是：「你每天把我放在火上燒。痛！我的臉都黑了，你看！」|What it said was, "You put me on the fire every day. It hurts! My face has gone black. Look at it!"
o|「你每天都燒我！」|"You burn me every day!"
a|surprised|每天都燒我，對了！它說：「痛！我的臉都黑了，你看！你有沒有想過？」|"You burn me" is right! "It hurts!" it said. "My face has gone black. Look at it! Did you ever think of that?"
o|「外面下雨了，關窗戶」|"It's raining. Shut the window"
a|happy|關窗戶！好貼心的鍋子。可是它今天不是來幫忙的。|Shut the window! What a thoughtful pot. But it hadn't come to help.
a|surprised|它說的是：「你每天把我放在火上燒。痛！我的臉都黑了，你看！」|What it said was, "You put me on the fire every day. It hurts! My face has gone black. Look at it!"
q|end
r
a|surprised|磨玉米的石頭也說：「你從早到晚在我臉上磨！呼嚕，呼嚕！換我磨你了！」|Then the grinding stone spoke. "You grind on my face from morning till night!" it said. "Scrape, scrape! Now it's my turn to grind you!"
a|sad|狗站在門口，說：「我們不會說話，你就不給我們飯吃。我們現在會說了。」|The dogs stood in the doorway. "We couldn't talk," they said, "so you didn't feed us. Well, we can talk now."
a|nervous|火雞也來了，水罐也來了，盤子一個一個從架子上跳下來。木頭人從來沒有這麼多人跟他們說話過。|The turkeys came, and the water jars. One by one the plates jumped down from the shelf. Nobody had ever had so much to say to them before.
a|idle|如果是我寫，我會讓椅子也說兩句。它們一定憋了好久。|If I'd written it, I'd have let the chairs say something, too. They must have been holding it in for years.
@nadir
g|surprised|全部都會說話！！那它們之前全部都聽得到？！|They can all talk!! So they could hear everything, all that time?!
g|nervous|我上個禮拜罵過我的星盤。罵了三句。|I swore at my astrolabe last week. Three times.
@ahd
g|headache|「你就不給我們飯吃。我們現在會說了。」|"So you didn't feed us. Well, we can talk now."
g|idle|不會說話的，不是沒有話。|Just because they can't say it, it doesn't mean that they've got nothing to say.
@vellamo
g|happy|鍋子大暴動！！盤子從架子上跳下來！！這一幕我願意買最前面的票！！|It's a riot of cooking pots!! Plates leaping off the shelf!! I'd pay for the front row!!
g|nervous|……我的駱駝如果會說話，我可能要先離開城裡幾天。|…If my camel could talk, I might have to leave town for a few days.
@mizan
g|happy|鍋子有一張黑黑的臉。我早就看到了。你家的也有。|The pot had a black face. I'd seen that long ago. Yours has got one, too.
a|nervous|它、它現在是什麼表情？|W-what sort of face is it making?
g|happy|（看了一下）還可以。|(having a look) Not bad.
@chandani
g|happy|小狗說得好！！說大聲一點！！|Well said, dogs!! Say it louder!!
g|nervous|小黑如果會說話，第一句一定是：「蘿蔔太小了。」|If Blackie could talk, I know the first thing he'd say. "That carrot was too small."
@shirin
g|surprised|鍋子生氣了！石頭也生氣了！可是它們說的都是真的耶！|The pot's angry! And the stone's angry! And everything they say is true!
g|happy|這是開會！大家終於把心裡的話說出來了！我們錢莊也需要下一場這種雨！|It's a staff meeting! They've finally said what they think! We could do with some of that rain at the bank!

# 5
s|private-courtyard-dusk
a|nervous|木頭人嚇壞了。鍋子撞他們的腿，狗追著他們跑，叩叩叩，叩叩叩，全部跑到外面的雨裡。|The wooden people were terrified. The pots banged against their legs, and the dogs chased them. Clack, clack, clack, they all ran out into the rain.
a|nervous|他們想躲到屋頂上。屋子抖一抖，把他們倒了下來。|They tried to get up on the roof. The house gave a shake, and tipped them off.
s|forest-dusk
a|nervous|他們想爬到樹上。樹甩一甩，也把他們甩下來。|They tried to climb the trees. The trees gave a shrug, and flung them down.
a|idle|前面還有一個山洞。他們用力跑，用力跑。|There was a cave ahead. They ran and ran.
q|山洞怎麼做？|What did the cave do?
o|把洞口關起來|It shut its mouth
a|sad|關起來，對了。轟的一聲，石頭合在一起，連一條縫都沒有留。|Shut is right. With a rumble the rocks came together, and there wasn't so much as a crack.
o|讓他們進來躲雨|It let them in, out of the rain
a|sad|讓他們進來……我也希望是這樣。可是木頭人從來沒有好好對過山。|Let them in… I wish that it had. But they'd never been kind to the mountain, either.
a|nervous|轟的一聲，山洞把洞口關起來了，連一條縫都沒有留。|With a rumble the cave shut its mouth, and there wasn't so much as a crack.
o|問他們：「你是誰？」|It asked them, "Who are you?"
a|surprised|「你是誰？」如果山洞真的這樣問，他們大概也答不出來。|"Who are you?" If the cave had asked them that, I don't think they'd have known.
a|nervous|轟的一聲，山洞把洞口關起來了，連一條縫都沒有留。|With a rumble the cave shut its mouth, and there wasn't so much as a crack.
q|end
r
s|sky-dusk
a|sad|神在天上看著。一位說：「他們真的做壞了。」另一位沒有說話。|The gods looked down. "They really have turned out badly," said one. The other said nothing.
a|idle|過了一下，他說：「我們沒有給他們心，也沒有跟他們說。是他們不好，還是我們做得不好？」|"We never gave them hearts," he said at last, "and we never told them so. Is it their fault, or did we make them badly?"
a|sad|最後這一句，是我自己加的。書裡沒有人問，可是我一直想問。|I made up that last bit. Nobody asks it in the book. But I've always wanted to.
@nadir
g|surprised|對耶！！作品有問題，要先檢查做的人！！|That's right!! If the thing doesn't work, look at whoever made it!!
g|idle|不過狗還是被踢了。兩邊都要算。這題好難。|But the dogs did get kicked. You've got to count both. It's a hard one.
@ahd
g|idle|沒有地方可以去。|They'd nowhere to go.
g|sad|就算他們做錯了。那個感覺，我不喜歡。|Even if it was their own fault, I don't like that feeling.
@vellamo
g|idle|房子，樹，山，全部都說「不要」。平常不打招呼，有事的時候才敲門，就是這樣。|The house, the tree and the cave all said no. That's what comes of never saying good morning, and only knocking when you're in trouble.
g|happy|我出門在外，第一天就會先去跟大家借一根針。我自己有針，只是想先認識。|When I get somewhere new, the first thing I do is go round and borrow a needle. I don't need one. It's so that we've met.
@mizan
g|idle|雨裡面都是木頭的聲音。叩，叩，叩。|The rain's full of the sound of wood. Clack, clack, clack.
g|sad|他們現在應該知道什麼是怕了。那個也是一種心。|I expect that now they know what it is to be scared. That's a sort of heart, too.
@chandani
g|nervous|我剛剛還在生氣……可是他們現在好可憐……|I was so cross with them a minute ago… And now I feel sorry for them…
g|idle|會怕的話，要先抱一下，再跟他說不可以踢狗。|If somebody's frightened, you hug them first. And after that, you tell them not to kick dogs.
@shirin
g|sad|神那句話……「還是我們做得不好」……|What the god said… "Or did we make them badly…"
g|idle|新人出錯的時候，我也會這樣想：到底有沒有人教過他？|I think that, too, when somebody new makes a mistake. Did anyone ever show them how?

# fork
a|idle|雨還在下。木頭人站在樹下，不知道要去哪裡。|It was still raining. The wooden people stood under the trees, with nowhere to go.
a|idle|後來怎麼樣，有三種說法。你選。|There are three ways to go on from there. You choose.

# end monkeys
s|forest-dusk
a|idle|雨下得更大了。有一些木頭人抓住了樹枝，不肯放手。樹甩了又甩，後來也累了。|It rained harder than ever. Some of the wooden people had caught hold of a branch, and wouldn't let go. The tree shook, and shook, and in the end it got tired.
a|surprised|他們在樹上過了一夜。第二天早上，手變長了，身上長出了毛，後面還有一條尾巴。|They spent the night up there. And by morning their arms had grown long, and they'd got fur, and there was a tail behind.
s|forest
a|happy|他們變成了猴子。書上說所以猴子長得跟人那麼像。是神以前試過的樣子。|They'd turned into monkeys. That's why monkeys look so much like people, says the book. They're one of the gods' earlier tries.
a|idle|鍋子回到了爐子旁邊，狗回到了門口。屋子空空的，等下一種人來。|The pots went back to the stove, and the dogs went back to the door. The houses stood empty, and waited for somebody new.
a|happy|樹後來喜歡他們了。因為猴子會抱它。木頭人從來沒有抱過樹。|The tree grew quite fond of them. Monkeys hug it. The wooden people never had.
a|idle|抱樹那一句是我自己加的：我想讓樹改變一次心意。|I made up the part about hugging the tree. I wanted it to change its mind, just once.
@after
a|sad|書上只說猴子是「記號」，提醒大家，人是怎麼做壞的。沒有人問猴子快不快樂。|The book only says that monkeys are a sign, to remind us how people can go wrong. Nobody asks if the monkeys are happy.
a|happy|可是我看過書上畫的猴子。牠們在笑。|But I've seen pictures of them. They're laughing.
@nadir
g|happy|所以猴子是第三版！我們是後面的版本！那之後還會不會有新版？！|So monkeys are the third version! And we're a later one! Will there be another after us?!
a|nervous|希、希望不要。|I h-hope not.
g|idle|我在想，他們後來都沒有房子，沒有鍋子，沒有狗。什麼都沒有了。|I was thinking. They haven't got houses any more, or pots, or dogs. They haven't got anything.
a|sad|嗯。|Mm.
g|happy|可是他們會互相抓頭！抓好久！木頭人不會幫別人抓頭！|But they pick through each other's fur! They do it for hours! Wooden people would never have done that!
a|surprised|……那是不是就是心？|…Is that a heart, then?
g|happy|測試方法找到了！！|I've found a way to test for it!!
@ahd
g|idle|他們抓住了，沒有放手。|They held on, and didn't let go.
a|idle|嗯。樹甩了好多次。|Mm. The tree shook them again and again.
g|idle|樹後來累了。有時候是這樣。你沒有贏，只是比較晚放手。|And the tree got tired. That's how it goes, sometimes. You don't win. You just let go last.
a|happy|後來樹喜歡他們。|It came to like them.
g|happy|嗯。那個你加得好。抱久了，就會習慣。|Mm. I'm glad that you put that in. If you hug a thing for long enough, it gets used to you.
g|idle|……我說的是樹。|…I meant the tree.
@vellamo
g|happy|哈哈哈！！結果變成猴子！！我在南邊的港口被猴子搶過帽子！！|Ha ha ha!! So they're monkeys!! One of them stole my hat, once, in a port down south!!
a|happy|有還你嗎？|Did you get it back?
g|happy|沒有！牠戴起來比我好看！我還給牠鼓掌！|No! It suited him better than me! I gave him a round of applause!
g|idle|不過這樣想想，也好。以前他們什麼都有，什麼都沒看到。現在什麼都沒有，每天在那邊笑。|Come to think of it, it's not so bad. They used to have everything, and they never noticed. Now they've got nothing, and they laugh all day long.
a|idle|你羨慕牠們嗎？|Do you envy them?
g|happy|一點點！然後想到沒有熱水澡，就不羨慕了！|A little! And then I remember that they don't get hot baths!
@mizan
g|happy|猴子有手，有臉，會看你。看久了，會覺得牠快要說話了。|Monkeys have got hands, and faces, and they look at you. If you watch for long enough, you think that they're about to talk.
a|idle|牠們以前會說。|They used to.
g|idle|嗯。後來不說了。可能是不想說了。|Mm. And then they stopped. Perhaps they didn't want to any more.
a|surprised|為什麼？|Why not?
g|idle|以前會說的時候，說的都是空的。現在牠摸一下樹，樹就懂。|When they could talk, there was nothing in it. Now they touch the tree, and it understands.
g|happy|牠們住在上面，跟我差不多高。我可以跟牠們做鄰居。|They live up high. It's about where I live. We could be neighbours.
@chandani
g|happy|變成猴子了！！太好了！！猴子很可愛！！|They're monkeys!! I'm so glad!! Monkeys are sweet!!
a|happy|你不生他們的氣了？|You aren't cross with them any more?
g|happy|不氣了！牠們現在會互相抱抱，還會幫小猴子擦臉！|No! They hug each other now, and they wash the babies' faces!
g|idle|而且他們現在知道被趕是什麼感覺了。下次看到小狗，應該不會踢了。|And now they know what it's like to be chased away. I don't think that they'd kick a dog again.
a|happy|書上沒有寫猴子和狗後來怎麼樣。|The book doesn't say how the monkeys got on with the dogs.
g|happy|我知道！猴子會把水果丟下來給牠們！有時候會丟到頭！|I know! The monkeys throw fruit down for them! Sometimes it hits them on the head!
@shirin
g|sad|空空的屋子……鍋子回到爐子旁邊，沒有人燒它了，它會不會無聊……|All those empty houses… The pots went back to the stove, and nobody lit it… Weren't they lonely?
a|surprised|……我沒有想過鍋子的心情。|…I never thought about how the pots felt.
g|idle|它生氣，是因為希望主人看它一眼嘛。主人走了，它也沒有贏啊。|It was only angry because it wanted them to notice. Then they'd gone. So it didn't win, either.
a|sad|嗯。它等下一種人。|Mm. It's waiting for the next ones.
g|happy|那我希望下一種人，第一天就說：「哇，好漂亮的鍋子！」|Then I hope that on the very first day they say, "Oh, what a beautiful pot!"
g|happy|我今天回家就要說！對茶壺也說！對老闆的假髮也說！|I'm going to do it tonight! I'll say it to the teapot! And to the boss's wig!

# end maize
s|farmland
a|idle|雨停了。神又想了好久。這時候，四隻動物跑來了：狐狸，郊狼，鸚鵡，還有烏鴉。|The rain stopped. The gods thought and thought. And then four animals came running. They were a fox, a coyote, a parrot, and a crow.
a|happy|牠們說：「山裡有一個地方，長滿了黃的玉米，白的玉米！」就是第一次那些「不會說話」的動物。|"There's a place in the mountains," they said, "that's full of yellow maize, and white maize!" They were the animals from the very first try, the ones that couldn't talk.
a|happy|老奶奶把玉米磨了九次，用麵團捏出手和腳，再用水做他們的血。這一次，做出了四個人。|The old grandmother ground the maize nine times. They shaped arms and legs out of the dough, and used water for the blood. And that made four people.
a|surprised|他們會說話，會走路，會說謝謝。而且他們的眼睛好厲害，看得到山的後面，看得到天的盡頭。|They could talk, and walk, and say thank you. And their eyes were so good that they could see through the mountains, to the very ends of the sky.
a|nervous|神嚇到了。這次做得太好了。他們什麼都看得到，跟神一樣。|The gods were alarmed. They'd done it too well. These people could see everything, just as they could.
a|idle|神就彎下來，在他們的眼睛上輕輕吹了一口氣，像在鏡子上吹氣。從那天起，人只看得清楚近的東西。|So they bent down, and breathed on their eyes, very gently, the way you breathe on a mirror. And ever since, people can only see clearly what's near.
@after
a|happy|書上說我們都是這四個人的孩子。然後神又做了四位女生，他們醒來就看到她們了，好高興。|The book says that we're all descended from those four. Then the gods made four women. The men woke up, and there they were, and they were so happy.
a|sad|那口氣，我想了好久。神是怕他們太厲害，還是怕他們太累？書上寫的是第一個。|I've thought a lot about that breath. Were the gods afraid that they'd be too clever? Or too tired? The book says it's the first.
@nadir
g|surprised|本來看得到天的盡頭？！然後被吹掉了？！還給我！！|They could see to the ends of the sky?! And the gods blew it away?! Give it back!!
a|happy|你想要那雙眼睛嗎？|Would you like those eyes?
g|happy|當然！我就不用爬屋頂，不用等天黑，也不用——|Of course! I wouldn't have to climb on the roof, or wait till it's dark, or—
g|idle|……也不用畫星圖了。也不用猜了。|…Or draw star maps. Or guess at anything.
a|idle|嗯。|Mm.
g|happy|那還是起霧好了。看不清楚的地方，才有事情可以做。|Then I'd rather have the fog. If I could see everything, there'd be nothing to do.
@ahd
g|idle|人只看得清楚近的。|People can only see clearly what's near.
a|sad|好像有一點可惜。|It's rather a pity.
g|idle|不會。近的已經很多了。|No. There's plenty that's near.
g|happy|（看了看茶，看了看桌子，看了看 Ariadne）|(looking at the tea, and at the table, and at Ariadne)
a|surprised|……是、是很多。|…Th-there is, yes.
g|idle|還有那四隻動物。以前說牠們不會說話。是牠們找到玉米的。|And those four animals. They were told that they couldn't talk. They're the ones who found the maize.
@vellamo
g|happy|原來我們是餅做的！！我就知道！！難怪我一天不吃餅就沒有力氣！！|So we're made of cake!! I knew it!! That's why I've no strength if I go a day without any!!
a|happy|是玉米餅。|Maize cake.
g|happy|會說謝謝！這個最重要！前面那批就是不會說謝謝！|And they say thank you! That's the main thing! The last batch never did!
g|idle|神嚇到那裡最好笑。做壞了生氣，做太好了也緊張。客人真難伺候。|And I love it when the gods take fright. When it's bad they're cross, and when it's good they're worried. There's no pleasing some customers.
a|happy|那你覺得要不要吹那口氣？|Would you have breathed on them?
g|happy|吹！看得到路的盡頭，誰還要出門！|I would! If you could see where the road ends, who'd ever set out?!
@mizan
g|happy|鏡子上吹一口氣，會白白的。用手指可以在上面畫。|When you breathe on a mirror it goes white. You can draw on it with your finger.
a|surprised|……對。|…So you can.
g|idle|所以我們看到的，有一些是外面的，有一些是自己畫上去的。|So some of what we see is really out there, and some of it we've drawn ourselves.
a|idle|你會想擦掉那層霧嗎？|Would you like to wipe the fog away?
g|idle|擦一個小洞就好。剛好看一個東西。|Only a little hole. Just big enough to look at one thing.
g|happy|四隻動物來的那一頁也很好看。黃的，白的，還有烏鴉。|The page where the four animals come must look nice, too. Yellow, and white, and a crow.
@chandani
g|happy|是動物找到的！！是動物找到的！！|It was the animals who found it!! It was the animals!!
a|happy|對。神說牠們不會說話，牠們還是來幫忙。|Yes. The gods said that they couldn't talk, and they still came to help.
g|happy|我就說牠們有在說！這次神聽懂了！神進步了！|I said that they were talking! And this time the gods understood! They're getting better!
g|idle|老奶奶磨了九次耶。磨一次手就很酸了。要做一個有心的人，真的很累。|And Grandmother ground it nine times. Your arms ache after one. It must be hard work, making somebody with a heart.
a|happy|嗯。所以要好好用。|Mm. So we ought to look after it.
g|happy|那我今天的心，先給小黑用一點！|Then I'll use a bit of mine on Blackie today!
@shirin
g|lovestruck|醒來就看到她們了……好高興……|They woke up, and there they were… and they were so happy…
a|happy|我就知道你會選這一句。|I knew that you'd pick that.
g|lovestruck|而且那個時候眼睛已經被吹過了！只看得清楚近的！所以他們看得最清楚的，就是旁邊那個人！！|And their eyes had been breathed on by then! They could only see what was near! So what they saw best was the one beside them!!
a|surprised|……這個我真的沒有想到。|…I really hadn't thought of that.
g|sad|那口氣是禮物啦……一定是……|That breath was a present… It must have been…
g|happy|謝謝神！我看遠的都糊糊的，原來是禮物！|Thank you, gods! Everything far away's a blur to me, and it was a present all along!

# end child
s|private-courtyard-dusk
a|idle|大家都跑出去了。只有一個小木頭人，躲在桌子底下，沒有來得及跑。|They'd all run out. Only one little wooden child was left, hiding under the table. He hadn't been quick enough.
a|nervous|鍋子轉過來，看到了他。狗也走過來了。他把眼睛閉起來。|The pot turned round, and saw him. The dogs came over, too. He shut his eyes.
a|surprised|鍋子說：「這個不要撞。他每天都有洗我。」石頭說：「他磨完，會幫我擦臉。」|"Leave this one alone," said the pot. "He washes me every day." "When he's finished grinding," said the stone, "he wipes my face."
a|idle|狗把耳朵貼在他的胸口，聽了好一會兒。裡面不是「叩叩」，是「咚，咚」。|The dog put its ear to his chest, and listened for a while. It didn't go knock, knock. It went thump, thump.
a|surprised|神在天上也聽到了。他們說：「我們沒有給他心。是誰給的？」|The gods heard it, too. "We never gave him a heart," they said. "Who did?"
a|happy|沒有人知道。鍋子說：「大概是每天洗，洗出來的。」|Nobody knew. "I expect that it came with the washing," said the pot. "A little every day."
s|farmland
a|idle|天亮以後，小孩把門打開，去外面找其他的木頭人，教他們怎麼洗鍋子。|When it was light, the child opened the door, and went out to find the others. And he taught them how to wash a pot.
@after
a|happy|這整個結尾都是我自己加的：我不相信那麼多人裡面，一個洗鍋子的都沒有。|This whole ending's my own. I don't believe that in all those people there wasn't one who washed the pots.
a|sad|書上說「他們沒有心」。說「他們」的時候，常常會漏掉一個小小的人。|"They had no hearts," says the book. When you say "they", there's often somebody small that you've missed.
@nadir
g|surprised|所以心不是材料！是用出來的！|So a heart isn't something that you're made with! It comes from using it!
a|happy|鍋子是這樣說的。|That's what the pot said.
g|happy|那前面神都找錯方向了！他們一直換材料！泥巴，木頭……應該換的是用法！|Then the gods were on the wrong track! They kept changing the material! Mud, and wood… It's what you do with it that counts!
g|idle|姊，你每天早上都跟茶壺說早安。|Sis, you say good morning to the teapot every day.
a|nervous|你、你怎麼知道？|H-how do you know?
g|happy|我聽到了。我覺得它會第一個站出來幫你說話。|I heard you. I bet that it'd be the first to stand up for you.
@ahd
g|idle|他沒有跑。|He didn't run.
a|happy|他是來不及跑。|He wasn't quick enough.
g|idle|嗯。可是他不用跑。平常做的事，那天晚上替他說話了。|Mm. But he didn't need to. What he did every day spoke up for him that night.
g|happy|後來還去找其他人。他可以自己待在家裡的。|And then he went to look for the others. He could've just stayed at home.
a|idle|他們會學嗎？|Do you think that they'll learn?
g|idle|有的會，有的不會。有一個會，就值得。|Some will, and some won't. If one does, it's worth it.
g|idle|（站起來，把自己的杯子拿去洗了）|(getting up, and going to wash her own cup)
@vellamo
g|happy|鍋子出來作證！！「這個不要撞」！！哈哈哈我要跟它握手！！|The pot's a witness!! "Leave this one alone!!" Ha ha ha, I'd like to shake its handle!!
a|happy|它的把手嗎？|You'd have to.
g|idle|我那個從旁邊走過去的夥計……我那時候只有罵他。沒有教他怎麼扶人。|That man of mine, who walked right past… I only ever shouted at him. I never showed him how to help someone up.
a|idle|現在還找得到他嗎？|Could you still find him?
g|happy|找得到！他在碼頭！我下次去，就在他面前跌倒！跌一次教一次！|I could! He's down at the docks! Next time, I'm going to fall over right in front of him! And I'll keep on till he learns!
a|nervous|你、你小心一點。|P-please be careful.
@mizan
g|happy|叩叩，變成咚，咚。|Knock, knock, turned into thump, thump.
a|idle|你聽得出來差在哪裡嗎？|Can you tell what the difference is?
g|idle|叩叩是外面敲的。咚咚是裡面敲的。|You knock from the outside. A thump comes from inside.
a|surprised|……嗯。|…Yes.
g|idle|空的地方，他每天放一點點進去。洗一個鍋子，放一點。摸一下狗，放一點。|There was an empty space. He put something in it every day. He washed a pot, and that was a bit. He stroked a dog, and that was a bit.
g|happy|（把耳朵貼在茶壺上）……它是咕嚕咕嚕。|(putting his ear to the teapot) …This one goes glug, glug.
@chandani
g|happy|小狗去聽他的胸口！！小狗最知道了！！|The dog listened to his chest!! Dogs always know!!
a|happy|牠聽了好一會兒。|It listened for quite a while.
g|happy|新的小驢子來，也會先把頭靠過來聽！聽完了，就決定要不要喜歡你！|When a new donkey comes, it does that, too! It leans its head on you, and listens! And then it makes up its mind if it likes you!
a|idle|牠們都聽到什麼？|What do they hear?
g|happy|不知道！可是牠們都留下來了！|I don't know! But they've all stayed!
g|happy|我要叫這個小孩來棚子！他可以跟我一起刷水桶！|I want that boy to come to my shed! He can help me scrub the buckets!
@shirin
g|sad|「這個不要撞，他每天都有洗我」……鍋子……你人好好……|"Leave this one alone, he washes me every day…" Oh, pot… You're so good…
a|happy|是鍋子耶。|It's a pot.
g|happy|好鍋子！！|It's a good pot!!
g|idle|我們錢莊有一個掃地的阿姨，每天都把我的椅子推好。我以為是椅子自己會回去。|There's a lady who sweeps up at the bank. Every day she pushes my chair back in. I used to think that it just went back by itself.
a|surprised|你怎麼發現的？|How did you find out?
g|happy|她請假那天，我撞到膝蓋！現在我下班都自己推，還會順便推她的！|She had a day off, and I banged my knee! Now I push it in myself. And I do hers, too!
`
});
