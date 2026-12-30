/* 〈一個晚上的工人〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   夏威夷考艾島的 Menehune(故事裡叫「小小人」)。前五段把三個傳說接在一起:
   砍倒的樹又站起來(Laka)、石頭手傳手(魚池)、一人一隻蝦(Pi 的水溝)。停在天快亮、牆還差一點點、姊姊的手放在門上。
   結尾:看了一眼(變成兩根石頭)／早叫的公雞(首領想留住海浪)／一人一隻蝦(沒有看,閉著眼睛發工錢)。
   第 5 段的題目沒有對錯。 */
TEA.stories.push({
  id: 'one-night',
  title: '一個晚上的工人|The Workers of a Single Night',
  blurb: '島上有一群小小的工人，什麼都蓋得出來。他們只做一個晚上，而且不可以看。工錢呢？一人一隻蝦。|There are some very small workers on the island, and they can build anything. They\'ll only work for one night, and nobody\'s allowed to look. And their wages? One shrimp each.',
  region: 'pacific', place: '夏威夷|Hawaii',
  origin: '夏威夷考艾島的傳說。島上真的有一個大魚池，牆有八百多公尺長，還有一條用石頭砌得很整齊的水溝。大家都說，那是梅內胡內人一個晚上蓋好的。十九世紀的報紙寫過他們，一九〇七年又收進一本英文的故事集。|Legends of the island of Kauai, in Hawaii. There really is a great fishpond there, with a wall over 800 metres long, and a watercourse of neatly cut stone. People say that the Menehune built them in a night. They were in the newspapers in the nineteenth century, and in a book of tales in 1907.',
  history: '樹自己站起來、石頭手傳手、一人一隻蝦，本來是三個不同的故事，Ariadne 把它們接成一個。有人認為，梅內胡內人是更早來到島上的人，後來被趕進山裡，在故事裡越說越小，最後變成了小矮人。|The tree that stands up again, the stones passed from hand to hand, and the shrimp come from three different stories. Ariadne has joined them together. Some think that the Menehune were an earlier people of the islands, who were pushed back into the mountains. In the stories they grew smaller and smaller, till they were elves.',
  parts: ['海邊的牆', '站起來的樹', '三個條件', '石頭的隊伍', '門縫'],
  endings: [
    { id: 'peek', title: '看了一眼|Just One Look', hint: '門開了一條縫。外面太好看了。|The door opened a crack. It was too beautiful.', source: '考艾島大魚池的傳說|the legend of the great fishpond on Kauai' },
    { id: 'rooster', title: '早叫的公雞|The Early Rooster', hint: '有一個人，不想要這道牆。他很會學公雞叫。|There was one man who didn\'t want the wall. He was very good at crowing.', source: '夏威夷另一道海堤的傳說|the legend of another sea wall in Hawaii' },
    { id: 'shrimp', title: '一人一隻蝦|One Shrimp Each', hint: '他們沒有看。天亮了，要發工錢了。|They didn\'t look. Now it\'s morning, and there are wages to pay.', source: '考艾島石頭水溝的傳說，一九〇七年收錄|the legend of the stone watercourse on Kauai, printed in 1907' }
  ],
  script: `
# open
a|happy|今天的故事，工人都只有這麼高。|The workers in today's story are only this tall.
a|idle|（把手放在桌子旁邊，比了一下）|(holding a hand beside the table, to show)
@nadir
g|happy|比我小時候還矮！！|That's shorter than I used to be!!
a|happy|你那個時候也很會蓋東西。你用我的書蓋過城牆。|You were good at building things, too. You once built a city wall out of my books.
g|happy|那道牆很牢！是你要抽中間那一本！|It was a very good wall! You would go and pull out the middle one!
@ahd
g|idle|很矮的工人。做什麼的？|Short workers. What do they make?
a|happy|什麼都做。牆，水溝，船。|Anything. Walls, and ditches, and boats.
g|happy|好。我喜歡會做事的人。|Good. I like people who can do things.
@vellamo
g|happy|這麼矮？！那我的箱子他們搬得動嗎？！|That small?! Could they carry my crates?!
a|happy|一個人搬不動。可是他們有好幾千個。|One couldn't. But there are thousands of them.
g|surprised|好幾千個？！工錢怎麼算？！|Thousands?! Who's paying?!
@mizan
g|idle|這麼高的話，看出去都是桌子腳。|If you were that tall, you'd see nothing but table legs.
a|happy|還有椅子底下。|And the undersides of chairs.
g|happy|椅子底下很好看。沒有人畫過。|The underside of a chair's very nice. Nobody's ever painted one.
@chandani
g|happy|這麼高！！跟小驢子一樣高！！|That tall?! That's the same as a baby donkey!!
a|happy|對耶，剛剛好。|So it is.
g|happy|那他們可以騎！我現在就喜歡他們了！|Then they could ride one! I like them already!
@shirin
g|happy|好可愛！！他們有沒有戴小帽子！！|How sweet!! Do they wear little hats?!
a|nervous|書、書上沒有寫。|The b-book doesn't say.
g|happy|那就是有！我決定了！|Then they do! I've decided!

# recap
a|idle|前面我說快一點。|I'll go quickly over the first part.
s|shoreline-dusk|ocean
a|idle|島上的人吃不飽，一對姊弟想在海邊蓋一個大魚池。|The people on an island were hungry. A sister and brother wanted to build a big fishpond by the sea.
a|happy|他們在山上找到一群小小人，什麼都會蓋。|Up in the mountains they found the little people, who can build anything.
a|idle|條件有三個：只做一個晚上，工錢一人一隻蝦，還有，不可以看。|There were three conditions. They'd work for one night only. They'd have a shrimp each. And nobody was to look.
a|nervous|現在天快亮了。牆只差一點點。姊姊的手，已經放在門上。|Now it's nearly dawn, and the wall's almost done. And the sister's hand is on the door.
@nadir
g|happy|我幫他們算過了！一個人一塊石頭，隊伍排到山上，來得及！|I've worked it out! One stone each, and a line right up the mountain. They can do it!
g|nervous|只要沒有人開門。|As long as nobody opens that door.
@ahd
g|idle|我記得。說好不看的。|I remember. They promised not to look.
g|idle|門後面的那個手，我想了好幾天。|I've been thinking about that hand for days.
@vellamo
g|happy|一人一隻蝦！我回去跟夥計說，他們都說不幹！|One shrimp each! I told my crew about it, and they said no thank you!
g|happy|快說！她到底開了沒有！|Go on! Did she open it or not?!
@mizan
g|idle|門底下有一條光。上次停在那裡。|There was a line of light under the door. That's where you left it.
g|happy|我還記得石頭的聲音。喀，喀，喀。|I can still hear the stones. Clack, clack, clack.
@chandani
g|nervous|我每天都在跟姊姊說，不要開不要開！|Every day I tell her, "Don't open it, don't open it!"
g|happy|可是我也好想看喔！|But I want to see them, too!
@shirin
g|nervous|我每次收到禮物，都會先搖一搖！我懂她！|When I get a present I always have to shake it first! I know just how she feels!
g|happy|快說快說！不然我也要去開了！|Tell me, tell me! Or I'll go and open it myself!

# 1
s|shoreline|ocean
a|idle|大海中間有一座島。海浪好高，小船常常出不去，大家就沒有魚吃。|There was an island in the middle of the ocean. The waves were so high that the boats often couldn't go out. And then nobody had any fish.
a|idle|島上有一對姊弟，是首領的孩子。他們每天看著海，想辦法。|There were a sister and brother there, the chief's children. They looked at the sea every day, and tried to think of something.
a|happy|姊姊說：「如果魚住在我們家旁邊就好了。」弟弟說：「那就蓋一個家給牠們。」|"I wish that the fish lived next door," said the sister. "Then let's build them a house," said her brother.
a|surprised|他們想在海灣裡圍一道好長的石頭牆，變成一個大魚池。|They'd build a long stone wall across the bay, and make a great big fishpond.
a|idle|牆上要留一個門。門是一排木條，中間的縫，只有手指頭那麼寬。|There'd be a gate in the wall. It was a row of wooden bars, and the gaps were only as wide as a finger.
a|happy|這個門是真的有。我第一次看到它的圖，看了好久才懂。|There really are gates like that. When I first saw a drawing of one, it took me ages to understand it.
q|門的縫為什麼要那麼小？|Why are the gaps so small?
o|讓大魚游不進來|To keep big fish out
a|happy|大魚進不來，這個也對！會吃小魚的，就擋在外面了。不過還有更厲害的。|It does keep them out! Anything that eats little fish has to stay outside. But there's something even cleverer.
a|surprised|小魚從縫裡游進來，在裡面吃，在裡面長大。等到想出去的時候，牠已經太胖了。|Little fish swim in through the gaps. They eat, and they grow. And by the time they want to leave, they're too fat.
o|讓小魚進來，長大就出不去|Little ones get in, and can't get out when they've grown
a|surprised|長大就出不去，對了！牠們在裡面一直吃，等到想出去的時候，已經太胖了。|That's right! They eat and eat in there. And by the time they want to leave, they're too fat.
o|讓水流慢一點|To slow the water down
a|happy|水真的會慢一點，魚也比較舒服。可是最聰明的地方，不是這個。|It would, and the fish would like that. But that isn't the clever part.
a|surprised|小魚從縫裡游進來，在裡面吃，在裡面長大。等到想出去的時候，牠已經太胖了。|Little fish swim in through the gaps. They eat, and they grow. And by the time they want to leave, they're too fat.
q|end
r
a|sad|可是那道牆好長好長。全村的人一起搬石頭，也要搬好多年。|But the wall would be very, very long. If the whole village carried stones, it would still take them years.
@nadir
g|surprised|用魚自己的胖來當鎖！！這個設計太漂亮了！！|The lock's made of how fat the fish are!! What a beautiful design!!
g|happy|門沒有動，是魚變了！我要寫信給想出這個的人！|The gate doesn't change, the fish does! I want to write to whoever thought of it!
@ahd
g|idle|游進去很容易。出來很難。|It's easy to swim in, and hard to get out.
g|happy|……你家的椅子也是這樣。|…Your chairs are like that.
@vellamo
g|happy|免費吃住！等你胖了再說！我住過這種客棧！|Free board and lodging, until you're fat! I've stayed at inns like that!
g|happy|住了五天，我的腰帶往外放了兩格！|Five days, and I had to let my belt out two holes!
@mizan
g|happy|海還是海。只是在裡面，畫了一條線。|The sea's still the sea. They've only drawn a line in it.
g|idle|水兩邊都可以走。所以那條線，水不會生氣。|The water can go both ways. So it doesn't mind the line.
@chandani
g|happy|給魚蓋房子！！姊姊跟弟弟好好喔！！|A house for the fish!! What a nice sister and brother!!
g|sad|……喔，後來是要吃的。那要跟牠們說謝謝。|…Oh. They're going to eat them. Then they ought to say thank you first.
@shirin
g|surprised|進去的時候瘦瘦的，後來胖到出不去……|In they go, all thin, and then they're too fat to leave…
g|nervous|我不要再聽了，我們錢莊的點心櫃就是這樣。|I don't want to hear any more. That's just like the cake cupboard at the bank.

# 2
s|forest|wind
a|idle|姊弟倆決定先蓋一點算一點。他們上山砍樹，要做那個門。|They decided to make a start, at least. They went up the mountain to cut down a tree for the gate.
a|surprised|砍了一整天，樹倒了。第二天早上去搬，樹好好地站在那裡，連樹葉都回去了。|It took all day to bring it down. When they came back for it in the morning, there it stood, with every leaf in place.
a|nervous|他們再砍一次。第二天，它又站起來了。|They cut it down again. The next day, it was standing up again.
a|happy|如果是我寫，我會讓弟弟跟樹說對不起。書裡他只是揉眼睛。|If I'd written it, he'd have said sorry to the tree. In the book, he only rubs his eyes.
a|idle|弟弟說：「有人晚上來過。我們要看看是誰。」|"Somebody comes here at night," said the brother. "Let's find out who."
q|要怎麼看到那個人，又不會被發現？|How can they see who it is, and not be seen?
o|坐在旁邊等一整晚|Sit beside it all night
a|happy|坐著等！第一個晚上他們試過了。他們在，就沒有人來。|Sit and wait! They'd tried that. As long as they were there, nobody came.
a|surprised|他們在樹旁邊挖了一個洞，讓樹倒在洞上面，再躲進洞裡。|They dug a hole beside the tree, and made it fall across the top. And then they hid in the hole.
o|在地上撒麵粉|Sprinkle flour on the ground
a|happy|撒麵粉，看腳印！好聰明。可是島上沒有麵粉，而且樹還是會站起來。|Flour, for footprints! That's clever. But there isn't any flour on the island. And the tree would still have got up.
a|surprised|他們在樹旁邊挖了一個洞，讓樹倒在洞上面，再躲進洞裡。|They dug a hole beside the tree, and made it fall across the top. And then they hid in the hole.
o|挖一個洞，躲在樹底下|Dig a hole, and hide under the tree
a|surprised|挖洞，對了！他們讓樹剛好倒在洞上面，兩個人躲在底下，縮得小小的。|A hole is right! They made the tree fall across the top, and curled up underneath.
q|end
r
s|forest-dusk
a|surprised|半夜，好多好小的聲音來了。大家一起唱歌，一起抬。姊弟倆跳出來，一人抓住了一個。|In the middle of the night came a great many very small voices, all singing, and all lifting. Out jumped the two of them, and caught one each.
a|happy|是兩個小小人，手臂好粗，眉毛也好粗。小小人說：「放開！你們砍的是我們的樹！」|They'd caught two little people, with very thick arms and very thick eyebrows. "Let go!" they said. "That's our tree you've been cutting down!"
@nadir
g|happy|所以每天晚上，他們都把樹種回去！連葉子都一片一片接好！|So they put the tree back every night! They even joined on all the leaves!
g|idle|那他們一定認得每一片葉子的位子。我連自己的襪子都找不到。|They must know where every leaf goes. I can't even find my socks.
@ahd
g|idle|樹是他們的。先砍的人不對。|It was their tree. The other two were in the wrong.
g|happy|可是他們沒有罵人，只是把樹扶起來。脾氣很好。|But they didn't shout about it. They just stood it up again. They're good-tempered.
@vellamo
g|happy|一邊唱歌一邊抬！我們裝貨也是這樣！不唱歌，抬不動！|They sing while they lift! So do we, when we're loading! You can't shift a thing without a song!
g|happy|我們那首不能在你家唱。歌詞不太好。|I can't sing ours in your house, though. The words aren't very nice.
@mizan
g|idle|躲在樹倒下來的影子裡。那裡最黑。|They hid where the tree's shadow fell. That's the darkest place.
g|happy|從洞裡往上看，會先看到葉子。葉子後面，才是星星。|If you look up from down there, first you see leaves. And behind the leaves, there are stars.
@chandani
g|nervous|樹被砍兩次，會不會痛？|It was cut down twice. Did it hurt?
g|happy|不過每天晚上都有人來救它！那它應該很有面子！|But somebody came to save it every night! I expect it was rather proud!
@shirin
g|happy|手臂粗，眉毛也粗！！我喜歡！！|Thick arms, and thick eyebrows!! I like them!!
g|surprised|等一下，那個帽子呢？真的沒有寫嗎？|Wait, what about the hats? Does it really not say?

# 3
s|forest-dusk
a|idle|姊姊馬上放手，說對不起。她把魚池的事說給他們聽：牆好長，大家肚子餓。|The sister let go at once, and said that she was sorry. She told them all about the pond, and the long wall, and how hungry everyone was.
a|happy|兩個小小人互相看了一下，說：「一道牆？那個簡單。一個晚上。」|The two little people looked at each other. "A wall?" they said. "That's easy. One night."
a|surprised|弟弟說：「一、一個晚上？！」|"O-one night?!" said the brother.
a|idle|小小人說：「我們只做一個晚上。公雞叫了，沒做完，也不會再來。」|"We only ever work for one night," they said. "When the cock crows, we stop. If it isn't finished, we don't come back."
a|nervous|小小人又說：「還有，我們工作的時候，誰都不可以看。一眼都不行。」|"And nobody's allowed to look at us while we're working," they said. "Not even once."
a|idle|姊姊問：「那工錢呢？」|"And what do we pay you?" said the sister.
q|小小人要什麼當工錢？|What did they want for wages?
o|一人一隻蝦|One shrimp each
a|surprised|一人一隻蝦，對了！不多要，也不少拿。每個人都要拿到自己的那一隻。|One shrimp each is right! They wouldn't take any more, or any less. Everybody had to have their own.
o|一塊跟他們一樣高的金子|A lump of gold as tall as they were
a|happy|金子！他們好像不太喜歡。搬起來重，又不能吃。|Gold! I don't think that they'd care for it. It's heavy, and you can't eat it.
a|surprised|他們要的是：一人一隻蝦。每個人都要拿到自己的那一隻。|What they wanted was one shrimp each. Everybody had to have their own.
o|魚池裡一半的魚|Half the fish in the pond
a|happy|一半的魚！很公平的生意。可是他們要的，比這個小好多。|Half the fish! That'd be fair. But they wanted something a lot smaller.
a|surprised|他們要的是：一人一隻蝦。每個人都要拿到自己的那一隻。|What they wanted was one shrimp each. Everybody had to have their own.
q|end
r
a|happy|聽起來好便宜。可是小小人有好幾千個。全村的人撈了七天七夜的蝦。|That sounds very cheap. But there were thousands of them. The whole village fished for shrimps for seven days and seven nights.
a|sad|我總會想到那些撈蝦的人。大家後來都說是小小人蓋的，沒有人提到他們。|I always think of those people, fishing for shrimps. Everyone says that the little people built the wall. Nobody mentions them.
@nadir
g|happy|一人一隻！不用算誰做得多！這樣就不會吵架！|One each! You needn't work out who did more! So nobody argues!
g|idle|可是一定要先數清楚有幾個人。誰去數？又不可以看。|But you'd have to know how many there are. Who counts them? You're not allowed to look.
@ahd
g|idle|條件說得很清楚。這種人可以合作。|They said exactly what they wanted. You can work with people like that.
g|idle|不可以看。他們沒有說為什麼。那就是不想說。|They said not to look, and they didn't say why. That means they'd rather not.
@vellamo
g|surprised|一人一隻蝦？！蓋一整道牆？！|One shrimp each?! For a whole wall?!
g|happy|這麼便宜，一定有問題！我會把合約倒過來再看一次！|When it's that cheap, there's a catch! I'd turn that contract upside down, and read it again!
@mizan
g|happy|一隻蝦，剛好可以放在一隻小手上。|One shrimp would just fit in one small hand.
g|idle|給很多的話，兩隻手都要拿，就不能唱歌打拍子了。|If you gave them more they'd need both hands. And then they couldn't clap when they sing.
@chandani
g|happy|我也要做一天！！一隻蝦就好！！|I want to work for a day, too!! I'll only charge one shrimp!!
g|happy|三十三頭都帶去！那就要三十四隻！不對，牠們不吃蝦！|I'll bring all thirty-three! That's thirty-four shrimps! No, wait, they don't eat shrimps!
@shirin
g|happy|發薪水那天要準備好幾千份！我現在手就痛了！|Thousands of pay packets, all in one morning! My hands hurt just thinking about it!
g|idle|不過，每個人都有自己的一份。不會有人被漏掉。這個老闆不錯。|But everybody gets their own, and nobody's left out. That's a good way to do it.

# 4
s|shoreline-dusk|ocean
a|idle|到了那天晚上，全村的門都關起來了。火也弄熄了，連狗都抱進屋子裡。|The night came. Every door in the village was shut, and the fires were put out. They even took the dogs indoors.
a|nervous|月亮出來了。山上傳來嗡嗡嗡的聲音，好低，好像地在哼歌。|The moon came up. A hum came down from the mountain. It was very low, as if the ground was singing to itself.
a|idle|然後是腳步聲。啪答啪答啪答，好幾千雙小腳，從每一間屋子的門口走過去。|Then there were footsteps. Pit-pat, pit-pat, went thousands of small feet, past every door.
s|inn-room-dusk
a|idle|弟弟把耳朵貼在牆上，小聲說：「石頭在山的另外一邊，走路要一整天。」|The brother had his ear to the wall. "The stone's on the other side of the mountain," he whispered. "It's a whole day's walk."
a|nervous|姊姊說：「那他們一個晚上，怎麼搬得完？」|"Then how can they do it in one night?" said his sister.
q|小小人怎麼搬石頭？|How do they move the stones?
o|用唱歌讓石頭飛起來|They sing, and the stones fly
a|happy|用唱的飛起來！我也好想看。可是他們用的是手，一雙一雙的手。|They sing, and it flies! I'd love to see that. But they used their hands. Lots and lots of hands.
a|surprised|他們排成一條長長的隊伍，從山上一直排到海邊。石頭一個傳一個，沒有人要走路。|They stood in one long line, from the mountain down to the sea, and passed the stones along. Nobody had to walk at all.
o|排成一排，手傳手|They stand in a line, and pass them along
a|surprised|手傳手，對了！隊伍從山上一直排到海邊。沒有人要走路，走路的是石頭。|Pass them along is right! The line went from the mountain right down to the sea. Nobody had to walk. The stones did.
o|讓石頭從山上滾下來|They roll them down the mountain
a|happy|滾下來！轟隆轟隆！那全村的屋頂，大概都要重蓋了。|Roll them! Rumble, rumble! Then they'd have had to build the whole village a new set of roofs.
a|surprised|他們排成一條長長的隊伍，從山上一直排到海邊。石頭一個傳一個，沒有人要走路。|They stood in one long line, from the mountain down to the sea, and passed the stones along. Nobody had to walk at all.
q|end
r
a|happy|屋子裡的人什麼都看不到，只聽得到：喀，喀，喀。石頭一顆一顆放好了。|Indoors nobody could see a thing. They could only hear it. Clack, clack, clack. One after another, the stones went into place.
a|idle|我每次寫到這裡，都會想到隊伍中間的那一個。他看不到山，也看不到海，只看得到旁邊的手。|When I get to this part, I always think of someone in the middle of the line. He can't see the mountain, or the sea. He can only see the next pair of hands.
@nadir
g|happy|人不動，石頭動！！效率好高！！|The people stay still, and the stones move!! That's so efficient!!
g|happy|我們圖書館搬家就應該這樣！上次大家都抱著書走路，撞來撞去！|That's how we should have moved the library! We all walked about with our arms full, bumping into each other!
@ahd
g|idle|站在中間的人，要相信前面的，也要相信後面的。|If you're in the middle, you've got to trust the one before you, and the one after you.
g|happy|不容易。好幾千個，都做到了。|That isn't easy. And thousands of them did it.
@vellamo
g|happy|這是最長的一隊商隊！從頭到尾都沒有走一步！|It's the longest caravan there ever was! And it never took a step!
g|idle|隊伍中間那個，誰跟他說前面到哪裡了？我會派人去跟他說。|Who tells the one in the middle how it's going? I'd send somebody.
@mizan
g|happy|閉著眼睛聽，牆會自己長出來。|If you shut your eyes and listen, the wall grows by itself.
g|idle|喀，是大的。喀，是小的。那個聲音可以畫。|Clack, that's a big one. Click, that's a small one. You could draw that sound.
@chandani
g|happy|狗狗也抱進去了！好貼心！|They took the dogs in, too! That's so thoughtful!
g|nervous|如果是小黑，牠一定會在裡面大叫：「我也要看！」|If it'd been Blackie, he'd have shouted the whole time! "I want to see, too!"
@shirin
g|idle|一個傳一個……中間沒有人說「這不是我的工作」。|One to the next, all the way… And nobody in the middle says, "That's not my job."
g|sad|好羨慕。我們一張單子傳三個人，就不見了。|I'm so jealous. At our place, a slip of paper goes through three people, and it's gone.

# 5
s|inn-room-dusk
a|idle|半夜過了。村子裡的人都睡著了，只有姊弟倆還醒著。|Midnight went by. Everyone in the village was asleep, except for the two of them.
a|nervous|喀，喀，喀。聲音越來越近。牆已經蓋到他們家門口的海灣了。|Clack, clack, clack. It was getting nearer. The wall had come right up to the bay by their house.
a|surprised|門底下有一條細細的月光。好多小小的影子，從光裡面跑過去。|There was a thin line of moonlight under the door. And lots of small shadows were running through it.
a|idle|弟弟小聲說：「你聽，他們在笑。」|"Listen," whispered the brother. "They're laughing."
a|idle|姊姊說：「我們說好了，不可以看。」弟弟說：「我知道。」|"We said that we wouldn't look," said his sister. "I know," he said.
a|nervous|可是兩個人都沒有躺下來。|But neither of them lay down.
q|如果是你，你會怎麼辦？|What would you do?
o|把棉被蓋在頭上|Pull the blanket over my head
a|happy|蓋棉被！我也是這一派的。可是棉被裡面，聲音聽起來會更有趣。|The blanket! I'd do that, too. But it sounds even more interesting from under there.
o|一起唱歌，就不會一直想|Sing, to take my mind off it
a|surprised|唱歌！外面的人在唱，裡面的人也唱。這樣就好像一起工作了。|Sing! They're singing outside, and you're singing inside. It'd be like working together.
o|……看一下下就好|…Have one tiny look
a|nervous|……一下下。我懂。我抄到這一段的時候，也把頭歪過去看門縫。那是畫在紙上的門。|…Just a tiny one. I know. When I copied this out, I caught myself peering round the door. And it was only a drawing.
q|end
r
a|nervous|公雞在棚子裡動了一下，還沒有叫。天，快要亮了。|The rooster stirred in his shed. He hadn't crowed yet. But it was nearly dawn.
@nadir
g|nervous|這個條件最難了！只要跟我說不可以看，我就只想看！|That's the hardest rule there is! Tell me not to look, and it's the only thing I want to do!
g|idle|如果他們有說為什麼，我會比較忍得住。真的。|If they'd said why, I could hold out better. Honestly.
@ahd
g|idle|我會坐在門前面，背對著門。|I'd sit down with my back to the door.
g|happy|這樣我不會看，別人也開不了。|Then I couldn't see, and nobody else could open it.
@vellamo
g|happy|外面有好幾千個人在表演！！我買票都買不到！！|There's a cast of thousands out there!! You couldn't get a ticket for that!!
g|nervous|忍不住……我會把自己綁在椅子上。真的。拿繩子來。|I couldn't stand it… I'd have to tie myself to a chair. I mean it. Fetch me a rope.
@mizan
g|idle|光從門底下進來。他們沒有看，可是已經看到影子了。|The light's coming in under the door. They haven't looked. But they've already seen the shadows.
g|happy|影子可以看嗎？條件裡沒有說。|Are you allowed to look at shadows? They never said.
@chandani
g|nervous|不要開！！說好了的！！|Don't open it!! You promised!!
g|happy|可是可以把手從門縫伸出去嗎？說不定有人會跟我握手！|But could I put my hand out under the door? Perhaps somebody would shake it!
@shirin
g|nervous|他們在笑耶！在笑什麼！不能知道的話，我會死掉！|They're laughing! What about?! If I can't find out, I'll die!
g|happy|姊姊跟弟弟都沒有躺下來，我就知道完了！我每次說「再看一頁」也是這樣！|Neither of them lay down! That's when I knew! That's what I'm like when I say, "Just one more page!"

# fork
a|idle|牆只剩下最後一小段。公雞隨時會叫。|There was only a little bit of the wall left to do. The rooster might crow at any moment.
a|nervous|姊姊站起來，把手放在門上。|The sister got up, and put her hand on the door.
a|happy|後來怎麼樣，有三種說法。你選。|There are three ways to go on from there. You choose.

# end peek
s|shoreline-dusk|ocean
a|nervous|她把門推開了一條縫。就一條縫。|She pushed the door open a crack. It was only a crack.
a|surprised|月亮底下，好幾千雙小手，從山上一直連到海裡。石頭在手上傳，好像一條會動的銀河。|There in the moonlight were thousands of small hands, all the way from the mountain to the sea. The stones went along them like a river of stars.
a|happy|姊弟倆看呆了。他們走出去，爬到山坡上，坐下來看。看著看著，就睡著了。|They'd never seen anything like it. They went out, and climbed the hill, and sat down to watch. And while they were watching, they fell asleep.
a|nervous|公雞叫了。小小人抬起頭，看到山坡上的兩個人。|The rooster crowed. The little people looked up, and there were the two of them on the hill.
a|sad|姊弟倆變成了兩根石頭，站在山上。小小人把手上的石頭放下，走了。牆上留了兩個缺口。|The sister and brother were turned into two pillars of stone. The little people put down what they were carrying, and left. There were two gaps in the wall.
s|shoreline|ocean
a|idle|後來有人把缺口補起來，可是怎麼補，都沒有小小人砌得好。那兩根石頭，現在還在山上。|Later on people filled the gaps. But nobody could do it as well as the little people. And the two stones are still up there on the hill.
a|happy|最後一句是我自己加的：有月亮的晚上，小小人會回來坐在石頭旁邊，讓他們看個夠。|I made up the last bit: when there's a moon, the little people come back, and sit by the stones, and let them look as long as they like.
@after
a|sad|書裡沒有說小小人為什麼不讓人看。我想，也許以前有人看了，然後笑他們。|The book doesn't say why they didn't want to be seen. I think that perhaps somebody had looked, once, and laughed.
a|idle|這兩個人沒有笑。他們是看到捨不得走。可是小小人不知道。|These two didn't laugh. They thought it was so lovely that they couldn't leave. But the little people didn't know that.
@nadir
g|sad|他們只是想知道而已……|They only wanted to know…
a|sad|嗯。|Mm.
g|idle|如果是我，我現在已經是石頭了。站在山上，手上還拿著筆記本。|I'd be a stone by now. I'd be up on that hill with my notebook in my hand.
a|nervous|不、不可以。|N-no, you wouldn't.
g|idle|想知道，不是壞事。可是答應過的事，要先去問：「我可以看嗎？」|It isn't bad to want to know. But if you've promised, you've got to ask first. "May I look?"
g|happy|說不定他們會說可以！說不定從來沒有人問過！|Perhaps they'd have said yes! Perhaps nobody had ever asked!
@ahd
g|headache|罰得太重。|That's too harsh.
a|sad|我也這樣覺得。|I think so, too.
g|idle|不過，答應了，然後開門。是他們先沒有做到。|But they'd promised, and they opened the door. They were the ones who broke it.
g|idle|兩邊我都懂。所以不好受。|I can see both sides. That's what makes it hard.
a|idle|後面我加了一句。|I added something at the end.
g|happy|嗯。晚上回來坐一下。那句很好，留著。|Mm. They come back at night, and sit with them. That's good. Keep it.
@vellamo
g|sad|全世界最好的表演，唯一的兩個觀眾，看到變成石頭……|The best show in the world, and it only ever had two people in the audience. And they were turned to stone…
a|sad|他們有看到。|They did see it.
g|idle|……你知道嗎，如果我是小小人，看到有人看我看到睡著，我會先生氣。|…You know, if I'd been one of them, and I'd seen somebody asleep at my show, I'd have been cross.
g|happy|然後我會去問：「你看到哪一段睡著的？前面好不好看？」|And then I'd have asked, "Which bit did you get to? Was the beginning any good?"
a|happy|他們應該會說很好看。|I think that they'd have said it was wonderful.
g|happy|那就原諒你們！下次坐前面一點！|Then I forgive you! Sit nearer the front next time!
@mizan
g|idle|他們看到了。我也會去看。|They saw it. I'd have looked, too.
a|surprised|你會嗎？|Would you?
g|idle|嗯。有些東西，看過一次，就一直在裡面了。變成石頭，也還在。|Mm. There are things you only see once, and then they're always there. Even if you're a stone.
a|sad|可是小小人很難過。|But the little people were hurt.
g|idle|那是另外一件事。也是真的。|That's a different thing. And it's just as true.
g|happy|兩個缺口，跟兩個人。你有沒有發現，數字一樣。|There are two gaps, and two people. Did you notice? It's the same number.
@chandani
g|sad|我就說不要開嘛……|I said not to open it…
a|sad|嗯，你有說。|You did.
g|idle|小驢子生小孩的時候，也不喜歡人家看。我會背對著牠，坐在門口唱歌。|When a donkey's having a baby she doesn't like to be watched. So I sit by the door with my back to her, and sing.
a|idle|牠聽得到你在。|So she knows that you're there.
g|happy|對！等牠好了，牠會自己叫我！那時候再看，看多久都可以！|Yes! And when she's ready, she calls me! And then I can look as long as I like!
g|happy|所以他們晚上回來讓姊姊跟弟弟看！因為現在準備好了！|So that's why they come back and let them look! They're ready now!
@shirin
g|sad|嗚……就差那麼一點點……公雞再晚一點就好了……|Oh… It was so close… If only the rooster had been a bit later…
a|sad|就差兩個洞。|There were only two gaps left.
g|sad|可是我不能怪他們。我也會開門。我知道我會。|But I can't blame them. I'd have opened it. I know I would.
g|idle|而且我會大叫：「好漂亮喔！！」然後全部的人一次被我嚇跑。|And I'd have shouted, "It's so beautiful!!" and frightened them all away at once.
a|happy|說不定那樣比較好。他們就會知道，你覺得漂亮。|That might have been better. Then they'd have known what you thought.
g|happy|……對耶！要說出來！不說的話，人家以為你在偷看！|…You're right! You've got to say it! Or they'll think that you're only spying!

# end rooster
s|shoreline-dusk|ocean
a|surprised|姊姊還沒有推門，外面就有公雞叫了。咕咕咕——！|She hadn't pushed the door yet, when there was a crow outside. Cock-a-doodle-doo!
a|nervous|小小人全部嚇了一跳。天亮了？這麼快？他們把石頭放下，啪答啪答，全部跑回山上。|The little people jumped. Was it morning already? They dropped their stones, and pit-pat, pit-pat, they all ran back up the mountain.
a|idle|姊弟倆打開門。外面還是黑的，月亮還在。牆還差一小段。|The sister and brother opened the door. It was still dark outside, and the moon was still up. There was one small gap in the wall.
a|surprised|牆旁邊的石頭上，站著一個人，兩隻手插在腰上，脖子伸得好長。|And on a rock beside it stood a man, with his hands on his hips, and his neck stretched out.
a|happy|是隔壁村的首領。他最喜歡站在木板上，在浪上面滑。牆蓋好了，那個浪就沒有了。|It was the chief from the next village. What he loved best was riding the waves on a board. And if they finished the wall, there wouldn't be any waves.
a|nervous|他說：「我、我只是路過。」然後又小聲說：「這個海灣的浪，是全島最好的。」|"I was j-just passing," he said. And then, very quietly, "This bay's got the best waves on the island."
s|shoreline|ocean
a|happy|缺口就留在那裡了。牆裡面養魚，缺口外面，浪還是很好。|So they left the gap. There were fish behind the wall. And outside it, the waves were as good as ever.
@after
a|happy|首領教姊弟倆站在木板上，那一段是我自己加的：他不賠點什麼，我不放心。|Afterwards he taught the two of them to stand up on a board. I made that up. I wanted him to make it up to them somehow.
a|sad|小小人後來知不知道那隻公雞是假的，沒有人說。我希望他們知道以後，有笑出來。|Nobody says if the little people ever found out about that rooster. I hope that they did, and I hope that they laughed.
@nadir
g|happy|哈哈哈哈！！他學公雞！！為了玩水！！|Ha ha ha!! He crowed like a rooster!! So he could play in the sea!!
a|happy|而且學得好像。好幾千個人都相信了。|And he was very good at it. He fooled thousands of them.
g|idle|所以他們是用聽的，不是用看的。他們沒有看天空。|So they go by the sound. They never looked at the sky.
g|happy|我要教他們看星星！早上快到的時候，有一顆會先上來！公雞學不來那個！|I'd teach them about the stars! There's one that comes up just before dawn! You can't fake that by crowing!
a|happy|那首領就沒有浪了。|Then the chief wouldn't have his waves.
g|surprised|……那我先跟他學站木板，學完再教他們。|…Then I'll learn to stand on a board first. And then I'll teach them.
@ahd
g|idle|他騙了好幾千個工人。|He cheated thousands of workers.
a|nervous|嗯。|Mm.
g|idle|蝦有給嗎？|Did they get their shrimps?
a|surprised|……書上沒有寫。|…The book doesn't say.
g|headache|那要去問。工作做了一整晚。不可以因為一隻假公雞，就不給。|Somebody ought to find out. They'd worked all night. You can't not pay them because of a rooster who wasn't one.
a|happy|那我加上去：姊弟倆把蝦全部送到山上。|Then I'll put it in. The sister and brother took all the shrimps up the mountain.
g|happy|好。叫那個首領搬。|Good. Make that chief carry them.
@vellamo
g|happy|滿分！！一個人！！沒有服裝！！沒有道具！！騙到好幾千人！！|Full marks!! One man!! No costume!! No props!! And he took in thousands!!
g|happy|咕咕咕——！我像不像！|Cock-a-doodle-doo! How was that?!
a|surprised|好、好像。隔壁的狗在叫了。|V-very good. You've set off next door's dog.
g|happy|對吧！我在路上叫過一次，整隊的人都起床了，那時候才半夜！|I told you! I did it on the road once, and the whole caravan got up! It was the middle of the night!
a|happy|後來呢？|What happened?
g|nervous|後來那個禮拜，都是我煮飯。|I had to do the cooking for a week.
@mizan
g|happy|站在浪上面。|Standing on a wave.
a|happy|嗯，用一塊木板。|Mm. On a board.
g|idle|浪只會來一次。下一個就不一樣了。他想留住的，是留不住的東西。|A wave only comes once. The next one's different. He wanted to keep something that you can't keep.
a|idle|可是他留住了那個海灣。|But he did keep the bay.
g|happy|嗯。留一個洞，讓它一直來。那個缺口不是沒做完。|Mm. He left a hole, so that they'd go on coming. That gap isn't unfinished.
g|happy|是門。|It's a door.
@chandani
g|happy|我也會學公雞！！咕咕咕！！|I can do a rooster, too!! Cock-a-doodle-doo!!
a|happy|好像喔。|That's very good.
g|happy|不過我棚子裡的公雞會生氣！牠覺得那是牠的工作！|The rooster in my shed gets cross, though! He thinks that's his job!
g|idle|小小人跑回家，發現天還是黑的，會不會很好笑？「咦？」|When the little people got home, and it was still dark, wasn't that funny? "Huh?"
a|happy|好幾千個一起「咦？」|Thousands of them, all going, "Huh?"
g|happy|哈哈哈！然後就可以睡覺了！早一點下班，也很好！|Wakakaka! And then they could go to bed! It's nice to finish early!
@shirin
g|happy|哈哈哈哈！！我還在緊張門！！結果是一個大人在學公雞！！|Ha ha ha!! There I was, worrying about the door!! And it was a grown man doing a rooster!!
g|idle|不過我懂他。他是說不出口。「我不想要那道牆」，很難說。|I understand him, though. He couldn't bring himself to say it. "I don't want that wall." It's hard to say.
a|idle|因為大家都肚子餓。|Because everybody was hungry.
g|happy|對！他怕人家說他只想玩！錢莊開會也是，大家都說好，回去才在那邊咕咕咕！|Yes! He was afraid they'd say that he only wanted to play! It's the same in our meetings! They all say yes, and then they go off and crow about it!
a|surprised|最後留一個洞，兩邊都有了。|And in the end there was a gap, and they both got what they wanted.
g|happy|那一開始就說嘛！大家都不用半夜起床！|Then he should have said so at the start! And nobody would've had to get up at night!

# end shrimp
s|inn-room-dusk
a|idle|姊姊的手放在門上，放了好一會兒。然後她轉過身，靠著門坐下來。弟弟也坐下來。|She stood there with her hand on the door. And then she turned round, and sat down with her back against it. Her brother sat down, too.
a|happy|他們聽著外面的歌，跟著小聲哼。一直哼到公雞叫。|They listened to the singing outside, and hummed along, very softly. They hummed till the rooster crowed.
s|shoreline|ocean
a|surprised|牆蓋好了。從海灣的這一邊，到那一邊，一塊石頭都沒有少。|The wall was finished. It went from one side of the bay to the other, and there wasn't a stone missing.
a|idle|他們閉著眼睛走出去，手上捧著蝦。一隻一隻的小手伸過來，拿走一隻，再換下一個。|They went outside with their eyes shut, holding out the shrimps. One after another, small hands reached up, and took one, and made way for the next.
a|nervous|最後，籃子空了。可是還有一隻小手，放在姊姊的手心裡，沒有拿到。|And then the basket was empty. But there was still one small hand, lying in the sister's palm. It hadn't had one.
a|happy|弟弟跑回屋子裡，把自己早餐的那一隻拿來。小手拿了，還捏了他一下。|The brother ran indoors, and fetched the one that he'd been saving for his breakfast. The small hand took it, and gave his a squeeze.
a|happy|那天早上，小小人在山上又笑又唱。書上說，連隔壁島的鳥，都被吵到飛起來。|That morning the little people sang and laughed on their mountain. The book says that they startled the birds on the next island.
a|idle|閉著眼睛，還有少一隻的那一段，是我自己加的。工錢一人一隻，是書上寫的。|The part with their eyes shut is mine, and so's the missing shrimp. But the wages, one shrimp each, are in the book.
@after
a|sad|有人說，小小人以前跟大家一樣高。他們先住在島上，後來的人把他們趕進山裡，再把他們越說越小。|Some people say that they used to be as tall as anyone else. They were on the island first. The people who came later drove them into the mountains, and made them smaller every time they told the story.
a|idle|所以我想讓他們每一個，都有拿到自己的蝦。|That's why I wanted every one of them to get a shrimp.
@nadir
g|happy|他們忍住了！！我好佩服！！|They held out!! I'm so impressed!!
g|surprised|等一下，你剛才說，他們本來跟大家一樣高？|Wait. You said that they used to be the same size as everyone else?
a|sad|有人這樣說。|Some people say so.
g|idle|那「不可以看」就不一樣了。不是害羞。是以前被看的時候，發生過不好的事。|Then "don't look" means something different. They aren't shy. Something bad happened when people looked at them before.
a|sad|……嗯。我也是這樣想。|…Mm. That's what I think, too.
g|idle|歷史課都只教後來的人。我要去查，先來的人叫什麼名字。|In history they only teach us about the ones who came later. I'm going to look up what the first ones were called.
@ahd
g|happy|背靠著門。跟我說的一樣。|With their backs to the door. That's just what I said.
a|happy|我就是聽你說了，才想到的。|I got it from you.
g|happy|……喔。|…Oh.
g|idle|閉著眼睛，把手伸出去。這個比不看還難。要很相信對方。|They shut their eyes, and held out their hands. That's harder than not looking. You've got to trust the other side.
a|idle|小小人也相信他們。最後那隻手，沒有走掉，在那裡等。|The little people trusted them, too. That last hand didn't go away. It waited.
g|happy|嗯。它知道會有。|Mm. It knew that there'd be one.
@vellamo
g|happy|準時完工！！當天付清！！一個都沒有少！！|Finished on time!! Paid the same day!! And nobody left out!!
g|happy|這是我聽過最乾淨的一筆生意！我要裱起來，掛在商會！|That's the cleanest deal I've ever heard of! I'm going to have it framed, and hang it in the guild!
a|happy|差一點就少一個。|They very nearly left one out.
g|idle|就是那個才重要。前面好幾千隻都對，最後一隻沒有，大家記得的就是那一隻。|That's the one that matters. You can get thousands of them right, and miss the last. And that's the one they'll remember.
g|idle|弟弟把早餐拿出來……我會請他來我這裡工作。|He gave up his breakfast… I'd give that boy a job.
a|happy|一天一隻蝦？|For a shrimp a day?
g|happy|兩隻！我很大方！|Two! I'm generous!
@mizan
g|happy|閉著眼睛，手上會變得很清楚。|When you shut your eyes, your hands notice everything.
a|idle|他們摸到了幾千隻手。|They touched thousands of hands.
g|idle|嗯。有的粗，有的涼，有的還有一點沙。都不一樣。|Mm. Some were rough, and some were cold, and some still had sand on them. No two would be the same.
g|idle|開門看的話，看到的是「好多小小人」。閉著眼睛，是一個，一個，一個。|If you'd opened the door, you'd have seen "a lot of little people". With your eyes shut it's one, and one, and one.
a|surprised|……我寫的時候，沒有想到這個。|…I hadn't thought of that when I wrote it.
g|happy|那是你的手先想到的。|Your hand thought of it first.
@chandani
g|happy|握手了！！我就說會握手！！|They held hands!! I said that they'd shake hands!!
a|happy|你說的時候，我嚇了一跳。|You gave me quite a surprise when you said that.
g|happy|還捏了一下！那是「謝謝」！小黑也會用鼻子頂我一下！|And it squeezed! That means thank you! Blackie gives me a push with his nose!
g|idle|少一隻那邊，我好緊張。餵飯的時候，我都會數，可是還是會怕漏掉最後一頭。|I was so worried about the missing one. I always count at feeding time. But I'm still afraid that I'll miss the last.
a|idle|漏掉了怎麼辦？|And what if you do?
g|happy|那我的蘿蔔給牠！我吃餅就好！跟弟弟一樣！|Then it can have my carrot! I'll just have bread! Like the brother!
@shirin
g|sad|少一隻的時候……那隻手沒有生氣，就放在那裡……|When there wasn't one left… It didn't get angry. It just lay there…
a|sad|嗯。|Mm.
g|sad|我第一個月領薪水，名字被漏掉了。我也不敢說。我就站在那裡。|They left my name out, the first time I was due to be paid. I didn't dare say anything. I just stood there.
a|surprised|後來呢？|And then?
g|happy|倒茶的伯伯看到了！他說：「這裡還有一位！」全部的人都聽到了！|The old man who does the tea saw me! "There's one more here!" he said! And everybody heard!
g|happy|所以現在我發薪水，最後都會問一次：「還有沒有人沒拿到？」|So now, when I hand out the wages, I always ask at the end. "Is there anyone who hasn't had theirs?"
`
});
