/* 〈藍鬍子〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js */
TEA.stories.push({
  id: 'bluebeard',
  title: '藍鬍子|Bluebeard',
  blurb: '他把整座城堡的鑰匙都給了她，只有一扇門不准開。|He gives her the keys to the whole castle. There\'s only one door she mustn\'t open.',
  region: 'europe', place: '法國、德國與英國|France, Germany and England',
  origin: '法國作家佩羅在一六九七年把它印成了書，「藍鬍子」這個名字就是從那裡傳開的。英國有個相近的故事叫〈狐狸先生〉，可能更早。莎士比亞大約一五九八年的戲裡，就有人引用過裡面的一句話，還說那是老故事。|The French writer Charles Perrault put it into print in 1697, and that\'s how the name Bluebeard spread. England has a cousin of the tale, "Mr Fox", which may be older. A character in a Shakespeare play of about 1598 quotes a line from it, and calls it an old tale.',
  history: '佩羅的版本靠哥哥趕來救人，最後還勸讀者不要太好奇。一八一二年，格林兄弟收錄了德國的〈費切爾的鳥〉，主角靠自己逃出來，還救了兩個姊姊。後來的讀者多半覺得，該怪的是藏著秘密的藍鬍子，開門的人沒有錯。|In Perrault\'s version the brothers come to the rescue, and he ends by warning readers not to be too curious. In 1812 the Grimms published the German "Fitcher\'s Bird", whose heroine escapes by herself and saves her two sisters. Later readers have mostly blamed Bluebeard and his secret, and not the woman who opened the door.',
  parts: ['藍色的鬍子', '一串鑰匙', '小房間', '洗不掉', '半刻鐘'],
  endings: [
    { id: 'tower', title: '塔上的安妮|Anne on the Tower', hint: '最早印成書的說法：有人在看著遠方的路。|As it was first printed: someone is watching the road.', source: '法國佩羅的〈藍鬍子〉|Charles Perrault\'s "Bluebeard", from France' },
    { id: 'bird', title: '一身羽毛的新娘|The Bride in Feathers', hint: '德國的說法：老三比兩個姊姊多做了一件事。|As told in Germany: the youngest does one thing her sisters didn\'t.', source: '德國格林兄弟的〈費切爾的鳥〉|the Grimms\' "Fitcher\'s Bird", from Germany' },
    { id: 'fox', title: '早餐桌上的夢|A Dream at Breakfast', hint: '英國的說法：她還沒有嫁給他。|As told in England: she hasn\'t married him yet.', source: '英國民間故事〈狐狸先生〉|the English folk tale "Mr Fox"' }
  ],
  script: `
# open
a|idle|今天的故事裡，有一扇不准開的門。|In today's story there's a door that mustn't be opened.
a|nervous|先說好，中間有點可怕。想停的時候，就拍一下桌子。|I should warn you, the middle's a bit frightening. If you want me to stop, tap the table.
@nadir
g|nervous|多可怕？|How frightening?
a|idle|只有中間那一段。後面會好起來。|Only the middle part. It gets better.
g|idle|那我先把手放在桌上。放著就好。|Then I'll put my hand on the table. I'll just leave it there.
@ahd
g|idle|不准開，是誰說的？|Mustn't be opened. Who says so?
a|idle|房子的主人。|The owner of the house.
g|idle|好。先看他是什麼樣的人。|All right. Let's see what sort of man he is.
@vellamo
g|happy|不准開的門！那就是一定會開！|A door that mustn't be opened! So it's going to be opened!
a|surprised|你怎麼知道？|How do you know?
g|happy|不然你提它做什麼！|Why else would you mention it!
@mizan
g|idle|一扇門有兩面。不准開的，是哪一面？|A door has two sides. Which one mustn't be opened?
a|surprised|……外面那一面。|…The outside.
g|nervous|那裡面那一面，沒有人問過。|Then nobody's asked about the inside.
@chandani
g|nervous|拍、拍一下就會停嗎？|If I t-tap it, you'll really stop?
a|happy|一定停。|I promise.
g|happy|（先練習拍了一下）好！可以了！|(giving it a practice tap) Good! I'm ready!
@shirin
g|happy|今天有帥哥嗎？|Is there anyone handsome in it today?
a|nervous|有一位……鬍子是藍色的。|There's one man… with a blue beard.
g|surprised|藍色的？！等等，我要想一下那樣算不算帥。|Blue?! Wait, I need to think about whether that counts as handsome.

# recap
a|idle|前面你還記得吧。我說快一點。|You remember the first part, I think. I'll be quick.
s|palace-hall-dusk
a|idle|藍鬍子很有錢，娶過好幾位太太。她們後來都不見了。|Bluebeard was rich, and he'd had several wives. They'd all disappeared.
a|idle|鄰居家的小女兒嫁給了他。他出門以前，給她一大串鑰匙。|A neighbour's younger daughter married him. Before a journey, he gave her a great bunch of keys.
a|idle|他說：「走廊盡頭的小房間，不准進去。」|"You're not to go into the little room at the end of the passage," he said.
a|sad|她還是打開了。前面的太太都在裡面，已經死了。|She opened it. The other wives were inside, dead.
a|idle|鑰匙沾到了血，怎麼洗都洗不掉。藍鬍子提早回來，發現了。|There was blood on the key, and it wouldn't wash off. Bluebeard came home early, and saw.
a|idle|他只給她半刻鐘。姊姊安妮爬上塔頂，去看哥哥來了沒有。|He gave her a few minutes. Her sister Anne climbed the tower, to see if their brothers were coming.
@nadir
g|idle|我試過了。紅色的東西，真的要用冷水洗。|I tried it. You really do need cold water for red stains.
g|nervous|是石榴汁。你不要這樣看我。|It was pomegranate juice. Don't look at me like that.
@ahd
g|idle|我後來住旅店，每一扇門都先打開看過。|I've been staying at inns, and now I open every door and check.
g|nervous|有一間，老闆在裡面睡覺。我道歉了。|The innkeeper was asleep behind one of them. I apologised.
@vellamo
g|angry|上次停在他拿起刀！你知道我這幾天怎麼過的嗎！|Last time you stopped when he'd picked up the knife! Do you know what these past few days have been like?!
g|nervous|快點快點。安妮還在塔上吹風！|Quick, quick. Anne's still up there in the wind!
@mizan
g|happy|我把一條紙帶扭了半圈，頭尾黏起來。它就只剩一面了。|I gave a strip of paper half a twist and glued the ends. Now it's only got one side.
g|idle|帶來了。送你。|I've brought it. It's for you.
@chandani
g|happy|我準備好了！手已經在桌上了！|I'm ready! My hand's on the table already!
g|nervous|……說到刀的時候，可以說快一點嗎？|…When you get to the knife, could you say it a bit faster?
@shirin
g|idle|我把我保管的鑰匙寫成一張單子，叫老闆簽名了。|I've written a list of every key I look after, and made my boss sign it.
g|happy|他的臉好臭！好，你說！|You should've seen his face! Right, go on!

# 1
s|palace-court
a|idle|有個很有錢的男人。他有城堡，有馬車，連椅子都鑲了金邊。|There was a very rich man. He had castles and carriages, and even his chairs were trimmed with gold.
a|idle|可是他的鬍子是藍色的。大家看到他就想躲。|But his beard was blue, and people wanted to hide when they saw him.
a|idle|他娶過好幾位太太。她們後來去了哪裡，沒有人知道。|He'd been married several times. What had become of his wives, nobody knew.
a|idle|鄰居太太有兩個女兒，他想娶其中一個。兩個都不肯。|A neighbour had two daughters, and he wanted to marry one of them. Neither would have him.
a|idle|他就請她們去城堡玩，跳舞、打獵、吃點心，玩了一個星期。|So he invited them to his castle, and for a week it was all dancing and hunting and cakes.
a|idle|小女兒心想：「他的鬍子，好像也沒有那麼藍。」她就嫁給他了。|"His beard isn't really so very blue," thought the younger one. And she married him.
a|sad|以前的太太叫什麼名字，書上都沒有寫。我每次都停在這一行。|The book never tells us the names of the wives before her. I always stop at that line.
@nadir
g|surprised|藍色的鬍子？用靛青染的吧！那個會掉色！|A blue beard? It must be dyed with indigo! That comes off!
a|idle|沒有人敢問他。|Nobody dared to ask him.
g|happy|不用問！看他的枕頭就知道了！|They needn't ask! They could just look at his pillow!
@ahd
g|idle|以前的太太去了哪裡，應該先問。|Someone should have asked first what happened to the other wives.
a|idle|大家玩得太開心，忘記了。|They were all having such a nice time, they forgot.
g|angry|那是他安排的。讓人玩到不好意思問。|He arranged that. You can't ask a man such a thing when you've been eating his cakes all week.
@vellamo
g|happy|吃喝玩樂一個星期！這招我懂，商會談生意也這樣！|A week of food and fun! I know that one. The guild does it, too, before a deal!
g|nervous|所以最後一天要簽的那張，一定要看清楚。|And that's why you read whatever they hand you on the last day.
a|sad|她沒有看清楚。|She didn't read it closely enough.
@mizan
g|idle|鬍子的顏色沒有變。是她看習慣了，眼睛自己把它調淡了。|The beard didn't change colour. She got used to it, and her eyes made it paler for her.
g|happy|我看沙子也是。看一個下午，就看出好多顏色。|I'm the same with sand. If I look all afternoon, I start to see lots of colours.
@chandani
g|sad|因為鬍子就躲他，好像有點可憐……|Everyone hiding because of a beard… That's a bit sad for him…
a|idle|嗯。是有一點。|Mm. A bit.
g|nervous|……可是太太都不見了耶。那個比鬍子重要吧？|…But all his wives have disappeared. Isn't that more important than a beard?
@shirin
g|happy|有錢，有城堡，有馬車！|Rich! Castles! Carriages!
g|idle|可是前面好幾位都不見了？我們借錢給人，都會先查記錄。|But several wives have gone missing? Before we lend to anyone, we look at their record.
a|idle|沒有人找得到記錄。|Nobody could find any record.
g|angry|找不到，就不能借啊！|If you can't find it, you don't lend!

# 2
s|medieval-bank
a|idle|過了一個月，藍鬍子要出遠門。他把一大串鑰匙交給她。|A month later, Bluebeard had to go on a journey. He gave her a great bunch of keys.
a|idle|他說：「這把開衣櫃，這把開銀器，這把開珠寶箱。隨便你用。」|"This one's for the wardrobes," he said, "this one's the silver, this one's the jewels. Do as you like."
a|idle|他又拿起最小的一把，說：「這把開走廊盡頭的小房間。」|Then he held up the smallest. "This is for the little room at the end of the passage."
a|idle|他說：「那一間不准進去。你要是開了，我會非常生氣。」|"You're not to go in there," he said. "If you open it, I shall be very angry indeed."
a|idle|說完，他抱了抱她，坐上馬車走了。|Then he kissed her goodbye, got into his carriage, and was gone.
a|idle|朋友們馬上都來玩，打開一個又一個房間，看得眼睛都亮了。|Her friends came round at once. They opened room after room, and their eyes shone.
a|idle|她一直摸著最小的那把鑰匙。朋友說了什麼，她都沒有聽進去。|She kept touching the smallest key. She didn't hear a word anyone said.
@nadir
g|idle|不想讓人進去，不要給鑰匙就好了。|If he didn't want her to go in, he could've just kept the key.
g|surprised|……所以他是故意的！這是實驗！他在等結果！|…So he did it on purpose! It's an experiment! He's waiting for the result!
a|sad|嗯。她不知道自己在裡面。|Mm. And she doesn't know she's in it.
g|angry|那樣不可以。做實驗要先跟人家說。|You can't do that. You have to tell people first.
@ahd
g|idle|鑰匙全部給她，看起來很大方。|He gives her all the keys. It looks generous.
g|angry|可是他是在等她犯錯。等的那個人，比開門的人壞。|But he's waiting for her to do wrong. The one who waits is worse than the one who opens a door.
@vellamo
g|happy|「什麼都可以，只有這個不行」！全世界最有效的廣告！|"Anything you like, except this"! It's the best advertisement in the world!
a|surprised|廣告？|Advertisement?
g|happy|我試過！我說：「這一箱先不要看。」當天就賣光了！|I've tried it! I said, "Don't look in this crate just yet." It sold out the same day!
@mizan
g|idle|大鑰匙開大門，小鑰匙開小門。排在一起，像一家人。|Big keys for big doors, little keys for little ones. In a row, they'd look like a family.
g|nervous|最小的那把，不知道自己要開什麼。|The smallest doesn't know what it's for.
@chandani
g|happy|朋友來玩！有吃點心嗎？|Her friends came! Did they have cakes?
a|idle|朋友吃了好多。她沒有吃。|They had lots. She didn't have any.
g|nervous|吃一塊嘛……不要一直摸那把鑰匙……|Oh, have one… and stop touching that key…
@shirin
g|idle|交接鑰匙，要寫一張單子，兩個人一起簽名。|When you hand over keys, you write a list, and you both sign it.
g|angry|而且不准用的那把，就應該留在他自己身上！|And if there's one nobody's to use, he should keep it himself!
g|angry|先給你，等出了事再罵你。這種主管我見過！|Give it to you first, then shout when something goes wrong. I've met bosses like that!

# 3
s|cave
a|idle|她一個人跑下樓。跑得太急，差點在樓梯上摔倒。|She ran downstairs alone, so fast that she nearly fell on the steps.
a|idle|走廊盡頭有一扇小門。她站了一會兒，還是把鑰匙插了進去。|There was a small door at the end of the passage. She stood there for a while. Then she put the key in.
a|idle|窗戶都關著，裡面好黑。她過了一會兒才看清楚。|The shutters were closed, and it was very dark. It took her a moment to see.
a|sad|以前的太太都在這裡。她們已經死了，是藍鬍子殺的。|The other wives were all there. They were dead. Bluebeard had killed them.
a|nervous|房間裡面的樣子，書上寫得很清楚。那一段我不說。|The book's very clear about what the room was like. I'm leaving that part out.
a|idle|她嚇得鬆了手。小鑰匙掉在地上，沾到了血。|In her fright she let go of the key. It fell on the floor, and there was blood on it.
a|sad|如果是我寫，會先寫出她們每個人的名字，再讓那扇門打開。|If I were writing it, I'd give all their names first, one by one, and only then open the door.
@nadir
g|nervous|（手抬起來，又放回桌上）……你繼續說。|(lifting his hand, then putting it back on the table) …Go on.
a|sad|可以停的。|We can stop.
g|sad|不行。停在這裡，她就要一直站在門口了。|We can't. If you stop here, she'll have to stay standing in that doorway.
@ahd
g|angry|她們家裡的人，有沒有來找過？|Did their families ever come looking for them?
a|sad|書上沒有寫。|The book doesn't say.
g|angry|椅子有金邊都寫了。這個沒有寫。|It told us about the gold on his chairs. It didn't tell us that.
@vellamo
g|sad|……我剛剛還在開廣告的玩笑。|…And I was making jokes about advertising.
a|sad|你又不知道後面是這樣。|You didn't know what was coming.
g|sad|嗯。她也不知道。|No. Neither did she.
@mizan
g|idle|她們是一個一個來的。每個人開門的時候，裡面都比上一次滿。|They came one at a time. Each time the door was opened, there was less room inside.
g|sad|第一個人開門的時候，裡面應該是空的。|When the very first one opened it, it must have been empty.
a|surprised|……那她看見了什麼？|…Then what did she see?
g|sad|不知道。我不想知道了。|I don't know. I don't think I want to.
@chandani
g|nervous|（拍了一下桌子）|(tapping the table)
a|idle|好，停。先喝一口茶。|All right, I'll stop. Have some tea first.
g|nervous|……她旁邊有沒有人？|…Is there anyone with her?
a|idle|朋友在樓上。她的姊姊安妮也在。|Her friends are upstairs. So's her big sister, Anne.
@shirin
g|surprised|（抓住 Ariadne 的手）全部……？|(seizing Ariadne's hand) All of them…?
a|sad|嗯。|Mm.
g|angry|全城的人都知道她們不見了！居然沒有一個人來敲門！|The whole town knew they were missing! And not one person came and knocked!

# 4
s|private-courtyard-dusk
a|idle|她撿起鑰匙，鎖上門，跑到院子裡洗。|She picked up the key, locked the door, and ran to the courtyard to wash it.
a|idle|她用水洗，用沙子磨，用石頭刮。血還是在。|She washed it with water, scoured it with sand, and scraped it with stone. The blood was still there.
a|idle|那把鑰匙有魔法。這一面擦乾淨了，血就跑到另一面。|The key was enchanted. When she'd cleaned one side, the blood came back on the other.
a|idle|那天晚上，藍鬍子忽然回來了。他說事情已經辦好了。|That same night, Bluebeard was suddenly home. His business was already settled, he told her.
a|idle|她跑去迎接他，裝成很高興的樣子。|She ran to meet him, and pretended to be delighted.
a|idle|第二天早上，他說：「鑰匙還給我。」她的手一直發抖。|"Give me back my keys," he said the next morning. Her hand was shaking.
a|idle|他數完，問：「小的那把呢？」她說：「大概放在樓上了。」|He counted them. "Where's the little one?" he asked. "I must have left it upstairs," she said.
@nadir
g|idle|血要用冷水洗。熱水會讓它黏得更緊。|You wash blood out with cold water. Hot water makes it stick.
a|idle|有魔法的也是嗎？|Even if there's magic?
g|happy|有魔法就不要洗！把整串鑰匙都弄紅，他就分不出來了！|If it's magic, don't wash it! Make all the other keys red, too, and he won't know which it was!
a|surprised|……她旁邊要是有你就好了。|…I wish she'd had you there.
@ahd
g|sad|她裝得很高興。|She pretended to be delighted.
a|idle|你不喜歡人說謊。|You don't like people telling lies.
g|idle|這一次，應該的。她要先活下來。|This time it's right. She has to stay alive first.
@vellamo
g|surprised|擦掉這一面，跑到另一面？！這個設計太壞了！|Clean one side and it comes up on the other?! That's a wicked idea!
g|happy|可是好厲害！一把小鑰匙，比十個守衛還恐怖！|But so clever! One little key, and it's scarier than ten guards!
a|idle|要加分嗎？|Extra points?
g|nervous|加。可是你不要拿給我看。|Yes. But don't show it to me.
@mizan
g|idle|鑰匙有兩面，所以總有一面是紅的。|A key's got two sides. So there's always one that's red.
g|happy|如果有一種東西只有一面，血就沒有地方跑了。|If a thing had only one side, the blood would have nowhere to go.
a|surprised|有那種東西嗎？|Is there such a thing?
g|happy|應該有。扭一下就好。我回去試試看。|There ought to be. You'd only have to give it a twist. I'll try it when I get home.
@chandani
g|idle|就說鑰匙被驢子吃掉了！|She should say a donkey ate it!
a|surprised|驢子會吃鑰匙？|Do donkeys eat keys?
g|nervous|小黑吃過一個鈴鐺。我們等了兩天。|Blackie ate a bell once. We had to wait two days.
a|nervous|……我先不要問等什麼。|…I don't think I'll ask what for.
@shirin
g|nervous|提早回來！我最怕這種主管！|Back early! That's the worst kind of boss!
g|idle|說好出門三天，結果當天晚上就站在你背後。|He says he's away for three days, and that same night he's standing right behind you.
a|nervous|你們老闆也這樣？|Does yours do that?
g|nervous|我現在吃點心，都面對著門。|I always eat my snacks facing the door now.

# 5
s|palace-hall-dusk
a|idle|她只好把小鑰匙交出來。藍鬍子看著上面的血。|There was nothing for it. She gave him the little key, and Bluebeard looked at the blood on it.
a|idle|他問：「這是什麼？」她說：「我不知道。」|"What's this?" he asked. "I don't know," she said.
a|idle|他說：「我知道。你進去過了。那你就去陪她們吧。」|"I do," he said. "You've been in there. Very well. You can go and join them."
a|idle|她說：「給我一點時間禱告。」他說：「半刻鐘。多一分都不行。」|"Give me a little time to pray," she said. "A few minutes," he said, "and not one minute more."
s|watchtower
a|idle|她跑上樓，說：「安妮，快上塔頂！哥哥他們說今天會來！」|She ran upstairs. "Anne, go up the tower, quickly!" she said. "Our brothers promised to come today!"
a|idle|安妮拉起裙子，往塔頂跑。|Anne picked up her skirts and ran for the top.
a|nervous|樓下，藍鬍子拿起了刀。|Downstairs, Bluebeard picked up his knife.
@nadir
g|idle|站得越高，看得越遠。因為地是圓的。|The higher you stand, the farther you see. That's because the earth's round.
g|nervous|所以她叫姊姊上去，是對的。姊姊會先看到。|So she was right to send her sister up. Her sister'll see them first.
a|sad|安妮也希望自己先看到。|Anne's hoping so, too.
@ahd
g|angry|他問：「這是什麼？」他明明知道。|"What's this?" he asked. He knew perfectly well.
g|angry|他只是想看她害怕。|He only wanted to watch her be afraid.
g|idle|可是她開口要了時間。這種時候還能想到，不簡單。|But she asked for time. It isn't easy to think of that, at a moment like this.
@vellamo
g|nervous|我連呼吸都不敢太大聲……為什麼我會喜歡聽這種故事啊！|I hardly dare breathe… Why do I like stories like this?!
a|nervous|那要先停嗎？|Shall I stop, then?
g|angry|不准停！|Don't you dare!
@mizan
g|idle|塔裡的樓梯是一圈一圈的。|The stairs in a tower go round and round.
g|nervous|所以安妮跑的路，比塔的高度長好多。半刻鐘不知道夠不夠。|So Anne has to run much farther than the tower's tall. I don't know if there's time.
@chandani
g|angry|我也要上去看！我眼睛很好！走最遠的驢子我都看得到！|I'll go up and look, too! I've got good eyes! I can always spot the farthest donkey!
a|idle|好。那你站在安妮旁邊。|All right. You stand next to Anne.
g|nervous|她看左邊，我看右邊！|She can do the left, and I'll do the right!
@shirin
g|happy|說要禱告！聰明！這種理由，誰都不好意思說不行！|She says she has to pray! Clever! Who could say no to that?
g|idle|來查賬的人突然上門，我也是先請他喝茶。|When the auditors turn up without warning, I always offer them tea first.
a|idle|有用嗎？|Does it work?
g|nervous|可以拖半刻鐘。再多就要靠哥哥了。|It buys you a few minutes. After that, you need brothers.

# fork
a|idle|那扇門打開以後，每個地方說的都不一樣。|Once that door's been opened, every place tells it differently.
a|idle|有人等到了哥哥。有人自己走了出去。還有一位，根本還沒嫁給他。|One waits for her brothers. One walks out by herself. And one hasn't even married him yet.
a|idle|今天說哪一種呢？|Which shall I tell today?

# end tower
s|watchtower|wind
a|idle|這是最早印成書的說法。安妮站在塔頂，看著遠方的路。|This is how it was first printed. Anne stood at the top of the tower and watched the road.
a|idle|妹妹問：「安妮，有人來嗎？」安妮說：「只有太陽和草。」|"Anne, is anyone coming?" called her sister. "Only the sun and the grass," said Anne.
a|idle|妹妹又問了一次。安妮說：「有灰塵！……不對，是羊群。」|Her sister asked again. "I see dust!" said Anne. "…No. It's a flock of sheep."
a|idle|藍鬍子在樓下大喊：「下來！不然我就上去了！」|"Come down!" shouted Bluebeard from below. "Or I'm coming up!"
a|idle|妹妹問了第三次。安妮說：「有兩個人騎馬來了！」|Her sister asked a third time. "Two men on horseback!" said Anne.
s|palace-hall
a|idle|藍鬍子舉起刀的時候，門被撞開了。兩個哥哥衝進來，殺了他。|Bluebeard had just raised his knife when the door burst open. Her two brothers ran in and killed him.
a|idle|城堡和錢都歸了她。她先幫安妮辦婚事，再幫兩個哥哥。|The castle and the money were hers. She paid for Anne's wedding, and then she helped her brothers.
a|happy|最後，她自己也嫁給了一個好人。|And in the end, she married a good man herself.
@after
a|idle|書上把錢怎麼分，一筆一筆都寫了。|The book tells us exactly how the money was shared out.
a|sad|可是小房間裡的那些太太，它沒有再提過一次。|But it never once goes back to the wives in the little room.
a|sad|如果是我寫，分錢以前，她會先把她們好好送回家。|If I were writing it, before she shared out anything, she'd see that they were all taken home.
@nadir
g|happy|灰塵可以看得出來！羊群的灰塵又低又寬，馬的又高又細！|You can tell from the dust! With sheep it's low and wide. With horses it's tall and thin!
a|idle|那安妮怎麼會看錯呢？|Then how did Anne get it wrong?
g|sad|因為她太想看到馬了。|Because she wanted it to be horses so badly.
a|sad|……嗯。|…Mm.
g|nervous|在高的地方等人，最累了。什麼都看得到，什麼都幫不上。|It's tiring, waiting for someone high up. You can see everything, and you can't help with any of it.
a|surprised|你等過誰？|Who have you waited for?
g|nervous|等你回家啊。你每次都走最慢的那條路。|You, coming home. You always take the slowest way.
a|sad|……下次我走快一點。|…I'll walk faster next time.
@ahd
g|happy|來得及。|They made it.
a|happy|只差一點點。|Only just.
g|idle|安妮做得好。看到什麼就說什麼，沒有騙她說快到了。|Anne did well. She said what she saw. She didn't pretend they were nearly there.
a|idle|說快到了，妹妹會比較安心吧？|Wouldn't that have been a comfort?
g|idle|只會安心一下。她要靠那句話決定下一步，所以應該說真的。|For a moment. But she was relying on that answer. So it had to be true.
g|headache|不過那些錢……以前的太太，也有帶嫁妝來吧。|That money, though… The other wives must have brought dowries, too.
a|sad|我沒有想到這個。|I hadn't thought of that.
g|idle|應該一家一家送回去。路我可以帶。|It should go back to their families, one by one. I could show the way.
@vellamo
g|happy|「有人來嗎？」問三次！第一次是草，第二次是羊！|"Is anyone coming?" Three times! First it's grass, and then it's sheep!
a|happy|說到羊的時候，你站起來了。|You were on your feet when I got to the sheep.
g|angry|我以為是馬啊！結果是羊！|I thought it was horses! And it was sheep!
g|idle|總評：最緊張的一場戲，只用了一條路和一點灰塵。厲害。|Verdict: the tensest scene of all, done with one road and a bit of dust. Masterly.
g|idle|扣分在兩個哥哥。撞完門就沒事了，連名字都沒有。|Points off for the brothers. They break down a door and that's it. They don't even get names.
a|happy|安妮有名字。|Anne's got a name.
g|happy|對！所以這是安妮的故事！她的婚禮要辦在塔頂上！|Yes! So it's Anne's story! And her wedding should be at the top of the tower!
a|happy|風會很大喔。|It'll be windy.
@mizan
g|idle|草，羊，馬。一次比一次近。|Grass, sheep, horses. Nearer every time.
g|happy|安妮站在最高的地方，路在最低的地方。她用眼睛把它們連起來。|Anne's at the highest point, and the road's at the lowest. She joins them up with her eyes.
a|idle|像你畫的線。|Like one of your lines.
g|sad|小房間的窗戶是關著的。|The shutters were closed in the little room.
a|sad|嗯。她們看不到路。|Mm. They couldn't see the road.
g|sad|「有人來嗎？」……這句話，忽然變得好重。|"Is anyone coming?" …That got very heavy, all of a sudden.
a|sad|（把窗戶推開一點）|(pushing the window open a little)
@chandani
g|happy|哥哥來了！安妮姊姊看得好清楚！|The brothers came! Anne's got such good eyes!
g|nervous|我剛剛也一直在揮手。你有看到嗎？|I was waving the whole time, too. Did you see?
a|happy|有。你差點打翻茶杯。|I did. You nearly knocked the tea over.
g|laughing|那群羊一定在想，樓上那個人是誰啊！哇嘎嘎！|I bet the sheep were thinking, who's that up there?! Wakakaka!
a|happy|牠們只是路過。|They were just passing by.
g|sad|……姊姊，那個小房間，可以開窗戶嗎？|…Ariadne, can they open the shutters in the little room?
g|idle|曬一曬太陽。然後放好多花。|Let some sun in. And put lots of flowers there.
a|sad|好。先開窗戶，再放花。|All right. First the shutters, then the flowers.
@shirin
g|happy|得救了！而且城堡全部歸她！|She's saved! And she gets the whole castle!
a|idle|你先想到城堡。|You thought of the castle first.
g|idle|當然啊！那是她差點沒命換來的，一枚銅錢都不可以少拿！|Of course I did! It nearly cost her her life. She shouldn't take a copper less!
g|idle|而且她很會分。先姊姊，再哥哥，最後才是自己。|And she shared it out well. Her sister, then her brothers, and herself last.
a|idle|你會怎麼分？|How would you do it?
g|sad|先請人把那個房間清乾淨。那一筆，誰都不准跟我講價。|First I'd pay to have that room put right. And nobody'd better haggle with me over it.
g|lovestruck|然後就嫁給好人！那位先生的鬍子是什麼顏色的？|And then she marries a good man! What colour's his beard?
a|happy|書上沒有寫。我猜很普通。|The book doesn't say. Something ordinary, I imagine.

# end bird
s|cave
a|idle|在德國的說法裡，有三個姊妹，一個一個被他帶回家。|In the German telling there are three sisters, and he carries them off one by one.
a|idle|他還給每個人一顆蛋，說：「要一直帶在身上。」|He gave each of them an egg as well. "Carry it with you always," he said.
a|idle|兩個姊姊進了小房間，蛋沾到血，她們就沒有再出來。|The two elder went into the little room. Blood got on their eggs, and they never came out.
a|idle|老三先把蛋收好，才去開門。她把姊姊重新拼好，她們就活過來了。|The youngest put her egg away safely first. She pieced her sisters together again, and they came back to life.
a|idle|蛋上沒有血，他就管不了她了。她叫他揹一大籃金子去她家。|Her egg was clean, so he had no power over her now. She made him carry a basket of gold to her parents.
a|happy|姊姊就躲在金子底下。他想坐下來休息，籃子就喊：「快走！」|Her sisters were hidden under the gold. Whenever he sat down to rest, the basket shouted, "Get a move on!"
s|forest
a|idle|老三全身塗滿蜂蜜，再去羽毛裡打滾，變成一隻大怪鳥走出門。|The youngest covered herself in honey, rolled in feathers, and walked out of the door as a great strange bird.
a|happy|半路遇到他。他問：「新娘呢？」怪鳥說：「在窗邊等你呢。」|She met him on the road. "Where's my bride?" he asked. "At the window, waiting for you," said the bird.
a|idle|窗邊是個假人。他和朋友一進門，她的家人就鎖上門，放了火。|It was a dummy at the window. Once he and his friends were in, her family locked the door and set a fire.
@after
a|idle|老三救出了兩個姊姊。可是那個房間裡，還有別人。|The youngest saved her two sisters. But there were others in that room.
a|sad|書上只寫了一句，說裡面有好多人。她們沒有妹妹來找。|The book gives them one line: there were many. They had no little sister to come for them.
a|idle|如果是我寫，她會把每個人都拼好。籃子就多揹幾趟。|If I were writing it, she'd piece every one of them together. He'd just have to make a few more trips.
@nadir
g|surprised|蛋殼上有好多小洞！顏色會跑進去，所以真的洗不掉！|Eggshells are full of tiny holes! Colour gets right in, so it really wouldn't wash off!
a|happy|這次不用魔法也說得通。|So this time it works without any magic.
g|happy|嗯！她先把蛋收起來才開門！三個人裡面，她最會做實驗！|Mm! And she put the egg away before she opened the door! She's the best scientist of the three!
a|idle|蜂蜜和羽毛呢？|And the honey and feathers?
g|idle|也很好。飛不起來，可是她只需要走路。|That's good, too. She couldn't have flown. But she only needed to walk.
g|nervous|……我六歲的時候試過。用糖漿。|…I tried it once, when I was six. With syrup.
a|happy|我知道。我的枕頭扁了一半。|I know. Half my pillow was missing.
g|surprised|你知道？！|You knew?!
@ahd
g|happy|她自己走出去的。走大門。|She walked out by herself. Through the front door.
a|happy|全身都是羽毛。|Covered in feathers.
g|happy|（轉過頭，肩膀抖了一下）……嗯。全身都是羽毛。|(turning away, shoulders shaking) …Yes. Covered in feathers.
g|idle|她本來可以自己先走。她先把姊姊送回家。|She could have gone first. She sent her sisters home before herself.
a|idle|最後那場火呢？|What about the fire at the end?
g|headache|他該罰。可是跟他進門的那些朋友，知不知道那個房間？|He deserved punishing. But those friends who went in with him. Did they know about the room?
a|sad|書上沒有問。|The book doesn't ask.
g|idle|應該問清楚，才鎖門。|Then ask first, and lock the door after.
@vellamo
g|happy|自己開門，自己救人，連逃跑的衣服都自己做！這個主角太好了！|She opens the door, does the rescuing, and makes her own costume for the escape! What a heroine!
a|happy|一罐蜂蜜，一床羽毛。|One jar of honey and one feather bed.
g|happy|還叫壞人把人揹回家！累得要命，背後還一直有人喊：「快走！」|She makes the villain carry them! He's dead on his feet, and there's that voice: "Get a move on!"
a|idle|要扣分嗎？|Any points off?
g|surprised|……啊。我忘記打分數了。|…Oh. I forgot to keep score.
a|surprised|你忘記了？|You forgot?
g|happy|光顧著笑！算了，今天不打！|I was too busy laughing! Never mind. No scores today!
g|happy|等一下回家，我也要一邊走一邊喊：「快走！」|I'm going to shout "Get a move on!" at myself all the way home!
@mizan
g|happy|拼好了，就活過來了。|She put them together, and they came alive.
g|idle|要記得每一塊在哪裡，才拼得對。她一定看過姊姊好多次。|You have to remember where each piece goes. She must have looked at her sisters a great many times.
a|sad|從小看到大。|All her life.
g|idle|可是她自己，就故意排得亂七八糟。羽毛全部朝不同的方向。|But with herself, she made a mess on purpose. All the feathers pointing different ways.
a|happy|所以他沒有認出來。|That's why he didn't know her.
g|happy|他只會看整齊的東西。那顆蛋，那串鑰匙。|He only knows how to look at tidy things. The egg. The keys.
g|happy|我要畫那隻鳥。一根羽毛都不排好。|I'm going to draw that bird. I shan't line up one single feather.
@chandani
g|laughing|她變成黏黏的鳥！哇嘎嘎！|She's a sticky bird! Wakakaka!
g|happy|路上一定有好多蜜蜂跟著她！|I bet she had loads of bees following her!
a|surprised|……我沒有想到蜜蜂。|…I never thought of the bees.
g|nervous|還有還有，姊姊躲在籃子裡，會不會悶？|And, and, what about her sisters in the basket? Wasn't it stuffy?
a|idle|金子中間應該有縫。|There'd be gaps between the gold.
g|happy|那就好！到家先喝水，再三個人一起抱抱！|That's all right, then! When they get home, water first, and then a big hug, all three!
a|happy|可是她全身都是蜂蜜。|She's covered in honey, though.
g|laughing|那就黏在一起了！更好！|Then they'll be stuck together! Even better!
@shirin
g|happy|叫壞人自己把金子揹去她家！還順便送兩個姊姊！天才！|She makes the villain deliver the gold to her own house! And both her sisters with it! She's a genius!
a|happy|連運費都不用付。|And there's no delivery charge.
g|happy|就是說啊！我做了這麼多年，沒有看過這麼漂亮的一筆！|Exactly! All my years at the bank, and I've never seen such a beautiful transaction!
a|idle|你今天沒有問新郎帥不帥。|You haven't asked whether the groom was handsome.
g|idle|他家有那種房間。帥也不用告訴我。|He's got a room like that at home. I don't need to know.
g|sad|……她拼姊姊的時候，手一定在抖吧。可是她拼完了。|…Her hands must have been shaking when she put them together. But she finished.
a|sad|嗯。一塊都沒有漏。|Mm. She didn't miss a piece.
g|happy|這種人要來我們錢莊！我願意叫她主管！|She should come and work with us! I'd be happy to call her boss!

# end fox
s|forest
a|idle|在英國的說法裡，前面全錯了。那位小姐還沒有嫁給他。|In England they say it's all wrong so far. The young lady hadn't married him yet.
a|idle|他的鬍子也不藍。大家叫他狐狸先生，都說他又勇敢又客氣。|His beard wasn't blue, either. He was called Mr Fox, and everyone said how brave and charming he was.
a|idle|他從來不請她去家裡。她就趁他不在，自己找到了他的城堡。|He never asked her to his house. So while he was away, she went and found his castle by herself.
s|cave
a|idle|門上刻著：「要大膽，但不要太大膽。」她進去，看見了那個房間。|Over the door were the words "Be bold, but not too bold". She went in, and saw the room.
a|nervous|這時候他回來了，還拖著一個女孩。小姐躲到木桶後面。|Just then he came home, dragging a girl with him. The lady hid behind a barrel.
a|idle|女孩的戒指滾到她腳邊。她撿起來，等他走開，跑回了家。|The girl's ring rolled to her feet. She picked it up, waited till he'd gone, and ran home.
s|inn-dining-hall
a|idle|簽婚約的早上，大家一起吃早餐。她說：「我做了一個惡夢。」|The day the contract was to be signed, they all sat down to breakfast. "I had a bad dream," she said.
a|idle|她把看到的事，當成夢全部說了出來。他說：「那只是夢。」|And she told them everything she'd seen, as if she'd dreamt it. "It was only a dream," he said.
a|idle|她說：「這是她的戒指。」全桌的人站起來，拔出了劍。|"This is her ring," said the lady. Everyone at the table stood up and drew their swords.
@after
a|nervous|書上滾到她腳邊的東西，比戒指可怕。我把它換掉了。|In the book, what fell at her feet was worse than a ring. I changed it.
a|sad|戒指的主人是誰，沒有人說。她在故事裡只出現了一下子。|Nobody says whose ring it was. She's only in the story for a moment.
a|sad|如果是我寫，小姐會拿著戒指一家一家去問：「這是誰的？」|If I were writing it, the lady would take the ring from house to house, asking, "Whose is this?"
@nadir
g|happy|她先找到證據，才說出來！順序是對的！|She got the evidence first, and then she spoke! That's the right order!
a|idle|她還說那是夢。|She even called it a dream.
g|idle|那樣他才不會跑。他以為她沒有證據。|That's why he didn't run. He thought she hadn't any proof.
g|nervous|可是她一個人去的，也沒有跟別人說要去哪裡。|But she went alone, and she didn't tell anybody where.
a|nervous|……嗯。|…Mm.
g|angry|這個不可以學。姊，你出門要留紙條。|You mustn't copy that. Sis, you have to leave a note when you go out.
a|idle|我每次都有留。|I always do.
g|angry|上次只寫了「出去一下」。那個不算！|The last one just said "Popping out". That doesn't count!
@ahd
g|happy|她當著所有人的面說的。|She said it in front of everyone.
a|happy|你喜歡這樣。|You like that.
g|idle|嗯。有證據，有證人，他也在場，可以回答。|Yes. There's proof, there are witnesses, and he's there to answer.
a|idle|他只回答了那是夢。|All he answered was that it was a dream.
g|headache|可是劍拔得太快了。應該先問他，那個女孩在哪裡。|But the swords came out too fast. They should have asked him where the girl was.
a|sad|……說不定她還在那座城堡裡。|…She might still have been in the castle.
g|angry|對。吃什麼早餐，先去開門。|Yes. Never mind breakfast. Go and open that door.
a|surprised|那我改一下。先救人，再吃早餐。|Then I'll change it. First the rescue, then breakfast.
@vellamo
g|happy|大家都在吃麵包，她忽然說：「我做了一個惡夢。」哇！|Everybody's eating their bread, and suddenly she says, "I had a bad dream." Wow!
a|happy|你喜歡這一個。|You like this one.
g|happy|最喜歡！不用塔，也不用羽毛。她用說故事打贏的！|It's my favourite! No tower, no feathers. She won by telling a story!
g|idle|她說得越清楚，他臉上的笑就越少。|The clearer she made it, the less he smiled.
a|idle|書上沒有寫他的臉。|The book doesn't mention his face.
g|happy|不用寫，我看到了！你說的時候，我就看到了！|It doesn't need to. I saw it! I saw it while you were talking!
a|happy|……謝謝。|…Thank you.
g|nervous|滿分。只是坐他隔壁的那個人好可憐，麵包還在嘴裡。|Full marks. I just feel sorry for whoever sat next to him, with a mouth full of bread.
@mizan
g|idle|狐狸是紅色的。前面那一位是藍色的。|A fox is red. The one before was blue.
g|idle|只是換了一個顏色，大家就請他吃早餐了。|He only changed colour, and they all invited him to breakfast.
a|sad|……對。這次沒有人躲他。|…Yes. Nobody hid from him this time.
g|nervous|這樣比較可怕。藍色的，至少看得出來。|That's more frightening. With the blue, at least you could tell.
a|idle|她是怎麼看出來的？|How did she tell?
g|idle|她去看了他的房子。人會挑樣子給你看，房子來不及挑。|She went to see his house. A person can choose what to show you. A house doesn't have time.
g|sad|戒指中間是空的。本來有一個人在那裡。|A ring's empty in the middle. There used to be somebody there.
@chandani
g|surprised|她一個人去？！沒有帶護衛？！|She went by herself?! Without a guard?!
a|idle|沒有。她躲在木桶後面。|She did. She hid behind a barrel.
g|nervous|木桶後面有灰塵。我每次躲都會打噴嚏。|It's dusty behind barrels. I always sneeze.
a|happy|幸好她沒有。|Luckily, she didn't.
g|happy|以後要去這種地方，叫我一起去！我守門口，你進去看！|If you ever go anywhere like that, take me along! I'll guard the door, and you go in and look!
a|surprised|我進去？|I go in?
g|nervous|……那我們都不要進去。我們去叫好多人來。|…Then let's neither of us go in. We'll go and fetch lots of people.
a|happy|好。這個計畫最好。|Yes. That's the best plan of all.
@shirin
g|idle|等一下。大家都說他勇敢，又客氣？|Hang on. Everyone said he was brave and charming?
a|idle|嗯。城裡的人都喜歡他。|Mm. The whole town liked him.
g|nervous|慘了。這種的，我一定會喜歡。|Oh no. I'd have fallen for him. I know I would.
a|nervous|……我剛剛也想到這件事。|…The same thing crossed my mind.
g|angry|你怎麼可以想到！|It wasn't supposed to!
g|idle|好，我記下來。從來不請你去他家的人，要先去查他家。|Right, I'm making a note. If a man never asks you to his house, look into the house.
a|happy|叫 Ahd 陪你去。|Take Ahd with you.
g|happy|還要帶 Chandani！還要帶早餐！|And Chandani! And breakfast!
`
});
