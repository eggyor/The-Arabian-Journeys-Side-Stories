/* 〈換皮的媽媽〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   這篇不出題,跟〈奧菲斯回頭〉一樣。講變老和離開,調子安靜,不要嚇人,也不要說誰做錯了。
   第五段停在媽媽手上拿著舊的皮。結尾:為了他不哭(書裡的說法)／沒有人會走的島(同一群島的另一個傳說,請死神來)／那是我的臉(Ariadne 自己想的)。
   孩子替皺紋取名字、唱歌、鄰居說的話,都是 Ariadne 加的。
   討論時不要提到 Ariadne 的母親,也不要讓 Ahd 說起家人。 */
TEA.stories.push({
  id: 'new-skin',
  title: '換皮的媽媽|The Mother Who Changed Her Skin',
  blurb: '很早以前，人老了可以把舊的皮脫下來，像螃蟹一樣，變回年輕的樣子。有一位媽媽也去換了。回到家，她的孩子不認得她。|Long ago, when people grew old they could slip off their skins, like crabs, and be young again. One mother did it, too. When she came home, her child didn\'t know her.',
  region: 'pacific', place: '萬那杜|Vanuatu',
  origin: '南太平洋班克斯群島的傳說，說明人為什麼會老，會離開。十九世紀末，一位在島上住了很多年的英國人把它寫下來。附近好幾座島，都有很像的故事。|A legend of the Banks Islands, in the South Pacific, about why people grow old and die. An Englishman who\'d lived there for years wrote it down at the end of the nineteenth century. There are stories very like it on other islands nearby.',
  history: '有的島說，不認得她的是兩個兒子；有的說，是傳話的人把話說反了，結果會換皮的變成了蛇。班克斯群島還有另一個說法：大家都不走，田永遠是老人的，只好去把死神請來。孩子替皺紋取名字，還有第三個結局，是 Ariadne 加的。|On one island it\'s two grown sons who don\'t know her. On another, a messenger got it the wrong way round, and so it\'s the snakes who change their skins. The Banks Islands have a second story, too: nobody ever left, the old kept all the land, and in the end they had to send for Death. The names of the wrinkles, and the third ending, are Ariadne\'s.',
  parts: ['換皮的日子', '會說話的皺紋', '小河', '不認識的人', '蘆葦旁邊'],
  endings: [
    { id: 'child', title: '為了他不哭|So He Wouldn\'t Cry', hint: '島上的人都是這樣說的：她把舊的皮穿回去了。|What they say on the islands: she put the old skin back on.', source: '班克斯群島的傳說，十九世紀記錄|a legend of the Banks Islands, recorded in the 19th century' },
    { id: 'nobody', title: '沒有人會走的島|The Island Nobody Left', hint: '同一群島的另一個故事。如果大家都一直換下去呢？|Another story from the same islands. What if they\'d all gone on changing?', source: '班克斯群島，夸特請死神來的傳說|the Banks Islands legend of how Qat sent for Death' },
    { id: 'face', title: '那是我的臉|That\'s My Face', hint: 'Ariadne 的想法：也許不全是為了孩子。|Ariadne\'s own idea: perhaps it wasn\'t only for the child.', source: 'Ariadne 的頁邊註|Ariadne\'s marginalia' }
  ],
  script: `
# open
a|idle|今天的故事比較安靜。是一位媽媽，還有她的孩子。|It's a quiet one today. It's about a mother and her child.
a|idle|今天沒有要你猜的。你聽就好。|There's nothing to guess this time. Just listen.
@nadir
g|surprised|沒有題目？！|No questions?!
a|happy|沒有。你可以自己出。|No. You can make up your own.
g|idle|好。那我把筆記本闔起來。|All right. I'll shut my notebook, then.
@ahd
g|idle|好。|All right.
a|idle|說到一半，你想停也可以。|If you'd like to stop halfway, we can.
g|happy|不會。你倒茶，我聽。|I shan't. You pour, and I'll listen.
@vellamo
g|happy|安靜的？那我把鈴鐺拿下來！|A quiet one? Then I'll take my bells off!
g|idle|（把腰帶上的小鈴鐺一個一個拿下來，放在桌上）|(taking the little bells off her belt, one by one, and setting them on the table)
a|happy|謝謝。你可以留一個。|Thank you. You can keep one on.
@mizan
g|happy|嗯。我喜歡沒有題目的。|Mm. I like it when there aren't any questions.
a|idle|今天的故事裡，有好多線。|There are a lot of lines in this one.
g|idle|畫的那種？|The kind that you draw?
@chandani
g|happy|媽媽跟孩子！我喜歡！|A mother and a child! I like that!
g|idle|安靜的話，我可以小聲說「哇」嗎？|If it's quiet, am I allowed to say "wow" softly?
a|happy|可以。|You are.
@shirin
g|sad|媽媽……你先等一下，我去洗手，把手帕攤開。|A mother… Wait a moment. Let me wash my hands, and lay out my handkerchiefs.
a|nervous|我、我還沒有開始。|I h-haven't started yet.
g|sad|我知道。我先準備。|I know. I'm getting ready.

# recap
a|idle|前面我說快一點。|I'll go quickly over the first part.
s|shoreline|ocean
a|idle|那時候，人老了會去河邊把舊的皮脫下來，變回年輕的樣子。沒有人會死。|In those days, when people grew old, they went to the river and slipped off their skins, and were young again. Nobody died.
a|idle|孩子每天晚上都要摸媽媽的皺紋才睡。他給每一條都取了名字：「哈哈」，「等一下」，「吃飯了」。|Every night the boy touched his mother's wrinkles before he slept. He'd named them all. Ha Ha, and In A Minute, and Dinner's Ready.
a|idle|有一位媽媽去換了。回到家，孩子不認得她，一直哭，要找媽媽。|One mother went and did it. When she came home her child didn't know her. He cried and cried for his mother.
s|forest-dusk
a|sad|她走回河邊。舊的皮沒有漂走，勾在蘆葦上。她把它拿在手上。|She went back to the river. The old skin hadn't floated away. It had caught on the reeds. She stood there with it in her hands.
@nadir
g|idle|我記得。我那天回家，看了自己的手好久。|I remember. I went home that day, and looked at my hands for ages.
@ahd
g|idle|她手上拿著。後來呢。|It's in her hands. And then?
@vellamo
g|idle|（先把鈴鐺拿下來，放好）這次我記得了。說吧。|(taking off her bells first, and putting them by) I remembered this time. Go on.
@mizan
g|idle|水在流。她站著。我一直記得這一張。|The water's moving, and she's standing still. I keep seeing it.
@chandani
g|sad|（小聲）那個孩子還在哭嗎？|(softly) Is he still crying?
a|idle|嗯。她聽得到。|Mm. She can hear him.
@shirin
g|sad|我準備好了。五條。說吧。|I'm ready. There are five of them. Go on.

# 1
s|shoreline|ocean
a|idle|很早很早以前，南邊的海上有一群小島。那裡的人不會死。|A very, very long time ago there were some small islands in the southern sea. And the people there never died.
a|idle|他們會老。頭髮會白，背會彎，走路會慢。可是老到不想再老了，就去河邊。|They did grow old. Their hair went white, and their backs bent, and they walked slowly. But when they were as old as they cared to be, they went to the river.
a|happy|像螃蟹脫殼一樣，把舊的皮整張脫下來，放進水裡，讓它漂走。走回家的時候，又是十八歲了。|They slipped off their old skins, the way a crab does, and laid them on the water, and let them float away. And by the time they'd walked home, they were eighteen again.
a|happy|鄰居看到了，就說：「你換啦？」「換啦，好涼快。」跟剪頭髮差不多。|"You've changed, then?" the neighbours would say. "I have, and it's lovely and cool." It was rather like getting a haircut.
a|idle|沒有人覺得奇怪。螃蟹會換，蛇會換，人也會換。本來就是這樣的。|Nobody thought it was odd. Crabs did it, and snakes did it, and people did it. That was just how things were.
a|idle|如果是我寫，我會想知道他們過不過生日。從十八歲再開始數，還是接著數？|If I'd written it, I'd want to know about birthdays. Did they start again from eighteen, or keep on counting?
@nadir
g|happy|螃蟹真的會！我養過一隻！我以為牠死了，結果牠站在自己的旁邊！|Crabs really do! I had one, once! I thought that it was dead, and there it was, standing beside itself!
g|idle|剛換完的時候殼是軟的，牠躲在石頭下面，不給人看。|Its shell was all soft, just after. It hid under a stone, and wouldn't let anybody look.
@ahd
g|idle|不會死。|They never died.
g|idle|那他們說再見的時候，應該都說得很隨便。|Then I don't suppose they took much trouble over goodbyes.
@vellamo
g|happy|「你換啦？」「換啦。」哈，好像在說換了一頂帽子。|"You've changed, then?" "I have." Ha. It's as if they'd bought a hat.
g|idle|……我會接著數。每一年都是我走過來的，一年都不要少。|…I'd keep on counting. I walked through every one of those years. I'm not giving any back.
@mizan
g|idle|河裡會有好多舊的皮，慢慢漂。|There'd be so many old skins in that river, drifting.
g|idle|漂到海裡，魚會看到好多以前的人。|They'd drift out to sea. And the fish would see all the people they used to be.
@chandani
g|happy|（小聲）哇。|(softly) Wow.
g|happy|驢子也會換毛！春天的時候掉好多！鳥都來撿去做窩！|Donkeys change their coats, too! There's such a lot of it in spring! The birds come and take it for their nests!
@shirin
g|idle|沒有人會死……那就不用趕快說「我愛你」了。明天說也可以，一百年以後說也可以。|Nobody died… So you needn't hurry to say, "I love you." Tomorrow would do. Or in a hundred years.
g|sad|那會不會一直都沒有說？|Then what if you never got round to it?

# 2
s|farmland
a|idle|島上有一位媽媽，帶著一個小小的孩子。她很晚才有這個孩子，生他的時候，頭髮已經有一點白了。|There was a mother on the island who had one small child. He'd come late. Her hair was already a little grey when he was born.
a|happy|孩子每天睡覺以前，都要摸媽媽的臉。他說，媽媽的臉上有好多小河。|Every night, before he went to sleep, he had to touch his mother's face. It was full of little rivers, he said.
a|happy|他給每一條都取了名字。眼睛旁邊的叫「哈哈」，因為她一笑，那裡就會跑出來。|He'd given each of them a name. The ones beside her eyes were called Ha Ha, because they came out when she laughed.
a|idle|額頭上的叫「等一下」。那是她每次說「等一下，我在忙」的時候，皺出來的。|The one on her forehead was called In A Minute. It came when she said, "In a minute, I'm busy."
a|happy|嘴巴旁邊的叫「吃飯了」。她每天站在門口喊他，喊了好幾年。|The ones beside her mouth were called Dinner's Ready. She'd stood at the door and called him, every day, for years.
a|idle|他用小小的手指頭，從第一條走到最後一條。走完，就睡著了。|He'd walk one small finger from the first of them to the last. And by the time he got there, he'd be asleep.
a|happy|書裡沒有這一段。取名字是我自己加的。我想先讓你認識她的臉。|This part isn't in the book. I made up the names. I wanted you to know her face first.
@nadir
g|happy|「等一下」！！姊，你也有這一條！就在這裡！|In A Minute!! You've got that one, too, sis! It's right here!
a|surprised|有、有嗎？！|H-have I?!
g|idle|是我弄出來的吧。……對不起。可是我覺得很好看。|I expect that it was me. …Sorry. I think it's nice, though.
@ahd
g|idle|（看了看自己的手）|(looking at her own hands)
g|idle|手也有。這條是繩子，這條是冬天。沒有取過名字。|Hands have them, too. This one's rope. This one's winter. I never gave them names.
a|happy|剛剛取了。|You just did.
@vellamo
g|happy|我眼睛旁邊這個，叫「太陽好大」！這個叫「這次一定賺」！|These, beside my eyes, are called Too Much Sun! And this one's This Time We'll Be Rich!
g|idle|……有名字以後，好像就不想用油去擦掉了。|…Now that they've got names, I don't think that I want to rub cream on them.
@mizan
g|happy|他會看。大家都看臉，他看線。|He knows how to look. Everyone else sees a face. He sees the lines.
g|idle|一個人慢慢畫，畫好多年，自己都不知道。|You go on drawing them for years and years, and you never know that you're doing it.
@chandani
g|happy|（小聲）好可愛喔……|(softly) That's so sweet…
g|idle|小黑鼻子上有一條白白的，是小時候撞到門。我也會摸那裡牠才睡。|Blackie's got a white line on his nose. He walked into a door when he was little. I stroke it, and he goes to sleep.
@shirin
g|sad|「吃飯了」……第一條手帕……|Dinner's Ready… That's the first handkerchief…
g|sad|我媽媽嘴巴旁邊也有。我下次回去，要一條一條看。|My mother's got those, beside her mouth. Next time I'm home, I'm going to look at every one.

# 3
s|farmland-dusk
a|idle|媽媽的背越來越痛了。她抱著孩子走到海邊，要休息三次。鄰居都說：「你怎麼還不去換？」|The mother's back ached more and more. If she carried him down to the sea she had to rest three times. "Haven't you been to change yet?" said the neighbours.
a|idle|她說：「等一下，等孩子再大一點。」就這樣，等了一年，又一年。|"In a minute," she said. "When he's a bit bigger." And she put it off for a year, and another year.
a|nervous|有一天，孩子想要騎在她肩膀上。她蹲下去，站不起來了。|One day the boy wanted to ride on her shoulders. She knelt down, and she couldn't get up again.
a|idle|那天晚上她想好了。變年輕，就可以背著他跑。她想給他一個跑得動的媽媽。|That night she made up her mind. If she was young, she could run with him on her back. She wanted to give him a mother who could run.
s|forest|wind
a|idle|天還沒亮，她自己走到河邊。水好涼。她從頭髮開始，慢慢地，把舊的皮脫下來。|Before it was light, she went down to the river by herself. The water was cold. She began with her hair, and slowly she slipped off her old skin.
a|surprised|她站起來。背不痛了，膝蓋也不響了。她跳了一下，又跳了一下，自己笑出聲音來。|She stood up. Her back didn't hurt, and her knees didn't creak. She gave a little jump, and then another. And she laughed out loud.
a|idle|舊的皮放在水上，往下游漂走了。她沒有回頭看。誰會回頭看一頂舊帽子呢？|She laid the old skin on the water, and it floated off downstream. She didn't look back. Who'd look back at an old hat?
@nadir
g|idle|她不是想變漂亮。她是想背他。|She didn't do it to be pretty. She wanted to carry him.
g|sad|這個理由太好了。所以等一下會很難過，對不對？|That's such a good reason. So it's going to be sad, isn't it?
@ahd
g|idle|蹲下去，站不起來。那一下，她應該有嚇到。|She knelt down, and couldn't get up. That must have frightened her.
g|idle|不是為自己怕。|Not for herself.
@vellamo
g|happy|跳了一下，又跳了一下！我懂！卸完貨就是這樣！|A little jump, and then another! I know that one! It's like getting the load off!
g|idle|沒有回頭看……嗯。我也沒有回頭看過舊鞋子。……不對，我有。|She didn't look back… Mm. I never look back at old boots. …No, that's not true. I do.
@mizan
g|idle|「哈哈」漂走了。「等一下」也漂走了。|There goes Ha Ha. And there goes In A Minute.
g|sad|河不知道自己帶著什麼。|The river doesn't know what it's carrying.
@chandani
g|happy|跑得動的媽媽！好好喔！|A mother who can run! That's lovely!
g|nervous|可是她有沒有先跟孩子說？小驢子的媽媽要離開一下，都會先叫一聲。|But did she tell him first? When a mother donkey goes off for a bit, she always calls to the little one.
@shirin
g|sad|她每一次都是為了他……|It's always for him…
g|nervous|她沒有說耶。天還沒亮，他在睡覺，她想給他一個驚喜……我不敢聽下去……|She didn't tell him. It was still dark, and he was asleep, and she wanted it to be a surprise… I don't dare to hear the rest…

# 4
s|farmland
a|happy|她一路跑回家。孩子剛睡醒，坐在門口揉眼睛。|She ran the whole way home. The boy had just woken up. He was sitting in the doorway, rubbing his eyes.
a|happy|她張開手，說：「來！媽媽背你去海邊！」|She held out her arms. "Come on!" she said. "I'll carry you down to the sea!"
a|nervous|孩子看著她，往後退了一步。他說：「你是誰？」|The boy looked at her, and took a step back. "Who are you?" he said.
a|idle|她蹲下來，說：「是我啊。」他伸出小小的手指頭，摸了摸她的臉。滑滑的，一條小河都沒有。|She knelt down. "It's me," she said. He put out one small finger, and touched her face. It was quite smooth. There wasn't a river on it.
a|sad|他哭了起來。「我要媽媽！我要我的媽媽！」|He burst into tears. "I want my mother!" he said. "I want my own mother!"
a|idle|她唱他最喜歡的歌，做他最喜歡吃的芋頭。他躲在門後面，不吃，也不看她。|She sang his favourite song. She cooked the taro that he liked best. He hid behind the door, and wouldn't eat, and wouldn't look at her.
a|idle|鄰居說：「小孩子嘛，過幾天就習慣了。」我每次抄到這一句，都會停一下。|"That's children for you," said the neighbours. "He'll be used to it in a day or two." Whenever I copy out that line, I have to put down my pen.
@nadir
g|sad|他摸了，找不到。他只有那個方法可以確定啊。|He felt for them, and they weren't there. It was the only way he had of making sure.
g|idle|姊有一次把頭髮全部包起來，我六歲，我也問她是誰。她馬上就拆掉了。|You wrapped up all your hair, once, when I was six, and I asked who you were. You took it off at once, sis.
@ahd
g|idle|「過幾天就習慣了。」|"He'll be used to it in a day or two."
g|angry|這種話，都是別人在說。|It's always somebody else who says that.
@vellamo
g|sad|她高高興興跑回來的……張開手……|She came running home, so happy… with her arms out…
g|idle|我出門半年回來，隔壁的狗也對我叫。我站在自己家門口，不敢進去。……後來牠聞到我的靴子。|I came back after half a year, once, and next door's dog barked at me. I stood at my own door, and didn't dare go in. …And then it smelled my boots.
@mizan
g|idle|滑滑的臉。像一張新的紙。|A smooth face. It's like a clean sheet of paper.
g|sad|他不認得，是對的。上面還沒有寫字。|He's right not to know it. There isn't anything written there yet.
@chandani
g|sad|（小聲）他不是不乖……他在等媽媽……|(softly) He isn't being naughty… He's waiting for his mother…
g|sad|媽媽就在前面，可是他在等媽媽……|She's right there in front of him, and he's waiting for her…
@shirin
g|sad|第二條，第三條……|There goes the second, and the third…
g|sad|「我要我的媽媽」……她聽到這句，是開心還是難過？他好愛她耶。可是他推的也是她耶。|"I want my own mother…" Was she glad to hear it, or sad? He loves her so much. And it's her that he's pushing away.

# 5
s|farmland-dusk
a|idle|天黑了，孩子還坐在門口。他不肯進去。他說：「媽媽回來的時候，會找不到我。」|It grew dark, and the boy was still sitting in the doorway. He wouldn't go in. "If she comes home," he said, "she won't be able to find me."
a|sad|她站在他後面，不知道要說什麼。她明明就在這裡。|She stood behind him, and didn't know what to say. She was right there.
s|forest-dusk|wind
a|idle|她走回河邊。她想，舊的皮大概已經漂到海裡了。|She went back to the river. The old skin must be out at sea by now, she thought.
a|surprised|可是沒有。它漂了一小段，勾在一根蘆葦上，在水裡輕輕地動，好像在等她。|But it wasn't. It had only drifted a little way, and caught on a reed. It was stirring in the water, as if it was waiting for her.
a|idle|她把它拿起來。濕濕的，重重的，比她記得的還要舊。|She picked it up. It was wet, and it was heavy. It was older than she remembered.
a|idle|她用手指頭，從第一條小河，走到最後一條。「哈哈。」「等一下。」「吃飯了。」|She walked one finger from the first little river to the last. Ha Ha. In A Minute. Dinner's Ready.
a|sad|遠遠的，還聽得到孩子在哭。她拿著那張皮，站了好久。|Far off, she could still hear him crying. She stood there with the skin in her hands for a long time.
@nadir
g|sad|那根蘆葦……如果沒有那根蘆葦，就沒有得選了。|That reed… If it hadn't been for that reed, she couldn't have chosen.
g|idle|有得選，反而比較難。|It's harder when you can.
@ahd
g|idle|「會找不到我。」|"She won't be able to find me."
g|sad|……他在門口等。|…He's waiting at the door.
@vellamo
g|idle|它在等她。舊的東西都這樣，你以為丟掉了，它還在那裡。|It was waiting for her. Old things are like that. You think that you've thrown them away, and there they are.
g|sad|她才年輕了一天耶。跳了兩下而已。|She'd only been young for a day. She only got two little jumps.
@mizan
g|idle|她自己走了一遍。那是他每天晚上走的路。|She walked it herself. It's the way that he goes every night.
g|idle|以前都是別人在看她的臉。這是她第一次看到。|It's always been others who look at her face. It's the first time that she's seen it.
@chandani
g|sad|（沒有說話，把椅子拉過來，靠著 Ariadne 坐）|(saying nothing, and pulling her chair over, and sitting close against Ariadne)
a|idle|……嗯。我在這裡。|…Yes. I'm here.
@shirin
g|sad|不要逼她選啦……她只是想背他去海邊而已……|Don't make her choose… She only wanted to carry him down to the sea…
a|sad|嗯。她只是想背他。|Yes. That was all.
g|sad|……你繼續說。我用手帕蓋著聽。|…Go on. I'll listen from under my handkerchief.

# fork
a|idle|河水一直流。她手上拿著舊的皮，身上是新的。|The river ran on. The old skin was in her hands, and she was standing there in the new.
a|idle|她怎麼做，又是為什麼，有三種說法。你選。|There are three stories about what she did, and why. You choose.

# end child
s|forest-dusk|wind
a|idle|島上的人說，她把舊的皮穿回去了。先是腳，再來是手，最後才是臉。|On the islands they say that she put the old skin back on. First the feet, and then the hands. She left the face till last.
a|idle|背又痛了，膝蓋又響了。她慢慢走回家，走了好久。|Her back ached again, and her knees creaked. She walked home slowly. It took her a long while.
s|farmland-dusk
a|surprised|孩子坐在門口，抬起頭。他沒有問「你是誰」。他跑過來，撞在她肚子上，差一點把她撞倒。|The boy was in the doorway. He looked up. He didn't say, "Who are you?" He came running, and ran right into her, and nearly knocked her over.
a|sad|他說：「剛才有一個奇怪的人，說她是你！」她說：「嗯。她走了。」|"There was a strange lady here," he said, "and she said that she was you!" "Yes," said his mother. "She's gone now."
a|idle|那天晚上，他用手指頭，把每一條小河都走了一遍，才睡著。|That night, before he slept, he walked his finger along every one of the rivers.
a|idle|島上的人說，從那一天起，大家就再也不能換皮了。人會老，然後會離開。|And from that day on, they say, nobody's been able to change their skin. People grow old, and then they go.
a|happy|最後這一段是我自己加的：第二天早上，她眼睛旁邊，多了一條新的「哈哈」。|I made up this last bit: in the morning, there was a new Ha Ha beside her eyes.
@after
a|idle|有的書說，是那個孩子不好，因為他哭了，大家才會死。我不喜歡這樣說。|There are books that blame the child. He cried, they say, and so we die. I don't like that.
a|sad|他那麼小。他只是認得她，認得很清楚。|He was so small. He only knew her, and knew her very well.
@nadir
g|sad|所以我們會老，是因為有一個人不想讓她的小孩哭。|So we grow old because somebody didn't want her little boy to cry.
a|sad|故事是這樣說的。|That's how the story goes.
g|idle|我本來以為，人會老，是哪裡壞掉了。……這樣聽起來，比較像是她送的。|I always thought that growing old was a mistake. Something that had broken. …This makes it sound more like something she gave us.
a|idle|你會想換回來嗎？|Would you want to change it back?
g|idle|我想要大家都不會走。……可是如果我去摸你的臉，摸不到「等一下」，我也會哭的。|I want nobody ever to go. …But if I felt your face, and In A Minute wasn't there, I'd cry, too.
a|surprised|你十六歲了。|You're sixteen.
g|happy|那我會躲起來哭。|Then I'd hide first.
@ahd
g|idle|「她走了。」|"She's gone now."
a|sad|嗯。|Mm.
g|idle|她沒有說「那就是我」。她知道，說了他會難過。|She didn't say, "That was me." She knew that it would hurt him.
g|idle|他長大以後，會不會知道？|When he's grown, do you think he'll know?
a|idle|我不知道。你覺得要讓他知道嗎？|I don't know. Do you think that he should?
g|idle|……要。等他夠大。不是要他還。是他應該知道，有人這樣做過。|…Yes. When he's old enough. Not so that he'll pay it back. He just ought to know that somebody did that.
@vellamo
g|sad|她在年輕的那天，只跑了一段路。從河邊到家門口。|On the day that she was young, she only ran once. From the river to her own front door.
a|sad|嗯。|Mm.
g|idle|可是你看，她跑去哪裡？她可以去任何地方耶。十八歲，全島都還在睡。她跑回家。|But look where she ran to. She could have gone anywhere. She was eighteen, and the whole island was asleep. And she ran home.
a|surprised|……我沒有這樣想過。|…I'd never thought of that.
g|happy|所以她穿回去的時候，也沒有丟掉什麼。她要去的地方，本來就只有那裡。|So when she put it back on, she wasn't giving anything up. There was only ever one place that she wanted to go.
g|idle|（把鈴鐺一個一個掛回去，掛得很小聲）|(putting her bells back on, one by one, very quietly)
@mizan
g|idle|最後才是臉。|She left the face till last.
a|idle|嗯。|Mm.
g|idle|穿上去以前，她有看著它。兩張臉，對著。一張有字，一張沒有。|She looked at it before she put it on. Two faces, one across from the other. One had writing on it, and one didn't.
a|idle|她選了有字的。|She chose the one with writing.
g|happy|那個孩子看得懂的字。全世界只有他會唸。|The writing that he can read. He's the only one in the world who can.
g|idle|書如果只有一個人看得懂，也還是書。|If only one person can read a book, it's still a book.
@chandani
g|sad|（小聲）他撞過來了……|(softly) He ran right into her…
a|happy|嗯，差一點撞倒。|Mm. He nearly knocked her over.
g|idle|老驢子走不動的時候，小驢子也不會嫌牠慢。牠們就走在旁邊，一樣慢。|When an old donkey can't go fast, the little ones don't mind. They walk beside it, just as slowly.
g|idle|他不用一個會跑的媽媽。他自己會跑啊。他跑過來就好了。|He didn't need a mother who could run. He can run by himself. He can just run to her.
a|surprised|……Chandani。|…Chandani.
g|happy|（把頭靠在 Ariadne 的手臂上）你也不用跑喔。我會過來。|(leaning her head on Ariadne's arm) You needn't run, either. I'll come to you.
@shirin
g|sad|第五條……沒有了……借我你的……|That was the fifth… I haven't got any more… Lend me yours…
a|sad|給你。|Here.
g|sad|她好辛苦才變年輕的……她一句都沒有跟他說……|It had cost her so much to be young… And she never said a word to him…
g|sad|我媽媽信上寫，她現在爬樓梯會喘。我就回她：「那你要多運動！」我怎麼這樣回……|My mother wrote that she gets out of breath on the stairs now. And I wrote back, "You ought to get more exercise!" How could I say that…
a|idle|下一封再寫。|There's always the next letter.
g|happy|嗯。我要寫：「你慢慢走，我在上面等你。」|Mm. I'm going to write, "Take your time. I'll wait for you at the top."

# end nobody
s|farmland
a|idle|同一群島，還有另一個故事。那裡面，沒有人把皮穿回去。大家一直換，一直換。|There's another story from those same islands. In that one, nobody ever put their skin back on. They went on changing, over and over.
a|idle|孩子哭了幾天，真的習慣了。他長大，變老，也去換。媽媽看起來跟他一樣大。奶奶也一樣大。奶奶的奶奶也是。|The boy cried for a few days, and then he did get used to it. He grew up, and grew old, and went and changed. His mother looked the same age as he did. So did his grandmother. So did her grandmother.
a|nervous|可是田只有那麼多，都是最老的人的。年輕的人等了一百年，兩百年，連一棵椰子樹都沒有分到。|But there was only so much land, and it all belonged to the very oldest. The young waited for a hundred years, and two hundred. And they never got so much as a palm tree.
a|idle|島上最會做東西的人叫夸特。他想了好久，去火山旁邊，把死神請來了。|The cleverest maker on the islands was called Qat. He thought about it for a long time. Then he went to the volcano, and invited Death.
a|idle|他跟死神說：「你躺著就好，不會痛的。我們只是想練習一下。」|"You only have to lie down," he told him. "It won't hurt. We just want to practise."
a|surprised|大家圍著他坐下來，哭了一哭，把他的東西分給年輕的人，一起吃了一頓飯。到了第五天，蓋子打開，他已經走了。|They all sat down round him, and wept a little, and shared out his things among the young, and had a meal together. On the fifth day they lifted the cover, and he was gone.
a|idle|大家就學會了。後來有一天，島上最老的奶奶把田分給孫子，揮揮手，第一個走上了那條路。|And so they learned how it's done. And one day the very oldest grandmother on the island shared out her land among her grandchildren, and waved, and was the first to go down that road.
@after
a|happy|書上說，他們還派了一個人去看死神走哪一條路，好叫大家不要走。那個人很糊塗，指錯了。|The book says that they sent somebody to watch which road Death took, so that everyone could keep off it. He was rather a muddler, and he pointed out the wrong one.
a|idle|奶奶揮手是我自己加的。我想要第一個走的人，是笑著的。|The wave's mine. I wanted the first to go to be smiling.
@nadir
g|surprised|他們真的去算了！！如果沒有人走，後面的人就沒有地方了！！|They actually worked it out!! If nobody ever leaves, there's no room for the ones who come after!!
a|idle|嗯。書上寫得很直接。|Mm. The book's quite blunt about it.
g|idle|圖書館也是。每本書都不丟，新的就放不進去了。……可是我每一本都不想丟。|It's like the library. If you never throw out a book, there's no space for new ones. …But I don't want to throw out any of them.
g|sad|我知道答案是對的。我只是不喜歡這個答案。|I know that it's the right answer. I just don't like it.
a|idle|你可以不喜歡。|You're allowed not to.
g|happy|那我先寫「已閱，不同意」。|Then I'm going to put, "Read, and not agreed."
@ahd
g|idle|他們練習了一次。|They practised.
a|idle|嗯。請死神來教。|Mm. They asked Death to teach them.
g|idle|圍著坐，哭一下，分東西，一起吃飯。……這樣很好。該有的都有。|They sit round, and weep a little, and share things out, and eat together. …That's good. It's got everything that it needs.
g|idle|有的人走的時候，沒有這些。|Some people go without any of that.
a|sad|……嗯。|…Yes.
g|happy|所以要先會。會了，才能幫別人做。|So you've got to know how. Then you can do it for somebody.
@vellamo
g|surprised|他們騙死神來當模特兒？！「你躺著就好」？！|They tricked Death into being the model?! "You only have to lie down?!"
a|happy|他真的躺了。|He did lie down.
g|happy|哈！這個夸特，嘴巴比我厲害！|Ha! That Qat's got a better tongue than I have!
g|idle|……不過，等兩百年都分不到一棵椰子樹，我也會去請。老闆不退休，學徒永遠是學徒。|…But if I'd waited two hundred years, and hadn't got one palm tree, I'd have sent for him, too. If the boss never retires, you're an apprentice for ever.
a|idle|你以後也會把商隊交給別人嗎？|Will you hand your caravan on to somebody, one day?
g|happy|會！我要坐在最後面那匹駱駝上，一直說「你走錯了」！|I will! And I'm going to sit on the very last camel, and keep telling them that they've gone the wrong way!
@mizan
g|idle|大家看起來都一樣大。奶奶，媽媽，孩子。都是沒有字的臉。|They all look the same age. Grandmother, and mother, and child. There isn't any writing on any of them.
a|idle|好像有一點可怕。|It's rather frightening.
g|idle|嗯。走在路上，不知道要先問候誰。|Mm. You wouldn't know who to greet first.
g|idle|後來有人先走了，路就有前面，跟後面。|And then somebody went ahead. So now the road's got a front, and a back.
a|idle|後面的人，就知道自己在哪裡。|And the ones behind can tell where they are.
g|happy|奶奶有揮手。這樣後面的人，就知道往哪邊看。|She waved. So the ones behind know which way to look.
@chandani
g|idle|（小聲）奶奶把田分給大家了。|(softly) She shared out her land.
a|idle|嗯，每個人都有一塊。|Mm. Everybody got a piece.
g|idle|棚子也是。老驢子走了以後，牠的位子會空一下。我都先不給別人。然後有一天，會有一隻小的自己走進去睡。|It's the same in my shed. When an old one goes, its place is empty for a while. I don't give it to anybody. And then one day a little one walks in there by itself, and goes to sleep.
a|sad|你會難過嗎？|Does it make you sad?
g|happy|會。然後會很高興。兩個一起。|Yes. And then it makes me happy. It's both at once.
g|idle|奶奶那天，一定也是兩個一起。|I expect that it was both at once for that grandmother, too.
@shirin
g|sad|哭一哭，分東西，一起吃飯……他們連死神都幫他辦了一場……|They wept, and shared things out, and ate together… They even did it for Death…
a|happy|他大概是第一次被人請吃飯。|I don't suppose that anybody had ever asked him to dinner.
g|happy|那他一定很高興！|Then he must have been so pleased!
g|idle|在錢莊，有的賬戶一百年沒有動過。沒有人知道是誰的。看到的時候，我都有一點寂寞。|There are accounts at the bank that haven't moved for a hundred years. Nobody knows whose they are. It always makes me feel rather lonely.
a|sad|他們的田，本來也會變成那樣。|Their land would have ended up like that, too.
g|idle|錢會動，人會走，才會一直有新的名字寫進來。……我寧願寫得手痠。|When money moves, and people go, there are always new names to write in. …I'd rather have an aching hand.

# end face
s|forest-dusk|wind
a|idle|她坐在河邊，看了好久。看著看著，忽然笑了一下。|She sat down on the bank, and looked at it for a long time. And while she was looking, all at once she laughed.
a|idle|「哈哈」是有一年颳大風，屋頂飛走了，她跟孩子坐在雨裡笑出來的。|Ha Ha came from the year of the great wind, when the roof blew off, and she and the boy had sat in the rain and laughed.
a|idle|「等一下」是她第一次自己種芋頭，種了三次才活。那時候還沒有孩子呢。|In A Minute was from the first time she'd grown taro by herself. It took her three tries. That was before there was any boy at all.
a|surprised|還有一條，在下巴下面，孩子沒有看到過，沒有名字。是她年輕的時候，跟海吵架留下來的。|And there was one more, under her chin. He'd never found that one, and it hadn't got a name. She'd got it when she was young, quarrelling with the sea.
a|idle|她摸了摸自己現在的臉。滑滑的，好漂亮。可是這張臉，什麼事都還沒有發生過。|She touched the face that she had now. It was smooth, and it was lovely. But nothing had ever happened to it.
a|happy|她說：「我花了那麼久，才長成這個樣子。」就把它穿回去了。|"It took me such a long time," she said, "to look like this." And she put it back on.
s|farmland-dusk
a|happy|孩子跑過來抱她。她說：「來，今天教你一條新的。」把他的手指頭，放到下巴下面。|The boy came running, and hugged her. "Here," she said. "I'll show you a new one." And she put his finger under her chin.
@after
a|idle|這個結尾，整個都是我寫在頁邊的。書裡只說「為了孩子」。|I wrote this whole ending in the margin. The book only says that it was for the child.
a|idle|為了孩子，是真的。可是我想，她也可以有一點點，是為了自己。|It was for the child. That's true. But I think that a little of it was allowed to be for her.
@nadir
g|happy|下巴下面那條！！隱藏的！！連孩子都不知道！！|The one under her chin!! It's a secret one!! Even he didn't know!!
a|happy|她自己差一點也忘了。|She'd nearly forgotten it herself.
g|idle|對耶……大家都說「媽媽的臉」。可是那個臉，在當媽媽以前就有了。|That's true… Everyone says "his mother's face". But she had it before she was his mother.
g|idle|姊，你有沒有我不知道的線？|Have you got any lines that I don't know about, sis?
a|nervous|……有、有一條。|…Th-there's one.
g|happy|不用跟我說！我自己找！給我十年！|Don't tell me! I'll find it! Give me ten years!
@ahd
g|happy|「我花了那麼久，才長成這個樣子。」|"It took me such a long time to look like this."
a|idle|你喜歡這句。|You like that.
g|idle|嗯。我的手，以前覺得很醜。想藏起來。|Mm. My hands. I used to think that they were ugly. I wanted to hide them.
g|idle|現在想，是它們把我帶到這裡的。|Now I think, they're what got me here.
a|surprised|……我一直都覺得很好看。|…I've always thought that they were beautiful.
g|surprised|……|…
g|happy|（把手放在桌子上，沒有收回去）|(laying her hands on the table, and leaving them there)
@vellamo
g|happy|跟海吵架！！我要認識她！！|Quarrelling with the sea!! I want to meet her!!
a|happy|我就是照著你想的。|I had you in mind.
g|surprised|真的？！……我下巴下面也有一條！是駱駝踢的！|Really?! …I've got one under my chin, too! A camel kicked me!
g|idle|每次有人賣我去皺的油，都說「看起來年輕十歲」。我就想，那十歲去哪裡了？那十年我去了七個國家耶！|People are always trying to sell me creams. "They'll take ten years off you," they say. And where would they go? I went to seven countries in those ten years!
a|happy|每一個國家，你都有寄信給我。|I had a letter from every one of them.
g|happy|不還！一年都不還！|They're not having them! Not a single one!
@mizan
g|happy|沒有名字的那一條，最好看。|The one with no name's the best.
a|idle|為什麼？|Why?
g|idle|別人都沒有看到。只有她知道它在。|Nobody else had seen it. Only she knew that it was there.
g|idle|一張畫，最重要的地方，常常在大家不會看的角落。|In a drawing, the part that matters is often in the corner where nobody looks.
a|happy|後來她讓孩子摸了。|But she let him touch it.
g|happy|嗯。是她拿給他的，不是他找到的。那個不一樣。|Mm. He didn't find it. She gave it to him. That's different.
@chandani
g|happy|（小聲）她笑了。她自己笑了。|(softly) She laughed. All by herself.
a|happy|嗯。屋頂飛走那次，好好笑。|Mm. It was very funny, when the roof blew off.
g|happy|我喜歡這個！她不是可憐，她是想起來了！|I like this one! She isn't poor thing! She remembered!
g|idle|老爺爺的牙齒只剩幾顆，毛也禿了一塊。可是牠曬太陽的時候，牠好像覺得自己很帥。|Our old Grandpa donkey's hardly got any teeth, and there's a bald patch on him. But when he's lying in the sun, I think that he thinks he's handsome.
a|happy|牠是很帥。|He is handsome.
g|happy|對！！我也這樣跟牠說！！每天！！|Yes!! That's what I tell him!! Every day!!
@shirin
g|sad|（擦眼睛）這個不是難過的，這個是……我說不出來。|(wiping her eyes) These aren't sad ones. They're… I can't say what they are.
a|idle|嗯。|Mm.
g|idle|我媽媽年輕的時候會跳舞，跳得很好。是隔壁阿姨跟我說的。她自己沒有說過。|My mother used to dance when she was young. She was really good. It was a neighbour who told me. She never said.
a|surprised|你沒有問她？|Didn't you ask her?
g|idle|沒有。我只問過她：「晚上吃什麼？」|No. The only thing I ever asked her was, "What's for dinner?"
g|happy|下一封信，我不要寫我的事了。我要問她：「你下巴下面那條，是怎麼來的？」|I'm not going to put anything about me in the next letter. I'm going to ask her, "How did you get the one under your chin?"
`
});
