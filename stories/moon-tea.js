/* 〈月亮送的茶〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   瓜拉尼人的瑪黛茶傳說。調子溫暖、安靜,跟茶席本身呼應:一開始桌上就只有一個杯子。
   停在:這種茶要大家輪流喝同一杯,可是那裡只有他們三個人,女兒問:「第四個人是誰?」
   結尾:守著茶樹的女孩(傳說)／走回村子(另一種傳說,老人把茶帶回去)／不說謝謝(現在的喝茶規矩,月亮來坐是 Ariadne 加的)。
   原本大貓被射死,這裡改成跑掉。最後一塊餅也是 Ariadne 加的,書裡只說他們盡力招待。 */
TEA.stories.push({
  id: 'moon-tea',
  title: '月亮送的茶|The Moon\'s Tea',
  blurb: '月亮只看過晚上的森林。有一天，她約了一朵雲，偷偷在白天下來玩。結果遇到一隻大貓，還有一位住得好遠的老人。|The moon had only ever seen the forest by night. One day she and a cloud slipped down to see it by daylight. They met a very big cat, and an old man who lived a very long way from anyone.',
  region: 'america', place: '巴拉圭與阿根廷|Paraguay and Argentina',
  origin: '南美洲瓜拉尼人的傳說，說明瑪黛茶是怎麼來的。瑪黛茶是一種樹葉泡的茶，有點苦，大家圍在一起，輪流喝同一杯。現在巴拉圭、阿根廷、烏拉圭和巴西南部，還是每天都有人這樣喝。|A legend of the Guarani people of South America, about where mate comes from. It\'s a tea made from the leaves of a tree, and it\'s rather bitter. People sit in a ring, and take turns with the one cup. They still do it every day in Paraguay, Argentina, Uruguay and the south of Brazil.',
  history: '有的說法是月亮和雲下來玩，有的是天神扮成旅人；有的說老人把茶帶回村子，有的說女兒變成了茶樹的守護神。Ariadne 把它們接在一起。大貓在書裡被射死了，她讓牠跑掉。最後一塊餅，還有月亮來喝茶，是她加的。|In some versions it\'s the moon and a cloud who come, and in others it\'s a god dressed as a traveller. In some the old man takes the tea to his village, and in others his daughter becomes the guardian of the trees. Ariadne has joined them up. The big cat\'s killed in the books, but she lets it go. The last cake, and the moon coming to tea, are hers.',
  parts: ['白天的森林', '再摘一朵', '好遠的小屋', '一塊餅', '門口的樹'],
  endings: [
    { id: 'keeper', title: '守著茶樹的女孩|The Girl Who Keeps the Trees', hint: '月亮說：「你願意一直在這裡嗎？」|"Would you like to stay here for ever?" says the moon.', source: '瓜拉尼傳說，卡阿．雅麗的故事|the Guarani legend of Caá Yarí' },
    { id: 'village', title: '走回村子|Back to the Village', hint: '爸爸看著那個杯子，看了好久。|The father looks at the cup for a long time.', source: '瓜拉尼傳說，老人把茶帶回村子的版本|the Guarani versions where the old man takes the tea home' },
    { id: 'thanks', title: '不說謝謝|Don\'t Say Thank You', hint: '喝這種茶有一條奇怪的規矩。|There\'s one odd rule about drinking this tea.', source: '現在還有的喝茶規矩，故事是 Ariadne 接上去的|a custom that\'s still kept, with a story joined on by Ariadne' }
  ],
  script: `
# open
a|happy|今天桌上只有一個杯子。我不是忘記了。|There's only one cup on the table today. I haven't forgotten the other.
a|idle|今天的故事，是關於一種茶。等一下你就知道為什麼。|Today's story's about a kind of tea. You'll soon see why.
@nadir
g|surprised|一個杯子？！那我們要猜拳嗎？！|Only one?! Do we have to fight for it?!
a|happy|輪流喝。|We take turns.
g|happy|喔！那我可以先看你喝，確定不燙！|Oh! Then you can go first, and I'll know if it's hot!
@ahd
g|idle|（看了看杯子，把它推到 Ariadne 前面）|(looking at the cup, and pushing it over to Ariadne)
a|happy|你先。|You first.
g|idle|你先。|You first.
@vellamo
g|happy|關於茶的故事！！終於！！我等了好久！！|A story about tea!! At last!! I've been waiting for this!!
a|happy|這種茶你沒有喝過。|I don't think that you've ever tried this one.
g|surprised|世界上有我沒有喝過的茶？！快說在哪裡！|There's a tea that I haven't tried?! Where is it?!
@mizan
g|idle|一個杯子，兩個人。中間有一條路。|One cup, and two people. There's a road between them.
a|idle|什麼路？|What sort of road?
g|happy|杯子走的路。|The one that the cup takes.
@chandani
g|happy|我跟小黑也用同一個水桶喝水！|Blackie and I drink out of the same bucket!
a|nervous|你、你也用那個桶子？|Y-you drink out of that bucket?
g|happy|我先喝！然後換牠！|I go first! And then him!
@shirin
g|lovestruck|一個杯子……兩個人……這是愛情故事對不對！！|One cup… for two people… It's a love story, isn't it!!
a|nervous|不、不是那種。是一種比較寬的喜歡。|N-not that sort. It's a wider kind of love.
g|happy|寬的也可以！我不挑！|I'll take wide! I'm not fussy!

# recap
a|idle|前面我說快一點。|I'll go quickly over the first part.
s|forest
a|idle|月亮和雲扮成兩個女孩，在白天的森林裡玩，遇到一隻大貓。一位老人救了她們。|The moon and a cloud came down as two girls, to see the forest by day. They met a very big cat, and an old man saved them.
s|farmland
a|happy|老人跟太太、女兒住在好遠的地方。他們把最後一塊餅給了客人，說自己吃過了。|He lived with his wife and daughter, a long way from anyone. They gave their guests the last cake, and said that they'd already eaten.
a|happy|第二天，門口長出了茶樹。月亮說，這種茶要大家圍在一起，輪流喝同一杯。|The next day there were tea trees by the door. You drink this tea sitting in a ring, said the moon, and you share the one cup.
a|idle|女兒看了看爸爸，看了看媽媽，說：「可是我們只有三個人。」|The daughter looked at her father, and she looked at her mother. "But there are only three of us," she said.
@nadir
g|happy|我們有七個人！我數過了！可以借他們幾個！|There are seven of us! I've counted! We could lend them a few!
g|idle|後來呢？他們去找人了嗎？|What happened? Did they go and find somebody?
@ahd
g|idle|我記得。「我們吃過了。」|I remember. "We've already eaten."
g|happy|（把杯子推過來）說吧。|(pushing the cup over) Go on.
@vellamo
g|happy|我去問過所有賣茶的人！沒有一個聽過這種茶！|I've asked every tea seller I know! None of them has heard of it!
g|happy|所以我只能聽故事了！快說！|So I'll have to make do with the story! Go on!
@mizan
g|idle|三個人，圍不太成一個圓。|You can't make much of a ring with three.
g|happy|上次的月亮，後來晚上我有看她一眼。|I had a look at the moon, after last time.
@chandani
g|happy|那隻大貓後來有沒有吃飽？我一直在想牠！|Did the big cat get any dinner? I keep thinking about it!
a|happy|有，牠抓到一條魚。|It did. It caught a fish.
g|happy|好！那我可以聽了！|Good! Then I'm ready!
@shirin
g|sad|「我們吃過了」……我那天回去，抱著媽媽的信哭……|"We've already eaten…" I went home, and cried all over my mother's letters…
g|happy|好了，擦乾了！快說！|There, all dry! Go on!

# 1
s|sky-dusk
a|idle|月亮每天晚上都看著森林。在她的光底下，樹是灰的，花是灰的，小河是亮亮的灰。|Every night the moon looked down on the forest. In her light the trees were grey, and the flowers were grey, and the river was a shiny sort of grey.
a|happy|太陽常常跟她說：「你都不知道，白天多好看！」月亮聽了好多年，越聽越想看。|"You've no idea how lovely it is by day!" the sun used to tell her. She'd heard it for years. And the more she heard, the more she wanted to see.
a|idle|她只看過大家睡著的樣子。花睡著了，鳥睡著了，連蝴蝶都把翅膀收起來了。|She'd only ever seen everything asleep. The flowers were asleep, and the birds, and even the butterflies had folded their wings.
q|月亮最想看什麼？|What did the moon want to see most?
o|花的顏色|What colour the flowers are
a|surprised|花的顏色，對了！她看過每一朵花，可是從來不知道哪一朵是紅的，哪一朵是黃的。|What colour they are is right! She'd seen every one. But she'd never known which were red, and which were yellow.
o|太陽睡覺的地方|Where the sun sleeps
a|happy|太陽睡覺！她應該看過了。她起床的時候，太陽正好去睡。|Where the sun sleeps! I expect she knew. He goes to bed just as she gets up.
a|surprised|她想看花的顏色。她看過每一朵花，可是從來不知道哪一朵是紅的，哪一朵是黃的。|She wanted to know what colour the flowers are. She'd seen every one. But she'd never known which were red, and which were yellow.
o|有沒有人在看她|If anybody looks up at her
a|happy|有沒有人看她！晚上有好多人在看。她只是太遠了，聽不到大家說好美。|If anybody looks! Plenty of people do. She's just too far away to hear them say how pretty she is.
a|surprised|她想看花的顏色。她看過每一朵花，可是從來不知道哪一朵是紅的，哪一朵是黃的。|She wanted to know what colour the flowers are. She'd seen every one. But she'd never known which were red, and which were yellow.
q|end
r
a|idle|她有一位朋友，是傍晚的雲，粉紅色的，很會幫人遮東西。|She had a friend, a cloud, the pink sort that you see at sunset. She was very good at hiding things.
a|happy|雲說：「我幫你擋著，沒有人會發現你不見了。不對，我也要去！」|"I'll cover for you," said the cloud. "Nobody'll know that you're gone. No, wait. I'm coming, too!"
s|forest
a|happy|她們變成兩個女孩，赤著腳，踩在森林的地上。月亮摸了摸葉子，說：「原來這個叫綠色。」|They turned themselves into two girls, and stood barefoot in the forest. The moon touched a leaf. "So that's green," she said.
@nadir
g|surprised|對喔！！月光底下看不到顏色！！我在屋頂上也是，手套都分不出來哪一隻是藍的！|That's true!! You can't see colours by moonlight!! I never know which of my gloves is the blue one, up on the roof!
g|happy|她天天照著人家，自己卻看不清楚。好想帶她去看一次早市！|She shines on everybody, and she can't see it properly herself. I'd love to take her to the morning market!
@ahd
g|happy|「原來這個叫綠色。」|"So that's green."
g|idle|平常只在晚上出門的，白天出來一次，每樣都想看。|If you only ever go out at night, you look at everything when it's day.
@vellamo
g|happy|「我也要去」！！這種朋友最好了！！|"I'm coming, too!!" That's the best sort of friend!!
g|happy|本來說要幫忙把風，結果自己也跟來！我也是這樣，沒有一次把成功！|She's supposed to be keeping watch, and she comes along! I'm just the same, I've never once managed it!
@mizan
g|happy|灰色也很好看。她會看好多種灰色。|Grey's nice, too. She must know a great many greys.
g|idle|不過第一次看到綠色，我會想閉眼睛一下。太多了。|But I'd have to shut my eyes for a moment, the first time that I saw green. There's such a lot of it.
@chandani
g|happy|赤腳踩在森林裡！！最舒服了！！|Barefoot in the forest!! That's the best!!
g|happy|小心不要踩到蝸牛喔！我每次都先跟地上說一聲！|Mind the snails! I always tell the ground that I'm coming!
@shirin
g|happy|偷溜出去玩！！跟最好的朋友！！我聽到這裡就想去了！！|Sneaking out!! With your best friend!! I want to go with them!!
g|nervous|不過她們有想好什麼時候回家嗎？我每次都沒有想。|Have they thought about when to go home, though? I never do.

# 2
s|forest
a|happy|她們摘花，追蝴蝶，學猴子叫。月亮把每一種顏色都問了一遍名字。|They picked flowers, and chased butterflies, and called to the monkeys. The moon asked the name of every colour there was.
a|idle|太陽慢慢斜了。月亮說：「我們要回去了，不然今天晚上沒有月亮。」|The sun sank lower. "We've got to go," said the moon. "Or there won't be any moon tonight."
a|happy|雲說：「再一朵就好！那朵白的，再一朵！」|"Just one more!" said the cloud. "That white one! Just one!"
s|forest-dusk
a|nervous|就是這一朵太晚了。樹叢後面，有兩顆黃黃的眼睛。是一隻好大的貓，身上有一圈一圈的花紋。|And that one made them too late. In the bushes there were two yellow eyes. It was a very big cat, with rings all over its coat.
a|nervous|牠壓低身體，一步，一步，走過來了。|It crouched low. And one step at a time, it came towards them.
q|她們是月亮和雲，為什麼不飛走？|They're the moon and a cloud. Why didn't they fly away?
o|想要摸摸那隻貓|They wanted to stroke it
a|happy|摸摸牠！月亮第一次看到花紋的顏色，說不定真的有一點想。|Stroke it! It was the first time the moon had seen the colour of those rings. Perhaps she did want to, a little.
a|surprised|不過她們是嚇到忘記了。忘記自己會飛，也忘記自己是月亮，兩個人抱在一起發抖。|But they were so frightened that they forgot. They forgot that they could fly. She even forgot that she was the moon. They clung to each other, and shook.
o|花太多了，飛不動|They had too many flowers to carry
a|happy|花太多！把花丟掉就好了。可是她們連這個都沒有想到。|Too many flowers! They could have dropped them. But they didn't even think of that.
a|surprised|她們嚇到忘記了。忘記自己會飛，也忘記自己是月亮，兩個人抱在一起發抖。|They were so frightened that they forgot. They forgot that they could fly. She even forgot that she was the moon. They clung to each other, and shook.
o|嚇到忘記自己會飛|They were so scared that they forgot
a|surprised|忘記了，對了！忘記自己會飛，也忘記自己是月亮，兩個人抱在一起發抖。|Forgot is right! They forgot that they could fly. She even forgot that she was the moon. They clung to each other, and shook.
q|end
r
a|surprised|大貓跳起來了！咻的一聲，一支箭從牠耳朵旁邊飛過去，插在樹上。咻，又一支。大貓轉身跑掉了。|The big cat sprang! And with a hiss an arrow flew past its ear, and stuck in a tree. Hiss, came another. The cat turned, and ran.
a|happy|樹後面走出一位老人，手上拿著弓。他說：「你們兩個女孩，這麼晚了，怎麼還在外面？」|An old man stepped out from behind a tree, with a bow in his hand. "What are you two girls doing out here?" he said. "It's late."
a|nervous|書裡大貓被射中了。我讓牠跑掉。牠只是肚子餓。|In the book he hits it. I let it get away. It was only hungry.
@nadir
g|happy|「再一朵就好」！！我懂！！「再看一顆星星就好」，然後天就亮了！|"Just one more!!" I know that one!! "Just one more star," and then it's morning!
g|surprised|不過嚇到忘記自己是月亮，也太嚴重了！|But being so scared that you forget you're the moon! That's really bad!
@ahd
g|idle|嚇到的時候，會的東西都會不見。要練。|When you're scared, everything that you know goes. You've got to practise.
g|happy|第一支從耳朵旁邊過去。他是故意的。射得好。|The first went past its ear. He meant it to. That's good shooting.
@vellamo
g|nervous|我也有過！！在路上遇到狼，我忘記自己手上有棍子，拿著棍子大喊：「誰有棍子！」|I've done that!! I met a wolf on the road, and there I was with a stick in my hand, yelling, "Has anybody got a stick?!"
g|happy|狼好像也愣住了！然後就走了！|I think that it puzzled the wolf! It went away!
@mizan
g|idle|黃色的眼睛，是她那天看到的最後一種顏色。|Those yellow eyes were the last colour that she saw that day.
g|idle|一圈一圈的花紋，好像很多小小的月亮。牠可能認得她。|All those rings, like a lot of little moons. Perhaps it knew her.
@chandani
g|happy|你讓牠跑掉了！！謝謝你！！|You let it get away!! Thank you!!
g|happy|我現在決定，牠後來抓到一條魚！很大一條！|I've just decided that it caught a fish afterwards! A big one!
@shirin
g|nervous|我就說沒有想好什麼時候回家嘛！！|I knew that they hadn't thought about going home!!
g|lovestruck|不過最後那朵白花……如果沒有它，她們就不會遇到老人了……|But that last white flower… If it weren't for that, they'd never have met the old man…

# 3
s|forest-dusk
a|idle|老人帶她們走了好長一段路。月亮問：「村子還沒有到嗎？」|The old man led them a long way through the trees. "Aren't we at the village yet?" said the moon.
a|idle|他說：「我們不住村子。快到了，前面就是。」前面只有一間小小的屋子，一點火光。|"We don't live in the village," he said. "It's just ahead." And there was one small house, and one small light.
s|farmland-dusk
a|happy|門口站著一位老太太，還有一個女孩。女孩看到有客人，嘴巴張得好大，說不出話來。|An old woman stood at the door, and a girl. When the girl saw that they had visitors her mouth fell open, and she couldn't say a word.
a|surprised|媽媽小聲說：「她長這麼大，你們是第一個來家裡的客人。」|"She's never had a visitor before," said her mother quietly. "Not once in her life."
q|他們為什麼住得這麼遠？|Why did they live so far away?
o|怕女兒的好心被弄壞|So that nobody could spoil their daughter
a|surprised|怕被弄壞，對了。女孩心很軟，什麼都願意給別人。爸爸怕別人會傷她的心，就帶她搬走了。|That's right. The girl had a soft heart, and she'd give away anything she had. Her father was afraid that people would hurt her, so he took her away.
o|因為欠了村子的錢|Because they owed the village money
a|happy|欠錢！Shirin 會說，那要先談利息。他們沒有欠錢。|They owed money! Shirin would want to discuss the interest. No, they didn't.
a|surprised|是因為女孩心很軟，什麼都願意給別人。爸爸怕別人會傷她的心，就帶她搬走了。|It was because the girl had a soft heart, and she'd give away anything she had. Her father was afraid that people would hurt her, so he took her away.
o|村子裡太吵了|The village was too noisy
a|happy|太吵！森林裡的猴子比村子還吵。不是這個。|Too noisy! The monkeys are noisier than any village. No, it wasn't that.
a|surprised|是因為女孩心很軟，什麼都願意給別人。爸爸怕別人會傷她的心，就帶她搬走了。|It was because the girl had a soft heart, and she'd give away anything she had. Her father was afraid that people would hurt her, so he took her away.
q|end
r
a|idle|月亮沒有說什麼。她每天晚上都會看到這一點火光，一直以為是一顆掉下來的星星。|The moon said nothing. She saw that little light every night. She'd always thought it was a star that had fallen.
a|sad|我總會想到那個女孩。書裡只說她很美，很善良，沒有人問過她想不想住在那裡。|I always think about that girl. The book says that she was beautiful, and good. Nobody ever asks if she wanted to live there.
@nadir
g|sad|第一個客人……她一定有好多話，不知道要先說哪一句。|Her first visitors ever… She must have had so much to say that she didn't know where to begin.
g|idle|爸爸是怕她受傷。可是這樣她也不會有朋友了。這題兩邊都有道理，好煩。|Her father didn't want her to get hurt. But then she can't have any friends, either. They're both right, and I hate that.
@ahd
g|idle|我懂他。怕的時候，會想把人藏起來。|I understand him. When you're afraid for someone, you want to hide them.
g|idle|可是藏起來，她就不知道自己會不會跑了。|But if you hide her, she'll never find out that she can run.
@vellamo
g|nervous|從來沒有客人？！一個都沒有？！這對我來說是恐怖故事！|She'd never had a visitor?! Not one?! That's a horror story!
g|happy|幸好月亮來了！月亮耶！第一次就來這麼大的！|It's a good thing that the moon came! The moon! That's starting at the top!
@mizan
g|happy|一顆掉下來的星星。|A star that had fallen.
g|idle|她們互相看了好多年，都不知道對方是誰。|They'd looked at each other for years, and neither knew who the other was.
@chandani
g|happy|我知道那種表情！小驢子第一次看到別的驢子，也是嘴巴張開開的！|I know that face! A little donkey looks just like that when it meets another donkey!
g|idle|心很軟的話，會痛。可是痛完還是軟的，沒有壞掉啊。|If you've got a soft heart, it hurts. But afterwards it's still soft. It isn't spoiled.
@shirin
g|sad|好像把最漂亮的盤子收在櫃子裡，怕打破……|It's like putting your best plate away in a cupboard, so it won't get broken…
g|idle|可是盤子是要拿出來裝點心的啊。|But a plate's meant to have cake on it.

# 4
s|farmland-dusk
a|idle|老太太請客人坐下，走到後面去看罐子。罐子空空的，只剩一塊玉米餅。|The old woman asked them to sit down, and went to look in the jar at the back. It was empty, except for one maize cake.
a|happy|女兒坐在客人旁邊，偷偷看她們的頭髮，又看她們摘來的花，一句話都捨不得漏掉。|The girl sat down beside them. She stole a look at their hair, and at the flowers that they'd picked. She didn't want to miss a word.
a|idle|明天老人要走好遠去打獵，那是他的早餐。她站在那裡，想了一下。|The old man had a long way to go the next day, hunting. That was his breakfast. She stood there, and thought about it.
q|老太太怎麼端出這塊餅？|How did she serve that one cake?
o|「不好意思，家裡沒有東西吃」|"I'm sorry, we haven't got anything"
a|idle|這樣說也沒有錯。真的沒有什麼了。可是她做不到，客人的肚子剛剛叫了一聲。|That would have been all right. They really hadn't. But she couldn't do it. One of the girls' tummies had just rumbled.
a|surprised|她把餅切成兩半，放在兩個客人前面，說：「你們吃，我們已經吃過了。」|She cut it in two, and set it in front of the guests. "You have it," she said. "We've already eaten."
o|切成五塊，一人一口|She cut it in five, a bite for each
a|happy|一人一口，很公平！月亮後來聽到，也說這樣會比較好。可是老太太不是這樣做的。|A bite each. That's fair! The moon said later that she'd have liked it better. But it isn't what the old woman did.
a|surprised|她把餅切成兩半，放在兩個客人前面，說：「你們吃，我們已經吃過了。」|She cut it in two, and set it in front of the guests. "You have it," she said. "We've already eaten."
o|「你們吃，我們吃過了」|"You have it. We've already eaten"
a|surprised|吃過了，對了。她把餅切成兩半，全部給客人。老人和女兒點點頭，說：「對，好飽。」|Already eaten is right. She cut it in two, and gave them both halves. The old man and the girl nodded. "Yes," they said, "we're quite full."
q|end
r
a|sad|月亮咬了一口。好香。她抬起頭，看到女孩很快地把眼睛轉開，不看那塊餅。|The moon took a bite. It was delicious. She looked up, and saw the girl turn her eyes away, very quickly, from the cake.
a|idle|月亮什麼都沒有說，慢慢地，把餅吃完了，一點屑屑都沒有剩。|The moon said nothing. She ate it slowly, down to the last crumb.
a|happy|書上只說他們盡力招待客人。這一塊餅是我自己加的。|The book only says that they gave what they could. The cake's my own idea.
@nadir
g|sad|「好飽」……三個人一起說謊，說得好整齊……|"We're quite full…" All three of them told a lie, and they were all so good at it…
g|idle|姊，你以前也跟我說過「我不餓」。我長大才發現。|You used to tell me that you weren't hungry, sis. I only found out when I was older.
@ahd
g|sad|……嗯。|…Mm.
g|idle|「吃過了。」這句話，不能拆穿。她知道，還是吃完了。她做得對。|"We've eaten." You mustn't let on. She knew, and she ate it all anyway. That was the right thing to do.
@vellamo
g|sad|我在沙漠裡喝過別人最後一碗羊奶。她也說她喝過了。|Somebody gave me her last bowl of milk, once, out in the desert. She said that she'd had hers, too.
g|idle|我喝完才看到，她的碗是乾的。後來我每年都送茶磚去。|I'd finished it before I saw that her bowl was dry. I've sent her tea every year since.
@mizan
g|idle|她把眼睛轉開。那個比說話還清楚。|She turned her eyes away. That says it more clearly than words.
g|happy|一點屑屑都沒有剩。月亮也很會說話。|She ate it to the last crumb. The moon's good at saying things, too.
@chandani
g|sad|我也會說「我吃飽了」。小黑看我的時候。|I say, "I'm full," too. When Blackie's looking at me.
g|happy|可是牠每次都會留一口給我！牠不會說謊，牠會推過來！|But he always leaves me a bite! He can't tell lies, so he pushes it over!
@shirin
g|sad|不行……第一條手帕……我媽媽也都說「媽媽不愛吃這個」……|Oh no… There goes the first handkerchief… My mother always says, "I don't care for it, you have it…"
g|sad|我去年才發現，她最愛吃的就是那個……|I only found out last year that it's her favourite thing in the world…

# 5
s|sky-dusk
a|idle|客人走了。那天晚上，一家三口睡得特別熟。月亮回到天上，在小屋的上面，照得比平常都亮。|The guests left. That night the three of them slept more deeply than they ever had. The moon was back in the sky, and she shone on that little house more brightly than anywhere.
a|happy|她在門口撒了一把淡藍色的種子。雲輕輕地下了一場雨，輕到沒有吵醒任何人。|She scattered a handful of pale blue seeds by the door. And the cloud rained on them, so softly that it didn't wake anybody.
s|farmland
a|surprised|早上，門口長出了好多小樹，葉子深綠色，開著白白的花。昨天的客人站在樹中間，一個人亮亮的。|In the morning there were little trees by the door, with dark green leaves and white flowers. One of the guests was standing among them, and she was shining.
a|happy|她說：「葉子烤一烤，磨碎，加熱水。第一口有點苦，後面會越來越好喝。」|"Toast the leaves, and grind them," she said, "and pour on hot water. It's bitter at first. And then it gets better and better."
a|idle|她拿出一個葫蘆做的杯子，和一根細細的吸管。|And she held out a cup made from a gourd, and a thin little straw.
q|這種茶要怎麼喝？|How do you drink this tea?
o|自己一個人，安靜地喝|By yourself, in peace and quiet
a|happy|一個人安靜地喝，也很舒服。可是月亮想送的，不是這個。|That's nice, too. But it isn't what the moon wanted to give them.
a|surprised|大家圍成一圈，只用這一個杯子。一個人喝完，倒滿，再傳給下一個人。|You all sit in a ring, and there's only the one cup. When one of you's finished, you fill it up, and pass it to the next.
o|圍成一圈，輪流喝同一杯|In a ring, sharing one cup
a|surprised|輪流喝同一杯，對了！一個人喝完，倒滿，再傳給下一個人。所以今天只有一個杯子。|Sharing one cup is right! When one of you's finished, you fill it up, and pass it to the next. And that's why there's only one cup today.
o|一口氣喝光，比誰快|All in one go, as a race
a|happy|比快！會燙到舌頭喔。月亮大概會嚇一跳。|A race! You'd burn your tongue. I think that she'd have been rather shocked.
a|surprised|大家圍成一圈，只用這一個杯子。一個人喝完，倒滿，再傳給下一個人。|You all sit in a ring, and there's only the one cup. When one of you's finished, you fill it up, and pass it to the next.
q|end
r
a|idle|女兒看了看爸爸，看了看媽媽，說：「可是我們只有三個人。」|The daughter looked at her father, and she looked at her mother. "But there are only three of us," she said.
@nadir
g|happy|原來如此！！一個杯子的茶！！（把杯子傳回來）換你！！|So that's it!! It's a tea with only one cup!! (passing it back) Your turn!!
g|idle|這種茶只有三個人喝，很快就輪完了。太快輪到自己，就沒有時間聽別人說話。|With only three it comes round too fast. You wouldn't have time to listen to anybody.
@ahd
g|idle|她沒有直接說「你們要去找人」。她送一個杯子。|She didn't tell them to go and find people. She gave them a cup.
g|happy|（喝了一口，倒滿，推過去）你的。|(taking a sip, filling it up, and pushing it over) Yours.
@vellamo
g|happy|這個禮物太聰明了！！不能一個人用！！逼你請客！！|What a clever present!! You can't use it by yourself!! You've got to invite people!!
g|happy|我以後送禮都要這樣送！送半副棋！|I'm going to do that from now on! I'll give people half a chess set!
@mizan
g|happy|杯子走一圈，就畫了一個圓。|When the cup goes round, it draws a circle.
g|idle|三個人，畫出來是三角形。|With three, it comes out as a triangle.
@chandani
g|happy|我可以去！！我可以當第四個！！|I could go!! I could be the fourth!!
g|happy|小黑當第五個！不過牠會把整個杯子吃掉！|And Blackie could be the fifth! But he'd eat the cup!
@shirin
g|sad|「可是我們只有三個人」……她說得好小聲對不對……|"But there are only three of us…" She said it very quietly, didn't she…
g|happy|多一個人就要多一句話！月亮你好會！|You need more people, so you've got to talk to them! Oh, moon, you're good!

# fork
a|idle|三個人看著那一個杯子。茶還是熱的。|The three of them looked at that one cup. The tea was still hot.
a|happy|後來怎麼樣，有三種說法。你選。|There are three ways to go on from there. You choose.

# end keeper
s|farmland
a|idle|月亮彎下來，看著女兒，問：「這些樹需要有人照顧。你願意一直在這裡嗎？」|The moon bent down to look at the girl. "These trees need somebody to look after them," she said. "Would you like to stay here for ever?"
a|surprised|女兒想了想，說：「如果我在這裡，會有人來嗎？」月亮說：「會。想喝茶的人，都會來。」|The girl thought about it. "If I'm here, will people come?" she said. "Yes," said the moon. "Everybody who wants tea."
a|happy|女兒說好。從那天起，她就不會老了，心也一直是軟的。|So the girl said yes. And from that day on she never grew old, and her heart stayed soft.
a|idle|茶樹越長越多，多到變成一座森林。真的有人來了，一個，兩個，後來是好幾百個。|There were more and more trees, till they'd turned into a forest. And people did come. First there was one, and then two, and in the end there were hundreds.
s|forest
a|happy|採茶的人都說，樹中間有時候會看到一個女孩。你好好對茶樹，下午背的葉子就會變得比較輕。|The tea pickers say that sometimes you'll see a girl among the trees. If you're good to them, then in the afternoon your load of leaves feels lighter.
a|idle|「會有人來嗎？」那一句，是我自己加的。書裡沒有人問她，月亮就直接給了。|"Will people come?" is mine. In the book nobody asks her. The moon just gives it to her.
@after
a|sad|後來爸爸媽媽老了，走了。書上說，她把他們好好地埋在茶樹下面，才不見的。|In time her parents grew old, and died. The book says that she buried them under the trees, and only then did she disappear.
a|idle|「永遠」是一個好大的禮物。我想了好久，不知道收到的人會不會累。|"For ever" is a very big present. I've wondered and wondered if it makes you tired.
@nadir
g|idle|永遠耶。她會認識好多人，然後好多人會走掉。|For ever. She'll get to know so many people, and so many of them will go.
a|sad|嗯。|Mm.
g|idle|可是她本來一個都不認識。這樣算起來……還是比較多？|But she didn't know anybody before. So if you add it up… it still comes out higher?
a|surprised|你在用加法。|You're adding it up.
g|happy|對！走掉的人不用減！認識過就是認識過，留在總數裡！|Yes! You don't subtract the ones who go! If you've met them, you've met them, and they stay in the total!
g|nervous|……姊，我這樣算對嗎？|…Is that right, sis?
a|happy|對。我也要這樣算。|Yes. I'm going to do it like that, too.
@ahd
g|idle|她先問了：「會有人來嗎？」|She asked first. "Will people come?"
a|happy|那句是我加的。|I put that in.
g|idle|嗯。所以是她自己答應的。不是被放在那裡。|Mm. So she agreed to it. She wasn't just put there.
g|idle|守一個地方，不會累。如果有人會來。|It isn't tiring, looking after a place. Not if somebody comes.
a|idle|如果沒有人來呢？|And if nobody does?
g|happy|那就去接。……不過你這裡，都有人來。|Then you go and fetch them. …But they always come here.
@vellamo
g|happy|葉子會變輕！！這個老闆太好了！！我要去她那裡上班！！|The load gets lighter!! What a boss!! I want to work for her!!
a|happy|你要先好好對茶樹。|You'd have to be good to the trees.
g|idle|我喝了一輩子的茶，沒有想過樹旁邊站著誰。採的人，烤的人，包起來的人。|I've drunk tea all my life, and I've never thought about who's standing by the tree. There's whoever picked it, and toasted it, and wrapped it up.
g|happy|下次買茶磚，我要問：「是誰採的？」|Next time I buy a brick of tea, I'm going to ask. "Who picked this?"
a|happy|他們會嚇一跳。|They'll be surprised.
g|happy|然後會跟我聊一個下午！我就知道好多事了！|And then they'll talk to me all afternoon! Think what I'll find out!
@mizan
g|idle|樹中間有時候會看到一個女孩。|Sometimes you'll see a girl among the trees.
a|idle|你覺得她真的在嗎？|Do you think that she's really there?
g|idle|葉子變輕，就是在。不用看到。|If the leaves feel lighter, she's there. You needn't see her.
g|happy|她住在好多人的中間，可是沒有人一直看她。那樣很舒服。|She lives in the middle of all those people, and nobody stares. It must be very comfortable.
a|surprised|……你說的好像你自己。|…That sounds like you.
g|happy|嗯。我會想跟她做鄰居。我們可以不說話，坐一個下午。|Mm. I'd like to live next door. We could sit all afternoon, and not say a thing.
@chandani
g|happy|好多人來了！！她不用一個人了！！|Lots of people came!! She isn't alone any more!!
a|happy|嗯。一個，兩個，好幾百個。|Mm. One, and two, and hundreds.
g|idle|爸爸媽媽在茶樹下面。那她每天都可以去旁邊坐。|Her mother and father are under the trees. So she can go and sit beside them every day.
a|sad|……就像你的樹。|…Like your tree.
g|happy|對！我都會跟樹說今天發生什麼事！它的葉子會動一下，就是有聽到！|Yes! I tell the tree what's happened every day! And its leaves move a bit. That means that it heard!
a|happy|那她一定也有好多話，可以跟爸爸媽媽說。|Then she must have had plenty to tell hers.
@shirin
g|sad|永遠都不會老，心永遠是軟的……那她會一直哭吧……|She'll never grow old, and her heart will always be soft… She must be crying all the time…
a|happy|跟你一樣。|Like you.
g|happy|那我就放心了！我哭這麼久，也還是很快樂啊！|Oh, then she's fine! I've been crying for years, and I'm perfectly happy!
g|idle|而且葉子變輕那個，好像我們錢莊的阿姨。你心情不好那天，桌上就會多一顆糖。|And when the leaves get lighter, that's just like our cleaning lady. On your bad days, there's a sweet on your desk.
a|surprised|你有看到是她放的嗎？|Have you ever seen her do it?
g|happy|沒有！可是我知道！就像採茶的人知道一樣！|No! But I know! The same way that the tea pickers do!

# end village
s|farmland
a|idle|爸爸看著那個杯子，看了好久。茶都不冒煙了。|The father looked at the cup for a long time. The tea had stopped steaming.
a|idle|他說：「我帶你們搬走，是怕有人傷你的心。」女兒說：「我知道。」|"I brought you here so that nobody could hurt you," he said. "I know," said his daughter.
a|surprised|她又說：「可是昨天晚上有客人來，是我最高興的一天。」|"But last night, when we had visitors," she said, "was the happiest day of my life."
s|caravan-road
a|idle|爸爸站起來，把茶葉裝進袋子裡。三個人走了兩天，走回以前的村子。越近，他走得越慢。|He got to his feet, and filled a bag with tea leaves. The three of them walked for two days, back to their old village. The nearer they got, the slower he went.
s|farmland-dusk
a|nervous|村子裡的人都看著他們。沒有人說話。爸爸在地上坐下來，生火，泡茶，自己先喝了第一口。最苦的那一口。|Everyone in the village stared. Nobody spoke. He sat down on the ground, and lit a fire, and made the tea. And he drank the first cup himself. That's the bitterest one.
a|happy|然後他倒滿，用兩隻手，遞給旁邊的人。那個人看了看他，坐下來，接過去了。|Then he filled it up, and held it out with both hands to the man beside him. The man looked at him. And then he sat down, and took it.
a|happy|杯子走了一圈又一圈。圈圈越來越大，大到女兒要用喊的，才能跟對面的人說話。|Round and round it went. The ring grew bigger and bigger, till the girl had to shout to talk to the people on the other side.
@after
a|idle|第一杯最苦，所以泡茶的人要自己先喝，這是真的，現在還是這樣。|The first cup's the bitterest, and so whoever makes the tea has to drink it. That's quite true. They still do.
a|happy|爸爸越走越慢，是我自己加的。帶人回去很難。帶自己回去更難。|I made up the part where he walks slower and slower. It's hard to take somebody back. It's harder still to take yourself.
@nadir
g|happy|泡茶的人喝最苦的！！（看著杯子）……等一下，你今天先喝了！！|Whoever makes it drinks the bitter one!! (looking at the cup) …Wait. You went first today!!
a|happy|嗯。|Mm.
g|surprised|你不是在試燙不燙！你是把苦的喝掉了！|You weren't checking if it was hot! You were drinking the bitter one!
a|nervous|都、都有。|It was b-both.
g|idle|爸爸也是這樣。以前是把苦的藏起來，不讓女兒知道。後來是自己先喝掉。|That's what her father did. He used to hide the bitter part, so that she wouldn't know. And then he learned to drink it first.
g|happy|明天我泡！第一杯給我！我不怕苦！……不怕一點點！|I'll make it tomorrow! And I get the first cup! I don't mind bitter! …Not if it's only a bit!
@ahd
g|happy|越近，走得越慢。|The nearer they got, the slower he went.
a|idle|你也會嗎？|Do you do that?
g|idle|嗯。你家門口那條街，我以前要走好久。|Mm. That street outside your door. It used to take me ages.
a|surprised|……我都不知道。|…I never knew.
g|idle|不知道裡面會怎麼樣。所以慢慢走。|I didn't know what it would be like inside. So I took my time.
g|happy|現在不用了。現在走很快，因為茶會冷。|I don't now. I walk fast, or the tea gets cold.
@vellamo
g|happy|不說話！坐下來！泡茶！遞過去！！這招太厲害了！！|He doesn't say a word! He sits down! He makes tea! And he holds it out!! What a move!!
a|happy|不是招啦。|It isn't a move.
g|idle|我知道。就是因為不是，才厲害。他用兩隻手拿。兩隻手都拿著杯子，就沒有手拿別的了。|I know. That's why it works. He used both hands. If you've got a cup in both hands, you can't be holding anything else.
g|idle|我有一個吵架吵了兩年的朋友……下次經過，我也帶一個杯子去。只帶一個。|There's a friend that I've not been speaking to for two years… Next time I'm passing, I'll take a cup. Just the one.
a|happy|要告訴我後來怎麼樣。|You'll have to tell me what happens.
g|happy|當然！如果他潑我，我也告訴你！|Of course! I'll tell you even if he throws it at me!
@mizan
g|happy|三角形，變成圓了。|The triangle's turned into a circle.
a|happy|而且越來越大。|And it kept on growing.
g|idle|很大的圓，中間會空空的。大家都看得到那個空的地方，火在那裡。|When a circle's very big, there's a big space in the middle. They can all see it. That's where the fire is.
a|idle|你想坐在哪裡？|Where would you like to sit?
g|idle|火的對面。可以看到每一張臉，亮一下，暗一下。|Across from the fire. Then I could see all their faces go bright, and dark.
g|happy|杯子來了，我就喝。喝完，就再傳出去。那樣不會太近，也不會太遠。|When the cup came I'd drink. And then I'd pass it on. It's not too near, and it's not too far.
@chandani
g|happy|好大的圈圈！！要用喊的！！我最會喊了！！|What a big ring!! You've got to shout!! I'm good at that!!
a|happy|女兒也很會喊，她只是沒有喊過。|So was she. She'd just never had the chance.
g|happy|「最高興的一天」！因為有客人！我每天都有客人，我每天都是最高興的一天！|"The happiest day of my life!" It was because she had visitors! I have visitors every day, so every day's my happiest!
g|idle|爸爸好勇敢。他是怕怕的那個，可是他走在最前面。|Her father was brave. He was the scared one, and he went in front.
a|happy|嗯。他喝了最苦的。|Yes. And he drank the bitter one.
g|happy|那要給他吃一顆糖！第二杯以前！|Then he ought to have a sweet! Before the second cup!
@shirin
g|sad|「是我最高興的一天」……爸爸聽到這句，心都碎了吧……|"The happiest day of my life…" It must have broken her father's heart…
a|idle|可是他站起來了。|But he got up.
g|idle|對……心碎了，還去裝茶葉……|Yes… His heart was broken, and he went and packed the tea…
g|idle|我當初說要來城裡上班，我爸爸也看著我看了好久。然後他去幫我修行李箱的帶子。|When I said that I was going to work in the city, my father looked at me for a long time, too. And then he went and mended the strap on my case.
a|happy|那條帶子還在嗎？|Is it still there?
g|happy|還在！很醜！比箱子還牢！|It is! It's hideous! It's stronger than the case!

# end thanks
s|farmland
a|happy|月亮說：「還有一條規矩。喝完把杯子還回去的時候，不可以說謝謝。」|"There's one more rule," said the moon. "When you give the cup back, you mustn't say thank you."
a|surprised|女兒說：「不說謝謝，不是很沒有禮貌嗎？」月亮笑了，說：「說謝謝，意思就是：我夠了，不用再倒給我了。」|"But isn't that rude?" said the girl. The moon laughed. "If you say thank you," she said, "it means that you've had enough, and you don't want any more."
a|happy|「不說，杯子就會再回來。你就可以再坐久一點。」|"If you don't, the cup comes round again. And you can stay a little longer."
s|farmland-dusk
a|idle|後來慢慢有人路過。採果子的人，迷路的人，都坐下來喝一杯。沒有人說謝謝，所以大家都坐到好晚。|And bit by bit, people began to come by. Fruit pickers, and people who'd lost their way, they all sat down for a cup. Nobody said thank you, and so they all stayed very late.
a|surprised|每個月有一天，天上看不到月亮。那天晚上，圈圈裡就會多一個女孩，赤著腳，喝得好慢。|One night in every month, there's no moon in the sky. And on that night there'd be one more girl in the ring, barefoot, drinking very slowly.
a|happy|沒有人問她是誰。女兒只是把杯子倒滿，遞給她。她每次都沒有說謝謝。|Nobody asked who she was. The daughter just filled the cup, and handed it to her. And she never once said thank you.
@after
a|happy|不說謝謝是真的規矩，現在還有。月亮來喝茶，是我自己加的：沒有月亮的晚上，她總要去什麼地方。|The rule about thank you is real. They still keep it. The moon coming to tea is mine. She's got to go somewhere, on the nights when we can't see her.
a|idle|粉紅色的雲有時候也來。她每次都說：「再一杯就好！」|The pink cloud came, too, sometimes. "Just one more cup!" she always said.
@nadir
g|surprised|不說謝謝才是有禮貌！！規則反過來了！！|So it's polite not to say it!! It's the wrong way round!!
g|happy|而且新月的時候看不到月亮，是因為她去喝茶！！我要把這個寫進天文學報告！！|And you can't see the new moon because she's gone to tea!! I'm putting that in my astronomy report!!
a|nervous|講、講師會打叉叉。|Your l-lecturer will put a cross on it.
g|happy|沒關係！他又沒有跟月亮喝過茶！|I don't care! He's never been to tea with the moon!
g|idle|（把杯子還回來，張開嘴巴，又趕快閉起來）|(handing back the cup, and opening his mouth, and quickly shutting it again)
a|happy|（把杯子倒滿，推過去）|(filling it up, and pushing it over)
@ahd
g|idle|（把杯子放回桌上，看著它）|(putting the cup back on the table, and looking at it)
a|idle|你、你每次走的時候，都會說謝謝。|You always say th-thank you when you go.
g|surprised|……嗯。|…Mm.
g|idle|不是夠了的意思。|I didn't mean that I'd had enough.
a|happy|我知道。|I know.
g|idle|以後不說了。|I won't say it any more.
g|happy|（拿起外套，又放下，把杯子推過來）再一杯。|(picking up her coat, and putting it down again, and pushing the cup over) One more.
@vellamo
g|happy|這條規矩太適合我了！！我本來就常常忘記說！！|I love this rule!! I always forget to say it anyway!!
a|happy|你忘記說，是因為你還在說別的。|That's because you're still talking.
g|happy|對！所以我一直是在說「再倒一杯」！我是最有禮貌的人！|Exactly! So all this time I've been saying, "Pour me another!" I'm the politest person there is!
g|idle|……不過出遠門的前一天，我是不是應該說一聲？|…But on the night before I go away, ought I to say it?
a|idle|不要。|No, don't.
g|happy|好。那我就不說。這樣杯子會等我回來。|All right. I won't. Then the cup'll be waiting when I get back.
@mizan
g|happy|沒有月亮的晚上，她在喝茶。|On the nights without a moon, she's having tea.
a|happy|嗯。|Mm.
g|idle|我以前以為那天是空的。原來是有約。|I used to think that those nights were empty. She only had somewhere to be.
g|idle|她在圈圈裡，不會發光。只是一個喝茶的人。她一定很喜歡那樣。|She doesn't shine, in that ring. She's only somebody drinking tea. I expect that she likes that very much.
a|surprised|……你有時候也是這樣嗎？|…Do you feel like that, sometimes?
g|happy|（把杯子傳過去，沒有說謝謝）|(passing the cup, and not saying thank you)
@chandani
g|surprised|啊！！我剛剛說了兩次謝謝！！不算不算！！我還要喝！！|Oh!! I've said thank you twice!! It doesn't count!! I want some more!!
a|happy|不算。給你。|It doesn't count. Here.
g|happy|謝——！（用手把嘴巴捏起來）|Tha—! (pinching her mouth shut)
g|happy|小黑從來沒有跟我說過謝謝！原來牠是在說：「明天還要！」|Blackie's never said thank you to me! So he's been saying, "I'll want some tomorrow, too!"
a|happy|他每天都在說。|He says it every day.
g|happy|我也每天都在說！我說：「好！」|And I say it back! I say, "All right!"
@shirin
g|sad|不說謝謝，就可以再坐久一點……|If you don't say it, you can stay a little longer…
g|sad|我每次寫信給媽媽，最後都寫「謝謝媽媽」。她會不會以為我夠了，不用了……|I always end my letters to my mother with, "Thank you, Mum." What if she thinks that I've had enough, and don't want any more…
a|happy|她那裡沒有這條規矩。|They haven't got that rule where she lives.
g|happy|那我這次改寫：「媽媽，我還要。」|Then this time I'm going to write, "Mum, I want some more."
a|happy|她會寄好多東西來。|She'll send you such a parcel.
g|happy|對！！然後我都拿來這裡！！我們圍一圈吃！！|Yes!! And I'll bring it all here!! And we'll sit in a ring, and eat it!!
`
});
