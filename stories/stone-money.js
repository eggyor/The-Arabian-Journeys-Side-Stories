/* 〈沉在海底的錢〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   密克羅尼西亞雅浦島的石頭錢。半傳說半真事:第 1 段是當地傳說,第 3～5 段是 1903 年去島上的人聽來的,寫在 1910 年的書裡。
   整篇的重點是「沒有人看得到,可是大家都相信」。停在:曾孫子划船出去,想知道石頭到底在不在。
   結尾:還算數(書裡的說法)／黑色的叉叉(1898 年以後的真事,Ariadne 加了最後的玩笑)／有人潛下去看(現在真的有人在附近海底看過石頭錢)。
   船長、奶奶、曾孫子這些人都是 Ariadne 加的,書裡只說「一戶人家」。 */
TEA.stories.push({
  id: 'stone-money',
  title: '沉在海底的錢|The Money at the Bottom of the Sea',
  blurb: '有一座島，錢是石頭做的，比人還要高。島上最有錢的一家人，他們的錢沉在海底，從來沒有人看過。|There\'s an island where the money\'s made of stone, and it\'s taller than you are. The richest family there keep theirs at the bottom of the sea. Nobody\'s ever seen it.',
  region: 'pacific', place: '雅浦島|Yap',
  origin: '密克羅尼西亞雅浦島的石頭錢，是真的有。一九〇三年，一個美國人去島上住，聽當地朋友說了這家人的事，寫進一九一〇年的書裡。第一段的月亮和魚，是島上更早的傳說。|The stone money of Yap, in Micronesia, is quite real. An American stayed on the island in 1903, and a friend there told him about this family. It went into his book in 1910. The moon and the fish in the first part are from an older legend of the island.',
  history: '石頭要從四百多公里外的帛琉挖，再用木筏拖回來。一塊石頭值多少，不只看大小，也看它的故事：路上有多危險，是誰帶回來的。這家人的名字，書裡沒有寫，船長、奶奶和小孩都是 Ariadne 加的。|The stones were cut on Palau, more than 400 kilometres away, and towed home on rafts. What a stone was worth depended on its size, and on its story too: how dangerous the voyage was, and who brought it back. The book doesn\'t name the family. The captain, the grandmother and the boy are Ariadne\'s.',
  parts: ['月亮的形狀', '不用搬的錢', '暴風雨', '空手回來', '牆邊的空位'],
  endings: [
    { id: 'counts', title: '還算數|It Still Counts', hint: '他划到一半，把船掉頭回來了。|He was halfway there when he turned the boat round.', source: '富內斯《石頭錢之島》，一九一〇年|W. H. Furness, The Island of Stone Money, 1910' },
    { id: 'cross', title: '黑色的叉叉|The Black Crosses', hint: '外國來的官員，拿著一桶黑色的油漆。|An official from overseas comes along, with a pot of black paint.', source: '一八九八年以後的真事，也寫在同一本書裡|a true story from soon after 1898, in the same book' },
    { id: 'dive', title: '有人潛下去看|Somebody Dives Down', hint: '那天的海好清楚。他吸了一口氣。|The sea was very clear that day. He took a deep breath.', source: 'Ariadne 自己想的；現在真的有人在附近海底看過石頭錢|made up by Ariadne; though divers have seen stone money on the seabed nearby' }
  ],
  script: `
# open
a|happy|今天的故事是關於錢的。可是這種錢，你一定搬不動。|Today's story's about money. But I promise that you couldn't lift it.
a|idle|（用兩隻手比了一個好大的圓）|(making a great big circle with both arms)
@nadir
g|surprised|這麼大？！要怎麼放進口袋？！|That big?! How do you get it in your pocket?!
a|happy|不用放。放在門口就好。|You don't. You just leave it by the door.
g|happy|那我的口袋可以放餅乾了！這種錢很好！|Then I can use my pockets for biscuits! I like this money!
@ahd
g|idle|錢放在門口？|They leave it by the door?
a|happy|嗯。全島都這樣。|Mm. The whole island does.
g|idle|……這個島，我想聽。|…I want to hear about that island.
@vellamo
g|happy|搬不動的錢！！我賣了一輩子東西，第一次聽到！！|Money that you can't lift!! I've been in trade all my life, and I've never heard of it!!
a|idle|你會收嗎？|Would you take it?
g|idle|……讓我先想一下，駱駝載不載得動。|…Let me think about it. I'd have to ask the camel.
@mizan
g|happy|圓的。|It's round.
a|happy|對，中間還有一個洞。|Yes. And there's a hole in the middle.
g|idle|那從洞裡看出去，是什麼？|What do you see, if you look through it?
@chandani
g|happy|我用過貝殼當錢！買到一根蘿蔔！|I used a shell for money, once! It bought me a carrot!
a|happy|那個島上也有貝殼錢喔。大的東西才用石頭。|They've got shell money there, too. The stones are for big things.
g|happy|多大？跟阿芒一樣大嗎？|How big? As big as Amang?
@shirin
g|surprised|錢的故事？！你終於說到我的工作了！！|A story about money?! At last, one about my job!!
a|nervous|可、可能跟你們錢莊有一點不一樣。|It m-might not be quite like your bank.
g|happy|我準備好了！哪裡不對，我會舉手！|I'm ready! If there's anything wrong with it, I'll put up my hand!

# recap
a|idle|前面我說快一點。|I'll go quickly over the first part.
s|shoreline|ocean
a|happy|島上的錢是大大的石頭圓盤，搬不動，所以都放在原地。大家記得是誰的，就可以了。|The island's money was made of great round stones. You couldn't lift them, so they stayed where they were. People just remembered whose they were.
s|shoreline-dusk|ocean
a|idle|有一位船長，挖了最大最美的一塊。回來的路上遇到暴風雨，他把繩子砍斷，石頭沉到海底了。|One captain cut the biggest and most beautiful of all. On the way home there was a storm. He cut the rope, and the stone sank.
a|surprised|可是全島都說，那塊錢還是他的。過了好多年，他們家都是最有錢的。|But the whole island said that it was still his. Years and years went by, and they were still the richest family there.
a|nervous|船長的曾孫子想知道，石頭到底在不在。他划船出去了。|The captain's great-grandson wanted to know if it was really there. So he paddled out to look.
@nadir
g|nervous|我懂他！我也會去看！不看會睡不著！|I understand him! I'd have gone, too! I couldn't have slept!
g|happy|所以在不在？在不在？|So is it there? Is it?
@ahd
g|idle|我記得。船長砍了繩子。|I remember. The captain cut the rope.
g|idle|說吧，那個小孩看到什麼。|Go on. What did the boy see?
@vellamo
g|happy|我跟夥計說了這個故事，他們說：「那我們的薪水可以沉在海底嗎？」|I told my crew this one. They said, "Can you pay us at the bottom of the sea?"
g|happy|我說：「可以，你們自己去拿！」好了，快說！|"Of course," I said. "Go and fetch it!" Now, what happens?!
@mizan
g|idle|小孩在船上。下面是海，再下面，可能有，可能沒有。|He's in the boat. Under it there's the sea. And under that there might be something, and there might not.
g|happy|停在那裡很好看。不過我也想知道。|It's a nice place to stop. But I'd like to know, too.
@chandani
g|nervous|小孩自己划船出去耶，有沒有跟奶奶說？|He went out in a boat by himself. Did he tell his grandmother?
a|happy|奶奶看到了。她在岸上。|She saw him. She's on the shore.
g|happy|那就好！可以說了！|That's all right, then! Go on!
@shirin
g|idle|我回去翻了我們的賬簿。你知道嗎，裡面寫的錢，我也沒有全部看過。|I went and looked in our ledger. And do you know, I've never seen all the money that's written in it.
g|nervous|我那天晚上沒有睡好。快說！|I didn't sleep well that night. Tell me what happened!

# 1
s|shoreline-dusk|ocean
a|idle|大海中間有一座小島，沒有金子，也沒有銀子。島上的人很會看星星划船。|There was a small island in the middle of the ocean. It had no gold, and no silver. But its people were very good at steering by the stars.
a|happy|有一天晚上，月亮好圓。有幾個人說：「我們划到月亮那裡去看看吧。」|One night there was a big round moon. "Let's sail there," said some of them, "and have a look."
a|idle|他們一直划，一直划，划到月亮落下去的地方。那裡是另外一座島，有好多白白的石頭山洞。|They sailed and sailed, to the place where the moon goes down. It was another island, and it was full of white stone caves.
a|surprised|石頭在火光裡會一閃一閃，好像裡面有月亮。他們從來沒有看過這種石頭。|The stone glittered in the light of their fire, as if there was moonlight inside. They'd never seen anything like it.
a|happy|他們想帶一點回家。先刻了一條魚，不好看。又刻了彎彎的月亮，也不太對。|They wanted to take some home. First they carved a fish, but it didn't look nice. Then they carved a crescent moon, and that wasn't quite right, either.
a|happy|最後他們抬頭看了看天上，刻了一個圓圓的滿月。這次大家都點頭了。他們又在中間挖了一個洞。|In the end they looked up at the sky, and carved a full moon. They all nodded at that. And then they made a hole in the middle.
q|中間為什麼要挖一個洞？|Why did they make a hole?
o|因為月亮上也有洞|Because the moon's got holes in it
a|happy|月亮上的洞！Nadir 聽到會很高興。不過他們想的，是比較累的事。|The moon's holes! Nadir would like that. But they were thinking of something that made their arms ache.
a|surprised|石頭太重了。中間有洞，就可以穿一根樹幹，兩邊的人一起扛。|It was too heavy. With a hole in the middle, you can put a tree trunk through it, and carry it between you.
o|穿一根木頭，才扛得動|To put a pole through, and carry it
a|surprised|穿木頭，對了！中間穿一根樹幹，前面好多人，後面好多人，一起扛起來。|A pole is right! You put a tree trunk through it, with a crowd in front, and a crowd behind, and up it goes.
o|可以掛在脖子上|To hang it round your neck
a|happy|掛在脖子上！那一塊比人還高耶。掛上去，就站不起來了。|Round your neck! It's taller than you are. You'd never get up again.
a|surprised|石頭太重了。中間有洞，就可以穿一根樹幹，兩邊的人一起扛。|It was too heavy. With a hole in the middle, you can put a tree trunk through it, and carry it between you.
q|end
r
@nadir
g|happy|划船去月亮！！我要報名！！|Sailing to the moon!! Sign me up!!
g|idle|他們划到月亮落下去的地方，結果找到長得像月亮的石頭。我覺得這樣有算到。|They got to where the moon goes down, and they found a stone that looked like it. I think that counts.
@ahd
g|idle|先做魚，再做月亮。做錯兩次。|First a fish, and then a moon. They got it wrong twice.
g|happy|第三次才想到要怎麼搬。都是這樣的。|And it's only the third time that they thought about how to carry it. It's always like that.
@vellamo
g|happy|跑那麼遠，帶一塊石頭回家！我就是這種人！|All that way, to bring home a stone! That's just the sort of thing I do!
g|happy|我的櫃子裡有十一顆！每一顆都很普通！每一顆我都記得在哪裡撿的！|I've got eleven in my cupboard! There's nothing special about them! And I remember where I found every one!
@mizan
g|happy|裡面有月亮的石頭。|A stone with moonlight in it.
g|idle|中間的洞也是圓的。圓的裡面，還有一個圓的。|And the hole's round, too. There's a circle inside the circle.
@chandani
g|happy|石頭魚也很可愛啊！怎麼不要！|I'd have liked the stone fish! Why didn't they want it?!
g|happy|給我！我放在水桶裡，驢子喝水的時候就會看到！|I'll have it! I'd put it in the bucket, and the donkeys would see it when they drink!
@shirin
g|idle|所以一開始不是錢，是「好漂亮，我想帶回家」。|So it wasn't money at first. It was, "How pretty, I want to take it home."
g|lovestruck|那跟喜歡一個人一樣嘛……看到了，就想帶回家……|That's just like falling for somebody… You take one look, and you want to take him home…

# 2
s|shoreline|ocean
a|idle|石頭帶回來以後，全島的人都好喜歡。慢慢地，它變成了錢。|When they brought the stones home, everybody loved them. And bit by bit, they turned into money.
a|happy|小小的，跟盤子一樣大。大的，比兩個人疊起來還要高，要一百個人才搬得動。|The small ones were the size of a plate. The big ones were taller than two people, one on top of the other. It took a hundred men to shift them.
a|idle|買一條魚，不會用這個。結婚，蓋房子，跟人道歉的時候才用。|You wouldn't use one to buy a fish. They were for weddings, and for houses, and for saying sorry.
a|surprised|可是問題來了。有一個人要買一塊地，他的石頭太重，根本搬不到對方家裡。|But there was a difficulty. A man wanted to buy some land. And his stone was much too heavy to take to the other man's house.
q|他要怎麼付錢？|How did he pay?
o|敲一小塊下來給他|He broke a piece off
a|happy|敲一小塊！那塊石頭就缺角了，好可惜。沒有人捨得。|Broke a piece off! Then it'd have a corner missing. Nobody could have borne to do it.
a|surprised|他跟大家說一聲：「這塊石頭，從今天起是他的。」石頭留在原地，一步都沒有動。|He just told everyone. "From today, this stone's his." And the stone stayed where it was. It didn't move an inch.
o|把房子蓋到石頭旁邊|The other man moved house, to be beside it
a|happy|把家搬過去！也可以耶，只是下次付給別人，又要搬一次家。|Moved house! He could have. But the next time that he spent it, somebody else would have to move.
a|surprised|他跟大家說一聲：「這塊石頭，從今天起是他的。」石頭留在原地，一步都沒有動。|He just told everyone. "From today, this stone's his." And the stone stayed where it was. It didn't move an inch.
o|跟大家說一聲就好|He just told everyone
a|surprised|說一聲就好，對了！「這塊石頭，從今天起是他的。」石頭留在原地，一步都沒有動。|Told everyone is right! "From today, this stone's his." And the stone stayed where it was. It didn't move an inch.
q|end
r
a|happy|所以路邊，樹下，別人家門口，到處都是錢。沒有人會偷，因為全島都知道是誰的。|So there was money everywhere, by the roads, and under the trees, and outside other people's doors. Nobody stole it. The whole island knew whose it was.
a|idle|我總會想到那塊石頭。它一輩子坐在同一棵樹下，換了十個主人，自己都不知道。|I always think of the stone. It sat under the same tree all its life, and had ten different owners, and never knew a thing about it.
@nadir
g|surprised|什麼都沒有動！！可是有人變有錢，有人買到地！！|Nothing moved!! But one man's got rich, and the other's got some land!!
g|idle|那變的東西在哪裡？……在大家的腦袋裡。哇。|So where's the thing that changed? …In everybody's head. Wow.
@ahd
g|idle|錢放在路邊，沒有人拿。|Money by the roadside, and nobody takes it.
g|idle|不是因為搬不動。是因為大家都記得。|It isn't because it's too heavy. It's because everyone remembers.
g|happy|這樣的地方，晚上可以睡得很好。|You could sleep well in a place like that.
@vellamo
g|happy|不用搬貨！！說一聲就好！！我要搬去那裡做生意！！|You needn't carry a thing!! You just say so!! I'm moving there!!
g|nervous|等一下，那我說過的每一句話，他們也都會記得？！|Wait. Would they remember everything else I say, too?!
@mizan
g|idle|石頭沒有動，是名字在走。|The stone didn't move. It was the name that walked.
g|happy|從這個人，走到那個人。沒有腳印。|From one man to the next. And it didn't leave any footprints.
@chandani
g|happy|它都坐在同一棵樹下！那小孩可以爬上去玩！|It always sat under the same tree! So the children could climb on it!
g|happy|它一定比較記得小孩，不記得主人！|I bet it remembered the children, and not the owners!
@shirin
g|happy|（舉手）有！這個跟我們一樣！客人把錢從甲轉給乙，金庫裡什麼都沒有動！|(putting up her hand) We do that! When a customer pays another customer, nothing moves in the vault at all!
g|surprised|只有我的筆在動！！……咦，那我的筆好重要！！|It's only my pen that moves!! …Oh. My pen's terribly important!!

# 3
s|cave
a|idle|島上有一位船長。他想帶一塊最大，最白，最美的石頭回家。|There was a captain on the island. He wanted to bring home the biggest, whitest, most beautiful stone of all.
a|idle|他帶著人，划到四百公里外的山洞，在那裡敲敲磨磨，做了兩年。|He took some men to the caves, four hundred kilometres away. They chipped at it, and polished it, for two years.
a|surprised|石頭做好那天，大家都不說話了。火光照上去，整個山洞好像有月亮升起來。|On the day that it was finished, nobody could speak. When the firelight touched it, it was as if the moon had risen in the cave.
s|shoreline-dusk|ocean
a|idle|他們把石頭綁在木筏上，用船拖著，慢慢往家裡划。過了三天，看得到自己的島了。|They tied it to a raft, and towed it behind the canoe, very slowly, towards home. On the third day, they could see their own island.
a|nervous|就在這個時候，天黑了，風來了。浪比房子還高。石頭在後面，把船一直往下拉。|And just then the sky went black, and the wind came. The waves were higher than houses. And behind them, the stone was dragging the canoe down.
q|船長怎麼辦？|What did the captain do?
o|把繩子砍斷|He cut the rope
a|sad|砍斷，對了。他看了看石頭，又看了看船上的人，舉起刀子，砍下去。|Cut the rope is right. He looked at the stone, and he looked at his men. Then he raised his knife, and brought it down.
o|叫大家一起跳上木筏|He got everyone onto the raft
a|nervous|跳上去！木筏上面全部都是石頭，沒有地方站，而且它快沉了。|The raft! There was nothing on it but stone. There wasn't anywhere to stand, and it was going under.
a|sad|他看了看石頭，又看了看船上的人，舉起刀子，把繩子砍斷了。|He looked at the stone, and he looked at his men. Then he raised his knife, and cut the rope.
o|抱著石頭不放|He hung on to the stone
a|nervous|抱著不放……兩年的工夫，我懂。可是船上還有他的朋友。|Hung on… I do understand. It was two years' work. But his friends were in that boat.
a|sad|他看了看石頭，又看了看船上的人，舉起刀子，把繩子砍斷了。|He looked at the stone, and he looked at his men. Then he raised his knife, and cut the rope.
q|end
r
a|sad|木筏翻過去。那塊像月亮的石頭，在黑黑的水裡亮了一下，就沉下去了。|The raft turned over. The stone gleamed once in the black water, like a moon, and then it was gone.
a|idle|船一下子變輕了。書上只寫石頭有多可惜。我每次寫到這裡，都先數一遍人：都在。|At once the canoe rode higher. The book only says what a pity it was about the stone. When I get to this part, I always count the men. They were all there.
@nadir
g|sad|兩年耶……看得到家了耶……|Two years… And they could see home…
g|idle|可是如果是我，我也希望船長是他。|But if I'd been in that boat, I'd have wanted him to be the captain.
@ahd
g|idle|他有先看人。|He looked at his men.
g|happy|石頭可以再做。那一刀，砍得好。|You can make another stone. That was a good cut.
@vellamo
g|idle|……我丟過一次貨。過河的時候，水漲上來，我叫大家把箱子全部丟掉。|…I had to throw away a cargo, once. We were crossing a river, and it rose. I told them to let the crates go. All of them.
a|surprised|你沒有跟我說過。|You never told me.
g|idle|嗯。不太好說。不過那天晚上點名，二十三個，一個都沒有少。我那天的酒最好喝。|No. It isn't easy to tell. But when I called the roll that night, there were twenty-three, and nobody was missing. I never had a better drink.
@mizan
g|sad|亮了一下。|It gleamed once.
g|idle|海底那天有一個月亮。只有魚看到。|There was a moon at the bottom of the sea that day. Only the fish saw it.
@chandani
g|happy|人都在！！太好了！！|They're all there!! I'm so glad!!
g|idle|石頭不會冷，也不會怕。它在下面沒有關係。|A stone doesn't get cold, and it doesn't get scared. It'll be all right down there.
@shirin
g|sad|砍下去的時候，他的手一定在抖……|His hand must have been shaking when he did it…
g|idle|我看過很多人抱著錢不放。會放手的，好少。|I've seen a lot of people hang on to their money. There aren't many who can let go.

# 4
s|shoreline|ocean
a|idle|船回來了。全島的人都跑到海邊，因為大家都聽說，船長要帶最大的石頭回家。|The canoe came in. Everybody ran down to the beach. They'd all heard that the captain was bringing home the biggest stone ever.
a|sad|船後面什麼都沒有，只有一段斷掉的繩子。|There was nothing behind the canoe, only the end of a rope.
a|nervous|船長站在沙灘上，說：「有一塊石頭，好大，好白。它在海底。」大家都安靜了。|The captain stood on the sand. "There was a stone," he said. "It was very big, and very white. It's at the bottom of the sea." Nobody said a word.
a|idle|有一位老人走出來，問：「我們怎麼知道，真的有那塊石頭？」|An old man stepped forward. "How do we know," he said, "that there really was a stone?"
q|大家怎麼知道是真的？|How did they know that it was true?
o|船長一直哭|The captain wept
a|idle|他應該有哭。可是會哭，不一定就是真的。老人看過很多人哭。|I expect that he did. But crying doesn't make a thing true. The old man had seen plenty of people cry.
a|surprised|老人請船上的人一個一個過來說。每個人說的石頭，都一樣大，一樣白，一樣美。|He asked the men to come up, one at a time, and tell him. And each of them told of the same stone, just as big, and as white, and as beautiful.
o|船上的人，說的都一樣|All the men said the same
a|surprised|說的都一樣，對了！老人請他們一個一個過來說。一樣大，一樣白，一樣美。|The same is right! The old man asked them to come up one at a time. It was just as big each time, and as white, and as beautiful.
o|有人潛下去看|Somebody dived down to look
a|idle|潛下去看！那裡太深了，光照不到。不過這個想法，你先記著。|Dived down! It was too deep. The light doesn't reach that far. But hold on to that thought.
a|surprised|老人請船上的人一個一個過來說。每個人說的石頭，都一樣大，一樣白，一樣美。|He asked the men to come up, one at a time, and tell him. And each of them told of the same stone, just as big, and as white, and as beautiful.
q|end
r
a|idle|最後一個說的，是船上最小的一個男孩。他說：「船長砍繩子的時候，沒有看石頭。他在看我。」|The last to speak was the youngest boy on the boat. "When the captain cut the rope," he said, "he wasn't looking at the stone. He was looking at me."
a|happy|老人點點頭，說：「那塊石頭是他的。掉到海裡，不是他的錯。」大家都說好。|The old man nodded. "The stone's his," he said. "It's no fault of his that it's in the sea." And everybody agreed.
@nadir
g|happy|一個一個問！不讓他們先講好！這個老人很會做實驗！|One at a time, so that they couldn't agree on it first! That old man knows how to run an experiment!
g|idle|好多人，看到同一個東西，說的都一樣。書上的事，大部分也是這樣來的。|A lot of people see the same thing, and they all say the same. That's where most of what's in books comes from, too.
@ahd
g|happy|「他在看我。」|"He was looking at me."
g|idle|石頭有多大，我不管。聽到這句，我就信了。|I don't care how big the stone was. When I heard that, I believed it.
@vellamo
g|happy|最小的那個最後才說！！這個出場順序太厲害了！！|The smallest one goes last!! Now that's how you order a scene!!
g|sad|我那二十三個，後來也有人跟別人說我那天的事。我是在客棧聽到的。|One of my twenty-three told somebody about that day, too. I overheard it at an inn.
@mizan
g|idle|每個人都從不一樣的位子看。說出來，是同一塊。|They all saw it from different places. And when they told it, it was the same stone.
g|happy|那它一定很圓。|Then it must have been very round.
@chandani
g|sad|最小的那個男孩……他好勇敢，大家都在看他耶。|That littlest boy… He was so brave, with everyone looking at him.
g|happy|老人也很好！他有聽到最後一個！|And the old man's nice! He listened right to the last one!
@shirin
g|happy|這就是證人！！我們借錢給人，也要兩個證人！！|Those are witnesses!! We want two of them, when we lend money!!
g|sad|可是沒有一個證人說過這麼好聽的話……「他在看我」……|But none of ours ever said anything as lovely as that… "He was looking at me…"

# 5
s|private-courtyard
a|idle|從那天起，船長家的牆邊，留了一個空的位子。別人家放石頭的地方，他們家什麼都沒有。|From that day on, the captain's family kept a space beside their wall. Where the other houses had a stone, they had nothing at all.
a|happy|小孩問那是什麼。媽媽說：「那是我們家的錢，很大一塊。它在海底睡覺。」|"What's that?" the children would say. "That's our money," said their mother. "It's a very big one. It's asleep at the bottom of the sea."
a|idle|船長老了，走了。看過那塊石頭的人，也一個一個走了。後來，全島沒有一個人看過它。|The captain grew old, and he died. One by one, so did everyone who'd seen the stone. And in the end there wasn't a soul on the island who had.
q|那塊石頭，還能買東西嗎？|Could you still buy things with it?
o|不能了|Not any more
a|idle|不能了。這樣想很合理。看過的人都不在了，誰還會相信呢？|Not any more. That makes sense. If nobody's left who saw it, who'd believe in it?
a|surprised|可是在那個島上，可以。跟別的石頭完全一樣。全島都說，他們家最有錢。|But on that island, you could. It was just as good as any other. The whole island said that they were the richest family there.
o|只能算一半|It only counted for half
a|happy|算一半！聽起來像在殺價。他們沒有殺價。|Half! That sounds like haggling. They didn't haggle.
a|surprised|它完全算數，跟別的石頭一樣。全島都說，他們家最有錢。|It counted for all of it, just like any other. The whole island said that they were the richest family there.
o|可以，跟別的石頭一樣|Yes, just like any other stone
a|surprised|可以，對了！跟靠在牆邊的石頭完全一樣。全島都說，他們家最有錢。|Yes is right! It was just as good as if it was leaning on the wall. The whole island said that they were the richest family there.
q|end
r
a|nervous|船長的曾孫子，每天都看著牆邊的空位。有一天他問奶奶：「如果石頭早就不在了呢？」|The captain's great-grandson used to look at that empty space every day. And one day he said to his grandmother, "What if it isn't there any more?"
a|idle|奶奶沒有回答，只是笑一笑。如果是我寫，我會讓她也想過一樣的問題。|She didn't answer. She only smiled. If I'd written it, she'd have wondered that herself, once.
s|shoreline|ocean
a|nervous|第二天，海平平的，好清楚。小孩推了一艘小船，自己划出去了。|The next day the sea was flat, and very clear. The boy pushed out a little canoe, and paddled off by himself.
@nadir
g|surprised|沒有人看過！！沒有證據！！還是全島最有錢！！|Nobody's seen it!! There isn't any proof!! And they're still the richest!!
g|nervous|我現在好想去看。可是我又好怕去看。如果不在呢？！|I do want to go and look. And I'm so scared to. What if it isn't there?!
@ahd
g|idle|會問「如果」的小孩，都會去看。|If a child asks, "What if?" he'll always go and look.
g|idle|奶奶沒有攔他。她知道攔不住。|She didn't stop him. She knew that she couldn't.
@vellamo
g|happy|一個空的位子，全島最貴！！哈哈哈，這個我服了！！|The most valuable thing on the island's an empty space!! Ha ha ha, I take my hat off to them!!
g|idle|它的故事太好了，好到不用有石頭。|The story's so good that it doesn't need a stone.
@mizan
g|happy|別人家的牆邊有石頭。他們家的牆邊，有海。|The others have a stone by the wall. They've got the sea.
g|idle|空的位子，每天都要有人看一下。不然它就真的空了。|Somebody's got to look at an empty space every day. Or else it really is empty.
@chandani
g|happy|「它在海底睡覺」！我也會這樣跟小驢子說！|"It's asleep at the bottom of the sea!" That's just what I'd tell a little donkey!
g|nervous|小孩划船要小心喔！要看天空！|Do be careful in that boat! Watch the sky!
@shirin
g|surprised|（舉手，又放下）……我本來想說這樣不可以。|(putting up her hand, and then lowering it) …I was going to say that you can't do that.
g|nervous|可是我想到，客人看到賬簿上的數字，也沒有要我打開金庫給他看啊。|But then I thought, when customers see a number in the ledger, they don't make me open the vault, either.

# fork
a|idle|小船划到了船長砍斷繩子的地方。下面是海。|The canoe came to the place where the captain had cut the rope. There was only the sea below.
a|idle|後來怎麼樣，有三種說法。你選。|There are three ways to go on from there. You choose.

# end counts
s|shoreline|ocean
a|idle|小孩趴在船邊往下看。藍色的下面，是更深的藍色，再下面就黑黑的，什麼都看不到。|The boy leaned over the side, and looked down. Under the blue there was a deeper blue. And under that it was black, and he couldn't see a thing.
a|idle|他想了好久。如果他潛下去，看到了，會怎麼樣？如果沒有看到，又會怎麼樣？|He thought about it for a long time. What if he dived down, and it was there? And what if it wasn't?
a|surprised|他忽然想到，爺爺結婚的時候，用的就是這塊石頭。家裡的房子，也是用它換的。|And it came to him that his grandfather had got married with that stone. They'd got their house with it, too.
a|happy|房子是真的。爺爺奶奶也是真的。他把船掉頭，划回家了。|The house was real. His grandparents were real. He turned the canoe round, and paddled home.
s|private-courtyard
a|happy|奶奶在牆邊等他，問：「怎麼樣？」他說：「還在那裡。」奶奶說：「嗯。我那時候也是這樣說的。」|His grandmother was waiting by the wall. "Well?" she said. "It's still there," he said. "Mm," she said. "That's what I said, too."
a|happy|奶奶也去過，這是我自己加的。書上只說：那塊石頭還是他們家的，跟靠在牆上一樣。|I made up the part where she'd been to look. The book only says that the stone was still theirs, as good as if it was leaning on the wall.
@after
a|idle|書是一個外國人寫的。他說他最老的朋友告訴他這家人的事，一邊說，一邊很認真地點頭。|The book's by a man from overseas. An old friend of his on the island told him about the family. He was quite serious about it, nodding away.
a|happy|點頭是我加的。可是我覺得，他一定有點頭。|The nodding's mine. But I'm sure that he did.
@nadir
g|surprised|他沒有看就回來了？！他怎麼忍得住？！|He came back without looking?! How could he bear it?!
a|happy|你會潛下去嗎？|Would you have dived?
g|idle|會……可是我想了一下，看到了又怎樣？石頭在，大家照樣買東西。石頭不在，房子也已經蓋好了。|Yes… But then I thought, so what if I had? If it's there, they go on buying things. And if it isn't, the house is already built.
g|happy|所以這個實驗，做不做，結果都一樣！那就省下來，去游泳！|So it comes out the same whether you do the experiment or not! Then you might as well just go for a swim!
a|surprised|……你、你今天好成熟。|…You're v-very grown up today.
g|happy|嘿嘿。其實我會偷看一眼。|Hee hee. I'd have had a little peek, really.
@ahd
g|idle|奶奶也去過。|She'd been there, too.
a|happy|嗯。我猜她年輕的時候也問過「如果」。|Mm. I think that she used to ask, "What if?" when she was young.
g|idle|她沒有跟他說。讓他自己去，自己回來。|She didn't tell him that. She let him go, and she let him come back.
g|happy|這樣他就不是聽來的了。是他自己決定要信的。|So now he hasn't just been told. He's made up his own mind to believe it.
a|idle|你有這種東西嗎？沒有看到，可是你信。|Have you got anything like that? Something that you believe in, and can't see?
g|idle|（想了一下）你說你會在。我沒有每天來看。|(thinking about it) You said that you'd be here. I don't come and check every day.
@vellamo
g|happy|「還在那裡。」哈！這孩子以後會是好商人！|"It's still there." Ha! That boy's going to make a good merchant!
a|idle|他、他沒有說謊吧？|He w-wasn't lying, was he?
g|idle|沒有。石頭不一定在。可是「大家的石頭」還在。他說的是那個。|No. The stone might not be there. But the one that they all believe in is. That's what he meant.
g|idle|我的商隊也有一個這種東西。我們說「準時到」，其實常常遲到。可是客人還是相信我們，我們就真的越來越準時。|We've got something like that in my caravan. We say, "Always on time." We're often late. But people believe it. And so we really do get better.
a|happy|因為有人相信。|Because somebody believes it.
g|happy|對！被相信的時候，人會自己站直！|Yes! When somebody believes in you, you stand up straighter!
@mizan
g|happy|藍色的下面，是更深的藍色。再下面，看不到。|Under the blue there's a deeper blue. And under that, you can't see.
a|idle|他就停在那裡了。|And he left it there.
g|idle|嗯。看不到的地方，最大。要放多少東西都可以。|Mm. The part that you can't see is the biggest. You can put as much there as you like.
g|idle|他如果潛下去，石頭就只有那麼大了。|If he'd dived down, the stone would only have been as big as it was.
a|surprised|……我覺得奶奶會喜歡你。|…I think that his grandmother would like you.
g|happy|我們可以一起看牆邊的空位。|We could look at the empty space together.
@chandani
g|happy|他回來了！！奶奶在等他！！|He came back!! And she was waiting for him!!
a|happy|嗯，從早上等到下午。|She'd waited since the morning.
g|idle|棚子後面的樹下，睡著好多老驢子。我也沒有挖開來看。我就知道牠們在。|There are lots of old donkeys asleep under the tree behind the shed. I've never dug it up to look. I just know that they're there.
a|sad|……嗯。|…Yes.
g|happy|而且樹一直長高！那就是有在嘛！|And the tree keeps on growing! So of course they are!
a|happy|嗯。奶奶也是這個意思。|Mm. That's what his grandmother meant, too.
@shirin
g|sad|爺爺用這塊石頭結婚的……所以有這個小孩……所以石頭怎麼會是假的……|His grandfather got married with it… And that's why there's a boy… So how could it not be real…
a|happy|手帕？|Handkerchief?
g|happy|先不用！我在想事情！|Not yet! I'm thinking!
g|idle|錢莊最怕的，就是大家同一天跑來說：「我要看我的錢。」那一天，再多錢都不夠。|What a bank's most afraid of is everybody coming on the same day, and saying, "I want to see my money." There'd never be enough.
a|nervous|那、那怎麼辦？|Wh-what do you do?
g|happy|平常就要對大家好！我現在知道我的工作是什麼了！我是站在牆邊笑的那個奶奶！|You've got to be good to them all the rest of the time! Now I know what my job is! I'm the grandmother, smiling by the wall!

# end cross
s|shoreline|ocean
a|idle|小孩還沒有往下看，就聽到岸上有人在吵。來了一艘大船，下來一個外國官員，皮鞋好亮。|He hadn't even looked down yet, when he heard a noise from the shore. A big ship had come in. An official had got off it, from overseas, with very shiny shoes.
a|happy|官員說：「從今天起，這座島歸我們管。你們的路太難走了，全部修好！」|"We're in charge of this island now," said the official. "Your paths are a disgrace. Mend them, all of them!"
a|idle|島上的人光腳走路，覺得路好得很。大家點點頭，然後就回家睡午覺了。|The islanders went barefoot, and there was nothing wrong with their paths. They all nodded, and went home for a nap.
a|surprised|官員想罰錢。可是錢搬不動。他想了三天，叫人提了一桶黑油漆，在最大的石頭上，一塊一塊畫叉叉。|He wanted to fine them. But he couldn't lift the money. He thought for three days. Then he sent a man out with a pot of black paint, to put a cross on all the biggest stones.
a|surprised|他說：「有叉叉的，現在是我們的。」石頭沒有動，可是全島都嚇壞了：我們變窮了！|"The ones with a cross are ours," he said. The stones hadn't moved. But the whole island was horrified. They were poor!
a|happy|大家馬上去修路，從這頭修到那頭，修得又平又漂亮。官員就派人把叉叉擦掉。啊！又有錢了！|They set to work on the paths at once, from one end of the island to the other, till they were beautifully smooth. So he had the crosses wiped off. And, oh! They were rich again!
s|private-courtyard
a|happy|全島只有一家人沒有被畫。官員說：「你們家那塊最大的呢？」奶奶指著海，說：「請。油漆不要弄掉喔。」|There was only one family who never got a cross. "Where's that very big one of yours?" said the official. Grandmother pointed to the sea. "Do go ahead," she said. "Mind you don't drop the paint."
@after
a|happy|黑色的叉叉是真的，書上有寫。奶奶叫他去海底畫，是我自己加的。|The black crosses really happened. They're in the book. Sending him to paint the seabed was my idea.
a|idle|寫書的人覺得島上的人好好笑。可是另外有人說：我們自己的錢，也是有人在簿子上寫幾個字，就變多變少了。|The man who wrote the book thought the islanders were very funny. But somebody else said that ours is just the same. Someone writes a few words in a ledger, and there's more of it, or less.
@nadir
g|happy|哈哈哈哈！！畫一個叉叉就變窮！！擦掉就變有錢！！|Ha ha ha!! He paints a cross, and they're poor!! He wipes it off, and they're rich!!
g|idle|等一下。石頭一樣，島一樣，人也一樣。……路變好了。|Wait. It's the same stone, and the same island, and the same people. …But the paths got mended.
a|surprised|對，只有路是真的變了。|Yes. That's the only thing that really changed.
g|nervous|講師在我的作業上畫叉叉，我也會馬上變笨。他擦掉，我就又聰明了。|When my lecturer puts a cross on my work, I turn stupid on the spot. And if he rubs it out, I'm clever again.
a|happy|你一直都很聰明。|You were clever all along.
g|happy|我是一塊沒有動過的石頭！|I'm a stone, and I never moved!
@ahd
g|angry|別人的東西，畫一個叉叉，就說是他的。|He puts a cross on something that isn't his, and says that it is.
a|sad|嗯。|Mm.
g|idle|好笑是好笑。可是我不喜歡這個人。|It's funny. But I don't like that man.
g|idle|石頭上的叉叉擦得掉。有的地方，畫上去就擦不掉了。|You can wipe a cross off a stone. There are places where it doesn't come off.
a|sad|……我寫的時候也有想到。所以才讓奶奶那樣說。|…I thought of that when I wrote it. That's why I gave Grandmother that line.
g|happy|嗯。奶奶說得好。那一塊，誰都畫不到。|Mm. It's a good one. Nobody can put a cross on that stone.
@vellamo
g|happy|「油漆不要弄掉喔」！！哈哈哈哈！！奶奶滿分！！|"Mind you don't drop the paint!!" Ha ha ha!! Full marks to Grandmother!!
a|happy|官員後來沒有去。|He didn't go.
g|happy|當然！他的皮鞋會濕！|Of course not! He'd have got his shoes wet!
g|idle|我遇過這種收稅的。他在我箱子上貼一張紙，說不能開。我就不敢開。是一張紙耶！|I've met tax men like that. One of them stuck a piece of paper on my crate, and said that I wasn't to open it. And I didn't dare! It was a piece of paper!
a|idle|後來怎麼辦？|What did you do?
g|happy|我把箱子底下拆掉！他沒有說底下不可以！|I took the bottom off! He never said anything about the bottom!
@mizan
g|idle|白色的月亮，上面有一個黑色的叉叉。|A white moon, with a black cross on it.
a|sad|不太好看。|It isn't very pretty.
g|idle|石頭不知道自己被畫了。是看的人，心裡有叉叉。|The stone didn't know. The cross was in the people who looked at it.
g|happy|海底那一塊，上面大概長了別的東西。比叉叉好看。|I expect there's something growing on the one in the sea. It'll look better than a cross.
a|happy|會長什麼？|What sort of thing?
g|happy|不知道。奶奶也不知道。所以她才笑。|I don't know. She doesn't, either. That's why she smiled.
@chandani
g|surprised|他們好好騙喔！！叉叉擦一擦就好了啊！！|They're so easy to fool!! They could've just wiped it off!!
a|happy|他們覺得要說話算話。官員說是他的，大家就當真了。|They thought that you had to mean what you say. So when he said that they were his, they believed him.
g|sad|……喔。那是他們人太好了。官員比較壞。|…Oh. Then it's because they were so good. He's the bad one.
g|happy|不過路修好了，驢子走起來會很舒服！|It'll be nice for the donkeys, though, with the paths mended!
a|happy|那座島上沒有驢子。|There aren't any donkeys on that island.
g|surprised|什麼？！那誰來走？！|What?! Then who's going to walk on them?!
@shirin
g|happy|啊哈哈哈！！叉叉！！我們也有！！|Ah ha ha!! Crosses!! We do that, too!!
a|surprised|錢莊也畫叉叉？|You put crosses on things?
g|idle|蓋一個紅色的印章，「暫停提領」。客人的錢還在裡面，可是他馬上就變窮了。臉都白了。|We've got a red stamp. "Suspended." The money's still there. But the moment that you stamp it, they're poor. They go quite white.
g|sad|我蓋過三次。每一次手都好重。|I've had to do it three times. My hand felt so heavy.
a|sad|……你還是要蓋。|…But you've got to.
g|happy|所以我擦掉的時候，都會跑著去告訴他！這個官員有跑嗎？沒有吧！扣分！|So whenever I can take it off, I run to tell them! Did that official run? I bet he didn't! Points off!

# end dive
s|shoreline|ocean
a|idle|小孩吸了一大口氣，跳了下去。藍色變成深藍色，耳朵開始痛。他沒有看到石頭，就上來了。|The boy took a great breath, and jumped in. The blue grew darker, and his ears began to hurt. He couldn't see any stone, so he came up.
a|idle|他每天都去練習。過了一年，兩年，三年，他變成全島最會潛水的人。|He practised every day. One year went by, and two, and three. And he became the best diver on the island.
a|nervous|有一天，海特別清楚。他一直往下，一直往下，手快要碰到沙子了。|And one day the sea was clearer than it had ever been. Down he went, and down, till he could almost touch the sand.
a|surprised|它在那裡。好大，好圓，斜斜地靠在珊瑚上。上面長滿了紅的，黃的，紫的東西。|And there it was. It was huge, and it was round, leaning against the coral. It was covered all over with red things, and yellow things, and purple things.
a|happy|中間的洞裡，有一群小魚，亮亮的，游過來，又游過去。|And a shoal of little fish, all shining, were swimming to and fro through the hole.
s|private-courtyard
a|surprised|他一路跑回家，大喊：「在！！它真的在！！」大家正在吃飯，抬起頭，看了看他。|He ran all the way home. "It's there!!" he shouted. "It really is!!" They were having their dinner. They looked up at him.
a|happy|奶奶說：「我們知道啊。來，坐下吃飯。」|"Yes, we know," said his grandmother. "Come and sit down, and have your dinner."
@after
a|happy|這個結尾是我自己加的。不過那附近的海底，真的有人看過掉下去的石頭錢，還拍了照。|I made this ending up. But people really have seen lost stone money on the seabed near there. They've even taken pictures.
a|idle|沒有人去把它拿上來。拿上來，也不會變得更值錢。|Nobody's ever brought it up. It wouldn't be worth any more if they did.
@nadir
g|happy|「我們知道啊」！！哈哈哈哈！！他練了三年耶！！|"Yes, we know!!" Ha ha ha!! He'd practised for three years!!
a|happy|他坐下來吃飯，吃了三碗。|He sat down, and ate three bowls.
g|idle|不過他跟大家不一樣。大家是「知道」，他是「看到」。我比較想要他那個。|But it isn't the same. They knew it. He saw it. I'd rather have what he's got.
a|idle|石頭又沒有變。|The stone's no different.
g|happy|可是他變了！他現在會潛水！他看過魚從錢裡面游過去！全島只有他看過！|But he is! He can dive! He's seen fish swimming through money! Nobody else on the island has!
g|happy|所以答案一樣的題目，還是可以做！|So it's still worth doing a sum, even if you know the answer!
@ahd
g|happy|他去看了。看到了。|He went, and he looked, and he saw it.
a|happy|嗯。你喜歡這個結尾。|You like this one.
g|idle|相信很好。看到也很好。不用只選一個。|It's good to believe a thing. It's good to see it, too. You needn't choose.
g|idle|奶奶叫他坐下吃飯。飯一直有留著。|And she told him to sit down and eat. They'd saved some for him.
a|happy|你怎麼知道？|How do you know?
g|happy|他每天去練習，每天都有飯。三年。這個才是最大的石頭。|He practised every day, and every day there was dinner. For three years. That's the biggest stone of all.
@vellamo
g|happy|在！！它真的在！！我也想大喊！！|It's there!! It really is!! I want to shout it, too!!
g|happy|然後全家：「喔。吃飯。」哈哈哈哈！這就是家裡！|And they all go, "Oh. Dinner." Ha ha ha! That's families for you!
a|happy|你回家的時候也這樣嗎？|Is it like that when you come home?
g|happy|我說我遇到沙暴，差一點回不來！我朋友說：「腳擦一擦再進來。」|I said that I'd been in a sandstorm, and had nearly not come back! And my friend said, "Wipe your feet."
a|nervous|那、那個朋友是我。|Th-that friend was me.
g|happy|就是你！！我那時候好高興！！|It was!! I was so happy!!
@mizan
g|happy|紅的，黃的，紫的。|Red, and yellow, and purple.
a|happy|我想你會喜歡這一段。|I thought that you'd like this part.
g|idle|大家記得的是白色的。所有的人都說「好白」。它早就不是白色的了。|Everybody remembers it as white. They all say how white it was. It hasn't been white for years.
a|surprised|……對耶。只有他知道。|…That's true. And he's the only one who knows.
g|happy|他可以不用說。或是畫下來，掛在牆邊的空位。|He needn't tell them. Or he could paint it, and hang it in the empty space.
g|idle|從洞裡看出去，是魚。你一開始問我——啊，是我問你的。|And what you see through the hole is fish. You asked me that at the beginning— No, it was I who asked you.
@chandani
g|happy|小魚住在裡面！！它變成房子了！！|There are fish living in it!! It's turned into a house!!
a|happy|嗯，好熱鬧。|A very busy one.
g|happy|當錢的時候，它只能坐在那裡！現在它有好多朋友！|When it was money it just had to sit there! Now it's got lots of friends!
g|idle|不要拿上來喔。拿上來，小魚就沒有家了。|Don't bring it up. The fish wouldn't have a home.
a|happy|沒有人會去拿的。|Nobody's going to.
g|happy|那這是全世界最好的錢！放著不用，還可以養魚！|Then it's the best money in the whole world! You leave it alone, and it looks after fish!
@shirin
g|surprised|（站起來）在！！真的在！！賬是對的！！|(jumping up) It's there!! It really is!! The books balance!!
a|happy|你好激動。|You're very excited.
g|happy|當然！！我們每年都要點一次金庫！點完發現跟賬簿一樣，我都會哭！|Of course I am!! We count the vault once a year! And when it matches the ledger, I always cry!
g|idle|其他人說：「本來就會一樣啊。」對啊，可是有人去看過，跟沒有人去看過，那個「一樣」不一樣。|The others say, "Well, of course it does." And it does. But it isn't the same when somebody's been to look.
a|surprised|……這句你可以跟 Nadir 說。他會抄下來。|…You should tell that to Nadir. He'd write it down.
g|happy|而且小魚當守衛耶！我們的守衛只會打瞌睡！|And they've got fish for guards! Ours only ever falls asleep!
`
});
