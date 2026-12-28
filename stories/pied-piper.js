/* 〈花衣魔笛手〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js */
TEA.stories.push({
  id: 'pied-piper',
  title: '花衣魔笛手|The Pied Piper',
  blurb: '小鎮鬧老鼠，來了一個會吹笛子的人。他只要求一件事：說好的錢，要給。|A town is overrun with rats, and a man with a pipe turns up. He asks one thing: pay what you promised.',
  region: 'europe', place: '德國|Germany',
  origin: '出自德國漢默林鎮。據說一二八四年，鎮上有一百三十個孩子跟著一個穿花衣的人走了，再也沒有回來。最早的記錄是教堂裡一面大約一三〇〇年的彩繪玻璃窗。那時候沒有人能解釋發生了什麼事，到現在也沒有定論。|From the town of Hamelin in Germany. In 1284, it\'s said, a hundred and thirty children followed a man in many colours and never came back. The oldest trace was a stained-glass window in the church, made around 1300. No one has ever settled what really happened.',
  history: '最早的版本裡沒有老鼠。老鼠和賴賬的情節，要到十六世紀中才出現。十七世紀初，有人說孩子們從外西凡尼亞的山裡走了出來。後來格林兄弟把它收進《德國傳說集》，它才傳遍世界。|There were no rats in the early versions. The rats, and the broken promise, only appear in the middle of the sixteenth century. By the early seventeenth, people were saying the children had come out of a mountain in Transylvania. Then the Brothers Grimm put it in their German Legends, and it went round the world.',
  parts: ['老鼠', '花衣人', '五十枚', '另一首曲子', '山腳'],
  endings: [
    { id: 'silence', title: '沒有鼓聲的街|The Street Without Drums', hint: '小鎮自己的說法：門沒有再打開。|As the town tells it: the door never opened again.', source: '格林兄弟記錄的德國漢默林傳說|the legend of Hamelin, Germany, as recorded by the Brothers Grimm' },
    { id: 'mountain', title: '山的另一邊|The Far Side of the Mountain', hint: '東邊山裡的說法：他們從另一頭走出來。|As told in the eastern hills: they came out the other side.', source: '外西凡尼亞流傳的漢默林孩子傳說|the Transylvanian legend of the children of Hamelin' },
    { id: 'paid', title: '付錢的早晨|The Morning They Paid', hint: '比較晚的說法：鎮上的人把錢湊齊了。|A later telling: the town found the money.', source: '漢默林傳說較晚出現、比較溫和的版本|a later and gentler version of the Hamelin legend' }
  ],
  script: `
# open
a|idle|今天說一個吹笛子的人。|Today, a man who played the pipe.
a|idle|故事從北方一個小鎮傳來。聽說那裡有條街，到現在還不准奏樂。|It comes from a small town up north. They say there's a street there where music is still forbidden.
@nadir
g|surprised|不准奏樂？那風吹過窗縫，算不算？|No music? Does the wind through a window count?
a|happy|應該不算。他們管不到風。|I shouldn't think so. The wind doesn't answer to them.
@ahd
g|idle|會禁止一件事，通常是因為出過事。|When a thing is forbidden, it's usually because something happened.
a|idle|嗯。出過很大的事。|Mm. Something very big.
@vellamo
g|happy|吹笛子？是好聽的那種，還是隔壁小孩練習的那種？|A pipe? The lovely kind, or the kind the neighbour's child practises?
a|idle|好聽到有點危險的那種。|The kind so lovely it's a little dangerous.
@mizan
g|idle|笛子的聲音，看洞開在哪裡。差一點點，就是另一個音。|A pipe's sound depends on where the holes are. Move one slightly and it's another note.
a|happy|他的笛子，大概連洞都和別人不一樣。|I expect his had holes like nobody else's.
@chandani
g|happy|我會！（拿起湯匙假裝吹）嘟嘟嘟——|I can do that! (Playing a spoon like a pipe) Toot-toot-toot!
a|happy|他吹得比較長。|His tune was a bit longer.
g|nervous|那、那我安靜聽。|Th-then I'll listen quietly.
@shirin
g|lovestruck|樂師！今天的主角是樂師！|A musician! Today's hero is a musician!
a|nervous|他……不太一樣。|He's… not quite that sort.
g|happy|沒關係，會樂器的，我都先聽聽看。|That's all right. If he can play, I'll hear him out.

# recap
a|idle|前面你還記得吧。我說快一點。|You remember the first part, I think. I'll be quick.
s|twin-rivers-granary-window
a|idle|有個小鎮鬧老鼠。來了一個穿花衣的人，說他能把老鼠帶走。|A town was overrun with rats. A man in a coat of many colours said he could take them away.
a|idle|鎮長答應給一千枚金幣。他吹起笛子，老鼠全跟著他跳進河裡。|The mayor promised a thousand gold pieces. He played his pipe, and the rats followed him into the river.
a|idle|老鼠沒了，鎮長就反悔，只肯給五十枚。|With the rats gone, the mayor went back on his word and offered fifty.
a|idle|過了幾天，花衣人回來吹另一首曲子。孩子們跟著他走了。|A few days later the piper came back with another tune, and the children followed him.
s|cave|wind
a|idle|山腳開了一道門。孩子們走進去，門就關上了。|A door opened at the foot of the mountain. The children went in, and it closed.
a|idle|只有三個孩子沒跟上，留在外面。|Only three of them hadn't kept up. They were left outside.
@nadir
g|idle|我後來查過，老鼠聽得到我們聽不到的高音。|I looked it up afterwards. Rats can hear notes too high for us.
g|nervous|我沒有真的去吹。|I didn't actually try it.
@ahd
g|angry|九百五十枚。他們還欠著。|Nine hundred and fifty. They still owe it.
g|idle|說吧。今天是哪一種。|Go on. Which one is it today?
@vellamo
g|angry|那個鎮長，我回去以後想起來，又罵了他一次。|That mayor. I thought of him at home and told him off all over again.
g|happy|好了，罵完了。你說。|Right, that's out of my system. Go on.
@mizan
g|idle|門關上的地方，我後來一直在想有沒有縫。|The place where the door closed. I've been wondering if there's a crack.
g|idle|石頭應該會有縫。|Stone ought to have a crack.
@chandani
g|sad|我記得。三個小朋友還站在那裡……|I remember. The three little ones are still standing there…
g|nervous|快、快點說，不要讓他們等。|H-hurry, don't make them wait.
@shirin
g|angry|五十枚！我想到這件事，蓋章都特別大力！|Fifty! Every time I think of it, I stamp harder!
g|happy|說吧。手帕和開心果，我兩種都帶了。|Go on. I've brought a handkerchief and pistachios, so I'm ready either way.

# 1
s|twin-rivers-granary-window
a|idle|很北的地方有個小鎮，靠著一條大河。我沒去過，就想成雙河穀倉。|Far up north there's a small town on a big river. I've never been, so I picture Twin Rivers Granary.
a|idle|有一年，鎮上忽然多了好多老鼠。|One year, all at once, the town was full of rats.
a|idle|牠們吃倉庫的麥子，在鞋子裡做窩，連嬰兒的搖籃都敢爬。|They ate the grain in the storehouse, nested in people's shoes, and even climbed into the cradles.
a|idle|貓打不過牠們，全都躲到屋頂上去了。|The cats were no match for them. They all went and hid on the roofs.
a|idle|大家天天去找鎮長。鎮長說：「正在想辦法。」說了一整個冬天。|People went to the mayor every day. "I'm working on it," he said. He said so all winter.
a|idle|這一句是我自己加的：有個跛腳的男孩，每天坐在門口數老鼠。|I added this line myself: a boy with a bad leg sat in his doorway every day, counting rats.
a|sad|他後來很重要。可是大家說這個故事，總是到最後才想起他。|He matters later on. But people telling this story never remember him until the end.
@nadir
g|idle|老鼠三個星期就能生一窩。一窩大概八隻。|A rat can have a litter in three weeks. About eight at a time.
g|nervous|（在桌上寫了幾個數字）……我不要算了。|(Tracing numbers on the table) …I'm going to stop there.
a|idle|多到算不完？|Too many to work out?
g|nervous|多到今天晚上會睡不著。|Too many to sleep tonight.
@ahd
g|idle|倉庫空了，冬天會有人餓死。鎮長應該先開自己家的倉。|If the storehouse is empty, people starve that winter. The mayor should have opened his own first.
a|idle|故事沒有說他家裡有多少。|The story doesn't say how much he had.
g|idle|沒有說，就是很多。|If it doesn't say, he had plenty.
@vellamo
g|surprised|鞋子裡？！（把腳縮到椅子上）不行，我要換個坐法。|In their shoes?! (Pulling her feet up onto the chair) No. I'm sitting like this now.
a|happy|這裡沒有老鼠。|There aren't any rats here.
g|nervous|我知道。我的腳不知道。|I know that. My feet don't.
@mizan
g|idle|那個男孩，數到多少？|That boy. How far did he count?
a|surprised|沒有人問過我這個。我想，他天黑就停，隔天再從一開始。|No one's ever asked me that. I think he stopped at dark, and began again from one the next day.
g|idle|從一開始的話，就不會覺得太多。|If you begin again from one, it never feels like too many.
@chandani
g|happy|老鼠也是小動物，鼻子會一直動。|Rats are little animals, too. Their noses never stop.
g|nervous|可是爬到搖籃上不行。寶寶會怕。|But they can't climb in the cradles. The babies would be scared.
a|idle|所以很為難。|So it's a difficult thing.
g|nervous|可以請牠們搬家嗎？好好講？|Couldn't somebody ask them to move? Nicely?
@shirin
g|angry|「正在想辦法」！我們老闆也都這樣講！|"Working on it"! That's exactly what my boss says!
a|idle|後來他想到了嗎？|Did he ever come up with something?
g|sad|沒有。都是我們自己想到的。|No. We always had to do it ourselves.

# 2
s|diwan-governors-office
a|idle|有一天，官署來了一個陌生人。他的衣服拼了好多種顏色。|One day a stranger came to the town office. His coat was pieced together from every colour.
a|idle|我想，大概像把巴爾卡拉的染布攤整個穿在身上。|I imagine it was like wearing a whole dyer's stall from Barkala.
a|idle|他說：「我能把老鼠全部帶走。事成之後，付我一千枚金幣。」|"I can take away every rat you have," he said. "When it's done, pay me a thousand gold pieces."
a|idle|鎮長馬上答應了，還跟他握了手。|The mayor agreed at once, and shook his hand on it.
s|twin-rivers-granary-window-dusk
a|idle|花衣人走到街上，拿出一支小笛子，吹了起來。|The piper went out into the street, took out a small pipe, and began to play.
a|idle|老鼠從每一間房子跑出來，跟在他後面，越來越多。|Rats came running from every house and fell in behind him, more and more of them.
a|idle|他邊吹邊走進河裡。老鼠也跟著跳下去，一隻都沒有上來。|Still playing, he walked into the river. The rats jumped in after him, and not one came out.
@nadir
g|surprised|可是老鼠會游泳。游得很好。|But rats can swim. They're good at it.
a|surprised|真的？|Really?
g|idle|真的。所以牠們上得來，只是沒有上來。|Really. So they could have got out. They just didn't.
g|nervous|……這樣想，比較可怕。|…It's scarier when you put it that way.
@ahd
g|idle|先說好價錢，再動手。他做得對。|Settle the price, then do the work. He did it properly.
a|idle|還握了手。|They shook hands, too.
g|sad|握手的時候，旁邊要有第三個人看著。|There should have been a third person there to see it.
@vellamo
g|happy|一句話開價，當天交貨！這個人很專業耶。|Names his price in one sentence, delivers the same day! He's a real professional.
a|idle|你會想跟他做生意？|Would you do business with him?
g|idle|會啊。不過我會先問他，怎麼都一個人來。|I would. But first I'd ask him why he always comes alone.
@mizan
g|happy|那件衣服，每一塊布是什麼形狀？|That coat. What shape was each piece?
a|idle|沒有人提過。你覺得呢？|Nobody's ever said. What do you think?
g|happy|三角形。這樣剪，一點布都不會浪費。|Triangles. Cut that way, you don't waste any cloth.
@chandani
g|sad|全部嗎？小的也是？|All of them? The little ones, too?
a|sad|小的也是。|The little ones, too.
g|sad|（掰了一小塊餅，放在桌角）這個給牠們。|(Breaking off a bit of bread and leaving it at the corner of the table) This is for them.
@shirin
g|surprised|一千枚金幣！一天！我要蓋多少個章才賺得到！|A thousand gold pieces! In one day! Do you know how many papers I'd have to stamp?
g|nervous|不過，他沒有先收訂金耶。我有不好的預感。|But he didn't take a deposit. I've got a bad feeling about this.
a|idle|你的預感很準。|Your feelings are usually right.
g|sad|做我們這一行的，都很準。|In my line of work, they always are.

# 3
s|diwan-governors-office-dusk
a|idle|第二天，花衣人去官署拿錢。|The next day, the piper went to the town office for his money.
a|idle|老鼠已經沒有了。鎮長看著那一千枚金幣，忽然覺得好多。|The rats were gone. The mayor looked at the thousand gold pieces, and suddenly it seemed like such a lot.
a|idle|他說：「不過是吹吹笛子，五十枚就夠了吧。」|"All you did was play a pipe," he said. "Fifty should be enough."
a|idle|旁邊的人也說：「說不定老鼠本來就是他帶來的。」|The others joined in. "Perhaps he brought the rats here in the first place."
a|idle|花衣人一句話都沒說，連那五十枚也沒拿，就走了。|The piper didn't say a word. He left without even taking the fifty.
a|idle|大家鬆了一口氣，當天晚上還擺了酒席。|Everyone was relieved. They held a feast that same night.
a|sad|跛腳的男孩問：「答應了不是要給嗎？」大人叫他去睡覺。|The boy with the bad leg asked, "If you promise, don't you have to pay?" The grown-ups sent him to bed.
a|sad|如果是我寫，會有一個大人停下來，好好回答他。|If I were writing it, one grown-up would stop and give him a proper answer.
@nadir
g|idle|他們算的是吹笛子的時間。|They counted the time he spent playing.
g|idle|應該算他學了多少年。|They should have counted the years it took to learn.
a|surprised|……Nadir，這句說得真好。|…Nadir, that's beautifully put.
g|nervous|只是算法不一樣。|It's just a different way of counting.
@ahd
g|angry|答應的時候一千，做完了五十。|A thousand when they promised. Fifty when it was done.
g|angry|他們怕老鼠的時候講價錢，不怕了，就開始講道理。|While they were afraid, they talked prices. Once they weren't, they talked reasons.
a|idle|他為什麼不當場爭呢？|Why didn't he argue, do you think?
g|idle|爭過很多次的人，就不爭了。|People who've argued it many times stop arguing.
@vellamo
g|angry|太過分了！我們商會敢這樣，招牌早就被拆了！|That's outrageous! If our guild tried that, they'd have torn down our sign!
a|surprised|你氣到點心都沒吃。|You're so angry you haven't touched your sweets.
g|angry|我現在沒有胃口！……好啦，吃一口。|I've lost my appetite! …Fine, one bite.
@mizan
g|idle|一千變成五十。剩二十分之一。|A thousand became fifty. One twentieth.
g|angry|我不喜歡這個鎮長。|I don't like this mayor.
a|surprised|你很少這樣說一個人。|You don't often say that about anyone.
g|idle|嗯。他連賴賬，都挑一個整齊的數字。|Mm. Even to cheat, he chose a tidy number.
@chandani
g|angry|騙人！答應了就要給！|Liar! If you promise, you have to give it!
g|angry|我答應阿芒兩根蘿蔔，沒有蘿蔔也要去借！|If I promise Amang two radishes and I haven't got any, I go and borrow some!
a|happy|真的借過嗎？|Have you ever really had to?
g|nervous|借過一次……跟隔壁伯伯。|Once… from the old man next door.
@shirin
g|idle|他們覺得省了九百五十枚。可是倉庫被吃掉的麥子，不只這個數。|They think they've saved nine hundred and fifty. The grain they lost was worth more than that.
g|idle|老鼠要是再來一次，還有誰肯幫他們？|And if the rats come back, who's going to help them then?
a|surprised|你算得好快。|You worked that out quickly.
g|idle|這種客人我見多了。最會省的，最後都賠最多。|I've seen plenty of customers like that. The ones who save the most lose the most in the end.

# 4
s|kashgar-window
a|idle|過了幾天，是個節日。大人一早都去做禮拜，街上只剩孩子。|A few days later there was a feast day. The grown-ups were all at worship, and only the children were about.
a|idle|花衣人回來了。這次他打扮成獵人，戴一頂紅帽子。|The piper came back. This time he was dressed as a hunter, in a red hat.
a|idle|他吹了另一首曲子。這次跑出來的，是孩子。|He played a different tune. This time it was the children who came running.
a|idle|有的才四歲，有的只穿了一隻鞋。一共一百三十個，跟著他跳舞。|Some were only four. Some had one shoe on. A hundred and thirty of them, dancing along behind him.
a|idle|我想，每個孩子聽見的都不一樣。有人聽見糖，有人聽見海。|I think each child heard something different. One heard sweets. One heard the sea.
a|idle|他們笑著走出城門，往山的方向去了。|They went laughing out of the gate, towards the mountain.
a|sad|跛腳的男孩也在裡面。他走得慢，一路喊：「等等我。」|The boy with the bad leg was with them. He was slow. He kept calling, "Wait for me!"
@nadir
g|idle|四歲的孩子步伐很小。他要走得很慢，他們才跟得上。|A four-year-old takes tiny steps. He'd have had to walk very slowly for them to keep up.
g|nervous|……所以他不急。他知道不會有人追來。|…So he wasn't in a hurry. He knew no one was coming after them.
a|sad|嗯。|Mm.
@ahd
g|headache|他被騙了。這是真的。|He was cheated. That's true.
g|angry|可是要討債，就去找欠債的人。孩子沒有欠他。|But if you're owed, you go to the one who owes you. The children owed him nothing.
a|idle|有人說他故意拿走他們最捨不得的。|Some say he took what they could least bear to lose, on purpose.
g|sad|那他知道會有多難受，還是做了。|Then he knew how much it would hurt, and did it anyway.
@vellamo
g|sad|同一個人，同一支笛子。換一首曲子，就變成這樣。|The same man, the same pipe. One change of tune, and look.
a|idle|你剛剛還說他很專業。|You were just saying how professional he is.
g|nervous|我現在還是這樣覺得。所以才可怕嘛。|I still think so. That's why it's frightening.
@mizan
g|idle|一百三十個孩子，在路上連成一條彩色的線。|A hundred and thirty children make a coloured line along the road.
g|idle|最後面那個男孩，離那條線越來越遠。|The boy at the end gets farther and farther from it.
a|sad|你也看到他了。|You saw him, too.
g|nervous|線有兩端。大家只看前面那一端。|A line has two ends. Everyone only looks at the front one.
@chandani
g|angry|不可以！不可以跟陌生人走！|No! You mustn't go off with strangers!
g|nervous|驢子聽到鈴鐺也會跟著我。可是我都會帶牠們回家。|Donkeys follow me too when I ring my bell. But I always take them home.
a|sad|他沒有要帶他們回家。|He didn't mean to take them home.
g|sad|那他就不可以搖鈴鐺。|Then he shouldn't get to ring the bell.
@shirin
g|sad|回到家，門開著，鞋子只剩一隻……|You come home and the door's open, and there's only one shoe…
a|idle|你想到誰了？|Who are you thinking of?
g|sad|我媽。我晚一點回家，她都會站在門口等。|My mother. If I'm the least bit late, she's standing at the door.

# 5
s|cave|wind
a|idle|山腳下本來只有石頭。花衣人走過去，山就開了一道門。|There was nothing at the foot of the mountain but rock. The piper walked up to it, and a door opened.
a|idle|裡面亮亮的，好像有人在唱歌。孩子們一個一個走進去。|It was bright inside, and someone seemed to be singing. One by one, the children went in.
a|idle|大人追到的時候，門剛好關上。山又是一座普通的山。|The door closed just as the grown-ups got there. It was an ordinary mountain again.
a|idle|外面只剩三個孩子，都是沒跟上的。|Only three children were left outside. They were the ones who hadn't kept up.
a|idle|一個看不見路，一個聽不見笛聲。還有一個，就是跛腳的男孩。|One couldn't see the way. One couldn't hear the pipe. And one was the boy with the bad leg.
a|idle|大人圍著他們一直問：「人呢？人去哪裡了？」|The grown-ups crowded round them. "Where are they? Where did they go?"
a|sad|沒有人問他們怕不怕。如果是我寫，會有人先蹲下來。|No one asked if the three of them were frightened. If it were mine, somebody would kneel down first.
@nadir
g|idle|看不見的，記得聲音。聽不見的，看到了路。走得慢的，看到了門。|The one who can't see remembers the sound. The one who can't hear saw the way. The slow one saw the door.
g|surprised|三個人說的合起來，就是完整的紀錄！|Put the three together, and you've got a complete record!
a|happy|大人都沒有想到這一點。|None of the grown-ups thought of that.
@ahd
g|idle|鎮長應該賠錢。花衣人應該放人。|The mayor should pay. The piper should let them go.
g|headache|可是這三個孩子該怎麼辦，我不知道。|But what to do for these three, I don't know.
a|sad|不知道也沒關係。|It's all right not to know.
g|idle|……先蹲下來。你說的那個，做得到。|…Kneel down first. What you said. That much anyone can do.
@vellamo
g|sad|被留下來的人最難演。沒有台詞，也沒人看他們。|The ones left behind are the hardest parts to play. No lines, and nobody's looking.
a|idle|你看到了。|You were looking.
g|idle|因為我也常常最後一個到。到的時候，人都走光了。|That's because I'm often the last to arrive. By then everyone's gone.
@mizan
g|nervous|門關上以後，石頭上什麼都沒有留下。|Once it closed, there was nothing on the rock to show for it.
g|sad|我好想去摸那塊石頭。|I want to go and touch that rock.
a|idle|想找什麼？|What would you be looking for?
g|idle|不知道。是手想去。|I don't know. It's my hand that wants to.
@chandani
g|sad|我要去坐在他們旁邊。|I want to go and sit with them.
g|nervous|看不見的，我牽他。聽不見的，我畫圖給他看。|I'll hold hands with the one who can't see. I'll draw pictures for the one who can't hear.
a|idle|走得慢的呢？|And the slow one?
g|happy|騎驢子啊！驢子也走很慢！|He can ride a donkey! Donkeys are slow, too!
@shirin
g|sad|沒跟上的反而平安。可是看起來，一點都不像沒事。|They're the ones who are safe. But they don't look all right to me at all.
a|sad|他們的朋友都在裡面。|All their friends are in there.
g|sad|不要說了。點心給我。|Stop. Pass me the sweets.

# fork
a|idle|山裡面後來怎麼了，沒有人看見。所以說法很多。|Nobody saw what happened inside the mountain. So people tell it all sorts of ways.
a|idle|我聽過三種。今天說哪一種呢？|I've heard three. Which shall it be today?

# end silence
s|cave-dusk|wind
a|idle|這是那個小鎮自己的說法。門沒有再打開過。|This is how the town itself tells it. The door never opened again.
a|idle|有個小保母抱著嬰兒，那天遠遠跟在後面，全都看見了。|A young nursemaid with a baby in her arms had followed at a distance that day. She saw it all.
a|idle|是她跑回鎮上報信。大家找遍河邊和森林，一個都沒找到。|She was the one who ran back to tell the town. They searched the river and the woods and found no one.
s|kashgar-window-dusk
a|idle|從此以後，孩子們走過的那條街，不准打鼓，不准奏樂。|From then on, no drum and no music was allowed in the street the children had gone down.
a|idle|連娶親的隊伍到了街口，也要停下樂器，安靜地走過去。|Even a wedding party had to stop playing at the corner and walk through in silence.
a|idle|鎮上記日子，也從那一天算起。孩子離開的第一年，第十年。|The town counted its years from that day, too. The first year since the children left. The tenth.
@after
a|sad|我會想到那個小保母。她自己年紀也不大。|I think of that nursemaid. She wasn't very old herself.
a|sad|她是唯一跑回來的人。大家只會問：「你怎麼沒有攔住他？」|She was the one who came running back, and all anyone asked was, "Why didn't you stop him?"
a|idle|如果是我寫，她出嫁那天走過那條街，會有人小聲替她哼歌。|If it were mine, on her wedding day someone in that street would hum for her, very softly.
@nadir
g|idle|從那一天開始算日子，就是把它當成原點。|Counting from that day makes it the starting point.
g|idle|天文也這樣做。選一個大家都記得的日子，後面才算得準。|Astronomers do that, too. You pick a day everybody remembers, and the rest comes out right.
a|sad|他們大概沒有想要算準。他們怕忘記。|I don't think they cared about it coming out right. They were afraid of forgetting.
g|nervous|……那是同一件事吧。|…Isn't that the same thing?
a|surprised|嗯。也許是同一件事。|Mm. Perhaps it is.
g|nervous|我等一下回去，要走有人彈琴的那條路。|I'm going home by the street where someone plays the oud.
@ahd
g|angry|不准奏樂。這條規矩管錯人了。|No music. That rule's aimed at the wrong people.
a|idle|怎麼說？|How do you mean?
g|idle|欠錢的是鎮長，受管的卻是娶親的人。|The mayor owed the money. It's the bride and groom who have to be quiet.
g|idle|應該在官署門口刻一句：答應了，就要付。|They should carve it over the town office: what you promise, you pay.
a|idle|那條安靜的街呢？|And the quiet street?
g|sad|……那條街留著。有些地方，應該要安靜。|…Keep it. Some places ought to be quiet.
a|happy|那就兩條都留。|Then we'll keep both.
@vellamo
g|sad|這個結局，我沒有什麼要挑的。|I've got nothing to say against this one.
a|surprised|一句都沒有？|Nothing at all?
g|idle|娶親的隊伍停下來，那一幕就夠了。|The wedding party falling silent. That scene was enough.
g|sad|我去過一個村子，村口放著一張空椅子。大家經過都會摸一下。|I once went to a village with an empty chair by the gate. Everyone touched it as they passed.
a|idle|你問過是為什麼嗎？|Did you ask why?
g|nervous|沒有。我也摸了一下。|No. I touched it, too.
@mizan
g|idle|沒有聲音的街，也有形狀。|A street with no sound still has a shape.
a|idle|什麼形狀？|What shape?
g|idle|像一個杯子。大家把聲音留在外面，裡面就滿了。|Like a cup. Everyone leaves their noise outside, and that fills it.
a|sad|裡面裝的是什麼呢。|I wonder what's in it.
g|sad|一百三十個名字。|A hundred and thirty names.
g|nervous|……奇怪。茶怎麼變鹹了。|…Strange. My tea's gone salty.
@chandani
g|sad|一個都沒有回來嗎？|Not even one came back?
a|sad|這一種說法裡，沒有。|Not in this telling.
g|angry|那鎮長呢？他有沒有道歉？|What about the mayor? Did he say sorry?
a|idle|故事沒有說。|The story doesn't say.
g|nervous|那我來想。他每天晚上睡不著，起來把每一家的門都看一遍。|Then I'll make it up. He can't sleep at night, so he gets up and checks everybody's door.
g|sad|來不及了。可是他有起來。|It's too late. But at least he gets up.
a|surprised|……你替他想了這麼多。|…You've thought about him more than anyone has.
@shirin
g|sad|我以為至少會回來一個。一個也好啊。|I thought at least one would come back. Just one.
a|idle|手帕在這裡。|Here's a handkerchief.
g|sad|那個小保母，有沒有人抱抱她？|Did anyone give that nursemaid a hug?
a|sad|沒有人寫到。|Nobody wrote it down if they did.
g|angry|每次出事，都先怪站得最近的那個人！我們錢莊也是！|Whenever something goes wrong, they blame whoever's standing nearest! My bank's the same!
g|idle|你把她出嫁那段寫進去。我要聽到有人哼歌。|You write that wedding day of hers. I want to hear somebody humming.
a|happy|好。我寫。|All right. I will.

# end mountain
s|cave
a|idle|這是東邊山裡的人說的。他們說山裡有一條很長的路。|This is how they tell it in the eastern hills. There was a long, long road inside the mountain, they say.
a|idle|走在最前面的，是鎮長的女兒。孩子裡面，她年紀最大。|At the front walked the mayor's daughter. She was the eldest of them.
a|idle|路上很黑，小的會哭。她就叫大家手拉手，一邊走一邊唱歌。|It was dark, and the little ones cried. She had them all hold hands and sing as they went.
s|forest
a|idle|走了好多天，前面終於有光。他們從另一座山走了出來。|After many days, there was light ahead. They came out of a different mountain.
a|idle|花衣人不見了。眼前是一片沒有人認識的森林。|The piper was gone. In front of them was a forest none of them knew.
s|farmland
a|idle|他們就在那裡蓋房子，種麥子，一個一個長大。|So they built houses there, and planted wheat, and one by one they grew up.
a|idle|過了好幾代，有人發現那裡的姓氏，和北方那個小鎮一樣。|Generations later, someone noticed that people there had the same family names as that town up north.
@after
a|idle|傳說裡真的有提到鎮長的女兒。路上唱歌那一段，是我替她想的。|The legend really does mention the mayor's daughter. The singing is something I imagined for her.
a|sad|她父親欠的錢，最後是她帶著一百多個孩子，用走的去還。|Her father ran up the debt, and she's the one who paid it off, on foot, with more than a hundred children.
a|idle|如果是我寫，她蓋的第一間房子，門會做得很寬。|If it were mine, the first house she built would have a very wide door.
@nadir
g|happy|能穿過一整座山，裡面一定還有別的出口。不然空氣不夠。|If it goes right through a mountain, there must be other openings. Or they'd run out of air.
g|idle|他們應該沿路留記號。這樣以後才走得回來。|They ought to have left marks along the way. Then they could find their way back.
a|idle|你覺得他們會想回去嗎？|Do you think they'd want to go back?
g|nervous|大的會想。四歲的，應該不記得了。|The big ones would. The four-year-olds probably wouldn't remember.
a|sad|嗯。|Mm.
g|happy|那大的可以講給小的聽。像你這樣。|Then the big ones can tell the little ones about it. The way you do.
@ahd
g|surprised|鎮長的女兒。她知道是她父親欠的嗎？|The mayor's daughter. Did she know it was her father's debt?
a|idle|我想，她在路上才想明白。|I think she worked it out on the way.
g|idle|不應該由她來還。|It shouldn't have been hers to pay.
g|headache|可是那裡沒有別的大人。……所以她就去做了。|But there was no other grown-up there. …So she did it.
a|sad|你會生她父親的氣嗎？|Are you angry with her father?
g|idle|會。可是我現在比較想幫她做那扇門。|Yes. But right now I'd rather help her build that door.
a|happy|那要很寬喔。|It has to be very wide, mind.
@vellamo
g|happy|等等，所以他們自己蓋了一個鎮？續集呢？我要看續集！|Hang on, they built their own town? Where's the sequel? I want the sequel!
a|happy|續集大概就是種田。|I expect the sequel is mostly farming.
g|happy|種田也好看啊！第一次收成，第一次下雪，第一次吵架！|Farming's good, too! First harvest, first snow, first big row!
g|sad|第一次有小孩問：「我們是從哪裡來的？」|First time a child asks, "Where did we come from?"
a|idle|他們會怎麼回答？|What would they say?
g|idle|就說：「從山裡來的。」聽起來很酷，說完會安靜一下。|They'd say, "Out of the mountain." It sounds grand. Then nobody talks for a bit.
@mizan
g|idle|中間一座山，兩邊各有一個鎮。姓氏一樣。|A mountain in the middle, a town on each side. The same names on both.
g|happy|像把紙對摺，墨水印到了另一邊。|Like folding a page, and the ink prints on the other half.
a|surprised|摺痕就是那座山。|And the fold is the mountain.
g|happy|嗯。這張圖，我很喜歡。|Mm. I like this picture very much.
a|idle|兩邊的人，知道彼此嗎？|Do the two sides know about each other?
g|idle|紙打開以後，兩邊就碰不到了。可是圖案還在。|Once the page is open, they can't touch. But the pattern's still there.
@chandani
g|happy|他們出來了！大家都在！|They got out! They're all there!
g|nervous|有、有東西吃嗎？晚上睡哪裡？|D-did they have anything to eat? Where did they sleep?
a|idle|一開始，什麼都沒有。|They had nothing, to begin with.
g|idle|那要先找水，再找平的地方。小的睡中間，大的睡外面。|Then find water first, then flat ground. Little ones sleep in the middle, big ones on the outside.
g|idle|守夜要兩個人，輪流。才不會睡著。|Two people keep watch, in turns. So nobody nods off.
a|surprised|你想得好周到。|You've thought of everything.
g|laughing|還要養驢子！哇嘎嘎！|And they need donkeys! Wakakaka!
@shirin
g|happy|活著！都活著！好，我可以吃東西了！|Alive! All alive! Good, now I can eat!
g|surprised|那個大女兒好厲害。我帶兩個新同事就想逃走了。|That eldest girl's amazing. I only had to train two new clerks and I wanted to run away.
a|happy|她帶了一百多個。|She had more than a hundred.
g|lovestruck|她後來有沒有喜歡上誰？一起蓋房子的那種！|Did she fall for someone later? Someone she built houses with?
a|idle|你希望有嗎？|Would you like her to?
g|happy|希望！不過先讓她放一年假，什麼都不用管。|Yes! But first she gets a year off, and doesn't look after anybody.

# end paid
s|diwan-governors-office-dusk
a|idle|這是比較晚才有的說法。鎮上的人在官署裡坐了一整夜。|This telling came later. The townspeople sat up all night in the town office.
a|idle|天快亮的時候，鎮長終於說：「是我們欠他的。」|Near dawn, the mayor finally said it. "We owe him."
a|idle|可是一千枚已經不夠了。花衣人要的，是好幾倍的金子。|But a thousand wasn't enough any more. The piper wanted many times that in gold.
a|idle|他們挨家挨戶去湊。沒有孩子的洗衣婦，也交出了她的銀戒指。|They went from door to door to raise it. Even the washerwoman, who had no children, gave her silver ring.
s|cave|wind
a|idle|金子堆在山腳下。花衣人數都沒數，又吹起了笛子。|They piled the gold at the foot of the mountain. The piper didn't even count it. He began to play.
a|idle|山開了。孩子們揉著眼睛走出來，以為只過了一個下午。|The mountain opened. The children came out rubbing their eyes. They thought it had only been an afternoon.
s|kashgar-window
a|idle|大人把他們一個一個抱回家。花衣人往另一個方向走了。|The grown-ups carried them home, one by one. The piper went off the other way.
@after
a|idle|那個洗衣婦，是我自己加的。湊錢的時候，一定有這樣的人。|I added the washerwoman myself. When a town scrapes money together, there's always someone like her.
a|sad|她家裡沒有人在山裡面。她還是把戒指給了。|She had no one inside the mountain. She gave her ring all the same.
a|idle|如果是我寫，會有個孩子編一只草戒指，跑去還她。|If it were mine, one of the children would plait a ring out of grass and run over to pay her back.
@nadir
g|surprised|裡面一個下午，外面好幾天。兩邊的時間不一樣快！|An afternoon inside, and days outside. Time runs at different speeds!
g|happy|我想放一個沙漏進去，外面也放一個，再拿出來比。|I'd like to put an hourglass in there and keep one out here, and then compare them.
a|happy|誰進去拿呢？|Who'd go in to fetch it?
g|nervous|……用繩子拉。我站外面。|…I'd use a rope. From outside.
g|idle|他沒有數錢。所以他想要的，不是那個數字。|He didn't count the money. So it wasn't the number he wanted.
a|idle|嗯。我也這麼想。|Mm. I think so, too.
@ahd
g|idle|還了。晚了，可是還了。|They paid. It was late, but they paid.
a|idle|晚還的，也算數嗎？|Does it count if it's late?
g|idle|算。可是要多還。這樣才對。|It counts. But you pay more. That's only right.
g|angry|鎮長應該出最多。錢是他賴掉的。|The mayor should have paid the most. He's the one who broke the promise.
a|idle|故事沒有說他出了多少。|The story doesn't say how much he gave.
g|idle|你寫的時候，替他寫一個數字。寫到他會捨不得。|When you write it, put a number in for him. Make it one he'd feel.
g|happy|……草戒指。我喜歡那個。|…The grass ring. I like that.
@vellamo
g|idle|皆大歡喜的結局，我通常會說：「太便宜他們了。」|With a happy ending like this, I'd usually say, "They got off cheaply."
a|idle|這次呢？|And this time?
g|happy|這次沒有便宜啊！付了好幾倍！|Not this time! They paid several times over!
g|nervous|而且老實說，換成我是鎮長，可能也會想殺價。|And to be honest, if I'd been the mayor, I might've wanted to haggle, too.
a|surprised|你？|You?
g|sad|想一下下而已！所以才要有人在旁邊說：「不可以。」|Only for a second! That's why you need someone beside you to say, "Don't."
a|happy|那我會在旁邊說。|Then I'll be beside you to say it.
@mizan
g|idle|出來的那首曲子，我想是進去那首，倒過來吹。|The tune that brought them out, I think, was the first one played backwards.
a|surprised|我從來沒有這樣想過。|I'd never thought of that.
g|happy|這樣比較對稱。|It's more symmetrical.
g|idle|只有花衣人沒有回到原來的地方。|Only the piper didn't end up where he began.
a|idle|他會去哪裡呢？|Where do you suppose he went?
g|idle|下一個有老鼠的鎮。希望那裡的人，先把錢放在桌上。|The next town with rats. I hope they put the money on the table first.
@chandani
g|happy|回來了！大家都回來了！|They're back! They're all back!
a|happy|跛腳的男孩第一個去接他們。|The boy with the bad leg was the first one there to meet them.
g|sad|我沒有哭喔。是茶太燙。|I'm not crying. The tea's too hot.
a|idle|我幫你吹涼。|I'll blow on it for you.
g|nervous|姊姊，草編的戒指，過幾天就會壞掉，對不對？|Ariadne, a grass ring falls apart in a few days, doesn't it?
a|idle|嗯。草會乾。|Mm. Grass dries out.
g|happy|那大家輪流編新的給她！有一百三十個人耶！|Then they can take turns making her new ones! There's a hundred and thirty of them!
@shirin
g|happy|付了！終於付了！早點付不就好了嘛！|They paid! At last! Why couldn't they have done that to start with?
g|idle|拖越久，利息越高。我天天都在跟客人講這句話。|The longer you leave it, the more interest you owe. I tell customers that every single day.
a|idle|花衣人的利息，你覺得合理嗎？|Do you think the piper's interest was fair?
g|angry|不合理！怎麼可以拿孩子當抵押！明天我就把這條寫進規定！|No! You can't take children as security! I'm putting that in the rules tomorrow!
a|happy|你們老闆會答應嗎？|Will your boss agree to that?
g|happy|不答應，我就吹笛子給他聽。|If he doesn't, I'll play him a tune on the pipe.
`
});
