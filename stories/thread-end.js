/* 〈線的另一頭〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   壓軸。名字的由來只在結尾「兩個阿里阿德涅」由 Chandani 無意說中一次,別的地方不要點破。 */
TEA.stories.push({
  id: 'thread-end',
  title: '線的另一頭|The Other End of the Thread',
  blurb: '公主給了王子一團線，讓他走得出迷宮。她的名字，也叫阿里阿德涅。|A princess gives a prince a ball of thread, so that he can find his way out of a maze. Her name\'s Ariadne, too.',
  region: 'europe', place: '希臘|Greece',
  origin: '希臘神話。兩千七百多年前的詩裡，就已經有阿里阿德涅的名字。用線走出迷宮的故事，古希臘人畫在陶器上，也寫在書裡。她後來怎麼了，從古代開始就有好多種說法。|A Greek myth. Ariadne is already named in poems more than 2,700 years old. The Greeks painted the maze on their pottery and wrote about the thread in their books. What became of her afterwards has been told in many different ways since ancient times.',
  history: '大約一千九百年前，普魯塔克寫忒修斯的傳記，把聽過的說法都收了進來，還說它們沒有一個對得起來。有的說神娶了她，有的說她死在島上，有的說阿里阿德涅其實有兩個。她的冠冕變成了北冕座。阿拉伯人看同一群星星，叫它「缺口的圓」。|About 1,900 years ago Plutarch wrote a life of Theseus. He put in all the versions he knew, and remarked that no two of them agree. In some a god marries her, in some she dies on an island, and in one there are two Ariadnes. Her crown became the Northern Crown. The Arabs looked at the same stars and called them "the broken ring".',
  parts: ['迷宮', '一團線', '門口', '線的另一頭', '島'],
  endings: [
    { id: 'crown', title: '天上的冠冕|A Crown in the Sky', hint: '最常見的說法：有人在島上找到了她。|The one most often told: somebody finds her on the island.', source: '古希臘詩人赫西俄德等人的說法|Hesiod and other ancient Greek writers' },
    { id: 'letters', title: '島上的信|Letters on the Island', hint: '另一個說法：王子不是故意走的。|Another version: the prince never meant to leave.', source: '派翁的說法，記在普魯塔克的《忒修斯傳》|Paeon\'s version, recorded in Plutarch\'s Life of Theseus' },
    { id: 'two', title: '兩個阿里阿德涅|Two Ariadnes', hint: '島上的人說：你們說的不是同一個人。|What the islanders say: you\'re not all talking about the same person.', source: '納克索斯島人的說法，記在普魯塔克的《忒修斯傳》|the islanders of Naxos, in Plutarch\'s Life of Theseus' }
  ],
  script: `
# open
a|idle|今天說一座迷宮，還有一團線。|Today there's a maze, and a ball of thread.
a|nervous|故事裡有一位公主。她也叫阿里阿德涅。|There's a princess in it. She's called Ariadne, too.
@nadir
g|surprised|姊，是你！|It's you!
a|happy|不是我。她比我早了好多年。|It isn't me. She lived long before I did.
g|happy|好，那我聽聽看，你們哪裡像！|All right, then I'll listen out for how you're alike!
@ahd
g|idle|跟你一樣的名字。|Your name.
a|nervous|嗯。所以這個故事，我都放到最後才說。|Mm. That's why I always leave this one till last.
g|idle|慢慢說。我不趕。|Take your time. I'm in no hurry.
@vellamo
g|surprised|你是公主？！|You're a princess?!
a|nervous|是同名。|We've got the same name.
g|happy|那我對她的要求會比較高喔！|Then I'll be expecting a lot of her!
@mizan
g|happy|名字一樣，形狀不一樣。|It's the same name, but a different shape.
a|idle|你聽聽看，她是什麼形狀。|Listen, and tell me what shape she is.
g|idle|好。我先不猜。|All right. I won't guess yet.
@chandani
g|surprised|也有別人叫阿里阿德涅喔？！|There's somebody else called Ariadne?!
a|happy|嗯。好久以前的人。|Mm. From long ago.
g|happy|我也有豆子二號！我懂！|I've got Bean the Second! I know how it works!
@shirin
g|happy|公主！叫阿里阿德涅！那一定很漂亮！|A princess! Called Ariadne! She must be beautiful!
a|nervous|……你先喝茶。|…Drink your tea.
g|happy|你臉紅了！快說快說！|You're blushing! Go on, go on!

# recap
a|idle|前面你還記得吧。我說快一點。|You remember the first part, I think. I'll be quick.
s|cave
a|idle|國王把長著牛頭的孩子關進迷宮，每九年送十四個年輕人進去。|A king shut a boy with a bull's head in a maze. Every nine years, fourteen young people were sent in.
a|idle|公主喜歡上一個要進去的王子，就給了他一團線。|The princess fell in love with a prince who was going in. She gave him a ball of thread.
a|sad|王子殺了牛頭人，順著線走出來。那個牛頭人，是公主的弟弟。|The prince killed the bull-headed one, and followed the thread out. He was the princess's own brother.
s|shoreline|ocean
a|idle|公主跟王子一起坐船離開，在一座島上睡著了。|She sailed away with the prince, and fell asleep on an island.
a|idle|她醒來的時候，船已經不見了。|When she woke, the ship was gone.
@nadir
g|idle|上次我回去，也拿了一條線。從房間走到廚房。|Last time, I took some thread home. I went from my room to the kitchen.
g|happy|我沒有迷路。可是絆倒了三個人。說吧！|I didn't get lost. But three people tripped over it. Go on!
@ahd
g|idle|我記得。她站在門口。|I remember. She was standing at the door.
g|idle|後來換她在等船。說吧。|Then it was her turn to wait, for a ship. Go on.
@vellamo
g|angry|船不見了！我氣了好幾天！|The ship was gone! I was cross for days!
g|happy|今天給我一個交代！|I want some answers today!
@mizan
g|happy|我把迷宮畫完了。只有一條線，沒有斷。|I finished drawing the maze. It's all one line. It never breaks.
g|idle|走進去跟走出來，是同一條。說吧。|It's the same line going in and coming out. Go on.
@chandani
g|sad|我後來一直在想那個弟弟……|I keep thinking about her brother…
g|happy|今天我帶了兩份點心！一份給他！說吧！|I've brought two lots of sweets today! One's for him! Go on!
@shirin
g|angry|那個王子！我連他長什麼樣子都不想知道了！|That prince! I don't even want to know what he looks like!
g|nervous|……你還是可以說一下。|…You can tell me a little, though.

# 1
s|palace-hall
a|idle|海中間有一座大島，島上有個國王。|There was a big island in the middle of the sea, and it had a king.
a|idle|王后生了一個孩子。他有人的身體，卻長著一個牛的頭。|The queen had a child. He had a boy's body, and the head of a bull.
a|idle|國王覺得丟臉，叫工匠蓋了一座走不出來的迷宮。|The king was ashamed. He had a craftsman build a maze that nobody could get out of.
s|cave
a|nervous|我沒見過迷宮，先借個山洞。你想成舊城的巷子，每條都一樣。|I've never seen a maze, so I've borrowed a cave. Think of the old town, if every alley looked the same.
a|idle|他們把那個孩子放進去，把門關上。|They put the child inside, and shut the door.
a|idle|後來大家都叫他牛頭人。其實他有名字，意思是「星星的」。|Everyone called him the bull-man after that. But he had a name. It meant "of the stars".
a|sad|我總會先說他的名字。大部分的書，要翻到後面才寫。|I always say his name first. In most books, you don't find it till much later.
@nadir
g|surprised|星星的？！|"Of the stars"?!
g|idle|……裡面有沒有燈？|…Was there a lamp in there?
a|sad|書上沒有寫。|The book doesn't say.
@ahd
g|angry|他做了什麼？|What had he done?
a|sad|那時候，什麼都還沒有做。|Nothing at all, by then.
g|angry|那就不應該關他。|Then they'd no business locking him up.
@vellamo
g|angry|覺得丟臉，就蓋一座迷宮？！那要花多少錢！|He's ashamed, so he builds a maze?! What did that cost?!
g|sad|……拿那些錢，好好把孩子養大就好了。|…They could have spent it bringing the boy up.
@mizan
g|happy|走不出來的形狀。要讓每個彎都很像。|A shape you can't get out of. All the turns have to look alike.
g|idle|住久了，應該會認得。牆摸起來都不一樣。|If you lived there, I think you'd learn it. No two walls feel the same.
@chandani
g|surprised|牛的頭？！耳朵是不是軟軟的？！|A bull's head?! Were his ears soft?!
a|happy|……應該是。|…I expect they were.
g|sad|那為什麼要關起來？！給我養啊！|Then why shut him up?! I'd have looked after him!
@shirin
g|sad|自己的孩子耶……怎麼捨得關門。|Their own child… How could they bear to shut the door?
g|angry|隔壁鄰居都沒有說話嗎？！一整座島的人！|And didn't the neighbours say anything?! A whole island full of them!

# 2
s|shoreline|ocean
a|idle|海的另一邊有一座城，打仗打輸了。|Across the sea was a city that had lost a war with him.
a|idle|國王要他們每九年送十四個年輕人來，放進迷宮裡。|The king made them send fourteen young people every nine years, to be put in the maze.
a|sad|沒有一個人走出來。|Not one ever came out.
a|idle|第三次的時候，船上有那座城的王子。是他自己說要來的。|The third time, the city's prince was on the ship. He'd asked to come.
s|palace-court
a|idle|公主看見他，就喜歡上他了。|The princess saw him, and fell in love.
a|idle|她去問蓋迷宮的工匠：「要怎麼樣才走得出來？」|She went to the craftsman who'd built the maze. "How can you get out?" she asked.
a|happy|工匠說：「帶一團線進去。」|"Take a ball of thread," said the craftsman.
@nadir
g|surprised|就這樣？！一團線？！|That's all?! A ball of thread?!
g|happy|好聰明！最難的題目，答案都好短！|That's so clever! The hardest questions always have the shortest answers!
@ahd
g|idle|他自己說要來的。|He asked to come.
g|idle|那他應該想過，走不出來要怎麼辦。|Then he must have thought about what he'd do if he couldn't get out.
a|idle|書上說他沒有想。是她想的。|The book says he hadn't. She was the one who did.
@vellamo
g|happy|工匠自己把答案說出去了！他是不是早就想說了！|The craftsman gave away his own secret! I bet he'd been dying to tell somebody!
g|idle|蓋那種東西的人，晚上應該睡不好。|You can't sleep well when you've built a thing like that.
@mizan
g|happy|迷宮有好多彎。線只有一條。|A maze has all those turns. There's only one thread.
g|idle|剛好。|Just right.
@chandani
g|sad|十四個人都沒有回家……他們家裡的人一定一直在等。|Fourteen people, and none of them came home… Their families must have waited and waited.
g|angry|我不喜歡這個國王！|I don't like this king!
@shirin
g|lovestruck|一見鍾情！為了救別人自己來的王子！一定很帥！|Love at first sight! A prince who came to save the others! He must be gorgeous!
a|nervous|……你先不要太喜歡他。|…Don't get too fond of him.
g|surprised|咦？為什麼？|Huh? Why not?

# 3
s|cave-dusk
a|idle|那天晚上，公主拿著線，在迷宮門口等王子。|That night the princess waited for the prince at the door of the maze, with the thread.
a|idle|她說：「把這頭拿好，一邊走一邊放。回來的時候，順著它走。」|"Let it out as you go," she said. "When you come back, just follow it."
a|idle|她又說：「你出來以後，帶我一起走。」王子答應了。|"And when you come out," she added, "take me with you." The prince promised.
a|idle|王子走進去了。線在地上一點一點變長。|The prince went in. Little by little, the thread ran out along the ground.
a|idle|有的書說線綁在門上。也有人說另一頭一直在她手裡。|Some books say it was tied to the door. Others say she held the other end the whole time.
a|sad|如果是我寫，會寫她在門口站了多久。書上都跟著王子走進去了。|If I were writing it, I'd say how long she stood there. The books all go in with the prince.
@nadir
g|idle|線會動，就是他還在走。線不動，就是他停下來了。|If the thread moves, he's still walking. If it stops, he's stopped.
g|surprised|所以她在外面，也知道裡面的事！|So she could tell what was going on, even from outside!
@ahd
g|idle|等的人比較累。|It's harder for the one who waits.
a|surprised|比走進去的還累？|Harder than going in?
g|idle|走的人知道自己在哪裡。|The one who's walking knows where he is.
@vellamo
g|happy|對！鏡頭應該留在門口！我們只看到線！|Yes! We should've stayed at the door! All we'd see is the thread!
g|idle|線突然不動了。……哎，我自己起雞皮疙瘩了。|And all at once it stops. …Oh, I've given myself goosebumps.
@mizan
g|idle|一條線有兩頭。書只畫了一頭。|A thread has two ends. The book only drew one.
g|happy|我來畫她的手。|I'll draw her hand.
@chandani
g|happy|我也這樣帶過驢子！晚上看不到，就一起牽著繩子！|I've led the donkeys like that! When it's too dark to see, we all hold on to the rope!
g|happy|只要繩子沒有鬆，就知道大家都在！|As long as it's tight, you know everybody's there!
@shirin
g|idle|「帶我一起走」。她有沒有叫他寫下來？|"Take me with you." Did she get that in writing?
a|nervous|沒有。他用說的。|No. He just said it.
g|angry|用說的不算！要蓋章！|Saying it doesn't count! You need a stamp!

# 4
s|cave-dusk
a|idle|迷宮的最裡面，就是那個牛頭的孩子。他已經長大了。|At the very middle of the maze was the child with the bull's head. He'd grown up by now.
a|idle|王子打倒了他。書上寫得好快，只有一句。|The prince killed him. The book's quick about it. It only takes a line.
a|idle|王子順著線走回來。十四個年輕人都活著出來了。|He followed the thread back. All fourteen of them came out alive.
a|happy|公主在門口。線一圈一圈，又回到她手裡。|The princess was at the door. Turn by turn, the thread came back into her hands.
a|sad|大家都在笑，都在抱來抱去。沒有人往門裡看。|Everybody was laughing, and hugging each other. Nobody looked back through the door.
a|sad|這一句是我自己加的：她把線捲好，才發現有一段是紅的。|This line I added myself: as she wound it up, she saw that a length of it was red.
a|sad|線的另一頭，是她的弟弟。|At the other end of that thread was her brother.
@nadir
g|sad|……|…
g|idle|……姊。如果是你，會把線拿給別人嗎？|…If it were you, would you give the thread to somebody else?
a|sad|不會。我會自己進去。|No. I'd go in myself.
g|happy|嗯。那我在裡面會出聲。你比較好找。|Mm. Then I'll make a noise in there. So you can find me.
@ahd
g|headache|她救了十四個人。|She saved fourteen people.
a|sad|嗯。|Mm.
g|sad|……我算不出來。這個不能用算的。|…I can't make it add up. It isn't that sort of thing.
@vellamo
g|sad|……這段我不打分數。|…I'm not giving marks for this part.
a|sad|好。|All right.
g|sad|從小關在裡面，第一個走到他面前的人，手上拿著劍。|He's shut in there from a baby. And when somebody finally comes to him, they're holding a sword.
@mizan
g|idle|那條線在最裡面的地方，打了一個彎。|Right at the middle, the thread makes a bend.
g|sad|（手指停在空中）……我畫到這裡，手就不想動了。|(his finger stopping in the air) …I got this far, and my hand didn't want to go on.
@chandani
g|sad|他一個人在裡面住那麼久……終於有人來了耶。|He was in there all by himself for so long… And then somebody came.
g|sad|他是不是以為，有人要來陪他玩？|Do you think he thought they'd come to play?
a|sad|……我沒有想過這個。|…I'd never thought of that.
@shirin
g|sad|她知不知道？她拿線給他的時候，知不知道他要去做什麼？|Did she know? When she gave him the thread, did she know what he was going to do?
a|sad|書上沒有寫她怎麼想。|The book doesn't say what she thought.
g|sad|……這麼重要的事，怎麼可以不寫。|…How can they leave out a thing like that?

# 5
s|ship-underway|ocean
a|idle|天還沒亮，他們就坐船離開了。公主也在船上。|They sailed before dawn. The princess was on board, too.
a|idle|她再也不能回家了。她幫了外人，父親不會原諒她。|She could never go home again. She'd helped a stranger, and her father wouldn't forgive it.
s|shoreline|ocean
a|idle|船在一座島停下來休息。她太累了，在沙灘上睡著了。|They stopped to rest at an island. She was so tired that she fell asleep on the beach.
a|surprised|她醒來的時候，旁邊沒有人。海上也沒有船。|When she woke, there was nobody beside her. There was no ship on the sea.
a|idle|她把手放在眼睛上面，看了好久。|She shaded her eyes, and went on looking.
a|sad|我每次說到這裡都會想：她身上還有沒有那團線。|Every time I get here, I wonder if she still had that ball of thread.
@nadir
g|angry|他忘記了？！十四個人都沒有人數一下嗎？！|He forgot her?! There were fourteen of them, and nobody did a count?!
g|idle|我們出去看星星，回來都要點名兩次。|When we go out to look at the stars, they call the register twice before we go back.
@ahd
g|angry|他答應過要帶她走。|He promised to take her with him.
a|sad|嗯。他有帶。只帶到這裡。|Mm. He did. He took her this far.
g|angry|那不叫做到。|That isn't keeping a promise.
@vellamo
g|angry|人還在睡，船就開走了？！|She's asleep, and they just sail off?!
g|angry|我被丟在港口過！那個船長的名字，我現在還記得！|I've been left behind at a harbour! I still remember that captain's name!
@mizan
g|idle|沙灘上，她睡過的地方，應該有一個形狀。|There'd be a shape in the sand, where she'd slept.
g|sad|旁邊沒有別的形狀。|And no other shape beside it.
@chandani
g|angry|（站起來）我去找他！|(getting up) I'll go and find him!
a|surprised|……那是好久以前的事了。|…It was a very long time ago.
g|angry|（坐下，抱著手）那我先坐著生氣！|(sitting down, arms folded) Then I'll sit here and be angry!
@shirin
g|angry|我剛剛還說他帥！我收回！全部收回！|I said he was gorgeous! I take it back! I take it all back!
a|happy|我有叫你先不要太喜歡他。|I did tell you not to get too fond of him.
g|sad|（把自己的點心推過去）這個，給沙灘上那個阿里阿德涅。|(pushing her sweets across) Here. For the Ariadne on the beach.

# fork
a|idle|他為什麼走，每本書說的都不一樣。她後來怎麼了，也都不一樣。|The books don't agree about why he left. They don't agree about what became of her, either.
a|idle|有個人把那些說法都抄在一起。他說沒有一個對得起來。|There was a man who copied them all down together. No two of them match, he said.
a|nervous|所以我也不知道哪個是真的。今天說哪一種呢？|So I don't know which is true. Which shall I tell today?

# end crown
s|shoreline|ocean
a|idle|那裡的人說有一位管葡萄的神，剛好經過那座島。|The people there say that a god, the god of the vine, happened to be passing the island.
a|idle|他看見她一個人坐在沙灘上，就在她旁邊坐下來。|He saw her sitting on the beach all alone, and sat down beside her.
a|happy|後來他們結婚了。她戴著一頂好亮的冠冕。|Later on, they were married. She wore a crown that shone.
a|idle|他們說神讓她永遠不會老，也不會死。|They say the god made it so that she'd never grow old, and never die.
s|sky-dusk
a|idle|他還把那頂冠冕放到天上，變成一圈星星。現在還看得到。|And he set her crown in the sky, as a ring of stars. You can still see it.
a|idle|我們這裡看到的是同一圈。大家叫它「缺口的圓」。|We've got the same ring in our sky. We call it "the broken ring".
a|sad|這一句是我自己加的：她每天晚上看天空，都先找另外一顆。|This line I added myself: when she looked up at night, there was another star she always looked for first.
@after
a|sad|我想的是她弟弟。他的名字，意思就是「星星的」。|I mean her brother. His name meant "of the stars".
a|sad|天上有她的冠冕，每本書都寫了是哪一圈。|Her crown's up there, and every book tells you where to find it.
a|sad|沒有一本書寫了哪一顆是他。|Not one of them says which star is his.
@nadir
g|happy|缺口的圓！我知道在哪裡！夏天的晚上，抬頭就有！|The broken ring! I know where that is! On summer nights, it's right overhead!
g|idle|那個缺口旁邊，有一顆小的。書上只有編號。|There's a little one by the gap. In the book it's only got a number.
a|sad|……|…
g|idle|我可以幫他登記。學院的星圖，下面有一格可以寫別名。|I can put him down for it. There's a space on the academy's star chart for other names.
a|surprised|可以這樣嗎？|Are you allowed to?
g|happy|沒有人說不行！而且只要寫上去，明年的學生就會照抄！|Nobody's said I can't! And once it's on there, next year's students will all copy it!
@ahd
g|idle|她坐在沙灘上。有人過來，在旁邊坐下。|She's sitting on the beach. Someone comes along, and sits down.
a|idle|嗯。|Mm.
g|idle|沒有問她為什麼一個人。|He didn't ask why she was alone.
a|surprised|……書上沒有寫他有沒有問。|…The book doesn't say whether he did.
g|happy|你剛才說的時候，也沒有。我覺得這樣說很好。|You didn't have him ask, when you told it. I liked it that way.
g|headache|……冠冕我就不懂了。戴在頭上，不會重嗎？|…I don't understand about the crown, though. Isn't it heavy, on your head?
a|happy|所以才放到天上吧。|Perhaps that's why he put it in the sky.
@vellamo
g|happy|被人丟下，結果嫁給神！王子你看看你！|She gets dumped, and marries a god! How d'you like that, Prince?!
a|happy|幾分？|How many points?
g|idle|八分。神來得太剛好了。她都還沒有自己站起來。|Eight. The god turns up a bit too neatly. She hadn't even got to her feet by herself.
a|idle|你會怎麼改？|How would you change it?
g|happy|先讓她在島上住一陣子！學會抓魚！蓋一間歪歪的房子！|Let her live on the island for a while! Learn to catch fish! Build a wonky little house!
g|idle|神來的時候，她說：「等一下，我的魚快焦了。」|So when the god turns up, she says, "Wait a minute, my fish is burning."
a|happy|……這個我要寫下來。|…I'm writing that down.
@mizan
g|happy|缺口的圓！我最喜歡那一個！|The broken ring! That's my favourite one!
a|happy|我就知道。|I thought it might be.
g|idle|沒有缺口的圓，誰都進不去。有缺口，才有門。|If a ring hasn't got a gap, nobody can get in. The gap's the door.
a|surprised|……迷宮也是。|…So has the maze.
g|happy|嗯。同一個形狀。一個在地下，一個在天上。|Mm. It's the same shape. One's underground, and one's in the sky.
g|sad|弟弟在地下的那個。姊姊在天上的那個。|He's in the one below. She's in the one above.
@chandani
g|happy|有人來了！太好了！她不用一個人了！|Somebody came! Hooray! She isn't alone any more!
g|idle|那個神有沒有帶吃的？她應該很餓。|Did he bring any food? She must have been hungry.
a|happy|他管葡萄。應該有葡萄。|He's the god of the vine. I expect there were grapes.
g|happy|好！葡萄可以！|Good! Grapes are fine!
g|sad|……那弟弟呢？他可不可以也上去？|…What about her brother? Can't he go up there, too?
a|sad|書上沒有寫。|The book doesn't say.
g|happy|那我今天晚上找一顆耳朵軟軟的星星給他！|Then I'll find him one tonight! A star with soft ears!
@shirin
g|happy|這才對嘛！走了一個爛的，來了一個好的！|That's more like it! A rotten one goes, and a good one comes!
g|lovestruck|還把冠冕放到天上！全世界都看得到！|And he put her crown in the sky! The whole world can see it!
a|happy|你喜歡？|You like it?
g|happy|喜歡！那個王子每次晚上抬頭，都會看到！氣死他！|I love it! Every time that prince looks up at night, there it is! It'll drive him mad!
a|surprised|……我沒有想過這個。|…I hadn't thought of that.
g|idle|不過結婚之前，要先問清楚他會不會半夜開船。|Mind you, before the wedding I'd ask if he's in the habit of sailing off at night.

# end letters
s|ship-underway-dusk|ocean
a|idle|有一個人說大家都弄錯了，不是那座島。|There was a man who said everybody had got it wrong. It was a different island.
a|idle|他說船遇到暴風。公主肚子裡有孩子，暈船暈得好難過。|The ship ran into a storm, he said. The princess was expecting a baby, and she was dreadfully seasick.
s|shoreline-dusk|wind
a|idle|王子先送她上岸，再回去救船。結果風把船吹走了。|The prince set her ashore, and went back to save the ship. And the wind swept it away.
a|idle|島上的女人把她帶回家，照顧她。她每天都在等。|The women of the island took her in, and cared for her. Every day she waited.
a|sad|她們看她太難過，就寫了信，說是王子寄來的。|She was so unhappy that they wrote her letters, and told her they came from the prince.
a|sad|孩子要出生的時候，她死了。她們把她葬在樹林裡。|When the baby was due, she died. They buried her among the trees.
a|sad|王子後來真的回來了。他哭著留下錢，請她們每年記得她。|And then the prince really did come back. He wept, and left money, and asked them to remember her every year.
a|idle|他還做了兩個小小的像，一個銀的，一個銅的。|He had two little statues made of her, too, one silver and one bronze.
@after
a|sad|王子的名字留下來了。那些寫信的人，一個名字也沒有。|We know the prince's name. Of the women who wrote those letters, we haven't got a single one.
a|sad|她們要猜他會說什麼，還要寫得像他。|They had to guess what he'd say, and make it sound like him.
a|sad|如果是我寫，會寫她其實知道，可是每一封都收好了。|If I were writing it, I'd say she knew all along. And she kept every one.
@nadir
g|idle|字不一樣，看得出來吧。|The writing would be different. She'd have noticed.
a|sad|我也這樣想。|I think so, too.
g|idle|而且暴風天沒有船。沒有船，信是怎麼來的？|And there aren't any ships in a storm. So how did the letters get there?
g|surprised|……她一定第一封就知道了。|…She must have known from the very first one.
a|idle|那她為什麼不說？|Why didn't she say so?
g|idle|如果說了，就不會有下一封了。|If she had, there wouldn't have been another.
a|surprised|……|…
@ahd
g|headache|她們騙了她。|They lied to her.
a|idle|嗯。你覺得不應該？|Mm. You think they shouldn't have?
g|headache|不應該。……可是換成我在那裡，我也不知道要怎麼跟她說。|They shouldn't. …But if I'd been there, I don't know what I'd have told her.
a|sad|嗯。|Mm.
g|idle|我不會寫信。我會每天去看海。有船就回來說有，沒有就說沒有。|I wouldn't write letters. I'd go and look at the sea every day, and tell her if there was a ship or not.
a|happy|每天都去？|Every day?
g|idle|每天。|Every day.
@vellamo
g|surprised|等一下，他不是故意的？！那我氣了半天是在氣誰！|Wait, he didn't mean to?! Then who've I been angry with all this time?!
a|nervous|這個版本裡，是風。|In this one, it's the wind.
g|sad|……風我沒辦法罵。|…I can't shout at the wind.
g|idle|跑海路的人，家裡都收過這種信。寫的人都是鄰居。|If you've got family at sea, you've had letters like that. It's always the neighbours who write them.
a|sad|你收過嗎？|Have you had one?
g|idle|我幫忙寫過。寫了三次才寫好。駱駝不敢畫上去。|I helped to write one. It took me three goes. I didn't dare put a camel on it.
@mizan
g|idle|兩個像。一個銀的，一個銅的。|Two statues. One silver, and one bronze.
a|idle|嗯。都好小。|Mm. They were only little.
g|idle|銀的會變黑。銅的會變綠。|Silver goes black. Bronze goes green.
g|happy|放久了，就不像她了。可是還是她。|After a while they don't look like her. But they're still her.
a|sad|……嗯。|…Mm.
g|sad|信比較輕。風一吹就沒有了。我想畫信。|Letters are lighter. One gust, and they're gone. I'd like to draw the letters.
@chandani
g|sad|（眼睛紅紅的）……她們好好喔。|(her eyes red) …They were so nice.
a|sad|嗯。|Mm.
g|sad|我不太會寫字。可是我可以陪她去海邊等。|I'm not much good at writing. But I could go down to the sea with her, and wait.
a|happy|這樣也好。|That would be good, too.
g|angry|王子也是！回來了為什麼不早一點！|And that prince! Why couldn't he come back sooner?!
g|sad|……是風不讓他回來。那我不能生氣了。|…The wind wouldn't let him. So I can't be angry any more.
@shirin
g|sad|我不行了……他真的有回來……|I can't bear it… He really did come back…
a|sad|（遞手帕）|(passing her a handkerchief)
g|sad|信是假的，可是她們對她好，是真的……|The letters weren't real, but they were really being kind to her…
a|surprised|……嗯。就是這樣。|…Yes. That's just it.
g|angry|錢有什麼用！兩個那麼小的像！至少也做大一點！|What good's money?! And two tiny statues! He could've made them bigger!
g|idle|那筆錢，希望她們拿去買了好一點的紙。|I hope they spent it on some nice paper.

# end two
s|private-courtyard
a|idle|那座島上的人說你們都沒說錯，因為阿里阿德涅有兩個。|The people of that island say nobody's got it wrong. There were two Ariadnes.
a|idle|第一個嫁給了神，生了兩個孩子，過得好幸福。|The first one married a god, and had two sons, and was very happy.
a|idle|好多年以後，又有一個。她跟王子走，被丟在島上。|Many years later there was another. She went away with the prince, and was left on the island.
a|idle|她身邊只有一個老奶媽，陪她到島上。奶媽叫科爾庫涅。|All she had with her was her old nurse, whose name was Korkyne.
a|sad|她沒有遇到神。她在島上住下來，後來死在那裡。|She never met a god. She stayed on the island, and she died there.
a|idle|島上的人每年幫她們過兩個節。|Every year, the islanders kept two festivals for them.
a|happy|第一個的節日，大家又唱又跳。|On the first one's day, everybody sang and danced.
a|sad|第二個的節日，沒有人唱歌。大家會哭。|On the second one's day, nobody sang. They wept.
@after
a|sad|奶媽也有一座墳。島上的人會帶人去看。|The nurse has a grave of her own. The islanders used to show it to people.
a|sad|別的書都說她醒來，旁邊沒有人。只有這裡說有人陪她。|All the other books say she woke up alone. Only here is there somebody with her.
a|sad|第二個阿里阿德涅沒有冠冕。可是站在門口拿著線的，是她。|The second Ariadne never had a crown. But she's the one who stood at the door, and held the thread.
@nadir
g|happy|兩個！這樣就全部對得起來了！|Two of them! Then it all fits!
a|happy|你喜歡這個？|You like this one?
g|happy|喜歡！算不出來的時候，先看是不是把兩個東西當成一個！|I do! When the sums won't work, check if you've counted two things as one!
g|idle|早上的星和晚上的星，以前的人也以為是兩顆。那個是反過來的。|People used to think the morning star and the evening star were two. That's the other way round.
a|idle|原來是一顆。|And they're the same one.
g|idle|嗯。……姊，你是第幾個？|Mm. …Which one are you?
a|nervous|我？我是煮茶的那個。|Me? I'm the one who makes the tea.
@ahd
g|idle|哭的那個節，我會去。|I'd go to the one where they weep.
a|surprised|不去跳舞的？|Not the one with the dancing?
g|headache|跳舞我不會。|I can't dance.
g|idle|而且那個人過得很好，不缺我一個。|Besides, she's doing well. She doesn't need me.
a|sad|嗯。|Mm.
g|idle|那個奶媽，沒有答應過要陪她。她還是去了。|Nobody made that nurse promise to go. She went anyway.
g|happy|我比較想記住她的名字。你再說一次。|It's her name I'd like to remember. Say it again.
a|happy|科爾庫涅。|Korkyne.
@vellamo
g|surprised|等一下，吵了幾百年，答案是有兩個人？！|Wait. They argue for hundreds of years, and the answer is that there were two of them?!
a|nervous|島上的人是這樣說的。|That's what the islanders say.
g|happy|好賴皮！可是好聰明！兩邊的客人都不得罪！|What a cheat! But it's brilliant! You don't upset either lot of customers!
g|idle|還可以過兩次節。賣東西的一定最高興。|And they get two festivals out of it. The shopkeepers must have been thrilled.
g|sad|……第二個節，我會早一點收攤。|…On the second one, I'd shut up shop early.
a|happy|我去幫你收。|I'll come and help.
@mizan
g|happy|一個笑的，一個哭的。中間摺一下，剛好疊在一起。|One laughs, and one weeps. Fold it down the middle, and they fit.
a|idle|你覺得是兩個人，還是一個？|Do you think they were two people, or one?
g|idle|從前面看是一個。從旁邊看是兩個。|From the front, it's one. From the side, it's two.
a|happy|那今天你坐在哪一邊？|And where are you sitting today?
g|happy|前面。我看到你。|In front. I can see you.
g|idle|你手上那條線，繞在杯子上了。|You've got a thread there. It's caught round your cup.
a|surprised|……真的。什麼時候的。|…So I have. How long's that been there?
@chandani
g|happy|兩個阿里阿德涅！不對，是三個！還有你！|Two Ariadnes! No, wait, three! There's you!
a|nervous|我不算吧。我又沒有迷宮，也沒有王子。|I don't think I count. I haven't got a maze. Or a prince.
g|idle|可是她站在門口，拿著線，裡面的人才走得出來啊。|But she stood at the door with the thread, and that's how they got out.
g|happy|那你也是啊！你說故事的時候，我都有跟著走出來！|Well, so do you! When you tell a story, I always follow it out!
a|surprised|……|…
a|happy|（把她的茶倒滿）|(filling her cup to the brim)
g|surprised|哇！太滿了！要掉出來了！|Whoa! That's too full! It's going to spill!
@shirin
g|idle|所以運氣好的那個，跟運氣不好的那個，同一個名字。|So the lucky one and the unlucky one had the same name.
a|sad|嗯。|Mm.
g|idle|我們錢莊也有。兩個客人同名，一個存錢，一個欠錢。|We get that at the bank. Two customers with one name. One's got savings, and one's got debts.
a|nervous|會弄錯嗎？|Do you ever mix them up?
g|nervous|弄錯過一次……害欠錢的那個，高興了一整天。|Just once… The one with the debts was happy for a whole day.
a|happy|那天是他的節日。|That was his festival, then.
g|happy|對！所以第二個阿里阿德涅，也要讓她跳一次舞！|Yes! So I say the second Ariadne should get a dance, too! Just once!
`
});
