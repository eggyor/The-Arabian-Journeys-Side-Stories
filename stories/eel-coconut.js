/* 〈鰻魚和椰子〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   前五段依薩摩亞的說法,停在鰻魚開口以前。三個結尾是「牠到底是誰」,女孩的感覺也跟著完全不同:害怕／討厭／喜歡。
   一直跟著人家不能寫成浪漫:Ahd、Shirin 會說清楚。種下頭的情節寫得溫和。 */
TEA.stories.push({
  id: 'eel-coconut',
  title: '鰻魚和椰子|The Eel and the Coconut',
  blurb: '女孩撿到一條小鰻魚，養著養著，牠長得比她還大。她害怕了，跑到哪裡，牠就跟到哪裡。牠到底想說什麼？|A girl finds a baby eel, and looks after it until it\'s bigger than she is. She\'s frightened, and she runs. Wherever she goes, it follows. What does it want to say?',
  region: 'pacific', place: '玻里尼西亞|Polynesia',
  origin: '南太平洋許多島嶼都有的故事，用來說明第一棵椰子樹是怎麼來的。女孩的名字每座島不太一樣，薩摩亞叫西娜，大溪地叫希娜，曼加伊亞叫伊娜。薩摩亞的薩瓦伊島上，還有一個水池，據說就是她和鰻魚的水池。|People tell this on many islands of the South Pacific, to explain where the first coconut tree came from. The girl\'s name changes a little from island to island. She\'s Sina in Samoa, Hina in Tahiti, and Ina on Mangaia. On Savai\'i in Samoa there\'s still a pool that\'s said to be theirs.',
  history: '十九世紀，曼加伊亞的說法由一位傳教士記成文字，在那裡鰻魚是女孩喜歡的人。到了別的島，牠變成追著她跑的國王，或是她不想嫁的未婚夫。剝開椰子，會看到三個圓點，像一張小小的臉，每座島都用這張臉當故事的證據。|A missionary wrote down the Mangaian version in the nineteenth century. There, the eel is somebody the girl loves. On other islands he\'s a king who follows her about, or the bridegroom she doesn\'t want. If you husk a coconut you\'ll find three round marks, like a little face. Every island points to that face as proof.',
  parts: ['碗裡的小鰻魚', '水池', '逃跑', '別的島', '兩個長老中間'],
  endings: [
    { id: 'king', title: '遠方的國王|A King from Far Away', hint: '牠說，牠不是一直都長這個樣子。|He says that he didn\'t always look like this.', source: '薩摩亞的說法|a telling from Samoa' },
    { id: 'parcel', title: '不可以放下來|Don\'t Put It Down', hint: '有人交給她一個包裹，叫她一路拿著。|Somebody gives her a parcel, and tells her to hold on to it all the way home.', source: '大溪地的說法|a telling from Tahiti' },
    { id: 'rain', title: '下大雨的前一天|The Day before the Rain', hint: '有一座島說，她從來沒有逃跑過。|On one island, they say that she never ran away.', source: '曼加伊亞的說法，十九世紀記錄|a telling from Mangaia, recorded in the 19th century' }
  ],
  script: `
# open
a|idle|今天的故事，四周全部都是海。那裡的人住在好多小小的島上。|There's sea all round today's story. The people in it live on a great many little islands.
a|happy|有一個女孩，跟一條鰻魚。他們的故事，每一座島都說得不一樣。|There's a girl, and an eel. Every island tells it differently.
@nadir
g|surprised|鰻魚！！你知道沒有人看過牠們生小孩嗎？！|Eels!! Did you know that nobody's ever seen where they have their babies?!
a|surprised|真的？|Really?
g|happy|真的！書上說牠們是從泥巴裡長出來的！我不相信！|Really! The books say that they grow out of mud! I don't believe it!
@ahd
g|idle|鰻魚是什麼？|What's an eel?
a|happy|一種長長的魚，滑滑的，像蛇。|A sort of fish. It's long and slippery, like a snake.
g|headache|……是魚，還是蛇？|…Is it a fish, or a snake?
@vellamo
g|happy|海！終於有海了！|The sea! At last, some sea!
a|happy|這次整個故事都在島上。|It's islands all the way, this time.
g|happy|好！我的耳朵已經聽到浪了！|Good! I can hear the waves already!
@mizan
g|happy|鰻魚是一條線。會自己動的線。|An eel's a line. A line that moves by itself.
a|idle|這一條會越來越長。|This one keeps getting longer.
g|idle|線太長，就會打結。我聽。|If a line gets too long, it tangles. I'm listening.
@chandani
g|happy|椰子！我們坎貝有椰子！|Coconuts! We've got those at home, in Cambay!
a|happy|那你要幫我看看，我說得對不對。|Then you can tell me if I've got it right.
g|happy|好！我會剖！三下就開了！|All right! I can open them! Three whacks, and it's done!
@shirin
g|happy|女孩跟鰻魚……這個開頭我沒有聽過！|A girl and an eel… Well, that's a new one!
a|idle|是一個有一點奇怪的故事。|It's a rather odd story.
g|happy|你哪一個故事不奇怪！快說！|They're all odd! Go on!

# recap
a|idle|前面我說快一點。|I'll go quickly over the first part.
s|shoreline|ocean
a|idle|女孩西娜撿到一條小鰻魚，養在碗裡。牠長大了，搬到村子的水池。|Sina found a baby eel, and kept it in a bowl. It grew, and it moved to the village pool.
a|nervous|牠長得比她還長，一直看著她。她嚇得跑掉了。|It grew longer than she was. It kept staring at her. She was frightened, and ran.
a|idle|她跑到別的村子，別的島。每一個水池裡，都有牠。|She ran to other villages, and other islands. In every pool, there it was.
a|surprised|最後，她坐在兩個長老中間。鰻魚從水裡爬出來，爬到她面前，開口了。|At last she sat down between two elders. The eel crawled out of the water, right up to her, and opened its mouth.
@nadir
g|happy|牠要說話了！我等了好幾天！魚的嘴巴要怎麼發出聲音！|It's going to talk! I've been waiting for days! How does a fish make sounds?!
g|idle|你先說牠說了什麼。怎麼說的，我自己研究。|You tell me what it says. I'll work out how.
@ahd
g|idle|我記得。她叫牠不要跟，牠還是跟。|I remember. She told it not to follow her, and it did.
g|idle|看牠怎麼解釋。|Let's hear its excuse.
@vellamo
g|happy|鰻魚上岸！全場安靜！我記得停在這裡！|The eel's on land! The whole crowd's gone quiet! That's where we stopped!
g|happy|快，牠的台詞是什麼！|Quick, what's its line?!
@mizan
g|idle|一條線，爬到一圈人的中間。|A line, crawling into the middle of a ring of people.
g|idle|我畫了三張。都少了一個東西。我想是聲音。|I've drawn it three times. There's something missing. I think it's the voice.
@chandani
g|nervous|牠離開水那麼久，沒有事嗎？！|Is it all right, out of the water all that time?!
g|happy|我今天帶了水！先給牠喝！然後再說！|I've brought some water! Let it have a drink! Then you can go on!
@shirin
g|idle|我想了好幾天。不管牠要說什麼，跟人家那麼久就是不對。|I've been thinking. Whatever it's got to say, it shouldn't have followed her like that.
g|happy|好，現在可以聽牠說了。|Right. Now I'm ready to listen.

# 1
s|shoreline|ocean
a|idle|在大海中間的一座島上，有一個女孩，叫西娜。|On an island in the middle of the ocean there was a girl called Sina.
a|happy|我沒有看過那麼多島。我想像是有人在海上灑了一把椰棗。|I've never seen so many islands. I imagine somebody scattering a handful of dates on the sea.
a|idle|有一天，她拿著葫蘆去裝水。回家一看，裡面多了一個東西。|One day she went to fill her gourd with water. When she got home, there was something else in it.
a|surprised|是一條好小好小的鰻魚，跟她的小指頭一樣長。|It was a tiny eel, no longer than her little finger.
a|happy|牠在葫蘆裡轉了一圈，停下來，看著她。|It swam round in a circle, and stopped, and looked at her.
a|sad|我總會想，牠是不小心游進去的嗎？還是在那邊等她？|I always wonder. Did it swim in by accident? Or had it been waiting for her?
q|西娜拿牠怎麼辦？|What did Sina do with it?
o|養起來|She kept it
a|surprised|養起來，對了！她把牠放在一個木碗裡，每天餵牠。|She kept it is right! She put it in a wooden bowl, and fed it every day.
o|煮湯|She made soup
a|happy|煮湯！只有一根手指頭，一口就沒有了。她看牠一直看著自己，煮不下去。|Soup! It'd be one mouthful. And it kept looking at her. She couldn't do it.
a|surprised|她把牠養在一個木碗裡，每天餵牠。|So she kept it in a wooden bowl, and fed it every day.
o|放回海裡|She put it back in the sea
a|happy|放回去！那這個故事就會好短，大家也都沒有椰子吃了。|Put it back! It'd be a very short story. And nobody would have any coconuts.
a|surprised|她捨不得，把牠養在一個木碗裡，每天餵牠。|She hadn't the heart to. She kept it in a wooden bowl, and fed it every day.
q|end
r
a|happy|她一回家，小鰻魚就從碗裡把頭伸出來。兩個常常這樣，看著對方玩。|Whenever she came home, it would poke its head out of the bowl. They'd play like that, just looking at each other.
@nadir
g|idle|小指頭那麼長，已經是鰻魚的樣子了。那更小的時候呢？長什麼樣子？|Little-finger long, and it's already eel-shaped. What's it like before that?
g|happy|沒有人知道！西娜要是有寫筆記就好了！|Nobody knows! If only Sina had taken notes!
@ahd
g|happy|碗很小。可是牠每天都等她回來。|It's a small bowl. But it waits for her every day.
g|idle|養了，就要一直養。她有沒有想過牠會長大？|If you take it in, you've got to keep it. Did she think about it growing up?
@vellamo
g|happy|出門裝水，帶回來一個麻煩！這個我太熟了！|You go out for water, and you bring home trouble! I know all about that!
a|surprised|你帶過什麼回來？|What did you bring home?
g|happy|一隻羊。我是去買鹽的。|A goat. I'd gone to buy salt.
@mizan
g|happy|牠在碗裡只能轉圈。所以那時候，牠是圓的。|It can only go round, in a bowl. So at that age, it's a circle.
g|idle|等碗不夠大，牠就會變成線了。|When it gets too big for the bowl, it'll turn into a line.
@chandani
g|happy|把頭伸出來等她！！小黑也是！！|It pokes out its head and waits for her!! So does Blackie!!
g|happy|養小動物最開心的就是這個！一開門，就有人在等你！|That's the best thing about animals! You open the door, and there's somebody waiting!
@shirin
g|happy|小指頭那麼長的鰻魚，好像會動的麵條！|A little eel like that! It's like a noodle that wriggles!
g|nervous|……我這樣說，牠應該不會生氣吧？|…It won't mind me saying that, will it?

# 2
s|private-courtyard
a|idle|過了一個月，木碗裝不下了。西娜把牠搬到屋子後面的泉水裡。|After a month, the bowl was too small. Sina moved it to the spring behind the house.
a|idle|又過了幾個月，泉水也太小了。她把牠搬到村子裡最大的水池。|After a few more, the spring was too small. She moved it to the big pool where the whole village bathed.
a|happy|別人去洗澡，牠就躲在石頭底下。只有西娜來的時候，牠才會出來。|When other people came to bathe, it hid under a rock. It only came out for Sina.
a|happy|牠會繞著她游，輕輕纏住她的手，再放開。像小時候一樣。|It swam round her, and curled about her wrist, and let go. It was just like the old days.
a|sad|如果是我寫，會寫那個空的木碗。她有沒有留著，書上都沒有說。|If I were writing it, I'd put in the empty bowl. Nobody says if she kept it.
s|cave
a|idle|有一天，西娜又跳進水池。水底下，有東西動了一下。|One day Sina jumped into the pool. Deep down, something stirred.
q|西娜看到什麼，嚇得馬上爬上岸？|What did she see that sent her scrambling out?
o|鰻魚不見了|The eel had gone
a|happy|不見了！那她會難過，不會嚇到。牠還在，而且全部都在。|Gone! That would've made her sad, and not scared. It was still there. There was a great deal of it there.
a|surprised|牠已經長得比她還長，還要粗了。她以前都只看到頭。|It had grown longer than she was, and thicker, too. She'd only ever seen its head.
o|鰻魚比她還大了|The eel was bigger than she was
a|surprised|比她還大，對了！她以前都只看到頭。那天，她看到了全部。|Bigger than she was is right! She'd only ever seen its head. That day, she saw all of it.
o|兩條鰻魚|There were two eels
a|happy|兩條！那牠就有伴了，故事會變得好溫馨。可惜，只有牠一條。|Two! Then it'd have had company, and this would be a cosy little story. No, there was just the one.
a|surprised|可是牠已經比她還長，還要粗了。她以前都只看到頭。|But it was longer than she was, and thicker, too. She'd only ever seen its head.
q|end
r
a|nervous|牠從水裡看著她，眼睛一次都沒有眨。西娜說：「不要這樣看我！」|It looked up at her from the water, and never blinked. "Don't stare at me like that!" said Sina.
@nadir
g|happy|鰻魚本來就不會眨眼！牠們沒有眼皮！不是故意的！|Eels can't blink! They haven't got eyelids! It isn't being rude!
g|idle|……可是沒有人跟西娜說。她也不知道。|…But nobody's told Sina that. She doesn't know.
@ahd
g|idle|她說不要。|She said don't.
g|idle|不管牠是不是故意的，她說了。這個要聽。|It doesn't matter if it meant to or not. She said it. It ought to listen.
@vellamo
g|nervous|水底下慢慢動一下……你這裡停得好長！我汗都出來了！|Something stirs, deep down… You left such a long pause there! I'm sweating!
g|idle|小時候可愛的東西，忽然比你還大。這個很嚇人，我懂。|Something used to be small and sweet, and all at once it's bigger than you. That's frightening. I understand.
@mizan
g|idle|她一直以為牠是一個頭。其實牠是一條好長的線。|She'd thought that it was a head. And really it was a very long line.
g|happy|後面的部分，一直都在水裡，只是她沒有看過。|The rest of it had been there all along. She just hadn't seen it.
@chandani
g|sad|牠只是長大了嘛……牠自己也不知道……|It only grew up… It didn't know, either…
g|idle|小黑長大以後，有一次想坐我腿上，跟小時候一樣。我也有大叫。|When Blackie was grown, he tried to sit on my lap, like he used to. I yelled, too.
@shirin
g|nervous|洗澡的時候！在水裡！比我還大！我會叫到整個島都聽到！|In the bath! In the water! Bigger than me! They'd have heard me all over the island!
g|idle|而且她說不要看了。拜託這條鰻魚懂事一點。|And she did tell it not to stare. I do hope this eel's got some manners.

# 3
s|forest
a|idle|從那天起，西娜不去那個水池了。她走到隔壁村子洗澡。|After that, Sina stopped going to the pool. She walked to the next village to bathe.
a|nervous|她把腳放進水裡。石頭底下，有一雙眼睛在看她。|She put her foot in the water. From under a rock, two eyes were looking at her.
a|idle|她換了一個村子，再換一個。她白天走，晚上也走。|She tried another village, and then another. She walked by day, and she walked by night.
a|angry|她對著水裡大喊：「你走開！我不要你了！」|"Go away!" she shouted into the water. "I don't want you any more!"
a|sad|水裡的那雙眼睛，低下去了。我每次說到這裡，兩個都捨不得。|The eyes in the water looked down. I'm always sorry for both of them, when I get to this part.
a|idle|西娜走到海邊，跳上一條船，划到別的島去。|She came to the shore, and jumped into a canoe, and paddled off to another island.
q|她到了哪裡，鰻魚才沒有跟來？|How far did she have to go to get away from it?
o|隔壁的島|The next island
a|happy|隔壁的島！她也以為夠遠了。她高高興興去泉水邊，想喝一口水。|The next island! She thought that was far enough, too. She went happily to the spring for a drink.
a|nervous|水裡又是那雙眼睛。到了哪裡，都一樣。|And there were those eyes again. It was the same wherever she went.
o|沒有水的地方|Somewhere with no water
a|happy|沒有水的地方！好聰明。可是人也要喝水，她走不遠。|Somewhere dry! That's clever. But people need to drink. She couldn't stay there long.
a|nervous|只要有水，就有那雙眼睛。到了哪裡，都一樣。|And wherever there was water, there were those eyes. It was the same everywhere.
o|哪裡都沒有用|It didn't matter how far
a|surprised|哪裡都沒有用……對了。每一座島，每一口泉水，都有那雙眼睛。|It didn't matter… That's right. On every island, in every spring, there were those eyes.
q|end
r
@nadir
g|surprised|海水和泉水，鰻魚兩種都可以住！真的！別的魚會死掉！|Sea water and spring water! Eels can live in both! Really! Other fish would die!
g|nervous|所以牠真的跟得到……我第一次不希望科學是對的。|So it really could follow her… It's the first time I've ever wanted science to be wrong.
@ahd
g|angry|她說走開了。說得很清楚。|She told it to go away. She said it quite clearly.
g|idle|牠有話要說，可以停在一個地方，等她願意聽。|If it's got something to say, it can stay in one place, and wait till she's willing to hear it.
@vellamo
g|idle|……這段我笑不出來。|…I can't laugh at this part.
g|idle|走到哪裡都有人看著你，那種路我走過一次。腳步會越走越快。|I've been on a road like that once, with somebody watching all the way. You find yourself walking faster and faster.
@mizan
g|idle|她畫了一條好長的線，想把牠甩掉。牠就照著同一條線走。|She drew a very long line, to shake it off. And it came along the very same line.
g|sad|從天上看，他們一直連在一起。|From the sky, you'd see that they were joined together all the way.
@chandani
g|sad|兩個都好可憐……|Poor things, both of them…
g|idle|西娜好累了。鰻魚也好累了。誰去跟牠們說，先坐下來？|Sina's so tired. And so's the eel. Can't somebody tell them to sit down for a minute?
@shirin
g|angry|這不是浪漫喔！我先說清楚！跟著人家走不是浪漫！|This isn't romantic! I want to make that clear! Following people about isn't romantic!
a|surprised|你平常不是最喜歡追愛的故事嗎？|I thought you loved stories about chasing after love?
g|idle|要追，也要前面那個人有回頭笑一下才算。|It only counts if the one in front looks back and smiles.

# 4
s|shoreline-dusk|ocean
a|idle|西娜到過好多座島。她的腳破了，好幾天都沒有好好睡覺。|Sina had been to a great many islands. Her feet were sore, and she hadn't slept properly for days.
a|idle|這一天，她走進一個村子。村子的廣場上，大家正在開會。|That day she walked into a village. In the open space in the middle, everyone was holding a council.
a|happy|島上開會的時候，長老坐成一圈。誰有什麼難事，都可以坐進來說。|On the islands, the elders sit in a ring. If you're in trouble, you can come and sit down, and tell them.
a|sad|西娜一句話也沒有說，就坐到兩個長老中間。長老往旁邊挪了一點，讓她坐好。|Sina didn't say a word. She sat down between two of the elders. They moved up a little, to make room.
a|nervous|他們看到她一直往水邊看，就懂了。有人站起來，拿了一根棍子。|They saw how she kept glancing at the water, and they understood. Somebody stood up, and picked up a stick.
a|idle|廣場中間是乾的。大家都想，這次牠過不來了。|The ground in the middle was dry. It can't come here, they all thought.
q|你覺得，鰻魚為什麼一直跟著她？|Why do you think it keeps following her?
o|牠想她|It misses her
a|sad|想她。碗裡那麼小的時候，牠就只認識她一個人。|It misses her. When it was tiny, in that bowl, she was the only person it knew.
o|牠有話要說|It's got something to tell her
a|surprised|有話要說……那牠為什麼到現在都不說呢？|Something to tell her… Then why hasn't it said so?
o|牠沒有別的地方可以去|It's got nowhere else to go
a|surprised|沒有地方可以去。……你把這個想法留著，等一下看看。|Nowhere to go. …Hold on to that one, and we'll see.
q|end
r
@nadir
g|idle|牠游過整個海！不管是為了什麼，這個理由一定很大。|It's swum across a whole ocean! Whatever the reason is, it must be a big one.
g|nervous|可是西娜不知道理由。只看得到眼睛的話，我也會怕。|But Sina doesn't know what it is. If all I could see was the eyes, I'd be frightened, too.
@ahd
g|happy|長老什麼都沒問，先挪位子。|The elders didn't ask her anything. They just made room.
g|happy|這個村子好。我會想住在這裡。|It's a good village. I'd like to live there.
@vellamo
g|happy|沒有台詞，挪一下位子。這個動作，我給滿分。|Not a word. They just move up. Full marks for that.
g|idle|我每到一個新的地方，都在找會挪位子的人。|Whenever I'm somewhere new, I look for the people who'll move up.
@mizan
g|happy|一圈人，打開了一個口，讓她進去，又合起來了。|A ring of people. It opened to let her in, and then it closed again.
g|idle|圓圈可以這樣用。我以前沒有想過。|You can use a circle like that. I'd never thought of it.
@chandani
g|happy|長老好好！！坐在中間最安全了！|What nice elders!! It's always safest in the middle!
g|idle|下大雨的時候，小驢子也是這樣。大的站外面，小的站裡面。|Donkeys do that when it pours. The big ones on the outside, and the little ones inside.
@shirin
g|happy|對！！不要一個人扛！坐到大家中間去！|Yes!! Don't try to manage by yourself! Go and sit where everybody is!
g|idle|我們錢莊也有這條：客人一直不走，就叫大家都過來喝茶。|We do that at the bank. If a customer won't leave a girl alone, we all come over and have our tea there.

# 5
s|shoreline-dusk
b|wind
a|surprised|水邊有聲音。鰻魚的頭，從水裡伸了出來。|There was a sound at the water's edge. The eel's head came up.
a|nervous|牠爬上了岸。沒有水，牠爬得好慢，身上沾滿了沙子。|It crawled out on to the land. Without water, it was very slow. It was covered in sand.
a|idle|大家都站起來了。西娜躲在長老的背後，抓著他的衣服。|They all got to their feet. Sina hid behind one of the elders, holding on to his clothes.
a|sad|牠沒有張開嘴巴咬人，也沒有纏住誰。牠一點一點，爬到圓圈的中間。|It didn't try to bite, and it didn't try to coil round anyone. Bit by bit, it crawled to the middle of the ring.
a|sad|太陽曬了一天，沙子好燙。牠的皮都乾了。|The sun had been on that sand all day, and it was burning hot. The eel's skin had gone quite dry.
a|idle|牠停在西娜面前，把頭放在地上，看著她。|It stopped in front of Sina, laid its head on the ground, and looked at her.
a|surprised|然後，牠開口說話了。那是牠第一次說話。|And then it spoke. It had never spoken before.
q|你猜，牠到底是誰？|Who do you think it really is?
o|是一個人變的|Somebody who's been changed
a|surprised|一個人變的！是誰呢？為什麼要變成鰻魚？你再想一下。|Somebody who's been changed! But who? And why into an eel? Think a little more.
o|就是她養的那條小鰻魚|Just the little eel that she kept
a|sad|就是那條小鰻魚。嗯。不管牠是誰，這個一定是真的。|Just that little eel. Mm. Whoever else it is, that much is true.
o|是一個很老的神|A very old god
a|surprised|神！真的有一座島這樣說，那裡的鰻魚是一位神。你好會猜。|A god! There really is an island where they say that. You're good at this.
q|end
r
@nadir
g|surprised|牠真的上岸了！鰻魚可以喔！身體濕的時候，可以在草地上爬！|It really came out! Eels can, you know! They can cross grass, as long as they're wet!
g|sad|可是沙子不行。太乾了。牠會不能呼吸。牠應該知道的。|But not sand. It's too dry. It can't breathe. And it must have known that.
@ahd
g|idle|牠沒有碰她。停下來，把頭放低。|It didn't touch her. It stopped, and put its head down.
g|headache|……這樣，可以聽牠說一句。只有一句。|…All right. It can say one thing. Just one.
@vellamo
g|surprised|開口了？！牠會說話？！那前面為什麼都不說？！|It talks?! It could talk?! Then why didn't it say so?!
g|nervous|快說快說快說，牠第一句是什麼！|Tell me, tell me, tell me, what's the first thing it says?!
@mizan
g|sad|碗裡的時候，牠也是這樣看她。|It used to look at her like that from the bowl.
g|idle|同一雙眼睛。旁邊的東西變大了，眼睛沒有。|They're the same eyes. The rest of it got bigger. The eyes didn't.
@chandani
g|sad|沙子好燙！！快給牠水！！|The sand's so hot!! Somebody get it some water!!
g|sad|不管牠要說什麼，先給水！喝完再說！|I don't care what it wants to say! Water first! It can talk after!
@shirin
g|nervous|我本來好氣的……你把牠寫得這麼慢，我氣不起來了。|I was so cross with it… And you've made it crawl so slowly, and now I can't be.
g|idle|好。大家都在。可以聽了。|All right. Everybody's here. We can listen now.

# fork
a|idle|牠說了什麼，每一座島都不一樣。|What it said depends on which island you're on.
a|surprised|連西娜的心情，都不一樣。有一座島說，她害怕。有一座島說，她討厭牠。|Even Sina's feelings are different. On one island, she's frightened. On another, she can't stand it.
a|idle|還有一座島說……你選一個，我再告訴你。|And on another… No, you choose one, and then I'll tell you.

# end king
s|shoreline-dusk|ocean
a|idle|薩摩亞島上的人是這樣說的。鰻魚說：「我本來是斐濟島的國王。」|This is how they tell it in Samoa. "I used to be a king," said the eel, "in Fiji, far away."
a|idle|牠說：「我聽說有一個女孩叫西娜，好想見她。我用魔法變成鰻魚，游了過來。」|"I heard about a girl called Sina," it said, "and I wanted to see her. So I used my magic, and turned into an eel, and swam."
a|sad|牠說：「可是我當鰻魚當太久了。魔法用完了，我變不回去了。」|"But I was an eel for too long," it said. "The magic's gone. I can't change back."
a|sad|牠說：「對不起，一直嚇到你。這是最後一次了。我已經好老了。」|"I'm sorry that I kept frightening you," it said. "This is the last time. I'm very old now."
a|idle|牠請她把牠的頭種在家門口。那裡會長出一棵樹，葉子可以當扇子，果子可以喝。|It asked her to plant its head by her door. A tree would grow there, with leaves for fans, and fruit that you could drink.
a|sad|長老放下了棍子。那天晚上，西娜從他背後走出來，坐在牠旁邊。|The elder put down his stick. That night Sina came out from behind him, and sat down beside the eel.
a|happy|後來門口真的長出一棵樹，就是椰子樹。剝開果子，有兩隻眼睛，一張嘴巴。|And a tree did grow by her door. It was a coconut tree. If you husk the fruit, there are two eyes and a mouth.
@after
a|sad|「對不起」那一句是我自己加的。每一本書裡，牠都沒有說。|I added the "I'm sorry" myself. In every book I've read, he never says it.
a|sad|還有他自己的島。國王出門以後，那裡的人不知道等了多少年。|And there's his own island. I don't know how many years they waited there for their king.
@nadir
g|surprised|他當太久，變不回去了？！魔法有期限？！|He was an eel for too long, and he couldn't change back?! There's a time limit?!
a|idle|好像有。|So it seems.
g|idle|那他每過一天，都知道剩下多少。還是沒有說。|Then he knew, every day, how much was left. And he still didn't tell her.
g|nervous|我有一次弄壞你的墨水，拖了一個月才說。越拖越難說。|I broke your ink bottle once, and it took me a month to tell you. The longer you leave it, the harder it gets.
a|surprised|……哪一瓶？|…Which bottle?
g|nervous|所以我覺得他應該第一天就說！我們討論他！不要討論我！|So I think that he should've told her on the first day! Let's talk about him! Not me!
@ahd
g|idle|他應該先說他是誰。|He should've said who he was, right at the start.
a|idle|嗯。第一天就說。|Mm. On the very first day.
g|idle|她把他當寵物養。他知道她不知道。這樣不公平。|She thought that he was a pet. He knew that she didn't know. That isn't fair.
g|headache|……可是他最後把用得到的都留給她了。葉子，果子，水。|…But he left her everything she could use. Leaves, and fruit, and something to drink.
a|idle|你原諒他嗎？|Do you forgive him?
g|idle|那是西娜的事。不過樹，我會幫忙澆水。|That's up to Sina. I'd help water the tree, though.
@vellamo
g|idle|為了見一個人，把整個王國丟在後面。年輕的時候我覺得這種好浪漫。|He left a whole kingdom behind, just to see somebody. When I was younger I thought that sort of thing was so romantic.
a|happy|你現在也才十八歲。|You're only eighteen now.
g|happy|我說的是上個月！|I'm talking about last month!
g|idle|現在我會想，誰在幫他顧那個島啊。有沒有人每天去港口看。|Now I think, who's looking after that island? Is there somebody who goes down to the harbour every day?
a|sad|……嗯。|…Mm.
g|happy|八十五分！扣掉的十五分，請寄到斐濟給他們！|Eighty-five! And the other fifteen, please send them to the people in Fiji!
@mizan
g|happy|葉子是線。果子是圓的。|The leaves are lines. The fruit's a circle.
a|surprised|……是牠在碗裡的樣子，跟長大的樣子。|…The way it was in the bowl, and the way it was when it grew up.
g|happy|嗯。兩個都在樹上了。|Mm. They're both on the tree.
g|idle|牠本來是人，又變成鰻魚，又變成樹。換了三個形狀。|He was a man, and then an eel, and then a tree. That's three shapes.
g|idle|樹最好。樹站著，不會跟著人走。|The tree's best. A tree stays where it is. It doesn't follow anybody.
a|happy|西娜可以自己走過去。|And Sina can go to it when she wants to.
@chandani
g|surprised|椰子的臉！！我知道！！我每次剖椰子，它都在看我！！|The coconut's face!! I know it!! It always looks at me when I open one!!
a|happy|你們那裡的椰子也有臉？|Do yours have faces, too?
g|happy|有！三個洞！隔壁的伯伯說，要從嘴巴那個洞打開！|Yes! Three holes! The old man next door says that you've got to open it at the mouth!
g|sad|我以後不敢大力敲了……|I won't dare whack them any more…
a|idle|那你要怎麼開？|Then how will you open them?
g|happy|先說「打擾一下」，再敲！|I'll say, "Excuse me," and then I'll whack!
@shirin
g|idle|好。他道歉了，他不跟了，他把東西留給她。我可以。|Right. He's said sorry, and he's stopped following her, and he's left her something. I can accept that.
a|nervous|道歉是我加的……|The apology's mine…
g|angry|書上沒有？！那書上的不及格！你這個版本及格！|It isn't in the book?! Then the book fails! Yours passes!
g|idle|來錢莊的人也是。送花的一大堆，會說對不起的好少。|It's the same at the bank. Plenty of men bring flowers. Hardly any of them say sorry.
a|happy|那說對不起的那些呢？|And the ones who do?
g|happy|我會請他喝茶！好好的那種茶葉！|They get a cup of tea! The good tea!

# end parcel
s|palace-court
a|surprised|大溪地島上的人說，她從一開始就討厭牠。她叫希娜，牠是湖裡的國王。|In Tahiti they say that she couldn't stand it from the start. She's called Hina there, and the eel's the king of a lake.
a|nervous|爸爸媽媽替她訂了婚。她去見新郎，一看，是一條好大好大的鰻魚。|Her parents had promised her in marriage. She went to meet the bridegroom, and he was an enormous eel.
a|idle|她馬上就跑，跑去找一位叫毛伊的大英雄。毛伊用大魚鉤，抓住了鰻魚。|She ran straight to Maui, the great hero. And Maui caught the eel on his big fish hook.
a|angry|鰻魚說：「你現在討厭我。可是有一天，你會親我，還會很喜歡。」|"You hate me now," said the eel. "But one day you'll kiss me, and like it."
a|idle|毛伊把鰻魚的頭用葉子包好，交給她。毛伊說：「種在你家院子。到家以前，不可以放下來。」|Maui wrapped its head in leaves, and gave it to her. "Plant it in your own yard," he said. "Don't put it down till you get home."
s|shoreline|ocean
a|idle|天氣好熱。走到一條河邊，朋友都在水裡玩，一直叫她下來。|It was very hot. They came to a river, and her friends were all splashing about, and calling her to come in.
q|換成你，那個包裹怎麼辦？|What would you do with the parcel?
o|抱著，不下水|Hold on to it, and stay out of the water
a|happy|抱著不放！你好厲害。希娜撐了一下，就撐不住了。|Hold on to it! You're strong. Hina managed for a little while, and then she couldn't bear it.
o|放一下下就好|Put it down, just for a minute
a|happy|放一下下！希娜也是這樣說的，跟你一模一樣。|Just for a minute! That's exactly what Hina said.
o|掛在樹上|Hang it on a tree
a|surprised|掛在樹上！對耶，那就不算放下來。你怎麼沒有早一點跟她說！|Hang it up! Then it isn't on the ground at all. If only you'd been there to tell her!
q|end
r
a|surprised|她把包裹放在草地上。玩完回來，那裡已經長出一棵樹，根抓得好緊，再也拿不起來。|She laid it on the grass. When she came back a tree was growing there, with its roots so deep that she could never move it.
a|happy|樹上結了椰子。她口渴，捧起來喝了一口。喝完才想起鰻魚說的話。|It bore coconuts. She was thirsty, and she lifted one to her lips. Then she remembered what the eel had said.
@after
a|idle|那棵樹本來應該長在希娜家的院子。後來長在河邊，變成大家的。|That tree was meant for Hina's yard. But it grew beside the river, and so it belonged to everyone.
a|sad|爸爸媽媽還在家裡等，院子中間的洞都挖好了。這個洞是我自己加的。|Her parents were still waiting at home, with the hole already dug. I made up the hole.
@nadir
g|happy|「你會親我」！他猜對了！可是他是怎麼知道的？！|"You'll kiss me"! He was right! But how did he know?!
a|happy|他知道自己會變成什麼。|He knew what he'd turn into.
g|angry|不行，這個不公平！他把「親」的定義改掉了！|No, that's not fair! He changed what "kiss" means!
g|happy|而且嘴巴碰到椰子就算的話，那我昨天親了一個茶杯！|And if touching it with your mouth counts, then I kissed a teacup yesterday!
a|happy|茶杯有說它很高興嗎？|Did the teacup say that it was pleased?
g|nervous|……它是你的茶杯。你去問它。|…It's your teacup. You ask it.
@ahd
g|angry|沒有人問希娜要不要嫁。|Nobody asked Hina if she wanted to marry him.
a|idle|嗯。爸爸媽媽先答應了。|No. Her parents had said yes already.
g|idle|她跑得對。她還會去找人幫忙，也對。|She was right to run. And she went and got help. That was right, too.
g|headache|「有一天你會喜歡」……我不喜歡他這樣說。|"One day you'll like it"… I don't like him saying that.
a|happy|她喜歡的是椰子，不是他。|It was the coconut that she liked, and not him.
g|happy|……對。這樣說清楚就好。|…Yes. As long as that's clear.
@vellamo
g|happy|「不可以放下來」！這種話一說出口，就一定會放下來！|"Don't put it down"! The moment anybody says that, you know it's going down!
a|happy|你也有過嗎？|Has it happened to you?
g|happy|有！客人叫我：「這個箱子一路上都不可以打開。」我想了八天！|Yes! A customer said to me, "Don't open this box on the way." I thought about it for eight days!
a|nervous|你打開了嗎？|Did you open it?
g|happy|沒有！到了以後，他自己打開，裡面是一條魚乾！給他自己吃的！|No! And when we got there, he opened it himself, and it was a dried fish! For his supper!
g|idle|……我到現在，還是覺得他欠我八天。|…I still think that he owes me eight days.
@mizan
g|happy|掛在樹上，就不會有這棵樹了。|If she'd hung it on a tree, there wouldn't have been this tree.
a|idle|嗯。所以放錯地方，也好。|No. So it's just as well that she put it down in the wrong place.
g|idle|沒有錯。它在河邊，剛剛好。大家玩水的時候會渴。|It isn't wrong. By the river's just right. People get thirsty when they're splashing about.
g|happy|種在院子裡，只有一家人看得到。|In her yard, only one family would've seen it.
a|happy|院子裡還是有一個洞。|There's still a hole in the yard, though.
g|happy|可以養一條小魚。|They could keep a little fish in it.
@chandani
g|nervous|好難喔！！朋友都在玩水，我也會想放下來！|It's so hard!! With all my friends in the water, I'd want to put it down, too!
a|happy|放一下下就好？|Just for a minute?
g|nervous|嗯！有一次我也是！去買飼料，看到人家在放風箏……|Mm! I did it once! I went to buy fodder, and there were people flying kites…
a|idle|飼料呢？|What happened to the fodder?
g|happy|被路邊的羊吃光了！可是後來那群羊每次看到我都好高興！|Some goats ate it all! But they've been so pleased to see me ever since!
g|idle|所以放下來，也會長出東西嘛！|So you see, when you put things down, something does grow!
@shirin
g|happy|跑得好！！新郎一看不對，馬上跑！我要給希娜鼓掌！！|Good for her!! One look at the bridegroom, and off she runs! Let's have a round of applause for Hina!!
a|happy|（一起拍手）|(clapping, too)
g|idle|爸爸媽媽幫你挑的人，至少要先看過本人吧。|If your parents pick somebody for you, they might at least go and look at him first.
g|happy|不過最後那個親……算了，就當她贏了！她有椰子喝，他只有頭！|And as for that kiss… Never mind, I say that she won! She's got coconuts, and he's only got a head!
a|surprised|……你好狠。|…That's harsh.
g|happy|我是講道理！|It's only the truth!

# end rain
s|cave
a|surprised|曼加伊亞島上的人說，前面全錯了。她叫伊娜。她從來沒有逃跑過。|On Mangaia they say that we've got it all wrong. Her name's Ina there. And she never ran away.
a|happy|她在河裡洗澡，遇見一條鰻魚。鰻魚上了岸，變成一個年輕人。他們喜歡上對方了。|She was bathing in the stream when she met an eel. It came ashore, and turned into a young man. And they fell in love.
a|idle|他每天晚上來找她，天亮就變回鰻魚。這件事，只有他們兩個人知道。|He came to her every night. At dawn he turned back into an eel. Nobody knew but the two of them.
s|inn-room-dusk|rain
a|sad|有一天他說：「明天會下好大的雨。水會一直漲，漲到你的門口。」|One day he said, "Tomorrow there'll be a terrible rain. The water will rise, right up to your door."
a|sad|他說：「我會變成鰻魚游過來，把頭放在門口。你把它種在屋子後面，雨就會停。」|"I'll come to you as an eel," he said, "and lay my head on the step. Plant it behind the house, and the rain will stop."
a|sad|伊娜不肯。他說：「你答應我。以後每天去看一看。」|Ina wouldn't hear of it. "Promise me," he said. "And come and look at it, every day."
s|farmland
a|idle|第二天，他真的來了。她照他的話做了。雨停了，水退了，全村的人都得救了。|The next day he came. She did as he'd asked. The rain stopped, and the water went down, and the whole village was saved.
a|happy|她每天去看。過了好多天，土裡冒出兩根小小的芽。|She went to look, every day. After many days, two little shoots came up.
@after
a|sad|水退的那天，大家都在唱歌。沒有人知道，伊娜為什麼一個人站在屋子後面。|The day that the water went down, everybody was singing. Nobody knew why Ina was standing by herself behind the house.
a|idle|後來全島的人都有椰子可以喝。她還是沒有說。|In time the whole island had coconuts to drink. She still didn't tell anyone.
@nadir
g|surprised|兩根芽？！一個頭種下去，長出兩棵？！|Two shoots?! She planted one head, and two trees came up?!
a|idle|那裡的人說，所以椰子有兩種。|They say that that's why there are two kinds of coconut.
g|idle|……兩棵。那它們就不是一個人了。|…Two. Then neither of them's alone.
a|surprised|Nadir。|Nadir.
g|happy|怎麼了？兩棵的話授粉比較容易啊！|What? It's easier to pollinate if there are two!
g|happy|（低頭看著茶杯）……而且比較好看。|(looking down into his cup) …And it looks nicer.
@ahd
g|sad|他知道會下雨。他想了辦法，也跟她說了。|He knew that the rain was coming. He thought of a way, and he told her.
a|sad|嗯。這一次，他有先說。|Mm. This time, he told her.
g|idle|同一條鰻魚。先說，跟不說，差好多。|It's the same eel. It makes such a difference if you tell people first.
g|headache|可是要她動手……我做不到。|But he asked her to do it with her own hands… I couldn't.
a|sad|我也做不到。|Neither could I.
g|idle|……下次下大雨，我會過來。你不要一個人在家。|…Next time there's a big storm, I'll come over. Don't stay here by yourself.
@vellamo
g|sad|「只有他們兩個人知道」。你前面就放好了。|"Nobody knew but the two of them." You'd put that there right at the start.
a|idle|嗯。最後也是只有她知道。|Mm. And in the end, only she did.
g|sad|全村的人都在慶祝，她要跟著笑。那個最難演。|The whole village is celebrating, and she's got to smile, too. That's the hardest thing to play.
g|idle|我在一個島的市場，買過一顆椰子。賣的老奶奶都會先摸它一下。|I bought a coconut once, on an island. The old lady who sold it gave each one a little pat first.
a|surprised|為什麼？|Why?
g|happy|我問了。她說：「習慣。」我現在知道是什麼習慣了。|I asked her. "Habit," she said. Now I know what sort of habit.
@mizan
g|idle|她每天去看一塊土。上面什麼都沒有。|She went every day to look at a patch of earth, with nothing there.
a|sad|好多天。|For many days.
g|happy|後來有兩條小小的線。直直的，往上。|And then there were two little lines. They were straight, and they pointed up.
g|idle|鰻魚的線是彎的。這次是直的。|An eel's line is curved. These were straight.
g|sad|……我不知道為什麼，這裡好亮。|…I don't know why, but it's so bright here.
a|idle|要我把窗簾拉起來嗎？|Shall I draw the curtain?
g|idle|不用。這樣很好。|No. It's nice like this.
@chandani
g|sad|他們好喜歡對方……她要自己種他……|They loved each other so much… And she had to plant him herself…
a|sad|嗯。|Mm.
g|sad|棚子後面那棵樹，我也是自己種的。下面睡著老驢子。|I planted the tree behind our shed, too. There's an old donkey asleep underneath.
g|idle|我也是每天去看。第一天長葉子，我跟大家說，沒有人聽懂我在高興什麼。|I went to look every day, too. When the first leaf came, I told everyone, and nobody understood why I was so happy.
a|happy|我聽得懂。|I understand.
g|happy|……那明天你來看！現在長得比我還高了！|…Then come and see it tomorrow! It's taller than I am now!
@shirin
g|sad|你騙我……你說這是奇怪的故事……這是愛情故事……|You tricked me… You said that it was an odd story… And it's a love story…
a|nervous|只、只有這一座島是。|O-only on this island.
g|sad|前面我還罵牠！我跟曼加伊亞的這一條道歉！|And I was so rude to him! I apologise to the eel from Mangaia!
a|happy|另外兩條呢？|And the other two?
g|angry|另外兩條，不用！|They can whistle for it!
g|idle|這條不一樣。前面那個人，有回頭笑一下。|This one's different. The one in front did look back, and smile.
`
});
