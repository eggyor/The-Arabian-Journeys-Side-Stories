/* 〈是誰讓他變有錢的〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   難題故事:原本就沒有答案。三個結尾是玩家選哪一隻動物,每一隻自己說理由,再和客人爭論。 */
TEA.stories.push({
  id: 'who-rich',
  title: '是誰讓他變有錢的|Who Made Him Rich?',
  blurb: '他放走一隻鹿，餵了一隻負鼠，又餵了一條蛇。三隻動物都說要報答他，結果一次比一次倒楣。真的是這樣嗎？|He lets a deer go, and feeds a possum, and feeds a snake. They all promise to repay him, and every time his luck gets worse. Or does it?',
  region: 'africa', place: '賴比瑞亞與獅子山|Liberia and Sierra Leone',
  origin: '西非瓦伊人的故事。這種叫「難題故事」，說到最後不給答案，留一個問題讓大家爭論。學者巴斯科姆收集了一百多個，都放在同一本書裡。|A tale of the Vai people of West Africa. It\'s a "dilemma tale": it ends with a question and no answer, so that everyone can argue. The scholar William Bascom gathered well over a hundred of them in one book.',
  history: '在西非的晚上，大家圍著坐，聽完就開始吵，有時候吵到半夜。大人也用這種故事，教孩子怎麼把道理說清楚。英文的記錄裡寫的是負鼠，可是非洲沒有負鼠，應該是當地另一種愛偷東西吃的小動物。三隻動物最後說的理由，是 Ariadne 幫牠們想的。|In the evenings people sit in a circle, and when the tale is over the arguing begins. Sometimes it goes on half the night. It\'s also how children learn to make a case. The English version says "possum", but there are no possums in Africa, so it was probably some other little thief. The speeches the three animals make at the end are Ariadne\'s.',
  parts: ['鹿', '木薯', '牢裡的老鼠', '王子', '半座城'],
  endings: [
    { id: 'deer', title: '是鹿|The Deer', hint: '沒有牠，他還在家裡挨餓。|Without her, he\'d still be hungry at home.', source: '西非瓦伊人的難題故事|a Vai dilemma tale' },
    { id: 'possum', title: '是負鼠|The Possum', hint: '沒有牠，國王不會知道有這個人。|Without him, the king would never have heard of the man.', source: '西非瓦伊人的難題故事|a Vai dilemma tale' },
    { id: 'snake', title: '是蛇|The Snake', hint: '沒有牠，他還關在牢裡。|Without her, he\'d still be in jail.', source: '西非瓦伊人的難題故事|a Vai dilemma tale' }
  ],
  script: `
# open
a|happy|今天的故事沒有答案。說完以後，我們要吵架。|There's no answer to today's story. When it's over, we're going to argue.
a|happy|有三隻動物想報答一個人。你先聽聽看，牠們是怎麼報答的。|A man meets three animals, and they all want to repay him. Wait till you hear how they do it.
@nadir
g|surprised|沒有答案？！那怎麼知道誰對？！|No answer?! Then how do you know who's right?!
a|happy|看誰說得比較有道理。|It depends who makes the best case.
g|happy|好！我會把理由列成一二三！|Good! I'll number my reasons!
@ahd
g|idle|吵架？跟你？|Argue? With you?
a|nervous|可以小聲一點吵。|We can do it quietly.
g|happy|好。你先說故事。|All right. Story first.
@vellamo
g|happy|說好要吵架的故事！我最喜歡了！|A story that's meant to start a fight! My favourite!
a|happy|不可以摔杯子喔。|No throwing cups.
g|happy|我只摔道理！|I only throw arguments!
@mizan
g|idle|沒有答案的問題。我喜歡。|A question with no answer. I like those.
a|happy|你都不用想答案嗎？|Don't you want to know?
g|happy|想。可是不用到。|I like thinking about it. I needn't get there.
@chandani
g|happy|三隻動物！是哪三隻？！|Three animals! Which ones?!
a|happy|鹿，負鼠，還有蛇。|A deer, a possum, and a snake.
g|surprised|蛇也會報恩？好乖！|Even the snake wants to say thank you? What a good snake!
@shirin
g|happy|變有錢的故事！我專業！|Getting rich! That's my subject!
a|idle|他變有錢的方法，有一點奇怪。|He goes about it in rather an odd way.
g|happy|越奇怪越好！說不定可以學！|The odder the better! Maybe I can pick something up!

# recap
a|idle|茶還熱。我先把前面說一遍。|The tea's still hot. I'll run through the first part.
s|market-stall
a|idle|有個窮人放走了一隻鹿。鹿卻把他載到遠遠的大城，丟著就走。|A poor man let a deer go. She said she'd repay him. Then she carried him to a faraway city, and left him there.
a|idle|他餵了一隻負鼠。負鼠幫他偷東西，害他被關進牢裡。|He fed a possum. It stole things for him, and he ended up in jail.
a|idle|他餵了一條蛇。蛇咬了王子，又教他怎麼救王子。|He fed a snake. She bit the prince, and then showed him how to save the boy.
a|happy|國王送他半座城。三隻動物都跑來說：「是我讓你變有錢的！」|The king gave him half the city. And along came all three animals, saying, "I made you rich!"
@nadir
g|happy|我回去畫了一張圖！三隻動物都有箭頭！|I drew a diagram! With arrows for all three!
g|idle|可是換一隻，我的理由就全部要重寫。說吧。|But if you change the animal, I've got to start all over again. Go on.
@ahd
g|idle|我記得。上次還沒有吵完。|I remember. We hadn't finished arguing.
g|happy|再來。|Again.
@vellamo
g|happy|我拿去問商會，吵了三天！連廚師都出來選邊！|I tried it at the guild, and they argued for three days! Even the cook took sides!
g|happy|快說，今天換誰？|Go on, whose turn is it today?
@mizan
g|idle|我後來都在想那個人。他一路上都在餵別人。|I've been thinking about that man. He keeps feeding everybody.
g|idle|說吧。換一隻看看。|Go on. Let's try another one.
@chandani
g|happy|三隻都好乖！可是要選一隻對不對？|They're all so good! But we've got to choose one, don't we?
g|nervous|我選不出來……你先說！|I can't… You go first!
@shirin
g|happy|我算過了！三隻都要分紅！|I've done the sums! They should all get a share!
g|idle|可是你說只能選一隻。好，再說一次。|But you said only one. All right, tell it again.

# 1
s|farmland
a|idle|從前有一個人，好窮好窮。他在森林裡放了一個陷阱，想抓東西吃。|Once there was a man who was very, very poor. He set a trap in the forest, to catch something to eat.
a|idle|有一天，陷阱抓到了一隻鹿。他拿起刀走過去。|One day there was a deer in it. He picked up his knife, and went over.
a|surprised|鹿開口說：「放了我，我會讓你變有錢。」|"Let me go," said the deer, "and I'll make you rich."
a|sad|那個人已經兩天沒有吃飯了。他看看鹿，又看看刀。|He hadn't eaten for two days. He looked at the deer, and he looked at the knife.
a|happy|他把陷阱打開了。|And he opened the trap.
a|happy|鹿說：「上來吧，坐在我背上！」|"Get on my back!" said the deer.
q|鹿要怎麼讓他變有錢？|How's the deer going to make him rich?
o|帶他去挖金子|Take him to dig for gold
a|happy|挖金子！他也以為是這樣，坐在鹿背上，一路都在笑。|Gold! That's what he thought, too. He smiled all the way.
a|nervous|牠是要載他到很遠的地方，然後丟下來。為什麼，要最後才知道。|She was going to take him far away, and drop him. We won't find out why till the end.
o|載他到遠遠的地方，丟下來|Carry him far away, and drop him
a|surprised|丟下來……對了。你怎麼會想到這麼壞的？|Drop him… That's right. How did you think of something so mean?
o|送他一對鹿角|Give him her antlers
a|happy|鹿角可以賣錢！可惜，鹿想的不是這個。|You can sell antlers! But that wasn't what she had in mind.
a|nervous|牠是要載他到很遠的地方，然後丟下來。為什麼，要最後才知道。|She was going to take him far away, and drop him. We won't find out why till the end.
q|end
r
a|idle|鹿跑了一整天，到了一座大城外面。|She ran all day, till they came to a great city.
a|surprised|鹿把他抖下來，說：「到了。」然後就跑掉了。|She shook him off. "Here you are," she said. And she ran away.
@nadir
g|surprised|就這樣？！那錢呢？！|That's it?! Where's the money?!
g|idle|牠沒有說什麼時候會變有錢。也沒有說是牠給的。這句話有漏洞！|She never said when. And she never said that she'd be the one to give it. There's a hole in that promise!
@ahd
g|happy|兩天沒吃，還是放了。|Two days without food, and he let her go.
g|angry|然後把他丟在不認識的地方。這叫報答？|And she leaves him in a strange place. That's her idea of thanks?
@vellamo
g|surprised|丟在城外？！連地圖都沒有？！|Outside a city?! Without even a map?!
g|angry|……我被船丟在港口過。我現在還記得那個船長的名字。|…A ship left me behind in a port once. I still remember that captain's name.
@mizan
g|idle|他本來在一個點。鹿把他移到另一個點。|He was at one point. She's moved him to another.
g|happy|只有這樣。還看不出是好是壞。|That's all. You can't tell yet if it's good or bad.
@chandani
g|happy|他放了鹿！好棒！他肚子那麼餓耶！|He let her go! Hooray! And he was so hungry!
g|nervous|可是鹿怎麼可以把他丟下來……牠是不是趕時間？|But she can't just drop him… Was she in a hurry?
@shirin
g|angry|這是詐騙！標準的詐騙！「我會讓你變有錢」，然後人就不見了！|That's a swindle! A classic! "I'll make you rich", and then they vanish!
g|idle|每個月都有人來錢莊哭這個。|Somebody comes to the bank in tears over that every month.

# 2
s|market-stall
a|idle|大城裡他誰都不認識。他在城牆邊找到一小塊地，種了木薯。|He didn't know a soul in the city. He found a bit of ground by the wall, and planted cassava.
a|idle|木薯長大了。有一天他去拔，看到一隻負鼠在偷吃。|It grew. And one day, when he went to pull some up, there was a possum eating it.
a|idle|負鼠嚇得不敢動。牠瘦得只剩一點點。|The possum froze. It was so thin that there was hardly any of it.
a|happy|那個人說：「吃吧。我知道餓是什麼感覺。」|"Go on, eat," said the man. "I know what it's like to be hungry."
a|happy|負鼠吃得肚子圓圓的，說：「我會讓你變有錢。」|The possum ate till its belly was round. "I'll make you rich," it said.
a|nervous|那個人說：「上次也有人這樣說。」|"I've heard that before," said the man.
a|sad|如果是我寫，會先寫那塊地。本來什麼都沒有，後來養了兩個。|If I were writing it, I'd start with that bit of ground. There was nothing on it, and then it fed two.
q|負鼠晚上去做什麼了？|What did the possum do that night?
o|幫他澆水|It watered his plants
a|happy|幫他澆水！好貼心。可是負鼠覺得，這樣太慢了。|Watered them! How kind. But the possum thought that'd take too long.
a|surprised|牠是去偷可樂果的。那在那裡，跟錢一樣好用。|It went to steal kola nuts. You can spend those like money there.
o|去跟國王說他的好話|It told the king how nice he was
a|happy|去見國王！沒有錯，牠真的去了王宮。只是沒有去說話。|To the king! It did go to the palace. But not to talk.
a|surprised|牠是去偷可樂果的。那在那裡，跟錢一樣好用。|It went to steal kola nuts. You can spend those like money there.
o|去王宮偷東西給他|It stole things for him from the palace
a|surprised|去偷，對了！國王有好多可樂果。那在那裡，跟錢一樣好用。|Stealing is right! The king's storeroom was full of kola nuts. You can spend those like money there.
q|end
@nadir
g|nervous|「我會讓你變有錢」，又來了！一模一樣的一句！|"I'll make you rich", again! The very same words!
g|idle|我要先看牠怎麼做，再決定信不信。|I want to see what it does before I believe it.
@ahd
g|happy|「我知道餓是什麼感覺。」這個人很好。|"I know what it's like to be hungry." He's a good man.
g|idle|好人常常會倒楣。|Good people often have bad luck.
@vellamo
g|happy|哈哈，「上次也有人這樣說」！他學聰明了！|Ha! "I've heard that before"! He's learning!
g|idle|不過他還是讓牠吃了。這個改不掉。|But he still let it eat. He'll never change.
@mizan
g|idle|他只有一點點，還是分了一半。|He's only got a little, and he gave away half.
g|happy|第二次了。這個人的形狀，慢慢看得出來了。|That's twice. You can begin to see what shape he is.
@chandani
g|happy|負鼠！肚子圓圓的！好想摸！|A possum! With a round belly! I want to pat it!
g|happy|牠一定會送他好東西！|I bet it brings him something nice!
@shirin
g|nervous|又一個「我會讓你變有錢」！這次先叫牠寫下來！|Another "I'll make you rich"! Get it in writing this time!
g|idle|肚子圓圓的客戶，說的話都特別大聲。|Customers with round bellies always talk big.
@then
r
a|happy|負鼠抱著滿滿的可樂果，跑回來給他。|Back it ran to him, with its arms full of kola nuts.
a|nervous|一路跑，一路掉，剛好掉成一條線，到他家門口。|And it dropped them all the way, in a neat line, right up to his door.

# 3
s|market-stall-dusk
a|nervous|天一亮，國王的士兵就跟著可樂果，一顆一顆，走到他家。|At dawn the king's soldiers followed the nuts, one by one, to his house.
a|nervous|他打開門，腳邊一大堆可樂果，前面一排士兵。|He opened his door. There was a heap of kola nuts at his feet, and a row of soldiers in front of him.
s|prison
a|sad|他說：「是負鼠給我的。」沒有人相信。他被關進牢裡。|"A possum gave them to me," he said. Nobody believed him. They put him in jail.
a|idle|牢裡有兩隻老鼠，他抓住了。角落裡，有一條蛇看著他。|There were two rats in there, and he caught them. In the corner, a snake was watching him.
a|idle|他說：「你也餓了吧。」他把兩隻老鼠都給了蛇。|"I suppose you're hungry, too," he said. And he gave the snake both of them.
a|happy|蛇吃完，抬起頭，說：「我會——」|The snake swallowed them, and raised her head. "I'll—" she said.
q|那個人搶著說了什麼？|What did the man say, before she could finish?
o|「讓我變有錢，對不對」|"Make me rich, I know"
a|happy|「讓我變有錢」！他連語氣都學得好像。蛇點點頭。|"Make me rich, I know!" He even got the voice right. The snake nodded.
o|「拜託，不要報答我了」|"Please, no more thank-yous"
a|happy|「不要報答我了」！我聽到這裡都會笑出來。可是蛇已經爬走了。|"Please, no more thank-yous!" I always laugh at this bit. But she'd already gone.
o|「先說，你要做什麼」|"First tell me what you'll do"
a|happy|「先說你要做什麼」！他終於學會問了。蛇說：「你等著看。」|"First tell me what you'll do!" He's learned to ask, at last. "You'll see," said the snake.
q|end
r
@nadir
g|surprised|三次都是同一句話，結果一次比一次糟！|It's the same promise three times, and it gets worse every time!
g|idle|照這個趨勢，下一次應該會很可怕。|If it goes on like this, the next one ought to be terrible.
@ahd
g|angry|他沒有偷。沒有人問。|He didn't steal anything. And nobody asked.
g|idle|他在牢裡，還把吃的給別人。|He's in jail, and he's still giving his food away.
@vellamo
g|happy|哈哈哈！掉成一條線！負鼠幫他開了一條路，直接通到牢房！|Ha ha ha! In a neat line! That possum built him a road, straight to jail!
g|nervous|他人真的太好了。我好想進去把他拉出來。|He's just too nice. I want to go in and get him out.
@mizan
g|happy|可樂果掉成一條線。那條線把他和國王連起來了。|The nuts made a line. And the line joins him to the king.
g|idle|本來他們兩個，中間什麼都沒有。|Before that, there was nothing between them at all.
@chandani
g|sad|負鼠不是故意的！牠抱太多了！|The possum didn't mean it! It was carrying too many!
g|nervous|牢裡好暗喔……還好有蛇陪他……|It's so dark in there… At least he's got the snake…
@shirin
g|nervous|贓物！在門口！還排好了！這個案子沒救了！|Stolen goods! On the doorstep! In a line! It's hopeless!
g|idle|他應該去保險的。|He really ought to have taken out insurance.

# 4
s|palace-hall-dusk
a|surprised|那天晚上，蛇爬進王宮，咬了國王的小兒子一口。|That night the snake slid into the palace, and bit the king's little son.
a|nervous|王子躺在床上，全身發燙。全城的醫生都來了，沒有人有辦法。|The prince lay in bed, burning hot. Every doctor in the city came, and there was nothing any of them could do.
a|sad|國王坐在床邊，握著他的手，一整夜都沒有放開。|The king sat by the bed, holding his hand. He didn't let go of it all night.
s|prison-dusk
a|idle|蛇又爬回牢裡，嘴裡咬著一樣東西，放在那個人腳邊。|The snake slid back into the jail. She had something in her mouth, and she laid it at the man's feet.
a|sad|我總會想到那個孩子。他什麼都沒有做，只是在睡覺。|I always think of the child. He hadn't done anything. He was only sleeping.
q|蛇帶了什麼來？|What did the snake bring?
o|牢房的鑰匙|The key to his cell
a|happy|鑰匙！打開門就能跑了。可是跑掉的人，一輩子都是小偷。|The key! He could've run away. But then he'd have been a thief for the rest of his life.
a|surprised|牠帶的是能治好王子的藥草。他救了王子，國王才會放他走。|She'd brought a herb to cure the prince. If the man saved him, the king would let him go.
o|能治好王子的藥草|A herb to cure the prince
a|surprised|藥草，對了！蛇說：「跟他們說，你會治。」|A herb is right! "Tell them that you can cure him," said the snake.
o|兩隻老鼠，還給他|Two rats, to pay him back
a|happy|還他老鼠！好有禮貌。可是這次，牠帶的是更有用的。|Two rats! How polite. But this time she'd brought something more useful.
a|surprised|牠帶的是能治好王子的藥草。他救了王子，國王才會放他走。|She'd brought a herb to cure the prince. If the man saved him, the king would let him go.
q|end
@nadir
g|surprised|等一下，牠先咬人，再回來幫忙？！那是牠自己做出來的問題！|Wait, first she bites somebody, and then she comes to help?! She made that problem herself!
g|angry|這個不能算報恩！……可以算嗎？|That can't count as a thank-you! …Can it?
@ahd
g|angry|咬小孩。不可以。|She bit a child. That's not allowed.
g|angry|不管後面怎麼樣，這個都不可以。|I don't care what comes after. It's not allowed.
@vellamo
g|nervous|我本來在笑的，現在笑不出來了……|I was laughing, and now I can't…
g|idle|這條蛇很會算。太會算了，我有一點怕牠。|That snake's good at planning. She's too good. She frightens me a bit.
@mizan
g|sad|前面兩隻，只弄到他自己。這一隻，弄到別人了。|The first two only hurt him. This one's hurt somebody else.
g|idle|線又多了一條。連到一個睡覺的小孩。|There's another line now. It goes to a child in his bed.
@chandani
g|surprised|咬、咬王子？！不可以咬小朋友！！|She b-bit the prince?! You mustn't bite children!!
g|sad|那個爸爸一整夜都沒有放手……|And his dad held his hand all night…
@shirin
g|sad|不要啦……小王子怎麼辦……|Oh no… The poor little prince…
g|idle|國王那時候，一定什麼都願意給。蛇就是在等這個。|A king in that state would give anything. That's just what she's waiting for.
@then
r
a|idle|那個人握著藥草，對守衛喊：「我會治！讓我試試看！」|He held up the herb, and shouted to the guard. "I can cure him! Let me try!"

# 5
s|palace-hall
a|nervous|國王看著這個小偷。國王說：「治好了，我什麼都給你。」|The king looked at the thief. "Cure him," he said, "and you can have anything."
a|idle|那個人把藥草嚼碎，敷在傷口上。大家都不敢出聲。|The man chewed the herb, and laid it on the bite. Nobody made a sound.
a|happy|天亮的時候，王子睜開眼睛，說：「爸爸，我肚子餓。」|At dawn the prince opened his eyes. "Father," he said, "I'm hungry."
a|happy|那個人聽了就笑了。這句話，他最懂。|The man laughed when he heard that. He knew all about it.
s|palace-court
a|surprised|國王把整座城分成兩半，一半送給他。|The king divided the city in two, and gave him half.
a|happy|他從牢裡出來，就變成全城第二有錢的人。|He'd walked out of jail the second richest man there.
a|happy|搬進新家那天，有人敲門。門口站著鹿、負鼠，還有蛇。|The day he moved into his new house, somebody knocked. There stood the deer, and the possum, and the snake.
a|happy|三隻一起說：「看吧！是我讓你變有錢的！」|"You see?" they all said together. "I made you rich!"
a|angry|說完，三隻互相看了一眼，就吵起來了。|Then they looked at one another. And the argument began.
q|你先不用選邊。你覺得那個人現在在想什麼？|You needn't take sides yet. What do you think the man's thinking?
o|「原來你們沒有騙我」|"So you weren't lying to me"
a|happy|原來沒有騙他。對，三個約定，全部都是真的。|They weren't lying. No. All three promises came true.
o|「你們可以不要再來嗎」|"Would you please go away"
a|happy|不要再來！他可能真的有一點這樣想。可是他還是開門了。|Go away! I expect he did, a little. But he let them in.
o|「你們吃過飯了嗎」|"Have you eaten"
a|surprised|「吃過飯了嗎」……我也覺得，他會說這一句。|"Have you eaten…" I think that's what he'd say, too.
q|end
r
@nadir
g|surprised|三個都成真了！我以為都是騙人的！|They all came true! I thought they were all lies!
g|happy|順序不能換！少一個都不行！啊，那要怎麼選！|And you can't change the order! Or leave one out! Oh, then how do you choose!
@ahd
g|idle|孩子好了。我可以聽下去了。|The child's all right. I can go on listening.
g|headache|不過三隻都來要功勞，臉皮很厚。|All three of them, coming to claim the credit. What cheek.
@vellamo
g|happy|哈哈！三個來領獎的！我看多了！|Ha! Three of them, here for the prize! I've seen it so many times!
g|happy|生意虧的時候沒有人說是自己，賺了就全部站出來！|When a deal goes wrong, it's nobody. When it goes right, they all step forward!
@mizan
g|happy|三條線，最後到同一個門口。|Three lines, and they all end at the same door.
g|idle|從後面往前看，才看得出是一條路。|You have to look back from the end to see that it was a road.
@chandani
g|happy|王子醒了！他肚子餓！太好了！！|The prince woke up! He's hungry! Hooray!!
g|happy|三隻都來他家了！要不要一起吃飯？|And all three came to his house! Are they staying for dinner?
@shirin
g|surprised|半座城！！從坐牢到半座城，只要一個晚上！！|Half a city!! From jail to half a city, in one night!!
g|happy|好，現在開始算分紅！我筆準備好了！|Right, let's work out the shares! I've got my pen!

# fork
a|happy|故事到這裡就停了。那裡的人說完，就換聽的人開始吵。|And that's where the story stops. The people who tell it leave the rest to whoever's listening.
a|idle|是誰讓他變有錢的？你站在誰那一邊？|Who made him rich? Whose side are you on?
a|happy|你選一隻，我替牠說話。|Choose one, and I'll speak for them.

# end deer
s|farmland
a|idle|鹿往前站了一步。牠說：「你記不記得，你以前住在哪裡？」|The deer stepped forward. "Do you remember where you used to live?" she said.
a|idle|鹿說：「那裡只有石頭跟樹。你再放一百個陷阱，也不會變有錢。」|"There was nothing there but rocks and trees," she said. "You could have set a hundred traps, and never got rich."
a|happy|鹿說：「我沒有金子。我只會跑。所以我把你載到有路的地方。」|"I haven't got any gold," she said. "All I can do is run. So I took you to where there were roads."
a|angry|負鼠說：「可是你把他丟著就走了！」|"But you just dumped him, and left!" said the possum.
a|sad|鹿低下頭。牠說：「城裡的人會吃鹿。我那天，也很害怕。」|The deer hung her head. "People in cities eat deer," she said. "I was frightened, too, that day."
a|idle|那個人沒有說話。他想起來了，那天鹿一直在發抖。|The man said nothing. He'd just remembered. All that day, she'd been shaking.
@after
a|sad|他以為鹿不想管他。其實，那已經是鹿敢走的最遠的地方了。|He'd thought that she didn't care. But she'd come as far as she dared.
a|idle|三隻都在說自己。沒有一隻說：「是你先放了我。」|They all talked about themselves. Not one of them said, "You were the one who let me go."
@nadir
g|happy|我同意鹿！第一步最重要！沒有第一步，後面都是零！|I'm for the deer! The first step's the most important! Without it, all the rest is nothing!
a|idle|可是鹿沒有給他錢。|But she didn't give him any money.
g|happy|她改變了條件！同樣的人，放在不同的地方，結果就不一樣！|She changed the conditions! Same man, different place, different result!
g|idle|不過這樣說的話，連陷阱也有功勞了。沒有陷阱，就沒有鹿。|If you put it like that, though, the trap gets some credit, too. No trap, no deer.
g|surprised|……再往前，連肚子餓也有！停不下來了！|…And before that, there's being hungry! It never stops!
a|happy|這就是他們吵到半夜的原因。|That's why they argue half the night.
@ahd
g|idle|鹿在發抖，還是把他送到了。|She was shaking, and she still got him there.
a|sad|嗯。|Mm.
g|happy|那我選鹿。|Then I choose the deer.
a|surprised|你剛才還在生牠的氣。|You were angry with her before.
g|idle|我那時候不知道牠怕。|I didn't know that she was afraid.
g|idle|怕，還是做了。這個比金子重。|She was afraid, and she did it anyway. That's worth more than gold.
@vellamo
g|happy|我投鹿一票！送人出門的，功勞最大！|One vote for the deer! Whoever gets you out of the door deserves the most!
a|idle|因為你也是這樣開始的？|Because that's how you started?
g|idle|嗯。船把我丟在港口的那次，我在岸上罵了一整天。|Mm. When that ship left me behind, I stood on the shore and swore all day.
g|happy|結果就在那個港口，我遇到第一個大客戶！|And it was in that very port that I met my first big customer!
a|surprised|那你還氣那個船長嗎？|Are you still angry with the captain?
g|happy|氣！可是現在只氣半天！|Yes! But only for half the day!
@mizan
g|idle|鹿只畫了一條線，從這裡到那裡。最簡單的一條。|She only drew one line, from here to there. It's the simplest one.
a|idle|可是最長。|But it's the longest.
g|happy|嗯。後面那些彎，都要先有這條才彎得出來。|Mm. None of the bends could've happened without it.
g|idle|我剛到學院的時候，也是誰都不認識。|I didn't know a soul either, when I first came to the academy.
a|idle|你那時候怎麼想？|What did you think?
g|happy|我想，這裡的屋頂好方。看久了，就認識了。|I thought, what square roofs they've got. After a while, I knew them all.
@chandani
g|sad|鹿在發抖……牠好怕，還是載他去……|She was shaking… She was so scared, and she still took him…
a|sad|嗯。|Mm.
g|happy|我選鹿！！牠最勇敢！！|I choose the deer!! She's the bravest!!
g|idle|可是負鼠跟蛇會不會難過？|But will the others be sad?
a|idle|那你要怎麼跟牠們說？|What would you tell them?
g|happy|我說：「第一名是鹿，第一名也是負鼠，第一名也是蛇！」|I'd say, "The deer's first! And the possum's first, too! And so is the snake!"
@shirin
g|idle|鹿這個，叫做「介紹人」。沒有出錢，可是帶到對的地方。|What the deer did is an introduction. She didn't put up any money, but she took him to the right place.
a|idle|介紹人可以拿多少？|How much does that earn?
g|happy|百分之五！不能再多了！|Five per cent! And not a penny more!
a|surprised|好少喔。|That isn't much.
g|surprised|半座城的百分之五耶！！很多了！！|Five per cent of half a city!! That's a lot!!
g|happy|而且我會送牠一張地圖，上面標好哪裡沒有人吃鹿！|And I'd give her a map, with all the places marked where nobody eats deer!

# end possum
s|market-stall
a|idle|負鼠跳到桌子上。牠說：「我知道你們都覺得我最笨。」|The possum jumped up on the table. "I know you all think I'm the stupid one," it said.
a|idle|負鼠說：「可是你們想想，國王以前認識他嗎？」|"But think about it," it said. "Had the king ever heard of him?"
a|idle|負鼠說：「他在牆邊種木薯，種一輩子，國王也不會看他一眼。」|"He could have planted cassava by that wall all his life," it said, "and the king would never have looked at him."
a|happy|負鼠說：「我用可樂果，從王宮鋪了一條路，一直鋪到他家！」|"I laid a road of kola nuts," it said, "all the way from the palace to his door!"
a|angry|蛇說：「你那是掉的。」|"You dropped them," said the snake.
a|nervous|負鼠安靜了一下。牠說：「……對。我是真的想給他。我抱不動。」|The possum was quiet for a moment. "…Yes," it said. "I really did want him to have them. I couldn't carry them all."
@after
a|sad|負鼠是三隻裡面，唯一真的拿了東西給他的。雖然是偷來的。|The possum was the only one who actually brought him something. Even if it was stolen.
a|sad|他在牢裡的時候，負鼠一定躲在哪裡，好後悔。書上沒有寫。|I think that while he was in jail, the possum was hiding somewhere, feeling dreadful. The book doesn't say.
@nadir
g|idle|負鼠是唯一失敗的。鹿跟蛇都照計畫，只有牠是意外。|The possum's the only one who failed. The deer and the snake did what they'd planned. That was an accident.
a|idle|意外也算功勞嗎？|Does an accident count?
g|happy|算！好多發現都是意外！只是要有人看出來！|Yes! Lots of discoveries are accidents! Somebody's just got to notice!
g|nervous|我上個月把墨水打翻，結果看到紙上有以前的字！|I spilled my ink last month, and some old writing showed up on the paper!
a|surprised|……那是我的紙嗎？|…Was that my paper?
g|nervous|……負鼠加油！我選負鼠！|…Come on, possum! I choose the possum!
@ahd
g|headache|牠偷東西。|It stole.
a|idle|嗯。你不選牠？|Mm. So you won't choose it?
g|idle|偷了，還害別人坐牢。不選。|It stole, and somebody else went to jail. No.
g|idle|……可是牠說「我抱不動」的時候，我有一點難過。|…But when it said, "I couldn't carry them all," I felt a bit sad.
a|sad|我也是。|So did I.
g|idle|牠應該去告訴士兵是牠拿的。那我就選牠。|It should've gone to the soldiers, and said, "It was me." Then I'd choose it.
@vellamo
g|happy|負鼠！我投負鼠！這叫打廣告！|The possum! I vote for the possum! That's advertising!
a|surprised|廣告？|Advertising?
g|happy|全城都在講可樂果的事！一個晚上，大家都認識他了！|The whole city's saying, "Somebody stole the king's kola nuts!" In one night, everyone knows who he is!
g|idle|名聲這種東西，好的壞的都好，就怕沒有。|With a reputation, good or bad will do. The worst thing's not to have one.
a|nervous|你在商會也是這樣教學徒的？|Is that what you teach your apprentices?
g|nervous|……我教的是好的那種！九十分！|…I teach them the good sort! Ninety!
@mizan
g|happy|掉成一條線的可樂果。我最喜歡這個畫面。|A line of kola nuts. That's my favourite picture in it.
a|happy|你想畫嗎？|Would you like to draw it?
g|idle|嗯。從大門到小門，中間一點一點的。|Mm. From a big door to a little one, dot, dot, dot.
g|idle|負鼠不知道自己在畫線。牠只看到前面那一顆又掉了。|It didn't know that it was drawing a line. It only knew that it had dropped another one.
a|sad|……好像我們平常的日子。|…That's rather like most days.
g|happy|嗯。回頭看才會變成形狀。|Mm. It's only a shape when you look back.
@chandani
g|happy|我選負鼠！！牠真的有拿東西給他！！|I choose the possum!! It really did bring him something!!
a|happy|雖然害他坐牢。|Even though he went to jail.
g|nervous|不是故意的嘛！小黑也是！要送我花，把整個花盆都咬來！|It didn't mean to! Blackie's the same! He wanted to give me a flower, and he brought the whole pot!
a|surprised|後來呢？|What did you do?
g|happy|我去還花盆，跟人家說對不起，然後抱了小黑！|I took the pot back, and said sorry, and then I hugged Blackie!
g|idle|因為他是想送我花啊。|Because he'd wanted to give me a flower.
@shirin
g|idle|負鼠這個，叫做「好心辦壞事」。錢莊最怕這種同事。|The possum means well and makes a mess. Those are the people we dread at the bank.
a|happy|你們那裡有嗎？|Have you got one?
g|happy|有！他幫大家「整理」信，全部照顏色排！是誰的都不管！|We have! He tidied up everybody's letters, by colour! Never mind who they were for!
g|idle|可是有個老伯伯拿錯信，認識了隔壁的老太太。上個月結婚了。|But one old man got the wrong letter, and that's how he met the lady next door. They were married last month.
a|surprised|……真的？|…Really?
g|happy|真的！所以我現在有一點想投負鼠！|Really! So I'm rather tempted to vote for the possum!

# end snake
s|palace-hall
a|idle|蛇慢慢抬起頭。牠說：「鹿帶他來，負鼠害他坐牢。然後呢？」|The snake raised her head. "The deer brought him here," she said. "The possum got him jailed. And then?"
a|idle|蛇說：「最後給他半座城的，是國王。讓國王點頭的，是我。」|"It was the king who gave him half the city," she said. "And I was the one who made the king say yes."
a|angry|鹿說：「你咬了一個孩子！」|"You bit a child!" said the deer.
a|idle|蛇說：「我咬得很小口。藥草，我去之前就找好了。」|"It was a very small bite," said the snake. "And I'd found the herb before I went."
a|sad|那個人說：「可是那一整夜，他爸爸不知道。」|"But all that night," said the man, "his father didn't know that."
a|idle|蛇沒有說話。過了一會兒，牠把頭放低了。|The snake didn't answer. After a while, she lowered her head.
@after
a|sad|蛇每一步都想好了。只有一件事沒算進去，就是別人會害怕。|The snake had planned every step. There was only one thing she left out: how frightened people would be.
a|idle|那天晚上，那個人已經懂得治病了。我想，他後來也去治了別人。|And now the man knew how to cure a snakebite. I think he must have gone on to cure other people.
@nadir
g|idle|只看結果的話，是蛇。牠的效率最高。|If you only look at the results, it's the snake. She was the most efficient.
a|idle|你選牠嗎？|So do you choose her?
g|nervous|……我本來要選。可是我想到，如果是你那樣發燒一整個晚上……|…I was going to. But then I thought, what if it were you, burning up like that all night…
a|sad|Nadir。|Nadir.
g|angry|算出來是對的，也不可以這樣！|Even if the sums come out right, you can't do that!
g|happy|所以我不選！我把我的一二三都劃掉了！|So I don't choose her! I've crossed out all my reasons!
@ahd
g|angry|不選蛇。|Not the snake.
a|idle|可是是牠救了他出來。|But she was the one who got him out.
g|angry|拿小孩去換的。|By using a child.
a|idle|她說她有先準備藥。|She says that she had the herb ready.
g|headache|那也一樣。有藥，不代表可以先咬。|It makes no difference. Having the cure doesn't mean that you can bite.
g|idle|……不過牠最後低頭了。這個我有看到。|…She did lower her head, though, at the end. I noticed that.
@vellamo
g|idle|這條蛇，是最厲害的生意人。先讓你缺，再賣給你。|She's the sharpest businesswoman of them all. First she makes you need it, and then she sells it to you.
a|nervous|你好像不是在誇牠。|You don't sound as if you're praising her.
g|angry|不是！這種生意我不做！商會也不准做！|I'm not! I don't do business like that! It's against the guild's rules!
g|idle|可是我得承認，三隻裡面，只有牠想好了結局才出手。|But I must admit that she's the only one of the three who knew the ending before she started.
a|idle|那幾分？|So how many points?
g|happy|聰明一百，良心二十！平均六十！及格而已！|A hundred for brains, and twenty for heart! Sixty on average! She only just passes!
@mizan
g|idle|蛇知道每一條線會到哪裡。|The snake knew where every line would go.
a|idle|嗯。只有牠知道。|Mm. She was the only one.
g|sad|所以她是一個人在怕。別人不知道，她也沒有說。|So she was all alone with it. Nobody else knew, and she never told them.
a|surprised|……你覺得蛇也怕？|…Do you think that she was afraid?
g|idle|萬一藥草沒有用呢。我想，牠那天晚上也沒有睡。|What if the herb hadn't worked? I don't think she slept that night, either.
g|idle|我不知道要不要選牠。我想先坐一下。|I don't know if I'd choose her. I'd like to sit for a while first.
@chandani
g|nervous|我最喜歡動物了……可是咬小朋友，不行……|I love animals the best… But biting a child… No…
a|sad|你好難選。|It's hard for you, isn't it?
g|sad|蛇是想幫忙。可是王子好痛。兩個都是真的。|The snake wanted to help. But it hurt the prince. They're both true.
a|surprised|嗯。兩個都是真的。|Mm. They're both true.
g|happy|那叫蛇去跟王子說對不起！然後讓王子摸牠！|Then the snake should go and say sorry to the prince! And let him pat her!
g|idle|被摸過，就不會再咬了。小驢子都是這樣。|Once you've been patted, you don't bite any more. That's how it is with donkeys.
@shirin
g|angry|不行！我不接受！害人家爸爸哭了一整夜！|No! I won't have it! She made that poor father cry all night!
a|idle|可是最賺錢的，是蛇這一步。|But hers was the step that made the money.
g|idle|我知道。我算得出來。所以才氣。|I know. I can do the sums. That's why I'm cross.
g|idle|來借錢的人，家裡有人生病的時候，多少利息都會答應。|When there's somebody ill at home, people will agree to any interest at all.
a|sad|那你們怎麼辦？|So what do you do?
g|happy|那種單子我都壓著，隔天再辦！主管問，我就說墨水沒有乾！|I hold on to those papers till the next day! If the boss asks, I tell him the ink's still wet!
`
});
