/* 〈兩種顏色的帽子〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   第一段請玩家選站在路的哪一邊,客人站另一邊。第二段的 r 會依照玩家選的那一邊,說看到什麼顏色。
   埃舒是約魯巴人到現在還敬拜的神,只稱「路口的神」,不寫成壞人。 */
TEA.stories.push({
  id: 'two-hats',
  title: '兩種顏色的帽子|The Two-Coloured Hat',
  blurb: '兩個好朋友，田就在路的兩邊。有一天，一個戴帽子的人從中間走過去。你要站在哪一邊看？|Two good friends have fields on either side of a road. One day a man in a hat walks down the middle. Which side will you watch from?',
  region: 'africa', place: '奈及利亞|Nigeria',
  origin: '西非約魯巴人的故事，主角是路口的神埃舒。他替人和天上傳話，也喜歡考驗人。這個故事在奈及利亞和貝南都有人說，也跟著被賣到美洲的人到了古巴和巴西。|A tale of the Yoruba people of West Africa, about Eshu, the god of the crossroads. He carries messages between people and heaven, and he likes to put people to the test. It\'s told in Nigeria and Benin, and people sold as slaves carried it to Cuba and Brazil.',
  history: '帽子的顏色，每個人說的都不一樣。有人說一邊紅一邊黑，有人說紅和白，有人說黑和白，還有人說四種顏色。結局也有好幾種，有的朋友和好了，有的再也沒有說話。到現在，還是有很多人敬拜路口的神。|Nobody agrees on the colours. Some say red and black, some say red and white, or black and white, and some say there were four. There are different endings, too. Sometimes the friends make up, and sometimes they never speak again. The god of the crossroads is still honoured by a great many people today.',
  parts: ['路的兩邊', '一頂帽子', '午飯', '又走回來', '大樹下'],
  endings: [
    { id: 'both', title: '兩個都對|Both Right', hint: '最常聽到的說法：帽子的主人自己來說。|The one you hear most: the man in the hat explains.', source: '奈及利亞約魯巴人的故事|a Yoruba tale from Nigeria' },
    { id: 'vow', title: '忘了一件事|The Thing They Forgot', hint: '另一個說法：他們發誓的時候，漏了一句。|Another telling: when they made their promise, they left something out.', source: '奈及利亞約魯巴人的另一個說法|another Yoruba telling' },
    { id: 'cross', title: '走到對面|Across the Road', hint: 'Ariadne 的想法：如果帽子的主人沒有來呢？|Ariadne\'s own idea: what if the man in the hat never came?', source: 'Ariadne 的頁邊註|Ariadne\'s marginalia' }
  ],
  script: `
# open
a|happy|今天的故事很短，可是要請大家站好位置。|It's a short one today. But I need everyone to take their places.
a|happy|有一條路，兩邊都是田。等一下你要選，站在哪一邊。|There's a road, with a field on either side. In a moment you'll choose where to stand.
@nadir
g|happy|要站位置？！是實驗嗎？！|Take our places?! Is it an experiment?!
a|happy|有一點像。|A bit like one.
g|happy|好！我會好好記錄！|Good! I'll write everything down!
@ahd
g|idle|站哪裡都可以。我會看清楚。|I'll stand anywhere. I'll see what there is to see.
a|idle|今天大家都看得很清楚。|Everybody sees very clearly today.
g|idle|……你這句話，有別的意思。|…You mean something by that.
@vellamo
g|happy|要走位？！終於有舞台了！|You're giving us stage positions?! A stage, at last!
a|nervous|是一條路。|It's a road.
g|happy|路就是最長的舞台！|A road's the longest stage there is!
@mizan
g|happy|一條路，兩邊都一樣。中間可以摺起來。|A road, and it's the same on both sides. You could fold it down the middle.
a|surprised|等一下會有一個人，剛好走在那條摺線上。|In a moment, somebody's going to walk right along the fold.
g|happy|那我要看仔細。|Then I'll look carefully.
@chandani
g|happy|我要站！我站得最好了！守夜都沒有睡著！|I'll stand! I'm really good at it! I never fall asleep on watch!
a|happy|這次是白天，不用守夜。|It's daytime. You needn't keep watch.
g|happy|那更簡單！|That's even easier!
@shirin
g|happy|兩個好朋友的故事！我最喜歡了！|A story about two good friends! My favourite!
a|nervous|他們會吵架喔。|They do have a quarrel.
g|nervous|吵多大？摔杯子那種嗎？|How bad? Do they throw cups?

# recap
a|idle|前面我說快一點。|I'll go quickly over the first part.
s|farmland
a|idle|阿德和歐拉是最好的朋友。他們的田，就在一條路的兩邊。|Ade and Ola were the best of friends. Their fields lay on either side of a road.
a|idle|路口的神戴著帽子走過去。帽子一邊是紅的，一邊是黑的。|The god of the crossroads walked by in a hat. One side of it was red, and the other was black.
a|idle|阿德只看到紅的，歐拉只看到黑的。他們吵了起來，越吵越兇。|Ade only saw red, and Ola only saw black. They quarrelled, and it got worse and worse.
a|idle|大家把他們帶到大樹下，問老人誰說得對。|People took them to the old folk under the great tree, to find out which of them was right.
@nadir
g|happy|我做了一頂！一邊紅一邊黑！戴去上課了！|I made one! Red on one side, and black on the other! I wore it to class!
g|happy|講師點名點了兩次！說吧！|The teacher called my name twice! Go on!
@ahd
g|idle|我現在跟人說話，會先看他站在哪裡。|When I talk to people now, I look at where they're standing.
g|idle|說吧。|Go on.
@vellamo
g|happy|我上次回去就進了一批雙面布！一塊賣兩個人！|I went home and ordered cloth with two faces! One piece, two customers!
g|happy|快說！搞不好還有四面的！|Go on! Maybe there's one with four!
@mizan
g|idle|我後來都會繞一圈再看。|I walk all the way round things now, before I decide.
g|happy|花了好多時間。可是好看。說吧。|It takes ages. But it's lovely. Go on.
@chandani
g|happy|我記得！帽子兩邊不一樣！|I remember! The hat was different on each side!
g|happy|驢子也是！左邊跟右邊，髒的地方不一樣！說吧！|So are donkeys! They're never muddy in the same places! Go on!
@shirin
g|idle|我昨天跟同事吵架，吵到一半忽然想到帽子。|I was arguing with somebody at work yesterday, and halfway through I thought of that hat.
g|happy|我就說：「你先說，你看到什麼？」就沒有吵了！快說！|So I said, "You go first. What did you see?" And that was the end of it! Go on!

# 1
s|farmland
a|idle|從前有兩個朋友，阿德和歐拉。一起長大，連生病都一起。|Once there were two friends, Ade and Ola. They'd grown up together. They even got ill at the same time.
a|happy|他們買田也買在一起，中間只隔一條路。|When they bought land, they bought it side by side, with only a road in between.
a|happy|他們發過誓：「我們一輩子都不吵架。」村子裡的人都知道。|They'd made a promise. "We'll never quarrel, as long as we live." Everybody in the village knew.
a|idle|有一位神也聽到了。他管所有的路口，也幫人和天上傳話。|One of the gods heard it, too. He looks after the crossroads, and carries messages to heaven.
a|happy|他想：「一輩子都不吵架？真的嗎？」|"Never?" he thought. "Really?"
a|happy|第二天早上，兩個朋友照常去鋤草。今天，你們也去幫忙。|The next morning, the two friends went out to hoe their fields as usual. And today, you're both going to help.
@nadir
g|happy|我去另外一邊！這樣兩邊都有人看！|I'll take the other side! Then we've got both covered!
q|你今天想幫誰鋤草？|Whose field will you help with today?
o|左邊，阿德的田|Ade's, on the left
a|happy|你在左邊阿德的田裡，抬頭一看，是一頂紅帽子。|You're in Ade's field, on the left. You look up, and it's a red hat.
g|surprised|咦？黑色的啊！我這邊是黑的！|What? It's black! It's black from here!
o|右邊，歐拉的田|Ola's, on the right
a|happy|你在右邊歐拉的田裡，抬頭一看，是一頂黑帽子。|You're in Ola's field, on the right. You look up, and it's a black hat.
g|surprised|咦？紅色的啊！我這邊是紅的！|What? It's red! It's red from here!
q|end
g|happy|好，我站好了！|Right, I'm in position!
@ahd
g|idle|你先選。我去另一邊。|You choose first. I'll take the other side.
q|你今天想幫誰鋤草？|Whose field will you help with today?
o|左邊，阿德的田|Ade's, on the left
a|happy|你在左邊阿德的田裡，抬頭一看，是一頂紅帽子。|You're in Ade's field, on the left. You look up, and it's a red hat.
g|idle|……黑色。我看得很清楚。|…Black. I saw it clearly.
o|右邊，歐拉的田|Ola's, on the right
a|happy|你在右邊歐拉的田裡，抬頭一看，是一頂黑帽子。|You're in Ola's field, on the right. You look up, and it's a black hat.
g|idle|……紅色。我看得很清楚。|…Red. I saw it clearly.
q|end
g|idle|嗯。鋤頭給我。|Mm. Hand me the hoe.
@vellamo
g|happy|你選你喜歡的！剩下的那邊給我！|Take whichever you like! I'll have the one that's left!
q|你今天想幫誰鋤草？|Whose field will you help with today?
o|左邊，阿德的田|Ade's, on the left
a|happy|你在左邊阿德的田裡，抬頭一看，是一頂紅帽子。|You're in Ade's field, on the left. You look up, and it's a red hat.
g|surprised|哪有！黑的！我賣布的耶，我會看錯顏色？！|No way! Black! I sell cloth! You think I don't know my colours?!
o|右邊，歐拉的田|Ola's, on the right
a|happy|你在右邊歐拉的田裡，抬頭一看，是一頂黑帽子。|You're in Ola's field, on the right. You look up, and it's a black hat.
g|surprised|哪有！紅的！我賣布的耶，我會看錯顏色？！|No way! Red! I sell cloth! You think I don't know my colours?!
q|end
g|happy|好！看誰鋤得快！|All right! Let's see who's faster!
@mizan
g|idle|你選一邊。我會在對面。這樣剛好對稱。|You pick a side. I'll be opposite. Then it's even.
q|你今天想幫誰鋤草？|Whose field will you help with today?
o|左邊，阿德的田|Ade's, on the left
a|happy|你在左邊阿德的田裡，抬頭一看，是一頂紅帽子。|You're in Ade's field, on the left. You look up, and it's a red hat.
g|idle|我看到的是黑的。形狀一樣，顏色不一樣。|I saw black. It was the same shape, but not the same colour.
o|右邊，歐拉的田|Ola's, on the right
a|happy|你在右邊歐拉的田裡，抬頭一看，是一頂黑帽子。|You're in Ola's field, on the right. You look up, and it's a black hat.
g|idle|我看到的是紅的。形狀一樣，顏色不一樣。|I saw red. It was the same shape, but not the same colour.
q|end
g|happy|好。我看得到你。|Good. I can see you.
@chandani
g|happy|你選！我去對面！我會跟你揮手！|You pick! I'll go across from you! I'll wave!
q|你今天想幫誰鋤草？|Whose field will you help with today?
o|左邊，阿德的田|Ade's, on the left
a|happy|你在左邊阿德的田裡，抬頭一看，是一頂紅帽子。|You're in Ade's field, on the left. You look up, and it's a red hat.
g|nervous|黑、黑的耶……是我看錯了嗎？|B-but it was black… Did I get it wrong?
o|右邊，歐拉的田|Ola's, on the right
a|happy|你在右邊歐拉的田裡，抬頭一看，是一頂黑帽子。|You're in Ola's field, on the right. You look up, and it's a black hat.
g|nervous|紅、紅的耶……是我看錯了嗎？|R-red, though… Did I get it wrong?
q|end
g|happy|嘿——！看得到我嗎——！|Hey—! Can you see me—!
@shirin
g|happy|我們一人一邊！中間可以聊天！|One side each! We can chat across the road!
q|你今天想幫誰鋤草？|Whose field will you help with today?
o|左邊，阿德的田|Ade's, on the left
a|happy|你在左邊阿德的田裡，抬頭一看，是一頂紅帽子。|You're in Ade's field, on the left. You look up, and it's a red hat.
g|surprised|才不是！是黑的！我連帽子上的灰塵都看到了！|It was not! It was black! I even saw the dust on it!
o|右邊，歐拉的田|Ola's, on the right
a|happy|你在右邊歐拉的田裡，抬頭一看，是一頂黑帽子。|You're in Ola's field, on the right. You look up, and it's a black hat.
g|surprised|才不是！是紅的！我連帽子上的灰塵都看到了！|It was not! It was red! I even saw the dust on it!
q|end
g|nervous|等一下，鋤頭好重喔……|Wait, this hoe's heavy…

# 2
s|farmland
a|idle|太陽慢慢升起來。路的南邊，走來了一個人。|The sun was coming up. From the south, along the road, came a man.
a|idle|他走在路的正中間，不快也不慢，頭上戴著一頂好高的帽子。|He walked right down the middle, not fast and not slow. He had a very tall hat on his head.
a|happy|他對左邊點點頭，說：「早安！」他對右邊點點頭，說：「早安！」|"Good morning!" he said, with a nod to the left. "Good morning!" he said, with a nod to the right.
a|happy|大家都抬起頭，跟他說早安。|Everybody looked up, and said good morning.
r
a|idle|他一直往北邊走，走到看不見了。大家又低頭鋤草。|He walked on to the north, until he was out of sight. And everyone went back to hoeing.
a|sad|我總會想到路邊的那棵樹。它兩邊都看到了，可是沒有人問它。|I always think of the tree by the road. It saw both sides. And nobody ever asked it.
@nadir
g|surprised|等一下，我跟對面記的不一樣！|Hold on! What I've got isn't the same as over there!
g|idle|兩個人看同一個東西，結果不同。一定有一個條件沒有寫下來。|Two people looked at one thing, and got different answers. There's something we didn't write down.
@ahd
g|idle|我沒有看錯。你也不會亂說。|I didn't get it wrong. And you wouldn't make it up.
g|idle|那就是還有別的事。|So there's something else going on.
@vellamo
g|happy|哈哈，我們一定有一個人眼睛要去看醫生！|Ha! One of us needs to see a doctor about our eyes!
g|idle|不過那個人說早安的時候，笑得有一點太開心。|He did look a bit too pleased, though, when he said good morning.
@mizan
g|happy|走在摺線上的人。|He walked along the fold.
g|idle|從你那邊看他，跟從我這邊看他，是兩個他。|From your side and from mine, he's two different people.
@chandani
g|nervous|怎麼會不一樣……我們不是看同一個人嗎？|How can it be different… Weren't we looking at the same man?
g|idle|他有跟我說早安。他好有禮貌。|He said good morning to me. He's very polite.
@shirin
g|nervous|好奇怪喔，我真的看到了啊！|That's so strange! I really did see it!
g|happy|算了算了，不要吵！我們去吃午飯！|Never mind, let's not argue! Come and have lunch!

# 3
s|farmland
a|happy|中午，阿德和歐拉坐在樹下，一起吃午飯。山藥一人一半。|At noon Ade and Ola sat under the tree to eat. They always shared one yam between them.
a|idle|阿德說：「早上那個戴紅帽子的人，好有精神。」|"That man in the red hat was cheerful this morning," said Ade.
a|idle|歐拉說：「對啊。不過他戴的是黑帽子。」|"He was," said Ola. "It was a black hat, though."
a|happy|阿德笑著說：「是紅的。你太陽曬太久了。」|"Red," said Ade, laughing. "You've had too much sun."
a|idle|歐拉沒有笑。歐拉說：「我沒有曬昏頭。是黑的。」|Ola didn't laugh. "There's nothing wrong with my head," he said. "It was black."
a|angry|阿德說：「你是說我騙人？」歐拉說：「你先說我昏頭的！」|"Are you calling me a liar?" said Ade. "You said I was sunstruck first!" said Ola.
a|sad|山藥還剩一半，沒有人吃了。|There was still half a yam left. Nobody was eating it now.
q|如果你坐在旁邊，你會說什麼？|If you were sitting there, what would you say?
o|「帽子什麼顏色，不重要啦」|"Who cares what colour it was?"
a|idle|「不重要」……本來是。可是吵到這裡，已經不是在吵帽子了。|"Who cares?" That's true. But by now, it isn't about the hat any more.
o|「你們剛才站在哪裡？」|"Where were you both standing?"
a|surprised|「站在哪裡」……就差這一句！那天沒有人問。|"Where were you standing…" If only! Nobody asked that, that day.
o|「先把山藥吃完」|"Finish your yam first"
a|happy|「先吃完」！我好喜歡。吃飽了，真的會比較不想吵架。|"Finish your yam"! I love that. It really is harder to quarrel on a full stomach.
q|end
r
@nadir
g|sad|從「帽子是什麼顏色」，變成「你說我騙人」。題目被換掉了！|It started with the colour of a hat, and now it's "You called me a liar". Somebody swapped the question!
g|idle|第一題可以查。第二題就不行了。|You could check the first one. You can't check the second.
@ahd
g|headache|兩個都沒有說謊。|Neither of them's lying.
g|idle|最難吵的就是這種。因為誰都不肯讓。|Those are the worst quarrels. Nobody will give way.
@vellamo
g|nervous|「你太陽曬太久了」，這句不能說啊！開玩笑也不行！|You can't say, "You've had too much sun"! Not even as a joke!
g|idle|我吃過虧。我說一個客人眼睛花了，他三年沒有來。|I learned that the hard way. I told a customer his eyes were going, and he stayed away for three years.
@mizan
g|sad|一個山藥，本來可以分成兩半。|One yam. They used to be able to share it.
g|idle|現在那一半，誰的都不是。|Now that half doesn't belong to anyone.
@chandani
g|sad|不要吵嘛……你們生病都一起生的……|Don't quarrel… You two even get ill together…
g|nervous|山藥會冷掉……|The yam's getting cold…
@shirin
g|nervous|來了來了，這個氣氛！我認得！|Oh no, I know this feeling!
g|sad|越是好朋友，越會為了小事生氣。「你怎麼可以不相信我！」|The closer you are, the more the little things hurt. "How could you not believe me!"

# 4
s|farmland-dusk
a|nervous|兩個人回去鋤草，誰也不看誰。|They went back to their hoeing. Neither of them looked at the other.
a|idle|太陽快下山的時候，那個人又來了。這次，他從北邊走回南邊。|When the sun was going down, the man came by again. This time he was walking from north to south.
a|happy|這一段是我自己加的：同一頂帽子，戴得跟早上一模一樣。|This bit's my own: it was the same hat, and he was wearing it just as he had that morning.
a|happy|他還是走在路的正中間。|He still walked right down the middle.
a|happy|他對兩邊都點點頭，說：「晚安！辛苦了！」|He nodded to both sides. "Good evening!" he said. "You've worked hard!"
a|idle|兩個朋友馬上抬頭看。這次一定要看清楚！|Up went both their heads. This time, they were going to get a good look!
q|你站的地方跟早上一樣。你會看到什麼顏色？|You're standing where you stood this morning. What colour do you see?
o|跟早上一樣的顏色|The same as this morning
a|happy|跟早上一樣？再想想看。他轉身走回來，帽子也跟著他轉過去了喔。|The same? Think again. He's turned round to come back, and so has his hat.
a|surprised|左邊的顏色到了右邊。所以你會看到另一種顏色。|What was on the left is on the right now. So you see the other colour.
o|跟早上不一樣的顏色|Not the same as this morning
a|surprised|不一樣，對了！他轉身，帽子也跟著轉。左邊的變成右邊的了。|Not the same is right! He turned round, and so did the hat. The left side's on the right now.
o|兩種顏色都看到|Both colours
a|happy|兩種都看到就好了！可惜他走在正中間，還是只看得到一邊。|If only! But he's right in the middle, so you can still see just one side.
a|surprised|而且他轉身了，帽子也跟著轉。所以你會看到另一種顏色。|And he's turned round, and so has his hat. So you see the other colour.
q|end
r
@nadir
g|happy|轉身！他轉身，帽子也轉！我用手試一下！|He turned round, so the hat did, too! Let me try it with my hands!
g|surprised|啊！那兩個人都會看到對方說的那個顏色！|Oh! Then they'll each see the colour that the other one said!
@ahd
g|idle|他故意走回來的。|He came back on purpose.
g|headache|我不知道他是想讓他們和好，還是想讓他們更慘。|I can't tell if he's trying to help them, or to make it worse.
@vellamo
g|happy|又來了！謝幕還來第二次！|He's back! He's taking a second bow!
g|idle|這個人很懂。同一個道具，換一個方向，就是新的一場。|He knows what he's doing. Turn the same prop round, and it's a whole new show.
@mizan
g|happy|摺過去了。左邊跟右邊換了。|It's been folded over. Left and right have changed places.
g|idle|可是他們兩個都沒有動。|But the two of them haven't moved.
@chandani
g|surprised|我知道！小驢子去河邊，我看到牠這邊有泥巴！回來就看不到了！|I know this one! On the way to the river, I can see the muddy side of a donkey! On the way back, I can't!
g|happy|因為牠轉過去了！我每次都少刷一邊！|Because it's turned round! I always miss that side when I'm brushing!
@shirin
g|happy|太好了，這樣他們兩個就會和好了！|Oh good, now the two of them can make up!
g|nervous|……不對，你在笑。你笑的時候都有事。|…No, wait. You're smiling. When you smile like that, there's a catch.
@then
a|surprised|阿德說：「對不起，是黑的！」歐拉說：「不，你對，是紅的！」|"I'm sorry! It's black!" said Ade. "No, you were right!" said Ola. "It's red!"
a|angry|然後他們又吵起來了。這次，兩個人說的剛好反過來。|And off they went again. Only this time, they'd changed places.

# 5
s|farmland-dusk
a|nervous|這次吵得好大聲，鄰居全都跑來了。有人拉左邊，有人拉右邊。|This time it was so loud that all the neighbours came running. Some pulled one way, and some pulled the other.
a|sad|歐拉推了阿德一下。阿德也推了他一下。兩個人都跌在路中間。|Ola gave Ade a push. Ade pushed him back. And they both fell over in the middle of the road.
a|sad|他們小時候也一起跌倒過好多次。可是這次，沒有人笑。|They'd fallen over together a great many times as children. But nobody was laughing now.
a|idle|鄰居帶他們到村子裡的大樹下。村裡的老人都坐在那裡。|The neighbours took them to the great tree in the village, where the old people sat.
a|idle|老人問：「帽子是什麼顏色？」阿德說：「紅的！也是黑的！」|"What colour was the hat?" asked the old people. "Red!" said Ade. "And black!"
a|idle|歐拉說：「黑的！也是紅的！」老人聽了，頭都痛了。|"Black!" said Ola. "And red!" It gave the old people a headache.
a|sad|如果是我寫，會讓一個老人說：「我也跟人吵過一頂帽子。」|If I were writing it, one of them would say, "I once had a quarrel like that."
q|你覺得誰說得對？|Who do you think is right?
o|兩個都對|Both of them
a|happy|兩個都對。他們看到的，都是真的。|Both right. What they saw was real.
o|兩個都錯|Neither of them
a|surprised|兩個都錯！對耶，他們都沒有看過整頂，就說整頂是那個顏色。|Neither! That's true. They both talked about the whole hat. And neither of them had seen the whole hat.
o|要問帽子的主人|Ask the man in the hat
a|happy|問帽子的主人！老人也是這樣想的。可是他在哪裡呢？|Ask the man in the hat! The old people thought so, too. But where was he?
q|end
r
@nadir
g|happy|其實只要換位子站一次，就知道了！|They only had to swap places once, and they'd have known!
g|idle|可是生氣的時候，沒有人想站到對面去。|But when you're angry, you don't want to go and stand on the other side.
@ahd
g|sad|他們推了對方。|They pushed each other.
g|idle|帽子可以講清楚。這個，要道歉才行。|The hat can be explained. For that, you've got to say sorry.
@vellamo
g|idle|老人最可憐，聽了半天，兩個人都說紅的也是黑的。|I feel sorry for the old people. All that listening, and they both say it's red and it's black.
g|happy|我在商會也常常這樣！最後都是大家去喝茶！|I get that at the guild! We always end up going for tea!
@mizan
g|surprised|現在他們說的是一樣的了。紅的，也是黑的。|But now they're both saying the same thing. Red, and black.
g|idle|只是兩個人都還在生氣，沒有聽到。|They're just too angry to hear it.
@chandani
g|sad|跌倒了都沒有人笑……以前一定會笑的……|They fell over, and nobody laughed… They'd have laughed before…
g|sad|他們其實好想和好，對不對？|They really want to make up, don't they?
@shirin
g|surprised|等一下！他們現在兩個都說「紅的，黑的」！那不是一樣嗎？！|Wait! They're both saying red and black now! Isn't that the same thing?!
g|angry|有沒有人在聽啊！！|Is anybody listening!!

# fork
a|idle|大樹下吵成一團。後來怎麼了，有好幾種說法。|So there was a great row under the tree. There's more than one way it ends.
a|idle|有的朋友和好了，有的沒有。|In some they make up. In some they don't.
a|happy|你想聽哪一個？|Which one would you like?

# end both
s|farmland-dusk
a|surprised|有人說：「借過，借過。」戴帽子的人從人群裡走了出來。|"Excuse me, excuse me," said somebody. And out of the crowd came the man in the hat.
a|happy|他把帽子拿下來，放在手上，慢慢轉了一圈。|He took it off, and held it out, and slowly turned it all the way round.
a|surprised|一邊是紅的，一邊是黑的。|One side was red. The other side was black.
a|idle|他說：「你們兩個都對。」全部的人都安靜了。|"You're both right," he said. Nobody made a sound.
a|idle|他又說：「想說朋友騙人以前，先問他站在哪裡。」|"Before you call your friend a liar," he said, "ask him where he was standing."
a|happy|然後他戴上帽子，往路口走了。有人說他一路上都在笑。|Then he put his hat back on, and went off towards the crossroads. Some say he laughed all the way.
a|idle|阿德看看歐拉，歐拉看看阿德。兩個人都不好意思先開口。|Ade looked at Ola, and Ola looked at Ade. They were both too embarrassed to go first.
@after
a|sad|故事到這裡就停了。那半個山藥，不知道還在不在樹下。|The story stops there. I wonder if that half a yam was still under the tree.
a|idle|我覺得他們會一起走回去看。|I think they'd have walked back together to see.
@nadir
g|happy|「先問他站在哪裡」！看星星也是這樣！|"Ask him where he was standing"! It's the same with stars!
a|idle|怎麼說？|How do you mean?
g|happy|同一顆星，在紅塔看跟在南邊看，高度不同！要寫下你在哪裡！|The same star's higher or lower, depending on where you are! You've got to write down your position!
g|idle|不寫的話，兩個人就會吵誰量錯。其實誰都沒有錯。|If you don't, two people will argue about who measured it wrong. And neither of them did.
a|surprised|所以大家都站在不一樣的地方，看同一個天空。|So we're all standing in different places, looking at the same sky.
g|happy|嗯！月亮還有一面，誰都沒有看過呢！|Yes! And the moon's got a side that nobody's ever seen!
g|happy|姊你最方便！一隻眼睛看一邊！|It's easy for you! You've got a different eye for each side!
a|happy|……還是要走過去看的。|…I've still got to walk over and look.
@ahd
g|idle|他說得對。可是他先害人吵架。|What he says is true. But he started the fight.
a|nervous|嗯。聽說他是在考驗他們。|Mm. People there say that he was testing them.
g|headache|考驗別人，要先問別人願不願意。|If you want to test somebody, ask them first.
a|sad|……我喜歡你這樣想。|…I like the way you think.
g|idle|不過那句話我會記住。|I'll remember what he said, though.
g|idle|下次我覺得你不對，會先走到你那邊看。|Next time I think you're wrong, I'll come over to your side and look.
a|happy|我也是。|So will I.
@vellamo
g|happy|轉帽子那一下！全場安靜！這就是最好的收場！|When he turned that hat! Dead silence! That's how you end a show!
a|happy|你喜歡他。|You like him.
g|happy|喜歡！雖然跟他做朋友會很累！|I do! It must be exhausting being his friend, though!
g|idle|我講故事也是這樣。同一個故事，東邊的人笑，西邊的人哭。|It's like that with stories. I tell the same one, and they laugh in the east, and cry in the west.
a|idle|哪一邊對？|Which side's right?
g|happy|兩邊都有給錢，兩邊都對！九十五分！|They both paid, so they're both right! Ninety-five!
@mizan
g|happy|他轉了一圈。大家第一次看到整個形狀。|He turned it all the way round. It was the first time they'd seen the whole shape.
g|idle|你也有兩種顏色。左眼一種，右眼一種。|You've got two colours, too. One in your left eye, and one in your right.
a|surprised|……真的。跟那頂帽子一樣。|…So I have. Just like the hat.
a|idle|小時候爸媽跟我說，我兩邊的祝福都拿到了。|When I was little, my parents told me that I'd been given a blessing from each side.
a|happy|長大以後，我自己想的是：那我要帶著兩邊的眼光，去看世界。|Now that I'm grown, I think of it like this: I ought to look at the world from both sides.
g|happy|難怪你說故事，都會走到對面，看看還有誰。|So that's why you always cross over in your stories, to see who else is there.
a|nervous|……我沒有發現自己會這樣。|…I never noticed that I did.
g|happy|從我這邊看得很清楚。|It's very clear from over here.
@chandani
g|happy|兩個都對！！太好了！！沒有人是騙子！！|Both right!! Hooray!! Nobody's a liar!!
a|happy|嗯。沒有人是騙子。|Mm. Nobody's a liar.
g|idle|可是誰先說對不起？|But who says sorry first?
a|nervous|故事沒有說。他們都不好意思。|The story doesn't say. They were both too embarrassed.
g|happy|那就一起說！我跟小黑都這樣！我說一二三，然後一起！|Then say it together! That's what Blackie and I do! I count to three, and we both go!
a|happy|小黑會說對不起？|Blackie says sorry?
g|happy|牠會用頭撞我！一樣的意思！|He bumps me with his head! It means the same thing!
@shirin
g|sad|「都不好意思先開口」……這裡最難受了……|"Too embarrassed to go first…" That's the worst part…
a|sad|嗯。你都怎麼做？|Mm. What do you do?
g|happy|我帶開心果去！什麼都不用說，把袋子打開就好！|I bring pistachios! You needn't say a thing! You just open the bag!
g|idle|那個戴帽子的啊，要是有一點良心，應該留下來請大家吃飯。|If that man in the hat had any conscience, he'd have stayed, and bought everyone dinner.
a|happy|他可能躲在路口看他們和好。|Maybe he was at the crossroads, watching them make up.
g|happy|那他就是我這種人！愛看又不敢承認！|Then he's just like me! Dying to watch, and won't admit it!

# end vow
s|farmland-dusk
a|idle|這個說法裡，那個人也來了。可是他先假裝什麼都不知道。|In this one, the man comes, too. But at first, he pretends to know nothing about it.
a|idle|他坐下來問：「你們不是最好的朋友嗎？怎麼了？」|He sat down with them. "Aren't you two the best of friends?" he said. "What's happened?"
a|sad|阿德說了一遍，歐拉說了一遍。說著說著，兩個人都快哭了。|Ade told him, and then Ola told him. By the end, they were both nearly in tears.
a|surprised|他把帽子拿下來，轉給他們看。然後他說：「我就是路口的神。」|He took off his hat, and showed them both sides. "I'm the god of the crossroads," he said.
a|idle|他問：「你們發誓一輩子不吵架的時候，有沒有想到我？」|"When you swore never to quarrel," he asked, "did you think of me?"
a|nervous|兩個人搖搖頭。他們誰都沒有想到。|They shook their heads. It had never crossed their minds.
a|idle|他說：「不管去哪裡，都會經過路口。忘了路口的人，就會走散。」|"Wherever you go, you'll come to a crossroads," he said. "Forget that, and you'll lose each other."
@after
a|idle|那裡的人聽這個故事，記得的是要敬重他。|What people there take from it is to give him his due.
a|sad|我聽到的是另一件事。他們發誓不吵架，沒有說好吵了怎麼辦。|What I hear is something else. They promised never to quarrel. They never said what they'd do if they did.
@nadir
g|surprised|對耶！誓言少了一條！|That's right! There's a rule missing from the promise!
g|happy|「不吵架」不能保證！應該寫「吵架以後，第二天要一起吃午飯」！|You can't promise not to quarrel! It should say, "If we do, we'll have lunch together the next day"!
a|happy|這個好。我們兩個也來寫一條。|That's a good one. Let's write one for us.
g|idle|我們？我們又沒有吵架。|Us? We don't quarrel.
a|idle|上個月，為了窗戶要不要開。|Last month. About whether to open the window.
g|nervous|……那是因為要看星星！|…That was for the stars!
a|happy|我站在會冷的那一邊。|I was on the cold side.
@ahd
g|idle|一輩子不吵架。這個我不會答應。|Never quarrelling as long as you live. I wouldn't promise that.
a|surprised|為什麼？|Why not?
g|idle|做不到。答應了，就要做到。|I couldn't do it. If I promise a thing, I've got to do it.
a|idle|那你會答應什麼？|What would you promise, then?
g|nervous|……吵完會回來。|…To come back afterwards.
a|happy|……嗯。這個比較好。|…Mm. That's better.
g|idle|而且我們也沒有吵過。你都直接道歉。|And we've never had one. You always go straight to saying sorry.
@vellamo
g|happy|他先裝不知道！還坐下來聽！這個演技！|He pretended not to know! He even sat down to listen! What an actor!
g|idle|不過他說得有道理。發誓的時候都是好天氣，沒有人想到會下雨。|He's got a point, though. You always make promises on a sunny day. Nobody thinks of rain.
a|idle|商隊會先說好嗎？|Do caravans settle these things first?
g|happy|會！第一條就是：「吵架可以，晚上要回同一個火堆。」|We do! It's the very first rule! "Quarrel all you like, but you come back to the same fire at night."
a|surprised|好好的一條規矩。|That's a lovely rule.
g|happy|我訂的！因為我最會吵！九十三分！|I made it! Because I'm the worst! Ninety-three!
@mizan
g|idle|路口。四條線碰在一起的地方。|A crossroads. That's where four lines meet.
a|idle|嗯。每一條都通到不一樣的地方。|Mm. And they all go somewhere different.
g|happy|可是從那個點看，四條都看得到。|But from that one point, you can see all four.
a|surprised|……所以他才知道兩邊看到的不一樣。|…So that's how he knew that the two sides were different.
g|idle|他們兩個應該約在路口吃飯。|They ought to have their lunch at the crossroads.
g|happy|這樣一抬頭，看到的就一樣了。|Then when they looked up, they'd see the same thing.
@chandani
g|nervous|神問他們有沒有想到他……他是不是有一點寂寞？|The god asked if they'd thought of him… Is he a bit lonely?
a|surprised|……寂寞？|…Lonely?
g|sad|大家都從他旁邊走過去啊。沒有人停下來。|Everybody just walks past him. Nobody ever stops.
a|sad|我沒有這樣想過。|I'd never thought of it like that.
g|happy|那以後我經過路口，都要說早安！還要叫小驢子一起說！|Then I'm going to say good morning at every crossroads! And I'll get the donkeys to say it, too!
a|happy|三十三聲早安。他一定會聽到。|Thirty-three good mornings. He's bound to hear.
@shirin
g|sad|說著說著，兩個人都快哭了……其實早就不氣了吧……|They were nearly in tears by the end… They'd stopped being angry long before…
a|sad|嗯。只是沒有人先停下來。|Mm. It's just that neither of them stopped first.
g|idle|我跟我最好的朋友，也沒有發過誓。我們有一個暗號。|My best friend and I never swore anything. We've got a secret signal.
a|surprised|暗號？|A signal?
g|happy|誰先送點心，就是和好了！不用說話！也不可以退回去！|Whoever sends sweets first, that's it, we've made up! You needn't say a word! And you can't send them back!
a|happy|誰比較常先送？|Who usually sends them?
g|nervous|……我。因為我比較愛吃。她會分我一半。|…Me. Because I like them more. She gives me half.

# end cross
s|farmland-dusk
a|nervous|這個書上沒有。我想的是，如果帽子的主人沒有來呢？|This one isn't in any book. I wondered what would happen if the man in the hat never came.
a|idle|老人說不出誰對，天黑了，大家都回家了。只剩他們兩個。|The old people couldn't decide. It got dark, and everyone went home. Only the two of them were left.
a|sad|他們各走各的，一個走路的左邊，一個走路的右邊。|They walked home separately, one on the left of the road, and one on the right.
a|idle|走到樹下，歐拉看到那半個山藥。他停了下來。|At the tree, Ola saw the half a yam. He stopped.
a|idle|歐拉說：「我從來沒有站在你那邊看過這條路。」|"I've never looked at this road from your side," said Ola.
a|idle|他走了過去，站在阿德的田裡，往回看。|He walked across, and stood in Ade's field, and looked back.
a|surprised|他看到自己的田。原來從這邊看，他種的山藥好漂亮。|There was his own field. He'd never known how fine his yams looked from over here.
a|happy|阿德也走到對面去看。兩個人隔著一條路，換了位子，都笑了。|So Ade went across to look, too. There they stood, each on the wrong side of the road. And they both laughed.
@after
a|sad|他們一直到最後，都不知道帽子有兩種顏色。|They never did find out that the hat had two colours.
a|happy|可是我想，後來就沒有關係了。|But I don't think it mattered any more.
@nadir
g|surprised|他們沒有解出來耶！帽子的答案！|They never solved it! They don't know about the hat!
a|idle|你會很難過嗎？|Does that bother you?
g|idle|……有一點。可是他們找到別的。|…A bit. But they found something else.
g|happy|山藥從對面看比較漂亮！這個也是新的發現！|Your yams look better from across the road! That's a discovery, too!
a|happy|嗯。你可以記下來。|Mm. You can write that one down.
g|happy|我要站到對面，看一次我們家！|I'm going to go across the street, and look at our house!
@ahd
g|idle|歐拉先走過去的。|Ola was the one who crossed.
a|idle|嗯。|Mm.
g|happy|他沒有說「對不起」，也沒有說「你對」。他說他沒有看過。|He didn't say, "Sorry," and he didn't say, "You're right". He said that he'd never looked.
a|surprised|你聽得好仔細。|You listened so carefully.
g|idle|這句比較難說。|That's harder to say.
g|idle|……我第一次來你家以前，也沒有從這邊看過外面。|…Before I first came here, I'd never looked out from this side, either.
a|happy|好看嗎？|Do you like the view?
g|happy|嗯。|Mm.
@vellamo
g|surprised|你把主角刪掉了？！帽子的主人不來了？！|You cut the star?! The man in the hat doesn't come?!
a|nervous|不行嗎？|Can't I?
g|idle|……可以。他不來，那兩個人才有戲。|…You can. If he doesn't come, those two finally get their scene.
g|happy|而且你用山藥收尾！那半個山藥！我還以為你忘了！|And you ended it with the yam! That half a yam! I thought you'd forgotten it!
a|happy|我一直記得。|I had it in mind all along.
g|happy|九十八！你越來越會藏東西了，我好驕傲！|Ninety-eight! You're getting so good at hiding things. I'm so proud!
@mizan
g|happy|他們換了位子。圖形一樣，人不一樣。|They swapped places. It's the same shape, with different people in it.
a|happy|嗯。隔著一條路。|Mm. With the road in between.
g|idle|以前我也以為，從我這邊看到的，就是全部。|I used to think that what I could see from my side was all there was.
a|idle|後來呢？|And then?
g|happy|後來有人請我喝茶，我坐在對面。|Then somebody asked me to tea, and I sat on the other side of the table.
a|surprised|……你是說我嗎？|…Do you mean me?
g|happy|從這邊看，我的椅子好像有一點歪。你從來沒有說。|From over here, I found out that my chair's crooked. You never told me.
@chandani
g|happy|和好了！！他們自己和好了！！|They made up!! All by themselves!!
a|happy|嗯。沒有人幫他們。|Mm. Nobody helped them.
g|happy|山藥有幫忙！半個山藥！|The yam helped! Half a yam!
a|surprised|……真的耶。|…So it did.
g|idle|我也要去對面看看我的驢子棚。說不定從那邊看很大！|I'm going to look at my shed from across the way! Maybe it looks huge from there!
g|nervous|還是很小怎麼辦？|What if it still looks small?
a|happy|那我陪你一起看。兩個人看，會大一點。|Then I'll look at it with you. It'll seem bigger with two of us.
@shirin
g|sad|他說他沒有站在這邊看過……嗚……就這樣走過去了……|He said he'd never looked from that side… And he just walked over…
a|sad|手帕。|Handkerchief.
g|idle|我以前跟朋友吵架，都在等她走過來。等了三天。|When I quarrelled with my friend, I waited for her to come to me. For three days.
a|idle|她也在等你吧。|I expect she was waiting for you.
g|surprised|對！！她也在等！！我們兩個隔一條街，各等各的！！|Yes!! She was!! One street apart, both of us waiting!!
g|happy|下次我先走！走三步就好，她一定會走剩下的！|Next time I'll go first! Three steps ought to do it! She'll come the rest of the way!
`
});
