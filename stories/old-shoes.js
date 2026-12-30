/* 〈丟不掉的鞋子〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   每段猜「這次又會出什麼事」。原本鄰居太太是流產,這裡改成孩子提早出生、平安。
   三個結尾:古書的證明／《一千零一夜》裡鞋子是法官的／鞋子自己說(Ariadne 的頁邊註)。 */
TEA.stories.push({
  id: 'old-shoes',
  title: '丟不掉的鞋子|The Shoes That Kept Coming Back',
  blurb: '全城最小氣的人，終於想丟掉他的破鞋子了。他丟了四次。每一次，鞋子都會自己回來，還帶著一張罰單。|The meanest man in town has finally decided to throw out his dreadful old shoes. He tries four times. Every time they come back, and they bring a fine with them.',
  region: 'arab', place: '伊拉克與埃及|Iraq and Egypt',
  origin: '阿拉伯世界很有名的笑話，鞋子的主人叫阿布．卡西姆。十五世紀初，敘利亞作家伊本．希賈把它收進一本趣聞集《書頁的果實》。到今天，阿拉伯人還會用「坦布里的鞋子」形容甩不掉的麻煩。|A famous joke all over the Arab world. The shoes belong to a man called Abu Kasim al-Tanburi. Ibn Hijja, a Syrian writer, put it in his book of curiosities, Fruits of the Leaves, in the early fifteenth century. People still say "Tanburi\'s shoes" about trouble that you can\'t shake off.',
  history: '《一千零一夜》有一份手抄本，裡面的鞋子是法官的，最後連法官都逃出城了。十九世紀，這個故事傳到歐洲和美國，登上雜誌。原本有一位鄰居太太被鞋子嚇到，失去了孩子，Ariadne 改成孩子平安出生。鞋子自己說話的版本，也是她寫的。|In one manuscript of the Arabian Nights the slipper belongs to the judge himself, and in the end he has to flee the city. By the nineteenth century the joke had reached the magazines of Europe and America. In the old versions a neighbour is so startled by the shoes that she loses her baby. Ariadne has the baby born safely. The version told by the shoes is hers, too.',
  parts: ['二十年', '玫瑰水', '水溝', '半夜的洞', '屋頂上的貓'],
  endings: [
    { id: 'paper', title: '一張證明|A Certificate', hint: '他要法官寫下來：我跟鞋子沒有關係。|He asks the judge to put it in writing: these shoes are nothing to do with me.', source: '伊本．希賈《書頁的果實》，十五世紀|Ibn Hijja, Fruits of the Leaves, 15th century' },
    { id: 'judge', title: '法官的鞋子|The Judge\'s Shoes', hint: '另外一本書說，前面全錯了。|Another book says that we\'ve got it all wrong.', source: '《一千零一夜》的一份手抄本|a manuscript of the Arabian Nights' },
    { id: 'shoes', title: '鞋子說的|What the Shoes Said', hint: '從頭到尾，沒有人問過鞋子。|All this time, and nobody\'s asked the shoes.', source: 'Ariadne 的頁邊註|Ariadne\'s marginalia' }
  ],
  script: `
# open
a|happy|今天說一雙鞋子。是全城最有名的鞋子。|Today, a pair of shoes. The most famous shoes in town.
a|happy|主人把它們丟了四次。每一次，它們都自己回來了。|Their owner throws them out four times. And every time, they come back by themselves.
@nadir
g|surprised|自己走回來？！鞋子裡面沒有腳耶！|They walk back?! But there aren't any feet in them!
a|happy|所以要請你幫忙想一想。|That's why I need you to help me think.
g|happy|好！我先假設裡面有老鼠！|All right! My first theory is mice!
@ahd
g|idle|丟掉的東西，為什麼會回來？|Why would something come back, if you've thrown it away?
a|happy|因為每個人都認得那是誰的。|Because everybody knows whose it is.
g|idle|……嗯。那就很難丟。|…Mm. Then it's hard to throw away.
@vellamo
g|happy|鞋子的故事！賣不掉的那種，還是搶著要的那種？|Shoes! The sort you can't sell, or the sort people fight over?
a|happy|送人都沒有人要的那種。|The sort you couldn't give away.
g|happy|哈哈！那種我最會寫廣告了！|Ha! I write the best advertisements for that sort!
@mizan
g|idle|鞋子放久了，會變成腳的形狀。|If you keep shoes for long enough, they turn into the shape of the foot.
a|happy|這一雙放了二十年。|This pair was kept for twenty years.
g|happy|那已經不是鞋子了。是他的腳。|Then they aren't shoes. They're his feet.
@chandani
g|surprised|會自己回家的鞋子？！跟小黑一樣！|Shoes that come home by themselves?! Just like Blackie!
a|happy|小黑回來的時候，會害你被罰錢嗎？|Does Blackie get you fined when he comes back?
g|nervous|……會要賠花盆。|…I do have to pay for flowerpots.
@shirin
g|happy|丟鞋子？我懂！我也有一雙，丟了三年還沒有丟掉！|Throwing out shoes? I know! I've been throwing out one pair for three years!
a|surprised|也會自己回來嗎？|Do they come back, too?
g|nervous|沒有，是我自己從袋子裡拿回來的。|No. I take them out of the bag again.

# recap
a|idle|我先把前面的線拉一遍。|Let me run the first part of the thread through my fingers.
s|market-stall
a|idle|卡西姆好有錢，又好小氣。一雙破鞋子，他穿了二十年。|Kasim's very rich, and very mean. He's worn one dreadful pair of shoes for twenty years.
a|idle|他拿錯了法官的新鞋，被罰錢。他一生氣，就想把舊鞋丟掉。|He took the judge's new shoes by mistake, and was fined. He was so cross that he threw the old ones out.
a|happy|丟進河裡，打破玫瑰水。丟進水溝，街上淹水。埋起來，被當成小偷。|In the river, they broke his rose water. In the drain, they flooded the street. Buried, they got him arrested.
a|surprised|放在屋頂上，被貓叼走，又掉下來。現在，他抱著鞋子來找法官。|On the roof, a cat took them, and dropped them. So now he's come to see the judge, with the shoes in his arms.
@nadir
g|happy|我算過了！罰款加起來，可以買四十雙新鞋！|I've worked it out! For what he's paid in fines, he could've bought forty pairs!
g|idle|說吧，今天是哪一種結尾？|Go on. Which ending is it today?
@ahd
g|idle|我記得。他還沒有走到法官面前。|I remember. He hadn't got to the judge yet.
g|happy|回來的路上，我看了一下自己的鞋。還可以穿。|I had a look at my own shoes on the way here. They'll do.
@vellamo
g|happy|我在商會說了一遍，大家現在都在看彼此的鞋子！|I told it at the guild, and now they're all looking at one another's shoes!
g|happy|快點，換一個結尾，我要回去接著說！|Quick, another ending, so that I can go back and tell them!
@mizan
g|idle|我把那雙鞋畫下來了。補丁比鞋子還多。|I drew those shoes. There are more patches than shoe.
g|happy|換一種結尾，我再補一塊。|Tell me another ending, and I'll add a patch.
@chandani
g|happy|貓後來有沒有吃到真的肉乾？！我想了好幾天！|Did the cat ever get any real dried meat?! I've been thinking about it for days!
g|nervous|啊，先說鞋子。貓等一下再說。|Oh, shoes first. The cat can wait.
@shirin
g|happy|我回去把那雙鞋又拿出來看了一次！|I went home, and got my old pair out again for another look!
g|sad|……又放回去了。你說吧。|…And put them back. Go on.

# 1
s|market-stall
a|idle|從前有個商人叫卡西姆。他好有錢，可是他是全城最小氣的人。|There was once a merchant called Kasim. He was very rich, and he was the meanest man in town.
a|happy|他有一雙鞋，穿了二十年。破了就補，補丁上面再加補丁。|He'd worn the same shoes for twenty years. When they split, he had them patched. Then he had the patches patched.
a|happy|鞋子變得好重好醜。大家聽到腳步聲，就知道是他來了。|They'd grown so heavy and so ugly that people knew who was coming by the sound.
a|sad|如果是我寫，會先寫補鞋的老鞋匠。一雙鞋補了二十年，縫得好整齊。|If I were writing it, I'd start with the old cobbler. Twenty years on one pair, and such neat stitches.
s|private-courtyard
a|idle|有一天，他去澡堂洗澡。朋友笑他說：「你買雙新鞋吧！我出錢！」|One day he went to the baths. "Do buy some new shoes!" said a friend, laughing. "I'll pay!"
a|surprised|洗完出來，他的破鞋子不見了。那裡放著一雙好漂亮的新鞋。|When he came out, his old shoes were gone. In their place was a beautiful new pair.
q|那雙新鞋是誰的？|Whose are the new shoes?
o|朋友送他的|A present from his friend
a|happy|朋友送的！卡西姆也這樣想，高高興興就穿走了。|From his friend! That's what Kasim thought, too. He put them on, and went home happy.
a|nervous|其實是法官的。法官剛好也在裡面洗澡。|They were really the judge's. He happened to be in there, having a bath.
o|法官的|The judge's
a|surprised|法官的，對了！卡西姆還以為是朋友送的，高高興興就穿走了。|The judge's is right! Kasim thought that they were from his friend. He put them on, and went home happy.
o|澡堂借人穿的|The baths lend them out
a|happy|借人穿的！卡西姆要是知道有這種好事，天天都會來。|Lent out! If Kasim had known about that, he'd have come every day.
a|nervous|其實是法官的。卡西姆以為是朋友送的，高高興興就穿走了。|They were really the judge's. Kasim thought that they were from his friend, and wore them home.
q|end
r
a|nervous|法官洗完出來，只找到一雙破鞋。全城都知道那是誰的。|When the judge came out, all he could find was a dreadful old pair. And the whole town knew whose they were.
a|idle|卡西姆被罰了一大筆錢。他把破鞋子領回家，好生氣好生氣。|Kasim had to pay a great big fine. He was given his old shoes back, and he was furious.
@nadir
g|happy|用腳步聲認人！我也會！我姊走路是一重一輕！|Knowing people by their footsteps! I can do that! My sister goes heavy, light, heavy, light!
a|surprised|……我是嗎？|…Do I?
g|happy|嗯！端茶的時候才會變成一樣！|Mm! They're only even when you're carrying tea!
@ahd
g|idle|不是自己的，要先問。|If it isn't yours, you ask first.
g|headache|不過他是真的以為那是送他的。法官應該聽他說完。|But he did think it was a present. The judge ought to have let him finish.
@vellamo
g|happy|有錢又小氣！這種客人我認識！摸三次，問五次，不買！|Rich, and mean! I know that customer! He feels it three times, asks five times, and doesn't buy!
g|happy|二十年喔……鞋子比我的學徒還資深。|Twenty years… Those shoes have been working longer than my apprentices.
@mizan
g|happy|補丁上面再加補丁。那雙鞋一直在長大。|Patches on patches. Those shoes have been growing.
g|idle|不知道最裡面那一層，還在不在。|I wonder if the innermost layer's still there.
@chandani
g|nervous|他好像只有一雙鞋……有錢人不是都有好多雙嗎？|He's only got one pair… Don't rich people have lots?
g|idle|是不是沒有人教過他，錢可以拿來用？|Maybe nobody ever told him that you can use money.
@shirin
g|happy|這種客人我們最多！存好多錢，然後問筆可不可以帶回家！|We've got lots like that! They've saved a fortune, and they ask if they can keep the pen!
g|lovestruck|不過聽腳步聲就知道是誰……這個放在別的故事裡，好浪漫喔。|Knowing somebody by their footsteps, though… In any other story, that would be so romantic.

# 2
s|shoreline-dusk
a|idle|卡西姆拿著鞋子，走到河邊。他說：「都是你們害的！」|Kasim took the shoes down to the river. "This is all your fault!" he said.
a|happy|撲通！兩隻鞋子都沉下去了。他覺得自己好聰明，一毛錢都沒花。|Splash! Down they both went. He thought that he was very clever. It hadn't cost him a penny.
s|shoreline
a|idle|第二天，漁夫拉網子，好重。漁夫說：「一定是大魚！」|The next day, a fisherman hauled in his net. It was very heavy. "It must be a big one!" he said.
a|sad|拉上來一看，是一雙鞋。鞋底的釘子還把網子勾破了。|He pulled it up, and it was a pair of shoes. And the nails had torn his net.
a|happy|漁夫說：「這是卡西姆的！」他就好心送回去。|"These are Kasim's!" he said. And he was kind enough to take them back.
a|idle|卡西姆不在家，窗戶開著。漁夫就把鞋子從窗戶丟了進去。|Kasim was out, but the window was open. So the fisherman threw them in.
q|鞋子丟進去以後，怎麼了？|What happened when the shoes went in?
o|打破了他最貴的東西|They broke the dearest thing he had
a|surprised|最貴的東西，對了！窗戶旁邊的架子上，放著他剛買的玫瑰水。|The dearest thing he had, that's right! On the shelf by the window was the rose water that he'd just bought.
o|剛好落在鞋架上|They landed neatly on the shoe rack
a|happy|落在鞋架上！漁夫也是這樣瞄準的。可惜旁邊還有一個架子。|On the shoe rack! That's what the fisherman was aiming for. But there was another shelf beside it.
a|surprised|上面放著他剛買的玫瑰水，全家最貴的東西。|And on it was the rose water that he'd just bought. It was the dearest thing in the house.
o|打到他的頭|They hit him on the head
a|happy|打到他的頭！他那時候不在家，算他運氣好。也不算好啦。|On the head! He was out, so he was lucky. Well, not that lucky.
a|surprised|鞋子打到的，是他剛買的玫瑰水。那是全家最貴的東西。|What they hit was the rose water that he'd just bought. It was the dearest thing in the house.
q|end
@nadir
g|happy|先掉進水裡，會吸水！所以丟進窗戶的時候，比昨天還要重！|They've been in the water, so they've soaked it up! They're even heavier than they were yesterday!
g|nervous|很重的東西，飛進一個房間……我不喜歡這個條件。|Something very heavy, flying into a room… I don't like the look of that.
@ahd
g|idle|漁夫是好人。網子破了，還送回來。|He's a good man. His net's torn, and he still took them back.
g|headache|可是不應該從窗戶丟。應該放在門口。|But he shouldn't have thrown them in. He should've left them at the door.
@vellamo
g|nervous|從窗戶丟？！窗戶旁邊都是放貨的啊！|Through the window?! That's where everybody keeps their stock!
g|nervous|我現在就想回家關窗戶！|I want to go home and shut mine right now!
@mizan
g|idle|他把鞋子往下丟。漁夫把鞋子往裡面丟。|He threw them down. The fisherman threw them in.
g|happy|是一個圓。只是有一點歪。|It's a circle. It's just a little crooked.
@chandani
g|happy|漁夫好好喔！我撿到東西也會送回去！|What a nice fisherman! I take things back, too, when I find them!
g|nervous|……我也會從窗戶丟。以後我不丟了。|…I throw them in at the window, too. I won't any more.
@shirin
g|nervous|他省了一毛錢，然後呢？我有不好的預感。|So he saved a penny. And then? I've got a bad feeling about this.
g|idle|我們錢莊有一句話：最便宜的辦法，後面都有賬單。|We've got a saying at the bank. The cheapest way always sends a bill later.
@then
r
a|sad|鏘！六十個瓶子全破了。那些玫瑰水，他本來要賣三倍的價錢。|Crash! All sixty bottles. He'd been going to sell them for three times what he paid.

# 3
s|private-courtyard-dusk
a|idle|玫瑰水流了一地，整條街都好香。卡西姆坐在門口，一直哭。|There was rose water all over the floor. The whole street smelled lovely. Kasim sat on his doorstep and wept.
a|angry|卡西姆對鞋子說：「你們再也不要回來！」|"Don't you ever come back!" he said to the shoes.
a|idle|到了晚上，他偷偷走到街角，把鞋子塞進水溝裡。|That night he crept to the corner of the street, and pushed them down the drain.
a|happy|塞得好深好深。他拍拍手說：「這次沒有人會撈到了。」|He pushed them in very, very deep. "Nobody will fish them out of there," he said, dusting his hands.
q|過了兩天，街上怎麼了？|What happened in the street two days later?
o|水溝裡傳出香味|A lovely smell came from the drain
a|happy|香味！鞋子上真的還有玫瑰水的味道。可是大家先看到的，是水。|A lovely smell! They did still smell of roses. But what people noticed first was the water.
a|surprised|鞋子把水溝塞住了。水流不出去，整條街都淹了。|The shoes had blocked the drain. The water had nowhere to go, and the whole street was flooded.
o|老鼠搬進去住|Mice moved into them
a|happy|老鼠搬進去！二十年的鞋子，有好多房間。可惜牠們來不及搬。|Mice! They'd have had plenty of rooms, in shoes that old. But there wasn't time.
a|surprised|鞋子把水溝塞住了。水流不出去，整條街都淹了。|The shoes had blocked the drain. The water had nowhere to go, and the whole street was flooded.
o|整條街都淹水|The whole street was flooded
a|surprised|淹水，對了！鞋子把水溝塞得滿滿的，水流不出去了。|Flooded is right! The shoes had filled up the drain, and the water had nowhere to go.
q|end
r
s|market-stall
a|nervous|麵包店淹了，布店也淹了。工人挖了半天，拉出一雙鞋。|The baker's was flooded, and so was the draper's. The workmen dug for half a day, and pulled out a pair of shoes.
a|happy|大家一起說：「是卡西姆的！」他又被罰錢，還要賠整條街。|"They're Kasim's!" said everybody. So he was fined again, and he had to pay the whole street.
a|sad|我總會想到麵包店的人。他半夜就起來揉麵了，早上全部泡在水裡。|I always think of the baker. He'd been up since midnight with his dough, and by morning it was all under water.
@nadir
g|happy|水溝窄，鞋子大，水的量不變！一定會滿出來！這個可以算！|Narrow drain, big shoes, same amount of water! It's bound to overflow! You can work it out!
g|idle|應該先量一下水溝的。他每次都沒有先試。|He should've measured the drain. He never tests anything first.
@ahd
g|angry|自己的東西，塞給整條街。這樣不對。|It was his, and he stuffed it down everybody's drain. That's wrong.
g|idle|罰他，應該。這次我站在法官那邊。|He should be fined. I'm with the judge this time.
@vellamo
g|surprised|布店也淹了？！那些布！！那些布怎麼辦！！|The draper's, too?! The cloth!! What about the cloth!!
g|sad|……我這次笑不出來。布泡水，一年的本錢就沒有了。|…I can't laugh at that. One soaking, and there goes a year's money.
@mizan
g|idle|水本來是一條線。鞋子放進去，就變成一面了。|The water used to be a line. Then they put the shoes in, and it was a sheet.
g|happy|整條街都會有倒影。這個我想看。|The whole street would've had a reflection. I'd like to have seen that.
@chandani
g|sad|麵包都泡水了……要揉好久的耶……|All that bread… And it takes so long to knead…
g|happy|泡水的麵包，驢子會吃！叫他送來我這裡！|Donkeys eat soggy bread! Tell him to bring it to me!
@shirin
g|nervous|賠整條街！那張賬單要黏三張紙才寫得下！|The whole street! You'd have to stick three sheets together to write that bill!
g|happy|如果是我，我會先問他：「叔叔，一雙新鞋多少錢？」|If it were me, I'd just ask him, "How much is a new pair, uncle?"

# 4
s|private-courtyard-dusk
a|idle|卡西姆心想：「水會把鞋子送回來。那土總不會吧。」|Water brings them back, thought Kasim. But surely earth won't.
a|idle|半夜，他拿著一盞小燈，在自己家的院子裡挖洞。|In the middle of the night he took a little lamp, and began to dig in his own yard.
a|nervous|沙，沙，沙。他一邊挖，一邊看有沒有人在看。|Scrape, scrape, scrape. He kept looking round, to see if anyone was watching.
a|happy|他把鞋子放進洞裡，蓋上土，還拍了兩下，拍得好小力。|He laid the shoes in the hole, covered them up and gave them two very gentle pats.
a|sad|他小聲說：「再見。不要再回來了。」這是他第一次好好跟它們說再見。|"Goodbye," he whispered. "Don't come back." It was the first time that he'd said a proper goodbye.
a|surprised|隔壁的窗戶亮了。鄰居趴在牆上，看到他鬼鬼祟祟的。|A light went on next door. The neighbour looked over the wall, and saw him creeping about.
q|鄰居以為他在做什麼？|What does the neighbour think he's doing?
o|挖寶藏|Digging up treasure
a|surprised|挖寶藏，對了！有一種說法就是這樣。寶藏要交給官府，不可以自己藏。|Treasure is right! They tell it that way in some places. You had to hand it in. You weren't allowed to keep it.
o|種樹|Planting a tree
a|happy|半夜種樹！要是鄰居心地這麼好，他今天晚上就能睡覺了。|A tree, at midnight! If the neighbour had thought so kindly of him, he'd have got some sleep.
a|nervous|有人說鄰居以為他在挖寶藏。有人說以為他要挖牆偷東西。|Some say that the neighbour thought it was treasure. Some say he thought that Kasim was breaking in.
o|挖他家的牆，要偷東西|Digging through the wall, to rob him
a|surprised|挖牆偷東西，對了！最老的書就是這樣寫的。鄰居嚇得一直叫。|Digging through the wall is right! That's how the oldest book tells it. He shouted the place down.
q|end
@nadir
g|nervous|半夜，小燈，挖洞，還一直回頭看。這個數據看起來就是壞人。|Midnight, a little lamp, digging, and looking over his shoulder. On that evidence, he's a crook.
g|happy|可是我半夜去看星星，也是這樣！|But I look just like that when I go to watch the stars!
@ahd
g|idle|他拿燈，還弄出聲音。鄰居當然會醒。|He had a light, and he made a noise. Of course they woke up.
g|headache|為什麼不白天挖？白天挖，就只是挖洞。|Why not dig by day? By day, it's only a hole.
@vellamo
g|happy|哈哈哈！挖自己家的院子，挖得像小偷！|Ha ha ha! He's digging in his own yard, and he looks like a burglar!
g|happy|這個演員好！沒有台詞，全靠背影！|What an actor! No lines, and it's all in the back!
@mizan
g|happy|洞是鞋子的形狀嗎？|Is the hole shaped like a shoe?
g|idle|如果是，就會剛剛好。他一定是挖成圓的，才要挖那麼久。|If it were, it'd be just right. I expect he dug a round one. That's why it took so long.
@chandani
g|nervous|小黑藏蘿蔔也是這樣！一直看後面！|Blackie's like that when he hides carrots! He keeps looking behind him!
g|happy|然後他自己忘記埋在哪裡，在那邊一直叫！|And then he forgets where, and stands there yelling!
@shirin
g|happy|鄰居趴在牆上看！這種鄰居哪裡都有！|The neighbour's looking over the wall! There's one in every street!
g|happy|……我也會看啦。可是我會先聽完再去說！|…All right, I would, too. But I'd listen to all of it before I told anyone!
@then
r
a|nervous|鄰居叫來了士兵。他們把洞挖開一看，是一雙鞋。|The neighbour called the guards. They dug up the hole, and found a pair of shoes.
a|sad|沒有人相信他半夜在埋鞋子。他又被罰錢了。|Nobody believed that he'd been burying shoes at midnight. He was fined again.
a|happy|士兵走的時候，還好心把鞋子擦乾淨，放回他手上。|The guards kindly wiped the shoes clean before they left, and put them back in his hands.

# 5
s|watchtower
a|idle|卡西姆說：「我要把它們燒掉！」可是泡過水的鞋子，燒不起來。|"I'll burn them!" said Kasim. But they were still soaking wet, and they wouldn't burn.
a|idle|他只好把鞋子放在屋頂上曬太陽，等它們乾。|So he had to put them up on the roof, and wait for the sun to dry them.
a|happy|太陽曬了一整個早上。鞋子變得硬硬的，黑黑的，有一點鹹鹹的味道。|They lay in the sun all morning. They went hard, and dark, and they smelled a little salty.
a|surprised|一隻貓走過來，聞了聞。牠覺得是肉乾。|Along came a cat, and had a sniff. She thought that they were dried meat.
q|貓叼著鞋子跳到隔壁屋頂。然後呢？|She jumped for the next roof, with a shoe in her mouth. And then?
o|太重了，掉下去了|It was too heavy, and it fell
a|surprised|掉下去了，對了！貓忘記那一隻鞋，比牠自己還重。|It fell is right! She'd forgotten that the shoe weighed more than she did.
o|拿回窩裡當床|She made a bed of it
a|happy|當床！剛好睡得下一隻貓。要是牠跳得過去就好了。|A bed! It'd just fit a cat. If only she'd made the jump.
a|surprised|可惜那隻鞋比牠還重。牠跳到一半，鞋子就掉下去了。|But it weighed more than she did. Halfway across, down it went.
o|咬不動，還給他|It was too tough, so she gave it back
a|happy|還給他！二十年的皮，真的咬不動。可是牠還沒有開始咬。|She gave it back! It would have been tough, after twenty years. But she never got to try.
a|surprised|那隻鞋比牠還重。牠跳到一半，鞋子就掉下去了。|It weighed more than she did. Halfway across, down it went.
q|end
r
s|private-courtyard
a|nervous|咚！鞋子掉在隔壁太太的腳邊。她快要生孩子了，嚇了好大一跳。|Thud! It landed at the feet of the lady next door. She was soon to have a baby, and it gave her a terrible fright.
a|happy|那天晚上，孩子提早出生了。是個女孩，哭得比誰都大聲。|The baby came early, that same night. It was a girl, and she cried louder than anyone.
a|angry|孩子的爸爸又氣又高興，拿著鞋子就去告狀。|Her father was very angry, and very happy. He picked up the shoe, and went straight to the judge.
s|diwan-governors-office
a|sad|卡西姆的錢罰光了。他抱著兩隻鞋子，自己走去找法官。|Kasim had nothing left to pay with. He took both shoes in his arms, and went to see the judge himself.
@nadir
g|surprised|河，水溝，土，屋頂！他試了四種方法，結果全部一樣！|River, drain, earth, roof! Four methods, and they all gave the same result!
g|idle|那問題就不在方法。是別的東西一直沒有換。|Then it isn't the method. There's something else that he's never changed.
@ahd
g|happy|孩子沒事。|The baby's all right.
g|idle|他這次自己走去。沒有人抓他。這個算好的。|He went by himself this time. Nobody dragged him. That's something.
@vellamo
g|happy|用小貓收尾！前面都是人，這裡換成貓，節奏對！|A cat for the last one! It's been people all the way, and then a cat. Good timing!
g|happy|還多了一個小寶寶！九十五分！看結尾再加！|And there's a baby! Ninety-five! And more, if the ending's good!
@mizan
g|happy|鞋子去過河裡，土裡，天上。|Those shoes have been in the river, and in the earth, and in the sky.
g|idle|卡西姆一直在家。它們比他去過更多地方。|And Kasim's been at home. They've seen more of the world than he has.
@chandani
g|surprised|貓！！貓有沒有受傷？！|The cat!! Was the cat hurt?!
a|happy|沒有。牠蹲在屋頂上，裝作不認識那隻鞋。|No. She sat on the roof, and pretended that she'd never seen that shoe before.
g|happy|太好了！！小寶寶也太好了！！|Oh good!! And the baby, too!!
@shirin
g|happy|生了！是女孩！而且哭好大聲！|A baby! A girl! And a loud one!
g|happy|她長大以後，一定每天都要講：「我是被鞋子嚇出來的！」|She'll tell everyone, all her life, "A shoe frightened me into the world!"

# fork
a|happy|法官看到他，也看到那雙鞋。兩個人都嘆了一口氣。|The judge saw him, and he saw the shoes. They both sighed.
a|idle|後來怎麼了，有好幾種說法。有一種連主人都不一樣。|There are several ways that it ends. In one of them, the shoes aren't even his.
a|happy|你想聽哪一種？|Which would you like?

# end paper
s|diwan-governors-office
a|idle|卡西姆把鞋子放在法官的桌子上。桌子響了一聲。|Kasim put the shoes on the judge's desk. The desk creaked.
a|idle|卡西姆說：「請幫我寫一張證明。」|"Please write me a certificate," he said.
a|happy|他說：「從今天起，我跟這雙鞋沒有關係。它們再做什麼，請去罰它們。」|"From today, these shoes are nothing to do with me. If they do anything else, please fine them."
a|surprised|法官聽完，笑到鬍子都在抖。他真的寫了，還蓋了章。|The judge laughed till his beard shook. And he really did write it. He even put his seal on it.
a|happy|他還送卡西姆一份禮物。書上沒寫是什麼，我猜是一雙新鞋。|He gave Kasim a present, too. The book doesn't say what. I think it was a new pair of shoes.
a|idle|法官問：「還有誰有話要說？」漁夫在最後面，舉起他的破網子。|"Has anyone else got anything to say?" said the judge. At the back, the fisherman held up his torn net.
a|sad|可是大家都笑著走出去了，沒有人看到。|But everybody was going out, laughing, and nobody saw.
@after
a|sad|玫瑰水和麵包都有人說過了。那張破網子，沒有人提起。|We've heard all about the rose water, and the bread. Nobody ever mentions the net.
a|sad|他只是好心，把別人的東西送回去。|He was only being kind, and taking somebody's things back.
@nadir
g|surprised|證明有用嗎？！鞋子又不識字！|Does the certificate work?! The shoes can't read!
a|happy|那是給大家看的。鞋子看不看得懂，沒有關係。|It's for everybody else. It doesn't matter if the shoes can't read it.
g|happy|啊！所以他換掉的是「大家怎麼想」！終於找到沒有換過的那個東西了！|Oh! So what he's changed is what people think! That's the thing he'd never changed!
g|idle|……姊，你可以也幫我寫一張嗎？「我跟那次打翻墨水沒有關係。」|…Sis, could you write me one? "I had nothing to do with the ink."
a|nervous|那個有關係。|You had everything to do with the ink.
g|nervous|……好啦。|…All right.
@ahd
g|idle|我不同意。東西是他的，不可以一張紙就不是了。|I don't agree. They're his. A bit of paper can't change that.
a|idle|那你覺得要怎麼辦？|Then what should he do?
g|idle|先賠漁夫的網子。那個最早，也沒有人賠。|Pay for the net first. That was the first thing, and nobody's paid for it.
g|headache|鞋子……收好就好了。放在櫃子裡，也不會怎樣。|And the shoes… He could just put them away. They'd do no harm in a cupboard.
a|surprised|……對耶。他從來沒有想過要收起來。|…You're right. He never once thought of keeping them.
g|happy|嗯。最簡單的，大家都不會說。|Mm. Nobody ever says the simplest thing.
@vellamo
g|happy|哈哈哈！還蓋章！這個法官我喜歡！|Ha ha ha! With a seal on it! I like this judge!
g|happy|「它們再做什麼，請去罰它們」！最佳台詞，加五分！|"Please fine them"! Best line of the night! Five extra points!
a|idle|所以是滿分嗎？|Full marks, then?
g|idle|扣三分。漁夫那張網子，要有人賠。|I'm taking off three. Somebody ought to pay for that net.
g|idle|我們出門在外，東西掉了都是這種人送回來的。他們最不會開口。|When you're on the road and you lose something, that's who brings it back. And they never ask for anything.
a|sad|嗯。|Mm.
g|happy|明天我去河邊，看到補網子的，就買他的魚！|I'm going down to the river tomorrow. If I see anybody mending a net, I'll buy his fish!
@mizan
g|idle|他們用一張紙，把人跟鞋子分開。|They used a bit of paper to take a man and his shoes apart.
a|idle|分得開嗎？|Can you do that?
g|idle|鞋子裡面，還是他的腳的形狀。|Inside, they're still the shape of his feet.
g|happy|新鞋要穿二十年，才會也變成那樣。|The new ones will take twenty years to get like that.
a|happy|那他要開始存第一塊補丁了。|He'd better start saving up for the first patch.
g|happy|嗯。我猜他會補。他改不掉。|Mm. I think he will. He'll never change.
@chandani
g|surprised|漁夫有舉手！！我有看到！！|The fisherman put his hand up!! I saw him!!
a|happy|嗯。你有看到。|Mm. You did.
g|happy|我會縫！我幫小驢子縫過毯子！我去幫他補網子！|I can sew! I've mended the donkeys' blankets! I'll go and mend his net!
a|happy|他一定會很高興。|He'd be so pleased.
g|idle|那鞋子以後住哪裡？寫了那張紙，它們就沒有家了耶。|So where will the shoes live? Now there's that bit of paper, they haven't got a home.
g|happy|可以來我的棚子！小驢子可以抱著睡！|They can come to my shed! The little donkeys can cuddle them!
@shirin
g|happy|這是斷絕書！我寫過一模一樣的！|It's a disclaimer! I've written one just like it!
a|surprised|你也有丟不掉的鞋子？|For your shoes?
g|happy|不是，是一位客人的弟弟！到處用哥哥的名字借錢！|No, for a customer's brother! He kept borrowing money in his brother's name!
g|idle|寫完那張紙，哥哥還是每個月來問：「他有沒有吃飯？」|And after he'd signed it, he still came in every month to ask, "Is he eating?"
a|sad|……關係不是紙上寫沒有，就沒有的。|…You can't end that sort of thing on paper.
g|happy|對啊！所以我賭卡西姆過三天，就會跑去看那雙鞋！|That's right! So I bet that in three days' time Kasim goes round to see how those shoes are!

# end judge
s|diwan-governors-office-dusk
a|surprised|有一本書說前面全錯了。鞋子不是商人的，是法官自己的。|One book says that we've had it all wrong. They weren't the merchant's shoes. They were the judge's own.
a|idle|那個法官天天罰別人錢。可是他自己那雙鞋，破得不能看。|This judge fined people all day long. But his own shoes were a disgrace.
a|nervous|玫瑰水破了，有人來告狀。法官問：「是誰的鞋子？」大家都看著他的腳。|The rose water got broken, and somebody came to complain. "Whose shoe is it?" said the judge. They all looked at his feet.
a|happy|澡堂的水管塞住了，又是他的鞋。他只好自己罰自己。|The pipes at the baths were blocked. It was his shoe again. So he had to fine himself.
a|surprised|最後，連大河都被塞住了。全城的人站在門口問：「這次要罰誰？」|In the end they even blocked the great river. The whole city stood at his door. "Who's getting fined this time?"
s|caravan-road-dusk
a|idle|那天晚上，法官逃出城了。書上只寫到這裡。|That night the judge ran away. That's where the book stops.
a|idle|後面是我自己加的：他是光著腳走的，鞋子留在法院門口。|I added the rest: he went barefoot, and he left the shoes by the courthouse door.
a|nervous|第二天早上，看門的人打開大門，差一點被絆倒。|The next morning the porter opened up, and nearly fell over them.
@after
a|sad|看門的人手上拿著鞋子，站了好久。他不敢丟。丟了，會回來。|The porter stood there for ages, holding them. He didn't dare throw them out. They'd only come back.
a|idle|新的法官要來了。他心想：「要不要先跟他說呢？」|The new judge was on his way. Ought he to warn him?
@nadir
g|surprised|連大河都塞住？！那要多大的鞋子啊！！|They blocked the great river?! How big were those shoes?!
a|happy|書上沒有寫尺寸。|It doesn't give the size.
g|happy|我來算！河那麼寬……鞋子大概有三間學院那麼長！|I'll work it out! If the river's that wide… they'd be as long as three colleges!
a|surprised|那法官的腳呢？|Then what about his feet?
g|surprised|……所以他逃跑的時候，大家一定都聽到了！|…Then everybody must have heard him running away!
g|idle|不過，罰自己的那一次，我覺得他滿公平的。|I think it was quite fair of him to fine himself, though.
@ahd
g|happy|這一種好。規矩也管到定規矩的人。|I like this one. The rules apply to the man who makes them.
a|idle|可是他逃走了。|But he ran away.
g|idle|嗯。罰自己兩次，都做到了。第三次就跑了。|Mm. He fined himself twice. The third time, he ran.
g|headache|……兩次已經比很多人多了。可是還是不應該跑。|…Twice is more than most would manage. But he still shouldn't have run.
a|happy|如果是我去說給那些人聽，我會停在「大家都看著他的腳」。|If I were telling it to somebody like that, I'd stop at "they all looked at his feet".
g|happy|嗯。那裡好。然後你也不要說話，看著他。|Mm. That's the place. And then don't say anything. Just look at him.
@vellamo
g|happy|哈哈哈哈！「大家都看著他的腳」！滿分！這一幕滿分！|Ha ha ha ha! "They all looked at his feet"! Full marks! Full marks for that!
g|happy|我跑過那麼多城，每個城都有一個這樣的官！|I've been to so many cities, and there's one of those in every single one!
a|happy|他們的鞋子也很破嗎？|Are their shoes that bad?
g|idle|不是，都好新。破的是別的地方。|No, they're brand new. It's something else that's got holes in it.
a|surprised|……你這句好好。|…That's good.
g|happy|對吧！寫下來！算我的！|Isn't it! Write it down! And put my name on it!
@mizan
g|happy|他每天看別人，沒有看過自己的腳。|He looks at other people all day. He's never looked at his own feet.
a|idle|鞋子就是在提醒他嗎？|Were the shoes trying to tell him?
g|idle|鞋子只是破了。是他一直沒有低頭。|They only had holes in them. He was the one who never looked down.
g|idle|他光著腳走。那是第一次，他走路沒有聲音。|He went barefoot. For the first time, he didn't make a sound.
a|sad|……我沒有想到這個。|…I hadn't thought of that.
g|happy|地上應該有腳印。圓圓的，五個小點。比鞋印好看。|There'd be footprints. Something round, and five little dots. They're nicer than shoe prints.
@chandani
g|nervous|光著腳走夜路，會踩到刺啦！|He'll tread on thorns, going barefoot in the dark!
a|happy|你在擔心那個法官？|Are you worried about the judge?
g|idle|他罰人好兇，可是他也有罰自己嘛。|He was very hard on people. But he was hard on himself, too.
g|happy|如果他走到我那裡，我先幫他拔刺，再給他一雙拖鞋！|If he gets as far as my place, I'll take out the thorns, and give him some slippers!
a|happy|不怕鞋子又回來嗎？|What if the shoes turn up again?
g|happy|回來就回來！我們棚子好大！|Let them! There's plenty of room in the shed!
@shirin
g|happy|罰自己！！我要叫我們主管來聽這個故事！！|He fined himself!! I want our manager to hear this!!
a|happy|他也會罰人嗎？|Does he fine people?
g|angry|遲到要扣錢！然後他自己每天都說：「路上有駱駝。」|He takes it out of our pay if we're late! And every day he says, "There was a camel in the road."
g|happy|下次他說駱駝，我也要看著他的腳！|Next time he says "camel", I'm going to look at his feet!
a|nervous|……不要說是我教你的。|…Don't say that you got it from me.
g|happy|我會說，是一個看門的人教我的！|I'll say I got it from a porter!

# end shoes
s|diwan-governors-office
a|happy|這一種是我寫在頁邊的。那天，法官問了一句：「有沒有人問過鞋子？」|I wrote this one in the margin. "Has anybody asked the shoes?" said the judge that day.
a|idle|左邊那隻說：「他把我們放進河裡。我們想，他一定是手滑了。」|"He dropped us in the river," said the left one. "We thought that his hand must have slipped."
a|idle|右邊那隻說：「他把我們埋起來。我們想，他在幫我們蓋被子。」|"He buried us," said the right one. "We thought that he was tucking us in."
a|happy|它們一起說：「所以我們每次都趕快回家。怕他沒有鞋子穿。」|"So we always came home as fast as we could," they said together. "He hasn't got any other shoes."
a|sad|卡西姆低頭看。每一塊補丁，他都想得起來是哪一年。|Kasim looked down at them. He could remember the year of every single patch.
s|market-stall
a|happy|他把鞋子抱去給老鞋匠。鞋匠把它們掛在店門口，當招牌。|He took them to the old cobbler. And the cobbler hung them up over his door, for a sign.
a|happy|從那天起，沒有人再把鞋子送回來。大家都知道，它們住在那裡。|After that, nobody ever brought them back. Everyone knew where they lived.
@after
a|sad|全城的人笑那雙鞋，笑了二十年。沒有人說過一句：「補得真好。」|The whole town had laughed at those shoes for twenty years. Nobody had ever said, "What lovely mending."
a|happy|隔壁那個小女孩會笑以後，第一個就對著它們笑。鞋匠高興了一整天。|When the baby from next door learned to laugh, she laughed at them first. The cobbler was happy all day.
@nadir
g|surprised|它們以為是手滑？！四次都是？！|They thought that his hand had slipped?! All four times?!
a|happy|嗯。它們很相信他。|Mm. They trusted him.
g|nervous|……我小時候把你的筆丟到屋頂上，你也說是風吹的。|…When I was little, I threw your pen on the roof, and you said that it must have been the wind.
a|surprised|不是風嗎？|Wasn't it?
g|nervous|……|…
g|happy|這、這個結尾很好！我們來討論聲音怎麼從皮裡面傳出來！|I, I like this ending! Let's talk about how you'd get a voice out of leather!
@ahd
g|idle|……它們以為是在蓋被子。|…They thought that he was tucking them in.
a|sad|嗯。|Mm.
g|headache|我不知道要說什麼。那是鞋子。|I don't know what to say. They're shoes.
a|happy|不用說也可以。|You needn't say anything.
g|idle|我的刀鞘用了好多年，邊邊裂了。我本來明天要換。|I've had my scabbard for years. The edge is split. I was going to get a new one tomorrow.
g|happy|……我拿去補好了。|…I'll have it mended.
@vellamo
g|sad|「怕他沒有鞋子穿」……你犯規！你怎麼可以讓鞋子講這種話！|"He hasn't got any other shoes…" That's not fair! You can't let shoes say things like that!
a|nervous|我、我寫的時候也有一點難過。|I, I was a bit sad when I wrote it.
g|sad|我第一雙走長路的靴子，鞋底掉在半路上。我就把它們留在那裡了。|My first pair of walking boots lost their soles halfway. I just left them there.
g|idle|後來每次經過那個地方，我都會看一下。|I always look, whenever I go past.
a|idle|它們還在嗎？|Are they still there?
g|happy|早就不在了！有人在裡面種花！我還跟花打招呼呢！|Not for years! Somebody grew flowers in them! I used to say hello!
@mizan
g|happy|掛起來了。那就是在空中走路。|He hung them up. So now they're walking on air.
a|happy|嗯。風大的時候，一前一後的。|Mm. When it's windy, first one goes forward, and then the other.
g|idle|補了二十年，原來的皮應該早就沒有了。|After twenty years of mending, none of the first leather can be left.
g|idle|所以那一雙，從裡到外都是鞋匠做的。他自己不知道。|So the cobbler made them, inside and out. And he never knew.
a|surprised|……對。全部都是他做的。|…Yes. He made every bit of them.
g|sad|……我不知道為什麼，想去看看那個招牌。|…I don't know why, but I'd like to go and see that sign.
@chandani
g|sad|它們一直想回家……它們好乖……|They only wanted to go home… They were so good…
g|sad|小驢子也是！走丟了，自己走三天回來，腳都破了，還在搖尾巴……|Donkeys are, too! One got lost, and walked for three days to get back, with sore feet, and it was still wagging its tail…
a|sad|你那時候怎麼做？|What did you do?
g|happy|我說：「你回來了！」然後抱牠！抱到牠睡著！|I said, "You're home!" And I hugged it! Till it went to sleep!
a|happy|……卡西姆應該先來問你的。|…Kasim should've come and asked you.
g|happy|對啊！東西回來了，要先說「你回來了」啊！|He should! When something comes home, you say "You're home!" first!
@shirin
g|sad|我那雙鞋……我塞在袋子裡三年了……它們是不是也以為我在幫它們蓋被子……|My shoes… I've had them in that bag for three years… Do they think that I'm tucking them in…
a|nervous|你、你不要哭。|D-don't cry.
g|sad|那是我第一天上班穿的！腳好痛，可是我好高興……|I wore them on my first day at work! They hurt so much, and I was so happy…
a|idle|那為什麼想丟？|Then why throw them out?
g|surprised|因為真的好痛！！|Because they really hurt!!
g|happy|好，我決定了！不丟了！拿來種花！|Right, I've decided! They're staying! I'll grow flowers in them!
`
});
