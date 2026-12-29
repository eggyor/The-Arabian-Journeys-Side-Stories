/* 〈過河〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   難題故事,輕鬆的一篇。前面猜三個人怎麼過河,最後選誰最厲害。三個結尾看的是同一件事:他們走了以後,河上留下什麼。 */
TEA.stories.push({
  id: 'three-crossings',
  title: '過河|Three Ways Over a River',
  blurb: '河好寬，沒有橋，也沒有船。三個年輕人，一個帶劍，一個帶布，一個帶弓。猜猜看他們怎麼過去？|The river\'s wide. There\'s no bridge, and no boat. Of three young men, one has a sword, one has a roll of cloth, and one has a bow. Can you guess how they get across?',
  region: 'africa', place: '塞內加爾|Senegal',
  origin: '西非沃洛夫人的難題故事。原本好短，只說三個人各用什麼辦法過了河，然後就問大家：誰最厲害？沒有答案，聽的人自己去爭。|A dilemma tale of the Wolof people of West Africa. It\'s very short. It tells how three young men crossed a river, each in his own way, and then it asks the listeners: which of them was the cleverest?',
  history: '「誰最厲害」的故事，西非到處都有。有的比箭法，有的比爬樹，有的比誰最會數種子，一個比一個誇張，大人小孩都愛聽。河邊的老婆婆，還有他們走了以後的事，是 Ariadne 自己加的。|West Africa is full of tales about who\'s the best. They shoot, and they climb, and they count seeds, and each boast is wilder than the last. Everyone loves them. The old woman by the river is Ariadne\'s own addition, and so is what happens after the three have gone.',
  parts: ['河邊', '劍', '布', '弓', '對岸'],
  endings: [
    { id: 'sword', title: '用劍的|The One With the Sword', hint: '一下子就過去了。|He was over in no time.', source: '西非沃洛夫人的難題故事，結尾是 Ariadne 加的|a Wolof dilemma tale, with an ending by Ariadne' },
    { id: 'cloth', title: '用布的|The One With the Cloth', hint: '過去以後，還可以收起來。|And he could roll it up again.', source: '西非沃洛夫人的難題故事，結尾是 Ariadne 加的|a Wolof dilemma tale, with an ending by Ariadne' },
    { id: 'bow', title: '用弓的|The One With the Bow', hint: '他做得最慢，手也最酸。|He took the longest, and his arms ached.', source: '西非沃洛夫人的難題故事，結尾是 Ariadne 加的|a Wolof dilemma tale, with an ending by Ariadne' }
  ],
  script: `
# open
a|happy|今天的故事好輕鬆。三個愛比賽的人，要過一條河。|It's a light one today. Three boastful young men have to cross a river.
a|happy|他們一個比一個誇張。你猜猜看，他們怎麼過去。|Each of them's more outrageous than the last. See if you can guess how they do it.
@nadir
g|happy|過河問題！我最會了！有沒有狼跟羊？！|A river-crossing problem! I love those! Is there a wolf and a goat?!
a|happy|沒有。只有三個年輕人。|No. Only three young men.
g|surprised|那他們會互相吃掉嗎？|Do they eat each other?
@ahd
g|idle|過河。走橋。|Crossing a river. Take the bridge.
a|happy|沒有橋。|There isn't one.
g|idle|……我不會游泳。那我不過去。|…I can't swim. Then I'm staying here.
@vellamo
g|happy|愛比賽的人！三個！這個一定好笑！|Show-offs! Three of them! This is bound to be funny!
a|happy|你會幫誰加油？|Who will you cheer for?
g|happy|幫最誇張的那個！|Whoever overdoes it the most!
@mizan
g|happy|河是一條線。過河是另一條線，穿過去。|A river's a line. Crossing it is another line, that goes through.
a|happy|今天有三種穿法。|There are three ways through today.
g|surprised|三種？我只想到一種。|Three? I can only think of one.
@chandani
g|happy|過河！我會！抓住驢子的尾巴！|I know how! You hold on to a donkey's tail!
a|happy|他們沒有帶驢子。|They haven't got a donkey.
g|surprised|那要怎麼過？！|Then how do they get over?!
@shirin
g|happy|三個年輕人！帥嗎？！|Three young men! Are they handsome?!
a|nervous|故事沒有說。|The story doesn't say.
g|happy|那我就當作都很帥！|Then I'll say that they all are!

# recap
a|idle|前面我說快一點。|I'll go quickly over the first part.
s|shoreline
a|idle|三個年輕人要過一條好寬的河。沒有橋，也沒有船。|Three young men wanted to cross a very wide river. There was no bridge, and no boat.
a|happy|第一個用劍把水切開。第二個把布鋪在水上。|The first cut the water open with his sword. The second laid his cloth across it.
a|happy|第三個射箭，一支接一支，連成一座橋。|The third shot arrow after arrow, till they made a bridge.
a|idle|到了對岸，三個人吵了起來：到底誰最厲害？|On the far side they began to quarrel. Which of them was the best?
@nadir
g|happy|我後來算過了！那座箭的橋，要射一千支以上！|I worked it out! He'd need more than a thousand arrows for that bridge!
g|idle|所以他的箭筒一定有問題。說吧。|So there's something odd about his quiver. Go on.
@ahd
g|idle|我回去以後，有想過怎麼過河。|I did think about how I'd cross, when I got home.
g|idle|還是等橋蓋好。說吧。|I'd still wait for a bridge. Go on.
@vellamo
g|happy|我拿一匹布去河邊試了！|I took a roll of cloth down to the river, and tried it!
g|nervous|……布沒了。說吧。|…I haven't got it any more. Go on.
@mizan
g|happy|切開，鋪上，接起來。三種我都畫了。|Cut it, cover it, join it. I've drawn all three.
g|idle|老婆婆也畫了。說吧。|I drew the old woman, too. Go on.
@chandani
g|happy|我記得！三個人都好厲害！|I remember! They were all so good!
g|idle|可是都沒有驢子厲害。說吧！|But not as good as a donkey. Go on!
@shirin
g|happy|今天換誰當第一名？！|Who's going to win today?!
g|happy|我手帕沒帶，因為這個不會哭！快說！|I didn't bring a handkerchief, because nobody cries in this one! Go on!

# 1
s|shoreline
a|idle|從前有一條大河，寬得看不清楚對面。|Once there was a great river, so wide that you could hardly see the other side.
a|happy|有一天，三個年輕人在河邊遇到了。|One day three young men met on the bank.
a|happy|一個揹著劍，一個揹著一匹布，一個揹著弓。|One had a sword, and one had a roll of cloth, and one had a bow.
a|happy|用劍的說：「我是我們村子最厲害的。」用布的說：「我也是。」|"I'm the best man in my village," said the one with the sword. "So am I," said the one with the cloth.
a|happy|用弓的說：「我是我們那三個村子最厲害的。」|"I'm the best in three villages," said the one with the bow.
a|idle|河邊坐著一個老婆婆，帶著一籃魚。她也在等著過河。|An old woman was sitting there, with a basket of fish. She was waiting to get across, too.
a|happy|這個老婆婆是我自己加的。總要有人看他們比賽。|I put the old woman in myself. Somebody's got to be watching.
a|idle|他們問她：「這裡有船嗎？」她說：「明天早上才有。」|"Is there a boat?" they asked her. "Not till tomorrow morning," she said.
q|三個人說了什麼？|What did the three of them say?
o|「那就等明天」|"We'll wait till tomorrow, then"
a|happy|「等明天」！要是他們這麼聽話，就沒有今天的故事了。|"Wait till tomorrow!" If they were that sensible, there'd be no story.
a|surprised|他們三個一起說：「我們誰需要船啊！」下巴都抬得好高。|"Who needs a boat!" they all said together, with their chins in the air.
o|「我們誰需要船啊」|"Who needs a boat"
a|surprised|「誰需要船啊」！對了，三個人一起說的，下巴都抬得好高。|"Who needs a boat!" That's right. They all said it together, with their chins in the air.
o|「婆婆，我揹你過去」|"Let me carry you over, Grandmother"
a|happy|「我揹你」！好乖。可惜他們三個，那時候都沒有想到。|"Let me carry you!" That's kind. I'm afraid that it didn't occur to any of them.
a|surprised|他們三個一起說：「我們誰需要船啊！」下巴都抬得好高。|"Who needs a boat!" they all said together, with their chins in the air.
q|end
r
@nadir
g|surprised|「三個村子」最厲害！這個樣本比較大！|The best in three villages! That's a bigger sample!
g|idle|不過沒有人驗證過。都是自己說的。|Nobody's checked, though. They're just saying so.
@ahd
g|headache|三個都很吵。|They're all so loud.
g|idle|老婆婆說明天有船。這是今天唯一有用的話。|She says that there's a boat tomorrow. That's the only useful thing anyone's said.
@vellamo
g|happy|哈哈！「我是我們三個村子的」！每次都有人這樣加碼！|Ha! "Three villages!" There's always one who raises the bid!
g|happy|我喜歡老婆婆！她就是買票進來看戲的！|I like the old woman! She's got the best seat in the house!
@mizan
g|idle|一條直的，一捲圓的，一個彎的。劍，布，弓。|One straight, one rolled up, one curved. A sword, a cloth, a bow.
g|happy|三種形狀，一條河。|Three shapes, and one river.
@chandani
g|happy|有魚！老婆婆的魚會不會臭掉？|Fish! Won't her fish go bad?
g|nervous|明天才有船耶……|There isn't a boat till tomorrow…
@shirin
g|happy|三個下巴都抬得好高！好可愛！|With their chins in the air! How sweet!
g|idle|可是沒有一個問老婆婆要不要幫忙。扣分。|But not one of them offered to help her. Minus a point.

# 2
s|shoreline
a|idle|用劍的第一個站出來。他說：「你們看好了！」|The one with the sword stepped up first. "Watch this!" he said.
a|happy|他慢慢拔出劍。太陽照在上面，大家都瞇起眼睛。|Slowly he drew it. It flashed so brightly in the sun that they all had to squint.
a|idle|他走到水邊，深深吸了一口氣，把劍舉得好高。|He walked down to the water, took a deep breath, and raised it high above his head.
a|happy|老婆婆把魚籃往後挪了一點。|The old woman moved her basket back a little.
a|sad|我總會想到水裡的魚。牠們那天，本來過得好好的。|I always think of the fish in the river. It had been such an ordinary day for them.
a|surprised|劍砍下去了。唰——！|Down came the sword. Swish—!
q|發生什麼事？|What happened?
o|河水分成兩邊|The river split in two
a|surprised|分成兩邊，對了！中間露出一條乾乾的路。|In two is right! There was a dry path right down the middle.
o|劍卡在河底的石頭上|The sword stuck in a rock
a|happy|卡在石頭上！老婆婆也覺得會這樣，所以才把魚籃挪開。|Stuck in a rock! That's what the old woman expected, too. That's why she'd moved her basket.
a|surprised|那一劍下去，河水分成兩邊，中間露出一條乾乾的路。|With that one stroke, the river split in two. There was a dry path right down the middle.
o|他自己掉進水裡|He fell in
a|happy|掉進水裡！我每次都希望是這個。可惜，他真的有兩下子。|He fell in! I always hope for that. But he really was rather good.
a|surprised|那一劍下去，河水分成兩邊，中間露出一條乾乾的路。|With that one stroke, the river split in two. There was a dry path right down the middle.
q|end
@nadir
g|surprised|劍砍水？！水沒有形狀，砍了會合起來啊！|You can't cut water! It hasn't got a shape, so it just closes up again!
g|idle|除非他砍得比水合起來還快……|Unless he cuts faster than it closes…
@ahd
g|idle|舉太高了。中間都是空的。|He's holding it too high. He's wide open.
g|headache|不過砍的是河。河不會還手。|But it's a river. I suppose it won't hit back.
@vellamo
g|happy|拔劍還要等太陽！這個人練過！|He waited for the sun to draw it! He's practised that!
g|happy|婆婆挪魚籃那一下，比劍還好看！|And the old lady moving her fish! That's even better than the sword!
@mizan
g|surprised|用一條線，去切另一條線。|He's cutting a line with a line.
g|idle|我想看切開的那個斷面。|I'd like to see the edge, where it's cut.
@chandani
g|nervous|小魚快跑！！|Swim away, little fish!!
g|happy|老婆婆好聰明，先把籃子拿走！|How clever of her to move the basket!
@shirin
g|lovestruck|太陽照在劍上……好，他有一點帥。|The sun flashing on his sword… All right, he is a bit handsome.
g|nervous|千萬不要滑倒，不然就都沒有了！|Please don't slip, or it's all over!
@then
r
a|happy|他把劍收好，慢慢走到對岸，鞋子一點都沒有濕。|He put away his sword, and strolled across. His shoes weren't even damp.
a|surprised|然後河水嘩啦一聲，又合起來了。|Then, with a great splash, the river closed again.

# 3
s|shoreline
a|happy|用布的拍拍手，說：「不錯。不過好大聲喔。」|The one with the cloth clapped politely. "Not bad," he said. "Rather noisy, though."
a|idle|他把背上的布放下來。那匹布又白又薄，好像沒有重量。|He put down his roll of cloth. It was white, and so fine that it seemed to weigh nothing at all.
a|idle|他拉住布的一頭，輕輕往前一拋。|He took hold of one end, and gave it a gentle throw.
a|happy|布飛出去，一直飛，一直飛。這匹布好像沒有完。|Out it flew, and it went on, and on. There seemed to be no end to it.
a|sad|如果是我寫，會先寫織這匹布的人。那麼長，要織多少個晚上啊。|If I were writing it, I'd start with the person who wove it. It was so long. Think how many nights that took.
a|surprised|最後，布的另一頭，輕輕落在對岸。|And at last the far end came down, very softly, on the other side.
q|接下來他怎麼做？|What did he do next?
o|拉著布游過去|He swam across, holding it
a|happy|游過去！那他何必帶布呢。不過他頭髮梳得好整齊，才不肯下水。|Swim! Then why bring the cloth? Besides, his hair was so nicely combed. He'd never have gone in the water.
a|surprised|他把布當成橋。一步一步走在水上面，布連動都沒有動。|He used the cloth as a bridge. He walked over it, step by step, and it never even stirred.
o|坐在布上面，等風吹|He sat on it, and waited for the wind
a|happy|坐在上面等風！那就變成飛毯了。那個是我們這裡的故事。|Waited for the wind! That'd make it a flying carpet. Those are from our part of the world.
a|surprised|他把布當成橋。一步一步走在水上面，布連動都沒有動。|He used the cloth as a bridge. He walked over it, step by step, and it never even stirred.
o|把布當成橋，走過去|He used it as a bridge, and walked over
a|surprised|當成橋，對了！他一步一步，走在水上面，布連動都沒有動。|A bridge is right! He walked over the water, step by step, and the cloth never even stirred.
q|end
r
@nadir
g|surprised|布是軟的！軟的東西不能當橋！除非兩邊拉得好緊好緊！|Cloth's soft! You can't make a bridge out of it! Unless you pull it very, very tight!
g|idle|可是對岸沒有人拉啊……用劍的那個有幫忙嗎？|But there's nobody to pull it at the other end… Did the one with the sword help?
@ahd
g|happy|這個安靜。我比較喜歡。|He's quiet. I like him better.
g|idle|那匹布是好布。看它怎麼落下來就知道。|That's good cloth. You can tell by the way it falls.
@vellamo
g|happy|這匹布一定要賣我！！多少錢我都買！！|He's got to sell me that cloth!! Name your price!!
g|idle|又薄，又長，還不沉。我做這行，沒有見過這種貨。|It's fine, and it's long, and it doesn't sink. I've never seen the like, and I'm in the trade.
@mizan
g|happy|第一個把河分開。這個把河蓋起來。|The first one split the river. This one covers it.
g|idle|他沒有動到河。只是在上面放了一條路。|He didn't touch it. He only laid a road on top.
@chandani
g|happy|白白的布！走在上面好像走在雲上面！|White cloth! It'd be like walking on a cloud!
g|nervous|可是鞋子會不會把布踩髒……|But won't his shoes make it dirty…
@shirin
g|happy|「不錯，不過好大聲喔」！這個人講話好壞！我喜歡！|"Not bad, rather noisy"! What a cheeky thing to say! I like him!
g|idle|頭髮還梳得好整齊。我改投這一個。|And his hair's so tidy. I'm switching to this one.
@then
a|happy|到了對岸，他一拉，布就全部捲回來了，乾乾淨淨。|On the far side he gave a tug, and the cloth came rolling back to him, as clean as ever.

# 4
s|shoreline-dusk
a|idle|現在岸上只剩下用弓的，還有老婆婆。|Now there was only the one with the bow, and the old woman.
a|happy|老婆婆問：「你不是三個村子最厲害的嗎？」|"Weren't you the best in three villages?" said the old woman.
a|nervous|用弓的看看河，又看看自己的弓。他抓了抓頭。|He looked at the river, and he looked at his bow. He scratched his head.
a|idle|他抽出一支箭，射到對岸，咻，插在一棵樹上。|He took an arrow, and shot it across. Whish! It stuck in a tree.
a|idle|他又抽出第二支箭，瞇起一隻眼睛，瞄了好久。|He took out a second one, shut one eye, and aimed for a long, long time.
a|happy|對岸兩個人笑他：「你要把箭送給樹喔？」|"Are you giving them to the tree?" laughed the two on the far side.
q|他在瞄什麼？|What was he aiming at?
o|樹上的果子|The fruit on the tree
a|happy|果子！他可能真的餓了。不過他瞄的是一個更小的東西。|The fruit! He may well have been hungry. But he was aiming at something smaller.
a|surprised|是第一支箭的尾巴。一支插著一支，就會慢慢往回長。|It was the tail of the first arrow. If each one sticks in the last, the line grows back towards him.
o|第一支箭的尾巴|The tail of the first arrow
a|surprised|箭的尾巴，對了！一支插著一支，慢慢往回長。|The tail of the first is right! Each one stuck in the end of the last, and the line grew back towards him.
o|對岸那兩個人的帽子|The other two's hats
a|happy|他們的帽子！他一定有想過。不過他瞄的，是第一支箭的尾巴。|Their hats! I'm sure he thought about it. But he was aiming at the tail of the first arrow.
a|surprised|一支插著一支，慢慢往回長，就會長到他這一邊。|If each one sticks in the last, the line grows back, bit by bit, till it reaches him.
q|end
r
@nadir
g|surprised|箭的尾巴那麼小！還隔著一條河！誤差要小到看不見！|The tail of an arrow's tiny! And it's across a river! He'd have to be off by nothing at all!
g|happy|這個最難！難度完全不一樣！|This is the hardest one! It's on another level!
@ahd
g|surprised|……這個厲害。|…Now that's something.
g|idle|他沒有急。被笑也沒有急。|He isn't rushing. Not even when they laugh.
@vellamo
g|happy|前面吹牛吹最大的，現在最緊張！哈哈！|He did the biggest boasting, and now he's the most nervous! Ha!
g|idle|可是他沒有走。這種人最後都會做出東西來。|But he hasn't gone home. People like that get there in the end.
@mizan
g|happy|點，連著點，連著點。這樣就變成線了。|A dot, and a dot, and a dot. And there's your line.
g|idle|前兩個是一次就有。這個是一點一點長出來的。|The other two had theirs all at once. This one grows, bit by bit.
@chandani
g|angry|不可以笑人家！他很努力耶！|Don't laugh at him! He's trying so hard!
g|happy|加油！射中的話我請你吃餅！|Come on! If you hit it, I'll give you a biscuit!
@shirin
g|happy|抓頭了！他抓頭了！好可愛！我又改投這一個！|He scratched his head! He's so sweet! I'm switching again!
a|happy|你一共投了三個。|That makes three of them.
g|happy|對，三個都是我的！|Yes, and they're all mine!
@then
a|idle|他一支接一支，射到太陽下山，手都抬不起來了。|He shot arrow after arrow, till the sun went down, and he could hardly lift his arms.
a|surprised|河上出現了一座箭做的橋。|And there, over the river, was a bridge made of arrows.

# 5
s|shoreline-dusk
a|happy|用弓的走過橋，喀啦喀啦，喀啦喀啦，到了對岸。|Clatter, clatter, clatter, went the one with the bow, over his bridge.
a|idle|三個人站在一起，你看我，我看你。|And there they stood, all three, looking at one another.
a|happy|用劍的說：「我最快。」用布的說：「我最好看。」|"I was the quickest," said the one with the sword. "I was the most elegant," said the one with the cloth.
a|happy|用弓的說：「我最……我最累。」|"I was the most…" said the one with the bow. "The most tired."
a|angry|他們吵到星星都出來了，還是決定不了誰最厲害。|They argued till the stars came out, and still they couldn't decide.
a|idle|用布的說：「那就請婆婆來說吧。」他們一起回頭看河。|"Let's ask the old woman, then," said the one with the cloth. They all turned to look at the river.
q|老婆婆在哪裡？|Where was the old woman?
o|還坐在對岸|Still sitting on the other side
a|happy|還在對岸？她本來在的。可是他們吵得太大聲，她也想過來聽。|Still over there? She had been. But they were so loud that she wanted to come and listen.
a|surprised|你看，她已經站在他們後面了，魚籃也帶過來了。|Look, there she was, right behind them. And she'd brought her fish.
o|回家了|Gone home
a|happy|回家了！吵成這樣，我也會想回家。不過她今天，還有魚要賣。|Gone home! I would, with that noise. But she had her fish to sell.
a|surprised|你看，她已經站在他們後面了，魚籃也帶過來了。|Look, there she was, right behind them. And she'd brought her fish.
o|已經站在他們後面|Right behind them
a|surprised|就在後面，對了！魚籃也帶過來了。|Right behind them! And she'd brought her fish.
q|end
r
@nadir
g|surprised|等一下！她是怎麼過來的？！|Wait! How did she get over?!
g|happy|河合起來了，布收走了……我知道了！剩下的只有一個！|The river's closed, and the cloth's gone… I know! There's only one left!
@ahd
g|happy|婆婆自己過來了。|She got here by herself.
g|idle|她最厲害。|She's the best of the lot.
@vellamo
g|happy|哈哈哈「我最累」！這句我要拿去用！|Ha ha ha, "The most tired"! I'm going to use that!
g|happy|婆婆登場！我等她好久了！|Enter the old lady! I've been waiting for her!
@mizan
g|happy|三個人都看著對方。沒有人看河。|They were all looking at each other. Nobody was looking at the river.
g|idle|所以沒有人看到第四條線。|So nobody saw the fourth line.
@chandani
g|happy|老婆婆過來了！魚也過來了！太好了！|She got over! And so did the fish! Hooray!
g|happy|這樣魚就不會臭掉了！|Now they won't go bad!
@shirin
g|surprised|在後面？！什麼時候來的？！|Behind them?! Since when?!
g|happy|這個婆婆不簡單！我最後一票投給她！|She's quite something! My last vote's for her!

# fork
a|happy|原本的故事，到「誰最厲害」就停了，叫大家自己吵。|The real tale stops at, "Which of them was the best?" And then everyone argues.
a|idle|我想聽聽老婆婆會怎麼說。|I wondered what the old woman would say.
a|happy|你覺得呢？你投誰？|What about you? Who gets your vote?

# end sword
s|shoreline-dusk
a|idle|老婆婆對用劍的說：「你最厲害。我活到七十歲才看到。」|"You're the best," the old woman told the swordsman. "I'm seventy, and I've never seen anything like it."
a|happy|用劍的把下巴抬得更高了。|Up went his chin, higher than ever.
a|idle|老婆婆說：「可是我站起來的時候，水就合起來了。」|"But by the time I'd stood up," she said, "the water had closed again."
a|idle|用劍的愣住了。他沒有回頭看過。|He stared at her. He'd never looked back.
a|happy|他抓抓頭，說：「婆婆，你明天幾點要回去？」|He scratched his head. "What time are you going home tomorrow, Grandmother?" he said.
s|shoreline
a|happy|第二天早上，河又分開了。這次分了好久，好久。|The next morning the river opened again. And this time it stayed open for a very long time.
a|happy|老婆婆慢慢走過去。後面還跟著三個小孩，一頭羊，和一隻鴨子。|The old woman walked across, taking her time. Behind her came three children, and a goat, and a duck.
@after
a|sad|他舉著劍，一直舉到鴨子也過完。鴨子其實會游泳。|He held up his sword till even the duck was over. Ducks can swim, you know.
a|happy|可是沒有人忍心告訴他。|But nobody had the heart to tell him.
@nadir
g|happy|鴨子！！鴨子本來就會游！！|The duck!! Ducks can swim!!
a|happy|嗯。可是牠想走走看。|Mm. But it wanted to try walking.
g|idle|原來他要一直舉著，是用力氣在撐。這樣就合理了！|If it stays open as long as he holds the sword up, he's doing it by strength. Now it makes sense!
a|idle|這樣你就相信了？|So now you believe it?
g|nervous|……可是鴨子為什麼不游啊？！|…But why didn't the duck just swim?!
g|happy|相信一半！另外一半，我要到河邊量一下！|Half of it! For the other half, I'll need to go and measure the river!
@ahd
g|happy|他問了婆婆幾點回去。|He asked her what time she was going home.
a|happy|嗯。|Mm.
g|idle|那他就是最厲害的。不是因為劍。|Then he's the best. And it isn't because of the sword.
a|idle|舉那麼久，手會好酸吧。|His arms must have ached.
g|idle|會。可是有人在走的時候，不會覺得酸。|They would. But you don't notice, while somebody's still crossing.
a|surprised|……你好像做過這種事。|…You sound as if you've done it.
g|headache|……拿過燈。替人照路。|…I've held a lamp. For somebody to see by.
@vellamo
g|happy|鴨子殿後！這個收尾太好笑了！|And the duck brings up the rear! What an ending!
a|happy|你喜歡鴨子。|You like the duck.
g|happy|全場最會演的就是牠！明明會游，還要排隊！|It's the best actor there! It can swim, and it still queued up!
g|idle|不過那個用劍的，第一天只想讓大家看他。第二天就在看大家了。|That young man, though. On day one he wanted everyone to look at him. On day two, he was looking at them.
a|surprised|……你都看到了。|…You don't miss a thing.
g|happy|這叫角色成長！九十四分！鴨子另外加五分！|That's called character development! Ninety-four! And five more for the duck!
@mizan
g|idle|河分開的時候，中間那條路是空的。|When the river's open, there's an empty road down the middle.
g|happy|後來上面有人，有羊，有鴨子。比較好看。|And then there were people on it, and a goat, and a duck. It's much nicer.
a|happy|空的不是比較整齊嗎？|Isn't it tidier, empty?
g|idle|整齊。可是我會一直想，它是給誰的。|It is. But I'd keep wondering who it was for.
a|surprised|……路是給人走的。|…Roads are for walking on.
g|happy|嗯。鴨子也可以。|Mm. Ducks, too.
@chandani
g|laughing|鴨子！！哇嘎嘎！！牠在走路！！|The duck!! Wakakaka!! It's walking!!
a|happy|你笑得好大聲。|You're laughing so loudly.
g|happy|因為阿芒也會這樣！明明下雨會自己跑回去，一定要我撐傘！|Because Amang does that! He can perfectly well run home in the rain, but he makes me hold the umbrella!
a|happy|你會撐嗎？|And do you?
g|happy|會！撐到牠進去為止！我的手也好酸！|I do! Till he's all the way in! My arm aches, too!
g|happy|所以用劍的跟我一樣！我選他！|So he's just like me! I choose him!
@shirin
g|lovestruck|「婆婆，你明天幾點要回去」……好，這個最帥。|"What time are you going home, Grandmother…" All right. He's the handsomest.
a|happy|你剛才投了四個人。|You voted for four people.
g|happy|現在是正式投票！前面都是試投！|This is the real vote! Those were just for practice!
g|idle|厲害的男生好多。會回頭問一句的，好少。|There are lots of impressive men. There aren't many who turn round and ask.
a|idle|Kamran 會嗎？|Does Kamran?
g|happy|他會！他經過錢莊都會問：「今天忙不忙？」我每次都答得亂七八糟！|He does! When he goes by the bank, he says, "Busy today?" And I always make such a mess of answering!

# end cloth
s|shoreline-dusk
a|idle|老婆婆對用布的說：「你最厲害。走得好漂亮，像鷺鷥。」|"You're the best," the old woman told the one with the cloth. "You walked like a heron. It was beautiful."
a|happy|用布的摸了摸頭髮，有一點不好意思。|He touched his hair. He looked a little shy.
a|idle|老婆婆說：「可是我正要踩上去，布就捲走了，連我也差一點。」|"But I was just about to step on," she said, "and it rolled up. It nearly took me with it."
a|nervous|用布的臉紅了。他說：「我怕別人踩髒。」|He went red. "I was afraid that somebody would dirty it," he said.
a|happy|老婆婆笑了。她把手擦乾淨，伸出來：「那你借我看看，好不好？」|She laughed. She wiped her hands, and held them out. "May I have a look at it, then?" she said.
a|idle|她摸了摸布：「是你媽媽織的吧。邊邊縫了你的名字。」|She felt the cloth. "Your mother wove this, didn't she?" she said. "She's sewn your name along the edge."
a|surprised|他翻過來看。真的有。他揹了那麼多年，從來沒有看到。|He turned it over. And there it was. He'd carried it for years, and he'd never seen it.
s|shoreline
a|happy|第二天早上，布又鋪開了。|The next morning the cloth lay over the river again.
a|happy|他站在旁邊說：「大家慢慢走。踩髒沒關係。」|He stood beside it. "Take your time," he said. "Never mind about the dirt."
@after
a|sad|那天回家以後，他一定好想跟媽媽說這件事。|I expect he couldn't wait to get home, and tell his mother.
a|happy|布上面多了好多腳印。我覺得，她看到會很高興。|There were footprints all over it. I think she'd have been pleased.
@nadir
g|happy|名字縫在邊邊！線索一直都在！|His name was on the edge! The clue was there all the time!
a|happy|嗯。他每天都揹著。|Mm. He carried it every day.
g|idle|我有一件袍子，口袋裡面也縫了東西。我到冬天才發現。|There's something sewn inside the pocket of one of my robes, too. I didn't find it till winter.
a|surprised|縫了什麼？|What was it?
g|happy|一顆星星！歪的！是你縫的對不對！|A star! A crooked one! You did it, didn't you!
a|nervous|……我手很笨，想說縫在裡面，才不會被看到。|…I'm so clumsy. I put it on the inside, so that nobody would see.
@ahd
g|idle|好布就是要給人用。放著會黃。|Good cloth's for using. It goes yellow if you put it away.
a|surprised|你好懂布。|You know a lot about cloth.
g|headache|……還好。|…Not really.
g|idle|名字縫在邊邊，是怕弄丟。不是怕布弄丟。|You sew a name on the edge so that something doesn't get lost. And I don't mean the cloth.
a|sad|……是怕他弄丟。|…You mean him.
g|idle|嗯。|Mm.
@vellamo
g|sad|怎麼會是媽媽織的……我剛才還說要買……|His mother made it… And I said I wanted to buy it…
a|happy|你剛才說多少錢都買。|You said, "Name your price".
g|idle|不買了。這種貨沒有價錢。|I take it back. You can't put a price on that sort of thing.
g|idle|我背包裡也有一塊舊布，每次都說要丟。|I've got an old bit of cloth in my pack, too. I'm always saying I'll throw it out.
a|idle|丟了嗎？|Did you?
g|happy|沒有！我回去看看邊邊有沒有字！九十六分！|No! I'm going home to see if there's anything on the edge! Ninety-six!
@mizan
g|idle|白的布，上面一個一個腳印。|White cloth, with footprints on it, one after another.
g|happy|那才是花紋。原來它一直在等花紋。|That's the pattern. It had been waiting for one all along.
a|happy|他本來最怕這個。|It's the thing he'd been most afraid of.
g|idle|我以前也怕。磨好的磚，不想讓人踩。|I used to be, too. When I'd polished a tile, I didn't want anyone to walk on it.
a|idle|現在呢？|And now?
g|happy|現在我會去看，哪一塊被踩得最亮。|Now I go and see which one's been walked on till it shines.
@chandani
g|happy|像一隻鷺鷥！我也看過！走路好慢好漂亮！|Like a heron! I've seen those! They walk so slowly, and they're so pretty!
a|happy|你要不要也走走看？|Would you like to try?
g|nervous|我會一直低頭看腳，然後就掉下去了……|I'd keep looking at my feet, and then I'd fall in…
g|happy|可是他說踩髒沒關係！那我可以帶小驢子去嗎？|But he said never mind the dirt! Can I bring the donkeys?
a|idle|三十三頭？|All thirty-three?
g|happy|……一次一頭！我保證先洗腳！|…One at a time! I promise to wash their feet!
@shirin
g|sad|媽媽縫的名字……你不是說這個不會哭嗎！！|His mother sewed his name… You said that nobody cries in this one!!
a|nervous|是你自己說的。|You were the one who said that.
g|sad|手帕！我沒有帶！|I haven't got a handkerchief!
a|happy|我有。|I have.
g|surprised|……等一下，這條邊邊也有縫字。|…Wait. There's something sewn on the edge of this one.
g|sad|「給 Shirin」……你是故意的！！嗚——！！|"For Shirin…" You did that on purpose!! Waaah—!!

# end bow
s|shoreline-dusk
a|idle|老婆婆看看用弓的那個，說：「你最厲害。」|The old woman looked at the one with the bow. "You're the best," she said.
a|angry|用劍的說：「他最慢耶！」用布的說：「他最難看耶！」|"He was the slowest!" said the one with the sword. "He was the clumsiest!" said the one with the cloth.
a|happy|老婆婆指指後面：「可是我是走他的橋過來的。」|The old woman pointed behind her. "But his was the bridge I came over on," she said.
a|surprised|三個人回頭看。河上的箭還在，一支接一支，在月光下亮亮的。|They all looked round. The arrows were still there, one behind another, shining in the moonlight.
a|happy|橋上還有人。有人揹著小孩，有人牽著羊，喀啦喀啦走過來。|And there were people on it, with children on their backs, and a goat. Clatter, clatter, over they came.
a|nervous|用弓的說：「我、我只是沒有辦法收回來。」|"I, I just couldn't get them back," said the one with the bow.
a|happy|老婆婆從籃子裡拿了一條最大的魚給他：「那更好。」|She took the biggest fish out of her basket, and gave it to him. "So much the better," she said.
@after
a|sad|明天早上來的那個船夫，看到橋，不知道會說什麼。|I wonder what the boatman said, when he came the next morning, and saw the bridge.
a|idle|他的船大概要改去別的地方了。希望有人先跟他說一聲。|He'd have had to take his boat somewhere else. I hope somebody let him know.
@nadir
g|happy|我就說！剩下的只有箭！所以她是走箭過來的！|I knew it! The arrows were the only thing left! So that's how she got over!
a|happy|你剛才就想到了。|You'd already worked it out.
g|idle|他花最多時間，最後也用最久。平均起來，他的最划算。|His took the longest to make, but it'll last the longest, too. On average, it's the best value.
g|happy|做星圖也是！畫三個月，可是可以用一百年！|It's the same with star charts! They take three months, and you can use them for a hundred years!
a|surprised|所以你昨天才那麼晚睡。|So that's why you were up so late last night.
g|nervous|……那是第二個月。|…That was month two.
@ahd
g|happy|我選他。|I choose him.
a|idle|因為橋還在？|Because the bridge is still there?
g|idle|嗯。我不會游泳。這個我可以走。|Mm. I can't swim. I could walk over that.
a|happy|你會怕喀啦喀啦的聲音嗎？|Would the clattering bother you?
g|headache|……你走前面。|…You go first.
a|surprised|好。我牽著你。|All right. I'll hold your hand.
g|surprised|……我沒有說要牽。|…I didn't say anything about hands.
g|idle|……不過也可以。|…You may, though.
@vellamo
g|happy|「我沒有辦法收回來」！哈哈！世界上一半的好事都這樣來的！|"I just couldn't get them back"! Ha ha ha! That's where half the good in the world comes from!
a|happy|真的嗎？|Is it?
g|happy|我們商會那口井！本來是要挖地窖的！挖太深了！|Like the well at our guild! It was going to be a cellar! They dug too deep!
g|idle|不過他被笑了一整個下午，也沒有走。這個不是運氣。|He was laughed at all afternoon, though, and he didn't leave. That isn't luck.
a|idle|幾分？|How many points?
g|happy|九十七！那條魚加一分！大魚！|Ninety-seven! One more for the fish! It was a big fish!
@mizan
g|happy|前面兩條線，走完就沒有了。這一條還在。|The first two lines were gone as soon as he'd crossed. This one's still there.
a|idle|雖然最歪。|Even if it's the crookedest.
g|idle|歪的地方，是他手酸的時候射的。看得出來。|The crooked bits are from when his arms were tired. You can see it.
a|surprised|……你看到那麼細。|…You look so closely.
g|happy|嗯。越後面越歪。可是有接到。|Mm. It gets more and more crooked. But it reaches.
g|idle|我最喜歡最後一支。|I like the last one best.
@chandani
g|happy|小孩跟羊都過來了！！他最棒！！|The child and the goat got over!! He's the best!!
a|happy|你剛才就幫他加油了。|You were cheering for him before.
g|happy|對！我說射中要請他吃餅！現在他有魚又有餅！|Yes! I said I'd give him a biscuit! Now he's got a fish and a biscuit!
g|nervous|可是驢子走上去，箭會不會斷？|But would the arrows break, if a donkey walked on them?
a|idle|你可以先走走看。|You could try it first.
g|happy|好！我走過去，再走回來，再帶牠們走過去！|All right! I'll walk over, and walk back, and then take them all across!
@shirin
g|happy|我就知道是他！抓頭的都是好人！|I knew it'd be him! The ones who scratch their heads are always nice!
a|happy|你投了四個人。|You voted for four of them.
g|happy|有一個中了就算中！|If one of them wins, it counts!
g|idle|我們錢莊也有這種同事。交得最慢，字也最醜。|We've got somebody like that at the bank. He's the slowest, and his writing's awful.
g|idle|可是十年以後還查得到的，只有他寫的那本。|But ten years on, his is the only book where you can still find anything.
a|surprised|那要好好對他。|You ought to be nice to him.
g|happy|對！我明天要送他一條魚！|I will! I'm taking him a fish tomorrow!
`
});
