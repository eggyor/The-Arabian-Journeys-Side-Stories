/* 〈聰明的大藥〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   五段五道難題。第三段學到「用做不到的事回答做不到的事」,第四段請玩家自己用一次。
   每段結尾,大臣賽那迦都說「再等等」。大藥在佛經裡是佛陀的前世,只在出處提到。 */
TEA.stories.push({
  id: 'clever-boy',
  title: '聰明的大藥|The Clever Boy',
  blurb: '國王聽說有一個七歲的孩子很聰明，就一直出難題考他。有的題目，根本不可能做到。你答得出來嗎？|The king hears of a very clever boy, seven years old, and keeps sending him puzzles. Some of them simply can\'t be done. Can you solve them?',
  region: 'southasia', place: '印度與斯里蘭卡|India and Sri Lanka',
  origin: '出自佛教的《本生經》，是一本說佛陀前世的故事書，已經有兩千年左右的歷史。大藥就是他的其中一世。書裡的難題一共有十九道，這裡挑了五道。|From the Jataka, a Buddhist collection of tales about the Buddha\'s past lives, about two thousand years old. The clever boy is one of them. He\'s set nineteen puzzles in the book. There are five of them here.',
  history: '這是《本生經》裡最長的故事之一，跟著佛教傳到斯里蘭卡、緬甸、泰國和西藏，很多寺廟的牆上都有畫。用螞蟻穿線的辦法，希臘也有人用過，那個人是蓋迷宮的工匠。用一件做不到的事，去回答另一件做不到的事，也在世界各地的故事裡出現。|One of the longest tales in the Jataka. It travelled with Buddhism to Sri Lanka, Burma, Thailand and Tibet, and it\'s painted on a great many temple walls. The trick with the ant and the thread turns up in Greece, too, where it\'s done by the man who built the maze. And people all over the world tell of someone who answers one impossible request with another.',
  parts: ['一根木棍', '彎彎的洞', '公牛要生了', '沙子做的繩子', '湖裡的寶石'],
  endings: [
    { id: 'amara', title: '會出題的女孩|The Girl With Riddles', hint: '長大以後：這次，換別人出題考他。|When he\'s grown: this time, somebody else asks the riddles.', source: '佛教《本生經》|the Jataka tales' },
    { id: 'sages', title: '四個老師|The Four Wise Men', hint: '有人不喜歡他太聰明。|Not everybody likes a clever boy.', source: '佛教《本生經》|the Jataka tales' },
    { id: 'tunnel', title: '地道|The Tunnel', hint: '最大的一道難題：怎麼讓打仗停下來？|The biggest puzzle of all: how do you stop a war?', source: '佛教《本生經》|the Jataka tales' }
  ],
  script: `
# open
a|happy|今天有五道難題。出題的是國王，答題的是一個七歲的孩子。|There are five puzzles today. The king sets them, and a boy of seven has to answer.
a|happy|你也一起想。看看你能不能比他快。|You try them, too. See if you can beat him to it.
@nadir
g|happy|難題！！五道！！這個故事是為我準備的！！|Puzzles!! Five of them!! This story was made for me!!
a|happy|我想到你，才挑這一個。|I did think of you when I chose it.
g|happy|七歲而已，我不會輸給他！|He's only seven. I'm not going to lose!
@ahd
g|idle|國王考一個小孩？|A king, testing a child?
a|idle|嗯。考了好多次。|Mm. Again and again.
g|headache|他沒有別的事要做嗎。|Hasn't he got anything else to do?
@vellamo
g|happy|七歲！我七歲的時候，只會數駱駝！|Seven! When I was seven, all I could do was count camels!
a|happy|數得對嗎？|Did you count them right?
g|nervous|……常常少一頭。|…I was usually one short.
@mizan
g|happy|五個題目。我先看它們是什麼形狀。|Five puzzles. I'll see what shape they are first.
a|happy|有一題真的跟形狀有關。|One of them really is about a shape.
g|surprised|那一題給我。|I'll have that one.
@chandani
g|nervous|難題……我不會算數……|Puzzles… I'm no good at sums…
a|happy|都不用算數。有一題還跟動物有關。|There aren't any sums. And one of them's about an animal.
g|happy|那我可以！|Then I can do it!
@shirin
g|happy|考試？！我最討厭考試了！可是考別人我喜歡！|An exam?! I hate exams! But I love watching other people take them!
a|happy|你也要一起答喔。|You've got to answer, too.
g|nervous|……可以看隔壁的嗎？|…Can I copy from my neighbour?

# recap
a|idle|前面我說快一點。|I'll go quickly over the first part.
s|palace-hall
a|idle|有個孩子叫大藥，才七歲。國王聽說他很聰明，一直出題考他。|There was a boy called Osadha, only seven. The king heard how clever he was, and kept setting him puzzles.
a|happy|木棍放進水裡，就知道哪一頭是根。寶石的洞太彎，就請螞蟻穿線。|He found the root end of a stick by floating it. He got an ant to thread a gem with a crooked hole.
a|happy|國王叫公牛生小牛，他就派人去哭：「我爸爸要生了！」|The king ordered a bull to have a calf. So he sent a man to cry, "My father's having a baby!"
a|idle|大臣賽那迦每次都說：「再等等。」最後國王不等了，把他接進宮。|Every time, a minister called Senaka said, "Let's wait." In the end the king stopped waiting, and sent for him.
@nadir
g|happy|我把「我爸爸要生了」用在講師身上了！|I tried "My father's having a baby" on my teacher!
g|nervous|他說我爸爸不在這裡，叫我把題目寫完。說吧。|He told me to finish my homework. Go on.
@ahd
g|idle|我記得。那個一直叫人等的大臣。|I remember. The minister who kept saying wait.
g|idle|說吧。他後來怎麼了。|Go on. What happened to him?
@vellamo
g|happy|我學了一招！客人要不可能的東西，我就請他先給樣品！|I learned a trick! If a customer wants the impossible, I ask him for a sample!
g|happy|快說！還有沒有別的招！|Go on! Have you got any more?
@mizan
g|happy|我找到一顆有彎洞的珠子。可是螞蟻不理我。|I found a bead with a crooked hole. But the ants won't listen to me.
g|idle|可能是蜂蜜不夠甜。說吧。|Perhaps the honey isn't sweet enough. Go on.
@chandani
g|happy|公牛那題我記得！公牛不會生小牛！|I remember the one about the bull! Bulls don't have calves!
g|happy|我回去跟大家說了，牠們都知道！說吧！|I told all the donkeys, and they knew already! Go on!
@shirin
g|idle|現在有人叫我「再等等」，我都會多看他一眼。|When somebody tells me, "Let's wait," I take a second look at them now.
g|happy|快說！不可以叫我再等等！|Go on! And don't you tell me to wait!

# 1
s|private-courtyard
a|idle|從前有個孩子，生下來手裡就握著藥草。大家叫他大藥。|Once a boy was born with a healing herb in his hand. So they called him Osadha, after it.
a|happy|他七歲的時候，村子裡的人有事都來問他。大人也問。|By the time he was seven, the whole village came to him with their questions. Even the grown-ups.
a|idle|國王聽說了，想請他進宮。大臣賽那迦說：「再等等。先考他。」|The king heard, and wanted to send for him. "Let's wait," said Senaka, a minister. "Test him first."
s|palace-hall
a|idle|國王就叫人磨了一根木棍，兩頭一樣粗，一樣光滑。|So the king had a stick made. Both ends were just as thick, and just as smooth.
a|idle|國王叫人去問：「哪一頭是樹根？哪一頭是樹梢？」|"Which end was nearer the root," he asked, "and which was nearer the top?"
a|nervous|國王又說：「答不出來，全村要罰錢。」|"If you can't tell me," he added, "the whole village will be fined."
q|怎麼知道哪一頭是樹根？|How can you find the root end?
o|聞聞看|Smell it
a|happy|聞聞看！兩頭都是木頭的味道。村子裡的狗倒是很高興。|Smell it! Both ends smell of wood. The village dogs were pleased, though.
a|surprised|大藥把木棍放進水裡。靠近樹根的那頭比較重，會先沉下去。|He put it in water. The wood's heavier near the root, so that end sinks first.
o|放進水裡|Put it in water
a|surprised|放進水裡，對了！靠近樹根的那一頭比較重，會先沉下去。|Put it in water is right! The wood's heavier near the root, so that end sinks first.
o|數數看有幾圈|Count the rings
a|happy|數年輪！好聰明，可是國王叫人磨得太光滑，看不清楚了。|Count the rings! That's clever. But the king had it polished so smooth that you couldn't see them.
a|surprised|大藥把木棍放進水裡。靠近樹根的那頭比較重，會先沉下去。|He put it in water. The wood's heavier near the root, so that end sinks first.
q|end
r
a|idle|國王看到答案，好高興。賽那迦說：「小事不算。再等等。」|They sent the answer back. The king was delighted. "That's nothing much," said Senaka. "Let's wait."
@nadir
g|happy|密度！！靠近根的地方比較密！我差一點就先說了！|It's density!! The wood's denser near the root! I nearly got there first!
g|idle|他七歲就知道這個……我七歲在黏羽毛……|He knew that at seven… When I was seven I was gluing feathers on…
@ahd
g|angry|答不出來，罰全村？他是出題還是找麻煩。|If he can't answer, they all get fined? Is that a puzzle, or a threat?
g|idle|孩子一個人，擔著整個村子。|One child, carrying a whole village.
@vellamo
g|happy|這招我也會！買木頭都要泡水看看！|I know that one! You should always float wood before you buy it!
g|idle|不過那個說「小事不算」的大臣，我記住他了。|That minister, though, with his "nothing much". I'll remember him.
@mizan
g|happy|看起來一樣的兩頭，重量不一樣。|Two ends that look the same, and they don't weigh the same.
g|idle|它還記得自己以前是怎麼站的。|It still remembers which way up it used to stand.
@chandani
g|happy|放水裡！好簡單喔！我都沒有想到！|In the water! It's so easy! I never thought of it!
g|idle|全村都來問他，他有時間玩嗎？|If everyone's asking him things, does he ever get to play?
@shirin
g|happy|哇，好厲害！七歲耶！|Wow, he's good! And he's only seven!
g|angry|可是旁邊那個賽什麼的，酸溜溜的！我聽得出來！|But that Sena-whatever! He's jealous! I can hear it from here!

# 2
s|palace-hall
a|idle|國王有一顆祖先的寶石。中間有個穿線的洞，彎了八次。|The king had a gem that had come down from his ancestors. The hole through it had eight bends in it.
a|sad|舊的線斷了，卡在裡面。宮裡的人都拿不出來，新的線也穿不進去。|The old thread had snapped, and was stuck inside. Nobody at the palace could get it out, or a new one in.
a|idle|國王叫人把寶石送到村子裡，說：「請大藥幫我穿線。」|The king sent it to the village. "Ask the boy to thread it for me," he said.
s|private-courtyard
a|happy|大藥把寶石拿起來，對著太陽看了又看。洞裡面彎彎曲曲的。|Osadha held it up to the sun, and looked and looked. The hole wound this way and that.
a|happy|大藥說：「給我一點蜂蜜。」大人都以為他肚子餓了。|"Could I have some honey?" he said. The grown-ups thought that he was hungry.
a|sad|如果是我寫，會先寫那條舊的線。它在裡面陪了寶石好多年。|If I were writing it, I'd start with the old thread. It had kept that gem company for so many years.
q|大藥怎麼把線穿過去？|How does he get the thread through?
o|用很細很細的針|With a very, very fine needle
a|happy|針是直的，洞彎了八次。走到第一個彎，就卡住了。|A needle's straight, and the hole has eight bends. It'd get stuck at the first one.
a|surprised|要找一個自己會轉彎，又喜歡蜂蜜的。大藥找了螞蟻。|He needed something that can turn corners, and likes honey. So he found an ant.
o|用蜂蜜把線變硬|He stiffens the thread with honey
a|happy|把線變硬！可是硬了就不會轉彎。蜂蜜不是給線用的。|Stiffen it! But then it couldn't go round the bends. The honey isn't for the thread.
a|surprised|要找一個自己會轉彎，又喜歡蜂蜜的。大藥找了螞蟻。|He needed something that can turn corners, and likes honey. So he found an ant.
o|請螞蟻幫忙|He gets help from the ants
a|surprised|螞蟻，對了！洞再彎，螞蟻也走得過去。|Ants is right! However much it bends, an ant can walk it.
q|end
@nadir
g|surprised|彎了八次的洞！線不會自己轉彎，那就要找會轉彎的東西！|A hole with eight bends! A thread can't steer, so you've got to find something that can!
g|happy|蜂蜜一定不是拿來吃的！對不對！|And I bet that honey isn't for eating!
@ahd
g|idle|八個彎。我會等線爛掉，再想別的。|Eight bends. I'd wait for the old thread to rot, and then think again.
g|idle|他要了蜂蜜。所以有誰喜歡蜂蜜。|He asked for honey. So it's for something that likes honey.
@vellamo
g|happy|這個我修過！項鍊的線斷在裡面，好煩！|I've mended things like that! When the string snaps inside a bead, it's maddening!
g|idle|我那次是整顆換掉。這顆不能換，是祖先的。|I just changed the bead. You can't change this one, though. It's his ancestors'.
@mizan
g|happy|彎了八次的洞。這是一條路，不是一個洞。|Eight bends. That isn't a hole. It's a road.
g|idle|路就要找會走路的來走。|And for a road, you need something that walks.
@chandani
g|happy|蜂蜜！我也要！|Honey! I want some, too!
g|surprised|啊！小小的、會找蜂蜜的……我知道了我知道了！|Oh! Something tiny, that goes looking for honey… I know, I know!
@shirin
g|nervous|祖先的寶石就這樣送去給小孩修？！沒有保險嗎？！|They just sent it off to a child to be mended?! Is it insured?!
g|idle|他對著太陽看了又看。這個小孩不會急著說自己會。|He held it up, and looked and looked. He isn't in a hurry to say that he can do it.
@then
r
a|happy|他把線綁在螞蟻身上，另一頭抹蜂蜜。螞蟻就帶著線走過去。|He tied the thread to an ant, and put honey at the far end. Off went the ant, thread and all.
a|idle|國王說：「快請他來！」賽那迦說：「再等等。」|"Send for him at once!" said the king. "Let's wait," said Senaka.

# 3
s|farmland
a|surprised|下一次，國王送來一頭公牛，肚子餵得好大。|Next, the king sent them a bull. It had been fed till its belly was enormous.
a|nervous|國王叫人說：「這頭牛要生小牛了。生下來，就把小牛送來。」|"This bull's going to have a calf," said the message. "When it comes, send it to me."
a|nervous|國王又說：「沒有小牛，就要罰錢。」|"No calf," it went on, "and you'll be fined."
a|idle|大家圍著公牛，看了好久。公牛一直吃草，什麼都不知道。|The villagers stood round the bull, and stared. The bull went on eating. It had no idea what was going on.
a|idle|有人說：「我們去跟國王說，公牛不會生。」大家都不敢。|"Let's just tell him that bulls don't have calves," said somebody. But nobody dared.
a|happy|大藥想了一下，問：「有沒有人很會哭？」|Osadha thought for a moment. "Is anybody here good at crying?" he said.
q|大藥要那個人做什麼？|What does he want him to do?
o|去宮裡哭：「我爸爸要生了！」|Go and cry, "My father's having a baby!"
a|surprised|「我爸爸要生了」，對了！你怎麼這麼會想！|"My father's having a baby" is right! How did you come up with that?
o|哭到國王心軟|Cry till the king gives in
a|happy|哭到心軟，也許有用。可是大藥想讓國王自己說出答案。|That might work. But he wanted the king to say the answer himself.
a|surprised|他要那個人去宮裡哭：「我爸爸要生了！」|So the man was to go and wail, "My father's having a baby!"
o|假裝是小牛|Pretend to be the calf
a|happy|假裝是小牛！我好想看。可惜不是。|Pretend to be the calf! I'd love to see that. It isn't it, though.
a|surprised|他要哭「我爸爸要生了」。這樣，國王就會自己說出答案。|He was to wail, "My father's having a baby!" Then the king would say the answer himself.
q|end
r
a|happy|那個人在宮門口大哭：「我爸爸生了七天，還生不出來！」|The man stood wailing at the palace gate. "My father's been in labour for seven days!"
a|surprised|國王說：「傻瓜，男人怎麼會生小孩！」那個人說：「那公牛呢？」|"You fool," said the king, "men don't have babies!" "And bulls?" said the man.
@nadir
g|happy|他沒有說「你錯了」！他讓國王自己說出來！|He never said, "You're wrong"! He got the king to say it himself!
g|surprised|這個是反證法！七歲就會反證法！|That's proof by contradiction! At seven!
@ahd
g|happy|不敢說的話，用另外一種方法說。|If you daren't say a thing, you say it another way.
g|idle|國王沒有罰他們吧？|The king didn't fine them, did he?
a|happy|沒有。國王笑了好久。|No. He laughed and laughed.
@vellamo
g|happy|哈哈哈哈！在宮門口哭「我爸爸生不出來」！這個演員給我！|Ha ha ha! Wailing at the gate because his father's in labour! I want that actor!
g|happy|台詞也好！最後那句「那公牛呢」，收得真漂亮！|And what a line! "And bulls?" Beautifully finished!
@mizan
g|happy|他做了一個一樣形狀的問題，還給國王。|He made a question of the same shape, and handed it back.
g|idle|國王看到別人的，才看到自己的。|The king could only see his own when he saw somebody else's.
@chandani
g|surprised|公牛不會生小牛啦！國王不知道嗎！|Bulls don't have calves! Doesn't the king know that?!
g|sad|牠被餵那麼飽，肚子一定很脹，好可憐……|They fed it so much. Its poor tummy must have hurt…
@shirin
g|happy|「我爸爸要生了」！！我要笑死了！！|"My father's having a baby"!! I can't breathe!!
g|happy|下次有客人亂要求，我就跟他說我家主管要生了！|The next time a customer's unreasonable, I'll tell them that my boss is in labour!

# 4
s|palace-hall
a|idle|國王越考越開心。賽那迦還是說：「再等等。」|The king was enjoying himself more and more. And Senaka still said, "Let's wait."
a|idle|這次國王叫人去說：「我宮裡有一個鞦韆，是用沙繩掛的。」|This time the message said, "I've got a swing at the palace. It hangs on a rope made of sand."
a|idle|國王又說：「繩子舊了，斷了。請你們用沙子，再搓一條新的來。」|"It's old," it went on, "and it's broken. Make me a new one, out of sand."
s|shoreline|ocean
a|nervous|村子裡的人抓起一把沙。風一吹，全部散掉了。|The villagers picked up a handful of sand. One puff of wind, and it was gone.
a|sad|大家又去看大藥。我總會想，他有沒有一次很想說：「我不知道。」|So they all looked at Osadha again. I always wonder if he ever wanted to say, "I don't know."
a|happy|這一題，跟公牛那題有一點像。你也可以自己想出來。|This one's a bit like the bull. You can work it out for yourself.
q|你要怎麼回答國王？|What will you say to the king?
o|「加一點水，試試看」|"We'll add some water, and try"
a|happy|加水！搓得出一小段，一曬乾又散了。國王等著看大家忙呢。|Add water! You'd get a bit of rope, and then it'd dry, and fall to bits. The king's waiting to see them try.
a|surprised|所以要反過來，請國王先給大家看一段舊的。他也拿不出來。|So you turn it round. Ask the king for a bit of the old one. He hasn't got it, either.
o|「請先給我們看一段舊的」|"Please send us a bit of the old one"
a|surprised|「給我們看一段舊的」，對了！你已經學會他的辦法了！|"A bit of the old one" is right! You've learned how he does it!
o|「沙子做不了繩子」|"You can't make rope out of sand"
a|happy|老實說！也沒有錯。只是國王會說：「那就罰錢。」|That's honest, and it's true. But the king would only say, "Then you're fined."
a|surprised|所以要反過來，請國王先給大家看一段舊的。他也拿不出來。|So you turn it round. Ask the king for a bit of the old one. He hasn't got it, either.
q|end
@nadir
g|happy|我懂了！題目自己有洞！要從洞裡面把題目推回去！|I get it! There's a hole in the question! You've got to push it back out through the hole!
g|happy|他說舊的斷了，那就把斷的拿來看啊！|He says that the old one's broken. Then let's see the bits!
@ahd
g|idle|他說他有。那就請他拿出來。|He says he's got one. So ask him to show it.
g|happy|這個我會。|I can do this one.
@vellamo
g|happy|這個天天都有！客人說「我以前買過更便宜的」！|I get this every day! "I bought one cheaper last time!"
g|happy|我就說：「真的？帶來給我看看！」|And I say, "Really? Bring it in, and show me!"
@mizan
g|idle|沙子的繩子。沒有這種形狀。|A rope of sand. There's no such shape.
g|happy|可是他說他有。那我想看。|But he says that he has one. I'd like to see it.
@chandani
g|nervous|沙子繩子……我堆過沙子小驢子，一下下就不見了……|A rope of sand… I made a donkey out of sand once, and it was gone in a minute…
g|surprised|啊！國王說舊的壞掉了！那舊的在哪裡？！|Oh! He says that the old one broke! So where is it?!
@shirin
g|happy|來錢莊的人也這樣！「我以前存過一大筆，你們弄丟了！」|People do that at the bank! "I left a fortune here, and you've lost it!"
g|idle|我就笑笑說：「好的，請給我看收據。」|I just smile, and say, "Of course. May I see the receipt?"
@then
r
a|happy|他們派人去說：「沒看過沙繩。請給我們一段舊的，照著搓。」|So they sent to the palace. "We've never seen a rope like that. Please send us a bit of the old one to copy."
a|happy|國王說：「我哪裡會有沙繩！」說完，自己先笑了。|"How would I have a rope of sand!" said the king. And then he began to laugh.

# 5
s|palace-court
a|idle|國王說：「我不等了。請他來！」賽那迦還沒開口，馬車就出門了。|"I'm not waiting any more," said the king. "Fetch him!" The carriage left before Senaka could open his mouth.
a|happy|大藥進宮那天，大家都站在湖邊。湖裡有一顆好亮的寶石。|The day Osadha came, everyone was standing by the palace lake. There was a bright jewel shining in the water.
a|idle|國王說：「賽那迦，你想辦法把它拿上來。」|"Senaka," said the king, "find a way to get it out."
a|idle|賽那迦叫人把湖水舀乾，挖泥巴，挖了一整天。什麼都沒有。|Senaka had the lake emptied, and the mud dug up. It took all day. There was nothing there.
a|surprised|水又滿了，寶石又出現在湖裡，一閃一閃的。|The lake filled up again. And there was the jewel again, twinkling in the water.
a|idle|大藥蹲下來看水，再抬起頭。湖邊有一棵好高的棕櫚樹。|Osadha crouched down, and looked at the water. Then he looked up. By the lake stood a tall palm tree.
q|寶石在哪裡？|Where's the jewel?
o|在魚的肚子裡|Inside a fish
a|happy|在魚肚子裡！那魚會發光了。可是湖水舀乾的時候，沒有看到魚呀。|Inside a fish! It'd glow! But when they emptied the lake, there wasn't a fish to be seen.
a|surprised|水沒了，寶石就沒了。那只是影子，真的在樹上。|No water, no jewel. So it was only a reflection. The real one was up in the tree.
o|在更深的泥巴裡|Deeper down in the mud
a|happy|賽那迦也這樣想，所以他還要再挖一天。|That's what Senaka thought. He was going to dig for another day.
a|surprised|水沒了，寶石就沒了。那只是影子，真的在樹上。|No water, no jewel. So it was only a reflection. The real one was up in the tree.
o|在樹上|Up in the tree
a|surprised|在樹上，對了！湖裡的，只是它的影子。|Up in the tree is right! What they saw in the lake was only its reflection.
q|end
r
a|happy|原來是烏鴉撿去，放在樹頂的鳥窩裡。|A crow had taken it up to its nest, at the top of the tree.
a|happy|國王把自己的珍珠項鍊拿下來，戴在大藥脖子上。|The king took off his own pearls, and hung them round Osadha's neck.
@nadir
g|happy|倒影！我也猜到了！水平的，所以要往上找！|A reflection! I got it, too! It's in the water, so you look up!
g|idle|大家都在低頭挖，只有他抬頭。看星星的人都會抬頭。|Everybody was looking down and digging. He looked up. People who like stars always look up.
@ahd
g|headache|挖了一整天的人，不是賽那迦，是別人。|It wasn't Senaka who dug all day. It was other people.
g|happy|烏鴉沒有做錯。牠只是喜歡亮的東西。|The crow did nothing wrong. It just likes shiny things.
@vellamo
g|happy|哈哈！湖都挖空了！這就是不肯問人的代價！|Ha! He emptied a whole lake! That's what it costs when you won't ask anyone!
g|idle|賽那迦的臉，現在一定比泥巴還黑。|I bet Senaka's face is blacker than the mud.
@mizan
g|happy|上面有一個，下面有一個。水是摺線。|One above, and one below. The water's the fold.
g|idle|大家都去拿下面的。下面的只有光。|They all went after the one below. But that one's only light.
@chandani
g|happy|是烏鴉！我就知道會有動物！|It was a crow! I knew there'd be an animal!
g|nervous|寶石拿走了，烏鴉會不會難過？可以換一顆亮亮的石頭給牠嗎？|Will the crow be sad when they take it? Could they swap it for a shiny pebble?
@shirin
g|surprised|國王把自己的項鍊拿下來給他！那一定很貴！|The king took off his own pearls! They must be worth a fortune!
g|nervous|賽那迦就站在旁邊看……後面一定有事……|And Senaka's standing right there, watching… Something's going to happen…

# fork
a|idle|大藥就留在宮裡，慢慢長大了。他後來的故事，比前面還長。|So Osadha stayed at the palace, and grew up. There's far more to tell after that.
a|idle|我挑了三段。每一段，都有一道更難的題目。|I've picked out three bits. There's a harder puzzle in every one.
a|idle|你想聽哪一個？|Which one would you like?

# end amara
s|farmland
a|idle|大藥長大了，想結婚。他打扮成裁縫，自己到村子裡去走走。|When he'd grown up, Osadha wanted to marry. He dressed as a tailor, and went walking through the villages.
a|happy|路上有個女孩，提著粥要去田裡。大藥問：「請問你叫什麼名字？」|He met a girl, carrying gruel out to the fields. "What's your name?" he asked.
a|happy|女孩說：「從前沒有，現在沒有，以後也不會有。那就是我的名字。」|"It's something that never was," she said, "and isn't, and never will be."
q|她叫什麼名字？|What's her name?
o|永遠不會死|Never-dies
a|surprised|永遠不會死，對了！世界上沒有這種東西。她叫阿摩羅。|Never-dies is right! There's no such thing in the world. She's Amara, and that's what it means.
o|沒有人|Nobody
a|happy|叫「沒有人」！好像也通。不過從來沒有過的，是「不會死」。|"Nobody"! That nearly works. But what has there never been? Something that never dies.
o|明天再告訴你|Ask-me-tomorrow
a|happy|明天再告訴你！好可愛。不過從來沒有過的，是「不會死」。|She might well have said that! But he thought, what has there never been? Something that never dies.
q|end
r
a|idle|所以她叫阿摩羅，意思就是「不會死」。|So she was Amara. In her language it means "never dies".
a|idle|大藥問：「你爸爸在做什麼？」阿摩羅說：「他把一個變成兩個。」|"What does your father do?" he asked. "He makes two out of one," she said.
a|happy|大藥笑了：「他在犁田。」犁走過去，一塊地就分成兩邊。|He laughed. "He's ploughing." When the plough goes by, one bit of earth falls to either side.
a|happy|他們就這樣一路走，一路猜。大藥想，這條路怎麼這麼短。|They walked along like that, asking and guessing. And he thought, why is this road so short?
@after
a|angry|書上還寫，他故意對她兇，試她會不會生氣。我不喜歡，跳過了。|The book says that he was unkind to her next, on purpose, as a test. I don't like that bit, so I leave it out.
a|sad|從小被人考到大的人，應該最知道被考的感覺。|He'd been tested ever since he was little. He of all people should know what it feels like.
@nadir
g|happy|終於有人出題給他了！一直答題也很累的！|At last, somebody's asking him! It's tiring, always being the one who answers!
a|surprised|你會累嗎？|Do you get tired of it?
g|idle|大家都叫我算這個算那個。很少人問我想不想玩猜謎。|People ask me to work things out. They don't often ask if I'd like to play.
a|happy|那我問你。什麼東西，你越跟它說話，它越亮？|Then here's one. What gets brighter, the more you talk to it?
g|surprised|星星？……燈？……啊，我嗎？！|A star? …A lamp? …Oh, is it me?!
a|happy|對了。|That's right.
@ahd
g|angry|他對她兇，試她？|He was unkind to her, as a test?
a|sad|書上是這樣寫的。|That's what the book says.
g|angry|想知道一個人好不好，看她提粥去田裡就知道了。|If you want to know what she's like, look at her taking that gruel to the fields.
a|surprised|……對。她是要送去給爸爸吃的。|…Yes. It was for her father.
g|idle|那就夠了。不用考。|Then that's enough. You don't need a test.
g|happy|你跳過去，是對的。|You were right to leave it out.
@vellamo
g|happy|邊走邊猜謎！這是全世界最好的約會！|Riddles, all along the road! It's the best sort of date there is!
a|happy|你走路的時候也會這樣嗎？|Do you do that on the road?
g|happy|會！跟駱駝猜！牠都不回答，所以都是我贏！|I do! With the camel! She never answers, so I always win!
g|idle|「這條路怎麼這麼短」。我走過好多路，只有幾條是這樣的。|"Why is this road so short." I've walked a lot of roads, and only a few were like that.
a|idle|是哪幾條？|Which ones?
g|happy|都有人跟我一起走的那幾條！九十五分！|The ones where I had company! Ninety-five!
@mizan
g|happy|把一個變成兩個。犁過去，一條線就出現了。|He makes two out of one. The plough goes by, and there's a line.
a|happy|嗯。你聽得出來。|Mm. You got it.
g|idle|他們也是。本來是一個人在走，後來變成兩個。|It's the same with them. There was one person walking, and then there were two.
a|surprised|……把一個變成兩個。|…Two out of one.
g|idle|不過我不太懂結婚。|I don't really understand about getting married, though.
g|happy|一路走，一路猜。這個我懂。|Walking along and guessing. That I understand.
@chandani
g|happy|她好厲害！她都沒有緊張！|She's amazing! She wasn't even nervous!
a|happy|你遇到不認識的人，會怎麼說？|What do you say, when you meet somebody new?
g|nervous|我會說……「那、那個……你要摸驢子嗎？」|I say… "Um… W-would you like to pat a donkey?"
a|happy|這也是一道題目。|That's a kind of riddle, too.
g|surprised|真的嗎？！|Is it?!
g|happy|那答案是「要」！說要的就是好人！|Then the answer's "yes"! If they say yes, they're nice!
@shirin
g|lovestruck|一路走一路猜！！他覺得路太短了！！啊啊啊！！|Walking, and guessing!! And the road was too short!! Aaah!!
a|happy|我就知道你會喜歡。|I knew you'd like it.
g|angry|可是後來他還考她？！都已經喜歡了，還考什麼考！|But then he went and tested her?! He already liked her! What was there to test!
a|sad|他大概只會這個辦法。|I think that's the only way he knew.
g|idle|怕被騙的人都這樣。一直算，一直算，就是不敢直接問。|People who are afraid of being fooled are like that. They calculate, and calculate, and never dare to ask.
g|happy|我就會直接問！「你是不是喜歡我！」|I'd just ask! "Do you like me or not!"

# end sages
s|palace-hall-dusk
a|idle|國王有四個老師，賽那迦是第一個。可是現在，國王都先問大藥。|The king had four wise men, and Senaka was the first of them. But now, it was Osadha the king turned to.
a|angry|他們想把大藥趕走，就偷了國王四件寶物，送到大藥家。|They wanted to get rid of him. So they stole four of the king's treasures, and sent them to his house.
a|idle|他們對國王說：「寶物是大藥偷的。不信，去他家找。」|"Osadha took them," they told the king. "Go and look in his house."
a|happy|大藥的太太阿摩羅收東西的時候，把一件事寫在樹葉上，收好了。|But Osadha's wife, Amara, had written something on a leaf when the things arrived. She'd put it away.
q|她寫了什麼？|What had she written?
o|哪一天，是誰送來的|Who sent each thing, and on what day
a|surprised|日期跟是誰送的，對了！每一件都寫得清清楚楚。|Who, and on what day, is right! She'd written it all down.
o|「謝謝你們的禮物」|"Thank you for the presents"
a|happy|謝謝的信！好有禮貌。不過她寫的是，哪一天、誰送來的。|A thank-you letter! How polite. But what she wrote down was who'd sent them, and when.
o|「大藥快跑」|"Run, Osadha"
a|happy|叫他快跑！他真的躲去陶匠家了。她寫的是哪一天、誰送的。|Run! He did go and hide, at a potter's. But what she'd written was who sent them, and when.
q|end
r
a|surprised|阿摩羅帶著樹葉進宮，把哪一天、誰送的，一件一件唸出來。|Amara took the leaf to the palace, and read it out: every treasure, who had sent it, and when.
a|angry|國王氣得要重重處罰四個老師。大家都沒有說話。|The king was furious. He was going to punish the four of them terribly. Nobody spoke.
a|happy|大藥從陶匠家回來，手上還有泥巴。他說：「請饒了他們吧。」|Osadha came back from the potter's, with clay still on his hands. "Please," he said, "let them off."
@after
a|sad|賽那迦以前是最聰明的。故事只寫他嫉妒，沒有寫他害怕。|Senaka used to be the cleverest one there. The story says he was jealous. It never says he was frightened.
a|sad|他說了那麼多次「再等等」。他等的，大概是大藥答錯一次。|All those times he said, "Let's wait." I think he was waiting for the boy to get one wrong.
@nadir
g|happy|寫日期！！她寫了日期！！這就是為什麼要做記錄！！|She wrote down the date!! That's why you keep records!!
a|happy|你最喜歡這裡。|That's your favourite part.
g|idle|姊，賽那迦……我們學院也有這種講師。我答對的時候，他不看我。|There's a teacher like Senaka at the academy. When I get something right, he won't look at me.
a|sad|……你有沒有難過？|…Did it hurt?
g|idle|有一點。可是現在我想，他說不定在怕什麼。|A bit. But now I think, maybe he's afraid of something.
g|happy|下次我去問他一題！真的不會的那種！|Next time I'll go and ask him a question! One that I really can't do!
a|happy|他應該會很高興。|I think he'd be very glad.
@ahd
g|angry|偷東西，再說是別人偷的。這種最壞。|They steal, and say that somebody else did it. There's nothing worse.
a|idle|大藥還替他們求情。|And he still asked for mercy.
g|headache|……我大概做不到。|…I don't think I could.
g|idle|不過他被冤枉了，沒有一直喊，去做碗。這個我懂。|He didn't go round crying that it wasn't fair. He went and made pots. That I understand.
a|surprised|為什麼？|Do you?
g|idle|手上有事做，就不會一直想。|If your hands are busy, you don't keep thinking about it.
@vellamo
g|happy|阿摩羅！！收禮要登記！！她應該來我們商會管庫房！！|Amara!! Always log what comes in!! She ought to be running our storeroom!!
a|happy|你也會登記嗎？|Do you log things?
g|nervous|我……我都是叫學徒登記……|I… I get my apprentice to do it…
g|idle|不過陷害人還自己把贓物送過去，四個老師加起來沒有她一個聰明。|And they sent the stolen goods round themselves! Four wise men, and not one of them's as clever as she is.
g|happy|她九十九！大藥九十！賽那迦……給他一杯茶吧。|Ninety-nine for her! Ninety for him! And Senaka… oh, give him a cup of tea.
a|happy|你今天好溫柔。|You're being very kind today.
@mizan
g|idle|賽那迦一直說等一下。他想讓時間停在他最聰明的時候。|Senaka kept saying wait. He wanted time to stop, while he was still the cleverest.
a|sad|……嗯。|…Mm.
g|idle|可是線會一直往前走。後面會有新的點。|But a line keeps going. There's always a new point after you.
a|idle|你會怕嗎？有人比你更會看形狀。|Would you mind, if somebody came along who was better at shapes?
g|happy|不會。那我就可以問他：「你看到什麼？」|No. I could ask him, "What do you see?"
g|happy|我一個人看，好多地方看不到。|There's a lot that I can't see by myself.
@chandani
g|surprised|他們好壞！還把東西送到人家家裡！|They're so mean! They sent it to his house!
g|happy|還好太太有寫下來！我要是會寫好多字，也要寫！|It's a good thing she wrote it down! If I could write lots of words, I would, too!
a|idle|你現在會寫幾個？|How many can you write now?
g|happy|都是驢子的名字！|They're all donkeys' names!
a|happy|那也很有用。誰來過，就寫誰。|That's useful, too. You can write down who's been.
g|happy|大藥說饒了他們……他好好喔。他一定抱過小驢子。|And he asked to let them off… He's so nice. I bet he's hugged a donkey.
@shirin
g|happy|日期！送件人！收件人！這就是收據！！|The date! The sender! The receiver! That's a receipt!!
a|happy|我就知道你會站起來。|I knew that you'd jump up.
g|happy|我每天寫三百張，今天終於有人在故事裡誇它！|I write three hundred of those a day, and at last there's a story about how wonderful they are!
g|idle|賽那迦啊……我們錢莊來了新人的時候，我也有一點點那樣。|That Senaka… When we got a new girl at the bank, I was a tiny bit like that.
a|surprised|你？|You?
g|nervous|她算得比我快嘛！……後來我教她應付主管，就變成朋友了。|She was faster than me! …Then I taught her how to handle the boss, and now we're friends.

# end tunnel
s|palace-hall-dusk
a|idle|大藥長大以後，隔壁有一位很強的國王，想把每個國家都打下來。|When Osadha was grown, there was a powerful king next door who wanted to conquer every country there was.
a|nervous|那位國王想出一個圈套，把大藥的國王騙去作客，外面圍滿了士兵。|He laid a trap. He invited Osadha's king to be his guest, and then surrounded him with soldiers.
s|cave-dusk
a|surprised|可是大藥早就想到了。他先去那裡，挖了一條好長好漂亮的地道。|But Osadha had seen it coming. He'd gone there first, and dug a tunnel. It was very long, and very beautiful.
a|happy|裡面有燈，有畫，有一百個房間。他的國王從地道裡平安回家了。|There were lamps in it, and paintings, and a hundred rooms. His own king went home through it, quite safe.
a|idle|大藥自己留了下來。他請那位很強的國王，進來參觀地道。|But Osadha stayed. He invited the powerful king to come and see it.
a|nervous|走到最裡面，大藥關上門，拿走他的劍。只有他們兩個人。|Right at the far end, he shut the door, and took the king's sword from him. There were only the two of them.
q|大藥接下來做了什麼？|What did he do next?
o|叫國王投降|He told the king to surrender
a|happy|叫他投降？一出去，他又會生氣了。大藥是把劍還給他。|He'd have agreed. And the moment he was out, he'd have been angry again. No, Osadha gave him back the sword.
o|把國王關在裡面|He locked him in
a|happy|關在裡面，外面的士兵就會來救他，又要打了。大藥把劍還給他。|Then his soldiers would've come for him, and there'd be a war after all. No, he gave him back the sword.
o|把劍還給他|He gave him back the sword
a|surprised|把劍還給他，對了！最難的一題，你答對了。|He gave it back is right! That's the hardest one of all, and you got it.
q|end
r
a|surprised|大藥把劍放回他手上，說：「你想殺我，現在就可以。」|He put the sword into the king's hand. "If you want to kill me," he said, "you can do it now."
a|idle|國王站了一會兒，說：「我怎麼殺得了把劍還給我的人。」|The king stood there, holding it. "How can I kill a man who gives me back my sword?" he said.
a|happy|他們就成了朋友。那一仗，沒有打起來。|So they became friends. And that war was never fought.
@after
a|sad|挖地道的有好幾百人。挖了好幾個月，沒有人知道要做什麼。|Hundreds of people dug that tunnel. It took them months, and nobody told them what it was for.
a|sad|我想有人告訴他們：「你們挖的這個，讓大家不用打仗了。」|I'd like somebody to tell them, "Because of what you dug, nobody had to fight."
@nadir
g|surprised|他把劍還給他？！萬一國王真的動手呢？！|He gave it back?! What if the king had really done it?!
a|nervous|我每次說到這裡，手都會出汗。|My hands sweat every time I get to this bit.
g|idle|……他一定算過。那個人不會。|…He must have worked it out. He knew he wouldn't.
g|idle|不對。這個算不出來。他是賭的。|No. You can't work that out. He took a chance.
a|happy|嗯。前面每一題都有答案，只有這一題沒有。|Mm. There was an answer to all the others. There wasn't one to this.
g|happy|那這題最難。他也最厲害。|Then it's the hardest one. And it's the best thing he did.
@ahd
g|surprised|把劍還給他。|He gave it back.
a|idle|你會嗎？|Would you?
g|idle|……我會先想好，擋不擋得住。|…First I'd make sure that I could block him.
g|idle|不過，如果只拿著劍，他一輩子都要拿著。|But if he'd just gone on holding it, he'd have had to hold it all his life.
a|surprised|……我沒有這樣想過。|…I'd never thought of that.
g|happy|放下比較輕。|It's lighter if you put it down.
@vellamo
g|happy|地道有畫！有燈！有一百個房間！他是蓋來招待客人的吧！|Paintings! Lamps! A hundred rooms! He built it to show people round!
a|happy|反正要挖，就挖漂亮一點。|If you've got to dig one, you might as well make it nice.
g|idle|還劍那一段，我不敢出聲。|When he gave back the sword, I didn't dare to breathe.
a|idle|你真的沒有出聲。|You really didn't make a sound.
g|happy|談生意最後一步也是這樣！手上的牌全部攤開，說：「你決定吧。」|The last step of a deal's like that, too! You lay all your cards on the table, and say, "It's up to you."
g|happy|對方如果是好人，就會變成一輩子的客人！九十七！|And if they're decent, you've got a customer for life! Ninety-seven!
@mizan
g|happy|地道是反過來的塔。往下，不是往上。|A tunnel's a tower turned over. It goes down, and not up.
a|surprised|真的。|So it is.
g|idle|塔讓大家看到你。地道沒有人看得到。|Everyone can see you on a tower. Nobody can see a tunnel.
g|idle|他把最好看的東西，做在沒有人看得到的地方。|He made the loveliest thing he had where nobody would see it.
a|happy|然後請了一個敵人進去看。|And then he invited an enemy in to look.
g|happy|一起看過好看的東西，就比較難打架了。|It's harder to fight, once you've looked at something beautiful together.
@chandani
g|nervous|不要還他啦！危險！！……啊，他沒有打。|Don't give it to him! It's dangerous!! …Oh. He didn't do it.
a|happy|嗯。他們變成朋友了。|Mm. They became friends.
g|surprised|我要當傭兵，可是這個是不用打架就贏了耶！|I want to be a mercenary, but he won without fighting at all!
a|idle|你覺得這樣算贏嗎？|Do you think that counts?
g|happy|算！大家都回家吃飯了！這是最大的贏！|Yes! They all got to go home for dinner! That's the biggest win there is!
g|happy|我也要學！先把棍子還給人家！|I'm going to learn how! First, you give them back their stick!
@shirin
g|surprised|等一下等一下！把劍還給他？！我心臟不好！|Wait, wait! He gave him back the sword?! My poor heart!
a|happy|你剛剛抓住我的手。|You grabbed my hand just then.
g|nervous|有嗎？……有。還沒放開。|Did I? …I did. I still am.
g|idle|不過我懂耶。最兇的客人，你越防他，他越兇。|I do understand, though. With the fiercest customers, the more you guard yourself, the fiercer they get.
a|idle|那你都怎麼做？|So what do you do?
g|happy|我把賬本整本轉過去：「你自己看，我什麼都沒有藏。」|I turn the whole ledger round. "Look for yourself," I say. "I've got nothing to hide."
g|happy|然後他就會說：「……有沒有茶？」|And then they say, "…Is there any tea?"
`
});
