/* 〈忘恩負義的蛇〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   客人在這篇是裁判:每一段都會說自己判哪一邊。 */
TEA.stories.push({
  id: 'snake-bag',
  title: '忘恩負義的蛇|The Ungrateful Snake',
  blurb: '他從火裡救了一條蛇，蛇卻要咬他。兩邊決定去問別人：好心，應該得到什麼？|He saves a snake from a fire, and it wants to bite him. So they go and ask: what do you get for being kind?',
  region: 'world', place: '印度、波斯與歐洲|India, Persia and Europe',
  origin: '世界上有一百多種說法的寓言。被救的有時是蛇，有時是老虎、鱷魚或熊，救牠的多半是人。印度的《五卷書》系統裡就有這個故事，後來跟著動物寓言集往西傳，到了波斯和歐洲。|A fable told in more than a hundred ways. What gets rescued may be a snake, a tiger, a crocodile or a bear, and it\'s usually a person who does it. It belongs to the family of the Indian Panchatantra, and travelled west with those animal fables to Persia and Europe.',
  history: '大部分的版本都會去問動物、樹或路，而且牠們幾乎都說人不好。最後有個聰明的動物，把蛇騙回原來的地方。傳到歐洲和衣索比亞以後，有些版本多了一段：人答應給狐狸謝禮，最後放出來的卻是狗。|In most versions they ask animals, a tree or a road, and nearly all of them speak against people. Then a clever animal tricks the snake back to where it started. In Europe and Ethiopia some versions go on a little longer: the man promises the fox a reward, and sends his dogs instead.',
  parts: ['火裡的蛇', '老母牛', '棗椰樹', '路', '狐狸'],
  endings: [
    { id: 'tied', title: '把袋口綁起來|Tie Up the Bag', hint: '最常見的說法：狐狸說，現在輪到你了。|The usual one: the fox says it\'s your turn now.', source: '比德拜寓言集裡〈趕駱駝的人和蛇〉|"The Camel Driver and the Adder", from the fables of Bidpai' },
    { id: 'hens', title: '一袋母雞|A Sack of Hens', hint: '歐洲的說法：他還欠狐狸一份謝禮。|As told in Europe: he still owes the fox.', source: '義大利、丹麥、俄國等地的故事|tales from Italy, Denmark, Russia and elsewhere' },
    { id: 'fire', title: '那堆火|The Fire', hint: 'Ariadne 自己寫的：先問火是誰生的。|Ariadne\'s own: first of all, who lit the fire?', source: 'Ariadne 的頁邊註|Ariadne\'s marginalia' }
  ],
  script: `
# open
a|idle|今天要請你當裁判。|Today I'd like you to be the judge.
a|idle|有一個人救了一條蛇。蛇說要咬他。你聽完，告訴我誰對。|A man saves a snake, and the snake says it's going to bite him. Hear them out, and tell me who's right.
@nadir
g|happy|裁判！我可以先看證據嗎？！|A judge! Can I see the evidence first?!
a|happy|證據會自己走過來。|The evidence will come to you.
g|surprised|用走的？！|On foot?!
@ahd
g|idle|蛇不對。|The snake's wrong.
a|nervous|……我還沒有開始。|…I haven't started yet.
g|headache|好。我等。|All right. I'll wait.
@vellamo
g|happy|終於！我每次打分數，今天正式上任！|At last! I'm always giving marks, and today it's official!
a|happy|要公平喔。|You have to be fair.
g|happy|當然！請雙方站好！|Naturally! Both sides, stand up straight!
@mizan
g|idle|裁判要坐在中間。|A judge sits in the middle.
a|idle|你現在坐在邊邊。|You're sitting at the edge.
g|happy|（把墊子拖到正中間）剛好。|(dragging his cushion to the very middle) Just right.
@chandani
g|nervous|我？！可是我會幫可憐的那一邊！|Me?! But I always take the side of the one I feel sorry for!
a|happy|沒關係。你聽聽看，今天哪一邊可憐。|That's all right. See which one that is today.
g|nervous|好……希望只有一邊。|All right… I hope it's only one of them.
@shirin
g|happy|吵架！要評理！我最會了！|A quarrel! And someone's got to settle it! I'm brilliant at that!
a|idle|你平常都怎麼評？|How do you usually do it?
g|happy|先倒茶，再看誰先哭！|I pour the tea, and see who cries first!

# recap
a|idle|前面你還記得吧。我說快一點。|You remember the first part, I think. I'll be quick.
s|caravan-road
a|idle|一個趕駱駝的人，用袋子把蛇從火裡救出來。蛇卻要咬他。|A camel driver lifted a snake out of a fire in his bag. Then it wanted to bite him.
a|idle|他們一路問人評理。母牛、棗椰樹和路，都判蛇贏。|They asked for judges along the way. The cow, the date palm and the road all ruled for the snake.
a|idle|母牛老了要被賣掉，樹被砍了手，路每天被人踩。|The cow was old, and was being sold. The palm kept losing its branches. The road was trodden on all day.
a|idle|最後來了狐狸。牠說不相信蛇裝得進那個袋子，要看一次。|Last of all came a fox. It didn't believe the snake could fit in that bag, and wanted to see.
a|idle|蛇爬了進去。現在，袋口就在那個人手裡。|The snake crawled in. And now the man had the mouth of the bag in his hand.
@nadir
g|happy|我回去重算了！三個證人裡面，沒有一個認識那個人！|I went over it again! Not one of the three witnesses had ever met the man!
g|idle|所以證據還不夠。說吧！|So the evidence won't do. Go on!
@ahd
g|headache|上次我判了蛇不對，又判了人不對。|Last time I ruled against the snake. Then I ruled against the man.
g|idle|今天再判一次。說吧。|I'll try again today. Go on.
@vellamo
g|happy|三比零，結果換狐狸上場！這種比賽我可以看一百次！|Three–nil, and on comes the fox! I could watch that match a hundred times!
g|happy|裁判就位！說！|The judge is ready! Go on!
@mizan
g|idle|我今天帶了一個袋子。|I brought a bag today.
g|happy|我想看，袋口到底有多大。說吧。|I want to see how big the opening is. Go on.
@chandani
g|sad|我後來對路說了對不起。還叫驢子走輕一點。|I said sorry to the road. And I told the donkeys to tread more softly.
g|happy|牠們有聽！快說！|They listened! Go on!
@shirin
g|idle|我把這件事拿去問同事，結果我們吵到關門。|I asked the others at the bank. We argued until closing time.
g|happy|三個判人，三個判蛇，主管叫我們回家！快說！|Three for the man, three for the snake, and the boss sent us all home! Go on!

# 1
s|caravan-road|wind
a|idle|有個人騎著駱駝趕路。前面的草叢燒起來了。|A man was riding along on his camel. Up ahead, the bushes were on fire.
a|idle|前一個商隊在那裡煮過飯，走的時候沒有把火弄熄。|Another caravan had cooked there, and they hadn't put their fire out when they left.
a|surprised|火中間有一條蛇，出不來。牠喊：「救救我！」|In the middle was a snake, and it couldn't get out. "Help me!" it cried.
a|idle|那個人有點怕蛇。可是他還是把袋子綁在長槍上，伸進火裡。|He was rather afraid of snakes. All the same, he tied his bag to his spear, and held it out over the fire.
a|idle|蛇爬進袋子，他就把牠拉出來了。他說：「走吧，以後別咬人。」|The snake crawled in, and he pulled it clear. "Off you go," he said, "and no more biting people."
a|surprised|蛇說：「我不走。我要先咬你，再咬你的駱駝。」|"I'm not going," said the snake. "I'm going to bite you, and then your camel."
a|idle|他說：「我救了你！」蛇說：「你們人就是這樣報答別人的。」|"I saved you!" he said. "That's how you people repay kindness," said the snake.
a|idle|兩邊都不服，就說好去問別人。路上遇到誰，就問誰。|Neither would give way. So they agreed to ask whoever they met along the road.
@nadir
g|surprised|長槍加袋子！他一下子就想到了！|A spear and a bag! He thought of that so fast!
g|idle|蛇身上會不會有灰？牠應該先去洗一下再吵架。|Wouldn't the snake be covered in ash? It ought to have a wash before it starts arguing.
@ahd
g|angry|蛇不對。救你的人，不可以咬。|The snake's wrong. You don't bite the one who saved you.
a|idle|一定嗎？|Ever?
g|idle|一定。你往下說，我也不會改。|Ever. Go on. I shan't change my mind.
@vellamo
g|angry|還要咬駱駝？！駱駝做了什麼！|And the camel?! What did the camel do?!
g|happy|本裁判宣布，蛇先扣二十分！|The court takes twenty points off the snake!
@mizan
g|happy|袋子進去的時候是扁的。出來的時候是圓的。|The bag was flat when it went in. It was round when it came out.
g|idle|我還沒有要判。我先看形狀。|I'm not judging yet. I'm looking at the shapes.
@chandani
g|surprised|火？！駱駝有沒有燙到腳？！|Fire?! Did the camel burn its feet?!
a|happy|沒有。牠站得好遠。|No. It was standing well back.
g|happy|那就好！……我現在判那個人贏！|Oh, good! …I say the man wins!
@shirin
g|angry|我就知道！借錢的時候一張臉，還錢的時候又一張臉！|I knew it! One face when they're borrowing, and another when it's time to pay!
g|happy|我判蛇輸！下一位！|The snake loses! Next!

# 2
s|farmland
a|idle|他們先遇到一頭老母牛，站在田邊。|The first one they met was an old cow, standing beside a field.
a|idle|蛇問：「對人好，會得到什麼？」|"If you're good to people, what do you get?" asked the snake.
a|sad|母牛說：「我每天給主人牛奶，每年給他一頭小牛。」|"I gave my master milk every day," said the cow, "and a calf every year."
a|sad|牠說：「現在我老了，他今天早上帶人來看我。那個人是賣肉的。」|"Now I'm old," she said. "He brought a man to look at me this morning. It was the butcher."
a|idle|蛇說：「聽到了嗎？」那個人說：「一個不算。」|"Did you hear that?" said the snake. "One doesn't count," said the man.
a|idle|他們就往前走。母牛還站在那裡。|So they went on. The cow was still standing there.
a|sad|如果是我寫，會有人停下來問她叫什麼名字。|If I were writing it, somebody would stop and ask her name.
@nadir
g|sad|……這個證人說的是真的。|…I think that witness is telling the truth.
g|idle|可是她說的是她的主人，不是這個人。這是兩個題目。|But she's talking about her master. This is a different man. It's two separate questions.
@ahd
g|sad|每天都給。|Every day, she gave.
g|angry|那個主人不對。……可是蛇還是不對。|The master's wrong. …But the snake's still wrong.
a|idle|所以都不對？|So they both are?
g|headache|先都記著。|Put them both down, for now.
@vellamo
g|sad|……這個證人好強。本裁判需要手帕。|…That's a strong witness. The court needs a handkerchief.
g|angry|蛇是在哪裡找到她的？！太會找了！|Where did the snake find her?! That's just too good!
@mizan
g|idle|她站在田邊。影子比她還瘦。|She's standing by the field. Her shadow's thinner than she is.
g|sad|蛇贏一個。|That's one to the snake.
@chandani
g|sad|不可以賣掉！我們棚子裡的老爺爺，什麼都不用做！|You can't sell her! Our Grandpa at the shed doesn't have to do a thing!
g|angry|牠只要曬太陽就好了！……這一題，蛇贏。|He just lies in the sun! …The snake wins this one.
@shirin
g|sad|做了一輩子，老了就叫人來估價……|She works all her life, and when she's old they get someone in to price her…
g|angry|不要說了！我突然想到我們主管！|Stop it! It's making me think of my boss!

# 3
s|farmland-dusk
a|idle|他們又走到一棵棗椰樹下面。那個人停下來乘涼。|Next they came to a date palm. The man stopped for a rest in the shade.
a|idle|蛇問：「對人好，會得到什麼？」|"If you're good to people, what do you get?" asked the snake.
a|idle|棗椰樹說：「我站在路邊，誰熱了都可以來。我也請他們吃棗子。」|"I stand by the road," said the palm. "Anyone who's hot can come. I give them dates as well."
a|sad|樹說：「他們吃飽了，睡醒了，就抬頭看我。」|"They eat, and they have a sleep," said the palm. "And then they look up at me."
a|sad|樹又說：「他們說，這根可以做斧頭柄，那根可以做門。」|"'That bit would make an axe handle,' they say. 'And that would make a door.'"
a|nervous|那個人本來也抬著頭，趕快把臉低下去。|The man had been looking up as well. Quickly he looked down.
a|idle|蛇說：「兩個了。」|"That's two," said the snake.
@nadir
g|surprised|斧頭柄？！用它自己的手，去砍它自己？！|An axe handle?! They'd use its own arm to cut it down?!
g|nervous|……我的尺是木頭的。我回去要跟它說謝謝。|…My ruler's made of wood. I'm going to thank it when I get home.
@ahd
g|headache|……我靠過樹。我沒有問過它。|…I've leaned on trees. I never asked them.
a|happy|你又沒有砍它。|You didn't cut them down.
g|idle|嗯。可是我也沒有謝它。|No. But I didn't say thank you, either.
@vellamo
g|happy|哈！他趕快低頭！心虛！|Ha! He looked down! Guilty!
g|nervous|……我在樹下也會想，這裡適合開一個攤子。|…When I'm under a tree, I think what a good spot it'd be for a stall.
@mizan
g|sad|同一棵樹。有人看到影子，有人看到門。|It's the same tree. Some people see shade, and some see a door.
g|idle|蛇又贏一個。|That's another one to the snake.
@chandani
g|surprised|樹也會痛喔？！|Does it hurt trees, too?!
a|idle|這一棵說會。|This one says it does.
g|nervous|我、我昨天折了一根樹枝趕蒼蠅！對不起！|I b-broke off a twig yesterday, for the flies! I'm sorry!
@shirin
g|idle|吃人家的，睡人家的，醒來還問人家值多少錢。|They eat there, and sleep there, and wake up and ask what it's worth.
g|angry|這種親戚，我認識三個！|I know three people exactly like that!

# 4
s|caravan-road-dusk
a|idle|第三個，他們問了路。在印度的故事裡，路也會說話。|The third one they asked was the road. In the Indian story, a road can talk, too.
a|idle|蛇問：「對人好，會得到什麼？」|"If you're good to people, what do you get?" asked the snake.
a|idle|路說：「每個人都從我身上走過去。有錢沒錢，我都讓他們走。」|"They all walk over me," said the road. "Rich or poor, I let them by."
a|sad|路說：「他們給我的，只有菸灰和果皮。」|"And all they give me," said the road, "is ashes and peel."
a|idle|蛇說：「三個。」牠從那個人的腳，慢慢繞到肩膀上。|"Three," said the snake. Slowly it wound its way from his feet up to his shoulder.
a|nervous|那個人沒有話說了。他閉上眼睛。|The man had nothing left to say. He shut his eyes.
a|sad|我每次都會看一眼地上。他說了那麼多話，腳一直踩著證人。|I always look down at this point. All the while he'd been arguing, he was standing on the witness.
@nadir
g|surprised|啊！真的！他一直踩著它！|Oh! He was! He was standing on it the whole time!
g|nervous|（把兩隻腳都抬起來）|(lifting both feet off the floor)
@ahd
g|sad|三個都說人不好。|All three of them say people are no good.
g|headache|……沒有一個在說這個人。可是他也答不出來。|…Not one of them means this man. But he can't answer them, either.
@vellamo
g|nervous|三比零。本裁判開始冒汗了。|Three–nil. The court's beginning to sweat.
g|sad|路是我的老朋友耶。我從來沒有想過要問它。|The road's an old friend of mine. It never once crossed my mind to ask it.
@mizan
g|happy|蛇繞在他身上，剛好三圈。|The snake went round him exactly three times.
g|idle|一個證人，一圈。|Once for each witness.
@chandani
g|nervous|繞、繞到肩膀了？！快點咬……不是！快點跑啊！|It's up to his sh-shoulder?! Quick, bite… no! Quick, run!
a|surprised|你剛剛說快點咬？|Did you just say "bite"?
g|nervous|我太緊張了！我是那個人那邊的！|I'm so nervous! I'm on the man's side!
@shirin
g|sad|果皮……我上次走路吃瓜，就是丟在路邊。|Peel… I had some melon on the way home, and I dropped the rind on the road.
g|nervous|我收回剛才的話。我沒有資格當裁判。|I take back what I said. I'm not fit to be a judge.

# 5
s|caravan-road-dusk
a|idle|這時候，一隻狐狸走過來。牠問：「你們在吵什麼？」|Just then a fox came by. "What's the quarrel?" it asked.
a|idle|兩邊都說了一次。狐狸聽完，搖搖頭。|They each told it their side. The fox listened, and shook its head.
a|idle|狐狸說：「我不相信。這麼大的蛇，裝不進這麼小的袋子。」|"I don't believe it," said the fox. "A snake that big would never fit in a bag that small."
a|angry|蛇說：「我就是從裡面出來的！」|"I've just come out of it!" said the snake.
a|idle|狐狸說：「沒有親眼看到，我不能判。」|"I can't judge what I haven't seen," said the fox.
a|idle|那個人把袋子打開。蛇從他肩膀上下來，一點一點爬了進去。|The man held the bag open. Down came the snake from his shoulder, and little by little it crawled in.
b|off
a|idle|狐狸看著那個人，沒有說話。袋口就在他手裡。|The fox looked at the man, and didn't say a word. He had the mouth of the bag in his hand.
@nadir
g|happy|太厲害了！牠假裝在做實驗！|That's brilliant! It pretended to be doing an experiment!
g|idle|蛇也有錯。被人說「不可能」，不可以馬上證明給他看。|The snake slipped up, too. When someone says "impossible", you shouldn't rush to prove it.
a|happy|你每次都馬上證明。|You always do.
g|nervous|……對。我會進袋子。|…Yes. I'd be in the bag.
@ahd
g|headache|狐狸說謊了。牠明明相信。|The fox lied. It believed them all along.
a|idle|你判狐狸不對？|So the fox is wrong?
g|headache|……今天怎麼每個都不對。|…Why's everyone wrong today?
@vellamo
g|happy|反轉！狐狸根本沒有要評理！牠一開始就是來救人的！|What a twist! It was never judging at all! It came to save him from the start!
g|happy|台詞少，動作少，最後停在袋口！滿分！|Hardly any lines, hardly a move, and it ends on the mouth of the bag! Full marks!
@mizan
g|happy|又回到袋子裡了。跟開頭一樣。|Back in the bag again. Just like the beginning.
g|idle|只是這次，沒有火。|Only this time, there isn't a fire.
@chandani
g|happy|狐狸好聰明！我以前半夜看到狐狸還大叫！|The fox is so clever! And I screamed when I saw one in the night!
g|idle|下次我會先說你好。|Next time I'll say hello first.
@shirin
g|happy|「沒有親眼看到，我不能判」！這句話我要拿去櫃檯用！|"I can't judge what I haven't seen"! I'm using that at the counter!
g|idle|而且牠什麼都沒有答應。這隻狐狸懂合約。|And it never promised anything. That fox knows its contracts.

# fork
a|idle|狐狸把決定還給他了。|The fox has handed it back to him.
a|idle|這個故事有一百多種說法，大部分都選同一種。也有人接著往下說。|There are more than a hundred versions. Most choose the same thing. Some go on a bit further.
a|nervous|還有一個，是我自己寫的。裁判，你想聽哪一種？|And one's my own. Which would you like, Judge?

# end tied
s|caravan-road-dusk
a|idle|狐狸說：「現在牠在你手上了。你還在等什麼？」|"You've got it now," said the fox. "What are you waiting for?"
a|idle|那個人把袋口綁緊。蛇在裡面動了一下。|The man tied the bag up tight. Inside, the snake gave a twist.
a|sad|書上寫，那條蛇就這樣死了。|The book says that was the end of the snake.
a|idle|狐狸說：「救人之前，先看清楚你救的是誰。」|"Before you save someone," said the fox, "take a good look at who it is."
a|idle|那個人謝了狐狸，騎上駱駝，往回家的方向走。|The man thanked the fox, got on his camel, and set off for home.
s|farmland-dusk
a|sad|這一段是我自己加的：他又經過那棵樹，也經過那頭牛。|This bit I added myself: he went past the palm tree again, and past the cow.
a|sad|母牛的脖子上，已經綁了一條繩子。|There was a rope round her neck by now.
@after
a|sad|蛇輸了，大家就忘記牠的證人了。|The snake lost, and so its witnesses were forgotten.
a|sad|可是母牛說的是真的。樹說的也是真的。|But the cow was telling the truth. So was the tree.
a|sad|那場官司贏了，沒有人去改那些事。|He won his case. And nobody did anything about theirs.
@nadir
g|idle|狐狸沒有回答蛇的問題。|The fox never answered the snake's question.
a|surprised|哪一個？|Which one?
g|idle|「對人好，會得到什麼？」牠只有把問問題的人關起來。|"If you're good to people, what do you get?" It just shut up the one who was asking.
a|sad|……嗯。|…Mm.
g|happy|那題目還在！我要寫在牆上，每天想一點！|So the question's still there! I'll write it on my wall, and think about it a bit each day!
a|happy|哪一面牆？|Which wall?
g|nervous|……我自己的。|…My own.
@ahd
g|idle|蛇要咬人，他綁起來。這個我不反對。|It was going to bite him, and he tied it up. I don't object to that.
a|idle|嗯。|Mm.
g|headache|可是他經過那頭牛，沒有停。|But he went past the cow, and didn't stop.
a|sad|那是我加的。|I put that in.
g|idle|你加得對。他剛剛才聽她說完。|You were right to. He'd only just heard what she had to say.
g|happy|換成我，會把駱駝停下來。先把繩子解開，再想要怎麼辦。|I'd stop the camel. I'd undo the rope first, and then work out what to do.
@vellamo
g|happy|蛇，零分！狐狸，滿分！人嘛……|The snake, nought! The fox, full marks! And the man…
a|idle|人呢？|And the man?
g|idle|前面九十。救了蛇，又沒有亂喊亂叫。|Ninety, for the first half. He saved it, and he didn't make a fuss.
g|sad|最後面經過母牛那裡，我扣到剩四十。|Then he goes past the cow at the end, and I bring it down to forty.
a|surprised|扣這麼多。|That's a lot.
g|idle|趕路的時候最容易這樣。我也常常看到了，可是心想下次再說。|It's easy to do, when you're on the road. I see things, too, and I think, I'll see to it next time.
g|sad|下次，那頭牛就不在了。|Next time, the cow won't be there.
@mizan
g|idle|袋口綁起來，就是一個結。|When you tie up a bag, you make a knot.
a|idle|嗯。|Mm.
g|idle|母牛脖子上也有一個結。|There's one round the cow's neck, too.
a|sad|……我沒有想到它們一樣。|…I never saw that they were the same.
g|sad|不一樣。一個是他綁的，一個是他看到的。|They aren't. He tied one of them. The other, he only saw.
g|happy|我喜歡沒有結的繩子。比較長。|I like a rope with no knots in it. It's longer.
@chandani
g|happy|那個人沒事了！駱駝也沒事了！|The man's all right! And the camel's all right!
g|sad|可是母牛有事。|But the cow isn't.
a|sad|嗯。|Mm.
g|angry|叫他把母牛買下來！他有駱駝，一定有錢！|He should buy her! He's got a camel, so he's got to have some money!
a|happy|買下來以後呢？|And then?
g|happy|放在駱駝旁邊！牠們可以聊天！駱駝剛剛也差點被咬，牠一定懂！|Put her next to the camel! They can talk! It nearly got bitten, so it'd understand!
@shirin
g|idle|「先看清楚你救的是誰」。這句話聽起來好像我們主管。|"Take a good look at who it is." That sounds just like my boss.
a|idle|你同意嗎？|Do you agree?
g|idle|借錢，我同意。一定要先看。|With loans, yes. You always look first.
g|idle|可是火都燒起來了，誰還有空看？|But there's a fire! Who's got time to look?
a|happy|那你會救嗎？|So would you have saved it?
g|nervous|會……然後一邊尖叫，一邊把袋子丟出去。|Yes… and then I'd scream, and throw the bag as far as I could.

# end hens
s|farmland-dusk
a|idle|那個人把袋口綁緊，高興得不得了。|The man tied up the bag, and he was overjoyed.
a|idle|他對狐狸說：「謝謝你！我送你一袋母雞，明天來拿！」|"Thank you!" he said to the fox. "Come tomorrow, and I'll give you a sack of hens!"
s|private-courtyard-dusk
a|idle|回到家，他跟太太說了。太太說：「給狐狸？一隻都不行。」|At home he told his wife. "For a fox?" she said. "Not a single one."
a|nervous|那個人想了一下，覺得母雞是有點貴。|He thought about it. Hens did cost rather a lot.
s|farmland
a|idle|第二天早上，狐狸在田邊等。那個人扛著一個袋子走過來。|Next morning the fox was waiting by the field. Along came the man, with a sack on his shoulder.
a|surprised|他把袋子打開。跳出來的不是母雞，是兩隻大狗。|He opened it. It wasn't hens that jumped out. It was two big dogs.
a|sad|狐狸沒有跑掉。|The fox didn't get away.
a|sad|俄國的版本裡，牠最後說：「世界就是這樣報答好心的。」|In Russia, its last words are, "So this is how the world repays a kindness."
@after
a|sad|蛇在路上問的，就是這一句。|That's the very thing the snake had been asking, all along the road.
a|sad|狐狸是唯一幫他的。蛇的第四個證人，是他自己做出來的。|The fox was the only one who helped him. And he made it into the snake's fourth witness.
a|idle|如果是我寫，會讓那個空袋子說話。它兩次都在。|If I were writing it, I'd let the bag speak. It was there both times.
@nadir
g|surprised|等一下！所以蛇是對的？！|Wait! So the snake was right?!
a|sad|這個版本裡，是。|In this version, yes.
g|nervous|可是證據是後來才出現的！牠先猜對，證據再自己跑出來！|But the proof only turned up later! It guessed right, and then the proof came along by itself!
g|idle|……這樣很可怕。因為他本來可以讓牠猜錯。|…That's scary. Because he could have made it wrong.
a|surprised|嗯。只要一隻母雞。|Mm. One hen would've done it.
g|sad|一隻母雞而已。|Just one hen.
@ahd
g|angry|（站起來，又坐下）|(getting up, then sitting down again)
a|nervous|Ahd？|Ahd?
g|angry|沒有人叫他答應。是他自己說要送的。|Nobody made him promise. He was the one who offered.
a|sad|嗯。|Mm.
g|angry|捨不得，就說捨不得。狐狸會走。不用放狗。|If he couldn't spare them, he should've said. The fox would have gone. He didn't need the dogs.
g|headache|我一開始說我不會改。|I said at the start that I wouldn't change my mind.
g|sad|我改了。人不對。|I have. The man's wrong.
@vellamo
g|angry|退票！！我要退票！！|I want my money back!! My money back!!
a|nervous|茶不用錢……|The tea's free…
g|angry|狐狸！本來滿分的狐狸！|The fox! My fox, with full marks!
g|sad|……可是寫得好。前面三個證人我都說不算，結果它繞回來打我。|…It's good, though. I said those three witnesses didn't count, and round it comes and hits me.
a|idle|人幾分？|What does the man get?
g|angry|連母雞錢都要省的人，沒有分數！|People who won't pay for a few hens don't get marks!
@mizan
g|idle|袋子有三次。蛇，蛇，狗。|There's a bag three times over. Snake, snake, dogs.
a|idle|嗯。都是同一個人拿著。|Mm. And the same man's holding it.
g|sad|第一次，他用袋子救了一個。最後一次，他用袋子害了一個。|The first time, he used it to save someone. The last time, he used it to hurt someone.
a|sad|……|…
g|sad|（摸摸自己帶來的布袋）……我把它翻過來好了。|(patting his cloth bag) …I think I'll turn it inside out.
g|idle|裡面是空的。這樣比較好。|There. It's empty. That's better.
@chandani
g|nervous|大、大狗？！|B-big dogs?!
a|nervous|啊，對不起。你怕大狗。|Oh, I'm sorry. You're scared of them.
g|sad|狐狸也怕啊！牠幫了人家，人家還叫牠最怕的東西來！|So's the fox! It helped him, and he brought the thing it's most afraid of!
g|angry|那個人是壞人！我一開始判錯了！|He's a bad man! I got it wrong at the beginning!
a|sad|一開始，他真的救了蛇。|At the beginning, he really did save the snake.
g|sad|……那他是什麼時候變壞的？|…Then when did he turn bad?
a|surprised|……大概是算母雞多少錢的時候。|…I think it was when he worked out the price of a hen.
@shirin
g|angry|他說「高興得不得了」的時候，我就知道會出事！|The minute you said he was overjoyed, I knew there'd be trouble!
a|surprised|為什麼？|Why?
g|idle|高興的時候答應的，回家都會後悔。我們錢莊看太多了。|People promise things when they're happy, and regret it when they get home. We see it all the time.
g|idle|所以我都叫客人先回去睡一晚，明天再簽。|So I tell them to sleep on it, and sign tomorrow.
a|sad|狐狸沒有叫他簽。|The fox didn't ask him to sign anything.
g|sad|嗯。牠相信他。|No. It trusted him.
g|angry|至少給一隻嘛！一隻！太太那邊我去說！|He could have given it one! Just one! I'd have talked to his wife!

# end fire
s|caravan-road-dusk
a|idle|這一段是我自己寫的。那個人沒有馬上綁袋口。|I wrote this one myself. The man didn't tie up the bag straight away.
a|idle|他對著袋子問：「你為什麼這麼氣我們？」|"Why are you so angry with us?" he asked the bag.
a|sad|蛇在裡面說：「那堆火，是誰生的？」|"Who lit that fire?" said the snake from inside.
a|surprised|他想起來了。是前一個商隊，煮完飯，忘了弄熄。|Then he remembered. It was the caravan before him. They'd cooked their dinner, and hadn't put it out.
a|idle|他把袋子放在地上，退後十步。蛇出來了。|He put the bag on the ground, and took ten steps back. The snake came out.
a|idle|兩邊看了一會兒。蛇沒有道謝，也沒有咬他，就走了。|They looked at each other for a while. The snake didn't thank him. It didn't bite him, either. It just went.
s|farmland
a|idle|他回頭走到田邊，問了那頭母牛多少錢。|He went back to the field, and asked how much they wanted for the cow.
a|idle|從那天起，他每次離開營地，都會把火澆熄，再摸一次灰。|And from then on, whenever he broke camp, he put out the fire, and felt the ashes to make sure.
@after
a|nervous|別的書都沒有寫這樣的事。大家只問蛇該不該咬人。|The other books haven't got anything like this. They only ask if the snake ought to bite him.
a|sad|生火的那個商隊，早就走遠了。他們不知道後面出了這麼多事。|The people who lit that fire were miles away. They had no idea of all the trouble behind them.
a|idle|所以我想，總要有人回頭看一下火。|So I thought, somebody ought to turn round and look at the fire.
@nadir
g|surprised|啊！！你一開始就說了！我聽到了，可是沒有記下來！|Oh!! You said so at the start! I heard it, and I never wrote it down!
a|happy|嗯。我說得好快。|Mm. I said it rather quickly.
g|angry|姊！最重要的證據你唸那麼快！|That was the most important evidence, and you rushed it!
a|happy|裁判要自己聽出來啊。|A judge has to notice these things for himself.
g|idle|……摸灰是對的。外面冷了，裡面還會熱。要等到手放得住。|…He's right to feel the ashes. They can be cold on top and hot underneath. Wait till your hand can stay there.
g|happy|他後來一定變成很好的科學家！|I bet he turned into a very good scientist!
@ahd
g|surprised|他把牠放了。|He let it go.
a|nervous|你覺得不應該？|You don't think he should have?
g|headache|牠說過要咬人。放了，有危險。|It said it was going to bite him. Letting it go's dangerous.
g|idle|可是他退了十步。他有想過。|But he took ten steps back. He'd thought about it.
a|idle|嗯。十步，蛇咬不到。|Mm. It couldn't reach him from there.
g|happy|不用變成朋友，也可以不害對方。這個判法，我喜歡。|You don't have to be friends to leave each other alone. That's a judgment I like.
@vellamo
g|surprised|伏筆！你把答案藏在第一段！|You planted it! The answer was there right at the beginning!
a|happy|幾分？|How many points?
g|happy|九十八！|Ninety-eight!
a|idle|那兩分呢？|And the other two?
g|nervous|……我在想，我每次離開營地，有沒有弄熄。|…I'm just wondering whether I've always put mine out.
g|nervous|有。應該有。……有一次我不確定。|I have. I must have. …There's one time I'm not sure about.
a|idle|下次可以摸一下灰。|You could feel the ashes, next time.
@mizan
g|happy|這次袋子是開的。|The bag's open this time.
a|idle|嗯。放在地上。|Mm. It's on the ground.
g|idle|一條蛇，一個人，中間十步。像一把打開的尺。|A snake, and a man, and ten steps in between. It's like a ruler, all unfolded.
g|happy|剛好。再近會咬到，再遠就看不見了。|Just right. Any nearer, and it'd bite. Any farther, and they couldn't see each other.
a|happy|你判哪一邊？|Whose side are you on?
g|idle|中間。我一開始就坐在這裡了。|The middle. I've been sitting here from the start.
@chandani
g|happy|他把母牛買回家了！！|He bought the cow!!
a|happy|嗯。|Mm.
g|laughing|太好了！哇嘎嘎！我本來想舉手叫他買！|Hooray! Wakakaka! I was about to put my hand up and tell him to!
g|idle|蛇也好可憐。牠在睡覺，突然就著火了。|I feel sorry for the snake, too. It was asleep, and all of a sudden there was a fire.
a|surprised|……你怎麼知道牠在睡覺？|…How do you know it was asleep?
g|idle|草叢是牠的家啊。|The bushes were its home, weren't they?
a|sad|……我沒有寫到這裡。你說得對。|…I never got as far as that. You're right.
@shirin
g|idle|所以真正欠錢的，是前面那個商隊。|So the ones who really owe something are that first caravan.
a|idle|嗯。可是他們走了。|Mm. But they've gone.
g|nervous|這種賬最難收。欠的人不知道，在場的人又沒欠。|Those are the hardest to collect. The ones who owe it don't know, and the one who's there doesn't owe it.
a|idle|那怎麼辦？|What do you do, then?
g|happy|有人先墊啊！那個人就先墊了！|Somebody pays it for them! And that's what he did!
g|lovestruck|而且他還問牠為什麼生氣！會先問這句的人，我可以嫁！|And he asked why it was angry! A man who asks that first, I could marry!
`
});
