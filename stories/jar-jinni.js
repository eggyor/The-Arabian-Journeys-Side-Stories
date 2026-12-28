/* 〈漁夫與魔鬼〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   結尾「第一個一百年」是 Ariadne 想像自己給暴君講故事的那一面,不要說破筆名。 */
TEA.stories.push({
  id: 'jar-jinni',
  title: '漁夫與魔鬼|The Fisherman and the Jinni',
  blurb: '魔鬼在瓶子裡關了好幾百年。漁夫放他出來，他說的第一件事，是要殺了漁夫。|A jinni has been shut in a jar for hundreds of years. A fisherman lets him out, and the first thing he says is that he\'s going to kill him.',
  region: 'arab', place: '《一千零一夜》|The Arabian Nights',
  origin: '《一千零一夜》開頭的幾個故事之一，現存最早的長篇手抄本裡就有。漁夫說故事給魔鬼聽，故事裡的人又說故事，一層包著一層。傳說蘇萊曼王曾把不聽話的魔鬼關進瓶子，丟到海裡。|One of the opening tales of the Arabian Nights, and already there in the oldest long manuscript that survives. The fisherman tells the jinni a story, and people in that story tell stories, too. Legend says King Solomon shut rebellious jinn in jars and threw them into the sea.',
  history: '關在瓶子裡的魔鬼，也走到了歐洲。中世紀就有人寫下相近的故事。格林兄弟收集的德國版本裡，漁夫變成了沒有錢念書的學生，瓶子埋在橡樹底下，魔鬼最後送他一塊布。騙他鑽回瓶子的那一招，兩邊倒是一樣。|The jinni in the bottle reached Europe as well, where similar tales were written down in the Middle Ages. In the German version collected by the Brothers Grimm, the fisherman\'s become a student who can\'t afford his lessons, the bottle\'s under an oak tree, and the spirit gives him a piece of cloth. The trick that gets him back inside is the same.',
  parts: ['四次撒網', '黃銅瓶', '一百年又一百年', '你怎麼進去的', '國王和醫生'],
  endings: [
    { id: 'four-fish', title: '四種顏色的魚|Fish of Four Colours', hint: '《一千零一夜》的說法：魔鬼帶他去一個湖。|As told in the Arabian Nights: the jinni takes him to a lake.', source: '《一千零一夜》|the Arabian Nights' },
    { id: 'cloth', title: '一塊布|A Piece of Cloth', hint: '德國的說法：在橡樹下，換了一個人。|As told in Germany: under an oak tree, and it\'s somebody else.', source: '格林兄弟的〈玻璃瓶裡的妖怪〉|"The Spirit in the Bottle", from the Brothers Grimm' },
    { id: 'first-hundred', title: '第一個一百年|The First Hundred Years', hint: 'Ariadne 自己寫的：漁夫問了他一個問題。|Ariadne\'s own: the fisherman asks him something.', source: 'Ariadne 的頁邊註|Ariadne\'s marginalia' }
  ],
  script: `
# open
a|idle|今天說一個瓶子。瓶子裡關著一個魔鬼。|Today there's a jar, with a jinni shut up inside it.
a|idle|他關了太久，已經忘記要怎麼好好說話了。|He's been in there so long that he's forgotten how to talk nicely.
@nadir
g|surprised|多大的瓶子？！|How big's the jar?!
a|idle|可以抱在懷裡那麼大。|You could hold it in your arms.
g|happy|裝得下一個魔鬼？！那他一定是氣做的！|And there's a jinni in it?! Then he must be made of air!
@ahd
g|idle|誰關的？|Who shut him in?
a|idle|好久以前的蘇萊曼王。|King Solomon, long ago.
g|idle|那應該有理由。你說。|Then there must have been a reason. Go on.
@vellamo
g|happy|這個我聽過！我小時候聽到瓶子打開！|I know this one! I got as far as the jar being opened!
a|happy|然後呢？|And then?
g|nervous|……然後就天亮了。|…And then it was morning.
@mizan
g|happy|瓶子裡面，應該很圓。|It must be very round in there.
a|idle|嗯。他看了好幾百年。|Mm. He looked at it for hundreds of years.
g|sad|那就太圓了。|Then it's too round.
@chandani
g|nervous|魔、魔鬼？！瓶子有沒有蓋好？！|A j-jinni?! Is the lid on properly?!
a|idle|現在有。|It is at the moment.
g|nervous|「現在」是什麼意思？！|What do you mean, "at the moment"?!
@shirin
g|happy|《一千零一夜》！我最喜歡一層一層的那種！|The Arabian Nights! I love it when there are stories inside stories!
a|happy|這個就是。|This is one of those.
g|happy|太好了！我請好假了！|Hooray! I've got the day off!

# recap
a|idle|前面你還記得吧。我說快一點。|You remember the first part, I think. I'll be quick.
s|shoreline|ocean
a|idle|漁夫撈到一個黃銅瓶。他打開來，煙變成了一個魔鬼。|A fisherman caught a brass jar. He opened it, and the smoke turned into a jinni.
a|idle|魔鬼等了好幾百年沒有人來，發誓誰救他，他就殺誰。|He'd waited hundreds of years, and nobody had come. So he'd sworn to kill whoever set him free.
a|idle|漁夫說：「我不信你裝得進去。」魔鬼一鑽進去，他就蓋上了。|"I don't believe you'd fit in there," said the fisherman. In went the jinni, and on went the lid.
a|idle|他說了一個國王的故事。那個國王，殺了治好他的醫生。|Then he told a story about a king, who killed the doctor who'd cured him.
a|idle|魔鬼在瓶子裡說：「放我出去，我不會害你。」|"Let me out," said the jinni in the jar. "I won't hurt you."
@nadir
g|happy|我試過了！把煙裝進瓶子，蓋子一定要快！|I've tried it! If you want smoke in a jar, you've got to be quick with the lid!
g|nervous|姊，你的瓶子洗好了。說吧。|I've washed your jar. Go on.
@ahd
g|idle|上次之後，我都會想，他等到第幾年，才開始生氣。|I keep wondering what year it was when he began to get angry.
g|idle|說吧。|Go on.
@vellamo
g|happy|這次我中午睡過了！我可以聽到最後！|I had a nap at noon! I can make it to the end this time!
g|happy|快說！趁我醒著！|Quick, while I'm awake!
@mizan
g|idle|我畫了瓶子的裡面。整張紙都是黑的，只有一個小圓。|I drew the inside of the jar. It's black all over, with one little circle.
g|happy|是蓋子。說吧。|That's the lid. Go on.
@chandani
g|nervous|我回去把家裡的瓶子全部打開看過了！|I went home and looked in every jar we've got!
g|happy|只有醃蘿蔔！可以說了！|It's only pickled turnip! You can go on!
@shirin
g|happy|我把國王那段說給同事聽，停在醫生被抓的地方！|I told them the bit about the king at work, and stopped where the doctor's arrested!
g|happy|他們差點不讓我下班！快說！|They nearly didn't let me go home! Go on!

# 1
s|shoreline|ocean
a|idle|有個老漁夫，家裡有太太和三個孩子，常常沒有東西吃。|There was an old fisherman with a wife and three children, and often they had nothing to eat.
a|idle|他有一個規矩：一天只撒四次網，不多也不少。|He had a rule. He cast his net four times a day, no more and no less.
a|idle|那天第一次，網子好重。拉上來，是一頭死掉的驢子。|The first time that day, the net was heavy. He hauled it in, and it was a dead donkey.
a|idle|第二次，是一個大罐子，裡面全都是泥巴和沙。|The second time, it was a big pot, full of mud and sand.
a|idle|第三次，是碎掉的碗和玻璃。|The third time, it was broken bowls and glass.
a|sad|他抬頭看著天，說：「我只剩一次了。」|He looked up at the sky. "I've only got one left," he said.
@nadir
g|idle|為什麼是四次？|Why four?
a|idle|書上沒有寫。|The book doesn't say.
g|happy|海有流動。換一個地方撒，機會比較大！我可以幫他畫圖！|The sea moves! He'd do better if he tried another spot! I could draw him a chart!
@ahd
g|idle|家裡沒有吃的，他還是只撒四次。|There's no food at home, and he still only casts it four times.
g|happy|我喜歡他。|I like him.
@vellamo
g|sad|三次都不行。我最怕這種日子，連天氣都特別好。|Three times, and nothing. I hate days like that. The weather's always lovely, too.
g|happy|快！第四次！瓶子要來了！|Quick, the fourth! Here comes the jar!
@mizan
g|idle|驢子，泥巴，碎掉的碗。|A donkey, and mud, and broken bowls.
g|idle|海把不要的東西還給他了。|The sea's giving back what it doesn't want.
@chandani
g|sad|驢子……牠怎麼會在海裡……|The donkey… How did it get into the sea…
a|sad|啊……對不起。我應該先跟你說的。|Oh… I'm sorry. I should have warned you.
g|sad|（雙手合起來）……好了。你可以繼續了。|(putting her hands together) …There. You can go on now.
@shirin
g|sad|三個孩子在家裡等。他拿碎碗回去，要怎麼說？|Three children waiting at home. What's he going to tell them, with a net full of broken bowls?
g|nervous|第四次！拜託！一定要是好東西！|The fourth one! Please! Let it be something good!

# 2
s|shoreline|ocean
a|idle|第四次，網子重得拉不動。他跳進水裡，才把它拖上來。|The fourth time it was so heavy that he couldn't pull. He had to jump in and drag it ashore.
a|idle|是一個黃銅瓶。瓶口用鉛封住，上面有蘇萊曼王的印。|It was a brass jar. The mouth was sealed with lead, and stamped with King Solomon's seal.
a|happy|漁夫好高興：「這個可以賣錢！不過我先看看裡面有什麼。」|"I can sell this!" said the fisherman, delighted. "But I'll just see what's inside."
a|idle|他用刀子把鉛撬開，把瓶子倒過來搖一搖。什麼都沒有。|He prised off the lead with his knife, turned the jar over, and shook it. Nothing.
a|surprised|過了一會兒，冒出一點煙。煙越來越多，一直升到雲裡。|After a while, a little smoke came out. It kept on coming, till it reached the clouds.
a|nervous|煙聚在一起，變成一個魔鬼。他的腳在沙灘上，頭在天上。|Then it drew together, and it was a jinni. His feet were on the sand, and his head was in the sky.
a|idle|魔鬼說：「蘇萊曼王，饒了我！我以後都聽話！」|"Spare me, King Solomon!" said the jinni. "I'll do whatever you say!"
a|sad|這一句，我每次都會唸得慢一點。他不知道已經過了多久。|I always slow down for that line. He'd no idea how long it had been.
@nadir
g|happy|一開始什麼都沒有，過一會兒才冒煙！|There's nothing at first, and then the smoke comes!
g|idle|他在裡面擠太久了。要慢慢才鬆得開。|He's been squashed up for too long. It'd take a while to come undone.
@ahd
g|idle|瓶子上有印，表示不可以開。|There's a seal on it. That means don't open it.
a|idle|漁夫不認識那個印。|The fisherman didn't know what it was.
g|idle|……那要寫字。寫「裡面有人」。|…Then they should have written it. "Somebody's in here."
@vellamo
g|happy|到了到了！我就是聽到這裡睡著的！|Here it is! This is where I fell asleep!
g|surprised|他出來第一句話是求饒？！我以為他會很凶！|And the first thing he does is beg?! I thought he'd be fierce!
@mizan
g|happy|從小小的瓶口，長到天上。|From a little jar, all the way up to the sky.
g|idle|他一定一直在裡面，想著自己有多大。|I think he kept thinking, in there, about how big he was.
@chandani
g|nervous|頭在天上？！那他低頭的時候，會不會撞到鳥？！|His head's in the sky?! Won't he bump into birds when he looks down?!
g|sad|……他好像在怕誰。|…He sounds scared of somebody.
@shirin
g|surprised|上面有印！蓋了印的東西，不可以自己打開啊！|It's got a seal on it! You can't just open a thing that's been sealed!
g|happy|……不過換成我，我也會打開。先看一眼就好。|…I'd have opened it, too, though. Just for a peek.

# 3
s|shoreline|wind
a|idle|漁夫說：「蘇萊曼王死了一千多年了。你為什麼在瓶子裡？」|"King Solomon's been dead for over a thousand years," said the fisherman. "Why were you in there?"
a|angry|魔鬼一聽，臉就變了：「恭喜你，你要死了。你自己選怎麼死。」|The jinni's face changed. "Congratulations," he said. "You're about to die. You may choose how."
a|surprised|漁夫說：「我救了你！」魔鬼說：「就是因為你救了我。」|"But I set you free!" said the fisherman. "That's exactly why," said the jinni.
a|idle|魔鬼說：「第一個一百年，我說誰來救我，我讓他一輩子有錢。」|"For the first hundred years," said the jinni, "I swore I'd make whoever freed me rich for life."
a|idle|他又說：「第二個一百年，我要把地下的寶藏都送給他。」|"For the second hundred," he went on, "I'd give him all the treasure under the ground."
a|idle|他說：「後來，我說可以給他三個願望。還是沒有人來。」|"After that," he said, "I'd grant him three wishes. And still nobody came."
a|sad|他說：「我好生氣。我就發誓，現在誰來，我就殺誰。」|"I grew so angry," he said. "I swore that whoever came now, I'd kill."
a|sad|我總會算一算，漁夫只晚了多久。|I always try to work out how late the fisherman was.
@nadir
g|surprised|他越等越久，禮物越來越大，然後突然變成要殺人！|The longer he waits, the bigger the present gets, and then all at once he wants to kill somebody!
g|idle|像水一直加熱。前面都沒事，到了那一點，就滾了。|It's like heating water. Nothing happens for ages, and then it gets to a certain point, and it boils.
@ahd
g|angry|遲到的人不是漁夫。他根本不知道有人在等。|The fisherman isn't late. He didn't know anybody was waiting.
g|headache|……可是，等的人也不知道他不知道。|…But the one who was waiting didn't know that he didn't know.
@vellamo
g|sad|「還是沒有人來。」……這裡我笑不出來。|"And still nobody came." …I can't laugh at that.
g|angry|不過對漁夫發脾氣，還是要扣分！|I'm still taking points off for shouting at the fisherman!
@mizan
g|idle|他發了四次誓。漁夫也撒了四次網。|He swore four times. And the fisherman cast his net four times.
a|surprised|……真的。|…So he did.
g|sad|漁夫第四次撈到東西。他第四次，撈到漁夫。|The fisherman's fourth try brought him a jar. The jinni's brought him a fisherman.
@chandani
g|sad|他等了那麼久，每天都在想要送什麼給人家……|All that time, thinking every day about what he'd give them…
g|sad|小驢子等太久，也會咬來開門的人。不是真的要咬。|When a little donkey's been left too long, it bites whoever opens the door. It doesn't really mean it.
@shirin
g|sad|等一個人等到生氣，我懂。|Waiting for someone until you're cross. I know what that's like.
g|idle|氣到最後，已經忘記自己本來是想見他的。|In the end, you're so angry that you forget you wanted to see them.
a|surprised|……你今天說話好安靜。|…You're very quiet today.

# 4
s|shoreline|ocean
a|nervous|漁夫求了他好久，都沒有用。|The fisherman begged and begged. It was no use.
a|idle|漁夫心想：「他是魔鬼，我是人。我有的，就是腦袋。」|"He's a jinni, and I'm a man," thought the fisherman. "What I've got is my wits."
a|idle|他說：「我要死了，你老實告訴我：你剛才真的在這個瓶子裡？」|"I'm about to die," he said, "so tell me honestly. Were you really in this jar?"
a|angry|魔鬼說：「當然！」漁夫說：「它連你一隻腳都裝不下。」|"Of course I was!" said the jinni. "It wouldn't even hold your foot," said the fisherman.
a|idle|他又說：「我不信。除非我親眼看到。」|"I don't believe it," he added. "Not unless I see it myself."
a|idle|魔鬼就變成煙，一點一點鑽回瓶子裡。|So the jinni turned to smoke, and little by little he went back into the jar.
a|happy|煙一進去，漁夫就把蓋子蓋上。他說：「現在換你選怎麼死。」|The moment he was in, the fisherman put the lid on. "Now you can choose how you'd like to die," he said.
@nadir
g|happy|「我不信」！這三個字好厲害！|"I don't believe it"! Those words are so powerful!
g|idle|我們學院吵架，也是這句話一出來，全部的人都去搬儀器。|At the academy, somebody only has to say it, and everyone runs off to fetch the instruments.
@ahd
g|idle|他把規矩守得很好的人，也會騙人。|Someone who keeps his rules so well, and he can still trick people.
a|idle|你覺得不應該？|You think he shouldn't have?
g|idle|可以。對方要殺他。這個不算不老實。|He may. The jinni meant to kill him. I don't call that dishonest.
@vellamo
g|happy|漂亮！「它連你一隻腳都裝不下」！專門刺他最得意的地方！|Oh, nicely done! "It wouldn't even hold your foot"! He goes right for his pride!
g|happy|原來我小時候睡掉的是這麼好的一段！|So this is what I slept through!
@mizan
g|sad|好不容易變大，又要變小了。|He'd only just got big, and now he's small again.
g|idle|他自己走進去的。大概裡面的形狀，他比較熟。|He walked in by himself. Perhaps it's the shape he knows best.
@chandani
g|happy|漁夫好聰明！蓋緊一點！再緊一點！|He's so clever! Push it down! Harder!
g|sad|……可是他又要自己一個人了。|…But now he's all alone again.
@shirin
g|happy|「除非我親眼看到」！我聽過的騙術裡面，這個最便宜！|"Not unless I see it myself"! Of all the tricks I've heard, that one costs the least!
g|happy|一枚銅錢都不用花！|He didn't spend a single copper!

# 5
s|shoreline|ocean
a|idle|魔鬼在瓶子裡喊：「放我出去！我會報答你！」|"Let me out!" cried the jinni in the jar. "I'll reward you!"
a|idle|漁夫說：「你騙人。你跟那個國王一樣。」他就說了一個故事。|"You're lying," said the fisherman. "You're just like that king." And he told him a story.
s|palace-hall
a|idle|有個國王生了病，誰都治不好。一個老醫生來了，把他治好了。|There was a king who was ill, and nobody could cure him. An old doctor came, and made him well.
a|idle|大臣嫉妒醫生，說：「他能治好你，就能害死你。」|One of his ministers was jealous. "If he can cure you," he said, "he can kill you, too."
a|sad|國王越想越怕，下令殺了醫生。|The more the king thought about it, the more afraid he was. He gave orders to have the doctor killed.
a|idle|醫生留給他一本書。書頁黏在一起，國王沾著口水，一頁一頁翻。|The doctor left him a book. The pages stuck together, so the king licked his finger to turn them, one by one.
a|nervous|書上有毒。國王也死了。|There was poison on the pages. And the king died, too.
a|sad|如果是我去說給那個國王聽，我會先問他：「你在怕什麼？」|If I'd been the one talking to that king, I'd have asked him first, "What are you so afraid of?"
@nadir
g|surprised|毒在角落！要翻頁才會碰到！那個醫生早就算好了！|It's in the corners! You only touch it if you turn the page! He'd worked it all out!
g|nervous|……我翻書也會沾口水。從今天開始不會了。|…I lick my finger, too. Not any more, I don't.
@ahd
g|angry|治好你的人，你殺了他。只因為別人說了一句話。|He cures you, and you kill him. All because of something somebody said.
g|idle|應該先問那個大臣，他說這個話，想要什麼。|He should have asked what the minister was after, when he said it.
@vellamo
g|surprised|漁夫什麼時候變成說故事的了？！|Since when does the fisherman tell stories?!
g|happy|而且比魔鬼還會說！瓶子外面的人都沒在怕了！|And he's good at it! He's forgotten to be scared!
@mizan
g|happy|海邊有一個瓶子。瓶子旁邊有一個故事。故事裡面有一本書。|There's a jar by the sea. By the jar there's a story. In the story there's a book.
g|idle|我想再打開那本書看看。可是有毒。|I'd like to open the book, and see what's in there. But it's poisoned.
@chandani
g|angry|國王好笨！人家治好他耶！|That king's so stupid! He'd just been cured!
a|idle|你覺得他為什麼會怕？|Why do you think he was afraid?
g|idle|……是不是都沒有人陪他？晚上自己一個人，就會想很多。|…Perhaps nobody kept him company. When you're alone at night, you think too much.
@shirin
g|angry|那個大臣！我一聽就知道！|That minister! I knew it the moment I heard him!
g|idle|他一句「殺了他」都沒說。壞話最厲害的，都說得像在關心你。|He never once said "kill him". The worst gossip always sounds as if it's worried about you.

# fork
a|idle|故事說完了。瓶子在漁夫手裡，海就在旁邊。|The story was over. The jar was in the fisherman's hands, and the sea was right there.
a|idle|《一千零一夜》說了一種。傳到德國，又是另外一種。|The Arabian Nights tells it one way. By the time it got to Germany, it was another.
a|nervous|還有一種，我想了好久才敢寫下來。今天說哪一種呢？|And there's one I thought about for ages before I dared write it down. Which shall I tell today?

# end four-fish
s|shoreline|ocean
a|idle|魔鬼發誓不會害他。漁夫就把蓋子打開了。|The jinni swore not to harm him. So the fisherman opened the jar.
a|surprised|魔鬼一出來，先把瓶子一腳踢進海裡。漁夫嚇得腿都軟了。|The first thing the jinni did was kick the jar into the sea. The fisherman's knees gave way.
a|happy|可是他真的守了約。他帶漁夫去一個湖，裡面有四種顏色的魚。|But he kept his word. He took the fisherman to a lake, where there were fish of four colours.
s|palace-court
a|idle|漁夫抓了四條賣給國王。廚房拿去煎，後來又要了好幾次。|He caught four, and sold them to the king. They were fried in the kitchen, and the king sent for more.
a|idle|國王覺得奇怪，自己去找那個湖。他遇到一個王子，下半身是石頭。|The king went to find the lake for himself. There he met a prince who was stone from the waist down.
a|idle|原來王子的妻子下了咒語，把整座城的人都變成了魚。|The prince's wife had put a spell on him, and turned everyone in his city into fish.
a|happy|國王破了咒語。王子站起來了，魚也都變回了人。|The king broke the spell. The prince stood up, and the fish turned back into people.
a|happy|漁夫的兒子去管國庫，兩個女兒嫁給了國王和王子。|The fisherman's son looked after the treasury, and his two daughters married the king and the prince.
@after
a|idle|大家都變回來了。這本書好喜歡這樣結束。|Everyone's themselves again. It's how this book likes to end.
a|sad|可是最前面那幾條，已經煎掉了。|But the first few had already been fried.
a|sad|那也是城裡的人。書上沒有寫他們叫什麼名字。|They were people from the city, too. The book doesn't give their names.
@nadir
g|happy|四種顏色，變回去是四種人嗎？！|Four colours! Did they turn back into four sorts of people?!
a|idle|嗯。書上說四種顏色，是四種不同信仰的人。|Mm. The book says each colour was people of a different faith.
g|idle|那他們本來就住在同一座城裡，後來又住在同一個湖裡。|So they all lived in one city, and then they all lived in one lake.
g|surprised|……等一下。煎掉的那幾條呢？！|…Wait. What about the ones that got fried?!
a|sad|我剛剛說的就是這個。|That's what I was talking about.
g|sad|廚房要先問清楚啊……不認識的魚，不可以馬上煎。|The kitchen should've checked… You mustn't fry a fish you don't know.
@ahd
g|idle|魔鬼守約了。|The jinni kept his word.
a|idle|你有想到嗎？|Did you think he would?
g|idle|沒有。我剛剛一直在等他反悔。|No. I was waiting for him to go back on it.
g|headache|他踢瓶子的時候，漁夫一定以為自己做錯了。|When he kicked that jar, the fisherman must have thought he'd made a mistake.
a|sad|嗯。腿都軟了。|Mm. His knees gave way.
g|idle|相信一個人，就是會有腿軟的時候。|That's how it is, when you trust someone. There's always a moment like that.
g|happy|他踢得好。那個瓶子，我也想踢。|I'm glad he kicked it. I'd have liked to kick that jar, too.
@vellamo
g|surprised|原來後面這麼長！有湖！有王子！還有一座城！|There was all this after it! A lake! A prince! A whole city!
a|happy|你小時候睡掉的。|You slept through it.
g|happy|我睡掉了一整座城！|I slept through an entire city!
g|idle|不過魔鬼踢瓶子那一腳最好。演了幾百年的戲，全部在那一腳裡面。|The kick's the best bit, though. Hundreds of years, all in that one kick.
a|idle|幾分？|How many points?
g|happy|九十五！扣五分，因為魔鬼後來就不見了，也沒有說他要去哪裡！|Ninety-five! Minus five, because the jinni just vanishes, and nobody says where he went!
@mizan
g|happy|白的，紅的，藍的，黃的。|White, and red, and blue, and yellow.
a|surprised|你怎麼知道是這四種？|How do you know that's what they were?
g|idle|湖就是這樣子的。你說的時候，我看到了。|It's that sort of lake. I saw it while you were talking.
g|sad|少了幾條，顏色就不一樣了。|With a few of them gone, the colours wouldn't be the same.
a|sad|……嗯。|…Mm.
g|idle|我把他們畫回去。不用名字，用顏色就可以。|I'll paint them back in. They don't need names. I can do it with colours.
@chandani
g|surprised|魚是人變的？！|The fish were people?!
g|nervous|我、我昨天晚上吃了一條魚……|I h-had a fish last night…
a|happy|是市場買的吧？那個不是。|From the market? That one wasn't.
g|nervous|真的嗎？！你確定嗎？！|Really?! Are you sure?!
a|happy|確定。|I'm sure.
g|sad|……那我明天還是先跟牠說對不起，再吃好了。|…I'll say sorry to the next one before I eat it, just in case.
@shirin
g|happy|兩個女兒，一個國王，一個王子！兒子管國庫！|Two daughters, a king, and a prince! And the son gets the treasury!
g|happy|這才叫報答！魔鬼很會嘛！|Now that's a reward! He's good at it, that jinni!
a|idle|他什麼都沒說，只帶他去了一個湖。|He never said a thing about it. He only showed him a lake.
g|surprised|對耶……他沒有邀功。|That's true… He didn't take any credit.
g|lovestruck|前面那麼凶，後面默默幫忙！這種角色最犯規了！|So fierce at first, and then he helps without a word! That's just not fair!
a|nervous|……他要殺人喔。|…He did want to kill someone.
g|happy|後來沒有嘛！|But he didn't, did he!

# end cloth
s|forest
a|idle|這個故事走到德國，海不見了，變成一片森林。|When this story got to Germany, the sea was gone. It's a forest there.
a|idle|撿到瓶子的，是一個沒錢念書的學生。他回家幫爸爸砍柴。|The one who found the bottle was a student who'd run out of money. He'd come home to help his father cut wood.
a|idle|橡樹底下有個聲音喊：「放我出去！放我出去！」|From under an oak tree a voice was calling, "Let me out! Let me out!"
a|idle|前面都一樣。妖怪要扭斷他的脖子，他把妖怪騙回了瓶子裡。|The rest's the same. The spirit wanted to break his neck, and he tricked it back into the bottle.
a|idle|妖怪說：「放了我，我讓你一輩子有錢。」學生想了想，放了他。|"Let me out," said the spirit, "and you'll be rich for life." The student thought it over, and let him go.
a|idle|妖怪送他一塊布。一面可以治傷，另一面可以把鐵變成銀子。|The spirit gave him a piece of cloth. One side healed wounds. The other turned iron into silver.
a|happy|他回去念完了書，後來變成全世界最有名的醫生。|He went back and finished his studies, and became the most famous doctor in the world.
@after
a|happy|我喜歡他先回去念書。|I like it that he went back to his lessons first.
a|sad|妖怪說過，關在瓶子裡是處罰，不是請他去住。|The spirit did say it hadn't been put there as a kindness. It was a punishment.
a|sad|可是他做錯了什麼，學生沒有問。書上也沒有寫。|But the student never asked what it had done. The book doesn't say, either.
@nadir
g|happy|是學生！而且他後來真的念完了！|He's a student! And he really did finish!
a|happy|你最喜歡這裡。|I thought you'd like that.
g|idle|他可以一直把鐵變成銀子，就不用念了。可是他還是回去了。|He could have just gone on turning iron into silver. He didn't have to study. But he went back.
g|happy|因為布只會治傷，不會告訴他為什麼會好！|Because the cloth only heals things! It doesn't tell you why they get better!
a|surprised|……這句我要記下來。|…I'm going to write that down.
g|happy|他一定每天都在拆那塊布！我也會拆！|I bet he tried to take that cloth to bits! I would!
@ahd
g|idle|一面治傷，一面變銀子。他兩面都可以用。|One side heals, and one side makes silver. He could use either.
a|idle|他當了醫生。|He became a doctor.
g|happy|那就是選了。|Then he chose.
g|idle|妖怪要扭他脖子，他還是放了他。我可能不會。|That spirit wanted to break his neck, and he still let it out. I don't know that I would.
a|sad|那後來就沒有醫生了。|Then there'd have been no doctor.
g|headache|……嗯。所以我還在想。|…Mm. That's why I'm still thinking.
@vellamo
g|happy|魔鬼也會出門耶！從海邊一路走到德國的森林！|So jinn travel, too! All the way from the sea to a forest in Germany!
a|happy|而且還是在瓶子裡。|And still in a bottle.
g|happy|故事都是這樣走的。跟著船，跟著貨，跟著話多的人。|That's how stories get about. With the ships, and the cargo, and people who talk too much.
g|idle|我在客棧說過一個。隔了兩年，有人在別的城說給我聽。結尾變了。|I told one at an inn once. Two years later, someone told it to me in another city. It had a different ending.
a|surprised|你有告訴他嗎？|Did you tell him?
g|happy|沒有！他改得比較好！|No! His was better!
@mizan
g|idle|一塊布，兩面。|A cloth with two sides.
a|idle|你喜歡哪一面？|Which side do you like?
g|idle|中間。|The middle.
a|surprised|布的中間？|The middle of a cloth?
g|happy|嗯。那裡有線。兩面都是同一條線。|Mm. That's where the thread is. It's the same thread on both sides.
g|happy|瓶子裡的人，也是這樣。要扭脖子的，跟送布的。|It's like that with the one in the bottle. He wanted to break somebody's neck, and he gave him a cloth.
@chandani
g|happy|可以治傷的布！我也想要！|A cloth that heals things! I want one, too!
g|idle|小驢子的腳常常被石頭刮到。擦一下就好了！|The little donkeys are always scraping their legs on stones. I could just wipe them better!
a|happy|另一面還可以變銀子。|And the other side makes silver.
g|idle|那面不用。會不會不小心擦到，驢子變成銀的？！|I don't need that side. What if I got it wrong, and ended up with a silver donkey?!
a|happy|……書上說只有鐵。|…The book says it only works on iron.
g|happy|呼！那驢蹄鐵小心一點就好！|Phew! Then I'll just be careful with their shoes!
@shirin
g|happy|學生！念到一半沒有錢了！這個我懂！|A student who ran out of money halfway through! I know what that's like!
a|idle|你也是？|You, too?
g|idle|我是看到同事的弟弟啦。成績好好，最後去搬貨。|It was the brother of a girl at work. Such good marks, and he ended up carrying crates.
g|sad|他也應該撿到一個瓶子的。|He should've found a bottle, too.
a|sad|……嗯。|…Mm.
g|happy|不過如果是我，會先問：「一輩子有錢」，是一個月多少？|But if it was me, I'd have asked first. "Rich for life" is how much a month?

# end first-hundred
s|shoreline|ocean
a|idle|這一段是我自己寫的。漁夫沒有把瓶子丟進海裡，也沒有打開。|I wrote this one myself. The fisherman didn't throw the jar into the sea, and he didn't open it.
a|idle|他坐下來，問：「第一個一百年，你在想什麼？」|He sat down. "That first hundred years," he asked, "what did you think about?"
a|sad|瓶子裡安靜了好久。魔鬼說：「我在想，外面還有沒有下雨。」|The jar was silent for a long time. "I wondered if it still rained out there," said the jinni.
a|idle|漁夫說：「有。昨天才下過。」他就說了昨天的雨。|"It does," said the fisherman. "It rained yesterday." And he told him about yesterday's rain.
s|shoreline-dusk|ocean
a|idle|第二天他又來了。撒完四次網，就坐下來說一點，聽一點。|Next day he came again. He cast his net four times, then sat down to talk a little, and listen a little.
a|idle|他太太每天多給他一塊餅，從來沒有問是給誰的。|Every day his wife gave him an extra piece of bread, and never asked who it was for.
a|idle|有一天，魔鬼問他：「你今天的網，有沒有撈到東西？」|Then one day the jinni asked, "Did you catch anything today?"
a|happy|那是他第一次問別人的事。漁夫就把蓋子打開了。|It was the first time he'd asked about somebody else. So the fisherman opened the jar.
@after
a|nervous|我常常想，如果有一個好凶的王，誰的話都不聽，我要跟他說什麼。|I often think about it. If there was a fierce king who wouldn't listen to anyone, what would I say to him?
a|idle|求他，他不聽。罵他，他更生氣。可是故事，他也許會想聽完。|If you beg, he won't hear. If you shout, he'll get angrier. But he might want to hear how a story ends.
a|sad|不過每天去說故事的人，家裡也有人在等。所以我寫了那塊餅。|Only, somebody's waiting at home for whoever goes and tells it. That's why I put in the bread.
@nadir
g|surprised|姊，你要去跟很凶的王說故事？！|You're going to go and tell stories to a fierce king?!
a|nervous|我只是想想。|I'm only thinking about it.
g|idle|……要帶兩個故事。一個說完了他還在生氣，就說第二個。|…Take two. If he's still angry after the first one, you can start on the second.
a|happy|如果還在生氣呢？|And if he's still angry then?
g|happy|那你就停在中間！說：「明天再說！」他就不能對你怎麼樣了！|Stop in the middle! Say, "I'll tell you the rest tomorrow!" Then he can't do anything to you!
a|surprised|……你這個辦法，好像有人用過。|…I believe somebody's tried that.
g|idle|嗯。可是我會在門外等。你說完要出來。|Mm. But I'll be waiting outside. You have to come out when you've finished.
@ahd
g|idle|他等到魔鬼問別人的事，才打開。|He waited till the jinni asked about someone else. Then he opened it.
a|idle|嗯。你覺得可以嗎？|Mm. Was that all right, do you think?
g|idle|可以。他有看清楚。不是心軟而已。|Yes. He'd looked carefully. It wasn't just that he felt sorry for him.
g|headache|你剛剛說的那個很凶的王。|That fierce king you were talking about.
a|nervous|我只是想像。|I was only imagining.
g|idle|你想像的時候，我站在哪裡？|When you imagine it, where am I standing?
a|surprised|……我沒有想到要站人。|…I never thought of putting anyone there.
g|happy|那我站門口。你進去，我在外面。|By the door. You go in and talk, and I'll be by the door.
@vellamo
g|sad|「外面還有沒有下雨」……你讓我先擦一下。|"I wondered if it still rained out there"… Wait, let me wipe my eyes.
a|nervous|茶要不要熱的？|Shall I warm up your tea?
g|sad|關了幾百年，想的是下雨。不是寶藏，也不是報仇。滿分。|Hundreds of years, and it's the rain he thinks about. Not treasure, and not revenge. Full marks.
g|idle|那個凶王的事，你有認真想過對不對。|You've really thought about that fierce king, haven't you?
a|nervous|……一點點。|…A little.
g|happy|那我跟你說！他一打呵欠，你就停！這是我聽故事聽到睡著的經驗！|Then take my advice! The minute he yawns, stop! I should know, I'm the one who falls asleep!
@mizan
g|happy|瓶子上有一個小洞。|There's a little hole in the jar.
a|idle|我沒有寫到洞。|I didn't write a hole.
g|idle|有。他們在說話。聲音要從一個地方進去。|There is. They're talking. The sound has to get in somewhere.
a|surprised|……你說得對。|…You're right.
g|idle|第一天只有一點點。他們天天講話，就磨大了。|It's tiny, the first day. They talk every day, and it gets worn bigger.
g|happy|最後他打開蓋子，其實裡面的人已經出來一半了。|By the time he takes off the lid, the one inside's already halfway out.
a|sad|（低頭看了一會兒自己的茶杯）……嗯。|(looking down into her cup for a while) …Mm.
@chandani
g|happy|他問了！他問漁夫有沒有抓到魚！|He asked! He asked if the fisherman caught anything!
a|happy|嗯。|Mm.
g|happy|所以他變好了！會問別人吃飽沒，就是好人了！|So he's nice now! If you ask people whether they've had enough to eat, you're nice!
a|surprised|……我寫了好久，你一句就說完了。|…It took me ages to write that, and you've said it in one go.
g|idle|你剛剛說的那個凶王，我也去！我帶烤餅！|That fierce king you talked about, I'm coming, too! I'll bring flatbread!
a|happy|帶餅去做什麼？|What for?
g|laughing|他說不定只是餓了！哇嘎嘎！|He might just be hungry! Wakakaka!
@shirin
g|sad|太太每天多給一塊餅……從來沒有問……|Every day, an extra piece of bread… And she never asked…
g|lovestruck|這才是愛情！寫在這麼小的地方！|Now that's love! And you hid it in such a small place!
a|happy|你有看到。|You noticed.
g|happy|我當然有看到！我專門看這種的！|Of course I noticed! It's what I look for!
g|idle|……那個很凶的王，不要自己去喔。|…Don't go and see that fierce king by yourself.
a|nervous|我說了，只是想想。|I told you, I'm only thinking about it.
g|idle|想的時候也不要自己去。把我們也想進去。|Don't go by yourself when you're thinking about it, either. Think us in as well.
`
});
