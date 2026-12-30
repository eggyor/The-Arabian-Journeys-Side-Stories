/* 〈羽衣〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js */
TEA.stories.push({
  id: 'feather-robe',
  title: '羽衣|The Feather Robe',
  blurb: '有人在水邊撿到一件會飛的衣服。從巴斯拉到北海，每座港口都有人會說。|Someone finds a robe that can fly. From Basra to the northern sea, every harbour tells it.',
  region: 'world', place: '各地|Many lands',
  origin: '男人藏起鳥仙女的羽衣，娶她為妻，直到她找回羽衣飛走。世界上最早的文字記錄來自中國，大約是四世紀以後的事。學者把這一類故事叫作「天鵝處女」。|A man hides a bird-maiden\'s robe and marries her, until she finds it and flies. The earliest written version comes from China, from around the year 300 or later. Scholars call the whole family of tales “the swan maiden”.',
  history: '故事沿著商路和海路越傳越遠。在阿拉伯，它收進《一千零一夜》，多了一段尋妻的長途冒險。在蘇格蘭北邊的小島，羽衣變成海豹皮。在日本，它成了能劇，漁夫當場就把羽衣還了。|It travelled along the trade roads and the sea lanes. In Arabic it joined the Thousand and One Nights and gained a long quest for the lost wife. On the isles north of Scotland the robe became a sealskin. In Japan it became a Noh play, where the fisherman gives the robe straight back.',
  parts: ['水邊', '藏起來', '日子', '箱子', '門口'],
  endings: [
    { id: 'waqwaq', title: '瓦克瓦克群島|The Islands of Waq', hint: '巴斯拉的說法：她留下地址，飛走了。|As told in Basra: she leaves an address and flies.', source: '《一千零一夜》的〈巴斯拉的哈桑〉|“Hasan of Basra” in the Thousand and One Nights' },
    { id: 'seal', title: '海豹皮|The Sealskin', hint: '北方島上的說法：她回到海裡。|As told on the northern isles: she goes back to the sea.', source: '奧克尼與昔德蘭群島的海豹女傳說|the selkie legends of Orkney and Shetland' },
    { id: 'pine', title: '松林裡的舞|The Dance in the Pines', hint: '東方海邊的說法：從頭就不一樣。|As told on the eastern shore: it was never like that.', source: '日本三保松原的羽衣傳說與能劇〈羽衣〉|the Hagoromo legend of Miho, Japan, and the Noh play' }
  ],
  script: `
# open
a|idle|今天說羽衣。每座港口都有人會說的故事。|Today, the feather robe. Every harbour has someone who can tell it.
a|idle|前半段大家說得差不多。結尾就各說各的了。|The first half is much the same everywhere. The endings are not.
@nadir
g|surprised|羽毛做的衣服？要夠輕才飛得起來。|A robe made of feathers? It'd have to be light enough to fly.
a|happy|先聽，再算。|Listen first. Then calculate.
@ahd
g|idle|每座港口都在說。那就是有人真的做過。|Every harbour tells it. Then someone really did it.
a|idle|也許。可能還不只一個。|Perhaps. Maybe more than one.
@vellamo
g|idle|老題材了。這種故事，全看說的人行不行。|An old one. With these, it all comes down to the teller.
a|nervous|……我盡量。|…I'll do my best.
@mizan
g|idle|一個開頭，好幾個結尾。像一棵樹。|One beginning, several endings. Like a tree.
a|happy|嗯。今天只爬其中一枝。|Mm. We'll climb just one branch today.
@chandani
g|nervous|羽毛……有小鳥受傷嗎？|Feathers… does a bird get hurt?
a|idle|沒有受傷。可是會有一點難過。|Nobody's hurt. But it's a little sad.
g|sad|那我先抱著墊子。|Then I'll hold on to the cushion.
@shirin
g|lovestruck|有衣服就有美人，有美人就有愛情！|A robe means a beauty, and a beauty means romance!
a|nervous|……你先不要太期待。|…Don't get your hopes up yet.

# recap
a|idle|前面你聽過了，我說快一點。|You've heard the first part. I'll be quick.
s|shoreline-dusk|ocean
a|idle|十個姊妹穿著羽衣，飛到水邊玩水。|Ten sisters in feather robes flew down to the water to play.
a|idle|一個年輕人藏起了小妹妹的羽衣，她回不了家。|A young man hid the youngest one's robe, and she couldn't go home.
a|idle|他把她帶回去。兩人成了家，有了兩個孩子。|He took her back with him. They made a home and had two children.
a|idle|他對她很好，可是從來沒有告訴她，羽衣在哪裡。|He was good to her, but he never told her where the robe was.
a|idle|有一天他出遠門，箱子打開了，她找到了羽衣。|One day, while he was away, the chest was opened and she found it.
b|wind
a|idle|起風了。她站在門口，屋裡是孩子，屋外是天空。|The wind rose. She stood at the door, her children inside and the sky outside.
@nadir
g|idle|我記得。她每次起風都會看雲。|I remember. She watched the clouds whenever the wind rose.
g|happy|今天的風速，應該也可以起飛。|Today's wind would do for taking off, too.
@ahd
g|idle|記得。他應該還她。|I remember. He should have given it back.
g|idle|再聽幾次，我也會這樣說。|I'll say so however many times I hear it.
@vellamo
g|happy|有前情提要，專業！|A recap! Very professional!
g|idle|好，直接上結尾。我準備好打分數了。|Right, on to the ending. I'm ready to score it.
@mizan
g|idle|同一個開頭，再走一次。|The same beginning, walked again.
g|happy|這次會走到不同的地方。|This time it'll come out somewhere else.
@chandani
g|angry|我還在生那個人的氣！|I'm still mad at that man!
g|nervous|這、這次的結尾，會不會好一點？|W-will the ending be nicer this time?
@shirin
g|happy|我記得！分數被我扣到變負的那個！|I remember! The one whose score I took below zero!
g|lovestruck|快說快說，這次有沒有比較甜？|Go on, go on, is it any sweeter this time?

# 1
s|shoreline-dusk|ocean
a|idle|從前有個年輕人，住在離水很近的地方。|Once there was a young man who lived close to the water.
a|idle|南方有個大港叫巴斯拉，那裡的人說他是金匠。|In Basra, a great port in the south, they say he was a goldsmith.
a|idle|北方小島上的人說他是漁夫。|On the small islands up north, they say he was a fisherman.
a|idle|都說那片水美得不像人間。我沒見過，就想成白鹽港的傍晚。|They say the water was too lovely for this world. I've never seen it, so I picture dusk at White Salt Port.
a|idle|有一天，十隻大鳥落在岸邊，把羽毛像衣服一樣脫下來。|One day ten great birds landed on the shore and took off their feathers like clothes.
a|idle|底下是十個姊妹。她們把羽衣搭在石頭上，下水去了。|Underneath were ten sisters. They laid their robes on the rocks and went into the water.
a|idle|年輕人躲在蘆葦後面，看著最小的那一個。|The young man hid in the reeds and watched the youngest.
a|sad|故事只看最小的妹妹。我每次都會想，第九個姊姊叫什麼名字。|The story only looks at the youngest. I always wonder what the ninth sister was called.
@nadir
g|surprised|那麼大的鳥，翅膀要比這間房間還寬。|A bird that size would need wings wider than this room.
g|happy|脫得下來，表示骨架和羽毛是分開的。這個設計很新。|If it comes off, the frame and the feathers are separate. That's a new design.
a|idle|她們大概沒有把它當成設計。|I don't think they saw it as a design.
g|nervous|……那要有人告訴她們。|…Then someone ought to tell them.
@ahd
g|idle|他應該出聲。|He should have made a sound.
g|idle|咳一下就好。她們會知道那裡有人。|One cough. They'd have known someone was there.
a|idle|他要是咳了，就沒有這個故事了。|If he'd coughed, there'd be no story.
g|nervous|……那也很好。|…That would be fine too.
@vellamo
g|idle|等等，躲在蘆葦後面？男主角一出場就扣分。|Wait, hiding in the reeds? The lead loses points on his entrance.
g|surprised|而且他在那裡做什麼？動機呢？|And what was he doing there? Where's his motive?
a|idle|有人說他在等船。|Some say he was waiting for a boat.
g|happy|好，勉強過關。你繼續。|Fine, barely passes. Go on.
@mizan
g|idle|十個人走進水裡，水面會有十個圓。|Ten people step into the water, and there are ten circles on it.
g|happy|圓和圓碰到的地方，會變成花瓣。那一刻最好看。|Where circles cross, they make petals. That's the loveliest moment.
a|idle|他沒有在看水面。|He wasn't looking at the water.
g|idle|嗯。他錯過了。|Mm. He missed it.
@chandani
g|happy|十隻大鳥！牠們會讓人摸嗎？|Ten big birds! Do they let people pet them?
g|nervous|那個人躲著看，會嚇到牠們的啦。|But that man's hiding and staring. He'll scare them.
a|idle|她們還不知道。|They don't know yet.
g|angry|那、那我來學驢叫！她們聽到就會飛走！|Th-then I'll bray! They'll hear me and fly away!
@shirin
g|lovestruck|傍晚、水邊，還一次來十個美人！|Dusk, the water's edge, and ten beauties at once!
g|idle|那他呢？他長得帥嗎？|What about him? Is he handsome?
a|idle|巴斯拉的人說非常帥。|In Basra they say extremely.
g|happy|好，那躲起來的事，我先不計較。|Good. Then I'll let the hiding slide. For now.

# 2
a|idle|天快黑了，姊妹們上岸，一個一個穿上羽衣。|It grew dark. The sisters came ashore and put on their robes, one by one.
a|idle|最小的妹妹找不到她的那一件。年輕人把它藏起來了。|The youngest couldn't find hers. The young man had hidden it.
a|idle|姊姊們繞著水邊找，找到天色全黑，只好飛走。|Her sisters circled the shore until the light was gone, and then they had to fly.
a|sad|這一句是我自己加的：第九個姊姊飛得最低。|I added this line myself: the ninth sister flew lowest of all.
s|caravan-road-dusk
a|idle|年輕人這才走出來，給她披上斗篷，請她跟他回家。|Only then did he step out, put a cloak round her, and ask her to come home with him.
a|idle|有人說他勸了一整晚，有人說她一路上都沒有開口。|Some say he pleaded all night. Some say she never spoke the whole way.
a|idle|羽衣鎖進箱子裡，鑰匙交給他的母親保管。|The robe was locked in a chest, and his mother was given the key to keep.
@nadir
g|nervous|他把別人飛行的工具拿走了。|He took away someone else's means of flight.
g|idle|真的想知道怎麼飛，應該借來研究，再還回去。|If he really wanted to know how it flew, he should've borrowed it, studied it, and given it back.
a|idle|他想知道的是別的事。|It was something else he wanted.
g|surprised|……還有別的事嗎？|…What else is there?
@ahd
g|angry|他偷了東西，再拿一件斗篷給她。|He robbed her, and then he handed her a cloak.
g|angry|她會以為他是來幫忙的。以後每一件事，都從這裡開始錯。|She'll think he came to help. Everything after goes wrong from here.
a|idle|換成你，會怎麼做？|What would you do, in his place?
g|idle|還她。道歉。走開。|Give it back. Apologise. Walk away.
@vellamo
g|angry|不行，這個角色我救不了。自己藏的，自己來安慰？|No, I can't save this character. He hides it, then he comforts her about it?
g|idle|編劇要他當好人，至少讓他心虛一下嘛。|If the writer wants him decent, at least let him feel guilty.
a|idle|我說的時候，會讓他走路絆一下。|When I tell it, I have him stumble on the path.
g|sad|一個人在外地，連回家的路都被收走。……我笑不出來。|Far from home, and someone's taken your way back. …I can't laugh at that.
@mizan
g|idle|九個往上，一個留在原地。|Nine go up, and one stays where she is.
g|idle|這個形狀缺了一角。看的人，眼睛會一直停在那裡。|The shape's missing a corner. The eye keeps going back to it.
a|sad|第九個姊姊也一直在看。|The ninth sister kept looking back, too.
g|sad|……嗯。|…Mm.
@chandani
g|angry|壞人！大壞人！那是她的衣服！|Bad man! Big bad man! Those are her clothes!
g|sad|姊姊們一定一邊飛一邊哭。|Her sisters must have cried the whole flight home.
a|sad|我也是這樣想的。|I think so too.
g|nervous|我去陪她找！驢子走丟，都是我找回來的！|I'll help her look! I'm the one who finds the lost donkeys!
@shirin
g|surprised|咦？藏起來？剛剛說不計較的，我收回！|What? He hid it? I take back letting it slide!
g|angry|這就像主管把你的假單藏起來，再請你喝茶！|That's like your manager hiding your leave request and then treating you to tea!
a|nervous|有這種事嗎？|Does that happen?
g|sad|上個月。|Last month.

# 3
s|market-stall
a|idle|他們成了家。她學會生火、補網，學會這裡的話。|They made a home. She learned to light a fire, to mend nets, to speak as people do here.
a|idle|第三年有了一個孩子，第五年又有一個。|In the third year there was a child, and in the fifth, another.
a|idle|他待她很好。從市集回來，總會帶一點甜的給她。|He was good to her. He never came back from market without something sweet.
s|private-courtyard
b|wind
a|idle|只是每到起風的日子，她會站在門口，看雲走得快不快。|Only, on windy days, she'd stand at the door and watch how fast the clouds went.
a|idle|他看見了。那天晚上，他去摸了摸箱子的鎖。|He noticed. That night he went and touched the lock on the chest.
a|idle|鑰匙還在他母親身上。她天天看著媳婦，一句話也沒有說。|His mother still had the key. She saw her daughter-in-law every day and never said a word.
a|sad|如果是我寫，會讓那位母親有一次差點開口。|If I were writing it, I'd let the mother almost speak. Just once.
@nadir
g|happy|看雲的速度，可以推算高處的風。她的方法是對的。|You can work out the high winds from the speed of the clouds. Her method's sound.
g|idle|五年，每次起風都看。這是很完整的紀錄了。|Five years, every windy day. That's a very complete record.
a|idle|你覺得她在記什麼？|What do you think she was recording?
g|nervous|……適合起飛的日子。|…Good days for taking off.
@ahd
g|idle|他對她好。他也檢查了鎖。|He was good to her. He also checked the lock.
g|headache|兩件事放在一起，我不知道該怎麼判。|Put those two together and I don't know how to judge him.
a|idle|你試著當那位母親看看。|Try being the mother instead.
g|sad|……我會把鑰匙放在桌上，然後出去餵雞。|…I'd leave the key on the table. Then go out and feed the hens.
@vellamo
g|idle|這段節奏好。很平淡，可是門口那一幕，拍得真會。|Good pacing. It's quiet, but whoever framed that doorway knew their job.
g|sad|我十二歲第一次跟商隊出門，也是一直回頭，看到城不見為止。|I was twelve on my first caravan. I kept looking back until the city was gone.
a|idle|那時候想回去嗎？|Did you want to go back?
g|happy|想啊。可是也想看前面。好煩喔。|I did. But I wanted to see what was ahead, too. So annoying.
@mizan
g|idle|門口、雲、箱子。三個點，每天都連著。|The door, the clouds, the chest. Three points, joined every day.
g|idle|這個三角形很牢固。可是不好看。|It's a very sturdy triangle. But it isn't pretty.
a|idle|為什麼？|Why not?
g|nervous|每個角都知道另外兩個在哪裡，只是都不說。|Each corner knows where the other two are. None of them says so.
@chandani
g|happy|有甜的耶！……可是，阿芒每天也有蘿蔔吃。|She gets sweets! …But Amang gets radishes every day, too.
g|sad|牠還是會把門閂咬開。|He still chews the latch open.
a|surprised|你說得很好。|That's very well put.
g|surprised|真的嗎？我只是在說阿芒。|Really? I was only talking about Amang.
@shirin
g|lovestruck|會帶點心回家……這種男人很難找耶。|He brings sweets home… Do you know how rare that is?
g|nervous|不對不對，他有上鎖。加一分，扣十分。|No, no, there's the lock. Plus one, minus ten.
a|idle|那位母親呢？|And the mother?
g|sad|最難做人的就是她。像我，夾在老闆和客人中間。|She's got the worst of it. Like me, stuck between the boss and the customers.

# 4
s|inn-room
a|idle|有一天，年輕人出遠門，要好幾天才回來。|One day the young man went on a long trip and would be gone for days.
a|idle|在巴斯拉的說法裡，宮裡的貴人想看這件寶物，逼他母親拿出來。|In Basra they say someone at the palace wanted to see this treasure, and made his mother bring it out.
a|idle|在北方島上的說法裡，是孩子玩耍時在穀堆底下翻到的。|On the northern isles, a child at play turned it up under the corn stack.
a|idle|總之，羽衣見了光。還是當年的樣子，連折痕都沒有變。|One way or another, the robe saw daylight. It hadn't changed, not even the creases.
a|idle|孩子問：「媽媽，這是誰的衣服？」|The child asked, "Mama, whose is this?"
a|idle|她說：「是媽媽的。」|She said, "It's Mama's."
a|sad|大家都看著她。我會去看那個孩子，他還扶著箱蓋。|Everyone looks at her then. I look at the child, still holding up the lid.
@nadir
g|idle|羽毛放那麼多年，會被蟲蛀。箱子裡一定有樟腦。|Moths get into feathers after that many years. There must've been camphor in the chest.
g|surprised|所以有人每年都在換。|So somebody changed it every year.
a|idle|嗯。有人一直在照顧它。|Mm. Somebody was looking after it.
g|nervous|……都照顧得這麼好了，為什麼不還？|…If they took such good care of it, why not give it back?
@ahd
g|idle|不應該讓孩子來找到。|It shouldn't have been the child who found it.
g|sad|大人沒有做的決定，最後落到最小的人手上。|The choice the grown-ups wouldn't make ended up in the smallest hands.
a|idle|很多事都是這樣。|A great many things go that way.
g|angry|所以要早一點做。|So make the choice sooner.
@vellamo
g|surprised|來了，關鍵道具！前面鋪陳那麼多，就等這一刻。|There it is, the key prop! All that build-up for this.
g|idle|不過「剛好出遠門」，太巧了吧。扣半分。|But he just happens to be away? Too convenient. Half a point off.
a|idle|他常常出門。她等到這一次。|He was often away. This was the time she'd waited for.
g|sad|……喔。那不扣了。|…Oh. I'll give it back, then.
@mizan
g|idle|折痕沒有變。|The creases hadn't changed.
g|nervous|那她呢？五年，人的形狀會變。還穿得下嗎。|What about her? In five years a person's shape changes. Would it still fit?
a|sad|我也想過這件事。|I've wondered about that too.
g|sad|（低頭看著茶杯）奇怪，眼睛有點熱。不知道為什麼。|(Looking down at the teacup) Strange. My eyes are warm. I don't know why.
@chandani
g|sad|她說「是媽媽的」……|She said, "It's Mama's"…
g|nervous|我、我把臉埋在驢子脖子上，也會聞到坎貝。|W-when I bury my face in a donkey's neck, I can smell Cambay.
a|happy|坎貝是什麼味道？|What does Cambay smell like?
g|laughing|草！還有一點臭。哇嘎嘎！|Grass! And a bit stinky. Wakakaka!
@shirin
g|sad|糟糕，我要哭了。小孩問這種問題，最厲害了。|Oh no, I'm going to cry. Nothing beats a child asking that.
g|angry|快穿上！趁他還沒有回來！加油！|Put it on! Quick, before he comes back! You can do it!
a|idle|孩子還拉著她的袖子。|The child still had hold of her sleeve.
g|sad|……啊。對喔。|…Ah. Right.

# 5
s|private-courtyard-dusk|wind
a|idle|那天起了風，雲走得很快。|The wind rose that day, and the clouds went fast.
a|idle|她把羽衣披上。手臂還記得該怎麼做。|She put on the robe. Her arms still remembered what to do.
a|idle|她走到門口。屋裡是她的孩子，屋外是她的天空。|She went to the door. Inside were her children. Outside was her sky.
a|idle|每個說故事的人，都會在這裡喝一口茶。|Every teller stops here for a sip of tea.
a|idle|天上那九個姊姊，沒有人知道是今天。|Up there, not one of the nine sisters knew it was today.
a|sad|如果是我寫，第九個姊姊每年都會回到水邊，數一次石頭。|If it were mine, the ninth sister would go back to that shore every year and count the rocks.
@nadir
g|idle|五年沒有飛，肌肉會忘記。她應該先在低的地方試。|After five years, muscles forget. She ought to try it low down first.
g|happy|從屋頂起飛比較省力。|It takes less effort from a rooftop.
a|happy|你在替她想辦法。|You're finding her a way.
g|nervous|……我只是在算。|…I'm only working it out.
@ahd
g|headache|走，孩子會難過。不走，她會難過。|If she goes, the children grieve. If she stays, she does.
g|idle|我在找沒有人受傷的做法。找不到。|I'm looking for a way where nobody's hurt. I can't find one.
a|sad|我也找過。|I've looked too.
g|sad|錯的那一步在水邊。後面的，都是在替那一步付出代價。|The wrong step was back at the water. Everyone since has been paying for it.
@vellamo
g|idle|停在這裡，高招。現在誰都不敢起來倒茶。|Stopping here, that's clever. Nobody dares get up to pour the tea.
g|sad|離家越久，越怕回去的時候，那裡已經不認得我了。|The longer you're away, the more you fear home won't know you any more.
a|idle|那你還會回去嗎？|Would you still go back?
g|happy|會啊！帶伴手禮回去，他們就不好意思不認得。|Of course! Bring presents, and they'll be too embarrassed not to know you.
@mizan
g|idle|門是一條線。裡面一半，外面一半。|A doorway is a line. Half inside, half out.
g|happy|她站在線上，所以這一刻，兩邊都是完整的。|She's standing on it. So for this moment, both sides are whole.
a|sad|只有這一刻。|Only this moment.
g|sad|嗯。我想讓她多站一會兒。|Mm. I'd like to let her stand there a little longer.
@chandani
g|nervous|不、不能兩個都要嗎？天空跟小孩，都要。|C-can't she have both? The sky and the children?
g|happy|小孩可以坐在背上！驢子就可以載兩個！|They can ride on her back! A donkey can carry two!
a|happy|有一種說法，真的是這樣。|There's one telling where that's just what happens.
g|surprised|真的？！那、那我要聽！|Really?! I w-want to hear it!
@shirin
g|sad|我最怕這種的。選哪一邊都要哭。|I dread this kind. You cry whichever way it goes.
g|nervous|上次老闆問我要加薪還是放假，我也在門口站了一個下午。|When my boss asked if I'd like a raise or a holiday, I stood in a doorway all afternoon, too.
a|idle|最後選了什麼？|Which did you choose?
g|angry|他說他只是問問。|He said he was only asking.

# fork
a|idle|說到這裡，每座港口就走上不同的路了。|From here, every harbour goes its own way.
a|idle|我聽過三種。今天說哪一種呢？|I've heard three. Which shall it be today?

# end waqwaq
s|barkala-capital-window-dusk|wind
a|idle|這是巴斯拉的說法。她抱起兩個孩子，飛到屋頂上。|This is how Basra tells it. She gathered up both children and flew to the rooftop.
a|idle|她對他母親說：「想我，就到瓦克瓦克群島來。」那是世界盡頭。|"If he misses me," she told his mother, "let him come to the Islands of Waq." That's the far end of the world.
s|ship-underway-dusk|ocean
a|idle|中間隔著七道山谷、七片海。他走了好幾年，真的去了。|Seven valleys and seven seas lay between. It took him years, but he went.
a|idle|他在路上得到一頂隱身帽，戴上就沒有人看得見他。|On the way he came by a magic cap. Whoever wore it couldn't be seen.
s|palace-hall-dusk
a|idle|島上的女王是她的大姊。大姊氣她嫁給凡人，把她關了起來。|The queen of the islands was her eldest sister, who was angry that she'd married a mortal, and locked her up.
a|idle|女王身邊有個老婦人。這對姊妹從小就是她帶大的。|The queen had an old woman at her side, who had raised both sisters from when they were small.
a|idle|老婦人替妹妹求情，被女王打了一頓，趕出宮去。|The old woman pleaded for the younger one. The queen had her beaten and thrown out.
a|idle|那天晚上，丈夫戴著帽子溜進宮裡，老婦人回來替他們開門。|That night the husband slipped in under his cap, and the old woman came back to open the door for them.
a|idle|一家人平安回到家。故事說他們從此沒有再分開。|The family got home safely. The story says they were never parted again.
@after
a|sad|說完這一種，大家都記得那頂帽子。我會想到那位老婦人。|After this one, everybody remembers the cap. I think of the old woman.
a|idle|兩個都是她帶大的孩子。一個關了另一個，她夾在中間。|She raised them both. One locked up the other, and there she was in the middle.
a|idle|如果是我寫，有一天女王會去敲她的門，好好說一聲對不起。|If it were mine, the queen would knock on her door one day and say a proper sorry.
@nadir
g|surprised|隱身帽的原理是什麼？光要從旁邊繞過去才行。|How does the cap work? The light would have to go round him.
g|idle|不過戴帽子溜進去，做法不夠新。他應該造一個會飛的東西。|Sneaking in under a cap isn't very original, though. He should have built something that flies.
a|happy|那要造好幾年。|That would take him years.
g|idle|她留了地址。有地址，就可以慢慢造。|She left an address. With an address, he can take his time.
a|surprised|……你說得對。她留了地址。|…You're right. She did leave an address.
g|nervous|姊，小時候你每晚說故事，我都聽到一半就睡著。|Sis, when we were little you told me a story every night, and I always fell asleep halfway.
g|idle|所以我一直以為，故事都沒有結尾。|So for years I thought stories didn't have endings.
a|happy|那今天補你一個。|Then here's one I owed you.
@ahd
g|idle|七道山谷，七片海。他用走的還。|Seven valleys, seven seas. He's paying it back on foot.
a|idle|這樣算還清了嗎？|Does that settle it?
g|idle|不算。路是他自己要走的。要問她想要什麼。|No. The walking was his idea. He has to ask what she wants.
a|idle|如果由你來定規矩呢？|And if you were the one making the rules?
g|idle|第一條，拿了要還。|First: what you take, you return.
g|angry|第二條，替人開門的人，不能讓她一個人挨打。|Second: whoever opens the door for others doesn't take the beating alone.
a|happy|第二條，我會抄在頁邊。|I'll copy the second one into the margin.
g|nervous|……你說故事的時候，頭比較不痛。就這樣。|…My head hurts less when you're telling a story. That's all.
@vellamo
g|happy|好，總評！場面大、道具多、跨海追妻，一定賣座。|All right, the verdict! Big sets, good props, a chase across the sea. It'll sell out.
g|idle|可是姊姊關妹妹那段，動機太薄了。就為了面子？|But the sister locking her up, that's thin. Just to save face?
a|idle|有時候，真的就為了面子。|Sometimes it really is just that.
g|sad|……也是。|…True.
g|happy|不過留地址這一筆，滿分。想走，又想被找到。|The address, though, full marks. She wants to go, and she wants to be found.
a|idle|換成你，會留地址嗎？|Would you leave one?
g|nervous|我？我會畫一隻駱駝，讓你們自己猜。|Me? I'd draw a camel and let you all guess.
@mizan
g|idle|七、七、七。我不太喜歡七。|Seven, seven, seven. I'm not fond of seven.
a|idle|那這個結尾呢？|And this ending?
g|happy|去的路和回來的路，中間圍出一塊很大的地方。很好看。|The road out and the road back enclose a very large space. It's beautiful.
g|idle|那位老婦人是門的鉸鏈。門動了，大家只看門。|The old woman is the hinge. When a door moves, people only look at the door.
a|surprised|這一句可以給我嗎？|May I have that line?
g|happy|可以。|You may.
g|idle|（摸了摸杯緣）我家的門也有鉸鏈。我回去看看它。|(touching the rim of the cup) My door's got hinges, too. I'll have a look at them when I get home.
@chandani
g|happy|背著小孩飛！我就說可以吧！|She flew with the children! I told you she could!
g|angry|可是那個女王好壞！打老婆婆的人最壞了！|But that queen's horrible! Hitting an old lady is the worst!
a|idle|你想跟老婆婆說什麼？|What would you say to the old lady?
g|sad|我想帶她來坎貝。驢子都很溫柔，沒有人會打她。|I'd bring her to Cambay. The donkeys are gentle, and nobody would hit her.
g|happy|每天給她吃甜的。兩塊！|She'd get sweets every day. Two!
a|happy|好。那我就寫，她後來住在坎貝。|All right. I'll write that she lived in Cambay after that.
g|laughing|哇嘎嘎！真的？不可以忘記喔！|Wakakaka! Really? You're not allowed to forget!
@shirin
g|lovestruck|七片海耶！他走過七片海去找她！|Seven seas! He crossed seven seas for her!
g|happy|好，前面扣的分，我還他一半。|All right, he gets back half the points I took off.
a|happy|只有一半？|Only half?
g|idle|另一半分期。愛情歸愛情，賬歸賬。|The rest in instalments. Love is love, and accounts are accounts.
g|angry|那個女王根本就是我們主管！自己不開心，誰都不准開心。|And that queen is my manager exactly! If she's not happy, nobody's allowed to be.
a|idle|那位老婦人呢？|And the old woman?
g|sad|每間店都有一個她。事情都是她做的，名字沒有人寫。|Every shop has one of her. She does all the work, and nobody writes her name down.

# end seal
s|shoreline|ocean
a|idle|這是北方小島的說法。她是海豹變的，羽衣是一張海豹皮。|This is how the northern islands tell it. There she's a seal, and the robe is her sealskin.
a|idle|我沒見過海豹。說的人比了半天，我想是一種會游泳的大狗。|I've never seen a seal. The teller waved his hands a good deal. I think it's a kind of large swimming dog.
a|idle|丈夫帶著大孩子出海，只有小女兒腳受了傷，留在家裡。|The husband took the older ones out fishing. Only the youngest girl was home, with a hurt foot.
a|idle|母親問她有沒有見過一張皮。她說：「見過，爸爸藏起來了。」|Her mother asked if she'd ever seen a skin. "Yes," she said. "Papa hid it."
a|idle|母親親了親她，跑到海邊，披上皮，跳進水裡。|Her mother kissed her, ran to the shore, pulled on the skin and leapt in.
s|underwater
a|idle|原來她被帶走之前，在海裡早就有丈夫了。他一直在等她。|It turned out she'd had a husband in the sea before she was taken. He'd been waiting for her all along.
a|idle|她遠遠說了一聲再見，跟著他潛下去了。|She called goodbye from far out, and dived after him.
s|shoreline-dusk|ocean
a|idle|有人說後來孩子在岸邊還見過她。也有人說再也沒有。|Some say the children saw her again from the shore. Some say they never did.
@after
a|sad|說完這一種，我總是想到那個腳受傷的小女兒。|After this one, I always think of the little girl with the hurt foot.
a|sad|她只是照實回答，媽媽就走了。沒有人告訴她錯不在她。|She only gave an honest answer, and her mother left. No one told her it wasn't her fault.
a|idle|如果是我寫，海豹每年會回來一次，看她的腳好了沒有。|If it were mine, the seal would come back once a year to see if her foot had healed.
@nadir
g|idle|海豹要浮上來換氣。每次浮上來，都看得見岸。|Seals have to come up for air. Every time they do, they can see the shore.
g|idle|所以說沒見過的人，可能只是看的時間不對。|So the people who never saw her might've been looking at the wrong time.
a|surprised|……我沒有這樣想過。|…I'd never thought of that.
g|happy|記下潮汐，站對時間，就見得到。這個方法還沒有人試過。|Record the tides, stand there at the right hour, and you'd see her. No one's tried that yet.
a|happy|小女兒會需要一個你這樣的弟弟。|That little girl could have used a brother like you.
g|nervous|觀星台的台階不會咬人。小時候那樣說，是要你背我上去。|The observatory steps don't bite, Sis. I only said so when I was little, so that you'd carry me.
g|happy|坐在你背上，看得比較高。|I could see farther from up there.
a|happy|我也知道。|I knew that, too.
@ahd
g|idle|她走了。這是對的。|She left. That was right.
g|headache|可是那個孩子沒有做錯，卻要承擔。這裡我算不出來。|But the child did nothing wrong, and she carries it. I can't work that part out.
a|idle|想像你就在那間屋子裡。你會怎麼做？|Imagine you're in that house. What would you do?
g|idle|……坐下來。跟她說：「你說的是實話。實話沒有錯。」|…Sit down. Tell her, "You told the truth, and there's nothing wrong with the truth."
g|sad|然後替她看腳。|Then look at her foot.
a|happy|這比我寫的好。|That's better than what I'd have written.
g|nervous|……下次再說一個。我喜歡聽你說。|…Tell me another next time. I like listening to you.
g|nervous|不是因為茶。|It's not because of the tea.
@vellamo
g|idle|這個版本最狠。沒有配樂，說走就走。|This one's ruthless. No music, she just goes.
g|surprised|而且還有前夫？這麼重要的角色，現在才說！|And there's a first husband? You can't bring in someone that important now!
a|idle|島上的人說大家本來就知道。|The islanders say everybody knew already.
g|sad|欸，她在水裡回頭看，會不會覺得房子變得好小？|Hey, when she looked back from the water, do you think the house seemed tiny?
a|idle|你看過那樣的？|Have you seen that?
g|idle|第一次坐船的時候。整座城小得像一枚紋章。|My first time on a ship. The whole city was as small as a crest.
g|nervous|我眼睛酸了一整天。是海風啦，海風很鹹。|My eyes stung all day. It was the sea wind. It's very salty.
@mizan
g|idle|岸是一條線。她在一邊，孩子在另一邊。|The shore is a line. She's on one side, the child's on the other.
g|happy|可是潮水來的時候，線會移動。|But when the tide comes in, the line moves.
g|idle|所以有時候，她們停在同一個地方。|So sometimes, they've been in the same place.
a|surprised|只是時間不同。|Only at different times.
g|sad|（按住胸口）這裡有個東西。不知道是什麼。|(A hand on the chest) There's something here. I don't know what it is.
a|idle|難過嗎？|Is it sadness?
g|idle|還沒有名字。先放著。|It doesn't have a name yet. I'll leave it there.
@chandani
g|sad|她的腳還在痛，媽媽就不見了……|Her foot still hurt, and then her mama was gone…
g|angry|誰敢怪她，我就去站在她前面！|If anyone dares blame her, I'll stand right in front of her!
a|idle|你會跟她說什麼？|What would you say to her?
g|nervous|說、說我也會想媽媽。想的時候，就去摸驢子。|I'd s-say I miss my mama too. When I do, I go and pet the donkeys.
g|surprised|啊！海豹可以摸嗎？她可以摸海豹！|Oh! Can you pet seals? She could pet the seals!
a|happy|說不定，其中一隻就是。|Perhaps one of them would be her.
g|happy|那要慢慢摸。讓牠待久一點。|Then she should pet it slowly. So it stays longer.
@shirin
g|sad|你怎麼可以配著點心說這種結尾。|How can you serve an ending like that with sweets?
g|surprised|等一下，她還有前夫？！在海裡？！|Hold on, she has an ex-husband?! In the sea?!
a|idle|嗯。他一直在等。|Mm. He'd been waiting all along.
g|lovestruck|那他帥嗎？|Is he handsome?
a|nervous|……他是海豹。|…He's a seal.
g|happy|等了那麼多年，海豹也算帥。|After waiting that long, even a seal counts as handsome.
g|sad|小女兒來我們錢莊好了。我教她數錢，中午給她糖吃。|The little girl can come to our bank. I'll teach her to count money and give her sweets at noon.

# end pine
s|shoreline|ocean
a|idle|這是東方海邊的說法。那裡的人聽完前面會說：「全錯了。」|This is how the eastern shore tells it. They hear all that and say, "No, you've got it wrong."
s|forest
a|idle|他們說松林靠著海。我沒見過，先借一片山裡的樹林。|They say a pine wood stands by the sea. I've never seen it, so I'll borrow a wood from the mountains.
a|idle|漁夫看見一件羽衣掛在樹上，想帶回家當寶物。|A fisherman finds a feather robe hanging on a tree and means to take it home as a treasure.
a|idle|羽衣的主人是天上的仙女。她哭著說：「沒有它，我回不了家。」|It belongs to a maiden from heaven. She weeps and says, "Without it I can't go home."
a|idle|漁夫說：「還你可以，請跳一支舞。」又怕她拿了就飛走。|He says, "I'll return it, if you'll dance for me." But he's afraid she'll take it and fly.
a|idle|仙女說：「會懷疑的是人間，天上沒有騙人的事。」|"Doubt belongs to people down here," she says. "No one deceives in heaven."
a|idle|漁夫覺得慚愧，先把羽衣還給她。|The fisherman is ashamed, and gives it back first.
s|sky|wind
a|idle|她真的跳了。越跳越高，過了樹梢，過了有雪的山頂。|And she does dance. Higher and higher, past the treetops, past the snow on the mountain.
@after
a|idle|漁夫那天還帶著幾個同伴。故事說完了，他們一句話都沒有。|The fisherman had companions with him that day. By the end they haven't said a word.
a|sad|我會想，他們晚上回到家，有沒有人肯相信。|I wonder whether anyone believed them when they got home.
a|happy|如果是我寫，會有一個人學會半支舞，跳得很難看，跳到老。|If it were mine, one of them would learn half the dance, and dance it badly until he was old.
@nadir
g|idle|越高，看起來越小。最後變成一個點，跟星星一樣。|The higher she goes, the smaller she looks. In the end she's a point, like a star.
g|happy|從她變小的速度，可以算出那座山多高！|You could work out the height of that mountain from how fast she shrinks!
a|idle|你一個字都沒有提到舞。|You haven't said a word about the dance.
g|nervous|……應該跳得很好。|…It was probably very good.
g|idle|先還，再看。這個順序很新。別人都是先藏。|Give it back first, then watch. That's a new order. Everyone else hides it first.
a|happy|我也最喜歡這個順序。|It's my favourite order, too.
g|nervous|姊，小時候你說流星是有人在天上掉了東西。|Sis, when we were little you said a shooting star was someone up there dropping something.
g|happy|我去找了。撿到一顆鈕扣，現在還留著。|I went to look. I found a button. I still have it.
@ahd
g|surprised|他還了。|He gave it back.
g|idle|沒有保證，他也還了。這很難。|No guarantee, and he still did. That's hard.
a|idle|你會先還嗎？|Would you give it back first?
g|nervous|會。可是我會怕。|Yes. But I'd be afraid.
a|idle|如果定成規矩呢？先還，再談。|What if it were the rule? Return first, then talk.
g|idle|十個人裡，會有一個飛走。還是值得。|One in ten would fly off. It would still be worth it.
a|happy|另外九個會跳舞。|And the other nine would dance.
g|happy|……你說到她往上飛，聲音會變。我喜歡那裡。|…Your voice changes when she starts to rise. I like that part.
@vellamo
g|happy|漂亮！一杯茶的時間就解決，沒有一個角色在做蠢事！|Beautiful! All settled in one cup of tea, and not a single character does anything stupid!
g|idle|硬要挑的話，衝突不夠，撐不起第二集。|If I had to pick, not enough conflict. It won't carry a sequel.
a|idle|沒有人受傷，就沒有第二集嗎？|No one gets hurt, so there's no sequel?
g|nervous|……你這句話好犀利。|…Ouch. That's sharp.
g|sad|我在白鹽港看過一次夕陽，整片粉紅色。拍下來全糊了。|I saw a sunset at White Salt Port once, pink all over. The photograph was nothing but blur.
a|idle|漁夫也沒有留下什麼。|The fisherman had nothing left to show for it, either.
g|happy|可是他看過！這樣就贏了。|But he saw it! That's a win.
@mizan
g|idle|看見，歸還，跳舞。三步。剛好。|He sees, he returns, she dances. Three steps. Just right.
a|idle|別的說法要走好多年。|The other tellings take years.
g|happy|她往上的路，應該是螺旋。轉一圈，高一點。|Her path up must be a spiral. One turn, a little higher.
g|happy|今天最漂亮的形狀，就是這個。|That's the prettiest shape today.
a|idle|漁夫只看了一次。|The fisherman only saw it once.
g|idle|她轉第一圈的時候，地上還看得到她的影子。第二圈就沒有了。|On the first turn you could still see her shadow on the ground. By the second it had gone.
a|happy|……你連影子都看到了。|…You even saw the shadow.
g|happy|嗯。我有一直看。|Mm. I kept looking.
@chandani
g|happy|他有還！他是好人！我就知道有好人！|He gave it back! He's a good person! I knew there'd be one!
g|nervous|那她在天上，有沒有小動物陪她？|But does she have any animals to keep her company up there?
a|idle|東方的人說月亮上住著一隻兔子。|In the east they say a rabbit lives on the moon.
g|surprised|兔子！|A rabbit!
g|laughing|哇嘎嘎！那就沒問題了！|Wakakaka! Then everything's fine!
g|happy|跳半支舞的那個人，我也要學。我教驢子一起跳！|I want to learn the half a dance, too. I'll teach the donkeys!
a|happy|教會了，要請我去看。|Invite me when they've got it.
@shirin
g|lovestruck|只要一支舞，就放她走……這個漁夫太有格調了。|Just one dance, and he lets her go… That fisherman has class.
g|happy|這才叫帥！長相我可以不問。|Now that's handsome! I won't even ask what he looks like.
a|surprised|真的不問？|You really won't?
g|nervous|……問一下下。|…Maybe just a little.
g|angry|我們老闆答應的事，都要我先做完才算數。|When my boss promises something, it only counts once I've done all the work.
g|happy|「天上沒有騙人的事」，我要貼在櫃檯上！|"No one deceives in heaven." I'm putting that up on the counter!
a|happy|記得寫大一點。|Remember to write it large.
`
});
