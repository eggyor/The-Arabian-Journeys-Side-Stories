/* 〈牛尾拂塵〉 接力故事(relay):六個兒子各用一種本領救爸爸,一段說給一位朋友聽。
   寫法見 docs/故事寫作規範.md「接力故事」,寫完跑 node tools/check_story.js
   每段請玩家選「兒子記得爸爸的哪件事」。三個選項都對,選項底下的 m 是結局裡會用到的那一句,由 # end 的 k|段數 播出來。
   不寫 Ariadne、Nadir 自己的父親。 */
TEA.stories.push({
  id: 'cow-tail', relay: true,
  heading: '六種本領（{a}／{b}）|Six gifts ({a} of {b})',
  title: '牛尾拂塵|The Cow-Tail Switch',
  blurb: '獵人去了森林，一直沒有回來。小兒子學會說話，第一句就問：「爸爸在哪裡？」六個哥哥這才出門去找。|A hunter went into the forest, and never came back. When his youngest son learns to talk, the first thing he says is, "Where\'s Father?" And so his six brothers set out to look.',
  region: 'africa', place: '賴比瑞亞|Liberia',
  origin: '西非賴比瑞亞的故事，二十世紀時由考蘭德和赫佐格兩位學者記錄下來。牛尾拂塵是用牛尾巴的毛做的，跳舞、說話的時候拿在手上，是很光榮的東西。|A tale from Liberia, in West Africa, written down in the twentieth century by the scholars Courlander and Herzog. The switch is made from the hair of a cow\'s tail. It\'s carried when you dance or make a speech, and it\'s a great honour to have one.',
  history: '兒子有幾個，每個版本不一樣，有三個、五個，也有更多。本領也分得不一樣。非洲有很多這樣的故事，說到最後會問大家：「換成你，你會給誰？」然後全村的人一起爭論。兒子們想起來的事，是 Ariadne 請大家一起補上的。|The number of sons changes: there may be three, or five, or more, and their gifts are shared out differently. There are many tales like this in Africa. At the end the teller asks, "Who would you give it to?" and the whole village argues. The things the sons remember are Ariadne\'s idea, and she\'s asked everyone to help fill them in.',
  parts: ['找', '骨頭', '皮膚', '血', '呼吸', '走路'],
  chapters: [
    { guest: 'chandani', title: '會找路的|The One Who Finds', clue: '大哥在森林裡找到了爸爸留下的東西。|The eldest found what was left of Father in the forest.' },
    { guest: 'mizan', title: '會拼骨頭的|The One Who Joins', clue: '二哥把骨頭一塊一塊放回原來的地方。|The second put the bones back where they belonged.' },
    { guest: 'vellamo', title: '會織皮膚的|The One Who Covers', clue: '三哥把爸爸的樣子織了回來。|The third wove back the way Father looked.' },
    { guest: 'shirin', title: '會讓人變暖的|The One Who Warms', clue: '四哥讓爸爸的身體暖了起來。|The fourth made Father warm again.' },
    { guest: 'nadir', title: '會還呼吸的|The One Who Breathes', clue: '五哥讓爸爸又有了呼吸。|The fifth gave Father back his breath.' },
    { guest: 'ahd', title: '會叫人站起來的|The One Who Raises', clue: '六哥讓爸爸站了起來，跟大家一起回家。|The sixth got Father on his feet, and they all walked home.' }
  ],
  endings: [
    { id: 'gift', title: '給誰|Who Gets It', hint: '六個人都做完了。|All six have done their part.', source: '西非賴比瑞亞的故事|a tale from Liberia' }
  ],
  script: `
# 1
a|idle|今天的故事，要請六個人幫忙。我想從你開始。|I need six people's help with today's story. I'd like to start with you.
g|surprised|我？！第一個？！|Me?! First?!
a|happy|因為第一段要在森林裡找東西。你最會找。|Because the first part's about finding something in a forest. You're the best at finding.
g|happy|對！我找過走丟的小驢子！三天！|I am! I found a lost donkey once! It took three days!
s|farmland
a|idle|從前，森林旁邊有一個村子。村子裡有一個獵人，叫奧加盧薩。|Once there was a village at the edge of a forest. A hunter lived there, called Ogaloussa.
a|idle|有一天早上，他拿起弓，走進森林。晚上，他沒有回來。|One morning he took his bow, and went into the forest. That night, he didn't come home.
a|sad|第二天也沒有。大家本來都在說這件事，後來慢慢就不說了。|Nor the next day. At first everyone talked about it. And then, little by little, they stopped.
g|sad|不說了？為什麼不去找？|They stopped? Why didn't they go and look?
a|sad|田要種，衣服要洗。六個兒子都很忙。每個人都以為別人會去。|There were fields to plant. His six sons were busy, and each of them thought that another one would go.
a|happy|後來媽媽又生了一個小弟弟，叫普利。普利開始會說話了。|Then their mother had one more baby, a boy called Puli. He grew, and he began to talk.
a|surprised|他說的第一句話是：「爸爸在哪裡？」|And the first thing that he ever said was, "Where's Father?"
g|surprised|……對啊！爸爸在哪裡！|…That's right! Where is he!
a|sad|六個哥哥都停下來了。沒有人答得出來。|His six brothers all stopped what they were doing. Not one of them could answer.
a|idle|大哥說：「我們去找他。」他們就一起走進森林。|"Let's go and find him," said the eldest. And they went into the forest together.
s|forest
a|idle|大哥有一種本領，什麼東西他都找得到。|The eldest had a gift. He could find anything.
a|nervous|可是已經過了那麼多年，腳印都沒有了。|But it had been so many years, and there weren't any footprints left.
g|nervous|下過雨就沒有了……那時候要想牠平常喜歡去哪裡……|The rain washes them away… Then you've got to think about where it likes to go…
a|surprised|你說得對。要先想起他是什麼樣的人，才知道他會走哪裡。|You're right. He'd have to remember what sort of man his father was, to know which way he'd gone.
a|idle|大哥閉上眼睛想。他好久沒有想爸爸了。|He closed his eyes, and thought. He hadn't thought about his father for a long time.
q|大哥想起了爸爸的什麼？|What did the eldest remember about his father?
o|他會在樹上刻三條線|He cut three lines in the trees
a|happy|三條線！大哥在一棵樹上，真的找到了三條舊舊的線。|Three lines! And there on a tree he found them, three old marks.
m|happy|回村子的路上，爸爸摸摸樹，又刻了三條線。|On the way home, Father put his hand on a tree, and cut three lines in it.
o|他喜歡走有花的路|He liked the path with the flowers
a|happy|有花的路！大哥就跟著花走，一直走到花最多的地方。|The path with the flowers! So he followed the flowers, to where they grew thickest.
m|happy|回村子的路上，爸爸繞了一點遠路，因為那邊有花。|On the way home, Father took the long way round, because there were flowers.
o|他會停下來聽鳥叫|He'd stop and listen to the birds
a|happy|聽鳥叫！大哥也停下來聽。有一隻鳥，一直在同一個地方叫。|The birds! So he stopped and listened, too. There was one bird that kept singing in the same place.
m|happy|回村子的路上，有一隻鳥在叫。爸爸停下來，聽牠叫完。|On the way home, a bird began to sing. Father stopped, and listened until it had finished.
q|end
r
g|happy|對！就是要這樣找！要想牠喜歡什麼！|Yes! That's how you do it! You think about what they like!
s|forest-dusk
a|sad|大哥走到一塊空地。地上有一把舊的弓，還有好多白白的骨頭。|He came to a clearing. There lay an old bow. And round it lay a great many white bones.
g|sad|……啊。|…Oh.
a|sad|嗯。他們知道爸爸怎麼了。六個人站在那裡，誰都沒有說話。|Mm. So they knew what had happened. The six of them stood there, and nobody spoke.
s|home
g|sad|找到了……可是……|They found him… But…
a|idle|還沒有完。二哥也有本領。下一段，我要說給 Mizan 聽。|It isn't over. The second brother has a gift, too. I'm taking the next part to Mizan.
g|happy|二哥會修好對不對！要快一點喔！我去告訴大家，他找到了！|He can mend him, can't he! Tell it quickly! I'm going to tell everybody that he's found!

# 2
a|idle|Chandani 有沒有跟你說？|Did Chandani tell you?
g|idle|她說：「找到了。」然後就跑了。|She said, "He's found." And then she ran off.
a|happy|那我說清楚一點。|I'd better explain, then.
a|idle|有個獵人走進森林，沒有回來。家裡六個兒子都太忙，慢慢就忘了。|A hunter went into the forest, and didn't come back. His six sons were busy, and little by little, they forgot.
a|idle|後來小弟弟學會說話，問：「爸爸在哪裡？」六個哥哥才去找。|Then their baby brother learned to talk, and asked, "Where's Father?" So the six of them went to look.
a|sad|大哥找到了一把弓，還有一地的骨頭。|The eldest found a bow, and bones lying all over the ground.
g|idle|一個形狀散開了。|A shape that's come apart.
a|idle|嗯。二哥說：「我會把骨頭拼回去。」|Mm. "I can put bones together," said the second brother.
s|forest-dusk
a|idle|他蹲下來，把骨頭一塊一塊撿起來。大的，小的，彎的，直的。|He knelt down, and gathered them up one by one. Big and small, bent and straight.
g|happy|先分大小，再看兩頭。兩頭會告訴你它要接誰。|You sort them by size, and then look at the ends. The ends tell you what they want to join.
a|surprised|你怎麼知道？|How do you know?
g|idle|拼磁磚也是。每一塊的邊，都在等另外一塊。|It's the same with tiles. Every edge is waiting for another one.
a|idle|他拼好了腳，拼好了手，拼好了背。可是看起來不太像爸爸。|He did the feet, and the hands, and the back. But somehow it didn't look like Father.
a|sad|骨頭都對了，可是那個樣子，是隨便一個人躺在那裡。|All the bones were right. But it could've been anyone lying there.
g|idle|還少一個東西。他站著的時候，是什麼形狀。|There's something missing. What shape was he, when he stood up?
a|surprised|對。二哥要先想起來。|Yes. That's what he had to remember.
q|二哥想起了爸爸的什麼？|What did the second brother remember?
o|他好高，進門都要低頭|He was so tall he had to duck through doors
a|happy|好高！二哥把腿骨拉直，放遠一點。爸爸一下子就變高了。|So tall! He straightened the leg bones, and set them farther apart. All at once, Father was tall again.
m|happy|到了家門口，爸爸低了一下頭，才走進去。|At the door of his house, Father ducked his head before he went in.
o|他坐著的時候，背好直|He sat with his back very straight
a|happy|背好直！二哥把背上的骨頭，一塊一塊排成一條線。|Very straight! So he set the bones of the back in a line, one after another.
m|happy|到了家裡，爸爸坐下來，背還是挺得好直。|When he got home, Father sat down, with his back as straight as ever.
o|他的頭總是歪一邊|His head was always tilted to one side
a|happy|歪一邊！二哥把頭輕輕轉了一點點。啊，這樣就對了。|To one side! He turned the head, just a little. Ah. That was it.
m|happy|到了家裡，爸爸看著小兒子，頭歪一邊，想了好久。|When he got home, Father looked at his littlest son with his head on one side, and thought for a long time.
q|end
r
g|happy|歪的地方，才是他。|The part that's off is the part that's him.
a|surprised|……嗯。大家都看出來了，那是爸爸。|…Mm. They could all see it now. It was Father.
g|idle|可是他還是線。只有線，沒有面。|But he's only lines. There aren't any surfaces yet.
a|idle|所以要換三哥了。|So it's the third brother's turn.
s|home
a|idle|下一段我想說給 Vellamo 聽。|I'd like to tell the next part to Vellamo.
g|idle|我可以把他畫下來嗎？只有線的時候。|May I draw him? While he's still only lines?
a|sad|好。|Yes.
g|happy|我會畫站著的。這樣他等的時候，比較不累。|I'll draw him standing up. It won't be so tiring for him, while he waits.

# 3
g|surprised|Mizan 給我看了一張畫！一個骨頭人！站得好直！那是誰？！|Mizan showed me a drawing! A man made of bones! Standing up! Who is it?!
a|happy|是今天故事裡的爸爸。|He's the father in today's story.
g|surprised|爸爸？！好，你給我從頭說！|A father?! Right, start from the beginning!
a|idle|有個獵人走進森林，沒有回來。六個兒子太忙，慢慢就忘了。|A hunter went into the forest, and didn't come back. His six sons were too busy, and little by little, they forgot.
a|idle|直到小弟弟會說話，問了一句：「爸爸在哪裡？」|Until their baby brother learned to talk, and asked, "Where's Father?"
g|sad|哎……那句話，誰聽了都要坐下來。|Oh… Anyone would have to sit down, after that.
a|idle|大哥在森林裡找到他。二哥把骨頭拼好了。現在換三哥。|The eldest found him in the forest. The second put his bones together. Now it's the third brother's turn.
g|happy|三哥會什麼？|What can the third one do?
s|forest-dusk
a|idle|他會織。他能把肉和皮膚，一點一點織回骨頭上。|He can weave. He can weave flesh and skin back onto bones, bit by bit.
g|happy|織的！這個我懂！要先看底，再配料子！|Weaving! I know about that! You look at the frame first, and then you choose the cloth!
a|happy|他織了一整個晚上。手臂有了，肩膀有了，臉也有了。|He wove all night long. There were arms, and shoulders, and a face.
a|idle|天亮的時候，大家圍過來看。好像爸爸，可是哪裡怪怪的。|At dawn, his brothers gathered round. It was very like him, they said. And yet there was something odd.
g|idle|太新了。|He's too new.
a|surprised|太新？|Too new?
g|idle|新做的東西都漂亮，可是沒有人用過。|New things are lovely. But nobody's lived in them.
g|idle|穿過的衣服，手肘會有皺。那個才是人。|A shirt that's been worn has creases at the elbow. That's the person.
a|happy|……對。三哥要想起來，爸爸身上有什麼，是別人沒有的。|…Yes. The third brother saw it, too. He had to remember what Father had, that nobody else did.
q|三哥想起了爸爸的什麼？|What did the third brother remember?
o|手上有一個燙傷的疤|A burn on his hand
a|happy|疤！那是有一次，爸爸搶著從火裡拿鍋子，怕孩子沒有晚飯吃。|The burn! He got it snatching a pot out of the fire, so that the children wouldn't lose their dinner.
m|happy|吃飯的時候，爸爸伸出手拿碗。手上那個疤還在。|At dinner, Father reached for his bowl. The old burn was still there on his hand.
o|笑起來眼睛旁邊好多皺紋|All the lines by his eyes when he smiled
a|happy|笑的皺紋！三哥在眼睛旁邊，一條一條慢慢折出來。|The smile lines! He folded them in at the corners of the eyes, one by one.
m|happy|吃飯的時候，爸爸笑了。眼睛旁邊的皺紋，一條都沒有少。|At dinner, Father smiled. And not one of the lines by his eyes was missing.
o|肚子圓圓的|His round belly
a|happy|圓圓的肚子！三哥本來把他織得好瘦。他笑了，又加了一點上去。|His round belly! He'd made him far too thin. He laughed, and put a bit more on.
m|happy|吃飯的時候，爸爸拍拍圓圓的肚子，說他還要一碗。|At dinner, Father patted his round belly, and asked for another bowl.
q|end
r
g|happy|對！！就是這個！！這才是他！！|Yes!! That's it!! Now it's him!!
a|sad|哥哥們都不說話了。好像爸爸只是睡在那裡。|Nobody said anything more. It was as if Father were only asleep.
g|sad|……可是摸起來，還是冷的吧。|…But he'd still be cold, if you touched him.
s|home
a|idle|嗯。所以要換四哥。這一段，我想說給 Shirin 聽。|Mm. So now it's the fourth brother. I'm giving that part to Shirin.
g|happy|Shirin！那她一定會哭！我去幫她買手帕！|Shirin! Then she's sure to cry! I'll go and buy her some handkerchiefs!
g|idle|……我也買一條好了。|…I'd better get one for myself, too.

# 4
g|nervous|Vellamo 送我三條手帕，什麼都不說就走了！我好害怕！|Vellamo gave me three handkerchiefs, and left without a word! I'm scared!
a|nervous|……她想得好周到。|…How thoughtful of her.
g|nervous|真的會哭？！|So I am going to cry?!
a|idle|可能會有一點。我先說前面。|You might, a little. Let me tell you the first part.
a|idle|有個獵人走進森林，沒有回來。六個兒子慢慢忘了他。|A hunter never came back from the forest. And bit by bit, his six sons forgot him.
a|idle|直到小弟弟會說話，問了一句：「爸爸在哪裡？」|Until their baby brother learned to talk, and asked, "Where's Father?"
g|sad|第一條手帕。|That's handkerchief number one.
a|idle|大哥找到他，二哥拼好骨頭，三哥織好皮膚。看起來像睡著了。|The eldest found him. The second joined his bones, and the third wove his skin. He looks as if he's asleep.
s|forest
a|idle|四哥蹲下來，握住爸爸的手。手好冷。|The fourth brother knelt down, and took his father's hand. It was very cold.
a|idle|四哥的本領，是把血放回身體裡。他把手放在爸爸胸口，用力想。|His gift was to put blood back into a body. He laid his hand on his father's chest, and tried and tried.
a|nervous|血流進去了，可是好慢，好涼，像冬天的河。|The blood went in. But it was slow, and cool, like a river in winter.
g|idle|只有血不夠。要熱才行。|Blood isn't enough. It's got to be warm.
a|surprised|嗯。怎麼樣才會熱？|Mm. And how do you make it warm?
g|idle|我每天都會握到好多人的手。|I shake so many hands every day.
g|idle|有的一握就知道，他剛剛在想一個喜歡的人。|With some, you can tell at once that they've been thinking of someone they love.
a|happy|……四哥也是這樣做的。他開始想，爸爸什麼時候最暖。|…That's what he did. He tried to think of when Father had been warmest.
q|四哥想起了爸爸的什麼？|What did the fourth brother remember?
o|下雨的晚上，他會把大家的腳包起來|On rainy nights, he'd wrap up their feet
a|happy|下雨的晚上！六雙腳，全部塞在爸爸的毯子裡。那時候好擠，好暖。|Rainy nights! Six pairs of feet, all stuffed under Father's blanket. It was so crowded, and so warm.
m|happy|晚上下雨了。爸爸拿出毯子，把七雙腳都包了起來。|It rained that night. Father got out his blanket, and wrapped up all seven pairs of feet.
o|他一聽到鼓聲，臉就紅了|His face went red when he heard the drums
a|happy|鼓聲！爸爸一聽到，臉就紅，心就跳得好快，一定要去跳舞。|The drums! He'd only have to hear them, and he'd go red, and his heart would pound, and he'd have to dance.
m|happy|晚上有人打鼓。爸爸的臉馬上就紅了，坐都坐不住。|That night somebody beat a drum. Father's face went red at once, and he couldn't sit still.
o|他每天回家，都先抱媽媽|He'd hug Mother first, every day
a|happy|先抱媽媽！孩子們都在旁邊等，等得好急，還要排隊。|Mother first! The children had to wait their turn, hopping up and down.
m|happy|到了晚上，爸爸抱住媽媽，抱了好久。孩子們還是在旁邊排隊。|That evening, Father hugged Mother for a long, long time. And the children still had to queue.
q|end
r
g|sad|第二條……第三條……|Number two… Number three…
a|surprised|四哥手底下，忽然跳了一下。咚。|And under his hand, something jumped. Thump.
g|surprised|跳了！！|It beat!!
a|happy|咚。咚。爸爸的手，慢慢暖起來了。|Thump. Thump. And slowly, Father's hand grew warm.
g|sad|好暖……他好暖了……我不行了……|He's warm… He's warm again… I can't take it…
s|home
a|idle|可是他還沒有呼吸。五哥的這一段，我要說給 Nadir 聽。|But he isn't breathing yet. The fifth brother goes next. That part's for Nadir.
g|happy|Nadir 一定會！他最懂空氣了！|Nadir can do it! He knows all about air!
g|sad|你跟他說要快一點喔。心都跳了，不要讓他等太久。|Tell him to hurry. His heart's beating. Don't make him wait too long.

# 5
g|idle|Shirin 在路上抓住我，說：「快一點，他的心在跳了。」|Shirin grabbed me in the street, and said, "Hurry up, his heart's beating."
g|nervous|我問是誰，她就哭了。到底發生什麼事？！|I asked whose, and she burst into tears. What's going on?!
a|nervous|……對不起。我跟你說。|…I'm sorry. I'll explain.
a|idle|是一個獵人。他沒有從森林回來，六個兒子慢慢忘了他。|It's about a hunter. He didn't come back from the forest, and his six sons slowly forgot him.
a|idle|小弟弟學會說話，問：「爸爸在哪裡？」他們才去找。|Then their baby brother learned to talk. "Where's Father?" he said. So they went to look.
a|idle|現在骨頭、皮膚、血都有了。心在跳，可是沒有呼吸。|By now he's got his bones, and his skin, and his blood. His heart's beating. But he isn't breathing.
g|surprised|那真的要快！心在跳，沒有空氣不行！|Then you really do have to hurry! A heart can't go on without air!
s|forest
a|idle|五哥的本領就是呼吸。他吸了一大口氣，吹進爸爸嘴裡。|The fifth brother's gift was breath. He drew in a great big breath, and blew it into his father's mouth.
a|nervous|爸爸的胸口鼓起來，又扁下去。然後就停了。|Father's chest rose, and fell. And then it stopped.
g|idle|那是他的氣，不是爸爸的。一次進去，一次出來，就沒有了。|That's his own breath, and not his father's. It goes in once, and it comes out once, and that's all.
a|surprised|那要怎麼辦？|Then what should he do?
g|idle|要讓爸爸自己吸。可是人為什麼會自己吸一口氣？|He's got to make Father breathe in by himself. But why does anyone take a breath?
g|surprised|……要做什麼事情以前！跳水以前，生氣以前，說話以前！|…Before they do something! Before they dive, or get angry, or say something!
a|happy|Nadir，你剛才幫了五哥一個大忙。|Nadir, you've just been a great help to him.
a|idle|五哥開始想：爸爸要做什麼以前，會先吸一大口氣？|So he thought, what did Father always take a big breath for?
q|五哥想起了爸爸的什麼？|What did the fifth brother remember?
o|吸一大口氣，再吹好長的口哨|A deep breath, and then a long, long whistle
a|happy|口哨！傍晚只要聽到，六個孩子就知道要回家吃飯了。|The whistle! At dusk, when they heard it, all six of them knew that it was time to come home and eat.
m|happy|第二天傍晚，村子裡聽到一聲好長的口哨。七個孩子全部跑回家。|The next evening, a long whistle rang out over the village. And seven children came running home.
o|打呼好大聲，整個屋子都在震|He snored so loudly that the house shook
a|happy|打呼！五個哥哥都笑了出來。有一次，連屋頂上的雞都嚇跑了。|The snoring! They all burst out laughing. Once it frightened the chickens right off the roof.
m|happy|那天夜裡，屋子又震起來了。媽媽躺在旁邊，聽著他打呼，笑了。|That night, the house shook again. Mother lay beside him, listening to him snore, and smiled.
o|說故事以前，一定先吸一大口氣|A deep breath before he told a story
a|happy|說故事！大家圍著火，看他吸一大口氣，就知道要開始了。|A story! They'd all sit round the fire, and watch him breathe in. And that meant it was about to begin.
m|happy|第二天晚上，大家圍著火。爸爸吸了一大口氣，說：「從前……」|The next night, they all sat round the fire. Father took a deep breath. "Once," he said…
q|end
r
a|idle|五哥靠在爸爸耳邊，把這件事說給他聽。|He bent down to his father's ear, and told him about it.
a|surprised|爸爸的胸口動了。他自己吸了一口氣。|And Father's chest moved. He took a breath, all by himself.
g|surprised|成功了！！|It worked!!
g|happy|再一次！要連續才算！……有！第二次！|Again! It only counts if he keeps going! …Yes! There's another!
a|happy|你剛剛也跟著吸了一口。|You breathed in, too, just then.
s|home
g|idle|然後呢？他醒了嗎？|And then? Did he wake up?
a|idle|他還閉著眼睛。最後要靠六哥。這一段，我要說給 Ahd 聽。|He's still lying there, with his eyes shut. The last part's up to the sixth brother. That's for Ahd.
g|happy|Ahd！她一定叫得起來！她一說「起來」，我都會站好！|Ahd! She'll get him up! When she says, "Up," even I stand up straight!

# 6
g|idle|大家都在等我。|They're all waiting for me.
a|surprised|你怎麼知道？|How do you know?
g|headache|門口有五個人。他們說只是路過。|There are five people outside your door. They say that they were just passing.
a|happy|……我快一點說。|…I'd better be quick.
a|idle|獵人沒有回來。小弟弟問：「爸爸在哪裡？」哥哥們才去找。|A hunter didn't come back from the forest. "Where's Father?" asked the baby. And his six brothers went to look.
a|idle|他們找到他，還給他骨頭、皮膚、血，還有呼吸。|They found him. They gave him back his bones, and his skin, and his blood, and his breath.
a|idle|他現在躺在森林裡，像睡著一樣。只剩下六哥還沒有動手。|Now he's lying there in the forest, as if he were asleep. Only the sixth brother hasn't had his turn.
s|forest-dusk
a|idle|六哥的本領，是讓人動起來。他站在爸爸旁邊，伸出手。|His gift was to make people move. He stood by his father, and held out his hand.
a|idle|他說：「起來。」爸爸的手指動了一下，可是沒有起來。|"Get up," he said. Father's fingers stirred. But he didn't get up.
g|idle|躺了那麼久，不想起來。我知道那種感覺。|He's been lying there so long. He doesn't want to. I know what that's like.
a|sad|嗯。|Mm.
g|idle|叫沒有用。要給他一個起來的理由。|It's no use shouting. You've got to give him a reason.
a|surprised|什麼樣的理由？|What sort of reason?
g|idle|有人在等他。或是有一件事，只有他會做。|That somebody's waiting for him. Or that there's something only he can do.
a|idle|六哥蹲了下來。他想，爸爸以前是為了什麼，走得那麼急。|The sixth brother knelt down. He tried to think what Father always used to hurry for.
q|六哥想起了爸爸的什麼？|What did the sixth brother remember?
o|他會把孩子扛在肩膀上|He carried the children on his shoulders
a|happy|肩膀上！六哥說：「爸爸，普利還沒有坐過你的肩膀。」|On his shoulders! "Father," he said, "Puli's never sat up there."
m|happy|爸爸把普利舉起來，放在肩膀上。普利笑得好大聲。|Father lifted Puli up, and set him on his shoulders. And Puli laughed and laughed.
o|他走好快，大家都要用跑的|He walked so fast that they had to run
a|happy|走好快！六哥說：「爸爸，這次我們追得上你了。」|So fast! "Father," he said, "we can keep up with you now."
m|happy|爸爸走在最前面，還是那麼快。可是他一直回頭，等普利跟上。|Father walked in front, as fast as ever. But he kept looking back, and waiting for Puli.
o|他跳舞跳得不好，可是一定要跳|He danced badly, and he always danced
a|happy|跳舞！六哥說：「爸爸，今天晚上要跳舞。沒有你，不好笑。」|Dancing! "Father," he said, "there's a dance tonight. It isn't funny without you."
m|happy|鼓聲響了。爸爸牽著普利的手，跳了起來。兩個人都跳錯了。|The drums began. Father took Puli by the hand, and danced. And they both got it wrong.
q|end
r
g|happy|好理由。|That's a good reason.
a|surprised|爸爸睜開眼睛。他坐起來，看看六個兒子，問：「我的弓呢？」|Father opened his eyes. He sat up, and looked at his six sons. "Where's my bow?" he said.
g|surprised|……第一句問弓。|…The first thing he asks for is his bow.
a|happy|嗯。六個兒子都哭了，然後都笑了。|Mm. All six of them cried. And then they all laughed.
g|happy|把弓給他。他要自己拿著走回去。|Give it to him. He'll want to carry it home himself.
s|home
a|idle|他們一起走回村子。可是故事還沒有完。|They walked home together. But the story isn't finished.
g|idle|還有什麼？|What else is there?
a|idle|爸爸要送一樣東西，只能送一個人。|Father's got something to give. And he can only give it to one of them.
a|idle|要等六個人都聽完，我才可以說那一段。|I couldn't tell that part until all six of you had had your turn.
g|happy|那現在可以了。（往門口看）你們進來吧。|Well, now you can. (glancing at the door) You may as well come in.

# final
a|happy|六種本領，都收集好了。今天可以說最後一段。|I've got all six gifts now. Today I can tell you the last part.
a|idle|這個爸爸，是大家一起想起來的。|All of you remembered this father together.
a|happy|所以他回家的樣子，會跟大家記得的一樣。|So when he comes home, he'll be just the way you remembered him.
g|happy|（坐到最靠近的位子）|(taking the nearest seat)

# notes
@chandani
a|idle|Chandani 帶我找到他。她說，要想他喜歡什麼。|Chandani helped me find him. Think about what he likes, she told me.
@mizan
a|idle|Mizan 看著骨頭拼起來。他說，歪的地方，才是他。|Mizan watched the bones go together. The part that's off, he said, is the part that's him.
@vellamo
a|idle|Vellamo 說他太新了。要有用過的樣子，才是一個人。|Vellamo said he looked too new. A person ought to look lived in.
@shirin
a|idle|Shirin 說只有血不夠，要暖才行。她用掉三條手帕。|Shirin said that blood isn't enough, it's got to be warm. She used up three handkerchiefs.
@nadir
a|idle|Nadir 發現，人要做什麼以前，才會自己吸一口氣。|Nadir worked out that people breathe in when there's something they're about to do.
@ahd
a|idle|Ahd 說，叫他沒有用，要給他一個起來的理由。|Ahd said that it's no use shouting at him. You have to give him a reason to get up.

# yours
@chandani
g|happy|我是大哥那一段！我說，要想他喜歡什麼，才找得到！|I had the eldest! I said that to find him, you've got to think about what he likes!
@mizan
g|idle|我是骨頭。歪的地方，才是他。|I had the bones. The part that's off is the part that's him.
@vellamo
g|happy|我是織皮膚的！新的不行，要有用過的樣子！|I had the weaver! It's no good if he looks new, he's got to look lived in!
@shirin
g|sad|我是讓他暖起來的……我今天也帶了三條。|Mine was the one who made him warm… I've brought three more today.
@nadir
g|happy|我是呼吸！人要做什麼以前，才會自己吸氣！|Mine was breath! People breathe in when they're about to do something!
@ahd
g|idle|我是最後一個。要給他一個起來的理由。|I was the last one. You have to give him a reason to get up.

# end gift
s|caravan-road-dusk
a|idle|太陽快下山的時候，七個人一起走出森林。|The sun was going down as the seven of them came out of the forest.
k|1
s|private-courtyard-dusk
a|surprised|媽媽在門口。她手上的碗掉到地上，也沒有去撿。|Mother was at the door. The bowl fell from her hands, and she let it lie.
k|2
k|3
k|4
s|farmland-dusk
k|5
a|idle|過了幾天，爸爸殺了一頭牛，請全村的人吃飯。他把牛尾巴留下來。|A few days later Father killed a cow, and gave a feast for the whole village. But he kept the tail.
a|happy|他把毛編好，綁上貝殼和珠子，做成一把好漂亮的拂塵。|He braided the hair, and hung it with shells and beads. It made a beautiful switch, and everybody wanted it.
a|idle|爸爸站起來說：「這一把，我要送給讓我回來的那個人。」|Father stood up. "This is for the one who brought me back," he said.
a|angry|兒子都站起來了。「我找到的！」「我拼的！」「我給他呼吸的！」|All six sons jumped to their feet. "I found him!" "I joined his bones!" "I gave him breath!"
a|nervous|全村的人也吵了起來，吵到月亮都出來了。|The whole village began to argue, too. They were still at it when the moon came up.
q|換成你，你會給誰？|Who would you give it to?
o|第一個去找的大哥|The eldest, who found him
a|idle|給大哥。沒有找到，後面都不用說了。村子裡也有好多人這樣想。|The eldest. If he hadn't been found, there'd be nothing more to tell. A great many in the village thought so.
o|讓他呼吸的五哥|The fifth, who gave him breath
a|idle|給五哥。有了呼吸，才算活著。村子裡也有好多人這樣想。|The fifth. You aren't alive until you breathe. A great many in the village thought so.
o|問「爸爸在哪裡」的普利|Puli, who asked where he was
a|surprised|給普利……你跟爸爸想的一樣。|Puli… You think the same as his father did.
o|六個人一人拿一天|All six. They can take turns
a|happy|一人一天！好公平。媽媽一定會很喜歡這個辦法。|Turns! How fair. I'm sure their mother would've liked that.
q|end
r
a|idle|爸爸拿著拂塵，走過大哥，走過二哥，走過每一個兒子。|Father took the switch. He walked past the eldest, and past the second, and past every one of them.
a|surprised|他在最小的普利面前蹲下來，把拂塵放在他手上。|He knelt down in front of Puli, the smallest, and put it into his hands.
a|sad|爸爸說：「大家都忘了我的時候，只有他問我在哪裡。」|"When everybody had forgotten me," said Father, "he was the one who asked where I was."
k|6
a|happy|聽說一個人要等到沒有人記得他，才算真的離開。|People there say that nobody's really gone, until there's no one left who remembers them.
s|home
@after
a|sad|普利出生以前，爸爸就不見了。他從來沒有見過爸爸，還是問了。|Puli was born after his father was lost. He'd never even seen him. And still he asked.
a|sad|我想，是有人常常跟他說。大概是媽媽，在沒有人聽到的時候。|I think somebody used to tell him. His mother, perhaps, when there was no one else to hear.
@chandani
g|happy|給普利！！對！！他先問的！！|Puli!! Yes!! He asked first!!
a|happy|嗯。他只說了一句話。|Mm. He only said one thing.
g|idle|大家都會好厲害的本領，他什麼都不會，只會問。|They could all do such amazing things. He couldn't do anything. All he could do was ask.
a|idle|那也是一種本領。|That's a gift, too.
g|surprised|真的嗎？那我也有！我每天都問：「小黑在哪裡？」|Is it? Then I've got it, too! I ask every day, "Where's Blackie?"
g|happy|以後有誰好久沒有來，我就要問！大聲問！|From now on, if somebody hasn't been round for a while, I'm going to ask! Out loud!
@mizan
g|idle|六個人拼他，用六種東西。第七種沒有形狀。|Six people put him together, out of six things. The seventh hasn't got a shape.
a|idle|是什麼？|What is it?
g|idle|想起來。|Remembering.
a|surprised|……嗯。六個人都是先想起來，才做得到的。|…Mm. They each had to remember, before they could do it.
g|happy|所以每一塊裡面都有。它不是第七塊，是接起來的線。|So it's in all the pieces. It isn't a seventh piece. It's what joins them.
g|idle|我那張畫，後來把普利也畫上去了。站在他旁邊，好小。|I've put Puli in my drawing. He's standing beside him. He's very small.
@vellamo
g|sad|「只有他問我在哪裡」……我的手帕呢……|"He was the one who asked where I was…" Where's my handkerchief…
a|sad|你買給自己的那一條。|The one you bought for yourself.
g|idle|我在外面走好幾個月，有時候也會想……|When I'm on the road for months, I sometimes wonder…
g|sad|現在有沒有人在問：「Vellamo 到哪裡了？」|Is anybody asking, "Where's Vellamo got to?"
a|surprised|有。我每天都問。|Somebody is. I ask every day.
g|surprised|……真的？|…Really?
a|nervous|Nadir 說我問太多次了。|Nadir says that I ask too often.
g|happy|……這個故事不打分數。我要去多買幾條手帕。|…I'm not marking this one. I'm going out to buy more handkerchiefs.
@shirin
g|sad|（三條手帕都用完了，還在哭）|(all three handkerchiefs gone, and still crying)
a|sad|我這裡還有。|I've got more here.
g|sad|媽媽的碗掉了，也沒有去撿……她一定每天都站在門口……|She dropped the bowl, and she let it lie… I bet she stood at that door every day…
g|idle|來寄信的人都寫好短：「我很好，你好嗎。」我以前覺得好浪費。|People send such short letters. "I'm well. How are you?" I used to think it was a waste of money.
a|idle|現在呢？|And now?
g|happy|現在我覺得，那就是在說：「我沒有忘記你在哪裡。」這樣好便宜！|Now I think that it means, "I haven't forgotten where you are." And that's a bargain!
@nadir
g|surprised|啊！原來六個問題都不是最前面的！最前面的是普利那個！|Oh! None of those six questions was the first one! Puli's was!
a|happy|嗯。沒有他問，後面都不會開始。|Mm. If he hadn't asked, nothing would've begun.
g|happy|做研究也是！最難的不是算出來，是先有人問！|It's the same with research! The hard part isn't working it out, it's that somebody has to ask first!
g|idle|不過六個哥哥也很厲害。我覺得他們不是不想爸爸，是不敢先說。|The brothers were amazing, too. I don't think they'd stopped missing him. They just didn't dare to say so.
a|surprised|……我也這樣想。|…I think so, too.
g|happy|那五哥可以跟普利借拂塵！借一天！|Then the fifth one can borrow the switch! For a day!
@ahd
g|happy|給最小的。對。|He gave it to the smallest. Good.
a|happy|你也會這樣選嗎？|Would you have?
g|idle|嗯。本領是用來做事的。先有人想起來，才有事可以做。|Mm. Gifts are for getting things done. But somebody has to remember first, or there's nothing to do.
g|idle|六個哥哥沒有拿到，會不會不高興？|Did the brothers mind?
a|idle|故事沒有說。我想，他們看到爸爸蹲下去的時候，就不想吵了。|The story doesn't say. I think that when they saw him kneel down, they didn't feel like arguing any more.
g|idle|他們有爸爸了。拂塵給誰都可以。|They've got their father. It doesn't matter who has the switch.
g|happy|……外面那五個，還在偷聽。|…Those five are still listening outside.
`
});
