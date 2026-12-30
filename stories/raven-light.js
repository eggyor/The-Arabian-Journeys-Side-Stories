/* 〈烏鴉偷光〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   烏鴉在當地是受尊敬的人物,用轉述口吻。小嬰兒在外公眼裡是孫子,被遺忘的人是媽媽(那個女兒)。
   結尾:河邊的人(特林吉特,錫特卡)／還我鏟子(育空河下游)／外公早就知道(特林吉特,蘭格爾)。變黑那段原本在偷水的故事裡。 */
TEA.stories.push({
  id: 'raven-light',
  title: '烏鴉偷光|Raven Steals the Light',
  blurb: '世界還是一片黑的時候，光都收在一個老人的盒子裡。烏鴉想出一個辦法：先當他的孫子。|When the world was still dark, an old man kept all the light in boxes. Raven thought of a way to get at it. First, he\'d have to become the old man\'s grandson.',
  region: 'america', place: '北美洲西北岸|The Northwest Coast of America',
  origin: '北美洲西北岸許多民族都說的故事，特林吉特、海達、欽西安的人各有自己的版本。這裡主要依照特林吉特人的說法，一九〇四年在阿拉斯加的錫特卡和蘭格爾，由當地的長者講述，人類學家斯旺頓記下來。|Many peoples of the Northwest Coast tell this story. The Tlingit, the Haida and the Tsimshian each have their own versions. This one mostly follows the Tlingit, as told by elders at Sitka and Wrangell in Alaska in 1904, and written down by John Swanton.',
  history: '烏鴉在那裡不只是一隻鳥，他很聰明，愛惡作劇，也改變了世界。直到今天，族人還會說他的故事，把他刻在木柱和盒子上。烏鴉變黑的那一段，在老的記錄裡，是他另一次偷水時發生的，後來有人把兩件事說在一起。往北到育空河，光的主人換成一個鏟雪的人。|There, Raven isn\'t only a bird. He\'s clever, he loves a trick, and he changed the world. People still tell his stories, and carve him on poles and boxes. In the old records he turns black on a different day, when he was stealing water. Later tellers put the two together. Farther north, on the Yukon, the light belongs to a man who\'s shovelling snow.',
  parts: ['黑漆漆的世界', '青苔', '第一個盒子', '最後一個盒子', '屋頂的洞'],
  endings: [
    { id: 'river', title: '河邊的人|The People by the River', hint: '他帶著光回來了。可是，有人想要嗎？|He\'s brought the light. But does anybody want it?', source: '特林吉特人的說法，錫特卡，一九〇四年|a Tlingit telling, Sitka, 1904' },
    { id: 'shovel', title: '還我鏟子|My Shovel, Please', hint: '北邊的人說，光的主人是一個鏟雪的人。|Farther north, they say that the light belonged to a man shovelling snow.', source: '育空河下游的說法，十九世紀|a telling from the lower Yukon, 19th century' },
    { id: 'grandfather', title: '外公早就知道|Grandfather Knew', hint: '那雙眼睛，外公真的沒有認出來嗎？|Did Grandfather really not know those eyes?', source: '特林吉特人的說法，蘭格爾，一九〇四年|a Tlingit telling, Wrangell, 1904' }
  ],
  script: `
# open
a|idle|今天的故事好遠好遠，要過兩個大海。那裡的人最喜歡說烏鴉。|Today's story comes from very far away, across two great seas. The people there love to tell about Raven.
a|happy|他們說，天上的光，是烏鴉偷來的。|They say that he stole the light in the sky.
@nadir
g|surprised|偷光？！光要怎麼拿？！它又沒有重量！|He stole light?! How do you pick it up?! It doesn't weigh anything!
a|happy|裝在盒子裡。|It was in a box.
g|surprised|什麼盒子？！我也要一個！！|What sort of box?! I want one!!
@ahd
g|idle|偷來的，就不是他的。|If he stole it, it isn't his.
a|idle|嗯。可是本來，也不是大家的。|No. But it hadn't been anybody else's, either.
g|headache|……你又要讓我想半天了。|…This is going to take me half the day, isn't it.
@vellamo
g|happy|偷光！這個標題一定賣！|Stealing the light! That title's going to sell!
a|happy|主角是一隻烏鴉。|It's about a raven.
g|happy|主角還會飛！更好賣了！|And the hero can fly! Even better!
@mizan
g|idle|光沒有邊。要怎麼偷？|Light hasn't got an edge. How would you hold it?
a|happy|他們把它放在盒子裡。|They kept it in a box.
g|happy|那盒子的邊，就是光的邊了。我想聽。|Then the edge of the box is the edge of the light. I'd like to hear this.
@chandani
g|happy|烏鴉！我們棚子也有！會偷驢子的飼料！|Ravens! We get those! They steal the donkeys' food!
a|happy|這一隻偷得比較大。|This one stole something bigger.
g|surprised|偷了整頭驢子？！|A whole donkey?!
@shirin
g|happy|小偷的故事！帥嗎？|A thief! Is he handsome?
a|nervous|是一隻鳥。|He's a bird.
g|happy|會變成人的那種，對不對！你的故事都會變！|The sort that turns into a man, I bet! They always do, in your stories!

# recap
a|idle|前面我說快一點。|I'll go quickly over the first part.
s|forest-dusk
a|idle|從前世界是黑的。光都放在三個盒子裡，盒子是一個老人的。|Once the world was dark. All the light was in three boxes, and the boxes belonged to an old man.
a|happy|烏鴉變成一根針葉，讓老人的女兒喝下去，再生出來，變成他的孫子。|Raven turned himself into a pine needle. The old man's daughter drank it, and he was born as her baby.
a|idle|他一哭，外公就給他盒子。他放走了星星，又放走了月亮。|Whenever he cried, his grandfather gave him a box. He let out the stars. Then he let out the moon.
a|surprised|拿到最後一個盒子，他變回烏鴉，從屋頂的洞飛走了。|And when he had the last box, he turned back into Raven, and flew out through the hole in the roof.
@nadir
g|happy|我昨天抬頭看星星，一直在想，哪一顆是第一個掉出來的！|I was looking at the stars last night, and wondering which one fell out first!
g|idle|他現在在外面，盒子還沒有打開。對嗎？|He's outside now, and the box is still shut. Is that right?
@ahd
g|idle|我記得。外公給他的時候，好難過。|I remember. His grandfather was so sad when he gave it to him.
g|idle|說吧。今天換哪一種。|Go on. Which one is it today?
@vellamo
g|happy|我學會那個哭聲了！「嗚嘎——！」商會的人都嚇死了！|I've learned the cry! "Waa-kraa!" I scared the whole guild!
g|happy|快點，盒子要打開了！|Come on, open the box!
@mizan
g|idle|我後來看屋頂，都會想那裡應該有一個洞。|When I look at a roof now, I think there ought to be a hole in it.
g|happy|他飛出去了。然後呢？|So he's flown out. And then?
@chandani
g|happy|棚子的烏鴉今天又來了！我問牠是不是偷過光！|The raven came to the shed again today! I asked if he was the one who stole the light!
g|idle|牠沒有回答，可是牠偷了我的餅。|He didn't say. But he stole my cake.
@shirin
g|sad|我回去想到那個外公，心裡一直酸酸的……|I went home, and I kept thinking about that poor grandfather…
g|happy|今天給我一個不酸的！拜託！|Give me one today that won't make me cry! Please!

# 1
s|forest-dusk
a|idle|那裡的人說，世界剛開始的時候，沒有太陽，沒有月亮，也沒有星星。|The people there say that in the beginning there was no sun. There was no moon, and there were no stars.
a|happy|大家走路都會撞到樹。我沒看過那麼暗的地方，先借一片晚上的樹林。|Everyone walked into trees. I've never been anywhere so dark. I've borrowed a wood at night.
a|idle|那時候有一隻烏鴉，全身都是白的。他好聰明，也好愛惡作劇。|There was a raven in those days, and he was white all over. He was very clever, and he loved playing tricks.
a|idle|他聽說，大河上游住著一個有錢的老人。光都在他家裡，裝在三個盒子裡。|He heard of a rich old man who lived far up the great river. All the light was in his house, in three boxes.
a|nervous|可是老人的門關得好緊。誰都進不去。|But the old man kept his door shut tight. Nobody could get in.
a|sad|老人有一個女兒。我總會想，她住在有光的屋子裡，可是沒有人給她看過。|The old man had a daughter. I always think of her, living in the house with the light. Nobody had ever shown it to her.
q|烏鴉要怎麼進去？|How does Raven get in?
o|從屋頂的洞飛進去|Fly in through the roof
a|happy|從屋頂！那裡真的有一個洞，讓煙出去。不過他是把那個洞留到最後用。|The roof! There really is a hole, to let the smoke out. He's saving that one for later.
a|surprised|他先變成一根小小的針葉，掉進女兒要喝的水裡。|First he turned himself into a tiny pine needle, and dropped into the daughter's drinking water.
o|變得好小，掉進水裡|Turn into something tiny, and fall in the water
a|surprised|變得好小，對了！他變成一根小小的針葉，掉進女兒要喝的水裡。|Something tiny is right! He became a pine needle, and dropped into the daughter's drinking water.
o|敲門說：「我要買光」|Knock, and say, "I'd like to buy some light"
a|happy|用買的！好老實。可是老人什麼都不缺，敲門也沒有用。|Buy it! That's honest. But the old man had everything already. It wouldn't have worked.
a|surprised|他變成一根小小的針葉，掉進女兒要喝的水裡。|He turned himself into a tiny pine needle, and dropped into the daughter's drinking water.
q|end
r
a|surprised|女兒喝了一口水，把他吞了下去。過了一陣子，她的肚子變大了。|She took a sip, and swallowed him. And after a while, her belly began to grow.
@nadir
g|surprised|從裡面出來！他不是走進屋子，是從屋子裡面出現的！|From the inside! He doesn't go in, he just turns up in there!
g|happy|這個方法好新！門關得再緊都沒有用！|That's a really new method! It doesn't matter how tight you shut the door!
@ahd
g|angry|他沒有問那個女兒。|He didn't ask the daughter.
a|sad|嗯。沒有人問她。|No. Nobody did.
g|idle|我會記住這個。|I'm going to remember that.
@vellamo
g|happy|先把舞台弄成全黑！然後才讓主角出來！這個開場厲害！|They begin with a pitch-black stage, and then bring on the hero! What an opening!
g|happy|而且他那時候是白的！在全黑裡面，一隻白烏鴉！好搶眼！|And he's white! A white raven, in all that dark! You can't look away!
@mizan
g|idle|全部都是黑的時候，東西都沒有邊。|When it's all dark, nothing's got an edge.
g|happy|一根針葉。是他選過最細的形狀。|A pine needle. It's the thinnest shape he could have picked.
@chandani
g|nervous|喝水喝到烏鴉？！我以後都要先看一下杯子！|She drank a raven?! I'm going to look in my cup from now on!
g|sad|不過大家一直撞到樹，好可憐喔……|Poor things, though, always walking into trees…
@shirin
g|surprised|等一下，她什麼都沒做，就要當媽媽了？！|Wait, she didn't do a thing, and she's going to be a mother?!
g|nervous|她爸爸一定會問：「那個人是誰！」她要怎麼回答？！「水」？！|Her father's bound to say, "Who is he?" What's she supposed to say?! "Water"?!

# 2
s|inn-room-dusk
a|idle|孩子要出生了。老人好高興。他等一個孫子，已經等了好多年。|The baby was coming. The old man was delighted. He'd been waiting for a grandchild for years.
a|idle|他叫人拿出最好的毛皮，一層一層鋪好，要給孩子躺。|He sent for his best furs, and had them laid down, one on top of another, for the baby to lie on.
a|nervous|可是孩子就是不肯出來。毛皮換了一種又一種，還是不肯。|But the baby wouldn't come. They tried one fur after another. It still wouldn't come.
a|sad|如果是我寫，會先問那個媽媽累不累。她躺了好久，大家都在看毛皮。|If I were writing it, I'd ask the mother if she was tired. She'd been lying there for ages, and they were all looking at the furs.
a|idle|有一位老婆婆在旁邊看了看，說：「這個孩子，不要這些。」|An old woman was watching. "This child," she said, "doesn't want any of that."
a|happy|她走到外面，抱了一樣東西回來。|She went outside, and came back with her arms full.
q|她抱了什麼回來？|What did she bring?
o|一堆青苔|Some moss
a|surprised|青苔，對了！濕濕軟軟的，森林的味道。|Moss is right! It was soft and damp, and it smelled of the forest.
o|更貴的毛皮|An even better fur
a|happy|更貴的毛皮！外公也想再去買。可是他要的東西，不用錢。|A better fur! Grandfather would have gone out and bought one. But what the baby wanted was free.
a|surprised|是一堆青苔。他是森林裡的烏鴉，聞到青苔，才覺得到家了。|It was moss. He was a raven from the forest. When he smelled it, he felt at home.
o|一盞燈|A lamp
a|happy|一盞燈！那就好了。可是這個屋子有三盒光，就是沒有人拿出來。|A lamp! If only. There were three boxes of light in that house, and nobody ever took them out.
a|surprised|是一堆青苔。他是森林裡的烏鴉，聞到青苔，才覺得到家了。|It was moss. He was a raven from the forest. When he smelled it, he felt at home.
q|end
r
a|happy|孩子馬上就出生了。他的眼睛好亮，轉來轉去，什麼都要看。|And at once the baby was born. He had very bright eyes, and they darted about, looking at everything.
a|happy|外公抱著他，說：「這是我的孫子。」那天晚上，外公一直不肯放手。|"This is my grandson," said the old man, holding him. He wouldn't put him down all night.
@nadir
g|idle|他看得到？！那麼黑，他怎麼知道要看哪裡？|He can see?! It's pitch dark. How does he know where to look?
g|happy|因為烏鴉的眼睛還在！變身沒有變完全！這個是線索！|Because he's still got a raven's eyes! He hasn't changed completely! That's a clue!
@ahd
g|happy|外公不肯放手。|He wouldn't put him down.
g|headache|……他是來偷東西的。我不知道要站在哪一邊了。|…And he's come to rob him. I don't know whose side I'm on any more.
@vellamo
g|happy|哈哈！還沒出生就在挑剔！這個小孩以後會是好客人！|Ha! He isn't even born, and he's being fussy! He'll make a fine customer!
g|idle|青苔啊……我在外面睡過一次。真的比客棧的床好。|Moss… I slept on some once, on the road. It really is better than an inn.
@mizan
g|happy|青苔好。綠綠的，沒有邊，慢慢長過去。|Moss is good. It's green, and it's got no edges. It just creeps along.
g|idle|他變成人的形狀，可是喜歡的東西沒有變。|He's changed his shape. He hasn't changed what he likes.
@chandani
g|happy|小驢子也是！給牠新毯子，牠要睡舊的稻草！|Donkeys are like that! You give them a new blanket, and they want the old straw!
g|happy|那個老婆婆懂！我也要當那種老婆婆！|That old woman understands! I'm going to be that sort of old woman!
@shirin
g|lovestruck|外公抱著不肯放手……好可愛的外公……|He won't put him down… What a lovely grandfather…
g|sad|啊，可是孫子是烏鴉。完了，我已經開始難過了。|Oh, but he's a raven. Oh dear. I'm sad already.

# 3
s|inn-dining-hall-dusk
a|idle|孩子一下子就會爬了。他在屋子裡爬來爬去，看到牆上掛著三個盒子。|In no time he could crawl. He crawled all over the house. And he saw three boxes hanging on the wall.
a|nervous|他指著盒子，開始哭。外公說：「那個不可以玩。」|He pointed at them, and began to cry. "You can't play with those," said his grandfather.
a|happy|他哭得更大聲。哭了一個早上，又哭了一個下午，眼睛轉來轉去的。|He cried louder. He cried all morning, and he cried all afternoon. And his eyes kept darting about.
a|happy|外公的心好軟。他說：「好好好，最旁邊那個給他玩一下。」|The old man had a very soft heart. "All right, all right," he said. "He can have the one on the end, just for a while."
a|idle|孩子不哭了。他把盒子在地上滾過來，滾過去，滾到屋頂的洞下面。|The crying stopped. He rolled the box this way and that way, till it was right under the hole in the roof.
a|surprised|然後，他把蓋子打開了。|And then he opened the lid.
q|第一個盒子裡面是什麼？|What's in the first box?
o|太陽|The sun
a|happy|太陽！他也希望是。可是外公把最重要的，留在最後面。|The sun! That's what he was hoping for. But the old man kept the most important one till last.
a|surprised|第一個盒子裡是星星。小小的，亮亮的，一大把。|In the first box there were stars. They were tiny, and bright, and there were handfuls of them.
o|另外一個盒子|Another box
a|happy|盒子裡面還有盒子！海達人真的這樣說，一層一層，要開好久。|A box in a box! That's just how the Haida tell it, one inside another. It takes ages.
a|surprised|這一家的盒子裡，是星星。小小的，亮亮的，一大把。|In this one, there were stars. They were tiny, and bright, and there were handfuls of them.
o|星星|The stars
a|surprised|星星，對了！小小的，亮亮的，一大把。|The stars, that's right! They were tiny, and bright, and there were handfuls of them.
q|end
r
s|sky-dusk
a|happy|星星從洞裡飛出去，散得滿天都是。掉在哪裡，現在就還在哪裡。|Up they flew, out of the hole, and all over the sky. Where they landed is where they still are.
@nadir
g|surprised|所以星星的位置，是一個小孩亂丟的？！|So the stars are where they are because a baby threw them?!
g|happy|難怪我找不出規律！！我找了三年！！|No wonder I can't find the pattern!! I've been looking for three years!!
@ahd
g|idle|外公說不可以，後來又說可以。|First he said no, and then he said yes.
g|headache|這樣孩子會學到，哭就有用。|That's how you teach a child that crying works.
@vellamo
g|happy|哭一天換一盒星星！這個孩子談價錢比我厲害！|One day of crying, for a box of stars! He drives a harder bargain than I do!
g|happy|而且他滾到洞下面才打開！全部都算好了！|And he rolled it under the hole first! He'd planned the whole thing!
@mizan
g|surprised|散得滿天都是……|All over the sky…
g|happy|隨便丟的才好看。用排的，就會變成地板。|It's nicer because he just threw them. If you arranged them, it'd be a floor.
@chandani
g|happy|星星是滾出來的！！我每天晚上都有看到！！|The stars came rolling out!! I see them every night!!
g|idle|那天有沒有人剛好抬頭？那個人一定嚇一跳！|Was anybody looking up that day? They must've had such a surprise!
@shirin
g|happy|「好好好，給他玩一下。」每個外公都講過這句話！|"All right, he can have it just for a while." Every grandfather says that!
g|happy|我們隔壁的老闆，整串鑰匙都給孫子玩！結果全家被鎖在外面！|The man next door gave his grandson the keys to play with! The whole family got locked out!

# 4
s|inn-dining-hall-dusk
a|idle|過了幾天，孩子又哭了。外公又給他一個盒子。這次，月亮飛出去了。|A few days later he was crying again. So he got another box. This time, out flew the moon.
a|idle|外公沒有生氣。他只是抬頭，看了看屋頂的洞。|The old man wasn't angry. He only looked up at the hole in the roof.
a|nervous|現在牆上只剩下一個盒子。外公一次都沒有打開過。|Now there was only one box on the wall. The old man had never opened it, not once.
a|sad|孩子哭了又哭，哭到不吃東西，哭到臉都白了。媽媽抱著他走了一整夜。|The baby cried and cried. He wouldn't eat, and he went quite pale. His mother walked up and down with him all night.
a|sad|我總會想到那個媽媽。她以為孩子是真的生病了。|I always think of her. She thought that he was really ill.
a|idle|天亮不會來，那裡沒有天亮。外公說：「把我的孫子抱過來。」|Morning didn't come. There wasn't any morning, there. "Bring me my grandson," said the old man.
q|外公把最後一個盒子拿下來。你覺得他在想什麼？|The old man took down the last box. What do you think was on his mind?
o|「不要再哭了，我頭好痛」|"Do stop crying, my head hurts"
a|happy|頭好痛！哭了那麼多天，全家的頭都在痛。|His head hurt! After all those days, everybody's did.
o|「他比光還重要」|"He matters more than the light"
a|sad|比光還重要……那裡的人也這樣說。外公疼孫子，就像疼自己的女兒。|More than the light… They say that there, too. He loved the boy just as he loved his own daughter.
o|「這個孩子的眼睛，好奇怪」|"There's something odd about his eyes"
a|surprised|眼睛好奇怪……你也有看到？先不要說出去。|His eyes… You've noticed, too? Don't tell anyone yet.
q|end
r
a|sad|外公把盒子交給他。那裡的人說，他給的時候，心裡很難過。|He handed him the box. They say that he was very sad when he did it.
@nadir
g|idle|……外公那麼難過，為什麼還要給？|…If he was so sad, why did he give it to him?
g|idle|他可以說不行。盒子是他的。可是他給了。這個算不出來。|He could've said no. It's his box. But he didn't. I can't make it add up.
@ahd
g|sad|孩子是假裝的。外公的難過是真的。|The boy's pretending. The old man's sadness is real.
g|angry|這個不公平。|That isn't fair.
@vellamo
g|idle|……我沒有要打分數。你繼續說。|…I'm not giving any marks. Go on.
a|surprised|怎麼了？|What's the matter?
g|sad|沒有啊。就是，把最後一個拿出來的那隻手，我好像看得到。|Nothing. It's just that I can see that hand, taking down the last one.
@mizan
g|idle|牆上本來有三個盒子。現在是三個印子。|There used to be three boxes on that wall. Now there are three marks.
g|idle|掛久了，後面的牆會比較乾淨。|When a thing's hung there for years, the wall's cleaner behind it.
@chandani
g|sad|媽媽抱著他走了一整夜……小驢子生病的時候，我也會這樣走……|She walked with him all night… I do that when a donkey's ill…
g|angry|烏鴉！你至少要跟媽媽說你沒有生病！|Raven! You could at least tell her that you're not ill!
@shirin
g|sad|不要給他啦……給了他就會走了……|Don't give it to him… He'll leave, once he's got it…
g|sad|可是不給他又會一直哭……當外公好難喔……|But if you don't, he'll only cry… It's so hard, being a grandfather…

# 5
a|happy|孩子抱住盒子，馬上就不哭了。他笑了。|The baby hugged the box. The crying stopped at once, and he laughed.
a|surprised|然後他張開嘴巴，叫了一聲：「嘎！」|Then he opened his mouth. "Kraa!" he said.
a|surprised|他的手變成翅膀，鼻子變成嘴。白色的烏鴉咬著盒子，往屋頂的洞飛。|His arms turned into wings, and his nose turned into a beak. Up flew the white raven to the hole in the roof, with the box in his beak.
a|nervous|洞好小，盒子好大。他卡住了，下面爐子的煙一直往上冒。|It was a small hole, and a big box. He was stuck. And the smoke kept coming up from the fire below.
q|煙一直燻，烏鴉後來怎麼了？|What did the smoke do to Raven?
o|打噴嚏，盒子掉了|He sneezed, and dropped the box
a|happy|打噴嚏！我好想看。可是他咬得好緊，死都不放。|A sneeze! I'd love that. But he held on tight. He wouldn't have let go for anything.
a|surprised|他從頭到腳都被燻黑了。所以現在的烏鴉，全部都是黑的。|He was smoked black, from head to foot. And that's why all ravens are black now.
o|全身都變黑了|He turned black all over
a|surprised|變黑，對了！從頭到腳都燻黑了。所以現在的烏鴉，全部都是黑的。|Black is right! He was smoked from head to foot. And that's why all ravens are black now.
o|睡著了|He fell asleep
a|happy|睡著了！他裝哭裝了那麼多天，一定好累。可是他還醒著。|Asleep! He must have been tired, after all that crying. But he stayed awake.
a|surprised|他從頭到腳都被燻黑了。所以現在的烏鴉，全部都是黑的。|He was smoked black, from head to foot. And that's why all ravens are black now.
q|end
r
a|idle|老的說法裡，他是另外一天去偷水，才被燻黑的。我把兩件事放在一起了。|In the oldest telling, that happened on another day, when he was stealing water. I've put the two together.
s|sky-dusk
a|surprised|他用力一擠，飛出去了。身體跟晚上一樣黑，只有嘴裡的盒子在發亮。|He gave one great push, and he was out. He was as black as the night. Only the box in his beak was shining.
a|sad|屋子裡，媽媽的手還抱著。手裡面，什麼都沒有了。|In the house, his mother's arms were still curved. There was nothing in them.
@nadir
g|happy|煙往上飄，洞在最高的地方！他剛好擋在煙要走的路上！|Smoke rises, and the hole's at the top! He was stuck right where the smoke wanted to go!
g|idle|……姊，媽媽的手，你為什麼要說那一句。|…Sis. Why did you have to say that about her arms?
@ahd
g|sad|……她抱了一整夜的。|…She'd held him all night.
g|idle|他要回去。至少要回去說一聲。|He's got to go back. He's got to tell her, at least.
@vellamo
g|surprised|白的進去，黑的出來！換裝是在台上換的！！|He goes in white, and comes out black! He changes costume right there on stage!!
g|happy|而且盒子還沒有打開！你停在這裡！你好會吊胃口！|And the box is still shut! And you've stopped there! You're such a tease!
@mizan
g|happy|白的在黑裡面，看得到。黑的在黑裡面，就看不到了。|You can see white in the dark. You can't see black in the dark.
g|idle|他把自己藏起來了。只剩下盒子在飛。|He's hidden himself. It's just a box, flying.
@chandani
g|surprised|原來是燻黑的！！牠們有沒有洗過澡？！|They're only sooty!! Has anybody tried washing them?!
g|happy|我明天幫棚子那隻洗洗看！|I'll try it tomorrow, with the one at the shed!
@shirin
g|sad|外公呢？外公有沒有叫他？|What about his grandfather? Did he call after him?
a|sad|書上沒有寫。|It doesn't say.
g|sad|……我猜他有。我猜他叫的是孫子的名字。|…I think he did. I think he called his grandson's name.

# fork
a|idle|現在烏鴉在外面。世界還是黑的，盒子還關著。|So Raven's outside. The world's still dark, and the box is still shut.
a|happy|後面有三種說法。那裡有好多族的人，每一家說的都不太一樣。|There are three ways to go on. Many different peoples live there, and every house tells it a little differently.
a|happy|你想聽哪一種？|Which would you like?

# end river
s|shoreline-dusk
a|idle|烏鴉飛到大河邊。好多人在黑暗裡抓魚，一邊抓，一邊大聲聊天。|Raven flew to the river. There were people fishing in the dark, and talking at the tops of their voices.
a|idle|烏鴉說：「載我過河。不然，我就把光放出來。」|"Take me across," said Raven, "or I'll let out the light."
a|happy|大家都笑他。有人說：「你？你以為你是大河上游那個老人嗎？」|They all laughed at him. "You?" said somebody. "Who do you think you are, the old man up the river?"
a|angry|烏鴉氣壞了。他把盒子開了一點點，光像閃電一樣，大家都跌倒了。|Raven was furious. He opened the box a crack. The light was like lightning, and they all fell over.
a|surprised|他把盒子全部打開。太陽飛上去了。|Then he opened it wide. And up flew the sun.
s|shoreline
a|nervous|河邊的人從來沒有看過光。他們嚇得到處跑，有的跳進水裡，有的跑進森林。|They'd never seen light before. They ran in all directions. Some jumped into the water, and some fled into the woods.
a|surprised|穿海豹皮的，變成了海豹。穿熊皮的，變成了熊。再也沒有變回來。|The ones in sealskin turned into seals. The ones in bearskin turned into bears. And they never turned back.
@after
a|sad|他們本來在黑暗裡抓魚，聊天，過得好好的。|They'd been getting along quite well in the dark, fishing and talking.
a|idle|我們都說，光是烏鴉送給大家的禮物。那天在河邊，沒有人說謝謝。|We say that the light was Raven's present to everybody. Nobody by the river said thank you.
@nadir
g|surprised|等一下，所以海豹本來是人？！那牠們聽得懂我們說話嗎？！|Wait, so seals used to be people?! Can they understand us?!
a|happy|說不定喔。|They might.
g|idle|我第一次上天文課，講師把窗簾一下子拉開，我也想跑走。|In my first astronomy lesson, the lecturer suddenly pulled the curtains open. I wanted to run away, too.
a|surprised|你沒有跟我說過。|You never told me that.
g|happy|因為我沒有跑！我躲在桌子下面！|Because I didn't run! I got under the desk!
g|idle|他應該一點一點開的。眼睛需要時間。|He should have opened it bit by bit. Eyes need time.
@ahd
g|idle|他一開始是想要給大家的。|He meant to give it to them, to begin with.
g|headache|可是打開的時候，是因為生氣。|But when he opened it, it was because he was angry.
a|idle|東西一樣，差在什麼時候給。|It's the same light. It's only a matter of when he gave it.
g|idle|嗯。生氣的時候，好東西也不要拿出來。|Mm. If you're angry, don't hand things out. Not even good things.
g|headache|……我昨天就是這樣給你那包茶的。對不起。|…That's how I gave you that tea yesterday. I'm sorry.
a|happy|茶很好喝。|It was very good tea.
@vellamo
g|happy|哈哈哈！因為不載他過河，結果天就亮了！|Ha ha ha! They wouldn't give him a lift, and so we got daylight!
g|happy|世界上最大的事情，都是這種小事吵出來的！我相信！|All the biggest things in the world start from silly quarrels like that! I believe it!
a|idle|你給幾分？|How many marks?
g|idle|九十。扣十分，是替那些海豹扣的。|Ninety. I'm taking off ten for the seals.
g|idle|我每次到一個新的地方，都以為人家等著要我的貨。其實人家過得好好的。|Whenever I get somewhere new, I think they've been waiting for my goods. And really they've been getting on quite well.
a|happy|那你怎麼辦？|So what do you do?
g|happy|先坐下來一起抓魚啊！光慢慢賣！|Sit down and fish with them! You can sell them light later!
@mizan
g|surprised|光來的時候，大家才第一次有了邊。|When the light came, everybody had an edge, for the first time.
a|surprised|……對。以前都看不到。|…Yes. You couldn't see them before.
g|idle|一下子看到自己，會想跑。我懂。|If you suddenly saw yourself, you'd want to run. I understand that.
g|happy|海豹的形狀很好。兩頭尖尖的，中間圓圓的。|A seal's a good shape. It's pointed at both ends, and round in the middle.
g|happy|如果是我，我會想穿那一件。|If I'd been there, I'd have liked to be wearing that one.
a|happy|那你就會住在海裡了。|Then you'd be living in the sea.
g|nervous|……那我再想一下。|…Then let me think about it.
@chandani
g|surprised|原來動物都是嚇一跳的人！！|So animals are just people who got a fright!!
a|happy|那這樣算起來，牠們就是我們的親戚了。|Then, if you think about it, they're our relations.
g|happy|我就知道！！小黑一定是一個穿驢皮的人！|I knew it!! Blackie must have been somebody in a donkey skin!
g|idle|那他跑進我的棚子，就不是走錯路了。|So when he ran into my shed, he wasn't lost.
a|idle|他是來找親戚的。|He was looking for family.
g|happy|嗯！！我是他親戚！！|Mm!! That's me!!
@shirin
g|happy|「你以為你是誰啊！」這句話真的不可以亂講！|"Who do you think you are!" You really mustn't go round saying that!
a|happy|你講過嗎？|Have you ever said it?
g|nervous|講過一次。對一個沒排隊的叔叔。結果他是我們老闆的老闆。|Once. To a man who jumped the queue. He turned out to be our boss's boss.
a|nervous|後來呢？|What happened?
g|happy|天沒有亮，可是我的臉好亮。紅到發光。|No daylight. But my face lit up. You could have read by it.
g|idle|烏鴉至少可以飛走。我還要在那裡站到下班。|At least Raven could fly away. I had to stand there till closing time.

# end shovel
s|farmland-dusk
a|surprised|更北邊的人說，前面全錯了。沒有外公，也沒有盒子。|Farther north, they say that we've had it all wrong. There was no grandfather, and there weren't any boxes.
a|idle|他們說，烏鴉本來是一個沒有爸媽的男孩。他有一件烏鴉衣，穿上就會飛。|They say that Raven was a boy with no mother and father. He had a raven coat. When he put it on, he could fly.
a|idle|他往南邊走了好遠，看到前面一亮一暗，一亮一暗。|He went a very long way south. And he saw the sky ahead of him go bright, and dark, and bright, and dark.
a|happy|原來是一個人在鏟雪。鏟子一舉高，就把光擋住了。|It was a man shovelling snow. Every time he lifted his shovel, it got in the way of the light.
a|surprised|光就放在他家門口，是一顆好大的火球。男孩抱起來就跑。|The light was just sitting outside his house. It was a great ball of fire. The boy picked it up, and ran.
a|happy|那個人在後面追，喊著：「光給你！鏟子還我！」|The man came after him, shouting, "Keep the light! But give me back my shovel!"
a|happy|男孩一邊飛，一邊把光剝成一塊一塊。丟一塊，就是一個白天。|The boy flew on, breaking bits off the light. Every time he threw one down, there was a day.
@after
a|happy|他最後有沒有把鏟子還給人家，書上沒有寫。|It doesn't say if he ever gave back the shovel.
a|sad|那天以後，那個人就在黑暗裡，用手鏟雪了。|And from that day on, the man was clearing his snow in the dark, with his hands.
@nadir
g|surprised|他拿光，還順便拿了鏟子？！為什麼？！|He took the light, and he took the shovel, too?! Why?!
a|happy|大概是跑太快，忘了放下。|I expect he was in a hurry, and forgot to put it down.
g|happy|我懂！我上次從圖書館跑出來，手上還拿著人家的椅墊！|I know how that is! I ran out of the library once, and I was still holding their cushion!
a|surprised|……客廳那個綠色的？|…The green one, in our sitting room?
g|nervous|……|…
g|happy|一塊光是一個白天！那冬天的白天比較短，是因為他剝得比較小塊！|One bit of light's one day! So the days are short in winter because he broke off smaller bits!
@ahd
g|idle|那個人只要鏟子。|He only wanted the shovel.
a|idle|嗯。光他說可以拿。|Mm. He said that they could keep the light.
g|idle|他每天都用鏟子。光只是放在那裡。|He used the shovel every day. The light was only sitting there.
g|happy|他分得出來什麼是他真的需要的。我喜歡這個人。|He knew what he really needed. I like that man.
g|angry|所以更應該還他。|So he ought to have it back.
a|happy|如果是你呢？|What would you do?
g|idle|我會回去。帶兩把。|I'd go back. With two.
@vellamo
g|happy|哈哈哈哈！「光給你！鏟子還我！」這是我這個月聽過最好的一句！|Ha ha ha ha! "Keep the light! But give me back my shovel!" That's the best line I've heard all month!
a|happy|所以幾分？|So how many marks?
g|happy|滿分！！而且我要拿去商會用！「訂單給你！筆還我！」|Full marks!! And I'm taking it to the guild! "Keep the order! But give me back my pen!"
g|idle|……不過喔，我每次搬家，丟了大的東西都沒感覺。|…You know, though, when I move on, I never mind losing the big things.
g|sad|就是會想念一個小湯匙。|It's always some little spoon that I miss.
a|idle|哪一個？|Which one?
g|happy|木頭的，缺一角！煮什麼都好喝！|A wooden one, with a chip in it! Everything tasted good with that!
@mizan
g|happy|一亮，一暗。那是全世界第一個影子。|Bright, and dark. That was the first shadow in the world.
a|surprised|鏟子的影子。|The shadow of a shovel.
g|idle|他每天鏟雪，不知道自己在做白天跟晚上。|He shovelled his snow, and never knew that he was making day and night.
g|happy|後來烏鴉學他。丟一塊，停一下，丟一塊。|And afterwards Raven copied him. He threw a bit, and waited, and threw a bit.
a|happy|所以晚上是停一下的時候。|So the night's when he's waiting.
g|happy|嗯。我最喜歡停一下。|Mm. The waiting's my favourite.
@chandani
g|sad|用手鏟雪會好冷！！手會裂開！！|His hands'll freeze!! They'll crack!!
a|sad|嗯。他也沒有手套。|Mm. And he hasn't any gloves.
g|angry|烏鴉快把鏟子還人家！！現在就去！！|Raven, take that shovel back!! Right now!!
g|happy|我寫一張紙條，綁在棚子那隻烏鴉的腳上，叫牠去說！|I'll write a note, and tie it to the leg of the one at the shed! He can tell him!
a|happy|牠會送到嗎？|Will he deliver it?
g|nervous|牠可能會吃掉。那我寫在餅上好了。|He might eat it. I'll write it on a cake, then.
@shirin
g|happy|這個不酸！這個好！我喜歡鏟雪的！|This one doesn't make me cry! I like the man with the shovel!
a|happy|為什麼？|Why?
g|idle|他很會算。光很貴，可是不能用來鏟雪。鏟子便宜，可是他天天要用。|He's good at sums. Light's worth a lot, but you can't clear snow with it. A shovel's cheap, but he needs it every day.
g|happy|我們有個客人，家裡失火，什麼都沒拿，只抱了一個鍋子出來！|One of our customers had a fire, and all he saved was a cooking pot!
a|surprised|一個鍋子？|A pot?
g|happy|他說：「錢在你們那裡，湯在鍋子裡啊！」|"You've got my money," he said, "but the pot's got my soup!"

# end grandfather
s|inn-dining-hall-dusk
a|idle|有一位老人家是這樣說的。那個外公，本來就在等這一天。|One old man told it like this. The grandfather had been waiting for that day all along.
a|idle|外公知道光要放出去。我猜他是捨不得，自己打不開。|He knew that the light had to go out into the world. I think he just couldn't bear to do it himself.
a|idle|所以他一直想要一個孫子。他想，孩子會幫他打開。|So he'd always wished for a grandchild. A child, he thought, would open it for him.
a|nervous|孩子哭的那天，外公問旁邊的人：「你看，他的眼睛像誰？」|The day the boy was crying, he asked the man beside him, "Look at his eyes. Who does he remind you of?"
a|surprised|那個人小聲說：「像烏鴉。」|"Raven," said the man, very quietly.
a|sad|外公點點頭。他還是說：「把我的孫子抱過來。」|The old man nodded. And he still said, "Bring me my grandson."
a|sad|他把盒子放在孩子手上，說：「這是我最後一樣東西了。」|He put the box in the child's hands. "This is the last thing I have," he said.
s|sky
a|happy|後面是我自己加的：天第一次亮了。外公坐在門口，看見女兒的臉。|I added the rest: the sky grew light for the first time. He sat at his door, and saw his daughter's face.
@after
a|sad|她也看見他了。住在一起那麼多年，他們都是第一次。|And she saw his. They'd lived together all those years, and neither of them ever had.
a|idle|這一句也是我自己加的：媽媽把青苔收了起來，放在空的盒子裡。|I added this, too: his mother kept the moss. She put it away in one of the empty boxes.
@nadir
g|surprised|他知道？！他知道是烏鴉，還給他？！|He knew?! He knew that it was Raven, and he still gave it to him?!
a|idle|嗯。|Mm.
g|happy|我就說眼睛是線索！第二段就有了！|I said that the eyes were a clue! It was there in part two!
g|idle|那他裝哭的時候，外公也在假裝沒有發現。兩個人都在演。|So when he was pretending to cry, his grandfather was pretending not to notice. They were both acting.
g|nervous|……姊。我小時候裝肚子痛不去上課，你是不是也知道？|…Sis. When I was little, and I said I had a tummy ache, so I didn't have to go to class. Did you know?
a|happy|我還煮了粥給你。|I made you some porridge.
g|surprised|……你知道！！|…You knew!!
@ahd
g|surprised|……他知道，還是叫他孫子。|…He knew, and he still called him his grandson.
a|sad|嗯。|Mm.
g|headache|我剛才氣了好久。現在不知道要氣誰了。|I've been angry all this time. Now I don't know who to be angry with.
a|happy|可以不用氣。|You needn't be angry with anyone.
g|idle|他不是被偷的。是他給的。|He wasn't robbed. He gave it.
g|happy|這樣好。這樣烏鴉也不算小偷了。|That's better. Then Raven isn't a thief, either.
@vellamo
g|sad|「這是我最後一樣東西了」……|"This is the last thing I have…"
a|nervous|你還好嗎？|Are you all right?
g|sad|我第一次出門，我家隔壁的老奶奶把她的水袋給我。說她用不到了。|The first time I left home, the old lady next door gave me her water skin. She said that she'd no use for it now.
g|idle|我後來才知道，她年輕的時候也想走。|I only found out later that she'd wanted to go, too, when she was young.
a|sad|……所以是你幫她帶出去的。|…So you took it out into the world for her.
g|happy|嗯。那個水袋去過十一個城市。這個故事不打分數，我要回去擦水袋。|Mm. That water skin's been to eleven cities. No marks today. I'm going home to give it a polish.
@mizan
g|idle|他一直坐在光的旁邊，可是在黑暗裡。|He'd been sitting right beside the light, in the dark.
a|sad|他打不開。|He couldn't open it.
g|sad|……捨不得的時候，手會打不開。|…When you can't bear to lose something, your hands won't open.
a|idle|你也有這種東西嗎？|Have you got something like that?
g|idle|有一張畫。畫好了，一直沒有給人看。|There's a drawing. I finished it, and I've never shown anybody.
g|happy|明天，我把窗戶打開，讓它曬一下。|Tomorrow I'm going to open the window, and let it have some sun.
@chandani
g|sad|外公好好喔！！他什麼都知道！！|He's so nice!! He knew everything!!
a|happy|你要不要手帕？|Do you want a handkerchief?
g|sad|要……那隻烏鴉後來有沒有回去看他？|Yes, please… Did Raven ever go back to see him?
a|idle|書上沒有寫。你覺得呢？|It doesn't say. What do you think?
g|happy|有！每天早上都有！烏鴉不是都很早叫嗎？他在說：「外公早安！」|He did! Every morning! You know how they always shout so early? He's saying, "Good morning, Grandfather!"
a|surprised|……我以後聽到都會這樣想了。|…That's what I'll hear, from now on.
@shirin
g|sad|你答應我不酸的……這個最酸了……|You promised not to make me cry… This is the worst of all…
a|nervous|對、對不起。|I'm s-sorry.
g|sad|他看見女兒的臉了……第一次耶……|He saw his daughter's face… For the first time…
g|idle|我決定了。這個月不寄錢，我自己回家一趟。|I've made up my mind. This month I won't send money home. I'll go myself.
a|happy|媽媽一定很高興。|Your mother will be so pleased.
g|happy|我要先站在門口，讓她看久一點！|I'm going to stand in the doorway first, and let her have a good long look!
`
});
