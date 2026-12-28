/* 〈奧菲斯回頭〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   這篇不出題。第五段停在他回頭的那一刻,三個結尾就是三個「為什麼」,討論時每位客人都會說自己會不會回頭。 */
TEA.stories.push({
  id: 'orpheus',
  title: '奧菲斯回頭|Orpheus Looks Back',
  blurb: '他用一首歌，把妻子從地底下帶回來。只有一個條件：走到外面以前，不可以回頭。|With a song, he wins his wife back from under the earth. There\'s one condition: he mustn\'t look back until they\'re out.',
  region: 'europe', place: '希臘|Greece',
  origin: '希臘神話。奧菲斯是傳說中最會彈琴唱歌的人。現在大家熟悉的樣子，主要來自兩位羅馬詩人：兩千多年前的維吉爾，和比他晚一點的奧維德。|A Greek myth. Orpheus was said to be the finest singer and player of them all. The story as we know it comes mostly from two Roman poets: Virgil, more than 2,000 years ago, and Ovid, a little after him.',
  history: '他為什麼回頭，每個人寫的都不一樣。維吉爾說是一時的瘋狂，奧維德說是因為愛。後來常有人說，他是因為聽不到腳步聲。柏拉圖書裡有個人更不客氣，說神給他的只是一個影子。中世紀的英國有一首詩，把他寫成國王，而且真的把妻子帶回家了。|Why did he look back? Everybody has a different answer. Virgil calls it a moment of madness. Ovid says it was love. Later tellers often say he couldn\'t hear her footsteps. Somebody in one of Plato\'s books is harsher, and says the gods only ever gave him a phantom. In an English poem from the Middle Ages he\'s a king, and he does bring his wife home.',
  parts: ['琴聲', '草地', '往下走', '一個條件', '往上走'],
  endings: [
    { id: 'love', title: '因為太想她|He Missed Her Too Much', hint: '兩位羅馬詩人的說法：他只是想看她一眼。|What the two Roman poets say: he only wanted to see her.', source: '維吉爾《農事詩》與奧維德《變形記》|Virgil\'s Georgics and Ovid\'s Metamorphoses' },
    { id: 'doubt', title: '因為聽不到她|He Couldn\'t Hear Her', hint: '另一個常見的說法：後面一點聲音都沒有。|Another common telling: there wasn\'t a sound behind him.', source: '後人常見的說法，影子的部分出自柏拉圖《會飲篇》|a common later telling; the phantom is from Plato\'s Symposium' },
    { id: 'called', title: '因為她叫了他|She Called Him', hint: 'Ariadne 的想法：沒有人問過走在後面的那個人。|Ariadne\'s own idea: nobody\'s ever asked the one who was walking behind.', source: 'Ariadne 的頁邊註|Ariadne\'s marginalia' }
  ],
  script: `
# open
a|idle|今天的故事比較安靜。是一個唱歌的人，去接他的妻子回家。|It's a quieter story today. It's about a singer who goes to bring his wife home.
a|idle|我先告訴你，他最後回頭了。大家吵了兩千年的是，為什麼。|I'll tell you now that he looks back. What people have argued about for two thousand years is why.
@nadir
g|surprised|你先說結局了！|You've told me the ending!
a|idle|這個故事，知道結局也沒有關係。|With this one, it doesn't matter if you know.
g|idle|所以題目是「為什麼」。好，我會注意聽。|So the question is why. All right. I'll listen carefully.
@ahd
g|idle|安靜的好。|Quiet's good.
a|idle|茶我倒滿一點。|I'll fill your cup right up.
g|idle|嗯。說吧。|Mm. Go on.
@vellamo
g|surprised|開頭就把結局賣掉？你膽子變大了喔！|You're giving the ending away at the start? You're getting bold!
a|nervous|這樣可以嗎？|Is that all right?
g|happy|可以！我現在就想問為什麼了！|It's fine! I already want to know why!
@mizan
g|idle|回頭。一條線走到一半，轉回去。|He looks back. A line gets halfway, and turns round.
a|idle|嗯。就只有那一下。|Mm. Only for a moment.
g|idle|我看看是哪裡轉的。|I'll watch for where it turns.
@chandani
g|nervous|安靜的故事……是會哭的那種嗎？|A quiet story… Is it the kind that makes you cry?
a|sad|有一點。可以坐過來。|A little. You can sit next to me.
g|happy|好！那我不怕！|All right! Then I'm not scared!
@shirin
g|lovestruck|唱歌的人！還去接妻子回家！我準備好了！|A singer! Who goes to bring his wife home! I'm ready!
a|nervous|手帕也準備一下。|You might get a handkerchief ready, too.
g|happy|早就拿出來了，兩條！|I've already got it out. I brought two!

# recap
a|idle|我從頭說一點點，再接下去。|I'll go over it quickly, and then carry on.
s|cave-dusk
a|idle|奧菲斯很會彈琴唱歌。他剛結婚，妻子就被蛇咬，去了地底下。|Orpheus was a wonderful singer. He'd only just married when a snake bit his wife, and she died.
a|idle|他帶著琴走下去，唱給地底下的國王和王后聽。|He took his lyre and went down after her. He sang to the king and queen of that place.
a|idle|他們答應了。只有一個條件：走到外面以前，不可以回頭看她。|They let her go, on one condition: he mustn't look back at her until they were outside.
a|idle|路好長，好黑，後面沒有聲音。快到出口了，他回頭了。|It was a long, dark way, with no sound behind him. He was nearly out. And he looked back.
@nadir
g|idle|我上次回家，走樓梯的時候試了一下不回頭。|After last time, I tried going up our stairs without looking back.
g|nervous|才十二階。我第四階就回頭了。|There are only twelve steps. I looked on the fourth.
@ahd
g|idle|我記得。只差幾步。|I remember. It was only a few steps.
g|idle|再說一次別的原因給我聽。|Tell me another reason.
@vellamo
g|idle|我後來一直在想他。出門的時候還想。|I keep thinking about him. I even think about him when I'm on the road.
g|happy|都是你啦！快，換一個原因！|It's your fault! Come on, give me another why!
@mizan
g|idle|我畫了那條路。畫到出口，手就停了。|I drew that path. When I got to the way out, my hand stopped.
g|idle|再說一次，我看看是不是同一個地方。|Tell me again. I want to see if it's the same place.
@chandani
g|sad|我記得！那隻三個頭的狗狗睡著了！|I remember! The dog with three heads fell asleep!
g|nervous|……後面的我也記得啦。你說，我抓著你。|…I remember the rest, too. Go on. I'll hold on to you.
@shirin
g|sad|我上次哭濕兩條手帕，今天帶了四條。|I got through two handkerchiefs last time. I've brought four.
g|happy|來吧！|I'm ready!

# 1
s|farmland
a|idle|從前有一個人叫奧菲斯。他有一把琴，天天帶著走。|Once there was a man called Orpheus. He had a lyre, and he took it everywhere.
a|happy|他一彈琴，鳥就不飛了，樹會彎下來聽，連石頭都想靠過來。|When he played, the birds stopped flying, and the trees leaned in. Even the stones wanted to come closer.
a|idle|他喜歡一個女孩，叫尤麗狄絲。|He loved a girl called Eurydice.
a|idle|書上寫了好多他的歌。寫到她，就只有名字，還有一句「她很美」。|The books say a great deal about his songs. All they say about her is her name, and that she was beautiful.
a|happy|我自己加了一點：她聽歌的時候，會跟著哼，可是都哼錯。|I added a bit of my own: she used to hum along, and she always got it wrong.
a|happy|他從來沒有糾正她。後來他唱那首歌，都照她錯的那樣唱。|He never corrected her. After a while, he sang it her way, with the mistake in it.
a|idle|他們結婚了。那天來了好多人。|They got married. A great many people came.
@nadir
g|surprised|石頭想靠過來？！石頭又沒有耳朵！|The stones wanted to come closer?! Stones haven't got ears!
g|idle|不過聲音會讓東西震動……大聲一點也許真的會動……|Sound does make things shake, though… If it was loud enough, perhaps they really would move…
@ahd
g|happy|他照她錯的唱。|He sang it her way.
g|idle|這個人不錯。|I like him.
@vellamo
g|happy|哼錯的那個我可以！我哼什麼都是錯的！|I'm just like her! Whatever I hum, it's wrong!
g|happy|錯得那麼好聽的，還沒有人照我的唱過就是了！|Nobody's ever sung it my way, though!
@mizan
g|happy|本來的歌有一個地方彎了。因為她。|There's a bend in the song now. Because of her.
g|idle|那個地方，以後就只有他們兩個知道。|And only the two of them know where it is.
@chandani
g|happy|鳥跟樹都來聽！那小驢子也會來！|The birds and the trees came to listen! Then donkeys would come, too!
g|happy|小黑會坐第一排，然後吃掉別人的帽子！|Blackie would sit in the front row, and eat somebody's hat!
@shirin
g|lovestruck|照她哼錯的唱……這比說「我愛你」還厲害……|He sang it with her mistake in it… That beats "I love you"…
g|happy|我現在就要去哼錯一首給 Kamran 聽！|I'm going to go and hum something wrong at Kamran, right now!

# 2
s|forest
a|idle|結婚後沒幾天，尤麗狄絲跟朋友去草地上散步。|A few days after the wedding, Eurydice went walking in a meadow with her friends.
a|sad|草裡有一條蛇，她沒有看到。蛇咬了她的腳跟。|There was a snake in the grass, and she didn't see it. It bit her on the heel.
a|sad|朋友跑去叫奧菲斯。他跑到的時候，她已經走了。|Her friends ran to fetch Orpheus. By the time he got there, she was gone.
a|sad|他們沒有說到再見。|They never got to say goodbye.
a|sad|我每次都會想到去叫他的那個朋友。她一路跑，不知道要怎麼說。|I always think of the friend who ran to fetch him. All the way there, not knowing how to say it.
s|private-courtyard-dusk
a|sad|奧菲斯彈琴，彈了好幾天。鳥跟樹都聽哭了，可是沒有用。|Orpheus played for days and days. The birds wept, and so did the trees. It didn't help.
a|idle|後來他收起琴，說：「那我去接她。」|Then he picked up his lyre. "I'll go and fetch her, then," he said.
@nadir
g|sad|怎麼那麼突然。|That was so sudden.
g|idle|……我以後走草地，會先拿棍子敲一敲。|…From now on, I'll tap the grass with a stick before I walk through it.
@ahd
g|sad|……|…
g|idle|「我去接她」。他說得好像她在隔壁村。|"I'll go and fetch her." You'd think she was in the next village.
@vellamo
g|sad|才幾天……賀禮都還沒有拆完吧。|Only a few days… They can't even have opened all the presents.
g|idle|我本來想吐槽的。這段先不要。|I had a joke ready. I'll leave it out of this part.
@mizan
g|sad|沒有說到再見。那句話就一直留在他那裡。|They never said goodbye. So he's still got it with him.
g|idle|他是去把那句話交給她的。|He's going down there to give it to her.
@chandani
g|sad|不要……他們才剛結婚……|No… They'd only just got married…
g|idle|去接她！走！我也要去！|Go and get her! Come on! I'm going, too!
@shirin
g|sad|（已經拿起第一條手帕）|(already on the first handkerchief)
g|sad|那個去叫人的朋友，後來有沒有人陪她……|That friend who ran for him… Did anybody sit with her afterwards…

# 3
s|cave
a|idle|在他們的傳說裡，死去的人都住在地底下。有個山洞可以走下去。|People there say that all the dead live under the earth. There's a cave that leads down.
a|idle|沒有活人走進去過。奧菲斯抱著琴，走進去了。|No living person had ever gone in. Orpheus held on to his lyre, and went.
s|cave-dusk
a|idle|底下有一條黑色的河。船夫說：「活人不可以上船。」|At the bottom there was a black river. "I don't take the living," said the ferryman.
a|idle|奧菲斯沒有跟他吵，只是坐下來唱歌。唱完了，船夫把船靠了過來。|Orpheus didn't argue. He sat down and sang. When he'd finished, the ferryman brought the boat in.
a|happy|河的對面有一隻看門的狗，有三個頭。三個頭都睡著了。|On the other side was a guard dog with three heads. All three of them fell asleep.
a|idle|有個人在受罰，要推一塊大石頭，永遠不能休息。他坐在石頭上聽。|There was a man being punished. He had to push a great stone for ever. He sat down on it, and listened.
a|sad|如果是我寫，會讓奧菲斯多唱一首。那個人好難得可以坐下來。|If I were writing it, Orpheus would sing one more. It wasn't often that man got to sit down.
@nadir
g|surprised|三個頭同時睡著？！還是一個一個？！|Did all three heads fall asleep at once?! Or one at a time?!
g|nervous|底下那麼黑……他都沒有帶燈……|It's so dark down there… And he didn't even take a lamp…
@ahd
g|idle|他沒有帶刀。|He didn't take a sword.
g|idle|我會帶。可是帶刀的話，船夫不會讓我上船。|I would have. But then the ferryman wouldn't have let me on.
@vellamo
g|happy|不吵架，不殺價，坐下來唱歌。船夫一定沒遇過！|He didn't argue, and he didn't haggle. He sat down and sang. I bet that ferryman had never seen that!
g|idle|那個船夫，大概也沒有人唱歌給他聽過。|I don't suppose anybody had ever sung to him before.
@mizan
g|idle|推石頭的人停下來了。永遠的事情，也停了一下。|The man with the stone stopped. Even for ever stopped for a bit.
g|happy|三個頭的狗，我想畫。|I'd like to draw the dog with three heads.
@chandani
g|surprised|三個頭的狗狗！那要摸三次！|A dog with three heads! You'd have to pat it three times!
g|nervous|我怕大狗……可是睡著的可以摸一下下……|I'm scared of big dogs… But I could pat it a tiny bit if it was asleep…
@shirin
g|sad|連受罰的人都坐下來聽……|Even the man who was being punished sat down to listen…
g|idle|聽音樂的時候真的會這樣。忘記自己在做什麼。|Music really does do that. You forget what you were doing.

# 4
s|palace-hall-dusk
a|idle|最底下坐著國王和王后。他們管所有死去的人。|At the very bottom sat a king and a queen. They ruled over all the dead.
a|idle|奧菲斯唱：「我們最後都會來這裡。我只是想借她一段時間。」|"We all come to you in the end," sang Orpheus. "I only want to borrow her for a while."
a|idle|他又唱：「如果不行，我就不回去了。你們留下兩個人。」|"And if you say no," he sang, "I won't go home. You can keep us both."
a|idle|他唱到那首被她哼錯的歌。整個大廳都安靜了。|Then he sang the song that she used to get wrong. The whole hall went quiet.
a|sad|王后把臉轉了過去。國王看看她，說：「帶她走吧。」|The queen turned her face away. The king looked at her. "Take her home," he said.
a|idle|國王說：「她會走在你後面。走到外面以前，不可以回頭看她。」|"She'll walk behind you," said the king. "Don't look back at her until you're outside."
a|sad|國王說：「你一回頭，她就會回到這裡。」|"If you look back," said the king, "she'll come back to us."
@nadir
g|idle|為什麼要這個條件？國王是在測試什麼？|Why that condition? What's the king testing?
a|idle|故事裡沒有說。|The story doesn't say.
g|idle|……沒有說的那種，最讓人睡不著。|…It's always the things they don't say that keep you awake.
@ahd
g|angry|讓她走前面就好了。|He should let her walk in front.
g|idle|那樣他一直看得到她。這個條件，是故意的。|Then he could see her the whole way. They chose that condition on purpose.
@vellamo
g|idle|「借她一段時間」。這句是高手。他沒有要對方虧本。|"Borrow her for a while." That's clever. He isn't asking them to take a loss.
g|nervous|可是那個條件……合約裡最短的那一行，通常最可怕。|That condition, though… It's always the shortest line in a contract that gets you.
@mizan
g|idle|王后轉過去了。國王是看著她答應的。|The queen turned away. The king was looking at her when he said yes.
g|idle|他也有一個想看的人。|He's got somebody he likes to look at, too.
@chandani
g|happy|答應了！！國王好好！！王后也好好！！|He said yes!! He's so nice!! She's so nice, too!!
g|nervous|不能回頭喔……我帶小驢子走路，一直都在回頭耶……|He mustn't look back… I look back all the time when I'm walking the donkeys…
@shirin
g|lovestruck|「如果不行，我就不回去了」！！|"If you say no, I won't go home"!!
g|sad|第二條手帕……我以為可以撐到最後的……|There goes the second handkerchief… I thought it'd last till the end…

# 5
s|cave-dusk|wind
a|idle|他們開始往上走。奧菲斯在前面，尤麗狄絲在後面。|They began to climb. Orpheus went first, and Eurydice came behind.
a|idle|路又陡又黑，還有霧。兩個人都不可以說話。|The path was steep and dark, and full of mist. Neither of them was allowed to speak.
a|sad|她的腳跟還有傷。她走得慢。|There was still a wound in her heel. She was slow.
a|idle|奧菲斯一直聽。他聽到自己的腳步，聽到風。沒有別的了。|Orpheus kept listening. He could hear his own feet, and the wind. There was nothing else.
s|cave|wind
a|idle|走了好長一段路，前面有一點亮亮的。是出口。|They'd come a very long way. There was a bit of light ahead. It was the way out.
a|idle|再走幾步，就到外面了。|Only a few more steps, and they'd be outside.
a|sad|奧菲斯回頭了。|And Orpheus looked back.
@nadir
g|sad|……就差幾步。|…Only a few more steps.
g|nervous|我早就知道他會回頭。你一開始就說了。為什麼我還是嚇一跳。|I knew he'd do it. You told me at the start. Why did it still make me jump?
@ahd
g|sad|……|…
g|idle|前面那麼長，他都忍住了。|He'd held out all that way.
@vellamo
g|sad|不要啊……就快到了……|Oh, no… They were nearly there…
g|idle|我明明知道結局，剛才還是在心裡一直跟他說：「不要回頭。」|I knew the ending, and I was still telling him in my head, "Don't look back."
@mizan
g|sad|轉的地方在這裡。離亮的地方好近。|So that's where it turns. It's so close to the light.
g|idle|我以為會在中間，最黑的地方。|I thought it'd be in the middle, where it's darkest.
@chandani
g|sad|（把臉埋在 Ariadne 的袖子裡）|(hiding her face in Ariadne's sleeve)
g|sad|為什麼啦……|But why…
@shirin
g|sad|（一直搖頭，說不出話）|(shaking her head, unable to speak)
g|sad|……你說他為什麼。你快說。|…Tell me why he did it. Tell me.

# fork
a|idle|他為什麼回頭？兩千年來，說故事的人都答得不一樣。|Why did he look back? For two thousand years, storytellers have all given different answers.
a|idle|我也想了好多次。每次想的都不一樣。|I've thought about it many times, too. I never come up with the same thing.
a|idle|今天換你選。你覺得是為什麼？|You choose today. Why do you think he did it?

# end love
s|cave|wind
a|idle|他沒有懷疑她在不在。他知道她在。|He never doubted that she was there. He knew she was.
a|sad|他只是太想看她了。想得忘記了那個條件。|He only wanted to see her so much. He wanted it so much that he forgot the condition.
a|idle|他們看到了對方。就一下子。|They saw each other. It was only for a moment.
a|sad|他伸手去拉她，只摸到霧。|He reached for her, and there was only mist.
a|sad|她說：「再見。」聲音好小，他差一點沒聽到。|"Goodbye," she said, so faintly that he almost missed it.
a|sad|她沒有怪他。能怪他什麼呢？怪他太愛她嗎？|She didn't blame him. What could she blame him for? For loving her too much?
a|sad|奧菲斯又跑回河邊。這一次，船夫不肯載他了。|Orpheus ran back to the river. This time the ferryman wouldn't take him.
s|farmland-dusk
a|idle|他一直唱歌，再也沒有喜歡別人。最後，他也去了地底下。|He went on singing, and never loved anybody else. And in the end he went under the earth, too.
a|happy|他們在那裡散步，輪流走前面。他可以一直回頭看她。|They go for walks down there, and take turns in front. He can look back at her as often as he likes.
@after
a|sad|那個船夫第二次沒有讓他上船。他把船划到河中間，沒有回頭。|The ferryman said no, that second time. He rowed out to the middle of the river, and didn't look round.
a|sad|我總覺得，他是不想讓奧菲斯看到他的臉。|I always feel that he didn't want Orpheus to see his face.
@nadir
g|idle|所以最後，那個條件不見了。|So in the end, the condition was gone.
a|idle|嗯。可以一直看。|Mm. He can look all he wants.
g|happy|姊，天上有他的琴喔！聽說是神放上去的！|His lyre's up in the sky, you know! People there say the gods put it there!
g|idle|我們看同一群星星，叫它「落下來的鷹」。旁邊那顆好亮。|We look at the same stars, and call them the Falling Eagle. There's a very bright one.
a|surprised|就是夏天在最上面的那一顆？|The one right overhead in summer?
g|happy|對！夏天我指給你看！|That's it! I'll show you in the summer!
g|nervous|……你走後面也沒關係。我會一直回頭看你有沒有跟上。|…You can walk behind me. I'll keep looking back to see if you're there.
@ahd
g|sad|她沒有怪他。|She didn't blame him.
a|idle|嗯。你會怪他嗎？|Mm. Would you?
g|idle|……不會。|…No.
g|idle|如果我是走後面的，看到他回頭，我會知道他有來。這樣就可以了。|If I were the one behind, and he looked back, I'd know he'd come for me. That'd be enough.
a|sad|如果你是走前面的呢？|And if you were the one in front?
g|headache|我會走到外面。然後站在那裡，不敢回頭。|I'd get outside. And then I'd stand there, and not dare to look.
@vellamo
g|sad|一輩子的歌，換一個下子……|A whole lifetime of songs, for one moment…
g|idle|如果有人問我划不划算，我應該說不划算。|If you asked me whether it was worth it, I ought to say no.
a|idle|可是？|But?
g|sad|可是他看到她了耶。|But he did see her.
g|happy|好啦，最後那個散步，你不可以刪掉！那是整個故事的本錢！|All right. That walk at the end, don't you dare cut it! The whole story rests on it!
a|happy|我不會刪。那是兩千年前的人就寫好的。|I won't. Somebody wrote it two thousand years ago.
@mizan
g|idle|他們最後走路，會換前面跟後面。|When they go for walks at the end, they take turns in front.
a|idle|嗯。|Mm.
g|happy|那就不是一條線了。是辮子。|Then it isn't one line any more. It's a braid.
a|surprised|……好漂亮。|…That's beautiful.
g|idle|你想問我會不會回頭。|You were going to ask if I'd look back.
a|nervous|我還沒有問。|I hadn't asked yet.
g|happy|會。我想看的東西，我都忍不住。|I would. When there's something I want to see, I can't help it.
@chandani
g|sad|他只是想看她一下下……|He only wanted one little look…
a|sad|嗯。|Mm.
g|sad|我也會！我一定第一步就回頭了！|I'd have done it, too! I'd have looked on the very first step!
a|idle|那你要怎麼帶她出來？|Then how would you get her out?
g|happy|我倒著走！|I'd walk backwards!
a|surprised|……那樣就一直看著她了，不行。|…But then you'd be looking at her the whole time. You can't.
g|happy|那我閉著眼睛倒著走！然後手給她牽！|Then I'd walk backwards with my eyes shut! And hold out my hands!
@shirin
g|sad|「再見」說得好小聲……他差一點沒有聽到……|"Goodbye," so faintly… And he almost didn't hear…
a|sad|上次他們沒有說到。這次說到了。|They never got to say it the first time. This time they did.
g|surprised|……你不要再說了，我的手帕全都濕了。|…Stop it. I haven't got a dry handkerchief left.
g|idle|如果是我，我會回頭。我知道我會。|I'd look back. I know I would.
g|happy|可是後來可以一直散步！一直看！那我可以！我願意等！|But then they get to walk for ever! And look all they like! I could do that! I'd wait!
a|happy|我也喜歡那一段。|I like that part, too.

# end doubt
s|cave-dusk|wind
a|idle|他一直在等一個聲音。一點點就好。|He'd been waiting for a sound. Any little sound would do.
a|nervous|越走越安靜。他心想：「國王會不會騙我？她是不是沒有來？」|It only got quieter. "What if the king lied?" he thought. "What if she was never there?"
a|idle|他想，如果走到外面，後面沒有人，他就再也進不來了。|If he got outside and there was nobody behind him, he'd never be able to get back in.
a|sad|所以他回頭了，在還來得及的地方。|So he looked back, while he thought there was still time.
s|cave|wind
a|sad|她就在後面，只差一步。她的手已經伸出來了。|She was there. She was one step behind him, with her hand held out.
a|sad|然後她就被霧帶走了。|And then the mist took her.
a|idle|也有人說那從頭到尾只是一個影子。神沒有把真的她還給他。|Some say it was only ever a shadow. The gods had never given him the real one.
a|sad|他到底有沒有被騙，沒有人知道。他自己也不知道。|Nobody knows if he'd been tricked. He didn't know himself.
@after
a|sad|尤麗狄絲一路上都看著他的背。她知道他聽不到。|All the way up, Eurydice was looking at his back. She knew he couldn't hear her.
a|sad|她也不可以說話。她大概走得很用力，想踩出一點聲音。|She wasn't allowed to speak, either. I think she was treading as hard as she could, to make a noise.
a|sad|如果是我寫，會讓她踢到一顆小石頭。一顆就好。|If I were writing it, I'd let her kick a pebble. Just one.
@nadir
g|idle|他沒有證據。看不到，聽不到，也不能問。|He had no evidence. He couldn't see, and he couldn't hear, and he couldn't ask.
a|idle|換成你，你會怎麼辦？|What would you have done?
g|nervous|……我會一直算步數。算到五百的時候，大概就回頭了。|…I'd have counted my steps. I think I'd have looked at about five hundred.
a|sad|我也不知道我可以算到幾。|I don't know how far I'd get, either.
g|idle|以前晚上我不敢睡，都會叫你一聲。你只要「嗯」一下，我就好了。|When I was scared at night, I used to call you. You only had to say "mm", and I was all right.
a|idle|嗯。|Mm.
g|happy|對，就是這個。他只差這個。|Yes. Just like that. It's all he needed.
@ahd
g|angry|國王應該讓他聽到腳步聲。|The king should've let him hear her footsteps.
a|idle|你覺得是國王不好？|You think it's the king's fault?
g|idle|不讓人看，不讓人聽，不讓人問，卻要他相信。這不公平。|He can't look, or listen, or ask, and then he's told to trust them. That isn't fair.
a|sad|……我沒有這樣想過。|…I'd never thought of it like that.
g|idle|你走我後面的時候，可以拉我的衣服。|When you walk behind me, you can hold on to my sleeve.
g|nervous|……我是指，如果路很黑。|…I mean, if it's dark.
a|happy|好。|All right.
@vellamo
g|sad|手都伸出來了……只差一步……|She'd got her hand out… One step away…
g|idle|帶商隊走夜路，最怕的就是後面沒有聲音。|When you lead a caravan at night, silence behind you is the worst thing there is.
a|idle|那你們怎麼辦？|What do you do?
g|happy|所以駱駝都要掛鈴鐺啊！|That's why camels wear bells!
g|sad|……早知道他帶的不是琴，是鈴鐺就好了。|…If only he'd brought a bell down there, and not a lyre.
a|surprised|這句可以借我寫在旁邊嗎？|Can I borrow that, for the margin?
g|idle|拿去吧。今天不收錢。|It's yours. No charge today.
@mizan
g|idle|影子，跟真的她。他回頭以前，兩個是一樣的。|A shadow, or the real one. Before he looks back, they're both the same.
a|sad|嗯。他分不出來。|Mm. He can't tell.
g|idle|不看，就永遠兩個都是。看了，就只剩一個。|If he doesn't look, it's always both. If he looks, there's only one.
g|sad|他想知道是哪一個。|He wanted to know which.
a|idle|你會想知道嗎？|Would you want to?
g|idle|……有些事情，我可以不知道。那樣它還在。|…There are some things I don't need to know. That way they're still there.
@chandani
g|sad|她有在啊！她一直都在啊！|But she was there! She was there all the time!
a|sad|嗯。可是他聽不到。|Mm. But he couldn't hear her.
g|idle|小驢子走路，我會叫名字。叫了牠就會「嗚」一聲。|When I'm walking the donkeys, I call their names. And they go "hee" back at me.
g|sad|他們不可以叫……那好可怕喔……|They weren't allowed to call… That's so scary…
a|idle|如果我走你後面，你想怎麼知道是我？|If I were behind you, how would you want to know it was me?
g|happy|你一定會踢到東西！我一聽就知道！|You'd be sure to trip over something! I'd know right away!
a|nervous|……也對。|…That's true.
@shirin
g|sad|我懂他。完全沒有消息的時候，什麼都會想。|I know how he felt. When there isn't any word at all, you think of everything.
a|sad|嗯。|Mm.
g|idle|等信的人都這樣。第一天笑笑的，第十天就問我是不是弄丟了。|People waiting for letters are like that. They smile on the first day. By the tenth, they ask if I've lost it.
g|idle|他們不是不相信那個人。是太安靜了。|It isn't that they don't trust the person. It's just too quiet.
a|idle|你都怎麼跟他們說？|What do you say to them?
g|happy|我說：「信在路上走得很用力，只是你聽不到。」|I say, "Your letter's on its way, walking as hard as it can. You just can't hear it."
a|surprised|……跟尤麗狄絲一樣。|…Just like Eurydice.

# end called
s|cave-dusk|wind
a|nervous|這個書上沒有。是我自己想的，寫在頁邊。|This one isn't in any book. I thought of it myself, and wrote it in the margin.
a|idle|大家都問他為什麼回頭。沒有人問走在後面的她。|Everybody asks why he looked back. Nobody asks about her, walking behind.
a|sad|她的腳跟越來越痛。她看著那一點亮光，知道自己走不到了。|Her heel hurt more and more. She looked at that bit of light, and she knew she wouldn't reach it.
a|idle|她想起草地上那一天。那時候她走得太快，什麼都沒有跟他說。|She thought of that day in the meadow. She'd gone so quickly then, and hadn't told him anything.
a|idle|他就要走到外面了。再不叫，又要來不及了。|He was almost outside. If she didn't call him now, it'd be too late again.
s|cave|wind
a|sad|所以她開口了。她哼了那首歌，哼錯的那一種。|So she broke the silence. She hummed the song, the way she always got it wrong.
a|idle|奧菲斯聽了一下，就懂了。他慢慢回頭。|Orpheus listened, and he understood. Slowly, he looked back.
a|happy|他看到她在笑。她說：「再見。這次有說到了。」|He saw that she was smiling. "Goodbye," she said. "I got to say it this time."
@after
a|sad|這樣寫，他就沒有做錯什麼。她也不是被弄丟的。|Told like this, he didn't do anything wrong. And she wasn't just somebody who got lost.
a|idle|我不知道這樣有沒有比較好。只是她有說到一句話。|I don't know if it's any better. But at least she gets to say something.
@nadir
g|sad|……所以他是聽到了才回頭的。|…So he looked back because he heard her.
a|idle|嗯。|Mm.
g|idle|前面說兩個人都不可以說話。哼歌算不算說話？|You said that neither of them was allowed to speak. Does humming count?
a|surprised|……我沒有想到這個。|…I hadn't thought of that.
g|happy|不算吧！沒有字！國王沒有規定！|I don't think it does! There aren't any words! The king never said!
g|idle|姊，你寫的這個，我比較喜歡。因為她有決定一件事。|I like yours better. Because she got to decide something.
@ahd
g|sad|她知道走不到了，還是走了那麼長。|She knew she wouldn't make it, and she still walked all that way.
a|sad|嗯。陪他走到門口。|Mm. She saw him to the door.
g|idle|……|…
g|idle|如果是我走不動，我也會叫你。不會讓你自己走出去才發現。|If I couldn't go on, I'd call you, too. I wouldn't let you find out when you got outside.
a|surprised|你走不動，我會回去背你。|If you couldn't go on, I'd come back and carry you.
g|surprised|你背不動。|You couldn't lift me.
a|nervous|……我會慢慢拖。|…I'd drag you. Slowly.
g|happy|……好。|…All right.
@vellamo
g|surprised|等一下。這個是你寫的？！|Wait. You wrote this?!
a|nervous|嗯。不好嗎？|Mm. Is it bad?
g|sad|前面那個哼錯的歌，原來是埋在這裡用的……|So that's what the wrong tune was for, back at the beginning…
g|angry|你什麼時候學會這樣埋東西的？！我都沒有發現！|When did you learn to plant things like that?! I never noticed!
g|happy|今天不打分數。這種的，打分數就太小氣了。|I'm not giving it a mark. It'd be mean to put a number on that one.
a|happy|……謝謝老師。|…Thank you, teacher.
@mizan
g|happy|歌裡面彎的那個地方。她用那個叫他。|The bend in the song. That's what she called him with.
a|happy|你記得。|You remembered.
g|idle|只有他們兩個知道在哪裡。所以一聽就知道是她，不是影子。|Only the two of them knew where it was. So he knew it was her, and not a shadow.
a|surprised|……我寫的時候，沒有想到這一點。|…I didn't think of that when I wrote it.
g|happy|形狀自己會長出來。你先把它放在那裡就好。|Shapes grow by themselves. You only have to put them down.
a|idle|嗯。我記下來。|Mm. I'll write that down.
@chandani
g|sad|她有笑……|She was smiling…
a|idle|嗯。她有說到。|Mm. She got to say it.
g|sad|我還是想要他們一起回家啦……|I still wish they'd both gone home…
a|sad|我也想。英國有一首老歌，他是國王，他們真的一起回家了。|So do I. In an old poem from England, he's a king, and they really do go home together.
g|surprised|真的？！有這種的？！|Really?! There is one like that?!
g|happy|那我今天晚上睡覺，要先想那個！|Then I'll think of that one before I go to sleep tonight!
a|happy|好。我也是。|All right. So will I.
@shirin
g|sad|她哼錯的那首……她用那個叫他……（哭到說不下去）|She hummed it wrong… That's how she called him… (crying too hard to go on)
a|nervous|茶、茶給你。|T-tea. Have some tea.
g|sad|以前大家都說是他太笨，忍不住。我都替他生氣。|Everyone always says he was a fool who couldn't wait. It makes me so cross for him.
g|happy|原來是他們兩個一起決定的。這樣我可以。|So they decided it together. I can live with that.
a|idle|你剛剛說要去哼錯一首給 Kamran 聽。|You said you'd go and hum something wrong at Kamran.
g|nervous|……現在這樣說起來，責任好重大喔！|…It sounds like such a responsibility now!
`
});
