/* 〈越來越小的島〉 接力故事(relay):關島查莫洛人的「頭髮織的網」。標題不寫頭髮和網,免得先說破。
   寫法見 docs/故事寫作規範.md「接力故事」,寫完跑 node tools/check_story.js
   藏的事:大魚在島底下啃出一條通道,從東邊的海灣通到西邊的泉水,牠就睡在泉水下面。
   線索:1 魚沒有往外海逃／2 男人把外面的海都找過了,女孩想說話沒人聽／3 島中間的碗半夜會跳／4 泉水一上一下／
   5 女孩用檸檬洗頭,皮丟在泉水裡／6 檸檬皮漂在另一邊的海灣。前四段不要說破,Nadir 猜到了也先不說。
   碗和泉水的上下是 Ariadne 加的;檸檬皮、唱歌、剪頭髮織網、男人來幫忙拉,書裡都有。 */
TEA.stories.push({
  id: 'hair-net', relay: true,
  heading: '小小的怪事（{a}／{b}）|Small odd things ({a} of {b})',
  title: '越來越小的島|The Shrinking Island',
  blurb: '有一座島，一天比一天小。最強壯的人划船找了好多天，什麼都沒有找到。可是島上有六個人，各看到一件小小的怪事。|There\'s an island that gets smaller every day. The strongest men have been out in their canoes for days, and they\'ve found nothing. But six people on the island have each noticed some small, odd thing.',
  region: 'pacific', place: '關島|Guam',
  veil: {
    origin: '關島查莫洛人的老故事，說明這座島的中間為什麼那麼細。一九五一年已經寫進書裡，現在島上的小孩也都聽過。|An old story of the CHamoru people of Guam. It tells why the island\'s so narrow in the middle. It was in a book by 1951, and children on the island still grow up with it.',
    history: '每一本書寫的都不太一樣，連水果都不同，有的寫檸檬，有的寫橘子。半夜會跳的碗、會動的泉水，是 Ariadne 加的。島是怎麼得救的，要等有人聽完結局，才會寫在這裡。|No two books tell it the same way. They can\'t even agree on the fruit. Some say lemons, and some say oranges. The bowls that jump at night and the spring that moves are Ariadne\'s. How the island was saved will be written here once somebody has heard the ending.'
  },
  origin: '關島查莫洛人的老故事，說明這座島的中間為什麼那麼細。一九五一年已經寫進書裡，現在島上的小孩也都聽過。|An old story of the CHamoru people of Guam. It tells why the island\'s so narrow in the middle. It was in a book by 1951, and children on the island still grow up with it.',
  history: '靠果皮發現通道、剪下長頭髮織網，書裡都有。有的書說魚是被歌聲引來的，有的說牠自己回來睡覺；有的書還寫，男人本來不讓女人參加，最後一起拉網，也認了錯。碗、會動的泉水，還有短頭髮那一段，是 Ariadne 加的。|The peel that gives the tunnel away, and the net of long hair, are in the books. In some the fish comes to hear the singing, and in others it only comes home to sleep. In some the men had shut the women out, and at the end they help to pull, and own that they were wrong. The bowls, the moving spring and the short hair are Ariadne\'s.',
  parts: ['漁夫', '船隊', '奶奶', '泉水', '洗頭的女孩', '回家的路'],
  chapters: [
    { guest: 'ahd', title: '漁夫|The Fisherman', clue: '漁夫看到大魚在咬島。牠一轉身就不見了，外面的海上沒有浪。|The fisherman saw a giant fish biting the island. It turned, and was gone. Out at sea there wasn\'t a ripple.' },
    { guest: 'vellamo', title: '船隊|The Canoes', clue: '男人把外面的海都找過了，沒有。有個女孩想說話，沒有人聽。|The men searched the whole sea outside, and found nothing. A girl had something to say, and nobody listened.' },
    { guest: 'chandani', title: '奶奶|The Grandmother', clue: '島的中間，有一間屋子。半夜，奶奶的碗會自己跳。|There\'s a house in the middle of the island. In the dead of night, Grandmother\'s bowls jump.' },
    { guest: 'mizan', title: '泉水|The Spring', clue: '西邊的泉水會動。葉子放上去，上來一點，下去一點。|The spring in the west moves. Put a leaf on it, and it rises a little, and sinks a little.' },
    { guest: 'shirin', title: '洗頭的女孩|The Girls at the Spring', clue: '女孩都在泉水邊用檸檬洗頭，皮就丟在水裡。早上，皮會變少。|The girls wash their hair with lemons at the spring, and drop the peel in the water. By morning, there\'s less of it.' },
    { guest: 'nadir', title: '回家的路|The Way Home', clue: '東邊的海灣，漂著檸檬皮。那裡沒有人用檸檬。|There was lemon peel floating in the eastern bay. Nobody uses lemons there.' }
  ],
  endings: [
    { id: 'net', title: '一起說出來|Putting It Together', hint: '六件小事，放在一起看。大魚到底藏在哪裡？|Six small things, side by side. So where\'s the fish hiding?', source: '關島查莫洛人的傳說，一九五一年起有書面記錄|a CHamoru legend of Guam, in print since 1951' }
  ],
  script: `
# 1
a|idle|今天的故事，我要拆成六段。第一段是一個天還沒亮就起床的人，所以我想先說給你聽。|I'm splitting today's story into six. The first part's about someone who gets up before dawn. So I thought of you.
g|idle|嗯。那個時候最安靜。|Mm. That's the quietest time.
s|shoreline-dusk|ocean
a|idle|大海中間有一座島，胖胖圓圓的。大家在海邊釣魚，在山上種東西，過得很好。|There was a nice plump island in the middle of the ocean. People fished by the shore, and grew things on the hills, and lived well.
a|nervous|可是最近有一點怪。東邊海灣的椰子樹，上個月離海十步，現在只剩三步。|But something was odd. In the eastern bay there was a palm tree. Last month it was ten steps from the sea. Now it was three.
g|idle|樹不會走。|Trees don't walk.
a|nervous|對。所以是島變小了。|No. So it was the island that was getting smaller.
a|idle|有一個漁夫，每天都是第一個出門。那天他划著小船，聽到一種聲音。喀滋，喀滋。|There was a fisherman who was always the first one out. That day he was paddling along when he heard a noise. Crunch. Crunch.
g|idle|（把手上的餅乾放下來）|(putting down her biscuit)
a|happy|不是你。你可以吃。|I don't mean you. Go on, eat it.
q|那是什麼聲音？|What was making the noise?
o|浪在打石頭|Waves on the rocks
a|idle|浪！漁夫一開始也這樣想。可是那天早上，海平得像一面鏡子。|Waves! That's what he thought, at first. But the sea that morning was as flat as a mirror.
a|surprised|是一條好大好大的魚。牠張開嘴巴，正在咬那座島。|It was a fish, a giant one. It had its mouth wide open, and it was biting the island.
o|有人在偷吃東西|Somebody having a secret snack
a|happy|偷吃！有一點對耶。只是牠吃的東西，比餅乾大很多。|A secret snack! You're not far wrong. Only it was a good deal bigger than a biscuit.
a|surprised|是一條好大好大的魚。牠張開嘴巴，正在咬那座島。|It was a fish, a giant one. It had its mouth wide open, and it was biting the island.
o|有東西在咬島|Something biting the island
a|surprised|在咬島，對了！是一條好大好大的魚，一口下去，就少了一塊沙灘。|Biting the island is right! It was a fish, a giant one. One bite, and there went a piece of the beach.
q|end
r
g|surprised|……咬島？|…It was eating the island?
a|happy|那裡的海真的有一種魚，嘴巴像鳥嘴，會啃珊瑚。我想故事就是從牠來的。|There really is a fish in those seas with a mouth like a beak. It gnaws at the coral. I think that's where the story comes from.
g|idle|漁夫怎麼辦？|What did he do?
a|nervous|他把船划近一點，想看清楚。船撞到一塊木頭，咚。魚的眼睛轉過來了。|He paddled closer, to get a better look. His boat bumped against a log. Thunk. And the fish's eye turned round.
a|idle|那隻眼睛，跟他的船一樣大。牠看了他一下，一轉身，就不見了。|That eye was as big as his boat. It looked at him. Then it turned, and it was gone.
g|idle|那麼大一條，怎麼會不見？|How can anything that big be gone?
a|idle|他也想不通。他一直看著外面的海。海上一點波浪都沒有。|He couldn't make it out, either. He watched the open sea for a long time. There wasn't a ripple on it.
g|idle|他每天都在那裡。他的眼睛很好。|He's out there every day. He's got good eyes.
g|idle|他沒有追。|He didn't go after it.
a|nervous|他、他只有一根釣竿。|He only had a f-fishing rod.
g|happy|嗯。那是對的。先回去說。|Mm. Then he was right. Go home first, and tell the others.
a|idle|他跑回村子，一間一間敲門。大家都氣壞了，最強壯的人都去拿魚叉。|He ran back to the village, and knocked on every door. They were furious. The strongest men all went for their spears.
g|idle|人多，不一定找得到。|You don't always find a thing by sending more people.
s|home
a|idle|後面是船隊的事。我想請 Vellamo 來聽。|Next come the canoes. I'll ask Vellamo.
g|happy|那個她懂。帶一大群人出門，她最會。|She'll know about that. Nobody's better at setting off with a crowd.

# 2
g|happy|聽說有一整個船隊！出發！我們要去哪裡！|I hear that there's a whole fleet! Off we go! Where are we going?!
a|happy|你先坐下來。茶還沒有倒。|Sit down first. I haven't poured the tea.
s|shoreline|ocean
a|idle|有一座島，一天比一天小。漁夫看到一條大魚在咬它，可是一轉眼，魚就不見了。|There's an island that gets smaller every day. A fisherman saw a giant fish biting it. And the next moment, it was gone.
g|surprised|咬島！！那條魚的胃口跟我爬完山一樣！！|Biting the island!! I'm like that when I've been over a mountain!!
a|idle|全島最強壯的男人都來了，帶著魚叉、繩子，還有最大的漁網。船在海邊排成一長排。|The strongest men on the island all came, with spears, and ropes, and the biggest nets they had. Their canoes stood in a long line on the beach.
g|happy|氣勢！氣勢最重要！有沒有人打鼓！|Now that's an entrance! Did anybody bring a drum?!
a|happy|書上沒有寫。我可以加一個。|The book doesn't say. I could put one in.
g|happy|加！咚咚咚！出門就是要有聲音！|Do! Boom, boom, boom! You can't set off without a bit of noise!
a|idle|女生也來了，站在沙灘上，想要一起去。男人說：「抓魚是我們的事。你們在家裡等。」|The women came down to the beach, too. They wanted to help. "Catching fish is our job," said the men. "You wait at home."
g|angry|喔？|Oh, is it?
a|nervous|有一個女孩舉起手，說：「我有一件事想說。有一點奇怪……」|One girl put up her hand. "There's something I wanted to say," she said. "It's a bit odd…"
q|男人怎麼回答她？|What did the men say to her?
o|「好，你說」|"Go on, then"
a|sad|「好，你說」。如果有人這樣回答，這個故事就會短很多。|"Go on, then." If only somebody had said that, this would be a much shorter story.
a|sad|他們說的是：「等我們抓到魚，再聽你說。」然後船就出去了。|What they said was, "Tell us when we've caught the fish." And off they went.
o|「等抓到魚再說」|"Tell us when we've caught it"
a|sad|等抓到魚再說……對了。他們已經在推船了，沒有人回頭。|When we've caught it… That's right. They were already pushing off, and nobody looked back.
o|「你怎麼知道的？」|"How do you know?"
a|idle|「你怎麼知道的？」這是一個很好的問題。只是那天沒有人問。|"How do you know?" That's a very good question. But nobody asked it that day.
a|sad|他們說的是：「等我們抓到魚，再聽你說。」然後船就出去了。|What they said was, "Tell us when we've caught the fish." And off they went.
q|end
r
g|angry|我第一次帶隊的時候也被這樣說過！「小姐，等路找到了再說！」我說的就是路在哪裡！|I got that, too, the first time I led a caravan! "Tell us when we've found the road, miss!" I was trying to tell them where it was!
a|surprised|後來呢？|What happened?
g|happy|他們繞了半天，回來問我。我泡好茶在等。|They went round in circles for half a day, and came back to ask. I had the tea ready.
s|shoreline-dusk|ocean
a|idle|船隊找了一天，兩天，好多天。淺的珊瑚旁邊找過了，深的海也找過了。|They searched for a day, and two days, and a great many days. They tried the shallows by the reef, and they tried the deep water.
a|nervous|沒有。連一片魚鱗都沒有。可是每天早上，島又少了一塊。|Nothing. They didn't find so much as a scale. But every morning, another piece of the island was missing.
g|idle|那晚上呢？有人看著嗎？|What about at night? Was anybody keeping watch?
a|idle|晚上大家都累得睡著了。連守衛都抱著魚叉在打呼。|At night they were all worn out, and asleep. Even the lookout was snoring, with his arms round his spear.
g|idle|外面全部都找過了？|They looked everywhere out there?
a|idle|嗯。全部。|Mm. Everywhere.
g|idle|怪了。在我們那裡，東西怎麼找都找不到，通常是坐在屁股下面。|That's funny. With us, when you've looked everywhere for a thing, it generally turns out that you're sitting on it.
a|happy|哈。我、我的筆也常常這樣。|Ha. It's the s-same with my pens.
s|home
a|idle|下一段在島的中間，有一位奶奶。我想問 Chandani。|The next part's in the middle of the island, with an old grandmother. I'm going to ask Chandani.
g|happy|好！叫她問那個女孩到底要說什麼！我好想知道！|Do! And tell her to find out what that girl wanted to say! It's killing me!

# 3
g|nervous|Vellamo 說有大魚在吃島！島上的動物怎麼辦！！|Vellamo says that a big fish is eating the island! What about the animals?!
a|happy|動物都還在。你先吃一塊餅。|The animals are all right. Have some cake first.
s|farmland
a|idle|有一座島，一天比一天小。大家在東邊的海上找大魚，找了好多天，都沒有找到。|There's an island that gets smaller every day. They've been looking for a big fish in the sea to the east. It's been days, and they haven't found it.
a|idle|島的中間，離海最遠的地方，住著一位奶奶。她覺得那裡最安全，魚又不會走路。|In the middle of the island, as far as you can get from the sea, lived an old grandmother. She felt quite safe there. Fish can't walk, after all.
g|happy|奶奶好聰明！|She's clever!
a|idle|她養了好多寄居蟹，因為孫子喜歡。每一隻都有名字。|She kept a lot of hermit crabs, because her grandson liked them. Every one of them had a name.
g|surprised|每一隻都有名字！！我喜歡這個奶奶！！|They've all got names!! I love this grandmother!!
a|happy|有一隻叫「慢慢」，還有一隻叫「更慢」。|There was one called Slow, and one called Slower.
s|private-courtyard-dusk
a|nervous|有一天半夜，奶奶被吵醒了。叮，叮，叮。架子上的碗，自己在跳。|One night a noise woke her. Clink, clink, clink. The bowls on the shelf were jumping, all by themselves.
g|surprised|碗會跳？！是活的嗎？！|The bowls were jumping?! Are they alive?!
a|idle|她起來看，碗就不跳了。她躺下去，碗又跳了。|She got up to look, and they stopped. She lay down again, and they started again.
q|奶奶怎麼找出是誰在搖碗？|How did she find out what was shaking them?
o|把耳朵貼在地上|She put her ear to the floor
a|surprised|耳朵貼地上，對了！她趴下去聽，聽到好深好深的地方，有聲音：咕嚕，咕嚕。|Her ear to the floor is right! She lay down and listened. And from very, very deep down, there came a sound. Glug. Glug.
o|整個晚上抱著碗|She hugged the bowls all night
a|happy|抱著碗！這樣碗就不會破了。可是還是不知道是誰在搖。|Hugged them! Well, they wouldn't have broken. But she still wouldn't have known what it was.
a|surprised|她趴在地上，用耳朵聽。好深好深的地方，有聲音：咕嚕，咕嚕。|She lay down, and put her ear to the floor. And from very, very deep down, there came a sound. Glug. Glug.
o|把孫子叫起來罵|She scolded her grandson
a|happy|孫子好可憐！他睡得可香了，手上還抱著一隻寄居蟹。|Poor boy! He was fast asleep, with a hermit crab in his arms.
a|surprised|奶奶趴在地上，用耳朵聽。好深好深的地方，有聲音：咕嚕，咕嚕。|She lay down, and put her ear to the floor. And from very, very deep down, there came a sound. Glug. Glug.
q|end
r
g|idle|咕嚕咕嚕……是肚子餓的聲音！|Glug, glug… That's what a tummy sounds like when it's hungry!
a|happy|奶奶也這樣想。她說：「島肚子餓了。」還在地上放了一塊餅。|That's what she thought, too. "The island's hungry," she said. And she put some cake on the floor for it.
g|surprised|那塊餅有不見嗎？！|Did the cake disappear?!
a|happy|有。被孫子吃掉了。|It did. Her grandson ate it.
g|happy|奶奶好好喔！！我也會放！！|She's so nice!! I'd have done that, too!!
a|idle|第二天早上，還有一件怪事。寄居蟹全部不見了。|And in the morning there was something else. The hermit crabs had all gone.
g|surprised|被吃掉了？！|Were they eaten?!
a|happy|沒有。牠們搬家了，排成一條線，全部往北邊的山上走。|No. They'd moved house. They were going off in a line, all of them, up the hill to the north.
g|idle|小驢子也會這樣。牠們不喜歡一個地方的時候，會比我先知道。|Donkeys are like that, too. When there's something wrong with a place, they know before I do.
a|idle|奶奶跟鄰居說碗會跳。鄰居笑她：「你是不是又做夢了？」她就不再說了。|She told the neighbours about her bowls. They laughed. "Have you been dreaming again?" they said. So she never mentioned it any more.
g|sad|怎麼可以笑她！碗真的有跳！|They shouldn't laugh at her! They really did jump!
s|home
a|idle|下一段在島的西邊，有一個好漂亮的泉水。我想問 Mizan。|The next part's on the west side, where there's a beautiful spring. I'll ask Mizan.
g|happy|請他幫我看寄居蟹有沒有到山上！|Ask him to see if the crabs got to the hill!

# 4
g|happy|寄居蟹到山上了。我猜的。牠們走得很整齊。|The crabs got to the hill. That's my guess. They were walking so tidily.
a|happy|我會跟 Chandani 說。她會很高興。|I'll tell Chandani. She'll be pleased.
s|shoreline|ocean
a|idle|有一座島，一天比一天小。船隊在外面找大魚，找不到。島中間的奶奶，碗會半夜跳起來。|There's an island that gets smaller every day. The men are out looking for a big fish, and can't find it. And in the middle, an old lady's bowls jump at night.
g|idle|海，碗。中間還少一個東西。|The sea, and the bowls. There's something missing in between.
s|forest
a|idle|今天要去島的西邊。那裡有一個泉水，藍得像把天空裝在裡面。|Today we're going to the west side. There's a spring there, as blue as if somebody had filled it with sky.
g|happy|很深嗎？|Is it deep?
a|idle|沒有人看過底。有一個小女孩，每天都坐在旁邊看，一看就是一個下午。|Nobody's ever seen the bottom. There's a little girl who sits beside it and watches, a whole afternoon at a time.
g|happy|我認識這種人。|I know somebody like that.
a|happy|我、我也認識。|S-so do I.
a|idle|別的小孩問她在看什麼。她說：「水會動。」大家看了一下，說沒有啊，就跑去玩了。|The other children asked what she was looking at. "The water moves," she said. They took a look, and said that it didn't, and ran off to play.
a|surprised|她就拿了一片葉子，輕輕放在水上，然後等。|So she took a leaf, and laid it on the water, and waited.
q|那片葉子怎麼動？|How did the leaf move?
o|一直轉圈圈|It went round and round
a|happy|轉圈圈！風吹的話會這樣。可是那天沒有風，樹葉都不動。|Round and round! It would if there was a wind. But there wasn't any that day. The trees were quite still.
a|surprised|葉子上來一點，又下去一點。上來，下去。很慢，很慢。|The leaf rose a little, and sank a little. Up, and down. Very, very slowly.
o|馬上沉下去|It sank at once
a|happy|沉下去！那她就要再去撿一片了。沒有，葉子好好的，浮在上面。|Sank! Then she'd have needed another one. No, it floated quite happily.
a|surprised|它上來一點，又下去一點。上來，下去。很慢，很慢。|It rose a little, and sank a little. Up, and down. Very, very slowly.
o|上來一點，下去一點|Up a little, down a little
a|surprised|上來一點，下去一點，對了！很慢，很慢。要看好久才看得出來。|Up a little, down a little is right! It was very, very slow. You had to watch for ages before you could tell.
q|end
r
g|idle|（把手放在自己的胸口，上來一點，下去一點）|(laying a hand on his chest, and letting it rise a little, and sink a little)
a|surprised|……嗯。就是那樣。|…Yes. Just like that.
g|idle|其他小孩看一下就走了。這個要看一個下午。|The others looked for a moment, and left. You'd need a whole afternoon to see it.
a|idle|她回家跟媽媽說：「泉水在睡覺。」媽媽說：「好，那你也去睡覺。」|She went home, and told her mother. "The spring's asleep," she said. "Is it?" said her mother. "Then you go to sleep, too."
g|happy|媽媽有回答她。只是沒有聽見。|She did answer. She just didn't hear.
a|happy|這個女孩是我自己加的。書裡只寫泉水，沒有寫有人在看它。|I made her up. The books have the spring in them, but they don't say that anybody was looking at it.
g|happy|那現在有人看了。|Well, now somebody is.
g|idle|那片葉子後來呢？|What happened to the leaf?
a|idle|她把它留在水上。第二天再去，葉子不見了。|She left it on the water. When she came back the next day, it was gone.
g|idle|沉了，還是走了？|Did it sink, or did it go somewhere?
a|idle|她不知道。|She didn't know.
s|home
a|idle|那個泉水邊，還有一群很會聊天的人。我想問 Shirin。|There are some people who come to that spring to chat. They do a great deal of it. I'm going to ask Shirin.
g|happy|嗯。她去，水就不會無聊了。|Mm. Then the water won't be bored.

# 5
g|happy|Mizan 說這一段有一群很會聊天的人！我準備好了！我連椅子都拉過來了！|Mizan says that there are people in this one who love to chat! I'm ready! I've even brought my chair over!
a|happy|我看到了。你把我的也拉過來了。|So I see. You've brought mine, too.
s|shoreline|ocean
a|idle|有一座島，一天比一天小。船隊在外面找大魚，找了好多天，都沒有找到。|There's an island that gets smaller every day. The men have been out looking for a big fish for days and days, and they haven't found it.
s|forest
a|happy|島的西邊有一個泉水。全島的女孩，傍晚都會來這裡洗頭髮。|On the west side there's a spring. In the evenings, the girls come from all over the island to wash their hair there.
a|idle|她們的頭髮好長好黑，有的長到腰，有的長到膝蓋。大家都說，那裡面有一點魔法。|They had very long, very black hair. Some had it down to their waists, and some down to their knees. People said that there was a little magic in it.
g|lovestruck|好美……一大群人一起洗頭，一定有好多話可以說……|How lovely… All of them washing their hair together. Just think what they'd have to talk about…
a|happy|從誰跟誰吵架，說到誰家的雞會游泳。|Everything. Who'd quarrelled with whom. Whose chicken could swim.
g|surprised|雞會游泳？！誰家的？！|A chicken that swims?! Whose?!
a|happy|書、書上沒有寫。|The b-book doesn't say.
q|她們用什麼把頭髮洗得香香的？|What did they use to make their hair smell nice?
o|椰子油|Coconut oil
a|happy|椰子油！島上椰子好多，擦起來也很亮。不過洗的時候，用的是別的。|Coconut oil! There are plenty of coconuts, and it does make your hair shine. But this was something else.
a|surprised|是檸檬。擠在水裡，頭髮又滑又香。皮就丟在水上，漂得滿滿的。|It was lemons. You squeeze them in the water, and your hair comes out smooth and sweet. They dropped the peel in the spring, till it was covered.
o|檸檬|Lemons
a|surprised|檸檬，對了！擠在水裡，頭髮又滑又香。皮就丟在水上，漂得滿滿的。|Lemons is right! You squeeze them in the water, and your hair comes out smooth and sweet. They dropped the peel in the spring, till it was covered.
o|好多好多花|Lots and lots of flowers
a|happy|花！我也喜歡。可是她們的花是戴在耳朵旁邊的，洗頭前要先拿下來。|Flowers! I'd like that, too. But they wore theirs behind their ears, and took them out before they washed.
a|surprised|用的是檸檬。擠在水裡，頭髮又滑又香。皮就丟在水上，漂得滿滿的。|They used lemons. You squeeze them in the water, and your hair comes out smooth and sweet. They dropped the peel in the spring, till it was covered.
q|end
r
g|happy|我今天回家就要試！！|I'm going to try it as soon as I get home!!
a|idle|有一個女孩的頭髮最長，自己洗不完，大家就輪流幫她。|One of them had such long hair that she couldn't manage by herself. So they took turns to help.
g|happy|朋友就是這樣！我幫同事綁過頭髮，綁成一個大結，後來是用剪的！|That's what friends are for! I did a friend's hair for her at work once. It got into such a knot that we had to cut it out!
a|nervous|剪、剪掉了？！|You c-cut it off?!
g|happy|她說好涼快！現在都不留長了！|She said that it was lovely and cool! She's kept it short ever since!
a|idle|那天她們也在聊大魚。一個說：「我哥哥找了六天，腳都泡皺了。」大家笑成一團。|They were talking about the big fish, too. "My brother's been out for six days," said one. "His feet have gone all wrinkly." They laughed till they had to hold on to each other.
g|idle|這種聊天最有用了。錢莊的事，我都是在茶水間知道的，不是在開會。|That sort of talk's the most useful there is. Everything I know about the bank, I found out over the tea, and not in a meeting.
a|surprised|真的嗎？|Do you really?
g|happy|開會的時候，大家都說「沒有問題」。倒茶的時候才說：「其實啊……」|In a meeting they all say, "No problems here." And then you pour them some tea, and it's, "Well, actually…"
a|idle|有一個女孩也說了一句「其實啊」。她說：「早上來的時候，水上的檸檬皮都會少一半。」|One of the girls had a "well, actually", too. "When I come in the morning," she said, "half the lemon peel's gone."
g|idle|有人拿走了？誰會要那個？|Did somebody take it? Who'd want that?
a|idle|旁邊的人說：「大概是鳥吧。」然後她們又去聊那隻雞了。|"It's probably birds," said the girl next to her. And they went back to the chicken.
g|happy|那隻雞比較重要，我懂。|Well, it's a very important chicken.
s|home
a|idle|還有最後一段。有一個女孩洗完頭，要走路回東邊的家。我想問 Nadir。|There's one more part. One of the girls has washed her hair, and she's walking home to the east side. I'm going to ask Nadir.
g|happy|叫他聞聞看，她的頭髮一定香香的！|Tell him to have a sniff! I bet her hair smells wonderful!

# 6
g|nervous|Shirin 叫我去聞一個女生的頭髮。我、我不要。|Shirin says that I've got to smell some girl's hair. I'm n-not doing that.
a|happy|不用聞。你幫我看路就好。|You needn't. Just help me watch the road.
s|shoreline|ocean
a|idle|有一座島，一天比一天小。船隊在東邊的海上找大魚，外面都找過了，沒有。|There's an island that gets smaller every day. The men have been searching the sea to the east. They've looked everywhere out there, and there's nothing.
g|idle|等一下，我先畫一張地圖。東邊是海灣，西邊是泉水，對不對？|Wait, let me draw a map. The bay's in the east, and the spring's in the west. Is that right?
a|happy|對。中間住著一位奶奶。|Yes. And there's an old grandmother living in the middle.
g|happy|好。畫好了。奶奶的頭有一點大。|Right. Done. Her head's come out a bit big.
s|farmland
a|idle|有一個女孩，在西邊的泉水洗完頭，要回東邊的家。她家那裡沒有檸檬樹，所以她才走那麼遠。|One of the girls had washed her hair at the spring in the west, and was going home to the east. There weren't any lemon trees there. That's why she'd come so far.
a|idle|她翻過山，走了大半天。頭髮都乾了，才看到自己家的海灣。|She walked over the hill, for the better part of a day. Her hair was quite dry by the time she saw her own bay.
g|idle|大半天。路很長。|The better part of a day. That's a long way.
a|idle|她一個人走，就一路唱歌，都是剛才跟大家學的。|She was by herself, so she sang all the way. They were songs that she'd just learned from the others.
g|happy|我走夜路也會唱。唱得很大聲，這樣就不怕。|I sing when I walk home at night. If I do it loudly enough, I'm not scared.
s|shoreline-dusk|ocean
a|surprised|她站在沙灘上，看到水上漂著好幾片東西，黃黃的，彎彎的。|She stood on the beach, and saw that there was something floating on the water. There were several of them. They were yellow, and they were curved.
q|水上漂的是什麼？|What was floating there?
o|檸檬皮|Lemon peel
a|surprised|檸檬皮，對了！還是新鮮的，聞起來跟她的頭髮一樣。|Lemon peel is right! It was fresh, too. It smelled just like her hair.
o|很多小船|Lots of little boats
a|happy|小船！彎彎的，真的很像。如果是寄居蟹在划，就更好了。|Little boats! They do look like it. It'd be even better with hermit crabs in them.
a|surprised|她撿起來聞了聞。是檸檬皮，還是新鮮的，跟她的頭髮一樣香。|She picked one up, and smelled it. It was lemon peel, quite fresh. It smelled just like her hair.
o|月亮的影子|The moon's reflection
a|happy|月亮！黃黃彎彎的，好像。可是月亮只有一個，這裡有好幾片。|The moon! It is yellow, and it is curved. But there's only one moon, and there were several of these.
a|surprised|她撿起來聞了聞。是檸檬皮，還是新鮮的，跟她的頭髮一樣香。|She picked one up, and smelled it. It was lemon peel, quite fresh. It smelled just like her hair.
q|end
r
g|surprised|等一下！！那裡沒有檸檬樹！！|Wait!! There aren't any lemon trees there!!
a|happy|沒有。|No.
g|surprised|檸檬皮在西邊！！她在東邊！！中間有一座山！！|The peel's in the west!! She's in the east!! And there's a hill in between!!
a|happy|嗯。|Mm.
g|happy|啊！！我知道了！！我知道了！！是——|Oh!! I know!! I know!! It's—
a|surprised|先、先不要說！！|D-don't say it!!
g|nervous|（用兩隻手把自己的嘴巴摀起來）|(clapping both hands over his mouth)
a|idle|她手上拿著那片皮，想到早上那排船。她本來想跟他們說：「我們家的井，最近會咕嚕咕嚕叫。」|She stood there with the peel in her hand, and thought about the men, that first morning. She'd tried to tell them, "Our well's been making a funny noise."
g|surprised|（手拿開一點點）舉手的那個女孩就是她？！|(taking his hands away a little) She's the one who put up her hand?!
a|happy|對。這一次她沒有去找男人。她轉過身，又翻過那座山，跑回泉水那邊。|Yes. This time she didn't go to the men. She turned round, and went back over the hill, running, all the way to the spring.
g|happy|姊，我快要爆炸了。快把大家叫來。|Sis, I'm going to burst. Call everybody in. Hurry.
s|home
a|happy|好。你去開門，我去燒水。|All right. You get the door, and I'll put the kettle on.

# final
a|idle|那天晚上，女孩都在泉水邊。她把檸檬皮放在石頭上，說：「大家先不要聊雞。」|That night the girls were all at the spring. She laid the lemon peel on a stone. "Never mind the chicken for a moment," she said.
a|idle|她叫大家把最近的怪事都說出來，再小都可以。|She asked them all to tell her anything odd that they'd noticed. It didn't matter how small it was.
g|idle|（把杯子放下，靠過來一點）|(putting the cup down, and leaning in a little)

# notes
@ahd
a|idle|Ahd 記得，大魚一轉身就不見了，外面的海上一點波浪都沒有。|Ahd remembers that the fish turned, and was gone. And there wasn't a ripple out at sea.
@vellamo
a|idle|Vellamo 記得，外面的海全部找過了。沒有。|Vellamo remembers that they'd searched the whole of the sea outside. There was nothing there.
@chandani
a|idle|Chandani 記得，島中間的碗會跳，好深的地方有咕嚕聲，寄居蟹都搬走了。|Chandani remembers the bowls jumping in the middle of the island, and a glug from very deep down. And the crabs moved out.
@mizan
a|idle|Mizan 記得，泉水上來一點，下去一點，好像在睡覺。|Mizan remembers the spring, rising a little, and sinking a little, as if it was asleep.
@shirin
a|idle|Shirin 記得，檸檬皮丟在泉水裡，早上會少一半。|Shirin remembers that they drop their lemon peel in the spring, and by morning half of it's gone.
@nadir
a|idle|Nadir 記得，檸檬皮漂在東邊的海灣。那裡沒有檸檬樹。|Nadir remembers the lemon peel in the eastern bay, where there aren't any lemon trees.

# yours
@ahd
g|idle|魚那麼大，一轉身就不見了。可是外面的海，沒有浪。|It's a very big fish. It turned, and it was gone. But there weren't any waves out at sea.
@vellamo
g|idle|外面的海，他們全部找過了！所以不在外面！|They searched all the sea there is out there! So it isn't out there!
@chandani
g|happy|奶奶的碗會跳！還有咕嚕咕嚕！寄居蟹都搬家了！|Grandmother's bowls were jumping! And there was a glug, glug! And the crabs all moved house!
@mizan
g|idle|泉水上來一點，下去一點。它在呼吸。|The spring rose a little, and sank a little. It was breathing.
@shirin
g|happy|檸檬皮丟在泉水裡，早上會少一半！說是鳥！我才不信！|They drop their peel in the spring, and in the morning half of it's gone! They said it was birds! I don't believe it!
@nadir
g|happy|檸檬皮在西邊丟下去，在東邊漂出來！我忍了好久！！|The peel goes in on the west side, and comes out on the east! I've been holding that in for ages!!

# end net
q|大魚藏在哪裡？|Where was the fish hiding?
o|海底最深的地方|In the deepest part of the sea
a|idle|最深的海，男人也用長長的繩子探過了，沒有。而且檸檬皮不會從那裡走。|The men had tried the deepest part, with their longest ropes. There was nothing. And lemon peel wouldn't go that way.
a|surprised|牠在島的下面。牠一直啃，啃出一條長長的洞，從東邊的海灣，一直通到西邊的泉水。|It was under the island. It had gnawed and gnawed, till it had made a long tunnel, all the way from the eastern bay to the western spring.
o|島的下面|Under the island
a|surprised|在島的下面，對了！牠啃出一條長長的洞，從東邊的海灣，一直通到西邊的泉水。|Under the island is right! It had gnawed out a long tunnel, all the way from the eastern bay to the western spring.
o|變成小魚，混在魚群裡|Among the small fish, in disguise
a|happy|變成小魚！那就真的找不到了。可是碗會跳，小魚搖不動那麼大的碗架。|In disguise! They'd never have found it then. But the bowls jumped, and a little fish couldn't shake a whole shelf.
a|surprised|牠在島的下面。牠一直啃，啃出一條長長的洞，從東邊的海灣，一直通到西邊的泉水。|It was under the island. It had gnawed and gnawed, till it had made a long tunnel, all the way from the eastern bay to the western spring.
q|end
r
a|nervous|白天，牠去海灣咬島。晚上，牠就回到泉水下面睡覺。再咬幾天，島就要斷成兩半了。|By day it went to the bay, and bit the island. By night it came back, and slept under the spring. In a few more days, the island would be in two halves.
s|forest-dusk
a|nervous|男人最大的漁網，也只夠蓋住牠的尾巴。女孩們互相看了看，把頭髮上的花拿下來。|The biggest net the men had would barely have covered its tail. The girls looked at each other, and took the flowers out of their hair.
q|她們用什麼織了一張新的網？|What did they weave a new net from?
o|樹上的藤|Vines from the trees
a|idle|藤很結實。可是要爬到山上去割，天亮以前來不及。|Vines are strong. But they grew up on the hill, and there wasn't time before dawn.
a|surprised|她們剪下自己的長頭髮。一個剪完，換下一個，一邊唱歌，一邊織。|They cut off their own long hair. First one, and then the next. And they sang, and they wove.
o|船上的帆|Sails from the canoes
a|happy|帆！夠大。只是船都在東邊，沒有人來得及去拿。|Sails! They're big enough. But the canoes were all on the east side, and there wasn't time.
a|surprised|她們剪下自己的長頭髮。一個剪完，換下一個，一邊唱歌，一邊織。|They cut off their own long hair. First one, and then the next. And they sang, and they wove.
o|她們自己的頭髮|Their own hair
a|surprised|自己的頭髮，對了。長到腰的，長到膝蓋的，全部剪下來。一邊唱歌，一邊織。|Their own hair is right. They cut it all off, down to the waist, or down to the knees. And they sang, and they wove.
q|end
r
a|happy|她們唱得越久，網就變得越大。唱到半夜，泉水動了一下。大魚醒了，牠想聽清楚一點。|The longer they sang, the bigger the net grew. They sang till midnight. And then the spring stirred. The fish was awake, and it wanted to hear better.
a|surprised|牠慢慢浮上來。女孩們沒有停，一邊唱，一邊把網張開，然後全部一起跳進水裡。|Up it came, very slowly. The girls went on singing. They opened out the net. And then they jumped, all of them at once, into the water.
a|happy|網沒有破。可是魚太大了，拉不上來。她們大聲喊，全島的人都跑過來，男人、奶奶、小孩，一起拉。|The net held. But the fish was too big to pull out. So they shouted. And the whole island came running, men, and grandmothers, and children, and they all pulled.
a|idle|天亮的時候，魚拉上來了。領頭的男人看著那個女孩的短頭髮，說：「那天你想說什麼？對不起，我現在想聽。」|By dawn they had it out. The leader of the men looked at the girl's short hair. "What was it that you wanted to say, that day?" he said. "I'm sorry. I'd like to hear it now."
s|shoreline|ocean
a|happy|島沒有再變小了。只是中間被咬得細細的，到現在還是那樣，像一個綁了腰帶的人。|The island stopped shrinking. But it had been nibbled very thin in the middle. It's still like that now, like someone with a belt pulled tight.
s|home
@after
a|happy|後來有好長一段時間，島上的女孩都是短頭髮。這一段是我自己加的：她們在路上碰到，不用說話，摸一下頭髮就笑了。|For a long time after that, all the girls on the island had short hair. I made this bit up: when they met on the road they'd touch their hair, and laugh, and they needn't say a word.
a|sad|六件怪事，早就有人看到了。可是有的被笑，有的沒人聽，有的自己也覺得不重要。|There were six odd things, and somebody had seen every one of them. But some were laughed at, and some weren't heard, and some thought it didn't matter.
a|idle|我就想，我們今天坐在這裡，好像也是這樣。每個人只有一塊，放在一起，才看得到魚。|And it struck me that we've been doing the same thing here. You each had one piece. You couldn't see the fish till you put them together.
@ahd
g|idle|沒有浪。我聽的時候有想到，沒有說。|There weren't any waves. I did think of that at the time. I didn't say so.
a|surprised|你有想到？|You did?
g|idle|嗯。我以為你們都知道。|Mm. I thought that you all knew.
a|happy|下次說出來。再小都可以。|Say it next time. It doesn't matter how small it is.
g|idle|好。那現在說。你的窗戶，右邊那扇，關不緊。|All right. Here's one, then. Your window, the one on the right. It doesn't shut properly.
a|surprised|……我都不知道。|…I'd no idea.
g|happy|我帶了釘子。喝完就修。|I've brought some nails. I'll see to it when I've finished my tea.
@vellamo
g|happy|哈！！我就說！！坐在屁股下面！！|Ha!! What did I tell you!! They were sitting on it!!
a|happy|你說的時候，我差一點打翻茶。|When you said that, I nearly spilled the tea.
g|happy|而且那個女孩！她去找願意聽的人！這就對了！不要跟背對你的人說話！|And that girl! She went to somebody who'd listen! That's the way! Don't waste your breath on people's backs!
a|idle|後來領頭的人有跟她說對不起。|The leader did say sorry, in the end.
g|idle|那個也不容易。帶隊的人最怕說「我找錯地方了」。我練了三年才會說。|That isn't easy, either. It's the hardest thing for a leader to say. "I was looking in the wrong place." It took me three years to learn it.
g|happy|滿分！剪頭髮那一幕，再加五分！|Full marks! And five more for the hair!
@chandani
g|surprised|奶奶的碗是大魚在打呼！！牠在她床底下！！|It was the fish, snoring!! It was right under Grandmother's bed!!
a|happy|而且她還請牠吃餅。|And she'd given it cake.
g|sad|……牠後來怎麼樣了？|…What happened to it?
a|sad|書上說，牠好大一條，每個村子都分到了。那年本來大家都要餓肚子的。|The book says that it was so big that every village had a share. They'd all have gone hungry that year.
g|idle|嗯。那要跟牠說謝謝。還有，牠喜歡聽歌。|Mm. Then they ought to say thank you to it. And it liked singing.
g|happy|以後有人說「碗會跳」，我一定會去看！我帶蘿蔔去！|If anyone tells me that their bowls are jumping, I'll go and look! And I'll take a carrot!
@mizan
g|idle|泉水不是在呼吸。是下面有人在呼吸。|It wasn't the spring that was breathing. There was somebody breathing underneath.
a|idle|那個小女孩看對了。|The little girl had seen it.
g|happy|嗯。她說「在睡覺」。只差一點點，差在是誰。|Mm. She said that it was asleep. She was only wrong about who.
a|happy|我想讓她後來也去拉網。站在最前面。|I'd like her to have helped to pull the net. Right at the front.
g|happy|好。她看水看得最久，她知道什麼時候要拉。|Good. She's watched that water longest. She'd know when to pull.
g|idle|好多黑頭髮在藍色的水裡張開。那個我會一直看到。|All that black hair, opening out in the blue water. I'm going to go on seeing that.
@shirin
g|happy|聊天救了全島！！聊天救了全島！！我要跟我們主管說！！|Gossip saved the island!! Gossip saved the island!! I'm going to tell my manager!!
a|happy|她們差一點就去聊雞了。|They very nearly went back to the chicken.
g|idle|所以要有一個人說：「等一下，你剛才說什麼？」這個人最重要。|That's why you need somebody to say, "Wait, what did you just say?" That's the one who matters.
g|sad|還有她們的頭髮……長到膝蓋的耶……要留好多年……|And their hair… It was down to their knees… It takes years…
a|idle|她們沒有哭。她們在唱歌。|They didn't cry. They were singing.
g|sad|所以我幫她們哭！|So I'm crying for them!
g|happy|（摸了摸自己的頭髮，笑了）|(touching her own hair, and laughing)
@nadir
g|happy|通道！！我早就知道是通道！！我摀嘴巴摀到手都痛了！！|A tunnel!! I knew that it was a tunnel!! I held my mouth shut till my hands hurt!!
a|happy|謝謝你幫我保密。|Thank you for keeping it.
g|happy|檸檬皮就是實驗！丟在這一頭，在另一頭撿到，中間一定是通的！她們自己都不知道自己在做實驗！|The peel's an experiment! You drop it in at one end, and pick it up at the other, so there's got to be a way through! And they didn't even know they were doing one!
g|idle|姊，六筆資料，沒有一筆是男人找到的。因為他們只找「大魚」，沒有找「怪怪的」。|Sis, there were six pieces of evidence, and the men didn't find any of them. They were only looking for a big fish. They weren't looking for something odd.
a|surprised|……這句可以寫在書的最前面。|…You could put that at the front of a book.
g|happy|寫！然後畫我的地圖！奶奶的頭有一點大的那張！|Do! And put my map in! The one where Grandmother's head's too big!
`
});
