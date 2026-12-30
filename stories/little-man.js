/* 〈小矮人的名字〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js */
TEA.stories.push({
  id: 'little-man',
  title: '小矮人的名字|The Little Man\'s Name',
  blurb: '他幫了她三個晚上，把稻草紡成金子。後來他說：「猜猜我叫什麼。」|For three nights he helped her, and spun straw into gold. "Guess my name," he said later.',
  region: 'europe', place: '德國|Germany',
  origin: '格林兄弟收集的德國故事。他們大約一八一○年的手稿裡就有一個很短的版本，一八一二年第一次印成書。英國也有相近的故事，叫〈湯姆．提．托〉，一樣要猜出幫手的名字。|A German tale collected by the Brothers Grimm. There\'s a very short version in their manuscript of about 1810, and it was first printed in 1812. England has a similar tale, "Tom Tit Tot", in which the helper\'s name has to be guessed as well.',
  history: '格林兄弟自己就改了好幾次。手稿裡的女孩只紡得出金線，小矮人最後騎著湯匙飛走。一八一二年版改成國王逼她把稻草紡成金子，小矮人氣得跑掉，沒有再回來。到了一八一九年版，他才把自己撕成兩半。後來大家記得的，多半是最後這一種。|The Grimms changed it several times themselves. In the manuscript the girl can spin nothing but gold, and the little man flies off on a ladle. In 1812 a king forces her to spin straw into gold, and the little man runs away in a rage and never comes back. Only in the 1819 edition does he tear himself in two, and that\'s the ending most people remember.',
  parts: ['吹牛', '第一個晚上', '第三個晚上', '王后的孩子', '猜名字'],
  endings: [
    { id: 'right-name', title: '猜中了|The Right Name', hint: '最多人讀過的說法：他氣壞了。|The one most people have read: he\'s furious.', source: '一八一九年以後的《格林童話》|the Grimms\' tales, from 1819 onwards' },
    { id: 'ladle', title: '騎著湯匙飛走|Away on a Ladle', hint: '更早的手抄本：連前面的金子都要改。|From an older manuscript: even the gold is different.', source: '格林兄弟約一八一○年的手稿|the Grimms\' manuscript of about 1810' },
    { id: 'say-it-again', title: '再說一次|Say It Again', hint: 'Ariadne 自己寫的：王后多問了一句。|Ariadne\'s own: the queen asks one more question.', source: 'Ariadne 的頁邊註|Ariadne\'s marginalia' }
  ],
  script: `
# open
a|idle|今天說一個小矮人。沒有人知道他叫什麼名字。|Today it's about a little man. Nobody knows his name.
a|idle|他會把稻草紡成金子。紡，就是用紡車把一團毛轉成線。|He can spin straw into gold. Spinning's when you twist a heap of wool into thread on a wheel.
@nadir
g|happy|稻草變金子？我要聽他是怎麼做的！|Straw into gold? I want to hear how he does it!
a|nervous|書上沒有寫做法。|The book doesn't say how.
g|sad|每次最重要的都沒有寫。|They always leave out the most important part.
@ahd
g|idle|沒有人知道，還是沒有人問？|Nobody knows, or nobody asked?
a|surprised|……你先坐。|…Sit down first.
g|idle|好。|All right.
@vellamo
g|happy|神秘人物！一定是名字很好笑，才不敢說！|A man of mystery! I bet he's got a silly name, and that's why he won't say!
a|nervous|……|…
g|happy|你不要那個表情！我猜對了對不對！|Look at your face! I'm right, aren't I!
@mizan
g|idle|不知道名字的東西，我會先畫下來。|If I don't know what a thing's called, I draw it first.
a|happy|那你邊聽邊畫。|You can draw while you listen.
g|happy|好。先畫小一點。|All right. I'll start small.
@chandani
g|happy|沒有名字嗎？我可以幫他取！|He hasn't got a name? I can give him one!
a|happy|他有。只是他不肯說。|He's got one. He just won't tell.
g|nervous|那……要不要我先跟他說我的？|Then… should I tell him mine first?
@shirin
g|lovestruck|會把稻草變成金子？！他結婚了沒有？！|He can turn straw into gold?! Is he married?!
a|nervous|沒有。他自己住。|No. He lives alone.
g|happy|好，我坐好了。請說！|Right, I'm sitting comfortably. Go on!

# recap
a|idle|前面你還記得吧。我說快一點。|You remember the first part, I think. I'll be quick.
s|palace-hall
a|idle|國王把磨坊主人的女兒關起來。稻草不紡成金子，就要她的命。|A king locked up a miller's daughter. She had to spin straw into gold, or die.
a|idle|有個小矮人來幫她，紡了三個晚上。她給了項鍊，又給了戒指。|A little man came and did it for her, three nights running. She gave him her necklace, and then her ring.
a|idle|第三晚她什麼都沒有了，就答應把第一個孩子給他。|The third night she had nothing left, so she promised him her first child.
a|idle|她當了王后，生了孩子。小矮人來了，她一直哭，他就心軟了。|She became queen, and had a baby. The little man came. She cried and cried, and he took pity on her.
a|idle|他說：「三天內猜到我的名字，孩子就留給你。」|"Guess my name in three days," he said, "and you can keep the child."
a|idle|第三天晚上，有人聽見他在森林裡，把自己的名字唱了出來。|On the third night, someone heard him in the forest, singing his own name.
@nadir
g|idle|我後來算過。光是三個字的名字，就有好幾萬個。|I worked it out. There are tens of thousands of names, even if you only count the short ones.
g|happy|所以真的只能偷聽！說吧！|So you really do have to eavesdrop! Go on!
@ahd
g|idle|上次之後，我都會先問別人叫什麼。|Since last time, I've been asking people their names first.
g|happy|賣水的叫阿里。賣鹽的也叫阿里。說吧。|The water seller's called Ali. So's the salt seller. Go on.
@vellamo
g|angry|我這幾天做夢，一直有人在火旁邊唱歌！|I've been dreaming about somebody singing by a fire, night after night!
g|happy|而且還很好聽！快說！|And he's rather good! Go on!
@mizan
g|idle|我把稻草放在窗邊。早上有一段時間，它是金色的。|I put some straw by the window. For a little while each morning, it's gold.
g|happy|不用紡。|You don't have to spin it.
@chandani
g|happy|我想到了！他叫小豆子！|I've got it! His name's Little Bean!
g|nervous|……不對嗎？好，你說。|…No? All right, you tell me.
@shirin
g|idle|現在有人來抵押東西，我都先問：「不是小孩吧？」|When people come to pawn something now, I ask, "It isn't a child, is it?"
g|happy|確定不是，我才蓋章！好，你說！|I won't stamp it till they say no! Right, go on!

# 1
s|farmland
a|idle|有個磨坊主人，家裡很窮。他有一個女兒。|There was a miller who was very poor. He had a daughter.
a|idle|有一天他遇到國王，想讓自己看起來了不起，就吹了牛。|One day he met the king, and wanted to seem important. So he boasted.
a|idle|他說：「我女兒會把稻草紡成金子。」|"My daughter can spin straw into gold," he said.
a|idle|國王最喜歡金子。他說：「明天帶她來見我。」|The king loved gold more than anything. "Bring her to me tomorrow," he said.
s|palace-hall
a|idle|國王帶女孩走進一個房間，裡面堆滿了稻草，還有一台紡車。|The king led the girl to a room piled with straw, with a spinning wheel in it.
a|idle|他說：「天亮以前全部紡成金子。紡不完，就要你的命。」|"Spin all this into gold by morning," he said, "or you'll die."
a|sad|門鎖上了。她根本不會，只能坐在稻草上哭。|The door was locked. She had no idea how to do it. She sat down in the straw and cried.
@nadir
g|idle|顏色已經一樣了。難的是重量。|The colour's right already. It's the weight that's hard.
g|surprised|稻草那麼輕，金子那麼重！多出來的要從哪裡來？！|Straw's so light, and gold's so heavy! Where's the rest supposed to come from?!
a|idle|國王沒有想到要問這個。|It didn't occur to the king to ask.
@ahd
g|angry|吹牛的是父親，被關起來的是女兒。|It's the father who boasted, and the daughter who's locked up.
a|sad|嗯。他已經回家了。|Mm. He's gone home.
g|angry|應該叫他回來，自己紡。|They should fetch him back, and make him spin it.
@vellamo
g|happy|一句吹牛，惹出一個故事！|One little boast, and off we go!
g|nervous|……我也吹過。我騙客人說我們家的駱駝認得字。|…I've done it, too. I once told a customer our camels could read.
a|surprised|真的認得嗎？|Can they?
g|happy|認得「草」！|They know the word "hay"!
@mizan
g|happy|早上太陽照進田裡，稻草就是金色的。|When the sun comes into a field in the morning, straw is gold.
g|idle|國王應該早一點起床。|The king should get up earlier.
@chandani
g|angry|爸爸為什麼要亂說！|Why did her dad say that?!
g|nervous|而且稻草是驢子要吃的！全部變成金子，牠們吃什麼？|And straw's for donkeys to eat! If it all turns into gold, what'll they have for dinner?
@shirin
g|angry|這種事我最懂！有人在外面隨便答應客人，後面的人就要熬夜！|I know all about this! Somebody makes a promise to a customer, and somebody else is up all night!
a|idle|你也被鎖在房間裡過？|Have you ever been locked in a room?
g|nervous|沒有鎖。可是老闆坐在門口。|Not locked. But my boss was sitting by the door.

# 2
s|palace-hall-dusk
a|idle|半夜，門忽然開了。進來一個好小的小矮人。|In the middle of the night the door opened, and in came a tiny little man.
a|idle|他問：「你為什麼哭？」她說：「稻草要紡成金子，可是我不會。」|"Why are you crying?" he asked. "I've got to spin straw into gold," she said, "and I don't know how."
a|idle|他問：「我幫你紡，你給我什麼？」她說：「我的項鍊。」|"What will you give me if I do it for you?" he asked. "My necklace," she said.
a|idle|他坐到紡車前面。轉三下，就是一捲金線。再轉三下，又一捲。|He sat down at the wheel. Three turns, and there was a reel of gold. Three more, and there was another.
a|idle|天亮的時候，稻草全部變成了金線。小矮人已經走了。|By dawn, all the straw had turned to gold thread. The little man was gone.
a|idle|國王高興極了。可是他沒有放她走，還帶她去更大的房間。|The king was overjoyed. But he didn't let her go. He took her to a bigger room.
a|idle|他說：「今天晚上，把這一間也紡完。」|"Tonight," he said, "you'll do this one as well."
a|sad|我每次都會在這裡停一下。她忘了問小矮人叫什麼。|I always stop for a moment here. She forgot to ask the little man his name.
@nadir
g|surprised|他要項鍊做什麼？他自己就會做金子！|What does he want a necklace for? He can make his own gold!
a|surprised|……我沒有想過這個。|…I never thought of that.
g|nervous|所以他想要的，好像是別的東西。|So I think it's something else he wants.
@ahd
g|idle|他先問她為什麼哭。|He asked her why she was crying.
a|idle|嗯。|Mm.
g|happy|從頭到現在，他是第一個問的。|He's the first one in the whole story who has.
@vellamo
g|happy|轉三下，一捲！轉三下，一捲！節奏真好！|Three turns, a reel! Three turns, a reel! What a lovely rhythm!
g|surprised|而且一條項鍊就換到一房間金子？他是不是不會算賬！|And a whole room of gold for one necklace? Can't the man do his sums?!
@mizan
g|idle|紡線，是把好多短的接成一條長的。|When you spin, you join a lot of short things into a long one.
g|happy|他接了一整個晚上。那條線應該可以繞王宮好幾圈。|He did that all night. That thread must go round the palace several times.
@chandani
g|happy|小矮人好好喔！|The little man's so nice!
g|angry|國王最壞！人家都紡完了，為什麼還不能回家！|The king's the horrible one! She finished it! Why can't she go home?!
a|sad|他從來沒有說過可以回家。|He never said she could.
@shirin
g|angry|做完了，就給你更多！我就知道！|You finish, and they give you more! I knew it!
g|idle|所以事情提早做完，絕對不可以讓老闆發現。|That's why you never let your boss find out you've finished early.
a|idle|那要怎麼辦？|What do you do, then?
g|nervous|先藏在抽屜裡。隔天再拿出來。|Hide it in a drawer. Get it out the next day.

# 3
s|palace-hall-dusk
a|idle|第二天晚上，小矮人又來了。她給他戒指，他又紡到天亮。|The next night, the little man came again. She gave him her ring, and he spun till dawn.
a|idle|第三個房間最大。國王說：「紡完這一間，我就娶你。」|The third room was the biggest. "Finish this one," said the king, "and I'll marry you."
a|idle|國王心想：「全世界也找不到比她更有錢的太太。」|"I couldn't find a richer wife in the whole world," he thought.
a|idle|小矮人問：「今天給我什麼？」她說：「我什麼都沒有了。」|"What will you give me tonight?" asked the little man. "I've nothing left," she said.
q|這一次，小矮人要什麼？|What does he ask for this time?
o|王后的王冠|The queen's crown
a|happy|王冠！項鍊，戒指，再來就是王冠，很順。可是這次他不要亮亮的東西了。|A crown! A necklace, a ring, and then a crown. It fits. But this time he didn't want anything shiny.
a|idle|他說：「等你當了王后，把你的第一個孩子給我。」|"When you're queen," he said, "give me your first child."
o|她的第一個孩子|Her first child
a|surprised|……你猜到了。他說：「等你當了王后，把你的第一個孩子給我。」|…You guessed. "When you're queen," he said, "give me your first child."
o|她的頭髮|Her hair
a|happy|頭髮！她身上真的只剩這個了。可是他要的，是她還沒有的東西。|Her hair! It really was all that she had left. But what he wanted was something she didn't have yet.
a|idle|他說：「等你當了王后，把你的第一個孩子給我。」|"When you're queen," he said, "give me your first child."
q|end
r
a|idle|她心想：「以後的事，誰知道呢。」她就答應了。|"Who knows what'll happen by then?" she thought. And she promised.
a|idle|天亮的時候，金線堆到了天花板。國王就娶了她。|By dawn, there was gold up to the ceiling. And the king married her.
a|sad|他們見了三個晚上。她還是沒有問他叫什麼。|They'd spent three nights in the same room. She still hadn't asked his name.
@nadir
g|angry|項鍊有，戒指也有。孩子還沒有，不可以先拿來換！|The necklace existed. So did the ring. The child doesn't exist yet! You can't trade it!
a|idle|因為還不知道會不會有？|Because there might not be one?
g|nervous|因為沒有辦法先問他願不願意。|Because you can't ask it whether it minds.
@ahd
g|headache|她答應了。|She promised.
g|angry|可是不答應就會死。那種時候說的好，不能算。|But she'd have died if she hadn't. A yes like that doesn't count.
a|idle|小矮人覺得算。|The little man thinks it does.
g|headache|他也真的做了事。……所以我才頭痛。|And he did do the work. …That's why my head hurts.
@vellamo
g|surprised|國王求婚了？！昨天還說要殺她耶！|The king's proposing?! He was going to kill her yesterday!
g|angry|全世界最爛的求婚！扣十分！|It's the worst proposal in the world! Ten points off!
a|sad|可是大家都說這樣叫嫁得好。|And yet everyone would say she'd married well.
@mizan
g|idle|房間一個比一個大。她給的東西，也一個比一個大。|Each room's bigger than the last. And each thing she gives is bigger than the last.
g|nervous|我不喜歡這種排法。再下一個，就沒有東西裝得下了。|I don't like that pattern. There's nothing big enough to come next.
@chandani
g|surprised|孩子？！不可以給孩子！|Her baby?! She can't give him her baby!
g|nervous|給他一隻小驢子好不好？小驢子也很可愛！|What about a baby donkey? They're very sweet, too!
a|happy|說不定他會答應。|He might have said yes.
@shirin
g|idle|國王娶的，是一個會紡金子的人。|The king's married someone who can spin gold.
a|idle|可是她不會。|But she can't.
g|idle|所以這門婚事，從第一天開始就是一筆假賬。|So the books have been false since the wedding day.
g|nervous|假賬最怕有人知道。現在外面就有一個。|And with false books, the worst thing is when somebody knows. There's one out there who does.

# 4
s|palace-court
a|idle|過了一年，王后生了一個很漂亮的孩子。|A year later, the queen had a beautiful baby.
a|idle|她天天抱著他，早就把小矮人忘了。|She held him all day long, and had quite forgotten the little man.
a|idle|有一天，小矮人忽然站在房間裡。他說：「你答應過我的。」|One day, there he was in her room. "You made me a promise," he said.
a|idle|王后嚇壞了。她說：「全國的金銀財寶都給你，孩子留給我！」|The queen was horrified. "Take all the treasure in the kingdom," she said, "but leave me my child!"
a|idle|小矮人說：「不要。我要活生生的，那比什麼寶貝都好。」|"No," said the little man. "I want something living. That's better than any treasure."
a|idle|王后哭得好傷心。小矮人看著她，心軟了。|The queen cried so hard that the little man, watching her, took pity.
a|idle|他說：「給你三天。猜到我的名字，孩子就留下。」|"I'll give you three days," he said. "Guess my name, and you can keep him."
a|sad|如果是我寫，王后會先想一想，他為什麼想要一個孩子。|If I were writing it, the queen would stop and wonder why he wanted a child.
@nadir
g|surprised|猜名字？名字沒有規律，不能用算的！|Guess his name? There's no rule to names! You can't work them out!
g|idle|所以他本來一定會贏。……那他為什麼要給她機會？|So he was bound to win. …Then why did he give her a chance?
@ahd
g|idle|約好的東西，他可以直接拿走。|It was agreed. He could just have taken him.
g|headache|可是他沒有。他多給了三天。|But he didn't. He gave her three more days.
a|idle|你覺得他是好人嗎？|Do you think he's good?
g|headache|還不知道。先說下去。|I don't know yet. Go on.
@vellamo
g|sad|「活生生的，比什麼寶貝都好」……壞人怎麼可以說這種話。|"Something living is better than any treasure"… Villains aren't supposed to say things like that.
a|idle|不像壞人的台詞？|It doesn't sound like a villain?
g|angry|不像啊！這樣我怎麼罵他！|No! How am I meant to shout at him now?!
@mizan
g|idle|他有項鍊，有戒指，還會做金子。|He's got a necklace, and a ring, and he can make gold.
g|sad|那些摸起來都是冷的。|They're all cold to touch.
a|sad|（把熱茶往 Mizan 那邊推了一點）|(pushing the hot tea a little closer to Mizan)
@chandani
g|angry|不可以帶走小寶寶！！|You can't take the baby away!!
a|sad|他沒有馬上帶走。王后一哭，他就停下來了。|He didn't, not straight away. He stopped when the queen cried.
g|sad|……看到別人哭會停下來，那他自己應該也常常哭吧。|…If he stops when somebody cries, I think he must cry a lot himself.
@shirin
g|surprised|忘了？！這種事也可以忘？！|She forgot?! How do you forget something like that?!
g|nervous|當了王后，就不記得欠過什麼。這種客人最多了！|She gets to be queen, and can't remember what she owes. We get so many customers like that!
g|angry|不過小孩不可以拿來抵押！這張單子我不蓋章！|But you can't pawn a child! I'm not stamping that!

# 5
s|palace-hall
a|idle|第一天，王后把她聽過的名字全部說了一遍。都不對。|On the first day, the queen said every name she'd ever heard. They were all wrong.
a|idle|第二天，她派人去外面打聽，帶回來好多奇怪的名字。|On the second, she sent people out to ask, and they brought back some very strange ones.
a|idle|王后問：「你是不是叫羊腿？」小矮人說：「不對。」|"Are you called Sheepshanks?" asked the queen. "No," said the little man.
q|換你猜。他叫什麼名字？|Your turn. What's his name?
o|卡斯帕|Caspar
a|happy|卡斯帕，這個名字好聽！王后第一天，第一個就猜這個。|Caspar! That's a nice name. It's the very first one the queen tried, on the very first day.
a|idle|小矮人搖搖頭說：「不對。」|The little man shook his head. "No," he said.
o|排骨|Spareribs
a|surprised|排骨！書上真的有這一個。他低頭看了看自己的肚子。|Spareribs! That one's really in the book. He looked down at his tummy.
a|idle|然後他說：「不對。」|"No," he said.
o|鞋帶腿|Laceleg
a|surprised|鞋帶腿！書上真的有這一個。他低頭看了看自己的腳。|Laceleg! That one's really in the book. He looked down at his feet.
a|idle|然後他說：「不對。」|"No," he said.
q|end
r
a|nervous|沒有猜中也不奇怪。全國的名字都問完了，還是沒有一個對。|I'm not surprised. They'd tried every name in the country, and not one of them was right.
a|sad|這一句是我自己加的：每說一個名字，他就靠近一點，仔細地聽。|This line I added myself: each time she said a name, he leaned a little closer, and listened very hard.
s|forest-dusk
a|idle|第三天晚上，森林深處有一間小房子，門口生了一堆火。|On the third night, deep in the forest, there was a little house with a fire in front of it.
a|idle|小矮人繞著火跳舞，唱著明天就有孩子了，沒有人知道他的名字。|The little man was dancing round it. Tomorrow he'd have the child, he sang, and nobody knew his name.
a|idle|唱到最後一句，他把自己的名字唱了出來。樹後面，有人聽見了。|And in the very last line, he sang it. Behind a tree, somebody heard.
@nadir
g|surprised|自己唱出來？！|He sang it himself?!
g|nervous|有秘密的時候不可以唱歌。一唱就忘記自己在說什麼。|You mustn't sing when you've got a secret. You forget what you're saying.
a|idle|你唱過什麼？|What did you sing?
g|nervous|……藏點心的地方。|…Where I'd hidden the sweets.
@ahd
g|idle|羊腿。……真的有人叫羊腿？|Sheepshanks. …Is anyone really called Sheepshanks?
a|happy|書上是這樣寫的。|That's what the book says.
g|happy|我認識一個叫「星期二」的。他很準時。|I know a man called Tuesday. He's very punctual.
@vellamo
g|angry|笨蛋！再一個晚上就贏了，唱什麼歌！|You idiot! One more night and you'd have won! What are you singing for?!
g|sad|……不過高興的時候身邊沒有人，也只能唱給火聽了。|…Though if you're happy and there's no one to tell, I suppose you sing to the fire.
@mizan
g|happy|火在中間，他繞著跳。是一個圓。|The fire's in the middle, and he's dancing round it. That's a circle.
g|sad|圓上面只有他自己。還有好多空位。|He's the only one on it. There's such a lot of room.
@chandani
g|happy|他叫什麼叫什麼？！讓我猜！石頭？毛毛？|What is it, what is it?! Let me guess! Pebble? Fluffy?
a|happy|都不對。|No, and no.
g|nervous|……羊腿二號？|…Sheepshanks the Second?
@shirin
g|idle|暗號不可以唱出來。我們金庫也有一個。|You don't sing a password. We've got one for the vault.
g|nervous|有個新來的邊走邊念，走到櫃檯，客人都會背了。|A new boy once recited it on his way in. By the time he reached the counter, the customers knew it by heart.
a|surprised|後來呢？|What did you do?
g|happy|換了一個更長的！結果老闆自己也記不住！|We changed it to a longer one! Now my boss can't remember it either!

# fork
a|idle|王后會知道他的名字。可是她說出口以後，每個版本都不一樣。|The queen will learn his name. But once she's said it, every version goes its own way.
a|idle|有一份更早的手抄本，連前面的金子都要改。|There's an older manuscript where even the gold is different.
a|nervous|還有一種，是我自己寫的。今天說哪一種呢？|And there's one I wrote myself. Which shall I tell today?

# end right-name
s|palace-hall
a|idle|這是最多人讀過的說法。派出去的人，把聽到的名字告訴了王后。|This is the one most people have read. The messenger told the queen the name he'd heard.
a|idle|小矮人來了。王后先問：「你叫昆茨嗎？」他說：「不對。」|The little man came. "Is it Kunz?" asked the queen first. "No," he said.
a|idle|她又問：「那你叫海因茨嗎？」他說：「也不對。」|"Is it Heinz, then?" she asked. "No," he said again.
a|idle|王后說：「你該不會，叫倫佩爾施迪爾欽吧？」|"You wouldn't be called Rumpelstiltskin, would you?" said the queen.
a|idle|小矮人大叫：「是魔鬼告訴你的！」|"The devil told you that!" screamed the little man.
a|idle|他用力跺腳，右腳踩穿了地板，陷到腰那麼深。|He stamped so hard that his right foot went through the floor, and he sank in up to his waist.
a|sad|他又抓住自己的左腳，把自己撕成了兩半。|Then he took hold of his left foot, and tore himself in two.
a|idle|孩子留下來了。故事就到這裡。|The child stayed. And that's the end.
@after
a|sad|他在森林裡有一間小房子。那天晚上，沒有人回去了。|He had a little house in the forest. Nobody came home to it that night.
a|sad|國王得到金子，王后留住孩子。幫忙的那一個，沒有人跟他道謝。|The king got his gold, and the queen kept her child. Nobody ever thanked the one who'd helped.
a|idle|如果是我寫，王后猜對以後，會先說一聲：「謝謝你。」|If I were writing it, when the queen had got it right, she'd say, "Thank you."
@nadir
g|surprised|撕成兩半？！人的身體沒有那麼容易……|In two?! A body doesn't just come apart like…
a|nervous|這一段不用研究。|You needn't look into that part.
g|nervous|好。我不研究。|All right. I won't.
g|idle|……她早就知道答案了。前面兩個，是故意猜錯的。|…She already knew the answer. She got the first two wrong on purpose.
a|sad|嗯。我也不懂她為什麼要這樣。|Mm. I don't know why she did that, either.
g|sad|他聽到第二個不對的時候，一定以為自己贏了。|When she got the second one wrong, he must have thought he'd won.
a|sad|……嗯。|…Mm.
g|nervous|姊，以後我們玩猜謎，你知道答案就直接說。|Sis, when we play riddles, if you know the answer, just say it.
@ahd
g|headache|說好的是猜。她沒有猜，是別人去聽來的。|They agreed she'd guess. She didn't guess. Somebody overheard it.
a|idle|那這樣算她贏嗎？|So does she win?
g|headache|他沒有說不可以。……算。可是不好看。|He never said she couldn't. …Yes. But it isn't handsome.
g|angry|最該罰的是國王。紡不完就要殺人，這是他說的。|It's the king who should be punished. He's the one who said he'd kill her.
a|sad|他在這一段，連出場都沒有。|He isn't even in this part.
g|angry|嗯。他在數金子。|No. He's counting his gold.
g|sad|……森林裡那堆火，應該要有人去熄掉。|…Somebody ought to go and put that fire out, in the forest.
a|sad|我也一直在想那堆火。|I keep thinking about that fire, too.
@vellamo
g|surprised|就這樣沒了？！|And he's just gone?!
a|sad|沒了。|He's gone.
g|angry|到底誰才是壞人？！爸爸吹牛，國王要殺人，王后賴賬！|Who's the villain here?! The father lies, the king threatens murder, and the queen won't pay!
g|idle|只有小矮人每次都準時，說到做到。扣三分，罰錯人了。|Only the little man's on time and does what he says. Three points off, for punishing the wrong one.
a|idle|可是他也趁她沒有辦法的時候，要了她的孩子。|He did ask for her child, though, when she had no choice.
g|sad|……對。這個我也沒有辦法幫他說話。|…Yes. I can't defend that.
g|idle|好，扣兩分。全部的人都不好，就他最倒霉。|All right, two points off. They're all bad, and he's the unluckiest.
@mizan
g|sad|一個變成了兩個。兩邊都不能用了。|One's turned into two. And neither half's any good.
a|sad|嗯。|Mm.
g|idle|他最會把短的接成長的。接了三個晚上。|Joining short things together was what he did best. He did it for three nights.
a|sad|……可是沒有人幫他接回去。|…But nobody joined him up again.
g|idle|他的名字好長。中間說不定有一條縫。|It's a long name. I wonder if there was a seam in it.
g|sad|王后說出來的時候，剛好說在那條縫上。|And when the queen said it, she said it just on the seam.
a|sad|我把這一句抄在旁邊。|I'm going to copy that into the margin.
@chandani
g|sad|小寶寶沒事……可是小矮人……|The baby's all right… but the little man…
a|sad|嗯。|Mm.
g|sad|他本來可以直接帶走寶寶的。他還等了三天。|He could've just taken the baby. And he waited three days.
g|angry|為什麼沒有人跟他說：「寶寶不可以給你，可是你可以來玩！」|Why didn't anyone tell him, "You can't have the baby, but you can come and play"?!
a|surprised|……來玩？|…Come and play?
g|happy|嗯！隔壁婆婆沒有孫子，都來我們棚子看小驢子！|Mm! The old lady next door hasn't got any grandchildren, so she comes to see our baby donkeys!
g|happy|她每次都笑著回家！|She always goes home smiling!
a|sad|那他就不用生氣了。|Then he wouldn't have had to be so angry.
@shirin
g|idle|我來看這張約。她還不出來，他就多給了三天。|Let me look at this agreement. She couldn't pay, so he gave her three more days.
g|idle|這叫寬限。通常要加錢的。他一枚銅錢都沒有加。|That's called a period of grace. You usually charge for it. He didn't ask for a single copper.
g|angry|這麼好說話的債主，我幾年也遇不到一個！結果他撕成兩半！|I don't meet a creditor that reasonable from one year to the next! And he ends up in two halves!
a|idle|你今天站在收賬的那一邊。|You're on the debt collector's side today.
g|nervous|我天天坐在那一邊啊。|I sit on that side every day.
g|sad|客人還完錢，頭也不抬就走了。……我也會想聽一聲謝謝。|People pay up and go, and they don't even look at you. …I'd like to be thanked, too, sometimes.
a|happy|（把最後一塊點心放到 Shirin 的盤子裡）謝謝你來。|(putting the last sweet on Shirin's plate) Thank you for coming.
g|lovestruck|……你再這樣，我會天天來喔！|…If you keep doing that, I'll be here every day!

# end ladle
s|farmland
a|idle|這是一份更早的手抄本。前面要改，女孩的煩惱正好相反。|This comes from an older manuscript. The beginning's different. The girl's trouble is just the opposite.
a|idle|大人叫她紡麻線，做衣服用的。可是她怎麼紡，出來的都是金線。|She was told to spin flax, for making clothes. But whatever she did, it came out gold.
a|sad|她坐在屋頂上紡了三天，紡不出一條普通的線，難過極了。|She sat on the roof and spun for three days without one ordinary thread, and she was very unhappy.
a|idle|小矮人說：「我來幫你。會有王子帶你走，第一個孩子要給我。」|"I'll help you," said the little man. "A prince will take you away. But your first child will be mine."
s|forest-dusk
a|idle|後面都一樣，要猜名字。她請一個信得過的女僕去森林裡找他。|The rest is the same. She has to guess his name, so she sent a maid she trusted into the forest to find him.
a|happy|半夜，女僕看見他騎著一支大湯匙，繞著火跑，唱出了名字。|In the middle of the night, the maid saw him riding round a fire on a big ladle, singing his name.
s|palace-hall-dusk
a|idle|女孩說出了那個名字。小矮人大叫：「是魔鬼告訴你的！」|The girl said the name. "The devil told you that!" cried the little man.
a|happy|說完，他騎上湯匙，從窗戶飛走了。|And with that, he got on his ladle and flew out of the window.
@after
a|idle|半夜自己走進森林的，是那個女僕。|It was the maid who walked into the forest alone, at night.
a|sad|她躲在樹後面記住名字，走了一整夜回來。書上只寫了一句。|She hid behind a tree, learned the name, and walked all night to get back. The book gives her one line.
a|idle|如果是我寫，會有人先問她：「你冷不冷？」|If I were writing it, someone would ask her first, "Are you cold?"
@nadir
g|happy|湯匙！騎著湯匙飛！|A ladle! He flies on a ladle!
a|happy|你覺得飛得起來嗎？|Do you think it would work?
g|happy|湯匙前面比較重，要坐後面一點才會平！|The bowl's the heavy end, so you'd have to sit well back to keep it level!
g|idle|……她會紡金子，可是大家要的是麻線。|…She could spin gold. But flax was what they wanted.
a|sad|嗯。所以她覺得自己壞掉了。|Mm. So she thought there was something wrong with her.
g|nervous|我有一次把作業寫成別的題目。講師說寫錯了，叫我重寫。|I once answered the wrong question by mistake. The lecturer said it was no good, and I had to do it again.
g|happy|可是他把那張紙留下來了！我有看到！|But he kept the paper! I saw him!
@ahd
g|happy|沒有人死。|Nobody died.
a|happy|只少了一支湯匙。|They're only missing a ladle.
g|idle|這一種，也沒有人要殺她。|And in this one, nobody was going to kill her.
a|idle|對。沒有國王，也沒有鎖門。|No. There's no king, and no locked door.
g|headache|那就是她自己答應的。……這樣比較難判。|Then she agreed of her own accord. …That makes it harder.
a|sad|前面那種，還可以怪國王。|With the other one, you could blame the king.
g|idle|嗯。換成我，會跟他說對不起。可是孩子還是不給。|Yes. If it were me, I'd say I was sorry. And I still wouldn't give him the child.
g|idle|兩樣都要說清楚。不然他會一直在窗戶外面等。|You have to tell him both. Or he'll keep waiting outside the window.
@vellamo
g|happy|哈！騎湯匙走！這才叫退場！|Ha! Off on a ladle! Now that's an exit!
a|happy|你差點把茶噴出來。|You nearly spat out your tea.
g|happy|輸了就飛走，誰也沒有受傷！加分！|He loses, he flies away, and nobody's hurt! Extra points!
g|surprised|而且開頭好太多了！紡出來全是金子，她還難過！|And it's a far better beginning! It all comes out gold, and she's miserable!
a|idle|後來的書把這一段改掉了。|Later books changed that part.
g|idle|改的人大概覺得，沒有人會嫌金子煩。|I expect they thought nobody could ever be fed up with gold.
g|sad|……我信啊。只要能上路，我連會賺錢的店都不想顧。|…I believe it. I'd leave the most profitable shop in the world if it meant I could be on the road.
a|happy|那天晚上，她應該也想騎湯匙走。|I dare say she'd have liked a ride on that ladle, too.
@mizan
g|happy|湯匙是彎的。那天晚上的月亮，也是彎的。|A ladle's curved. The moon that night was curved, too.
a|surprised|書上沒有寫月亮。|The book doesn't mention a moon.
g|idle|嗯。我剛剛放上去的。|Mm. I've just put it there.
g|happy|女孩坐在屋頂，金線一直垂下來。遠遠看，像在下雨。|The girl's sitting on the roof, and gold thread's hanging down. From far away, it'd look like rain.
a|happy|金色的雨。|Golden rain.
g|idle|她覺得那是做壞的。我想跟她買。|She thought it had gone wrong. I'd like to buy it from her.
a|idle|你要拿來做什麼？|What would you do with it?
g|happy|不做什麼。掛起來看。|Nothing. Hang it up and look at it.
@chandani
g|laughing|騎湯匙！哇嘎嘎！我也要騎！|On a ladle! Wakakaka! I want a go!
a|happy|要很大的湯匙才行。|You'd need a very big one.
g|happy|有啊！煮驢子飯的那支，比我還高！|I've got one! The one for the donkeys' mash is taller than me!
g|nervous|……他飛走以後，會不會肚子餓？|…Won't he be hungry, after he's flown away?
a|idle|他有湯匙。應該會自己煮湯。|He's got a ladle. I expect he makes his own soup.
g|sad|自己煮，自己喝……|He makes it by himself, and eats it by himself…
g|happy|那叫他飛來我們棚子！我們有大鍋子，就少一支湯匙！|Then he should fly to our shed! We've got a big pot, and we could use another ladle!
a|happy|剛好一套。|That would make a set.
@shirin
g|surprised|只紡得出金子，還難過？！這種煩惱分我一半！|All she can spin is gold, and she's sad about it?! She can give me half of that problem!
a|happy|全部給你也可以。|You could have all of it.
g|happy|我明天就辭職！坐在屋頂上，紡一輩子！|I'd hand in my notice tomorrow! I'd sit on a roof and spin for the rest of my life!
g|nervous|……等一下。大家知道了，門口一定天天排隊。|…Wait. If people found out, there'd be a queue at the door every day.
a|idle|嗯。每個人都要一點。|Mm. Everyone would want a bit.
g|sad|沒有人會問我累不累，只會問今天紡了多少。|Nobody would ask if I was tired. They'd just ask how much I'd done today.
a|sad|所以她才想走吧。|I think that's why she wanted to leave.
g|idle|那我不要了。……偶爾紡一小段就好，夠買點心的那種。|Then I don't want it. …Just a little bit now and then. Enough for sweets.

# end say-it-again
s|palace-hall-dusk
a|nervous|這一種沒有人流傳。是我自己寫在書邊上的。|Nobody tells this one. I wrote it in the margin myself.
a|idle|王后已經知道名字了。她對小矮人說：「那三個晚上，謝謝你。」|The queen knew the name by now. She looked at the little man. "Thank you for those three nights," she said.
a|idle|她又說：「我一直忘了問你叫什麼。對不起。」|"I never asked what you were called," she added. "I'm sorry."
a|idle|小矮人沒有說話。王后問：「你為什麼想要一個孩子？」|The little man didn't answer. "Why do you want a child?" asked the queen.
a|sad|他說：「我家裡沒有人。孩子長大了，就會叫我的名字。」|"There's no one at home," he said. "When a child grew up, it would call me by my name."
a|idle|王后說：「孩子不能給你。可是你可以來看他，倫佩爾施迪爾欽。」|"I can't give him to you," said the queen. "But you can come and see him, Rumpelstiltskin."
a|happy|小矮人說：「再說一次。」王后就再說了一次。|"Say it again," said the little man. So the queen said it again.
a|idle|然後，小矮人問：「那你叫什麼名字？」|"And what's your name?" he asked.
a|sad|從磨坊到王宮，沒有人問過她這一句。她就告訴他了。|In the mill and in the palace, nobody had ever asked her that. So she told him.
@after
a|idle|這個故事，從頭到尾都在猜名字。|The whole story's about guessing a name.
a|sad|可是女孩叫什麼，書上沒有寫。先是磨坊主人的女兒，後來是王后。|But the book never once tells us hers. First she's the miller's daughter, and then she's the queen.
a|nervous|我也沒有寫。我不知道，不敢亂取。|I didn't write it, either. I don't know it, and I didn't like to make one up.
@nadir
g|surprised|等一下。……真的沒有！我從頭想了一遍，沒有！|Wait. …It really isn't there! I've been right through it in my head, and it isn't!
a|sad|我也是抄到第三次才發現的。|I didn't notice until I'd copied it out three times.
g|idle|最亮的那顆星星旁邊，常常還有一顆。大家都會漏掉。|There's often another star next to the brightest one. Everyone misses it.
a|idle|那要怎麼才看得到？|How do you get to see it?
g|happy|用手指把亮的那顆遮住！旁邊的就出來了！|Cover the bright one with your finger! Then the other one comes out!
a|surprised|……用手指。|…With your finger.
g|happy|嗯！很簡單！|Mm! It's easy!
a|happy|（把書上寫著金子的地方，用手指遮住）|(covering the word "gold" on the page with her finger)
@ahd
g|happy|你寫的。|You wrote this.
a|nervous|嗯。……可以嗎？|Mm. …Is it all right?
g|idle|她說了謝謝，說了對不起，也說了不行。三樣都說了。|She says thank you, and sorry, and no. She says all three.
a|idle|你覺得小矮人會守約嗎？|Do you think he'd keep his word?
g|idle|會。他從第一天起就沒有遲到過。|Yes. He hasn't been late once, since the first night.
g|headache|可是國王還沒有人罰。|Nobody's punished the king yet, though.
a|idle|下一頁就罰他。|I'll do it on the next page.
g|happy|好。我等下一頁。|Good. I'll wait for the next page.
@vellamo
g|sad|「再說一次。」……|"Say it again."…
a|nervous|這樣寫不好嗎？|Doesn't it work?
g|angry|你等一下！我在哭！讓我先哭完！|Just a minute! I'm crying! Let me finish!
a|surprised|好、好。|All, all right.
g|idle|……我在外面走好幾個月，大家都叫我「那個商隊的」。|…When I'm away for months, everyone just calls me "her with the caravan".
g|sad|有時候晚上睡覺以前，我會自己叫一次。怕忘記。|Sometimes I say it to myself before I go to sleep. In case I forget it.
a|happy|Vellamo。|Vellamo.
g|happy|……再說一次！|…Say it again!
@mizan
g|idle|名字很奇怪。是自己的，可是都是別人在用。|Names are odd. Yours belongs to you, and it's always other people who use it.
a|idle|他的，一直沒有人用過。|Nobody had ever used his.
g|happy|他的名字好長。叫一次，可以從門口走到窗邊。|It's a long one. You could walk from the door to the window while somebody said it.
a|happy|難怪他想再聽一次。|No wonder he wanted to hear it twice.
g|idle|女孩的名字，你沒有寫。|You didn't write down the girl's.
a|sad|嗯。那裡是空的。|No. There's a gap there.
g|happy|空著很好。那個形狀，剛好放得下一個名字。|A gap's good. It's just the right shape for a name.
@chandani
g|happy|就是這樣！！他不是壞人，他是沒有人陪！|That's it!! He wasn't bad! He just hadn't got anyone!
a|sad|嗯。|Mm.
g|nervous|可是他的名字那麼長，寶寶不會叫耶。|But his name's so long. The baby won't be able to say it.
a|happy|大概會叫成「欽欽」。|It'll probably come out as "Rumpy".
g|laughing|欽欽！哇嘎嘎！欽欽來了！欽欽坐這裡！|Rumpy! Wakakaka! Here comes Rumpy! Rumpy, sit here!
g|idle|我早上都會把驢子的名字叫一遍。漏掉哪一隻，牠就一直看我。|I say all the donkeys' names in the morning. If I miss one, it keeps looking at me.
a|sad|……嗯。牠在等你叫。|…Mm. It's waiting for you.
g|happy|所以我都會叫兩遍！|That's why I do it twice!
@shirin
g|sad|當了王后，就沒有人問她叫什麼了……|She got to be queen, and nobody ever asked her name…
g|idle|我在櫃檯也是。大家都叫我「欸」，或是「那個蓋章的」。|It's the same at the counter. People call me "hey", or "you with the stamp".
a|sad|沒有人叫你的名字嗎？|Doesn't anyone use your name?
g|happy|有一位老先生！他每次都說：「Shirin，早安。」|There's one old gentleman! "Good morning, Shirin," he always says.
a|happy|所以你都先幫他辦。|So you always see to him first.
g|nervous|……你怎麼知道。|…How did you know?
g|angry|等一下，那國王呢？他知道自己太太叫什麼嗎？！|Hang on, what about the king? Does he know his own wife's name?!
a|surprised|……我想，他不知道。|…I don't think he does.
g|angry|那叫他也猜三天！|Then give him three days to guess!
`
});
