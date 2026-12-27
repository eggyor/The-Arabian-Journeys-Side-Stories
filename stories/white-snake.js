/* 〈白蛇傳〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js */
TEA.stories.push({
  id: 'white-snake',
  title: '白蛇傳|The White Snake',
  blurb: '湖邊下雨，他把傘借給一個穿白衣的女孩。她很好，只是有一件事沒有告訴他。|Rain on the lake, and he lends his umbrella to a girl in white. She\'s lovely. There\'s only one thing she hasn\'t told him.',
  region: 'eastasia', place: '中國|China',
  origin: '中國杭州西湖的傳說。唐代已經有白蛇變成美女害人的故事，後來的說書人把它搬到了西湖邊。一六二四年，馮夢龍在《警世通言》裡寫下〈白娘子永鎮雷峰塔〉，借傘、成親和寶塔的情節才大致定了下來。|A legend of West Lake in Hangzhou, China. The Tang dynasty already had tales of a white snake who turns into a beauty and destroys men, and later storytellers moved her to the lake. In 1624 Feng Menglong set down "Madam White Is Kept Forever Under Thunder Peak Tower", with the umbrella, the marriage and the pagoda.',
  history: '早期的白蛇是妖怪，故事勸人不要貪戀美色。到了清代的戲台上，她慢慢變成深情的妻子，方成培的劇本又加上端午的酒、偷仙草和兒子祭塔。民間還流傳小青回來救人的說法。真正的雷峰塔在一九二四年倒塌，後來才重建。|Early on she was a monster, and the tale warned men off pretty faces. On the Qing dynasty stage she slowly became a devoted wife, and Fang Chengpei\'s play added the festival wine, the stolen herb, and the son who kneels at the pagoda. Folk tellings have the green snake come back to free her. The real pagoda fell in 1924, and has since been rebuilt.',
  parts: ['雨中的傘', '藥鋪', '一杯酒', '仙草', '淹水'],
  endings: [
    { id: 'bowl', title: '他按下去的缽|The Bowl He Pressed Down', hint: '最早寫成書的說法：丈夫拿起了那個缽。|As it was first written down: the husband picks up the bowl.', source: '明代馮夢龍〈白娘子永鎮雷峰塔〉|Feng Menglong\'s "Madam White Is Kept Forever Under Thunder Peak Tower"' },
    { id: 'son', title: '塔前的狀元|The Scholar at the Pagoda', hint: '戲台上的說法：有個孩子長大了。|As it\'s played on the stage: a child grows up.', source: '清代方成培的《雷峰塔》戲曲|Fang Chengpei\'s Qing dynasty play, Thunder Peak Pagoda' },
    { id: 'green', title: '小青回來了|Green Comes Back', hint: '湖邊人家的說法：妹妹沒有忘記。|As told by people round the lake: her sister hadn\'t forgotten.', source: '杭州一帶流傳的民間故事|folk tellings from round Hangzhou' }
  ],
  script: `
# open
a|idle|今天的故事，從一場雨開始。|Today's story begins with rain.
a|idle|有個人借了一把傘給別人。傘後來有沒有還，我找了好幾本書。|Somebody lends an umbrella. Whether it was ever given back, I've looked through several books to find out.
@nadir
g|happy|雨？大雨還是小雨？雲是哪一種？|Rain? Heavy or light? What sort of cloud?
a|happy|會讓人躲到樹下的那一種。|The sort that sends people under trees.
g|idle|那就是夏天的。來得快，走得也快。|A summer one, then. Quick to come, quick to go.
@ahd
g|idle|借了東西，就要還。|If you borrow a thing, you give it back.
a|idle|她是故意不還的。|She kept it on purpose.
g|surprised|……那她想做什麼？|…What was she after?
a|happy|想要他來拿。|She wanted him to come and fetch it.
@vellamo
g|happy|雨、湖、傘！不用說了，這是愛情故事！|Rain, a lake, an umbrella! Say no more. It's a love story!
a|idle|也有人說是妖怪故事。|Some people call it a monster story.
g|surprised|哎？兩種差很多耶！|Eh? That's quite a difference!
@mizan
g|surprised|下雨。|Rain.
a|idle|嗯。你最近有看到嗎？|Mm. Have you seen any lately?
g|sad|上一次是十二歲。錫吉爾馬薩很少下。|The last time, I was twelve. It hardly ever rains in Sijilmasa.
a|happy|那我把雨說長一點。|Then I'll make the rain a bit longer for you.
@chandani
g|nervous|今天有、有沒有小動物？|A-are there any animals today?
a|nervous|有兩條蛇。|There are two snakes.
g|surprised|蛇！……牠們會咬驢子嗎？|Snakes! …Do they bite donkeys?
a|happy|不會。她們不吃驢子。|No. These two don't care for donkey.
@shirin
g|lovestruck|借傘！全世界最浪漫的東西就是借傘！|Lending an umbrella! There's nothing more romantic in the world!
a|idle|為什麼？|Why?
g|happy|因為一定要再見一次面啊！|Because you have to meet again to give it back!

# recap
a|idle|前面你還記得吧。我說快一點。|You remember the first part, I think. I'll be quick.
s|shoreline|rain
a|idle|白蛇和青蛇變成兩個女孩，到湖邊來玩。許仙借了一把傘給她們。|A white snake and a green one became two girls and came to the lake. Xu Xian lent them his umbrella.
s|market-stall
a|idle|白蛇嫁給他，一起開藥鋪。有個和尚說：「你太太是蛇變的。」|White married him, and they kept a medicine shop. "Your wife is a snake," a monk told him.
a|idle|節日那天她喝了酒，現出原形，嚇死了他。她偷來仙草，救活了他。|On the feast day she drank wine and turned back, and he died of fright. She stole a herb and revived him.
s|shoreline-dusk|ocean
a|idle|和尚留住許仙不放。她引湖水淹了寺廟，淹到了山下的人家。|The monk wouldn't let Xu Xian go. She raised the lake against his temple, and it drowned the homes below.
a|idle|後來兩個人在橋上和好，生了一個兒子。現在，和尚來敲門了。|Then the two of them made it up on a bridge, and had a son. Now the monk is knocking at the door.
@nadir
g|idle|我後來把耳朵貼在桌上聽過。真的比較清楚。|I tried putting my ear to the table afterwards. You really can hear better.
g|nervous|……連隔壁在說我壞話都聽到了。快說故事。|…I even heard next door complaining about me. Tell the story, quickly.
@ahd
g|idle|她應該早一點說的。這句話，我想了好幾天。|She should have told him sooner. I've been thinking about that for days.
g|idle|好了。今天是哪一種？|All right. Which one is it today?
@vellamo
g|angry|那個許仙！我現在看到賣藥的都會先瞪一眼！|That Xu Xian! I can't pass an apothecary now without glaring at him!
g|happy|好，瞪完了。敲門之後呢？|Right, I've finished glaring. So, the knock at the door?
@mizan
g|idle|我在紙上點了好多水滴，畫了一整天的雨。|I dotted raindrops on paper. I drew a whole day of rain.
g|happy|畫完，覺得臉有點涼。繼續吧。|When I'd finished, my face felt cool. Go on.
@chandani
g|happy|我現在看到蛇，會先跟牠說你好！|When I see a snake now, I say hello first!
g|nervous|……站得好遠好遠說的。|…From very, very far away.
@shirin
g|happy|我最近出門都不帶傘！|I've stopped carrying an umbrella!
g|sad|結果喀什噶爾根本不下雨。快說故事安慰我。|And of course it never rains in Kashgar. Cheer me up with the story.

# 1
s|forest
a|idle|東方有座山，住著一條白蛇和一條青蛇。她們修煉多年，會變成人。|On a mountain in the east lived a white snake and a green one. After long training, they could turn human.
a|idle|她們變成兩個女孩，下山看熱鬧。一個穿白，一個穿青，叫小青。|They became two girls and came down to see the world. One wore white. One wore green, and was called Green.
s|shoreline|rain
a|idle|走到一座大湖邊，忽然下雨了。她們沒有傘，躲在柳樹下。|They'd come to a great lake when it began to rain. They had no umbrella, so they stood under a willow.
a|idle|有個年輕人把自己的傘遞給她們。他叫許仙，在藥鋪當學徒。|A young man held out his own to them. His name was Xu Xian, and he was a medicine-seller's apprentice.
a|idle|他說：「傘不急，改天再還。」說完就自己淋著雨走了。|"There's no hurry," he said. "Give it back another day." And he walked off in the rain.
a|idle|白蛇看著他的背影，看到雨都停了。|White watched him go, until the rain had stopped.
a|sad|小青拿著傘站在旁邊。我總覺得，她最早知道姊姊不會回山上了。|Green stood by, holding the umbrella. I always think she was the first to know her sister wouldn't go home.
@nadir
g|sad|……小青那時候，在想什麼呢。|…I wonder what Green was thinking.
a|idle|書上沒有寫。你覺得呢？|The book doesn't say. What do you think?
g|nervous|大概在想，那把傘很大，三個人也站得下。|That it was a big umbrella, probably. Big enough for three.
@ahd
g|happy|他把傘給了，自己淋雨。這個人可以。|He gave them the umbrella and got wet himself. He'll do.
a|happy|你很少這麼快就說好。|You're not often won over so quickly.
g|idle|先看到這裡是可以。後面再說。|So far, he'll do. We'll see.
@vellamo
g|happy|「不急，改天再還」！台詞滿分！他自己知道這句很帥嗎？|"There's no hurry"! Full marks for that line! Does he know how good it is?
a|happy|應該不知道。他全身都濕了。|I doubt it. He was soaked through.
g|happy|不知道更好！加分！|Even better! Extra points!
@mizan
g|idle|雨落在湖面，每一滴都是一個圓。圓碰到圓，會變成新的形狀。|When rain falls on a lake, every drop makes a circle. And where circles meet, there's a new shape.
g|happy|整個湖都在算數學。|The whole lake is doing mathematics.
a|happy|你要是在那裡，大概也不會撐傘。|I don't think you'd have taken the umbrella, either.
g|happy|嗯。我會一直站著。|Mm. I'd just keep standing there.
@chandani
g|surprised|蛇變成人以後，還會怕驢子嗎？|When a snake turns into a person, is she still scared of donkeys?
a|idle|……這個我沒有想過。|…I've never thought about it.
g|happy|不怕的話，可以來坎貝玩！雨很多，柳樹沒有，可是有椰子樹！|If she isn't, she could come to Cambay! We've lots of rain! No willows, but there are coconut trees!
@shirin
g|lovestruck|柳樹、雨、白衣服！他還自己淋雨走掉！不行了，我需要扇子！|Willows, rain, a white dress! And he walked off in the rain! Oh, I need a fan!
a|idle|扇子在你手上。|It's in your hand.
g|surprised|……對喔！|…So it is!

# 2
s|market-stall
a|idle|第二天許仙去拿傘，傘沒有拿到，倒是訂了親。|Next day Xu Xian went for his umbrella. He didn't get it, but he did come home engaged.
a|idle|他們成了親，開了一間藥鋪。白蛇看病很準，小青幫忙收錢。|They married and opened a medicine shop. White was never wrong about an illness. Green minded the money.
a|idle|窮人來看病，不收錢。湖邊的人都喜歡他們。|The poor weren't charged. Everyone round the lake was fond of them.
a|idle|有一天，廟裡有個和尚走過門口，看了白蛇一眼。|One day a monk from the temple passed the door, and took one look at White.
a|idle|他把許仙拉到旁邊說：「你太太是蛇變的。你會沒命的。」|He took Xu Xian aside. "Your wife is a snake," he said. "She'll be the death of you."
a|idle|許仙不信。他說：「她對我這麼好，怎麼會是蛇？」|Xu Xian didn't believe it. "She's so good to me," he said. "How could she be a snake?"
a|sad|這句是我自己加的：白蛇在裡面秤藥，全聽見了，沒有出來解釋。|I added this line myself: White was inside, weighing herbs. She heard it all, and didn't come out to explain.
@nadir
g|idle|蛇聽得到。牠們用下巴貼著地，聲音會從骨頭進去。|Snakes can hear. They rest their jaws on the ground, and the sound goes in through the bone.
g|surprised|所以她一定連和尚走過來的腳步都聽到了！比誰都早！|So she must've heard the monk's footsteps, too! Before anybody!
@ahd
g|idle|她聽見了，沒有說。|She heard, and said nothing.
a|sad|你覺得她應該說？|You think she should have?
g|headache|……應該說。可是我知道為什麼說不出口。|…She should. But I know why it won't come out.
g|idle|說了，他看你的眼神就會變。會想再拖一天。|Once you've said it, he'll never look at you the same way. So you give it one more day.
@vellamo
g|happy|免費看病，還沒有倒？小青一定很會管賬！|They treated people for free and didn't go under? Green must have been marvellous with money!
a|idle|故事裡沒有誇過她。|The story never gives her any credit.
g|angry|每次都這樣！撐住整間店的那個，都沒有人寫！|It's always the way! Nobody ever writes about the one who keeps the shop running!
@mizan
g|idle|藥鋪的抽屜，一格一格，都一樣大。|The drawers in a medicine shop are all the same size.
g|idle|可是裡面裝的都不一樣。要打開才知道。|But there's something different in each. You don't know till you open one.
a|sad|他沒有去打開。|He didn't open it.
g|idle|嗯。他說外面寫的字很好看。|Mm. He said the label was very pretty.
@chandani
g|happy|蛇開的藥鋪！給窮人不用錢！她是好蛇！|A medicine shop run by a snake! And free for poor people! She's a good snake!
g|angry|那個和尚好奇怪！她又沒有咬人！|That monk's strange! She hasn't bitten anybody!
a|idle|他真心覺得自己在救人。|He truly believed he was saving someone.
g|nervous|……那他應該先進來喝杯茶，問一下啊。|…Then he should've come in for some tea, and asked.
@shirin
g|happy|去拿傘，結果訂親了！效率好高！|He went for an umbrella and came back engaged! That's what I call getting things done!
g|idle|不過和尚那種話，有客人也跟我講過。「他們家的人都這樣」。|But that thing the monk said. I've had customers tell me the same. "That family's all alike."
a|sad|你怎麼辦？|What did you do?
g|idle|我看他的賬本。他每個月都準時。|I looked at his account. He'd paid on time every month.

# 3
s|inn-room
a|idle|那個地方，一年有一天專門趕蛇趕蟲。大家會喝一種加了藥粉的酒。|In that country there's one day a year for driving out snakes. Everyone drinks a wine with a powder in it.
a|idle|小青怕那個味道，一早就躲回山裡。她叫姊姊一起走。|Green couldn't bear the smell, and went off to the hills at dawn. She begged her sister to come.
a|idle|白蛇說：「我走了，他會起疑。」她留下來裝病，躺在床上。|"If I go, he'll wonder," said White. So she stayed. She said she felt ill, and lay in bed.
a|idle|許仙倒了一杯酒端進來，說：「過節嘛，喝一口就好。」|Xu Xian brought her a cup of the wine. "It's a feast day," he said. "Just one sip."
a|idle|她看著他，看了一會兒，把那杯酒喝了。|She looked at him for a while. Then she drank it.
s|inn-room-dusk
a|idle|許仙去煮了醒酒湯。回來拉開床帳，床上盤著一條好大的白蛇。|He went to make her some broth. When he drew back the curtain, a great white snake lay coiled on the bed.
a|sad|他嚇死了。真的死了。湯灑了一地。|He died of fright. He really did die. The soup went all over the floor.
@nadir
g|sad|她知道會怎麼樣，還是喝了。|She knew what would happen, and she drank it anyway.
a|sad|嗯。|Mm.
g|nervous|……姊，如果我煮的東西很難吃，你要說喔。不要硬喝。|…Sis, if something I cook is horrible, tell me. Don't force it down.
@ahd
g|sad|她應該在喝之前說。|She should have told him before she drank.
g|idle|他也應該聽。她說不舒服，就不要一直勸。|And he should have listened. She said she felt ill. You don't keep pressing.
a|idle|兩個人都差了一句話。|They were each one sentence short.
g|sad|嗯。一人一句。|Mm. One each.
@vellamo
g|angry|人家說不舒服還端酒！扣分！|She says she's ill, and he brings her wine! Points off!
g|surprised|……等一下，他死了？！男主角死了？！現在才第三段！|…Hang on, he's dead?! The hero's dead?! We're only on part three!
a|nervous|後面還有。|There's more to come.
@mizan
g|idle|她盤起來的時候，是一個螺旋。|When she coiled up, she made a spiral.
g|sad|他只看了一眼，就把眼睛閉上了。好可惜。|He looked once, and shut his eyes for good. What a pity.
a|surprised|你覺得好看？|You think it was beautiful?
g|happy|嗯。白色的，很大的螺旋。|Mm. A great big white spiral.
@chandani
g|surprised|嚇、嚇死了？！|H-he died of fright?!
g|sad|她一定也嚇到了。醒來旁邊的人不會動……|She must've been frightened, too. She wakes up, and he isn't moving…
a|sad|大家都說他被嚇到，沒有人說她。|Everyone says how frightened he was. Nobody mentions her.
g|sad|（把手伸過來，勾住 Ariadne 的袖子）|(Reaching across and hooking a finger in Ariadne's sleeve)
@shirin
g|nervous|「喝一口就好」。我最怕這句話。|"Just one sip." I dread hearing that.
g|idle|每次聚餐，都有人這樣勸我。我現在會說：「我還要數錢。」|Somebody says it at every dinner. These days I tell them, "I've still got money to count."
a|happy|這個理由好。|That's a good excuse.
g|sad|她要是也有一個理由就好了。|I wish she'd had one, too.

# 4
s|inn-room-dusk
a|idle|白蛇醒過來，看見他躺在地上。她肚子裡已經有孩子了。|White woke and saw him lying on the floor. She was already carrying their child.
a|idle|有座很高的山，長著能救活人的仙草。她叫小青守著他，自己去了。|There's a high mountain where a herb grows that brings back the dead. She left Green to watch him, and went.
s|sky|wind
a|idle|我想大概像青金山城後面那一座，還要再高三倍。|I picture the one behind Blue Lapis Mountain, only three times higher.
a|idle|守仙草的是一隻鶴。鶴吃蛇，她怕得一直發抖，還是伸手去拔。|A crane guarded the herb. Cranes eat snakes. She was shaking all over, and she reached for it anyway.
a|idle|鶴追上來時，山上的老仙人說：「讓她拿去吧。她是去救人的。」|The crane had nearly caught her when an old man of the mountain spoke. "Let her. It's to save a life."
s|inn-room
a|idle|許仙活過來了。可是從那天起，他有時候會看著她發呆。|Xu Xian came back to life. But from that day on, he would sometimes sit and stare at her.
a|sad|小青一個人守著他，守得怕不怕呢？我每次都想問。沒有人寫過。|I always want to ask if Green was afraid, alone with him all that time. Nobody's ever written it.
@nadir
g|surprised|鶴真的吃蛇！牠們會先用腳踩住！|Cranes really do eat snakes! They pin them down with a foot first!
g|sad|所以她不是普通的怕。是最怕的那一種。|So she wasn't just a bit scared. It was the thing she feared most.
a|sad|你會去嗎？|Would you go?
g|nervous|要看是救誰。……好吧，會。|It depends who for. …All right, yes.
@ahd
g|idle|她是去偷的。|She went to steal it.
a|idle|嗯。你要說不應該？|Mm. Are you going to say she shouldn't have?
g|idle|應該先開口要。可是人都躺在地上了。|She ought to have asked first. But he was lying on the floor.
g|happy|那個老仙人判得好。他先問的是，她要拿去做什麼。|That old man judged it well. What he looked at was what she wanted it for.
@vellamo
g|surprised|大著肚子，一個人，爬全世界最高的山，去跟天敵搶東西？！|Pregnant, alone, up the highest mountain in the world, to snatch something from the one thing that eats her?!
g|happy|這才是主角！前面那個可以換下去休息了！|Now that's a heroine! The other one can go and sit down!
@mizan
g|idle|鶴的腳印像樹枝。蛇走過去，像一條繩子。|A crane's footprints look like twigs. A snake's track looks like a rope.
g|nervous|雪地上有這兩種痕跡，靠得好近。|Both of them in the snow, very close together.
a|sad|然後呢？|And then?
g|happy|然後鶴的停下來了。繩子一直往下山的方向去。|And then the crane's stop. And the rope goes on, all the way down the mountain.
@chandani
g|nervous|我最怕的是大狗。有三隻，在往河邊的路上。|What I'm most scared of is big dogs. There are three, on the way to the river.
g|idle|可是有一次小驢子掉進溝裡，我就跑過去了。|But once a foal fell in the ditch, and I ran straight past them.
a|surprised|狗呢？|What about the dogs?
g|surprised|不知道！我忘記看！|I don't know! I forgot to look!
@shirin
g|sad|她幫他拚命，他醒了卻在發呆……|She risks her life, and he wakes up and stares…
a|idle|他可能還在怕。|He may still have been afraid.
g|idle|怕也可以。可是要說「謝謝你，我有點怕」。兩句一起說嘛。|He's allowed to be. But he could say, thank you, and I'm a bit scared. Say both!

# 5
s|watchtower
a|idle|許仙去廟裡上香，和尚留住他說：「你回去就沒命了。」|Xu Xian went to the temple to pray, and the monk kept him there. "Go home," he said, "and you're a dead man."
a|idle|白蛇和小青來要人。她跪在門口求，和尚不答應。|White and Green came to ask for him. White knelt at the gate and begged. The monk wouldn't have it.
s|shoreline-dusk|ocean
a|idle|她就把湖水叫起來，一直淹到寺廟的台階。|So she called up the waters, till they reached the temple steps.
a|sad|可是水先淹到山下的人家。如果是我寫，會寫出那些人的名字。|But the water reached the homes below first. If I were writing it, I'd put in those people's names.
s|farmland-dusk
a|idle|許仙趁亂逃出來，在橋上遇到她們。小青拔出劍，白蛇擋在中間。|In the confusion Xu Xian got away, and met them on a bridge. Green drew her sword. White stepped in between.
a|idle|他說：「我都知道了。我們回家吧。」過了幾個月，孩子出生了。|"I know everything now," he said. "Let's go home." A few months later, their child was born.
a|idle|孩子滿月那天，有人敲門。和尚站在外面，手上捧著一個缽。|When the baby was a month old, there was a knock at the door. There stood the monk, with a bowl in his hands.
@nadir
g|sad|水往低的地方流。住得最低的人，總是最先淹到。|Water runs downhill. It always gets the people who live lowest first.
g|sad|……這個不用算，也知道。|…You don't need to work that one out.
a|sad|嗯。|Mm.
@ahd
g|angry|和尚不應該關人。她不應該淹水。|The monk shouldn't have locked him up. She shouldn't have flooded the place.
g|headache|兩個都在救人，救到旁邊的人都沒命了。|They were both trying to save somebody, and other people died of it.
a|sad|你會先攔哪一個？|Which would you stop first?
g|sad|先去搬山下那些人。|I'd go and get the people out first.
@vellamo
g|surprised|小青那把劍拔得好！我剛剛也想拔！|Good for Green, drawing that sword! I wanted to draw one myself!
a|idle|白蛇擋住了。|White stopped her.
g|sad|嗯。擋的人最累了。兩邊都是她的。|Mm. It's hardest on the one in the middle. They were both hers.
@mizan
g|idle|橋是一條線，把兩岸連起來。|A bridge is a line that joins two banks.
g|nervous|現在門口也是。外面一個缽，裡面一個搖籃。|And so is that doorway. There's a bowl on one side, and a cradle on the other.
a|sad|都是圓的，都是空空的，等著裝東西。|Both round. Both made to hold something.
g|sad|……我比較喜歡搖籃。|…I like the cradle better.
@chandani
g|idle|淹水的時候，要先開棚子的門。驢子自己會往高的地方跑。|In a flood, the first thing is to open the shelter. Donkeys know to run for high ground.
g|idle|然後叫小孩抓住尾巴，跟著走。去年雨季，我們就是這樣。|Then you tell the children to hold on to the tails and follow. That's what we did in last year's rains.
a|surprised|……你救過好多人耶。|…You've saved a lot of people, you know.
g|surprised|有嗎？是驢子救的！|Have I? It was the donkeys!
@shirin
g|happy|「我都知道了，我們回家吧」。好，許仙，這句加回來一點分數。|"I know everything now. Let's go home." All right, Xu Xian, you've won back a few points.
g|nervous|……敲門？滿月酒還沒喝完耶！不要開！|…A knock? They haven't finished the party! Don't open it!

# fork
a|idle|門開了以後，每個年代說的都不一樣。越晚的，越捨不得她。|What came next depends on when it was told. The later the telling, the fonder people grew of her.
a|idle|我聽過三種。今天說哪一種呢？|I've heard three. Which shall it be today?

# end bowl
s|inn-room-dusk
a|idle|這是最早寫成書的說法。那時沒有孩子，沒有仙草，也沒有那座橋。|This is how it was first written down. There was no child then, no herb, and no bridge.
a|idle|那本書裡，他一直很怕她。她走到哪裡，他就搬到更遠的地方。|In that book he was always afraid of her. Wherever she came, he moved farther off.
a|idle|和尚把缽交給他，教他怎麼用。|The monk gave him the bowl, and showed him how to use it.
a|idle|許仙走到她背後，把缽罩在她頭上，用盡力氣往下按。|Xu Xian came up behind her, put the bowl over her head, and pressed down with all his strength.
a|idle|她在裡面越變越小，變回一條小小的白蛇，還抬著頭看他。|Under it she grew smaller and smaller, till she was a little white snake again, still looking up at him.
s|watchtower-dusk
a|idle|小青也被抓了，跟她壓在一起。上面蓋了一座塔。|Green was caught as well, and shut in with her. And a pagoda was built on top.
a|idle|許仙到處去募款，把塔加蓋到七層。後來他在塔旁邊出家了。|Xu Xian went about collecting money, and had it raised to seven storeys. Later he became a monk beside it.
@after
a|sad|書上說小青沒有害過人。她只是太無聊，跟著白蛇出來玩。|The book says Green never harmed a soul. She'd been lonely, and came out to play with White.
a|sad|白蛇被罩住的時候，還在替小青求情。沒有人聽。|Even under the bowl, White was begging them to spare Green. Nobody listened.
a|idle|如果是我寫，塔底下會留一個很小的洞，剛好讓一條青蛇進進出出。|If it were mine, there'd be a little hole at the bottom of the pagoda. Just big enough for a green snake.
@nadir
g|sad|他從背後走過去的。|He came up from behind.
a|sad|嗯。|Mm.
g|idle|蛇聽得到腳步。她知道是他，才沒有回頭。|Snakes can hear footsteps. She knew it was him. That's why she didn't turn round.
a|sad|……Nadir。|…Nadir.
g|nervous|我只是在說蛇的耳朵。|I'm only talking about snakes' ears.
g|sad|……姊，今天可以送我到巷口嗎。|…Sis, will you walk me to the end of the lane today?
a|sad|好。我送你回家。|I will. I'll walk you all the way.
@ahd
g|angry|要做這種事，應該站在她面前做。|If you're going to do that to someone, you stand in front of her.
a|sad|他怕。|He was afraid.
g|idle|怕，可以走。可以說不要了。他選了另外一種。|If you're afraid, you can leave. You can tell her it's over. He chose something else.
g|headache|可是在這一本裡，她也一直追著不放。他說不要，她沒有聽。|But in this telling she kept coming after him, too. He said no, and she wouldn't hear it.
a|idle|所以很難判。|So it's hard to judge.
g|sad|小青不難。小青應該放走。|Green isn't hard. They should have let Green go.
@vellamo
g|surprised|他自己按的？！不是和尚按的？！|He did it himself?! Not the monk?!
a|sad|最早的版本是這樣。|In the first version, yes.
g|angry|而且還去募款，幫她加蓋！加到七層！是怕她爬出來嗎！|And then he collects money to build it higher! Seven storeys! Was he afraid she'd climb out?
g|idle|……寫的人很壞，可是很準。普通人怕起來，就是這個樣子。|…The man who wrote this is cruel, but he's accurate. That's how ordinary people look when they're frightened.
a|surprised|你沒有打分數。|You haven't given it a score.
g|sad|打不下去。她還抬著頭看他耶。|I can't. She was still looking up at him.
@mizan
g|idle|缽倒過來，就沒有開口了。|When you turn a bowl over, it has no opening.
g|sad|本來是裝飯的。同一個形狀，翻過來就變成關人的。|It's meant to hold rice. The very same shape, upside down, shuts someone in.
a|sad|形狀沒有變，用的人變了。|The shape didn't change. The hands did.
g|idle|（把桌上倒扣的空杯子，一個一個翻正）|(Turning the upside-down cups on the table the right way up, one by one)
a|idle|……謝謝。|…Thank you.
g|happy|嗯。這樣比較好。|Mm. That's better.
@chandani
g|surprised|她變小了……還在看他……|She got so small… and she was still looking at him…
g|sad|他為什麼不看她？看一下就好了啊。|Why didn't he look at her? He only had to look.
a|sad|他可能不敢看。|I think he didn't dare.
g|angry|不敢看就不要按！|If he didn't dare look, he shouldn't have pressed!
g|sad|……姊姊，我以後看到塔，會在旁邊放一碗水。|…From now on, when I see a tower, I'm going to leave a bowl of water beside it.
a|sad|好。我也放。|I will, too.
@shirin
g|sad|這個版本沒有愛情。|There's no love in this one.
a|idle|她有。|She had some.
g|sad|嗯。她有，他沒有。這種最難過了。|Mm. She did, and he didn't. That's the saddest sort.
g|idle|不過我也不想罵他。他只是借了一把傘，後來就被追了好幾座城。|I don't want to scold him, either. He lent somebody an umbrella, and got chased through half a dozen towns.
a|surprised|你好冷靜。|You're very calm about it.
g|idle|因為我們櫃檯也教過。人家說不要了，再好的東西，都要收回來。|It's what we're taught at the counter. When they say no, you put it away, however good it is.
g|sad|……今天的點心是苦的。你換過配方嗎？|…These pastries taste bitter today. Have you changed the recipe?

# end son
s|inn-room-dusk
a|idle|這是戲台上演的。孩子才滿月，和尚用缽收走白蛇，壓在塔底下。|This is how it's played on the stage. The monk took White in his bowl, and shut her under the pagoda.
a|idle|許仙攔不住。小青一個人逃回了山上。|Xu Xian couldn't stop him. Green got away to the mountains alone.
a|idle|許仙把孩子交給自己的姊姊養。姑姑教他認字，替他補衣服。|Xu Xian gave the baby to his sister to raise. She taught him to read, and she mended his clothes.
a|idle|孩子長大了，姑姑才告訴他：「你媽媽在湖邊那座塔底下。」|He was nearly grown before his aunt told him, "Your mother is under that pagoda by the lake."
s|palace-hall
a|idle|他苦讀，考了全國第一。皇帝問他要什麼，他說：「想看媽媽。」|He studied hard, and came first in all the land. "What would you like?" asked the emperor. "To see my mother."
s|watchtower
a|idle|他穿著新官服，在塔前跪下來，喊了一聲：「娘！」|He knelt before the pagoda in his new robes, and called out, "Mother!"
a|idle|老天爺聽見了。塔門開了，白蛇走出來。她二十年沒有看過他。|Heaven heard him. The door of the pagoda opened, and White came out. She hadn't seen him for twenty years.
@after
a|idle|散戲的時候，大家都在擦眼淚，說兒子好孝順。|When the play's over, everyone's wiping their eyes and saying what a good son he was.
a|sad|我會想到那位姑姑。她養了他二十年。那天她應該也在人群裡面。|I think of the aunt. She'd brought him up for twenty years. She must have been there in the crowd that day.
a|idle|如果是我寫，白蛇出來以後，會先走到她面前說：「辛苦你了。」|If it were mine, when White came out, she'd go up to the aunt first, and say, "Thank you for all you've done."
@nadir
g|idle|他一個月大的時候分開的。不會記得媽媽的臉。|He was a month old when they were parted. He wouldn't remember her face.
a|sad|嗯。一點都不記得。|Mm. Not at all.
g|idle|那她出來的時候，他怎麼知道是她？|Then when she came out, how did he know it was her?
a|sad|……你覺得呢？|…How do you think?
g|sad|應該是姑姑每天都有跟他說。說她長什麼樣子，說話是什麼聲音。|I think his aunt told him every day. What she looked like. How she talked.
g|nervous|……有人講，就會記得。|…If somebody tells you, you remember.
a|sad|（把茶推到他手邊）|(Sliding his tea closer to his hand)
@ahd
g|idle|考第一名，是為了能站到那座塔前面。|He came first in the land just so that he could stand in front of that pagoda.
a|idle|他一個人，讀了好多年。|All by himself, all those years.
g|angry|本來不應該要考第一名，才能看媽媽。|You shouldn't have to come first in the land to see your mother.
a|surprised|……對。大家都忘記這一點。|…No. Everybody forgets that.
g|idle|姑姑那段，你一定要寫進去。養大一個人，每天都有事要做。|You must put in that part about the aunt. When you're raising somebody, there's work every single day.
g|happy|補衣服也算。|Mending counts, too.
@vellamo
g|sad|好，我承認，那聲「娘」我扛不住。|All right, I admit it. When he called out to her, I was done for.
a|idle|手帕在你左邊。|There's a handkerchief on your left.
g|idle|（擦完，坐直）可是我要挑一個！二十年耶，小青在幹嘛？|(Wiping her eyes and sitting up) But I've got one complaint! Twenty years! What was Green doing?
a|idle|戲裡沒有交代。|The play doesn't say.
g|angry|姊妹一場，去山上就不回來了？編劇忘了吧！扣一分！|After all they'd been through, she just stays up the mountain? The writer forgot her! One point off!
g|happy|剩下的分全給姑姑。|The rest go to the aunt.
@mizan
g|idle|塔是一層一層往上疊的。書也是一本一本往上疊的。|A pagoda goes up storey by storey. So does a pile of books.
g|happy|他疊得比塔高，門就開了。|When his was taller than the pagoda, the door opened.
a|happy|這樣說，讀書好像有用了。|You make studying sound useful.
g|idle|有時候。|Sometimes it is.
g|sad|（低頭看著自己的手）……二十年沒見，第一句要說什麼呢。|(Looking down at their own hands) …After twenty years, what would you say first?
a|sad|也許不用說。站近一點就好。|Perhaps you needn't say anything. You could just stand a bit closer.
@chandani
g|happy|出來了！媽媽出來了！|She's out! His mum's out!
g|sad|可是她錯過好多喔。他第一次走路，第一次掉牙齒……|But she missed so much. His first steps, his first lost tooth…
a|sad|嗯。都是姑姑看到的。|Mm. His aunt saw all of it.
g|happy|那姑姑可以講給她聽！一天講一件，可以講二十年！|Then his aunt can tell her! One thing a day! It'd last twenty years!
a|surprised|……這樣就都補回來了。|…And then she'd have it all back.
g|happy|嗯！兩個媽媽坐在一起講！我要坐在旁邊聽！|Mm! Two mums, sitting and talking! I'd sit next to them and listen!
@shirin
g|sad|（已經哭了）你不要看我。繼續講。|(Already crying) Don't look at me. Keep talking.
a|nervous|講完了。|That's the end.
g|sad|喔……那我可以大聲哭了。|Oh… Then I can cry properly.
g|happy|好，哭完了。全國第一名，還會想媽媽，這種男生一定要介紹給……|There. Now, a boy who comes first in all the land and still wants his mother! Someone should introduce him to…
a|happy|他有對象了。戲裡最後有成親。|He's spoken for. He marries at the end of the play.
g|surprised|什麼？！這麼重要的事，現在才講！|What?! You might have mentioned that sooner!

# end green
s|watchtower-dusk
a|idle|這是湖邊人家的說法。白蛇被壓在塔底下，小青受了傷，逃回山上。|This is how they tell it round the lake. White was shut under the pagoda. Green was hurt, and got away.
s|forest
a|idle|她以前最懶，修煉時都在曬太陽。這次每天天沒亮就起來練功。|She'd always been the lazy one, who sunbathed when she should've been training. Now she was up before dawn.
a|idle|練了好多好多年。湖邊的人都以為她忘記了。|She trained for years and years. People round the lake thought she'd forgotten.
s|watchtower|wind
a|idle|有一天，她下山了。她跟和尚打了三天三夜，塔倒了，湖水也退了。|Then one day she came down. She fought the monk for three days and nights, till the pagoda fell.
a|idle|白蛇從石頭堆裡站起來。小青說：「姊，我來晚了。」|White got up from among the stones. "I'm sorry I'm late, sister," said Green.
s|shoreline-dusk
a|idle|和尚沒有地方躲，看見一隻螃蟹，就鑽進牠的殼裡，再也沒有出來。|The monk had nowhere to hide. He saw a crab, crept into its shell, and never came out again.
a|happy|所以那裡的人吃螃蟹都會看一看。他們說裡面坐著一個小和尚。|So when people there eat a crab, they always look. They say there's a tiny monk sitting inside.
@after
a|sad|我會想到那隻螃蟹。牠好好地在湖邊散步，忽然就多了一個房客。|I think about that crab. It was out for a stroll by the lake, and all at once it had a lodger.
a|sad|沒有人問過牠。也沒有人付過房租。|Nobody asked it. Nobody ever paid any rent.
a|idle|如果是我寫，牠每天晚上會敲敲自己的殼說：「師父，該睡了。」|If it were mine, it would knock on its own shell every night and say, "Bedtime, Father."
@nadir
g|surprised|螃蟹裡面真的有！我看過！那個是牠的胃，有三顆小牙齒！|There really is something in there! I've seen it! It's the stomach, and it's got three little teeth!
a|surprised|胃裡有牙齒？|Teeth in its stomach?
g|happy|有！牠是用胃咬東西的！|Yes! It chews with its stomach!
g|idle|……小青好厲害。她本來很懶的。|…Green's amazing. And she used to be so lazy.
a|sad|因為姊姊在下面。|Her sister was down there.
g|nervous|嗯。我也很懶。可是如果是你在下面，我會每天早起。|Mm. I'm lazy, too. But if it were you down there, I'd get up early every day.
a|sad|……我不會去塔底下的。你好好睡。|…I'm not going under any pagodas. You sleep in.
@ahd
g|happy|她回來了。|She came back.
a|happy|你今天笑得好早。|You're smiling early today.
g|idle|沒有人叫她等，也沒有人叫她練。她自己記著。|Nobody told her to wait. Nobody told her to train. She just remembered.
g|happy|「我來晚了」。這句話我喜歡。沒有說她吃了多少苦。|"I'm sorry I'm late." I like that. She didn't say how hard it had been.
a|idle|和尚呢？住在螃蟹裡，你覺得判得對嗎？|And the monk? Living in a crab. Is that a fair sentence?
g|idle|他把人關在小地方。現在換他住小地方。剛好。|He shut someone up in a small space. Now he lives in one. That's about right.
@vellamo
g|happy|小青！！！我就知道！我從第一段就在等你！|Green! I knew it! I've been waiting for you since part one!
g|happy|懶惰的配角，練功多年，一戰成名！這才叫鋪陳！|The lazy sidekick trains for years and wins it all in one fight! Now that's how you set things up!
a|happy|那許仙呢？你沒有問他。|You haven't asked about Xu Xian.
g|surprised|誰？|Who?
a|happy|……好。我也不提了。|…Right. I won't bring him up.
g|happy|總評！一把傘開場，一隻螃蟹收尾，中間全靠姊妹！滿分！|Final verdict! Opens on an umbrella, ends on a crab, and it's sisters who carry it! Full marks!
@mizan
g|idle|塔倒下來，每一塊磚都回到地上。|When the pagoda fell, every brick went back to the ground.
g|happy|直的變成平的。她就走出來了。|The upright thing lay flat. And she walked out.
a|happy|螃蟹呢？|And the crab?
g|happy|螃蟹很好。殼是圓的，腳有八隻，兩邊對稱，走路是橫的。|The crab's wonderful. A round shell, eight legs, the same on both sides, and it walks sideways.
g|idle|它帶著一個人，還是走得很直。橫的直。|It's carrying someone, and it still walks in a straight line. A sideways straight line.
a|happy|……我現在好想畫一隻螃蟹。|…Now I want to draw a crab.
@chandani
g|happy|小青最厲害！她是我今天最喜歡的蛇！|Green's the best! She's my favourite snake of the day!
g|laughing|和尚住在螃蟹裡！哇嘎嘎！他要跟著橫著走！|The monk lives in a crab! Wakakaka! He has to go everywhere sideways!
a|happy|應該會頭暈。|He must get dizzy.
g|nervous|……可是螃蟹會不會痛？牠的房間變小了。|…But does it hurt the crab? There's less room for it now.
a|idle|所以我才讓牠跟和尚說說話。|That's why I let it talk to him.
g|happy|嗯！說不定後來變成好朋友！螃蟹教他游泳！|Mm! Perhaps they made friends in the end! And the crab taught him to swim!
@shirin
g|happy|小青！女中豪傑！比十個許仙都可靠！|Green! What a woman! She's worth ten Xu Xians!
g|sad|「姊，我來晚了」……不行，這句比借傘還厲害。|"I'm sorry I'm late, sister"… Oh, that beats the umbrella.
a|happy|你今天最感動的，居然不是愛情。|So it wasn't the love story that got you today.
g|idle|這也是愛情啊！只是沒有人幫它寫歌。|It's love, too! It's just that nobody writes songs about it.
g|happy|等一下，那把傘呢？最後在誰那裡？|Wait, what about the umbrella? Who ended up with it?
a|happy|我想，一直都在小青那裡。|I think Green had it all along.
`
});
