/* 〈兔子和郊狼〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   墨西哥的連續騙局,最輕鬆的一篇。每一段猜兔子下一招。
   原書還有一招用到會螫人的蟲,作者會怕,整段拿掉,之後也不要補回來;黏黏的假人用樹膠做的,不提別的材料。
   熱水那一段改成溫的,郊狼沒有燙傷。北邊有的版本郊狼會淹死,不寫。
   結尾:月亮上的兔子(薩波特克版)／輪到郊狼(有的地方是郊狼贏,騙法是 Ariadne 想的)／郊狼知道(Ariadne 自己想的)。 */
TEA.stories.push({
  id: 'rabbit-coyote',
  title: '兔子和郊狼|The Rabbit and the Coyote',
  blurb: '兔子每次快要被吃掉，都會想出一個新的謊話。郊狼每次都相信。每一次。|Whenever the rabbit\'s about to be eaten, he thinks up a new lie. And the coyote believes him. Every time.',
  region: 'america', place: '墨西哥|Mexico',
  origin: '墨西哥很多地方都有的故事，南部瓦哈卡的薩波特克人說得最有名，還有畫家替它畫了一整本。每個地方兔子用的招數都不太一樣，可以一直加下去。|It\'s told in many parts of Mexico. The best-known version comes from the Zapotec people of Oaxaca, in the south, and a painter there made a whole book of it. The rabbit\'s tricks are different from place to place, and you can go on adding more.',
  history: '假人、娶新娘、硬果子、撐石頭、水裡的起司，都是老招。北邊有的地方，最後贏的是郊狼。Ariadne 少說了一招，把熱水改成溫的，也想了一個新的結局：郊狼說不定早就知道了。|The sticky man, the wedding, the hard fruit, the rock and the cheese in the pond are all old tricks. In some places it\'s the coyote who wins in the end. Ariadne leaves one trick out, and cools the water down. And she\'s thought of a new ending: what if the coyote knew all along?',
  parts: ['黏黏的人', '婚禮', '好吃的果子', '撐住世界', '水裡的起司'],
  endings: [
    { id: 'moon', title: '月亮上的兔子|The Rabbit in the Moon', hint: '山頂上有一把梯子，好長好長。|There\'s a ladder on top of the hill. It\'s very, very long.', source: '墨西哥瓦哈卡，薩波特克人的故事|a Zapotec tale from Oaxaca, Mexico' },
    { id: 'turn', title: '輪到郊狼|The Coyote\'s Turn', hint: '郊狼被騙了這麼多次，總會學到一點。|If you\'re fooled that often, you\'re bound to learn something.', source: '有的地方是郊狼贏，騙法是 Ariadne 想的|in some places the coyote wins; the trick\'s Ariadne\'s' },
    { id: 'knew', title: '郊狼知道|The Coyote Knew', hint: '「你為什麼每次都相信我？」|"Why do you always believe me?"', source: 'Ariadne 自己想的|made up by Ariadne' }
  ],
  script: `
# open
a|happy|今天說一個好笑的。有一隻兔子，很會騙人。|Here's a funny one today. It's about a rabbit who's very good at telling lies.
a|happy|還有一隻郊狼，很會相信。|And a coyote who's very good at believing them.
@nadir
g|happy|郊狼是什麼？狼的郊區版？|What's a coyote? Is it a wolf that lives in the suburbs?
a|happy|差不多。小一點，瘦一點，耳朵大一點。|More or less. It's smaller, and thinner, and its ears are bigger.
g|happy|聽起來很好騙！開始吧！|It sounds easy to fool! Go on!
@ahd
g|idle|騙幾次？|How many times does he lie?
a|happy|好多次。|A great many.
g|idle|第一次怪兔子。後面就要問郊狼了。|The first time I'd blame the rabbit. After that, I'd want a word with the coyote.
@vellamo
g|happy|很會騙人的兔子！！是同行！！|A rabbit who tells lies!! He's in the trade!!
a|nervous|你、你不是都說實話嗎？|D-don't you always tell the truth?
g|happy|我說實話！只是我會挑先說哪一句！|I do! I just choose which bit to say first!
@mizan
g|happy|今天的茶好像也在笑。|I think the tea's laughing today, too.
a|happy|因為我剛才想到結局，笑了一下，手抖了。|I thought of the ending, and laughed, and my hand shook.
@chandani
g|happy|兔子！！還有小狼！！牠們是朋友嗎？！|A rabbit!! And a little wolf!! Are they friends?!
a|happy|嗯……這個，你聽完告訴我。|Mm… You tell me, when you've heard it.
@shirin
g|happy|很會騙人的！錢莊每個月都要上課，學怎麼認出騙子！|A liar! We've got to go to a class at the bank every month, to learn how to spot one!
a|happy|那你幫我看看兔子用了哪幾招。|Then you can tell me which tricks he uses.
g|happy|（拿出筆）來！|(getting out her pen) Ready!

# recap
a|idle|前面我說快一點。|I'll go quickly over the first part.
s|farmland
a|happy|兔子偷辣椒，被黏住了，眼看要變成湯。牠騙郊狼來代替，說要娶新娘。|The rabbit was caught stealing chillies, and was about to be soup. He got a coyote to take his place. It was a wedding, he said.
a|happy|郊狼每次追到牠，牠就有新的一招。硬果子，撐石頭，說一放手世界就會垮掉。|Every time the coyote caught him, he'd got a new trick. There was the hard fruit. And there was the rock, and if you let go the world would fall in.
s|caravan-road-dusk
a|happy|最後一招，牠說水裡的月亮是起司，叫郊狼把水喝光。郊狼肚子圓圓的，還是追上來了。|The last was the moon in the pond. It's a cheese, he said, and you've only got to drink up the water. The coyote's as round as a ball, and he's still coming.
a|nervous|兔子跑到山頂，前面沒有路了。|The rabbit's at the top of the hill. And there's nowhere left to run.
@nadir
g|happy|我回去試了！我跟同學說「你幫我撐一下這個書架」！他撐了半個時辰！|I tried it! I said to a boy in my class, "Hold this bookcase up for a minute!" He stood there for an hour!
g|nervous|現在換我不敢去圖書館了。快說兔子怎麼辦！|Now I don't dare go back to the library. Quick, what does the rabbit do?!
@ahd
g|happy|沒有路了。我一直在等這一段。|Nowhere left to run. I've been waiting for this.
@vellamo
g|happy|那一招「撐住世界」，我笑到從駱駝上掉下來！|When I thought of "holding up the world", I laughed so much that I fell off my camel!
g|happy|駱駝沒有扶我！快說！|The camel didn't help! Go on!
@mizan
g|idle|郊狼肚子裡有一個月亮。我這幾天一直在想。|There's a moon inside the coyote. I've been thinking about it for days.
@chandani
g|nervous|郊狼的頭還痛不痛？肚子脹不脹？要不要幫牠揉一揉？|Does his head still hurt? Is his tummy too full? Shall I rub it for him?
g|happy|兔子也要休息一下！大家都休息一下！然後繼續！|The rabbit ought to have a rest, too! Everybody have a rest! And then go on!
@shirin
g|happy|我把兔子的招數寫成一張表，貼在櫃臺後面了！主管說寫得很好！|I made a list of the rabbit's tricks, and pinned it up behind the counter! My manager said that it's very good!
g|happy|第六招是什麼！快！|What's number six?! Quick!

# 1
s|farmland-dusk
a|idle|有一個農夫，種了好多辣椒，紅紅亮亮的。可是每天早上起來，都會少一排。|There was a farmer who grew chillies, all red and shiny. But every morning, there was one row fewer.
a|happy|是兔子偷的。牠最喜歡在月亮很圓的晚上，坐在田中間，一根一根慢慢吃。|It was the rabbit. He liked best to come when the moon was round, and sit in the middle of the field, and eat them slowly, one by one.
a|idle|農夫想了一個辦法。他用樹膠做了一個假人，黏黏的，立在田裡，還幫它戴了帽子。|The farmer had an idea. He made a man out of sticky tree gum, and stood him in the field, and gave him a hat.
a|happy|那天晚上兔子來了，看到有人，嚇了一跳。牠很有禮貌地說：「晚安！我可以拿一根辣椒嗎？」|That night the rabbit came, and got a fright, because somebody was there. "Good evening," he said, very politely. "May I have a chilli?"
a|idle|假人沒有回答。|The sticky man didn't answer.
q|兔子怎麼辦？|What did the rabbit do?
o|當作他說好，直接拿|Took that for a yes, and helped himself
a|happy|當作說好！這也很像牠會做的事。可是牠那天覺得，這個人很沒有禮貌。|Took it for a yes! That does sound like him. But that night, he thought the man was being rude.
a|surprised|牠大聲說：「我在跟你說話！」然後打了他一拳。啪，手黏住了。|"I'm talking to you!" he shouted, and he punched him. Splat. And there his paw stuck.
o|脫帽子，跟他鞠躬|Took off his hat, and bowed
a|happy|鞠躬！好有禮貌的兔子。可是牠沒有戴帽子，脾氣也沒有這麼好。|Bowed! What a well-mannered rabbit. But he hadn't got a hat, and he wasn't as nice as that.
a|surprised|牠大聲說：「我在跟你說話！」然後打了他一拳。啪，手黏住了。|"I'm talking to you!" he shouted, and he punched him. Splat. And there his paw stuck.
o|生氣了，打他一拳|Lost his temper, and punched him
a|surprised|打他一拳，對了！「我在跟你說話！」啪，手黏住了。|Punched him is right! "I'm talking to you!" Splat. And there his paw stuck.
q|end
r
a|happy|牠喊：「放開！」又打了一拳。啪。又踢了一腳。啪。最後牠整隻貼在假人身上，只剩耳朵會動。|"Let go!" he yelled, and punched him with the other. Splat. He kicked him. Splat. And in the end he was stuck all over, and only his ears could move.
@nadir
g|happy|哈哈哈哈！！黏住一隻手，正常人會停下來！牠決定用另外一隻！|Ha ha ha!! When one hand's stuck, most people would stop! He uses the other one!
g|nervous|……我想到我上次修椅子，也是這樣。最後是連椅子一起去上課的。|…That was me, last time I mended a chair. I had to wear it to class.
@ahd
g|happy|假人贏了。它什麼都沒有做。|The sticky man won. And he didn't do a thing.
g|idle|有的架，這樣打最好。|That's the best way to fight, sometimes.
@vellamo
g|happy|兔子跟一個假人吵架，而且吵輸了！！|He had an argument with a dummy, and he lost!!
g|idle|我跟一根柱子道過歉。天很黑，我撞到它。我說了好久。|I apologised to a post, once. It was dark, and I'd bumped into it. I went on for quite a while.
@mizan
g|happy|只剩耳朵會動。那個很好看。|Only his ears could move. I like that.
g|idle|月亮很圓，一個人，一隻兔子，黏在一起。遠遠看，像在跳舞。|A round moon, and a man, and a rabbit, all stuck together. From a long way off, it'd look like dancing.
@chandani
g|happy|哈哈哈！！耳朵！！耳朵還在動！！|Wakakaka!! His ears!! They're still going!!
g|happy|小黑有一次把頭卡在水桶裡！牠也很生氣！牠一直打水桶！|Blackie got his head stuck in a bucket, once! He was so cross! He kept on hitting it!
@shirin
g|happy|（寫）第一條：對方不說話的時候，不要一直加碼。|(writing) Number one. When the other side goes quiet, don't keep raising your offer.
g|happy|這個好重要！我要畫線！|That's a really important one! I'm going to underline it!

# 2
s|private-courtyard
a|idle|第二天早上，農夫高興極了。他把兔子放進網子裡，掛在院子，去燒一大鍋水。|In the morning the farmer was delighted. He put the rabbit in a net, and hung it up in the yard, and went to heat a big pot of water.
a|nervous|兔子在網子裡晃來晃去，聞到蔥的味道。牠知道今天的湯是誰了。|The rabbit swung there in his net. He could smell onions. He knew who the soup was going to be.
a|happy|這個時候，一隻瘦瘦的郊狼從門口經過，探頭進來：「你在那裡做什麼？」|And just then a skinny coyote was passing, and put his head round the gate. "What are you doing up there?" he said.
q|兔子怎麼說？|What did the rabbit say?
o|「救命！我要被煮了！」|"Help! They're going to cook me!"
a|idle|說實話！可是跟一隻肚子餓的郊狼說「我要被煮了」，牠大概會問：什麼時候開飯？|The truth! But if you say that to a hungry coyote, he'll only ask what time dinner is.
a|surprised|牠嘆了一口氣，說：「唉，他們要我娶農夫的女兒。我還這麼小，怎麼娶太太呢？」|He heaved a sigh. "They want me to marry the farmer's daughter," he said. "And I'm so small. How can I take a wife?"
o|「我在當盪鞦韆的老師」|"I teach the swings"
a|happy|盪鞦韆的老師！我好想讓牠真的這樣說。郊狼一定會報名。|I teach the swings! I do wish that he had. The coyote would have signed up at once.
a|surprised|牠嘆了一口氣，說：「唉，他們要我娶農夫的女兒。我還這麼小，怎麼娶太太呢？」|He heaved a sigh. "They want me to marry the farmer's daughter," he said. "And I'm so small. How can I take a wife?"
o|「他們硬要我娶新娘」|"They're making me get married"
a|surprised|娶新娘，對了！牠嘆了一口氣：「他們要我娶農夫的女兒。我這麼小，怎麼娶太太呢？」|Married is right! He heaved a sigh. "They want me to marry the farmer's daughter," he said. "And I'm so small. How can I take a wife?"
q|end
r
a|happy|郊狼問：「那鍋水呢？」兔子說：「煮巧克力啊。婚禮嘛。」郊狼的眼睛都亮了：「那我來！我來娶！」|"What's the pot for?" said the coyote. "Hot chocolate," said the rabbit. "It's a wedding." The coyote's eyes lit up. "I'll do it!" he said. "I'll marry her!"
a|happy|農夫回來，網子裡變成一隻郊狼，還梳了頭髮。他嚇得大叫，整隻丟進鍋子裡。|The farmer came back, and there in the net was a coyote, with his hair combed. He gave a yell, and threw him in the pot.
a|happy|還好水才剛剛溫。老故事裡是滾的，我把它放涼了。郊狼跳出來，濕答答地跑掉了。|Luckily, it was only just warm. In the old story it's boiling. I let it cool. Out jumped the coyote, and ran off, dripping.
@nadir
g|happy|他還梳了頭髮！！他是認真的！！|He'd combed his hair!! He really meant it!!
g|idle|其實他有問問題：「那鍋水呢？」問得很好。只是問完，馬上相信答案。|He did ask a question, to be fair. "What's the pot for?" It's a good one. He just believed the answer straight off.
@ahd
g|idle|天上掉下來的新娘，還有巧克力。|A bride out of nowhere, and hot chocolate, too.
g|happy|太好的事，要先看看鍋子。|When it's as good as that, take a look at the pot.
@vellamo
g|happy|「唉，我不想要，可是他們硬要給我」！！天啊，教科書！！|"Oh dear, I don't want it, but they will insist!!" Goodness, that's textbook!!
g|happy|賣東西最高的境界，就是裝作捨不得賣！|It's the highest art there is! You've got to look as if you can't bear to sell!
@mizan
g|idle|他想要的，不是新娘。是有人請他進去。|I don't think it was the bride that he wanted. Somebody was asking him in.
g|happy|不過頭髮梳得很好看，可惜濕了。|He'd done his hair so nicely, though. It's a pity that it got wet.
@chandani
g|surprised|他變成落湯狼了！！有沒有感冒！！|He's all wet!! Did he catch cold?!
g|happy|新娘有沒有給他毛巾？她如果看到他，一定會喜歡他！他有梳頭髮耶！|Did the bride give him a towel? If she'd seen him, I know she'd have liked him! He'd combed his hair!
@shirin
g|lovestruck|他聽到有婚禮就馬上說「我來」……這個郊狼，我可以……|He heard that there was a wedding, and said, "I'll do it" straight off… Oh, I do like this coyote…
g|happy|（寫）第二條：對方說「我不想要，給你好了」，快跑！|(writing) Number two. If they say, "I don't really want it, you have it," run!

# 3
s|forest
a|angry|郊狼氣壞了，沿著味道一路追，在一棵大樹底下找到了兔子。「我要把你吃掉！」|The coyote was furious. He followed the scent, and found the rabbit up a big tree. "I'm going to eat you!" he said.
a|happy|兔子坐在樹枝上，正在吃甜甜的果子，汁流到下巴。牠說：「吃我？我都是骨頭。你先吃這個，好甜喔。」|The rabbit was sitting on a branch, eating sweet fruit, with juice running down his chin. "Eat me?" he said. "I'm all bones. Try one of these first. They're lovely."
a|happy|牠丟了一顆下來。郊狼接住，咬一口。真的好甜！他忘記自己在生氣了。|He threw one down. The coyote caught it, and took a bite. It really was sweet! He forgot that he was angry.
a|idle|兔子說：「還要嗎？這次給你一顆大的。眼睛閉起來，嘴巴張開。」|"Want another?" said the rabbit. "I'll give you a big one this time. Shut your eyes, and open your mouth."
q|兔子丟了什麼下來？|What did the rabbit throw?
o|一顆硬硬的葫蘆|A hard gourd
a|surprised|葫蘆，對了！就是拿來做碗的那種，硬得像石頭。咚！郊狼坐在地上，看到好多星星。|A gourd is right! It's the kind that they make bowls from, as hard as a stone. Bonk! The coyote sat down, and saw a great many stars.
o|又一顆甜果子|Another sweet one
a|happy|又一顆甜的！那兔子就變成好兔子了。牠還沒有要變好。|Another sweet one! Then he'd have been a good rabbit. He wasn't ready for that.
a|surprised|是一顆葫蘆。拿來做碗的那種，硬得像石頭。咚！郊狼坐在地上，看到好多星星。|It was a gourd, the kind that they make bowls from, as hard as a stone. Bonk! The coyote sat down, and saw a great many stars.
o|牠自己跳下來|Himself
a|happy|自己跳下來，跳進嘴巴！那這個故事就說完了，我們可以吃點心了。|Himself, right into his mouth! Then that'd be the end of the story, and we could have our cake.
a|surprised|是一顆葫蘆。拿來做碗的那種，硬得像石頭。咚！郊狼坐在地上，看到好多星星。|It was a gourd, the kind that they make bowls from, as hard as a stone. Bonk! The coyote sat down, and saw a great many stars.
q|end
r
a|happy|等他醒過來，兔子已經不見了，旁邊留了一顆甜果子。那顆果子是我自己加的，我怕他肚子餓。|When he came round, the rabbit had gone. There was one sweet fruit beside him. I put that in. I was afraid that he'd be hungry.
a|idle|郊狼吃完那顆，摸摸頭，又生氣了。生氣的順序，每次都是先吃，再生氣。|The coyote ate it, and rubbed his head, and lost his temper all over again. That was always the order. First he ate, and then he got angry.
@nadir
g|surprised|第一顆是真的！！所以他才會信第二顆！！這是有設計的！！|The first one was real!! That's why he believed in the second!! It's been designed!!
g|happy|（摸摸頭）不過大白天看到星星，我有一點羨慕。|(rubbing his head) I'm a bit jealous, though. He got to see stars in broad daylight.
@ahd
g|idle|叫你閉眼睛的時候，不要閉。|When they tell you to shut your eyes, don't.
g|happy|……除非是認識的人。|…Unless you know them.
@vellamo
g|happy|先給一顆甜的！！試吃！！我也這樣！！|One sweet one first!! It's a free sample!! I do that, too!!
g|nervous|可是我後面給的也是甜的喔！我發誓！|But the rest of mine are sweet, too! I swear!
@mizan
g|happy|他張著嘴巴等。那個樣子很信任人。|He's waiting with his mouth open. It's a very trusting sort of face.
g|idle|樹上的人看下來，應該會有一點點不好意思。|If I'd been up in that tree, I think I'd have felt a little bit bad.
@chandani
g|sad|咚！！好痛！！我幫他呼呼！！|Bonk!! That hurts!! I'll kiss it better!!
g|happy|你留了果子給他！！你最好了！！|You left him a fruit!! You're the best!!
@shirin
g|happy|（寫）第三條：先給一點甜頭的，後面那顆最硬。|(writing) Number three. If the first one's sweet, watch out for the next.
g|idle|這個我們上課真的有教。可是沒有教「咚」。|We really did have that in class. They never told us about the bonk.

# 4
s|cave
a|happy|郊狼頭上腫了一個包，追到山邊。兔子聽到腳步聲，後面沒有洞，前面沒有草，只有一塊好大的石頭。|The coyote came to the foot of a mountain, with a lump on his head. The rabbit heard him coming. There wasn't a hole, and there wasn't any grass. There was only one enormous rock.
a|surprised|牠趕快站起來，兩隻手撐住石頭，全身都在發抖。「不要過來！！」|He jumped up, and put both paws against it, and shook all over. "Don't come any nearer!!" he said.
a|nervous|郊狼站住了：「怎、怎麼了？」|The coyote stood still. "Wh-what's the matter?" he said.
q|兔子說牠在做什麼？|What did the rabbit say he was doing?
o|「我在練力氣」|"I'm getting strong"
a|happy|練力氣！那郊狼只會在旁邊等牠練完。不夠可怕。|Getting strong! The coyote would only have waited till he'd finished. It isn't frightening enough.
a|surprised|牠說：「這塊石頭撐著天！我一放手，天就會掉下來，世界就完了！」|"This rock's holding up the sky!" he said. "If I let go, the sky'll come down, and that'll be the end of the world!"
o|「一放手，天會掉下來」|"If I let go, the sky will fall"
a|surprised|天會掉下來，對了！「這塊石頭撐著天！我一放手，世界就完了！」|The sky will fall is right! "This rock's holding it up!" he said. "If I let go, that'll be the end of the world!"
o|「石頭後面有寶藏」|"There's treasure behind it"
a|happy|寶藏！這招也不錯。可是郊狼不愛錢，他愛吃的，還有愛幫忙。|Treasure! That's not a bad one. But the coyote didn't care about money. He liked food, and he liked to help.
a|surprised|牠說：「這塊石頭撐著天！我一放手，天就會掉下來，世界就完了！」|"This rock's holding up the sky!" he said. "If I let go, the sky'll come down, and that'll be the end of the world!"
q|end
r
a|happy|郊狼嚇壞了，馬上衝過去一起撐。兔子說：「你力氣大，你先撐著，我去找木頭！」然後就跑了。|The coyote was horrified. He rushed over to help. "You're stronger," said the rabbit. "You hold it, and I'll go and find a log!" And off he went.
s|cave-dusk
a|happy|他撐到太陽下山，撐到手都麻了。最後實在撐不住，大喊：「對不起，大家！」閉上眼睛，往旁邊一跳。|He held it till the sun went down. He held it till his arms went numb. And when he couldn't hold it any longer, he shouted, "I'm sorry, everyone!" And he shut his eyes, and jumped clear.
a|idle|天還在。只有一隻蟋蟀在叫。|The sky was still there. There was only a cricket, chirping.
a|happy|我每次寫到「對不起，大家」，都會有一點喜歡他。|Whenever I get to "I'm sorry, everyone", I can't help liking him.
@nadir
g|happy|「對不起，大家」！！哈哈哈哈！！他以為他毀了世界！！|"I'm sorry, everyone!!" Ha ha ha!! He thinks he's ended the world!!
g|idle|可是他撐了一整天耶。為了全世界。他真的有做到，只是世界不需要。|But he held it up all day. For the whole world. He really did do it. It's only that the world didn't need him to.
@ahd
g|happy|這隻郊狼，我收回前面說的。|I take back what I said about this coyote.
g|idle|他本來是要去吃兔子的。聽到世界要完了，就忘記吃了。這樣的人不多。|He'd come to eat a rabbit. And when he heard that the world was ending, he forgot about it. There aren't many like that.
@vellamo
g|happy|「我去找木頭」！！哈哈哈哈！！我有一個合夥人也說要去找木頭！！三年了！！|"I'll go and find a log!!" Ha ha ha!! I had a partner who said that, too!! It's been three years!!
g|happy|我那根柱子，現在還在用肩膀頂著呢！|I'm still propping things up with my shoulder!
@mizan
g|happy|閉上眼睛，跳到旁邊。然後聽到蟋蟀。|He shut his eyes, and jumped. And then he heard a cricket.
g|idle|那隻蟋蟀，一定是他聽過最好聽的。|That must have been the loveliest cricket he'd ever heard.
@chandani
g|sad|他說對不起大家……他好乖喔……|He said sorry to everyone… He's so good…
g|happy|世界沒有垮！！因為他有撐！！我覺得是因為他有撐！！|The world didn't fall down!! It's because he held it up!! I think that it's because he held it up!!
@shirin
g|happy|（寫）第四條：說「只有你可以，拜託你一下，我馬上回來」的，不會回來。|(writing) Number four. If they say, "Only you can do it, I'll be right back," they won't.
g|nervous|……這個就是我們主管。每天。|…That's my manager. Every day.

# 5
s|shoreline-dusk
a|idle|晚上，月亮出來了，又圓又大。兔子坐在池塘邊喝水，後面有腳步聲。這次連樹都沒有。|That night the moon came up, big and round. The rabbit was having a drink at a pond when he heard footsteps behind him. And this time there wasn't even a tree.
a|happy|郊狼還沒有開口，兔子就轉過頭來，嘴巴在嚼，其實裡面什麼都沒有：「你來得正好！快來幫忙吃！」|Before the coyote could say a word the rabbit turned round, chewing. There was nothing in his mouth at all. "You're just in time!" he said. "Come and help me eat this!"
a|happy|牠指著水裡面：「你看，好大一塊起司！」|And he pointed into the water. "Look," he said. "It's an enormous cheese!"
q|水裡那塊圓圓的起司，是什麼？|What was that big round cheese?
o|一顆白色的石頭|A white stone
a|happy|白石頭！也有可能。可是這塊起司會發光，而且風一吹，它就皺皺的。|A white stone! It might have been. But this cheese was shining. And when the wind blew, it wrinkled.
a|surprised|是月亮的影子。郊狼抬頭就看得到真的那一個。可是他沒有抬頭，他的肚子在叫。|It was the moon's reflection. If he'd looked up, he'd have seen the real one. But he didn't look up. His tummy was rumbling.
o|別人掉的盤子|A plate that somebody had dropped
a|happy|盤子！那就更可惜了，有盤子，沒有起司。|A plate! That'd be sadder still. A plate, and no cheese.
a|surprised|是月亮的影子。郊狼抬頭就看得到真的那一個。可是他沒有抬頭，他的肚子在叫。|It was the moon's reflection. If he'd looked up, he'd have seen the real one. But he didn't look up. His tummy was rumbling.
o|月亮的影子|The moon's reflection
a|surprised|月亮的影子，對了！郊狼抬頭就看得到真的那一個。可是他沒有抬頭，他的肚子在叫。|The moon's reflection is right! If he'd looked up, he'd have seen the real one. But he didn't look up. His tummy was rumbling.
q|end
r
a|happy|兔子說：「上面都是水，要先喝掉，才吃得到。你嘴巴大，你先喝！」郊狼就開始喝。咕嚕，咕嚕，咕嚕。|"It's under the water," said the rabbit. "You've got to drink that first. Your mouth's bigger. You start!" So the coyote began to drink. Glug, glug, glug.
a|happy|他喝到肚子變成一顆球，水從耳朵流出來。起司還是一樣大。旁邊已經沒有兔子了。|He drank till he was as round as a ball, and there was water coming out of his ears. The cheese was as big as ever. And there wasn't any rabbit.
s|caravan-road-dusk
a|surprised|這次郊狼真的生氣了。他挺著肚子，晃啊晃，嘩啦嘩啦地追上山。兔子跑到山頂，前面沒有路了。|This time the coyote was really angry. Up the hill he came, slosh, slosh, slosh, with his great round belly. The rabbit ran to the very top. And there was nowhere left to go.
@nadir
g|happy|他肚子裡全部都是月亮的影子！！嘩啦嘩啦！！|He's full of moonlight!! Slosh, slosh!!
g|happy|其實他喝越多，水越淺，影子還是一樣大！這個很好的！影子不在水裡，在他眼睛裡！|And however much he drinks, it stays the same size! That's a really good one! It isn't in the water, it's in his eye!
@ahd
g|happy|（肩膀在抖）|(her shoulders shaking)
a|surprised|你在笑嗎？|Are you laughing?
g|happy|水從耳朵流出來。……不行，等一下。|There was water coming out of his ears. …No. Give me a moment.
@vellamo
g|happy|哈哈哈哈！！嘩啦嘩啦！！他追得上嗎！！他像一個水桶！！|Ha ha ha!! Slosh, slosh!! How's he ever going to catch him?! He's a bucket!!
g|idle|每次都有新招，五次耶，這隻兔子有才華。可惜沒有拿來賣地毯。|Five times, and it's never the same trick twice. That rabbit's got talent. It's a shame that he isn't in rugs.
@mizan
g|happy|他沒有抬頭。真的那一個，就在他頭上看。|He didn't look up. And the real one was right above him, watching.
g|idle|月亮大概也沒有看過有人想吃它。|I don't suppose that anybody had ever tried to eat it before.
@chandani
g|happy|哈哈哈！！變成一顆球！！嘩啦！！|Wakakaka!! He's a ball!! Slosh!!
g|happy|小黑喝太多水，走路也會有聲音！我要在旁邊等牠尿完！|When Blackie drinks too much, he makes that noise, too! I have to wait till he's had a wee!
@shirin
g|happy|（寫）第五條：叫你先付出一大堆，才看得到好處的……|(writing) Number five. If they want you to put in a great deal first, before you see any of it…
g|surprised|啊！！這是投資！！上個月真的有人來賣這種！！叫「月亮基金」！！|Oh!! It's an investment!! Somebody really did try to sell us one last month!! It was called the Moon Fund!!

# fork
a|happy|山頂上，風好大。兔子轉過身，郊狼一步一步走過來，嘩啦，嘩啦。|It was windy on top of the hill. The rabbit turned round. And one step at a time, the coyote came towards him. Slosh. Slosh.
a|happy|後來怎麼樣，有三種說法。你選。|There are three ways to go on from there. You choose.

# end moon
s|caravan-road-dusk
a|surprised|兔子往上一看。山頂上靠著一把梯子，好長好長，一直通到月亮上。誰放的，沒有人知道。|The rabbit looked up. There was a ladder leaning on top of the hill. It was very, very long, and it went all the way to the moon. Nobody knows who'd left it there.
a|happy|牠三步兩步爬上去。郊狼也想爬，可是他肚子太重了，梯子嘎吱嘎吱叫，他只好又下來。|He was up it in a flash. The coyote tried, too. But he was too full of water. The ladder creaked, and he had to climb down again.
s|sky-dusk
a|happy|兔子坐在月亮上，把梯子收起來，拍拍手。牠往下看，說：「這裡的起司是真的！」|The rabbit sat down on the moon, and pulled up the ladder, and dusted off his paws. He looked down. "The cheese up here's real!" he called.
s|caravan-road-dusk
a|happy|郊狼抬起頭。這是他第一次抬頭看月亮。圓圓的，亮亮的，上面有兩隻長耳朵。|And the coyote looked up. It was the first time that he'd ever really looked at the moon. It was round, and it was bright, and it had two long ears on it.
a|idle|從那天起，郊狼每天晚上都對著月亮叫。大家說，他是在罵兔子。|And ever since then, the coyote's howled at the moon every night. He's shouting at the rabbit, people say.
a|happy|最後那句是我自己加的：牠到了月亮上，還想再騙他一次。|I made up that last bit: there he is on the moon, and he still wants to fool him one more time.
@after
a|happy|不只墨西哥，好多地方的人都在月亮上看到兔子。中國的那一隻，在搗藥。|It isn't only in Mexico. People see a rabbit in the moon in all sorts of places. The one in China's pounding medicine.
a|idle|我有時候會想，上面那麼安靜，兔子要騙誰呢？|Sometimes I think, it's so quiet up there. Who's he got to lie to?
@nadir
g|surprised|梯子是誰放的？！這才是重點吧！！|Who left the ladder?! Surely that's the point!!
a|happy|書上真的沒有寫。|The book really doesn't say.
g|happy|有人比兔子先上去過！！而且忘記收梯子！！那個人還在上面嗎？！|Somebody got there before him!! And forgot to put the ladder away!! Is he still up there?!
a|surprised|……我現在也好想知道。|…Now I want to know, too.
g|happy|姊，我們家有沒有梯子？|Have we got a ladder, sis?
a|nervous|沒、沒有！有也不借你！|N-no! And if we had, you couldn't have it!
@ahd
g|idle|每天晚上叫。|He howls every night.
a|happy|大家說他在罵兔子。|He's shouting at the rabbit, people say.
g|idle|罵一個晚上就夠了。每天叫，不是在罵。|You'd only need one night for that. If it's every night, he isn't shouting at him.
a|surprised|那是在做什麼？|Then what's he doing?
g|idle|看他還在不在。|Checking that he's still there.
g|happy|兔子的耳朵都豎著。牠有在聽。|His ears are sticking up. He's listening.
@vellamo
g|happy|「這裡的起司是真的」！！哈哈哈哈！！都到月亮上了還要賣！！|"The cheese up here's real!!" Ha ha ha!! He's on the moon, and he's still selling!!
a|happy|職業病。|He can't help it.
g|happy|不過牠這次虧了！上面沒有客人！只有一個，還在下面！|But he's made a bad bargain this time! There aren't any customers up there! There's only one, and he's down here!
g|idle|最好的客人不是最有錢的，是你說什麼他都會笑，會生氣，會追上來的那一個。|Your best customer isn't the richest. It's the one who laughs at what you say, and gets cross, and comes running after you.
a|idle|郊狼每一次都有來。|The coyote came every time.
g|happy|對！所以兔子每天晚上，也在看他有沒有來！|He did! So every night, the rabbit's looking to see if he's come!
@mizan
g|happy|他抬頭了。|He looked up.
a|happy|嗯，第一次。|Mm. For the first time.
g|idle|前面他都在看水裡的，看樹上的，看鍋子裡的。都是別人叫他看的。|Before that he'd looked in the pond, and in the tree, and in the pot. It was always because somebody told him to.
g|idle|這次是他自己看的。然後他就不想把頭低下來了。|This time he did it by himself. And after that, he didn't want to look down again.
a|idle|所以他叫，不是生氣？|So when he howls, he isn't angry?
g|happy|我覺得是「哇」。只是郊狼的「哇」，比較長。|I think it's "wow". It's only that a coyote's wow is rather long.
@chandani
g|happy|兔子住在月亮上了！！那我今天晚上要跟牠揮手！！|He lives on the moon!! I'm going to wave to him tonight!!
a|happy|牠會看到的。|He'll see you.
g|idle|可是牠自己一隻，郊狼也自己一隻。牠們都一隻。|But he's all by himself. And the coyote's all by himself. They've both got nobody.
a|idle|嗯。|Mm.
g|happy|我要叫郊狼來棚子！我們一起對月亮叫！小黑也會叫！兔子聽到，就會把梯子放下來了！|I'm going to ask the coyote to my shed! We'll all howl at the moon! Blackie can, too! And when the rabbit hears, he'll let down the ladder!
a|happy|隔壁的人會來敲門。|Your neighbours will be round.
@shirin
g|happy|（寫）第六條：確認對方有沒有梯子。|(writing) Number six. Make sure that he hasn't got a ladder.
a|happy|這條很重要。|That's an important one.
g|happy|我們上個月那個賣「月亮基金」的，真的跑去很遠的地方了！也有人每天去他家門口叫！|The one with the Moon Fund really has gone a long way off! And there's somebody who goes and howls outside his house every day, too!
a|nervous|是、是誰？|Wh-who?
g|happy|我們主管！他買了三份！|My manager! He'd bought three!
a|surprised|……難怪他把你的筆記貼起來。|…So that's why he liked your notes.

# end turn
s|caravan-road-dusk
a|idle|山頂上有一個小洞。兔子咻一下鑽進去，只露出一點點鼻子。郊狼太圓了，進不去。|There was a small hole at the top of the hill. In shot the rabbit, till only the tip of his nose showed. The coyote was much too round to follow.
a|idle|他坐在洞口，想了好久。然後他站起來，用背頂住洞口上面的石頭，開始發抖。|He sat down outside, and thought for a long while. And then he got up, and set his back against the rock above the hole. And he began to shake.
a|surprised|他大喊：「不要出來！！天要掉下來了！！我、我快撐不住了！！」|"Don't come out!!" he shouted. "The sky's falling!! I c-can't hold it much longer!!"
a|happy|兔子在裡面笑：「那是我想出來的耶。」可是外面一直抖，石頭上的沙子，一直掉下來。|"I made that one up," laughed the rabbit. But outside, the shaking went on. And little bits of grit kept falling from the rock.
a|nervous|兔子不笑了。牠小聲問：「……是真的嗎？」郊狼說：「你不要管我！你在裡面好好的就好！」|The rabbit stopped laughing. "…Is it true?" he said, in a small voice. "Never mind me!" said the coyote. "You just stay safe in there!"
s|farmland
a|happy|兔子在洞裡待了三天三夜，一動都不敢動。郊狼早就走了，他在農夫的田裡，一根一根慢慢吃辣椒。|The rabbit stayed in that hole for three days and three nights, and didn't dare to move. The coyote had left long ago. He was sitting in the farmer's field, eating chillies, slowly, one by one.
@after
a|happy|有的地方真的是郊狼贏，不過每個地方贏法不一樣。這一招是我自己想的。|In some places the coyote really does win. They tell it in different ways. This trick's my own.
a|happy|吃辣椒的時候，他戴著假人的帽子。|He wore the sticky man's hat while he ate.
@nadir
g|happy|哈哈哈哈！！兔子被自己的謊話騙了！！|Ha ha ha!! He fell for his own lie!!
g|idle|最厲害的是那句「你不要管我」！！兔子每次都說「你來幫忙」，郊狼說的是「你不用幫」！|The best bit's "Never mind me"!! The rabbit always says, "Come and help." The coyote said, "You needn't"!
a|surprised|……你聽得好仔細。|…You were listening very carefully.
g|happy|因為這樣才像真的！他根本不用學騙人，他只要學他自己！|That's what makes it sound real! He didn't have to learn how to lie! He only had to be himself!
g|nervous|不過撐書架的那個同學如果也學會這招，我就完了。|If the boy with the bookcase ever works that out, though, I'm finished.
a|happy|你先去跟他說對不起。|You'd better go and say sorry to him.
@ahd
g|happy|他學得很慢。學會了。|He's a slow learner. But he learned.
a|happy|用了五次才會。|It took him five goes.
g|idle|嗯。而且他沒有吃兔子。他去吃辣椒。|Mm. And he didn't eat the rabbit. He went and had chillies.
a|idle|對耶。他明明可以在洞口等。|That's true. He could have waited outside.
g|idle|他要的不是吃牠。是要牠知道，在裡面等是什麼感覺。|He didn't want to eat him. He wanted him to know what it's like, standing there, waiting.
g|happy|三天。剛好。|Three days. That's about right.
@vellamo
g|happy|郊狼！！我看錯你了！！你才是大師！！|Coyote!! I misjudged you!! You're the real master!!
a|happy|他還演到有沙子掉下來。|He even had grit falling.
g|happy|細節！！細節就是一切！！|Details!! It's all in the details!!
g|idle|而且他平常都說真的，所以他說一次假的，誰都會信。兔子一輩子都沒有這種本錢。|And he always tells the truth. So the one time that he doesn't, anybody would believe him. The rabbit's never had that sort of capital.
g|happy|我也要存！從今天開始，我說一年實話，然後騙一次大的！|I'm going to start saving up! I'll tell the truth for a whole year, and then I'll tell one enormous lie!
a|nervous|你剛剛已經告訴我了。|You've just told me about it.
@mizan
g|happy|戴著帽子，坐在田中間，慢慢吃。|He's sitting in the field with a hat on, eating slowly.
a|happy|我也很喜歡那一張。|I like that one, too.
g|idle|跟第一段兔子的位子一樣。同一個月亮，同一排辣椒。|It's just where the rabbit was, in the first part. It's the same moon, and the same row.
g|happy|他們其實喜歡一樣的東西。|They like the same things, really.
a|surprised|……如果早一點發現，就不用追了。|…If they'd found that out sooner, nobody would have had to run.
g|idle|嗯。可是就沒有故事了。|Mm. But then there wouldn't be a story.
@chandani
g|surprised|三天三夜！！兔子有沒有東西吃！！|Three days and three nights!! Did he have anything to eat?!
a|nervous|洞、洞裡有草根。|There were r-roots in there.
g|happy|那就好！哈哈哈！郊狼好聰明！我就知道！|That's all right, then! Wakakaka! The coyote's clever! I knew it!
g|idle|郊狼回去的時候，有沒有帶一根辣椒給牠？|Did he take him a chilli, when he went back?
a|happy|……有。放在洞口。|…He did. He left it by the hole.
g|happy|那牠們現在是朋友了！我聽完了！我告訴你了！|Then they're friends now! I've heard it all! So now I'm telling you!
@shirin
g|happy|好耶！！受害人反擊！！我站起來鼓掌！！|Hooray!! The victim strikes back!! I'm on my feet!!
a|happy|你站起來了。|So you are.
g|happy|（寫）第六條：騙人的人最好騙，因為他知道這招有用！|(writing) Number six. Liars are the easiest to fool. They know that it works!
g|idle|而且郊狼那句「你在裡面好好的就好」……我居然有一點感動……|And when the coyote said, "You just stay safe in there…" I was actually rather touched…
a|happy|那是假的喔。|It wasn't true, you know.
g|sad|我知道！！我第六條寫完就忘了！！|I do know!! I'd only just written it down!!

# end knew
s|caravan-road-dusk
a|idle|兔子閉上眼睛。牠想不出新的了。牠說：「好吧，你吃吧。我沒有了。」|The rabbit shut his eyes. He couldn't think of another one. "All right," he said. "Eat me. I've run out."
a|surprised|郊狼坐下來，嘩啦一聲。他說：「沒有了？一個都沒有了？」聽起來有一點失望。|The coyote sat down, with a slosh. "Run out?" he said. "Haven't you got even one?" He sounded rather disappointed.
a|surprised|兔子睜開一隻眼睛：「你為什麼每次都相信我？」|The rabbit opened one eye. "Why do you always believe me?" he said.
a|idle|郊狼看著月亮，說：「鍋子是燒水的，我知道。石頭不會撐天，我也知道。月亮在上面，我看得到。」|The coyote looked up at the moon. "I know what a pot's for," he said. "I know that rocks don't hold up the sky. And I can see that the moon's up there."
a|idle|「可是平常大家看到我，都是大叫，然後跑掉。只有你會停下來，跟我說話。」|"But when people see me, they scream, and run away. You're the only one who ever stops to talk."
a|happy|兔子的耳朵豎起來，又垂下去。過了好一會兒，牠說：「……你有沒有聽過，天上其實有一條河？」|The rabbit's ears went up, and then they drooped. He was quiet for a good while. "…Did you know," he said, "that there's a river up in the sky?"
a|happy|郊狼躺下來，肚子嘩啦一聲，說：「真的嗎？你說說看。」|The coyote lay down, slosh, on his back. "Is there really?" he said. "Tell me."
@after
a|happy|這個結尾，整個都是我自己想的。書裡面，郊狼就是真的很好騙。|I made up this whole ending. In the book, the coyote's just very easily fooled.
a|idle|可是我想，相信別人說的故事，跟被騙，中間有一點點不一樣。|But I think that there's a small difference between being fooled, and letting somebody tell you a story.
@nadir
g|surprised|他知道？！全部都知道？！那他還撐了一整天？！|He knew?! All of it?! And he still held up that rock all day?!
a|happy|嗯。|Mm.
g|idle|……我小時候，你說地毯旁邊都是河，掉下去會濕掉。我知道是地毯。|…When I was little you told me that there were rivers all round the rug, and I'd get wet if I fell in. I knew that it was a rug.
a|surprised|你、你知道？|Y-you knew?
g|happy|當然知道！可是我那天晚上，還是跳過去的！|Of course I did! But I still jumped over it that night!
g|happy|所以郊狼不是笨！他是在聽故事！|So the coyote isn't stupid! He's listening to a story!
@ahd
g|idle|「只有你會停下來，跟我說話。」|"You're the only one who ever stops to talk."
a|idle|嗯。|Mm.
g|idle|我一開始說，要問郊狼。現在問到了。|I said I'd want a word with the coyote. Well, now I've had it.
g|happy|他沒有被騙。他是在付錢。一次一個包，買一段話。|He wasn't being fooled. He was paying. One lump on the head for every conversation.
a|sad|好貴。|That's expensive.
g|happy|嗯。後來不用付了。兔子坐下來了。|Mm. But he doesn't have to any more. The rabbit's sat down.
@vellamo
g|sad|……哎呀。我本來笑得好好的。|…Oh, dear. And I was having such a good laugh.
a|happy|對不起。|I'm sorry.
g|idle|我有一個客人，每年都來，每年都買我最貴的那條地毯，然後說：「你又騙我了。」明年又來。|There's a customer of mine who comes every year. He buys my dearest rug, and he says, "You've swindled me again." And the next year, he's back.
g|idle|他一個人住。家裡大概有十四條地毯。|He lives by himself. He must have about fourteen rugs.
a|surprised|……他知道。|…He knows.
g|happy|他知道！我也知道他知道！明年我要算他便宜，然後坐久一點！|He does! And I know that he does! Next year I'm going to give him a good price, and stay a bit longer!
@mizan
g|happy|他說他看得到月亮在上面。|He said that he could see the moon was up there.
a|happy|嗯，他一直都看得到。|Mm. He could all along.
g|idle|所以他低頭看水裡的，是因為兔子在看水裡的。|So he only looked down at the one in the water because the rabbit was looking at it.
g|idle|有時候我也這樣。你說有一條船，我就看到一條船。桌子還是桌子。|I do that, too. You say that there's a boat, and I see a boat. And the table's still a table.
a|surprised|……謝謝你都有看到。|…Thank you for seeing them.
g|happy|不客氣。天上那條河呢？你說說看。|You're welcome. What about that river in the sky? Tell me.
@chandani
g|happy|牠們是朋友！！我就知道！！從第二段就知道了！！|They're friends!! I knew it!! I've known since the second part!!
a|happy|你怎麼看出來的？|How could you tell?
g|happy|因為兔子每次都跑得不遠啊！牠跑得很快耶！真的要跑，早就不見了！|Because the rabbit never went very far! He's really fast! If he'd wanted to get away, he'd have been gone!
a|surprised|……我寫的人都沒有發現。|…I wrote it, and I never noticed that.
g|happy|小黑也是這樣！跑一點點，然後回頭看我有沒有來！|Blackie does it, too! He runs a little way, and then he looks back, to see if I'm coming!
a|happy|那郊狼下次可以走慢一點。兔子會等他。|Then the coyote can take his time. The rabbit will wait.
@shirin
g|sad|我的筆記……我前面寫了五條怎麼抓騙子……|My notes… I wrote down five ways to catch a liar…
a|happy|還是很有用啊。|They're still very useful.
g|idle|（在最下面寫）第六條：有的人來，不是要錢，是要人跟他說話。給他一杯茶。|(writing at the bottom) Number six. Some of them haven't come for the money. They want somebody to talk to. Give them a cup of tea.
a|surprised|這條你會貼在櫃臺後面嗎？|Are you going to pin that one up behind the counter?
g|happy|會！貼最上面！主管不准我也要貼！|I am! Right at the top! Even if my manager won't let me!
g|happy|……不過「月亮基金」那個還是要抓！那個是真的要錢！|…I'm still going after the one with the Moon Fund, though! He really was after the money!
`
});
