/* 〈國王與屍鬼〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js */
TEA.stories.push({
  id: 'king-corpse',
  title: '國王與屍鬼|The King and the Corpse',
  blurb: '國王揹著一具愛說故事的屍體。答對謎題，它就飛走。知道答案卻不說，頭就會裂開。|A king carries a corpse that loves to tell stories. If he solves its riddle, it flies away. If he knows the answer and keeps quiet, his head will burst.',
  region: 'southasia', place: '印度與西藏|India and Tibet',
  origin: '印度的故事集，叫《屍鬼二十五則》。故事本身有多老，已經沒有人知道。現在看得到的早期文字版本，收在十一世紀的《故事海》裡。每一則的最後，屍鬼都會問國王一個問題。|An Indian collection known as the Twenty-Five Tales of the Vetala. Nobody knows how old the stories are. One of the earliest versions we have is in the eleventh-century Ocean of Story. At the end of each tale, the corpse-spirit asks the king a question.',
  history: '故事翻過雪山，傳到西藏和蒙古。那裡的版本拿掉了謎題，只剩一條規矩：揹屍體的人不可以說話。裡面的小故事，也大多換成了當地自己的。印度南方的塔米爾版本，則多說了屍鬼自己的來歷。|The tales crossed the snow mountains to Tibet and Mongolia. There the riddles were dropped, and only one rule was left: whoever carries the corpse must not speak. Most of the stories it tells were changed for local ones, too. The Tamil version, from the south of India, adds an account of how the spirit came to be there.',
  parts: ['十年的果子', '樹上的屍體', '三個人', '接反的頭', '第二十四次'],
  endings: [
    { id: 'bow', title: '請你先示範|After You', hint: '印度的說法：屍鬼告訴國王一件事。|As told in India: the corpse lets the king in on something.', source: '印度十一世紀的《故事海》|the Ocean of Story, from eleventh-century India' },
    { id: 'and-then', title: '後來呢|And Then?', hint: '西藏的說法：這一次不用回答，只要不說話。|As told in Tibet: no riddles this time. He only has to keep quiet.', source: '西藏的《屍語故事》|the Tibetan Tales of the Golden Corpse' },
    { id: 'teller', title: '第一個說出去的人|The One Who Told', hint: '印度南方的說法：屍鬼以前是誰。|As told in the south of India: who the corpse used to be.', source: '印度南方的塔米爾版本|the Tamil version, from the south of India' }
  ],
  script: `
# open
a|idle|今天的故事裡，還有好多故事。說故事的不是我，是一具屍體。|There are lots of stories inside today's story. It isn't me who tells them. It's a corpse.
a|nervous|它每說完一個，就會問一個問題。你們也可以答答看。|Each time it finishes one, it asks a question. You can try answering, too.
@nadir
g|happy|有題目！我喜歡有題目的！|There are questions! I like it when there are questions!
a|idle|題目有點奇怪喔。|They're rather odd ones.
g|happy|越奇怪越好！|The odder the better!
@ahd
g|idle|答錯了會怎麼樣？|What happens if you get it wrong?
a|idle|答錯沒有事。答對了才麻煩。|Nothing. It's when you get it right that there's trouble.
g|surprised|……答對了才麻煩？|…When you get it right?
@vellamo
g|happy|屍體說故事？！還有人跟你搶工作啊！|A corpse telling stories?! Somebody's after your job!
a|happy|它說得比我好。|It's better than I am.
g|happy|我聽完再打分數！|I'll be the judge of that!
@mizan
g|idle|故事裡面有故事。要畫好幾個框。|Stories inside a story. I'll need several frames.
a|idle|最外面的是一個國王。|The outside one's a king.
g|happy|那框要畫粗一點。|Then I'll draw that one thicker.
@chandani
g|nervous|屍、屍體？！它會動嗎？！|A c-corpse?! Does it move?!
a|idle|會說話。還會飛。|It talks. And it flies.
g|nervous|……我今天坐靠門的位置。|…I'll sit by the door today.
@shirin
g|happy|猜謎！答對有獎品嗎？|Riddles! Is there a prize?
a|nervous|答對了，要再走一趟。|If you win, you have to walk all the way back.
g|angry|那算什麼獎品！|What sort of prize is that!

# recap
a|idle|前面你還記得吧。我說快一點。|You remember the first part, I think. I'll be quick.
s|forest-dusk|wind
a|idle|有個修行的人送了國王十年的果子，請他半夜去揹一具屍體。|A holy man brought a king fruit for ten years, and then asked him to fetch a corpse by night.
a|idle|屍體裡住著一個愛說故事的鬼。每說完一個，就問一個問題。|A spirit lived in the corpse, and it loved telling stories. After each one, it asked a question.
a|idle|國王知道卻不說，頭會裂開。他一開口，屍鬼就飛回樹上。|If the king knew and kept quiet, his head would burst. If he spoke, it flew back to its tree.
a|idle|國王答了二十幾題，來回走了二十幾趟。|He answered more than twenty riddles, and walked there and back more than twenty times.
a|idle|最後一題，他想了好久。這一次，他沒有說話。|Then came the last one. He thought about it for a long time. And this time, he said nothing.
@nadir
g|idle|最後那一題，我做了一張表。兩個孩子有四種叫法。|I made a table for that last one. There are four different things those children could call each other.
g|happy|我現在知道答案了。所以不可以由我去揹！|Now I know the answer. So I'd better not be the one to carry it!
@ahd
g|idle|頭接反的那一題，我還是選頭。|The one with the heads. I still say it's the head.
g|happy|國王也這樣說。說吧。|So did the king. Go on.
@vellamo
g|happy|我把那三個人的故事，拿去問我們全商會！|I tried the one about the three men on our whole guild!
g|nervous|吵到晚上都沒有人吃飯。你快說！|They argued so long that nobody had any dinner. Do go on!
@mizan
g|happy|我也倒過來掛了一下。看到的字都是反的。|I tried hanging upside down for a bit. All the writing was the wrong way up.
g|nervous|後來下不來了。說吧。|Then I couldn't get down. Go on.
@chandani
g|nervous|我今天還是坐門邊……|I'm still sitting by the door…
g|happy|可是我有把耳朵打開！說吧！|But my ears are open! Go on!
@shirin
g|idle|那個送果子的人，我後來越想越不對勁。|The more I think about that man with the fruit, the less I like him.
g|angry|送十年的禮，一定不是只要一具屍體！快說！|Nobody gives presents for ten years just to get a corpse! Go on!

# 1
s|palace-court
a|idle|印度有個國王，又勇敢，又守信用。|There was a king in India who was brave, and always kept his word.
a|idle|有個修行的人每天來送他一顆果子，什麼都不說就走了。|Every day a holy man came and gave him a piece of fruit, and went away without a word.
a|idle|他送了整整十年。國王都叫人把果子收到倉庫裡。|He did it for ten whole years. The king always had the fruit put away in his storehouse.
a|happy|有一天，一隻猴子搶走果子，咬開來。裡面掉出一顆寶石。|One day a monkey snatched the fruit and bit into it. Out fell a jewel.
a|surprised|國王趕快去倉庫看。果子早就爛光了，地上全都是寶石。|The king hurried to his storehouse. The fruit had long since rotted away, and the floor was covered in jewels.
a|idle|國王問：「你想要什麼？」那個人說：「請你幫我一個忙。」|"What do you want?" asked the king. "I'd like you to help me with something," said the man.
a|idle|他說：「墓地的樹上，掛著一具屍體。今天晚上，請你揹來給我。」|"There's a corpse hanging from a tree in the burning ground," he said. "Bring it to me tonight."
@nadir
g|surprised|每一顆都有寶石？！他是怎麼放進去的？！|There was a jewel in every one?! How did he get them in?!
g|idle|應該是開花的時候就放了。那要從樹還小的時候開始準備。|He must have put them in while it was still in flower. He'd have had to plan it from when the tree was small.
@ahd
g|headache|收了人家十年的東西，才問他想要什麼。|He took the man's gifts for ten years, and only then asked what he wanted.
g|idle|到了這時候，就很難說不要了。|By then, it's very hard to say no.
a|sad|嗯。那個人大概就是在等這個。|Mm. I think that's what the man was waiting for.
@vellamo
g|surprised|送十年！就為了說這一句話！|Ten years of presents! All so he could say that one thing!
g|nervous|這種客人最可怕。什麼都不要的，後面一定要一個大的。|That's the scariest kind of customer. When they don't want anything, they're about to want something big.
@mizan
g|idle|軟的都不見了，只剩下硬的。|All the soft part's gone. Only the hard part's left.
g|happy|倉庫的門打開的時候，應該會很亮。|It must have been very bright when he opened the storehouse door.
@chandani
g|happy|是猴子發現的！我就說猴子最聰明！|The monkey found out! I told you monkeys are clever!
g|sad|可是十年的果子都放到爛掉……好可惜。驢子都很愛吃。|But ten years of fruit, all gone rotten… What a waste. Donkeys love fruit.
@shirin
g|surprised|滿地的寶石，十年都沒有人發現？！|A whole floor of jewels, and nobody noticed for ten years?!
g|angry|你們的倉庫都不盤點的嗎！|Doesn't anyone ever check that storehouse?!

# 2
s|forest-dusk|wind
a|idle|半夜，國王一個人走進墓地，找到了那棵樹。|At midnight the king walked alone into the burning ground, and found the tree.
a|idle|樹上真的掛著一具屍體，頭下腳上。|There really was a corpse hanging there, head down.
a|idle|他割斷繩子，把屍體扛到肩膀上。屍體忽然笑了。|He cut the rope and put it over his shoulder. And the corpse laughed.
a|idle|有個鬼住在裡面。那裡的人叫它維塔拉。我就叫它屍鬼。|A spirit was living in it. They call it a vetala there. I'll just call it the corpse.
a|idle|屍鬼說：「路好長。我說故事給你聽，說完會問你一個問題。」|"It's a long way," said the corpse. "I'll tell you a story, and then I'll ask you a question."
a|nervous|它又說：「你知道答案卻不說，你的頭就會裂開。」|"If you know the answer and don't tell me," it added, "your head will burst."
a|idle|可是國王一開口，它就會飛回樹上去。|But if the king said a word, it would fly back to its tree.
@nadir
g|idle|知道不說，頭會裂。說了，它就飛走。|If he knows and won't say, his head bursts. If he says, it flies off.
g|happy|那只有一個辦法！真的不知道就可以了！|Then there's only one way! He has to really not know!
a|surprised|……你先不要往下說。|…Don't say any more just yet.
@ahd
g|idle|他答應了要揹回去。|He promised to bring it.
g|happy|那飛走幾次，他就會回來揹幾次。這種人我知道。|Then however many times it flies off, he'll go back for it. I know that sort of person.
@vellamo
g|happy|愛說故事的屍體！說完還要考試！我喜歡它！|A corpse that loves telling stories! And then there's an exam! I like it!
g|happy|這個角色比國王有趣多了！加分！|It's much more fun than the king! Extra points!
@mizan
g|idle|它頭朝下，看到的東西都是倒過來的。|It hangs head down, so everything it sees is the other way up.
g|happy|所以它問的問題，應該也要倒過來想。|So I expect you have to turn its questions over as well.
@chandani
g|nervous|它、它在他肩膀上？！那嘴巴不就在耳朵旁邊？！|It's on his sh-shoulder?! Then its mouth's right by his ear?!
a|nervous|嗯……應該是。|Mm… I suppose it is.
g|nervous|（用兩隻手蓋住自己的耳朵）|(putting both hands over her ears)
@shirin
g|idle|說也不行，不說也不行。|He mustn't answer, and he mustn't not answer.
g|angry|這是什麼合約！誰寫的！叫他出來！|What sort of contract is this?! Who wrote it?! Get them out here!

# 3
s|private-courtyard
a|idle|第一個故事。三個年輕人都喜歡同一個女孩。女孩忽然病死了。|The first story. Three young men loved the same girl. Suddenly she fell ill and died.
a|idle|第一個人搬去墓地，每天睡在她的骨灰旁邊。|The first man moved to the burning ground, and slept beside her ashes every night.
a|idle|第二個人帶著她的骨頭，走了好遠的路，送到聖河裡。|The second took her bones on a long, long journey, to the holy river.
a|idle|第三個人到處流浪，學到了咒語。他回來，讓她活了過來。|The third wandered far and wide, and learned a spell. He came back, and brought her to life again.
a|idle|屍鬼問：「她應該是誰的太太？」|"Whose wife should she be?" asked the corpse.
q|換成你，你會怎麼回答？|What would you say?
o|救活她的那個人|The one who brought her back
a|surprised|沒有他，她就不會醒來。很有道理！可是國王說：「給她生命的人，像爸爸。」|She'd never have woken without him. That makes sense! But the king said, "He gave her life. That's like a father."
a|idle|國王說：「送骨頭的，像兒子。一直陪著她的那個，才是丈夫。」|"The one who took her bones is like a son," he said. "Her husband's the one who stayed."
o|送骨頭的那個人|The one who carried her bones
a|surprised|他走了那麼遠的路！可是國王說：「送骨頭去聖河，是兒子做的事。」|He'd come such a long way! But the king said, "Taking bones to the holy river is what a son does."
a|idle|國王說：「救活她的，像爸爸。一直陪著她的那個，才是丈夫。」|"The one who gave her life is like a father," he said. "Her husband's the one who stayed."
o|睡在骨灰旁邊的那個人|The one who slept by her ashes
a|happy|你跟國王一樣！他也說：「一直陪著她的那個，才是丈夫。」|You and the king agree! "Her husband's the one who stayed," he said.
a|idle|國王說：「救活她的，像爸爸。送骨頭的，像兒子。」|"The one who gave her life is like a father," he said. "The one who took her bones is like a son."
q|end
r
a|happy|國王一說完，肩膀忽然輕了。屍鬼大笑一聲，飛回樹上去了。|The moment he'd said it, his shoulder felt light. The corpse gave a shout of laughter, and flew back to its tree.
a|sad|如果是我寫，屍鬼會問她自己。她都已經活過來，站在那裡了。|If I were writing it, the corpse would ask her. There she was, alive again, standing right there.
@nadir
g|happy|我選第三個！他學會了別人都不會的東西！|I pick the third one! He learned something nobody else could do!
a|idle|國王說他像爸爸。|The king said he's like a father.
g|surprised|……所以學會東西的人，只能當爸爸嗎？|…So if you learn things, you can only be the father?
@ahd
g|idle|我選第二個。他走得最遠。|I'd pick the second. He walked the farthest.
g|sad|而且他回來的時候，大家都在看別人。|And by the time he got back, everyone was looking at somebody else.
@vellamo
g|angry|國王你為什麼要回答！不要理它啊！|Why did you answer it, King?! Just ignore it!
a|nervous|不回答，頭會裂開。|His head would burst.
g|nervous|啊，對……那我選第一個。他哪裡都沒有去。換成我，我做不到。|Oh, yes… Well, I pick the first one. He never went anywhere. I couldn't have done that.
@mizan
g|idle|一個人有灰，一個人有骨頭，一個人有咒語。|One had the ashes, and one had the bones, and one had the spell.
g|happy|三塊都在，她才會回來。少一個人都不行。|It took all three pieces to bring her back. Take one away and it won't work.
@chandani
g|nervous|她一醒來，就有三個男生圍著她？！一定會嚇死！|She wakes up, and there are three men standing round her?! She must have been scared to death!
g|idle|要先給她喝水，再讓她坐一下。太太的事明天再說。|They should give her some water, and let her sit down. They can talk about wives tomorrow.
@shirin
g|lovestruck|三個都好癡情！我選第一個！天天陪著她！|They're all so devoted! I pick the first one! He stayed with her every day!
g|nervous|……等一下。第三個長得怎麼樣？|…Hang on. What does the third one look like?
a|happy|屍鬼沒有說。|The corpse didn't say.
g|angry|這麼重要的事也不說清楚！|It left out something as important as that!

# 4
s|forest-dusk|wind
a|idle|國王走回去，把它揹起來。屍鬼又說了一個故事。|The king went back and picked it up. The corpse told him another story.
a|idle|有個女孩跟丈夫和哥哥出門。路上出了可怕的事，兩個男人都沒了頭。|A woman was travelling with her husband and brother. Something terrible happened, and both men lost their heads.
s|palace-hall-dusk
a|idle|她哭著求女神。女神說：「把頭接回去，他們就會活過來。」|She wept, and prayed to the goddess. "Put their heads back on," said the goddess, "and they'll live."
a|surprised|她太高興了，手忙腳亂，把兩顆頭接反了。|She was so happy that she got in a muddle. She put them on the wrong way round.
a|idle|丈夫的頭在哥哥身上，哥哥的頭在丈夫身上。|Her husband's head was on her brother's body, and her brother's was on her husband's.
a|idle|屍鬼問：「哪一個才是她的丈夫？」|"Which one is her husband?" asked the corpse.
q|哪一個是她的丈夫？|Which one is her husband?
o|有丈夫身體的那個|The one with his body
a|surprised|牽過她的是那雙手，陪她走路的是那雙腳。這樣想也沒有錯。|Those are the hands that held hers, and the feet that walked beside her. I can see why you'd say so.
a|idle|不過國王選了另一個：「有丈夫的頭的那一個。頭管著全身。」|But the king chose the other. "The one with her husband's head," he said. "The head rules the body."
o|有丈夫的頭的那個|The one with his head
a|happy|選頭！國王也是這樣說：「頭管著全身。頭是誰，他就是誰。」|The head! That's what the king said, too. "The head rules the body. He's whoever his head is."
o|兩個都算|Both of them
a|happy|兩個都算！那她以後要煮兩份飯了。可是屍鬼只收一個答案。|Both! She'd have to cook twice as much dinner. But the corpse would only take one answer.
a|idle|國王說：「有丈夫的頭的那一個。頭管著全身。」|"The one with her husband's head," said the king. "The head rules the body."
q|end
r
a|happy|他又答出來了。肩膀一輕，屍鬼又飛走了。|He'd done it again. His shoulder felt light, and off flew the corpse.
a|sad|我總會想那個哥哥。他醒來低頭一看，那是別人的手。|I always think about the brother. He woke up and looked down, and they were someone else's hands.
@nadir
g|happy|國王說得對！記得事情的是頭！|The king's right! It's your head that remembers things!
g|nervous|……可是我寫字的時候，手自己就會寫。那手應該也記得一點。|…But when I write, my hand does it by itself. So hands must remember a bit as well.
@ahd
g|idle|我也選頭。|I say the head, too.
a|surprised|你答得好快。|That was quick.
g|idle|答應要跟她在一起的，是嘴巴說的。嘴巴在頭上。|He promised to be with her. He said it with his mouth. And that's on his head.
@vellamo
g|surprised|接反了？！這種時候可以接反嗎？！|The wrong way round?! At a time like that?!
g|nervous|不過我懂……我太高興的時候，鞋子也會穿反。|I do understand, though… When I'm too happy, I put my shoes on the wrong feet.
@mizan
g|happy|剛好交換。兩個人都是一半一半。|It's an exact swap. They're both half and half.
g|idle|為什麼一定要選一個？兩個半個，加起來也是一個。|Why must she choose? Two halves make one.
@chandani
g|idle|讓他們都抱她一下，就知道了！|They should both give her a hug! Then she'd know!
g|happy|驢子都是這樣認的！用聞的！|That's how donkeys do it! They sniff!
a|happy|那聞到的，是身體。|But it's the body you'd be sniffing.
g|surprised|啊！……那怎麼辦？！|Oh! …Then what do we do?!
@shirin
g|surprised|臉是丈夫的，身體是哥哥的？！|Her husband's face on her brother's body?!
g|nervous|不行不行不行。我不要想像這個。下一題！|No, no, no. I'm not going to picture that. Next question!

# 5
s|forest-dusk|wind
a|idle|就這樣，屍鬼說一個，國王答一個。它飛走，他就回去揹。|So it went on. The corpse told a story, and the king answered. It flew off, and he went back for it.
a|idle|來來回回，走了二十幾趟。天都快要亮了。|There and back he went, more than twenty times. It was nearly dawn.
a|idle|屍鬼說了最後一個。有一對父子，救了一對逃難的母女。|The corpse told one last story. A father and son took in a mother and daughter who'd fled from a war.
a|idle|後來兒子娶了媽媽，爸爸娶了女兒。兩邊都生了孩子。|Later on the son married the mother, and the father married the daughter. Both couples had a child.
a|happy|屍鬼問：「那兩個孩子，要怎麼叫對方？」|"What should the two children call each other?" asked the corpse.
q|兩個孩子要怎麼叫對方？|What should they call each other?
o|我不知道|I don't know
a|happy|說不知道就對了！這一題，怎麼叫都只對一半。|"I don't know" is just right! Whatever you say, it's only half the answer.
a|idle|從爸爸那邊算，一個是叔叔。從媽媽那邊算，那個叔叔又變成了外甥。|Count through the fathers, and one's the uncle. Count through the mothers, and that same uncle's the nephew.
o|一個叫叔叔，一個叫姪子|One's the uncle, one's the nephew
a|happy|對了一半！從爸爸那邊算，真的是這樣。|You're half right! If you count through the fathers, that's just how it is.
a|idle|可是從媽媽那邊再算一次，就倒過來了。叔叔變成了外甥。兩種都對。|But count again through the mothers, and it all turns round. The uncle's the nephew. And both are true.
o|叫兄弟就好|Just "brother"
a|happy|年紀差不多，真的很像兄弟！可是照輩分算，他們不是。|They're about the same age. They must have seemed like brothers! But that isn't what they are.
a|idle|從爸爸那邊算，一個是叔叔。從媽媽那邊算，那個叔叔又變成了外甥。|Count through the fathers, and one's the uncle. Count through the mothers, and that same uncle's the nephew.
q|end
r
a|idle|國王想了又想，還是不知道。這一次，他沒有說話。|The king thought and thought, and he didn't know. This time, he said nothing.
b|off
a|sad|這一句是我自己加的：風停了，屍鬼也安靜下來，好像在等他。|This line I added myself: the wind dropped, and the corpse went quiet, too, as if it was waiting for him.
@nadir
g|surprised|（在手心上畫格子）……真的耶！我算了兩次，兩種叫法都對！|(drawing a grid on his palm) …It's true! I've worked it out twice, and they're both right!
g|happy|所以國王是真的不知道！頭不會裂！我一開始就說過了！|So the king really doesn't know! His head won't burst! I said so at the start!
@ahd
g|headache|爸爸的太太的媽媽……是兒子的太太……|His father's wife's mother… is his own wife…
g|headache|……叫名字就好。|…They can just use their names.
a|happy|國王沒有想到這個。|The king never thought of that.
@vellamo
g|happy|前面都是生死大事，最後一題居然是親戚要怎麼叫！|It's been life and death all night, and the last question's about what to call your relatives!
g|nervous|不過這種真的最難。我每年過節都叫錯人。|It really is the hardest, though. I get somebody wrong every single holiday.
@mizan
g|happy|線繞一圈，回到自己身上了。|The line goes all the way round and comes back to itself.
g|idle|每個人都在上面，也都在下面。好漂亮。|Everybody's above, and everybody's below. It's beautiful.
@chandani
g|happy|叫朋友就好了啊！反正他們會一起玩！|They can just say "my friend"! They're going to play together anyway!
a|happy|……屍鬼聽到，可能會飛走。|…If the corpse heard that, it might fly away.
g|surprised|啊！我答對了嗎？！|Oh! Did I get it right?!
@shirin
g|idle|這種我會。分家產的時候最常遇到。|I can do this one. It comes up all the time with inheritances.
g|nervous|（拿出小算盤，撥了好一會兒）|(taking out a little abacus, and clicking away at it for some time)
g|angry|算不出來！叫他們兩家自己去談！|It doesn't come out! They'll have to settle it between themselves!

# fork
a|idle|國王沒有說話。屍鬼也沒有飛走。|The king said nothing. And the corpse didn't fly away.
a|idle|接下來的事，印度的書有寫。可是故事翻過雪山，規矩就變了。|The Indian book tells us what came next. But when the story crossed the snow mountains, the rules changed.
a|idle|還有一個地方，說的是屍鬼自己的事。今天說哪一種呢？|And in one place, they tell you about the corpse itself. Which shall I tell today?

# end bow
s|forest-dusk
a|idle|這是印度的書上寫的。屍鬼說：「你好有耐心。我告訴你一件事。」|This is what the Indian book says. "You're very patient," said the corpse. "I'll tell you something."
a|nervous|它說：「請你來的那個人，想殺了你，換他自己的力量。」|"The man who sent you means to kill you," it said, "and gain power for himself."
a|idle|它又說：「他會叫你趴下來拜。你就說你不會，請他先示範。」|"He'll tell you to lie down and worship," it added. "Say you don't know how. Ask him to show you."
a|idle|說完，屍鬼就從身體裡走了。國王揹著空空的屍體，回到墓地。|With that, the spirit left the body. The king carried the empty corpse back to the burning ground.
s|cave-dusk
a|idle|修行的人已經畫好圈，點好了燈。他說：「請趴下來拜。」|The holy man had drawn a circle and lit the lamps. "Lie down and worship," he said.
a|idle|國王說：「我是國王，沒有這樣拜過。請你先示範。」|"I'm a king. I've never done it," said the king. "Please show me how."
a|idle|那個人趴了下去。國王舉起劍，砍下了他的頭。|The man lay down. The king raised his sword, and cut off his head.
a|happy|屍鬼問國王想要什麼。國王說：「讓大家記得這些故事。」|The corpse asked the king what he'd like. "Let people remember these stories," he said.
@after
a|idle|大家都在說國王和屍鬼。那具屍體，原本也是一個人。|Everyone talks about the king and the spirit. But that corpse used to be a person, too.
a|sad|他整個晚上被揹來揹去，走了二十幾趟。沒有人問過他是誰。|All night long he was carried there and back, more than twenty times. Nobody asked who he was.
a|sad|如果是我寫，天亮以後，國王會再揹他最後一趟，把他好好安葬。|If I were writing it, when morning came, the king would carry him one last time, and give him a proper burial.
@nadir
g|happy|「請你先示範」！這一招好厲害！|"Please show me how"! That's brilliant!
a|happy|你也用過嗎？|Have you ever used it?
g|nervous|講師叫我上台的時候，我用過。他就真的示範了。|I tried it when my lecturer called me up to the front. So he showed us.
g|sad|然後還是輪到我。|And then it was still my turn.
a|idle|那最後一題，國王也沒有亂猜。|The king didn't guess at the last riddle, either.
g|happy|嗯！不知道，就是不知道！那個才是最難的答案！|Mm! He didn't know, so he didn't know! That's the hardest answer there is!
@ahd
g|idle|飛走二十幾次，他就回去揹二十幾次。|It flew away more than twenty times, and he went back more than twenty times.
a|idle|他答應過。|He'd promised.
g|headache|可是叫他答應的人，是要殺他的。|But the man he promised meant to kill him.
a|sad|那樣還算嗎？|Does it still count?
g|idle|東西他揹到了。答應的事做完了。砍頭是另外一件。|He brought the body. That's the promise done. The other thing's separate.
g|angry|十年的果子，沒有一句真話。這種禮物我不會收。|Ten years of fruit, and not one true word with it. I wouldn't take presents like that.
a|idle|要怎麼看得出來？|How can you tell?
g|happy|對你好的人，要什麼都會直接說。你想睡的時候，就叫我回去。|People who are good to you just say what they want. When you're sleepy, you just tell me to go home.
@vellamo
g|happy|考了他一整個晚上的，最後救了他！考官變朋友！|It quizzes him all night, and then it saves him! The examiner's become his friend!
a|idle|它是什麼時候開始喜歡國王的？|When do you think it started to like him?
g|idle|我猜是第五趟。普通人第三趟就跑了。|I'd say the fifth trip. Most people would've run off by the third.
g|sad|我有個客人，每次來都挑毛病，挑了三年。|I've got a customer who found fault with me every time he came. For three years.
g|happy|後來我生病，他送了一鍋湯來！超難喝！|Then I was ill, and he brought me a pot of soup! It was awful!
a|happy|你有告訴他嗎？|Did you tell him?
g|happy|有！我挑了三個毛病！|I did! I found three things wrong with it!
@mizan
g|idle|那個人畫了一個圈，要給國王。後來自己趴在裡面。|The man drew a circle for the king. And then he was the one lying in it.
a|sad|嗯。圈是他自己畫的。|Mm. He'd drawn it himself.
g|idle|圈不會認人。|Circles don't know who's who.
g|happy|國王走了二十幾趟，都是同一條路。那裡應該有一條溝了。|The king went the same way more than twenty times. I expect he wore a groove.
a|idle|故事也走出一條溝了。大家都還記得。|The stories have worn one, too. People still remember them.
g|happy|嗯。我們現在就在裡面。|Mm. We're in it now.
@chandani
g|surprised|屍鬼是好人？！|The corpse is nice?!
a|happy|你一直好怕它。|You've been scared of it all this time.
g|nervous|因為它一直在耳朵旁邊說話嘛……|Because it kept talking in his ear…
g|idle|可是它一個人掛在樹上，好無聊喔。好不容易有人來了。|But it was all by itself up that tree. It must have been so bored. And then somebody came.
a|surprised|……所以它才一直飛回去？|…So that's why it kept flying back?
g|happy|對啊！這樣他就會再來！小黑也會故意跑掉，要我去追牠！|Yes! Then he'd come again! Blackie runs off on purpose, too, so I'll chase him!
g|happy|（把椅子從門邊搬回來）|(moving her chair back from the door)
@shirin
g|angry|我就說吧！送十年的禮，一定有問題！|I told you! Ten years of presents! I knew there was something wrong!
g|idle|我們錢莊的規定是，客人送的東西，當天就要寫下來。|At our bank, if a customer gives you anything, you write it down that same day.
a|happy|那你送我的開心果呢？|What about the pistachios you give me?
g|nervous|……那個不用寫。那個沒有要你幫忙。|…You needn't write those down. I don't want anything for them.
a|happy|嗯。我知道。|Mm. I know.
g|lovestruck|不過國王什麼都可以要，他只要大家記得這些故事！好浪漫！|But he could've had anything, and he just wanted people to remember the stories! How romantic!

# end and-then
s|blue-lapis-mountain-window
a|idle|故事翻過雪山，到了西藏。揹屍體的變成了年輕人德覺桑布。|The story crossed the snow mountains to Tibet. There, a young man called Dechö Zangpo carries the corpse.
a|idle|他的老師說：「把它揹回來，世上就不會再有窮人。」|"Bring it back," said his teacher, "and nobody in the world will be poor again."
a|nervous|老師又說：「路上不可以說話。說一個字，它就會飛走。」|"You mustn't speak on the way," he added. "One word, and it'll fly off."
s|caravan-road-dusk
a|idle|這一次沒有謎題，不用回答。只要忍住就好。|There are no riddles this time, and nothing to answer. He only has to hold his tongue.
a|happy|可是屍體說的故事太好聽了。它說到最精彩的地方，就停下來。|But the corpse's stories were so good. And just at the best part, it would stop.
a|idle|年輕人忍不住問：「後來呢？」|"And then?" asked the young man. He couldn't help it.
a|idle|屍體說：「你說話了。」它就飛回去了。|"You spoke," said the corpse. And away it flew.
a|idle|他再去揹，再聽一個，每次都忍不住問：「後來呢？」|He went back for it, and heard another one. And every time, he couldn't help asking, "And then?"
a|idle|書上寫了二十幾個故事。寫到最後，他還在路上。|There are more than twenty stories in the book. At the end of it, he's still on the road.
@after
a|sad|他的家鄉還有人在餓肚子。大家都在等他把屍體揹回來。|People were going hungry back home. They were all waiting for him to bring it.
a|sad|沒有人告訴他們，他為什麼這麼晚還沒有回來。|Nobody ever told them why he was taking so long.
a|nervous|可是，我一定也會問：「後來呢？」換成我，也揹不回來。|But I know I'd have asked, too. "And then?" I couldn't have brought it back, either.
@nadir
g|nervous|慘了。我一定第一個就問。|Oh dear. I'd have asked at the very first one.
a|happy|你剛剛就問了兩次。|You asked twice just now.
g|happy|有辦法！把耳朵塞起來！聽不到，就不會想問！|I know! Plug your ears! If you can't hear it, you won't want to ask!
a|idle|那就聽不到故事了。|Then you wouldn't hear the stories.
g|sad|……對。那屍體說給誰聽？|…No. And who would the corpse be telling them to?
g|idle|要兩個人去。一個塞耳朵揹，一個走在旁邊聽。|You'd need two people. One to carry it, with his ears plugged, and one to walk beside him and listen.
a|happy|那你要當哪一個？|Which would you be?
g|happy|我揹！你聽完再告訴我！|I'll carry it! You can tell me the stories afterwards!
@ahd
g|headache|每次都只差一點點。|He's so close, every time.
a|idle|你忍得住嗎？|Could you hold your tongue?
g|idle|忍得住。我可以走三天不說話。|Yes. I can walk for three days without talking.
a|happy|那你一定揹得回來。|Then you'd bring it back.
g|headache|……如果是你在說故事，我就不知道了。|…If it was you telling the stories, I'm not so sure.
a|surprised|……|…
g|happy|你每次停下來，我都有想問。只是沒有問。|Whenever you stop, I want to ask. I just don't.
a|happy|下次可以問。我不會飛走。|Next time, do. I shan't fly away.
@vellamo
g|happy|停在最精彩的地方！這具屍體是天才！|It stops at the best part! That corpse is a genius!
a|happy|它就靠這個逃走的。|That's how it gets away.
g|happy|我賣東西也是！客人正要走，我就說：「不過那一箱……」|I do that when I'm selling! They're just leaving, and I say, "Of course, there's that other crate…"
a|idle|客人會回頭嗎？|Do they turn round?
g|happy|會！全部都問：「那一箱怎麼了？」|They do! They all say, "What about that other crate?"
g|sad|……可是山的那邊，還有人沒有飯吃。|…But there are people on the other side of the mountains with nothing to eat.
a|sad|嗯。|Mm.
g|idle|這個故事好壞。害我兩邊都想要。|It's a wicked story. It makes me want both.
@mizan
g|happy|這個故事沒有結尾。|This one hasn't got an ending.
a|idle|嗯。書寫到哪裡，就停在哪裡。|Mm. It just stops where the book stops.
g|happy|是一個圓。去揹，聽故事，後來呢，再去揹。|It's a circle. Go and fetch it, hear a story, and then, go and fetch it.
g|idle|我喜歡那三個字。前面有東西，後面是空的。|I like those two words. There's something in front of them, and nothing after.
a|happy|像一個碗。|Like a bowl.
g|happy|嗯。所以可以一直裝。|Mm. So you can keep on filling it.
a|idle|今天的，就說到這裡。|That's all for today.
g|happy|後來呢？|And then?
@chandani
g|happy|後來呢！|And then!
a|happy|後來，我也不知道了。|And then I don't know, either.
g|nervous|啊！我說話了！你會不會飛走？！|Oh! I spoke! Are you going to fly away?!
a|happy|不會。我坐在這裡。|No. I'm sitting right here.
g|happy|太好了！那我可以一直問！|Good! Then I can keep on asking!
g|sad|……可是那些人還在等吃飯。|…But those people are still waiting for their dinner.
g|happy|叫他們一起來聽啊！我帶餅去！一邊聽，一邊吃！|They should come and listen, too! I'll bring bread! They can listen and eat at the same time!
a|sad|……嗯。這樣就兩樣都有了。|…Mm. Then they'd have both.
@shirin
g|nervous|我完了。我一個故事都撐不完。|I'm hopeless. I wouldn't last one story.
a|happy|你今天已經叫了七次。|You've shouted seven times today.
g|angry|那是加油！不算說話！|That's cheering! It doesn't count as talking!
g|idle|我們數錢的時候，也不可以出聲。一出聲就要重數。|We're not allowed to speak when we're counting money, either. If you do, you start again.
a|idle|你重數過幾次？|How often have you had to start again?
g|nervous|上次隔壁在說別人的婚事，我重數了十一次。|Last time, they were gossiping about a wedding next to me. I started again eleven times.
a|happy|後來呢？|And then?
g|happy|後來他們和好了！……啊！你也說話了！|And then they made up! …Oh! You spoke, too!

# end teller
s|private-courtyard-dusk
a|idle|印度南方的塔米爾人，說的是屍鬼自己的事。它本來是一個人。|In the south of India, the Tamils tell you about the corpse itself. It used to be a man.
a|idle|那裡的人說有一位大神，會說故事給自己的太太聽。|They say there was a great god who used to tell his wife stories.
a|idle|那些故事只說給她一個人聽。可是那個人聽到了。|They were meant for her alone. But this man heard them.
a|idle|故事太好聽了。他忍不住，回家就說給別人聽。|They were such good stories. He couldn't keep them to himself, and he went home and told them.
s|forest-dusk|wind
a|nervous|大神生氣了，罰他變成屍鬼，把那些故事一直說下去。|The god was angry, and turned him into a corpse-spirit, to go on telling those stories.
a|idle|要等到有人來，把所有的謎題都解開，他才能走。|He'd have to stay until somebody came who could solve every riddle.
a|sad|這一句是我自己加的：來過好多人，都是聽完第一個就跑了。|This line I added myself: plenty of people came, and they all ran off after the first story.
a|idle|只有國王一次又一次回來。謎題解完，處罰也就結束了。|Only the king came back, again and again. When the riddles were solved, the punishment was over.
@after
a|sad|他會被罰，是因為把聽來的故事說給別人聽。|He was punished for passing on the stories he'd heard.
a|nervous|我每天都在做這件事。|That's what I do every day.
a|idle|如果是我寫，那位太太會說：「這麼好的故事，也讓別人聽吧。」|If I were writing it, the god's wife would say, "They're such good stories. Let other people hear them, too."
@nadir
g|surprised|說故事會被罰？！那我們這裡的人全部都要掛起來！|You get punished for telling stories?! Then we'd all be hanging from trees!
a|nervous|應該不會吧……|I don't think so…
g|idle|倒過來掛，血會流到頭上。他說故事的時候，一定很不舒服。|If you hang upside down, the blood goes to your head. He can't have been comfortable, telling them.
a|sad|他掛了好多年。|He hung there for years.
g|happy|可是國王揹他的時候，頭就不會在下面了！每一趟都可以休息！|But when the king carried him, he'd be the right way up! He got a little rest every trip!
a|surprised|……國王自己不知道。|…And the king never knew.
g|happy|嗯！幫了忙，自己不知道！|Mm! He was helping, and he didn't know!
@ahd
g|headache|故事說給人聽，怎麼會是錯的。|How can it be wrong to tell people a story?
a|idle|那是人家私下說給太太聽的。|It was private. It was for his wife.
g|idle|……那就應該先問可不可以。|…Then he should have asked first.
a|sad|嗯。我也這樣想。|Mm. I think so, too.
g|angry|可是罰太重了。掛那麼多年，不合理。|But it's too harsh. All those years. It isn't fair.
a|idle|你會怎麼判？|What would you decide?
g|idle|聽了一個，就還一個。叫他說一個自己的故事給那位太太聽。|He took a story, so he owes one. He should tell the lady one of his own.
g|happy|換成你，馬上就還完了。還會多好幾個。|You'd have paid it back in no time. With several to spare.
@vellamo
g|surprised|考官原來也是被罰的！這個反轉漂亮！|So the examiner was being punished all along! What a lovely twist!
a|happy|幾分？|How many points?
g|idle|等一下。他自由了以後，還會說故事嗎？|Wait. Once he's free, does he go on telling stories?
a|idle|書上沒有寫。|The book doesn't say.
g|sad|剛開始一定不想。說了那麼多年，都說怕了。|Not at first, I'm sure. After all those years, he'd be sick of it.
g|happy|可是有一天，旁邊剛好坐了一個人，他一定又會開口！|But one day someone'll be sitting next to him, and he'll start again!
a|surprised|你怎麼知道？|How do you know?
g|happy|我每次暈船都發誓再也不坐了！然後呢？又去買票！滿分！|Every time I'm seasick, I swear I'll never sail again! And then? I go and buy another ticket! Full marks!
@mizan
g|idle|他倒著掛。所以故事是往上掉的。|He's hanging upside down. So his stories fall upwards.
a|happy|那國王要怎麼接？|How does the king catch them, then?
g|happy|他也走了一整夜，頭都昏了。剛好也是反的。|He'd been walking all night, and his head was spinning. So he was the other way up as well. Just right.
g|sad|……國王來以前，他在說給誰聽？|…Who was he telling them to, before the king came?
a|sad|大概是那棵樹。|The tree, I suppose.
g|sad|樹不會問後來呢。|A tree doesn't ask what happened next.
a|sad|……嗯。|…Mm.
g|idle|我會問。你可以說慢一點，我都在聽。|I do. You can go slowly. I'm always listening.
@chandani
g|sad|他只是覺得好聽，想說給別人聽啊……|He just thought they were nice, and wanted to tell somebody…
a|sad|嗯。|Mm.
g|happy|我也會！你說的故事，我回去都說給驢子聽！|I do that! I tell the donkeys all your stories when I get home!
a|surprised|真的？牠們喜歡嗎？|Really? Do they like them?
g|happy|阿芒會聽到最後！小黑聽到一半就去吃草！|Amang listens right to the end! Blackie wanders off to eat halfway!
g|nervous|……那我會不會也被掛在樹上？|…Will I get hung from a tree, too?
a|happy|不會。我的故事，你都可以帶走。|No. You can take all of my stories with you.
g|laughing|太好了！哇嘎嘎！我要帶走好多好多！|Hooray! Wakakaka! I'm going to take lots and lots!
@shirin
g|nervous|慘了。聽到好聽的，忍不住說出去……這根本就是我。|Oh no. He hears something good, and he can't keep it to himself… That's me.
a|happy|你說出去過幾次？|How many times have you done it?
g|nervous|上個月的婚事，香料攤的事，還有老闆的假髮……|There was the wedding last month, and the business at the spice stall, and my boss's wig…
a|surprised|你們老闆戴假髮？|Your boss wears a wig?
g|nervous|（用兩隻手摀住嘴巴）|(clapping both hands over her mouth)
g|idle|……好。從今天開始，我只說故事，不說別人的事。|…Right. From today, I only tell stories. I don't tell people's business.
a|idle|分得出來嗎？|Can you tell the difference?
g|happy|可以！把名字拿掉就好！「從前有一位老闆，他的頭髮……」|Of course! You just leave out the names! "Once upon a time there was a boss, and his hair…"
`
});
