/* 〈桃太郎〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js */
TEA.stories.push({
  id: 'momotaro',
  title: '桃太郎|Momotaro, the Peach Boy',
  blurb: '從桃子裡生出來的男孩，帶著狗、猴子和雉雞去打鬼。鬼做了什麼，每本書寫的都不一樣。|A boy born from a peach sets out with a dog, a monkey and a pheasant to fight the oni. What the oni did depends on which book you read.',
  region: 'eastasia', place: '日本|Japan',
  origin: '日本最有名的民間故事。最早在什麼時候出現，已經查不到了。十八世紀的江戶已經有給小孩看的圖畫小書，除了開頭，情節和現在差不多。|Japan\'s best-known folk tale. Nobody can say when it first appeared. By the eighteenth century there were already little picture books of it for children in Edo, and apart from the beginning they are much like the story told today.',
  history: '早期的說法裡，老夫婦吃了桃子變年輕，才生下桃太郎。鬼做過什麼壞事，也常常沒有寫。明治時代，福澤諭吉就說過，寶物是鬼的，桃太郎這樣去拿，跟強盜一樣。有的地方還有另外的版本，說他懶得出門。岡山人則認為，故事來自溫羅的傳說。|In early versions the old couple eat the peach, grow young again, and have a son. What the oni had done wrong was often left out. In the Meiji era the writer Fukuzawa Yukichi argued that the treasure belonged to the oni, and that taking it made Momotaro no better than a robber. Some places tell of a Momotaro too lazy to go. In Okayama, people trace the story to the legend of Ura.',
  parts: ['河上的桃子', '一個團子', '海上的島', '天亮以前', '鐵門前面'],
  endings: [
    { id: 'cart', title: '一車寶物|A Cartload of Treasure', hint: '最多人知道的說法。Ariadne 會說兩次。|The one everyone knows. Ariadne tells it twice.', source: '日本流傳最廣的說法，和 Ariadne 的頁邊註|the best-known Japanese telling, with Ariadne\'s marginalia' },
    { id: 'tree', title: '一棵大樹|One Big Tree', hint: '山裡的說法：他今天很忙，要搓繩子。|As told in the hills: he\'s busy today. He has rope to make.', source: '岡山與四國的「山行き桃太郎」|the "off to the hills" Momotaro of Okayama and Shikoku' },
    { id: 'kettle', title: '會響的大鍋|The Singing Cauldron', hint: '岡山的說法：沒有桃子，也沒有島。|As told in Okayama: there\'s no peach, and no island.', source: '日本岡山的溫羅傳說|the legend of Ura, from Okayama in Japan' }
  ],
  script: `
# open
a|idle|今天說一個從桃子裡生出來的男孩。他要去打鬼。|Today it's a boy who was born from a peach. He goes off to fight the oni.
a|idle|在日本，每個小孩都聽過這個故事。|Every child in Japan has heard this one.
@nadir
g|surprised|桃子裡？那桃子的核呢？|From a peach? Then what happened to the stone?
a|happy|書上沒有寫。|The book doesn't say.
g|happy|我知道了！他就坐在核的位置！|I know! He was sitting where the stone should be!
@ahd
g|idle|鬼是什麼？|What are oni?
a|idle|頭上長角的妖怪，力氣很大。|Monsters with horns, and very strong.
g|idle|我想知道他們做了什麼。|I meant, what did they do?
a|surprised|……你先坐。|…Do sit down.
@vellamo
g|happy|英雄打妖怪！好久沒有聽這麼簡單的了！|A hero fighting monsters! It's ages since I've heard something so simple!
a|nervous|……嗯。|…Mm.
g|nervous|你那個「嗯」是什麼意思？|What does that "mm" mean?
@mizan
g|idle|桃子是圓的。角是尖的。|Peaches are round. Horns are pointed.
a|idle|等一下它們會碰在一起。|They're going to meet, later on.
g|nervous|那圓的會破。|Then the round one will break.
@chandani
g|happy|桃子！今天的故事可以吃！|A peach! We can eat today's story!
a|idle|裡面有一個小男孩。|There's a little boy in it.
g|nervous|那不要咬……用聞的就好……|Then don't bite it… We can just sniff it…
@shirin
g|lovestruck|會去打鬼的男孩！長大一定很帥！|A boy who fights monsters! He must grow up so handsome!
a|happy|那裡的人也都這樣說。|They all say so there, too.
g|happy|好！我今天要坐最前面！|Right! I'm sitting at the front today!

# recap
a|idle|我翻回前面，唸幾行就好。|I'll turn back a few pages, and read you a line or two.
s|watchtower|ocean
a|idle|日本有一對老夫婦，在河上撿到一顆大桃子，裡面有個小男孩。|An old couple in Japan found a huge peach in the river, with a little boy inside.
a|idle|他叫桃太郎，力氣很大。有一天，他說要去鬼島打鬼。|They called him Momotaro, and he grew very strong. One day he said he'd go and fight the oni on their island.
a|idle|狗、猴子和雉雞吃了他的團子，跟他一起過海。|A dog, a monkey and a pheasant ate his dumplings, and crossed the sea with him.
a|idle|島上有鐵門，有寶物，還晾著好小的衣服。|On the island there was an iron gate, and treasure, and some very small clothes hung out to dry.
a|idle|天亮了，桃太郎站在門口大喊：「我來打鬼！」|At dawn, Momotaro stood at the gate. "I've come to fight you!" he shouted.
@nadir
g|idle|我查過了。桃子從正中間剖開，核會偏一點。|I checked. If you cut a peach down the middle, the stone's a bit to one side.
g|nervous|所以他出生的時候，應該坐得有點歪。|So he must have been sitting a little crooked.
@ahd
g|idle|門裡面的人，有沒有先說話？|Did the people behind the gate get to speak first?
g|idle|今天我想聽他們說。|I'd like to hear from them today.
@vellamo
g|nervous|那件小衣服，我回去以後想了好幾天。|I've been thinking about those little clothes for days.
g|nervous|我現在連人家晾的衣服都不敢看！|I can't even look at people's washing now!
@mizan
g|happy|我吃了一顆桃子。中間真的有一條線。|I ate a peach. There really is a line down the middle.
g|idle|我從那裡打開。裡面沒有人。|I opened it there. Nobody was in.
@chandani
g|happy|我做了團子！給小黑吃了一個！|I made dumplings! I gave one to Blackie!
g|nervous|牠黏住了，嘴巴打不開，好生氣。|He got stuck, and couldn't open his mouth, and he was furious.
@shirin
g|idle|門口站著三隻動物、一個帥哥。裡面在煮早飯。|Three animals and a handsome boy at the gate. Breakfast cooking inside.
g|nervous|我還是不知道要替誰加油。你說吧。|I still don't know who to cheer for. Go on.

# 1
s|farmland
a|idle|日本有一對老夫婦，沒有孩子。|There was an old couple in Japan who had no children.
a|idle|有一天，老婆婆去河邊洗衣服。河上漂來一顆好大的桃子。|One day the old woman was washing clothes in the river, and a huge peach came floating by.
a|idle|她搬回家，老公公拿起刀要切，桃子自己裂開了。|She took it home. The old man picked up a knife, and the peach split open by itself.
a|happy|裡面坐著一個小男孩，正在大聲哭。|Inside sat a little boy, crying at the top of his voice.
a|idle|他們高興極了，叫他桃太郎。太郎，就是大兒子的意思。|They were overjoyed. They called him Momotaro. Momo is a peach, and Taro means eldest son.
a|idle|他吃一碗飯就長大一點，吃兩碗就長大更多。全村就他力氣最大。|He grew with every bowl of rice he ate. Soon there was nobody in the village as strong.
a|sad|我總會想，桃子是從上游漂來的。沒有人往上游去問過。|I always think about that. The peach came from upstream. Nobody ever went up there to ask.
@nadir
g|happy|桃子真的會浮！熟的也會！|Peaches do float! Even ripe ones!
g|surprised|可是裡面坐了一個人，還浮得起來……那顆桃子到底有多大？！|But one with a person in it… How big was that peach?!
@ahd
g|idle|上游說不定有人在找他。|Somebody upstream may have been looking for him.
a|sad|故事裡沒有。|Not in the story.
g|idle|那是沒有人在找，還是沒有人寫？|Is that because nobody was, or because nobody wrote it down?
@vellamo
g|nervous|等一下，老公公的刀都舉起來了！差一點點耶！|Wait, the old man had the knife in the air! That was so close!
g|happy|才開場三句，就差點沒有主角！好刺激！|Three lines in, and we nearly lost our hero! How thrilling!
@mizan
g|happy|桃子身上本來就有一條線，從上到下。|A peach has a line on it already, from top to bottom.
g|idle|從那裡打開，是最剛好的。他自己應該知道。|That's just the right place to open it. I think he knew.
@chandani
g|happy|桃子寶寶！聞起來一定香香的！|A peach baby! I bet he smells lovely!
g|nervous|……那驢子會一直跟在他後面，想舔他。|…Then the donkeys would follow him about, trying to lick him.
@shirin
g|happy|沒有孩子的老夫婦，河上漂來一個寶寶！太好了！|An old couple with no children, and a baby floats down the river! How lovely!
g|nervous|吃一碗就大一點……那他們的米缸還好嗎？|He grows with every bowl… Is their rice jar going to be all right?

# 2
s|private-courtyard
a|idle|桃太郎長大了。有一天他說：「我要去鬼島打鬼。」|Momotaro grew up. "I'm going to the island to fight the oni," he said one day.
a|idle|鬼做了什麼？有的書說他們搶村子，有的書一個字都沒有寫。|What had the oni done? Some books say they'd robbed the villages. Some books don't say a word about it.
a|idle|老婆婆做了黍米團子，黏黏甜甜的，讓他帶在路上吃。|The old woman made him millet dumplings for the road, all sweet and sticky.
s|caravan-road
a|idle|路上來了一隻狗。狗說：「給我一個團子，我就跟你去。」|On the way he met a dog. "Give me a dumpling," said the dog, "and I'll go with you."
a|idle|後來又來了一隻猴子，一隻雉雞。雉雞是一種長尾巴的野鳥。|Then along came a monkey, and then a pheasant. That's a wild bird with a long tail.
a|idle|也都是吃了一個團子，就跟著走了。|They each had a dumpling, too, and went along with him.
a|sad|如果是我寫，出門以前，他會先問老公公：「鬼對你們做過什麼？」|If I were writing it, he'd ask the old man before he left, "What did the oni ever do to you?"
@nadir
g|happy|狗跑得快，猴子會爬，雉雞會飛！三種都不一樣，好聰明！|The dog can run, the monkey can climb, the pheasant can fly! They're all different! That's clever!
g|nervous|……可是要去的是島。沒有一個會游泳。|…But it's an island. And not one of them swims.
@ahd
g|idle|有的書沒有寫鬼做了什麼？|Some books don't say what they'd done?
a|idle|嗯。只寫了他們是鬼。|Mm. Only that they were oni.
g|angry|那個不算原因。沒有原因，就不應該出發。|That isn't a reason. If you haven't got a reason, you shouldn't set out.
@vellamo
g|surprised|一個團子就換到一個夥伴？！|One dumpling, and he gets a companion?!
g|angry|我請一個護衛要三枚銀幣，還要包晚餐！|I pay three silver pieces for a guard, and dinner on top!
@mizan
g|idle|狗和猴子容易吵架。中間放一隻鳥，剛好。|Dogs and monkeys squabble. Put a bird between them, and it's just right.
g|happy|走路的時候，鳥的尾巴會一直晃。|Its tail would swing as they walked.
@chandani
g|happy|狗！猴子！長尾巴的鳥！今天好多！|A dog! A monkey! A bird with a long tail! There are so many today!
g|nervous|可是不可以吃一個團子就跟人家走啊！要先聞聞看他是不是好人！|But you can't go off with someone for one dumpling! You've got to sniff him first, and see if he's nice!
@shirin
g|idle|去打鬼，薪水是一個團子。|They're going to fight monsters, and the pay's one dumpling.
g|angry|受傷怎麼賠？有沒有寫？沒有寫對不對！|What if they get hurt? Is that in writing? It isn't, is it!
g|angry|叫牠們先不要走！我幫牠們寫一張約！|Tell them to wait! I'll draw up a contract!

# 3
s|ship-underway|ocean
a|idle|他們找了一條船，划了好多天。四個都沒有看過這麼大的海。|They found a boat, and rowed for days. None of the four had ever seen such a big sea.
a|idle|霧散開以後，前面有一座島。島上有高高的牆，還有鐵門。|When the mist cleared, there was an island ahead, with high walls and an iron gate.
s|watchtower|ocean
a|nervous|鬼島長什麼樣子，我想不出來。我先借一座石頭塔。|I can't picture an island of oni. I'll borrow a stone tower.
a|idle|雉雞先飛進去看。牠回來說：「好多鬼在喝酒唱歌！」|The pheasant flew in to look. "There are lots of oni," it reported, "all drinking and singing!"
a|idle|狗聽了好生氣。猴子把棍子握得緊緊的。|That made the dog very cross. The monkey gripped his stick tight.
a|sad|這一句是我自己加的：雉雞還看到繩子上晾著衣服，有幾件好小。|This line I added myself: it saw clothes hung on a line, too, and some of them were very small.
@nadir
g|nervous|衣服好小……那島上有小孩。|Very small clothes… So there are children on the island.
a|sad|嗯。|Mm.
g|idle|雉雞有告訴桃太郎嗎？|Did the pheasant tell Momotaro?
a|surprised|……我沒有寫。|…I didn't write that.
@ahd
g|idle|他們在喝酒唱歌。沒有拿武器。|They're drinking and singing. They haven't got weapons.
g|headache|這樣，我就不知道誰才是壞人了。|Now I can't tell who the bad ones are.
@vellamo
g|happy|先派鳥進去看！好專業！|Sending the bird in first! How professional!
g|surprised|……等一下。你又加了那種句子。|…Hold on. You've gone and added one of those lines again.
a|nervous|哪一種？|One of what?
g|angry|小衣服那種！我現在怎麼幫他加油啊！|The little clothes! How am I supposed to cheer for him now?!
@mizan
g|idle|牆很高，門是鐵的。住在裡面的人，好像也在怕什麼。|The walls are high, and the gate's iron. It looks as if the people inside are frightened of something, too.
g|idle|不怕的話，用木頭就夠了。|If they weren't, wood would do.
@chandani
g|happy|有小鬼！小鬼的角一定也小小的！|There are little oni! I bet their horns are little, too!
g|sad|……桃太郎要去打他們嗎？|…Is Momotaro going to fight them?
a|sad|他還不知道有小鬼。|He doesn't know about the little ones yet.
@shirin
g|nervous|喝酒，唱歌，衣服晾在外面……|Drinking, singing, laundry on the line…
g|nervous|這跟我們錢莊放假的時候一模一樣。|That's exactly like our bank on a holiday.

# 4
s|shoreline-dusk|ocean
a|idle|他們把船藏在岩石後面，等天亮。|They hid the boat behind the rocks, and waited for morning.
a|idle|聽說鬼有好多寶物。有一頂斗笠，戴上就沒有人看得見你。|The oni were said to have all sorts of treasure. There was a hat that made you invisible.
a|idle|還有一把小槌子。敲一下，想要什麼就有什麼。|And there was a little mallet. Give it a tap, and you'd have whatever you wanted.
a|idle|猴子問：「寶物是誰的？」狗說：「打贏了就是我們的。」|"Whose treasure is it?" asked the monkey. "Ours, if we win," said the dog.
a|idle|桃太郎沒有說話。他把最後一個團子分成四份。|Momotaro said nothing. He split the last dumpling into four.
a|nervous|這兩句是我自己加的。書上沒有人問過寶物是誰的。|I added that part myself. In the book, nobody asks whose it is.
a|idle|島上的燈一盞一盞熄了。裡面的人都去睡了。|One by one, the lamps went out on the island. Everyone in there had gone to bed.
@nadir
g|surprised|有隱身的斗笠，那他們為什麼不戴？戴上就沒有人打得到了！|They've got an invisible hat? Why don't they wear it? Then nobody could hit them!
g|sad|……啊。因為他們不知道有人要來。|…Oh. Because they don't know anyone's coming.
@ahd
g|angry|「打贏了就是我們的。」強盜也是這樣說的。|"Ours, if we win." That's what robbers say.
a|idle|所以他沒有回答。|That's why he didn't answer.
g|idle|沒有回答，也沒有說不對。|He didn't answer. He didn't say it was wrong, either.
@vellamo
g|idle|等一下。敲一下就什麼都有，他們幹嘛還要去搶村子？|Hang on. If they can have anything with one tap, why would they go and rob villages?
a|surprised|……真的。|…That's true.
g|happy|抓到了！這個故事有洞！我就覺得哪裡怪怪的！|Got it! There's a hole in the story! I knew something was off!
@mizan
g|idle|一個小團子，分成四份。每一份都只有一點點。|One little dumpling, split in four. There's hardly anything in each bit.
g|happy|可是一樣大。他有仔細分。|But they're all the same size. He was careful.
@chandani
g|sad|最後一個還分給大家……桃太郎也是好人啊。|He shared the last one… Momotaro's nice, too.
g|nervous|好人跟好人，為什麼要打架？|Why do nice people have to fight nice people?
a|sad|他們還沒有說過話。|They haven't talked to each other yet.
@shirin
g|idle|如果是搶來的，要還給原來的人。那要先有一張清單。|If it's stolen, it goes back to whoever owned it. For that, you need a list.
a|idle|沒有人寫過清單。|Nobody ever made one.
g|angry|那就先不要動！全部都不准動！先盤點！|Then nobody touch anything! Not one thing! We do an inventory first!

# 5
s|watchtower|ocean
a|idle|天亮了。牆裡面冒出白煙，有人在煮早飯。|Morning came. White smoke rose from behind the wall. Somebody was cooking breakfast.
a|idle|桃太郎綁好頭上的布條，走到鐵門前面，敲了三下。|Momotaro tied on his headband, walked up to the iron gate, and knocked three times.
a|idle|門裡面有人問：「誰呀？」|"Who is it?" someone asked from inside.
a|idle|桃太郎大喊：「我是日本第一的桃太郎！我來打鬼！」|"I'm Momotaro, the greatest in Japan!" he shouted. "I've come to fight you!"
a|idle|門裡面忽然安靜了。|It went very quiet behind the gate.
a|idle|雉雞飛上牆頭。狗和猴子都看著桃太郎，等他說下一句。|The pheasant flew up onto the wall. The dog and the monkey watched Momotaro, waiting for what he'd say next.
a|sad|我總會想在這裡停一下。他只要再多問一句就好。|I always want to stop here. One more question would have been enough.
@nadir
g|idle|他可以問：「你們有沒有搶東西？」|He could ask, "Did you steal anything?"
g|happy|問一句只要一下子！打架要一整天！怎麼算都是先問比較快！|It takes a moment to ask, and all day to fight! However you work it out, asking's quicker!
@ahd
g|sad|裡面的人問：「誰呀？」|"Who is it?" they said.
a|sad|嗯。|Mm.
g|sad|會這樣問，是因為平常來敲門的，都是認識的人。|You say it like that when it's usually someone you know.
@vellamo
g|nervous|我在一個關口遇過這樣的事。兩邊的人都不說話，手都放在刀上。|I saw this once, at a border post. Nobody was talking, and everyone had a hand on a sword.
a|nervous|後來呢？|What happened?
g|happy|有一匹駱駝打了好大的噴嚏！全部的人都笑了！桃太郎，快打噴嚏！|A camel gave the most enormous sneeze! And everyone laughed! Quick, Momotaro, sneeze!
@mizan
g|idle|門外面有四個。門裡面不知道有幾個。|Four outside the gate. Nobody knows how many inside.
g|idle|門是薄的。中間只隔著這麼一點點。|A gate's thin. There's only that much between them.
@chandani
g|angry|早飯時間不可以打架！！|You can't fight at breakfast time!!
g|idle|大家都還沒有吃。先吃！吃飽了再說！|Nobody's eaten yet. Eat first! Then we'll see!
a|happy|吃飽以後呢？|And when they've eaten?
g|happy|就會想睡覺，不想打了！|They'll feel sleepy, and they won't want to!
@shirin
g|sad|才剛起床，頭髮都還沒有梳，外面就有人喊要打你。|You've only just got up, you haven't combed your hair, and someone's outside shouting that he'll fight you.
g|nervous|我光是遇到太早來敲門的客人，就想哭了。|I want to cry when a customer just knocks too early.

# fork
a|idle|這扇門，有的地方打開了。有的地方，根本沒有人走到過。|In some places the gate was opened. In others, nobody ever got that far.
a|idle|在另一個地方，沒有桃子，也沒有島。只有一個大鍋子。|And in one place they say there was no peach, and no island. Only a big cauldron.
a|idle|今天說哪一種呢？|Which shall I tell today?

# end cart
s|watchtower|ocean
a|idle|這是大家最熟的說法。雉雞從裡面打開門，他們全部衝了進去。|This is the one everybody knows. The pheasant opened the gate from inside, and they all charged in.
a|idle|打了一場大仗，鬼輸了。鬼的首領跪下來，交出全部的寶物。|There was a great battle, and the oni lost. Their chief knelt down and gave up all the treasure.
s|farmland
a|happy|桃太郎把寶物堆上車，高高興興回家。全村的人都出來拍手。|Momotaro piled it on a cart and went home in triumph. The whole village came out and clapped.
a|nervous|書到這裡就完了。可是我想從島上那邊，把這一天再說一次。|That's where the book ends. But I'd like to tell that day again, from the island.
s|watchtower-dusk|wind
a|idle|早上，島上的人在煮飯。外面有人說要打他們，他們不知道為什麼。|In the morning, they were cooking. Somebody outside said he'd come to fight them. They didn't know why.
a|sad|到了晚上，鐵門壞了。鍋子還在火上，飯都燒焦了。|By evening the gate was broken. The pot was still on the fire, and the rice had burnt black.
a|idle|有個小鬼問：「他是誰？」媽媽說：「他說他是桃子生的。」|"Who was he?" asked a little oni. "He said he came from a peach," said his mother.
a|sad|小鬼想了好久，又問：「那我們對桃子做過什麼？」|The little oni thought about it for a long time. "Then what did we do to the peach?" he asked.
@after
a|sad|書上沒有這個小鬼。是我一直覺得，他應該在那裡。|There's no little oni in the book. I've just always felt he must have been there.
a|idle|桃太郎後來過得很好。小鬼長大以後怎麼樣，沒有人寫。|Momotaro lived very well after that. Nobody wrote what became of the little oni.
a|sad|如果是我寫，桃太郎老了以後，有一天會有人來敲他的門，敲三下。|If I were writing it, one day, when Momotaro was old, someone would come and knock at his door. Three times.
@nadir
g|sad|「我們對桃子做過什麼」……什麼都沒有啊。|"What did we do to the peach?" …Nothing. They didn't do anything.
a|sad|嗯。|Mm.
g|idle|這樣記錄不公平。書上只有一邊的說法。|It isn't a fair record. The book's only got one side.
a|sad|另外一邊的人，沒有筆。|The other side hadn't got a pen.
g|surprised|那要借他們啊！|Then somebody should lend them one!
g|happy|……你剛剛就借了。你寫了一整段！|…You just did. You wrote a whole bit for them!
a|happy|只有一段。|Only a bit.
g|happy|第一次觀察，都只有一段！|It's always only a bit, the first time you observe something!
@ahd
g|angry|沒有問，就打了。|He fought them without asking.
a|sad|可是大家都叫他英雄。|And everyone calls him a hero.
g|headache|如果鬼真的搶過村子呢？|What if they really had robbed the villages?
a|idle|有的書是這樣寫的。|Some books say so.
g|idle|那就一樣一樣還給村子。不可以堆上車，拉回自己家。|Then it goes back to the villages, one thing at a time. You don't pile it on a cart and take it home.
g|sad|……飯燒焦的味道，會留在屋子裡好幾天。|…The smell of burnt rice stays in a house for days.
a|sad|（把桌上的茶壺，從火上拿下來）|(taking the teapot off the flame)
@vellamo
g|surprised|你把同一天說了兩次？！|You told the same day twice?!
a|nervous|會很奇怪嗎？|Was that odd?
g|idle|第一次我有拍手。第二次，我把手收起來了。|The first time, I clapped. The second time, I put my hands away.
g|angry|太過分了！害我覺得剛剛拍手的自己好壞！|That's so unfair! Now I feel horrid for clapping!
a|sad|大家都會拍的。我第一次聽，也拍了。|Everyone claps. I did, the first time I heard it.
g|sad|「那我們對桃子做過什麼？」……我今天不打分數了。|"Then what did we do to the peach?" …I'm not giving a score today.
g|idle|你要寫下去。有人來敲他的門，然後呢？|You've got to go on with it. Someone knocks at his door. And then?
a|idle|然後他會問：「誰呀？」|Then he says, "Who is it?"
@mizan
g|idle|去的時候，路是平的。回來的時候，車子壓出了兩條線。|The road was smooth when he went. Coming back, the cart left two lines in it.
a|idle|寶物很重。|Treasure's heavy.
g|sad|線從島上一直連到他家。擦不掉。|They run all the way from the island to his house. You can't rub them out.
a|sad|嗯。|Mm.
g|idle|頭上有角，我覺得很好看。為什麼大家會怕？|I think horns look nice. Why is everyone afraid of them?
a|idle|因為自己沒有吧。|Because they haven't got any themselves, I suppose.
g|happy|沒有角的才奇怪。上面空空的。|It's odder not to have horns. There's nothing up there.
a|happy|（伸手摸了摸自己的頭頂）|(reaching up to feel the top of her head)
@chandani
g|sad|小鬼好可憐……飯也燒焦了……|The poor little oni… and the rice got burnt…
g|angry|桃太郎！回來！把東西還給人家！|Momotaro! Come back here! Give them their things!
a|sad|他已經回到家了。|He's already home.
g|idle|那就請老婆婆再做一次團子。這次做好多好多。|Then the old lady should make dumplings again. Lots and lots this time.
g|happy|拿去島上，大家一起吃！嘴巴黏住了，就沒有人可以吵架！|And they can take them to the island, and everyone can eat together! If your mouth's stuck, you can't argue!
a|happy|……這是我聽過最好的辦法。|…That's the best plan I've ever heard.
g|happy|小鬼可以吃兩個！|The little oni gets two!
@shirin
g|nervous|慘了。我從小就覺得打鬼的人好帥。|Oh dear. I've thought monster-fighters were dashing since I was small.
a|idle|現在呢？|And now?
g|idle|帥還是帥。可是那一車東西，我不敢收。|He's still dashing. But I wouldn't dare take that cartload.
a|surprised|送上門的也不收？|Not even if he brought it to your door?
g|idle|來路說不清楚的東西，收了晚上會睡不著。|If nobody can say where a thing's from, you take it in and then you can't sleep.
g|sad|說不定裡面有小鬼的碗。很普通，他天天在用的那種。|The little oni's bowl might be in there. Just an ordinary one, that he uses every day.
a|sad|……我沒有想到碗。|…I hadn't thought of a bowl.
g|angry|退回去！運費我出！|Send it back! I'll pay the carriage!

# end tree
s|private-courtyard
a|happy|在山裡的說法裡，前面錯了一大半。桃太郎根本沒有去過鬼島。|In the hills they say most of that's wrong. Momotaro never went near the island.
a|idle|他整天躺著睡覺。鄰居來叫他：「一起去山上砍柴吧！」|He lay about asleep all day. "Come and cut wood with us!" called the neighbours.
a|idle|第一天他說：「今天要搓繩子。」第二天他說：「今天要做背墊。」|"I've rope to make today," he said the first day. "I've a back-pad to make today," he said the second.
a|happy|第三天他說：「今天要拔草鞋上的毛。」他什麼都沒有做。|"I've got to pull the fluff off my sandals today," he said the third. He didn't do any of it.
s|forest
a|idle|第四天他總算去了。大家都在砍柴，他在樹下睡午覺。|On the fourth day, at last, he went. Everyone else cut wood. He had a nap under a tree.
a|surprised|要回家了，他抓住一棵大樹，連根拔起來，扛在肩膀上。|When it was time to go home, he took hold of a great tree, pulled it up by the roots, and carried it off.
s|farmland-dusk
a|idle|他把樹往自己家的屋簷一靠。房子就垮了。|He leaned the tree against his own house. And the house fell down.
a|nervous|老公公一頭栽進飯鍋，老婆婆一頭栽進粥鍋。故事就沒有了。|The old man went head first into the rice pot, and the old woman into the porridge. And that's the end.
@after
a|nervous|有的人說老夫婦就這樣死了。說的人都在笑，我不知道該不該笑。|Some people say that was the death of them. They laugh when they tell it. I never know whether to laugh.
a|idle|不過，只有在這一種裡，鬼島那天沒有事。|But this is the only one where nothing happened on the island that day.
a|happy|他們煮了早飯，曬了衣服，晚上一起唱歌。從來沒有聽過桃太郎。|They cooked breakfast, and dried their clothes, and sang in the evening. They never even heard of Momotaro.
@nadir
g|surprised|連根拔起來？！樹根跟樹一樣大耶！|By the roots?! The roots are as big as the tree!
a|happy|那裡的人說他力氣很大。|They do say he was strong.
g|idle|他不會砍，所以用拔的。這樣其實很有創意。|He didn't know how to cut it, so he pulled it. That's quite original, really.
g|nervous|問題是放的地方。拿起來容易，放下去難。|The trouble's where he put it. Picking things up's easy. Putting them down is hard.
a|happy|你也是。書都只會拿，不會放。|You're the same. You take books out, and never put them back.
g|surprised|我有放！放在地上！|I do put them! On the floor!
@ahd
g|happy|……拔草鞋上的毛。|…Pulling the fluff off his sandals.
a|happy|你在笑這個。|That's what you're laughing at.
g|idle|我跟這種人一起走過沙漠。每天都有不一樣的理由。|I crossed the desert with someone like that. He'd a different excuse every day.
a|idle|後來呢？|What happened?
g|idle|有一天起了沙暴。他一個人拉住了三匹駱駝。|One day there was a sandstorm. He held on to three camels by himself.
a|surprised|所以他沒有真的那麼懶？|So he wasn't really that lazy?
g|happy|他真的很懶。第二天又睡過頭。|He really was. He overslept again the next morning.
a|happy|鬼島上的人，應該會喜歡這種桃太郎。|I think the people on the island would have liked this Momotaro.
@vellamo
g|happy|哈哈哈！我等了那麼久，他在睡覺！|Ha! All that waiting, and he's asleep!
a|happy|團子也白做了。|The dumplings were for nothing, too.
g|surprised|那狗呢？！猴子呢？！牠們還在路邊等嗎？！|Then what about the dog?! And the monkey?! Are they still waiting by the road?!
a|surprised|……我沒有想到牠們。|…I forgot about them.
g|idle|總評：一點道理都沒有。可是好好笑，加分。|Verdict: it makes no sense at all. But it's so funny. Extra points.
g|sad|我們商隊越累的晚上，故事就越亂來。大家笑一笑，就睡得著了。|The more tired the caravan is, the sillier the stories get. Everyone has a laugh, and then we can sleep.
a|happy|山裡砍柴的人，大概也是這樣。|I expect it was the same for the woodcutters.
@mizan
g|happy|一間小房子，上面躺著一棵大樹。好好笑的形狀。|A little house with a big tree lying on top. What a funny shape.
a|idle|樹比房子高多了。|The tree was much taller than the house.
g|idle|樹應該也嚇了一跳。它站了那麼多年，第一次躺下來。|I expect the tree got a shock, too. After standing all those years, it was lying down.
g|happy|它可以看到天空的另外一邊了。|It could see a different bit of the sky.
a|happy|你比較喜歡這一種結局嗎？|Do you like this ending better?
g|happy|嗯。因為繩子上的小衣服，那天應該曬乾了。|Mm. Because those little clothes on the line would have dried that day.
a|happy|……對。那天太陽很好。|…Yes. It was a sunny day.
@chandani
g|laughing|頭在鍋子裡！！哇嘎嘎！！|Their heads are in the pots!! Wakakaka!!
g|nervous|……他們有沒有受傷？|…Are they hurt?
a|nervous|在我的本子裡，只有頭髮沾到粥。|In my notebook, they've only got porridge in their hair.
g|happy|那洗一洗就好了！|Then they can just wash it out!
g|idle|不過第一次砍樹，應該要有人教他。不可以叫他自己亂拔。|Somebody should've shown him, though, if it was his first tree. You can't just let him pull things up.
a|idle|你第一次照顧驢子，有人教你嗎？|Did someone show you, when you first looked after donkeys?
g|happy|有！驢子教的！做錯了牠就踩我的腳！|Yes! The donkeys did! When I got it wrong, they stood on my foot!
@shirin
g|happy|「今天要拔草鞋上的毛」！我要學起來！|"I've got to pull the fluff off my sandals"! I'm going to use that!
a|surprised|你要用在哪裡？|What for?
g|nervous|老闆叫我搬舊賬本的時候。|When my boss tells me to move the old ledgers.
a|idle|他會相信嗎？|Will he believe you?
g|idle|第一天會。第二天我就說要搓繩子。|He will the first day. The second day, I'll have rope to make.
g|happy|到了第四天，他就自己搬完了！|By the fourth day, he'll have moved them himself!
a|happy|那這樣的桃太郎，你還覺得帥嗎？|And do you still think this Momotaro's handsome?
g|lovestruck|可以把一棵樹扛回家耶！……房子蓋牢一點就好了。|He can carry a tree home! …You'd just need a stronger house.

# end kettle
s|blue-lapis-mountain-window
a|idle|日本有個地方叫岡山。那裡的說法沒有桃子，也沒有島。|There's a place in Japan called Okayama. They say there was no peach there, and no island.
a|idle|有個叫溫羅的人，從很遠的國家來。他好高，頭髮和鬍子都是紅的。|A man called Ura came from a country far away. He was very tall, and his hair and beard were red.
a|idle|有人說他搶船、抓人。也有人說他其實是很受敬重的王。|Some said he robbed ships, and carried people off. Some say he was really a king whom people respected.
a|idle|京城派了一位王子來打他。溫羅中了箭，變成一條鯉魚逃進河裡。|The court sent a prince to fight him. Ura was hit by an arrow, turned into a carp, and fled into the river.
a|idle|王子變成抓魚的鳥，抓住了他，砍下他的頭。|The prince turned into a fishing bird, caught him, and cut off his head.
s|blacksmith-workshop-dusk
a|sad|可是那顆頭一直叫，叫了十三年。埋在廚房底下，還是在叫。|But the head went on howling for thirteen years. They buried it under a kitchen, and still it howled.
a|idle|有天晚上，溫羅到王子的夢裡說：「請讓我太太來這裡煮飯。」|One night Ura came to the prince in a dream. "Let my wife come and cook rice here," he said.
a|idle|他的太太來了，點起火，把米放進大鍋。鍋子響了起來。|His wife came. She lit the fire, and put rice in the great cauldron. And the cauldron began to sing.
a|sad|從那天起，溫羅就不叫了。|From that day on, Ura stopped howling.
@after
a|idle|他的太太是山腳下村子裡的人。大家叫她阿曾姬。|His wife came from the village at the foot of the hill. They called her Asohime.
a|sad|十三年裡，她應該都聽得見。可是沒有人想到要去問她。|She must have heard him, all those thirteen years. But it never occurred to anyone to ask her.
a|idle|那口大鍋現在還在。聽說響得好聽是好事，響得難聽是壞事。|The cauldron's still there. They say a sweet sound means good luck, and a harsh one means bad.
@nadir
g|happy|鍋子會響，是因為蒸氣！水滾了，裡面的空氣會一直震動！|A cauldron sounds because of the steam! When the water boils, it makes the air inside shake!
a|idle|那裡的人說那是溫羅。|The people there say it's Ura.
g|idle|……兩個都可以。我只知道它怎麼響，不知道它在說什麼。|…It can be both. I only know how it makes the sound. I don't know what it's saying.
a|happy|嗯。兩個都可以。|Mm. It can be both.
g|sad|他是從很遠的地方來的。一開始，應該沒有人聽得懂他說話。|He came from far away. I don't think anyone understood him, at the beginning.
a|sad|後來也一樣。大家只聽到他在叫。|It was the same at the end. All they heard was howling.
g|sad|十三年才有人聽懂。他只是在找他太太。|It took them thirteen years to understand. He was only looking for his wife.
@ahd
g|idle|有人說他搶船。有人說他是好的王。|Some say he robbed ships. Some say he was a good king.
g|headache|前面那一種，是打贏的人說的吧。|I suppose the first lot were the ones who won.
a|sad|我也這樣想。|I think so, too.
g|idle|可是他們後來有事，還是會去問那口鍋子。|But afterwards, when something was the matter, they went and asked the cauldron.
a|idle|嗯。現在也會。|Mm. They still do.
g|happy|那就是有人開始聽他說話了。晚了一點。|Then somebody did start to listen to him. A bit late.
a|sad|晚了十三年。|Thirteen years late.
g|idle|你說鍋子響了的時候，聲音放得好低。我喜歡那裡。|You let your voice go very low when the cauldron sang. I liked that part.
@vellamo
g|surprised|紅頭髮？從很遠的地方來？|Red hair? And he came from far away?
a|nervous|……書上是這樣寫的。|…That's what the book says.
g|nervous|就因為這樣，大家說他是鬼？|And that's why they called him an oni?
g|sad|我去過一個村子。小孩看到我的頭髮，嚇得躲到水缸後面。|I went to a village once. The children saw my hair, and hid behind the water jars.
a|sad|……Vellamo。|…Vellamo.
g|happy|沒事啦！後來我發糖，他們就排隊來摸了！還有人問我會不會燙手！|It was fine! I handed out sweets, and then they queued up to touch it! One of them asked if it was hot!
a|happy|會嗎？|Is it?
g|happy|你摸摸看！|Feel it yourself!
@mizan
g|idle|他變成魚，王子變成鳥。一直在換形狀。|He turned into a fish, and the prince into a bird. They kept changing shape.
a|idle|最後他變成了聲音。|In the end, he turned into a sound.
g|happy|嗯。聲音沒有形狀，就抓不到了。|Mm. A sound hasn't got a shape. So nobody could catch him.
g|idle|（用手指在杯口繞了一圈，杯子響了）|(running a finger round the rim of the cup until it hums)
a|surprised|……好好聽。|…That's lovely.
g|sad|十三年。奇怪，我覺得好長。|Thirteen years. It's strange. That feels so long.
a|sad|她後來來了。|She did come.
g|happy|嗯。所以就變好聽了。|Mm. That's why it sounded nice.
@chandani
g|idle|他一直叫，是因為肚子餓！|He kept howling because he was hungry!
a|surprised|肚子餓？|Hungry?
g|idle|小驢子一直叫，都是這樣。肚子餓了，或是找不到媽媽。|It's always that with baby donkeys. They're hungry, or they can't find their mum.
a|sad|……他在找他的太太。|…He was looking for his wife.
g|sad|那就是兩個都有。|Then it was both.
g|happy|還好太太來煮飯了！吃飽了，又有人陪，就不會叫了！|I'm glad she came and cooked! If you're full, and there's somebody with you, you don't need to howl!
a|happy|嗯。就是這樣。|Mm. That's just it.
@shirin
g|sad|太太就住在山腳下……那她天天都聽得到啊。|She lived at the foot of the hill… So she heard him every single day.
a|sad|嗯。十三年。|Mm. For thirteen years.
g|angry|王子也真是的！就不會早一點去問人家太太嗎！|Honestly, that prince! Couldn't he have asked the man's wife a bit sooner?!
a|idle|他是做了夢才知道的。|He only found out from a dream.
g|idle|有個客人天天來吵，吵了三個月。後來我問他：「你要什麼？」|One customer came and shouted at us every day for three months. "What is it you want?" I asked him in the end.
a|idle|他要什麼？|What was it?
g|sad|他太太的戒指押在我們這裡。他只是想看一眼。|We were holding his wife's ring. He only wanted to look at it.
g|happy|我拿給他看了！後來他每個月都來看，還幫我們修椅子！|So I showed him! Now he comes to see it every month, and he mends our chairs!
`
});
