/* 〈六間屋子〉 接力故事(relay):雙胞胎兄弟在地底下闖六間屋子,一段請一位朋友幫忙想辦法。
   寫法見 docs/故事寫作規範.md「接力故事」,寫完跑 node tools/check_story.js
   藏的問題:他們到底為什麼要來?線索:1 牆角兩支燒完的火把／2 死神說溜嘴／3 弟弟問「他們那時候有火嗎」／4 哥哥先看過每根骨頭／
   5 畫地圖畫到球場就停／6 弟弟在球場跪下來。前面都不要說破,veil 也不能提到他們的爸爸。
   第 5 段原書只說「沒有燒到」,三個選項都對,結局用 k|5 播出來。血腥的情節都改輕了。 */
TEA.stories.push({
  id: 'six-houses', relay: true,
  heading: '闖過的屋子（{a}／{b}）|Houses survived ({a} of {b})',
  title: '六間屋子|The Six Houses',
  blurb: '一對雙胞胎被叫到地底下，跟死神比賽。每天晚上，他們要在一間可怕的屋子裡過夜。黑的，利的，冷的，有牙齒的，會燒的，會飛的。|Twin brothers are called down under the earth, to play against the lords of death. Every night they must sleep in a terrible house. One\'s dark, one\'s sharp, one\'s cold, one\'s got teeth, one burns, and one flies.',
  region: 'america', place: '瓜地馬拉|Guatemala',
  veil: {
    origin: '出自馬雅基切人的古書《波波爾．烏》。基切人住在現在的瓜地馬拉，十六世紀時，他們用字母把祖先的故事寫了下來，後來由一位神父抄寫，才留到今天。|From the Popol Vuh, the old book of the K\'iche\' Maya, who live in what\'s now Guatemala. In the sixteenth century they wrote down the stories of their ancestors in the alphabet. A priest copied it out later, and that\'s how it has come down to us.',
    history: '書裡的雙胞胎兄弟叫烏納普和斯巴蘭克，最會打球，也最會想辦法。屋子的順序和過關的方法都照書上寫的，比較可怕的地方，Ariadne 說得輕一點。他們為什麼要去那裡，要等有人聽完結局，才會寫在這裡。|The twins in the book are called Hunahpu and Xbalanque. They\'re very good at ball games, and even better at finding a way out. The houses, and how they got through them, are as the book has them. Ariadne has softened the frightening parts. Why they went there will be written here once somebody has heard the ending.'
  },
  origin: '出自馬雅基切人的古書《波波爾．烏》。基切人住在現在的瓜地馬拉，十六世紀時，他們用字母把祖先的故事寫了下來，後來由一位神父抄寫，才留到今天。|From the Popol Vuh, the old book of the K\'iche\' Maya, who live in what\'s now Guatemala. In the sixteenth century they wrote down the stories of their ancestors in the alphabet. A priest copied it out later, and that\'s how it has come down to us.',
  history: '雙胞胎的爸爸和伯伯以前也被叫去地底下，第一間屋子就沒有過關，再也沒有回來。書的最後，兄弟倆去找爸爸說話，然後升上天空，變成太陽和月亮。沿路的小線索，還有問死神名字的那一段，是 Ariadne 加的。|The twins\' father and uncle had been called below, too. They failed in the very first house, and never came home. At the end of the book the brothers go and speak to their father, and then rise into the sky as the sun and the moon. The little clues on the way are Ariadne\'s, and so is the part where they ask the lords for his name.',
  parts: ['黑屋子', '刀屋子', '冷屋子', '豹屋子', '火屋子', '蝙蝠屋子'],
  chapters: [
    { guest: 'vellamo', title: '黑的屋子|The Dark House', clue: '火把要亮一整晚，又不可以燒掉。牆角還有兩支別人燒完的火把。|A torch had to shine all night, and not burn down. In the corner were two that somebody else had burned out.' },
    { guest: 'ahd', title: '刀的屋子|The House of Knives', clue: '滿屋子的刀都停下來了。死神提到「上次那兩個」。|A houseful of knives went still. The lords of death spoke of "the last two".' },
    { guest: 'nadir', title: '冷的屋子|The Cold House', clue: '老松木燒了一整晚。弟弟問了一句話，哥哥沒有回答。|Old pine burned all night. The younger brother asked something, and the elder didn\'t answer.' },
    { guest: 'chandani', title: '豹的屋子|The House of Jaguars', clue: '他們把骨頭分給豹。哥哥每一根都先看過。|They shared out bones to the jaguars. The elder brother looked at every one first.' },
    { guest: 'mizan', title: '火的屋子|The House of Fire', clue: '火沒有燒到他們。兩兄弟在地上畫地圖，畫到球場就停了。|The fire didn\'t burn them. They drew a map on the floor, and stopped when they came to the ball court.' },
    { guest: 'shirin', title: '蝙蝠的屋子|The House of Bats', clue: '哥哥的頭掉了，又找回來了。球賽結束，弟弟在球場的角落跪了下來。|The elder brother lost his head, and got it back. After the game, the younger knelt in a corner of the court.' }
  ],
  endings: [
    { id: 'dawn', title: '天亮了|Daybreak', hint: '六間屋子都過完了。他們要說出真正的理由。|They\'ve come through all six. Now they\'ll say why they really came.', source: '基切人的《波波爾．烏》，中間加了 Ariadne 的線索|the Popol Vuh of the K\'iche\', with Ariadne\'s clues' }
  ],
  script: `
# 1
a|happy|今天這個故事有六關。第一關需要一個很會做道具的人。|There are six tests in today's story. The first needs somebody who's good with props.
g|happy|道具！找對人了！要我做什麼？皇冠？假鬍子？|Props! You've come to the right place! What do you need? A crown? A false beard?
a|idle|你先聽。等一下兩兄弟卡住的時候，你幫他們想。|Listen first. When the two brothers get stuck, you can help them.
s|palace-court
a|idle|從前有一對雙胞胎，哥哥叫烏納普，弟弟叫斯巴蘭克。他們最喜歡打球。|Once there were twin brothers. The elder was Hunahpu, and the younger was Xbalanque. They loved to play ball.
a|happy|那裡的球是橡膠做的，好重，要用屁股撞。|The ball's made of rubber, there. It's very heavy, and you have to hit it with your hip.
g|surprised|屁股？！|Your hip?!
a|happy|嗯。咚，咚，咚。他們天天打，地都在震。|Mm. Thump, thump, thump. They played every day, and the ground shook.
s|cave-dusk
a|nervous|地底下住著死神，有好幾位。他們被吵得受不了，就派貓頭鷹送信來。|The lords of death live under the ground. They couldn't stand the noise, and they sent up owls with a message.
a|nervous|信上說：「這麼會打球，那就下來跟我們比。」|"If you're so good at ball," it said, "come down here and play us."
g|happy|樓下鄰居來抗議了！只是樓下住的是死神！|It's the downstairs neighbours, complaining! Only the neighbours are the lords of death!
a|idle|兄弟倆看了信，馬上就答應了。一點都沒有猶豫。|The brothers read it, and said yes at once. They didn't stop to think.
g|idle|咦，這麼快？有人叫我去死神家，我至少會先吃完飯。|What, just like that? If anyone invited me to Death's house, I'd at least finish my dinner.
a|idle|他們走過好深的樓梯，過了好幾條河，走到死神的大廳。|They went down a long, steep stair, and over a great many rivers, and came to the lords' hall.
s|palace-hall-dusk
a|happy|死神說：「比賽以前，先住一晚。你們的房間在那裡。」|"Before we play," said the lords, "stay the night. Your room's over there."
a|nervous|那是一間黑的屋子。什麼都看不見。死神給他們一支火把。|It was a dark house. You couldn't see a thing. The lords gave them one torch.
a|nervous|死神說：「它要亮一整晚。可是明天早上還給我們的時候，不可以變短。」|"It's got to shine all night," they said. "But when you give it back in the morning, it mustn't be any shorter."
g|surprised|點了就會燒掉，不點就不會亮！這是坑人的合約！|If you light it, it burns, and if you don't, it won't shine! That contract's a swindle!
a|happy|對。所以你要幫他們想。|It is. That's why you've got to help them.
q|火把要怎麼亮一整晚，又不會變短？|How can a torch shine all night, and not get any shorter?
o|做一個假的火|Make a fake flame
a|surprised|假的火，對了！他們拿紅鸚鵡的羽毛綁在火把上，紅紅的，還會飄。|A fake flame is right! They tied red macaw feathers to the torch. They're red, and they flutter.
a|happy|再抓幾隻螢火蟲，放在羽毛上面。遠遠看，就跟著火一樣。|Then they caught some fireflies, and set them on the feathers. From far off, it looked just like fire.
o|一下子點，一下子吹掉|Keep lighting it, and blowing it out
a|happy|點一下，吹一下！好累喔。而且門外有人整晚盯著看。|Light it, and blow it out! That's exhausting. And there was somebody watching from the door all night.
a|surprised|他們做了一個假的火：把紅鸚鵡的羽毛綁在火把上，再放上螢火蟲。|They made a fake flame. They tied red macaw feathers to the torch, and put fireflies on them.
o|去買一支一樣的|Go and buy another one
a|happy|買一支一樣的！好像做生意的人會想的。可是地底下沒有店。|Buy another! That's what a trader would say. But there aren't any shops down there.
a|surprised|他們做了一個假的火：把紅鸚鵡的羽毛綁在火把上，再放上螢火蟲。|They made a fake flame. They tied red macaw feathers to the torch, and put fireflies on them.
q|end
r
g|happy|天才！！舞台上的火都是這樣做的！紅布下面放一盞燈！|Geniuses!! That's how we do fire on stage! A lamp under a red cloth!
a|happy|守門的人看了一整晚，都說：「它在燒！」|The guards watched it all night. "It's burning!" they said.
a|surprised|早上，兄弟倆把火把還回去，一點都沒有變短。死神的臉都歪了。|In the morning the brothers gave back the torch. It wasn't a bit shorter. The lords' faces fell.
g|happy|第一關，過了！演得好！服裝好！燈光一百分！|That's the first one done! Good acting! Good costume! A hundred for the lighting!
s|cave-dusk
a|idle|還有一件小事。天快亮的時候，弟弟在牆角看到兩樣東西。|There's one more little thing. Just before dawn, the younger brother saw something in the corner.
a|idle|是兩支火把，舊舊的，已經燒到底了。|There were two torches. They were old ones, and they'd burned right down.
g|surprised|有人來過？而且沒有過關？|Somebody had been there before? And they hadn't passed?
a|sad|弟弟把它們撿起來，擦了擦灰，放回去。他沒有說話。|He picked them up, and wiped off the dust, and put them back. He didn't say a word.
g|idle|……這個道具，不是隨便擺的吧。|…You didn't leave that prop lying there by accident, did you.
s|home
a|happy|你先幫我記著。第二間屋子，我想問 Ahd。|Keep it in mind for me. I want to ask Ahd about the second house.
g|happy|Ahd？那一定跟刀有關！|Ahd? Then it's got to be knives!

# 2
a|idle|有一間屋子，裡面全部都是刀。我想聽聽你的意見。|There's a house that's full of knives. I'd like your opinion.
g|idle|誰拿著？|Who's holding them?
a|nervous|沒有人拿。它們自己動。|Nobody. They move by themselves.
g|headache|……那很難。你說。|…That's difficult. Go on.
s|palace-hall-dusk
a|idle|有一對雙胞胎，被叫到地底下，要跟死神比賽打球。比賽以前，每晚要住一間屋子。|Twin brothers have been called under the earth, to play ball against the lords of death. Every night they've got to sleep in a different house.
a|happy|第一間是黑屋子。他們用紅羽毛和螢火蟲，做了一支假火把，過關了。|The first was the Dark House. They made a false torch, with red feathers and fireflies, and got through.
g|happy|聰明。沒有騙到不該騙的人。|That's clever. And they only fooled the people who deserved it.
a|nervous|死神好生氣。有一位小聲說：「上次那兩個，第一晚就輸了。」|The lords were furious. "The last two lost on the very first night," one of them muttered.
g|idle|上次那兩個？|The last two?
a|idle|旁邊的馬上踩他的腳，叫他不要說。|The one beside him trod on his foot to make him stop.
g|idle|嗯。我記住了。|Mm. I'll remember that.
s|cave-dusk
a|nervous|第二間屋子的門關上了。裡面全部都是黑色的石頭刀，一直轉，一直磨。唰，唰，唰。|The door of the second house shut behind them. It was full of black stone knives, turning, and grinding. Swish, swish, swish.
a|nervous|你站在門口。你會怎麼做？|You're standing at the door. What would you do?
g|idle|不動。|Stay still.
a|surprised|不動？|Stay still?
g|idle|刀在找會動的東西。我不動，它們就會慢下來。|They're looking for something that moves. If I don't move, they'll slow down.
g|idle|然後我會跟它們說話。小聲說。|Then I'd talk to them. Quietly.
a|surprised|……書上就是這樣寫的！|…That's just what it says in the book!
g|surprised|真的？|Really?
a|happy|兄弟倆沒有拔刀。哥哥說：「以後，動物的肉都給你們切。人就不要了。」|The brothers didn't draw a weapon. "From now on," said the elder, "you can have all the meat to cut. But not people."
a|idle|刀想了想，一把一把垂下來，全部不動了。|The knives thought it over. One by one they drooped, and then they were all still.
g|happy|好。刀本來就應該切菜。|Good. That's what they ought to be for.
a|nervous|可是死神還有第二招。死神在門外喊：「明天早上，給我們四碗花！」|But the lords had another trick. "Bring us four bowls of flowers in the morning!" they shouted through the door.
a|nervous|屋子裡只有刀。門是鎖的，外面的花園也有人守著。|There was nothing in the house but knives. The door was locked. And the garden outside was guarded.
q|花要從哪裡來？|Where will the flowers come from?
o|用刀刻四碗石頭花|Carve four bowls of stone flowers
a|happy|石頭花！刀子們一定很願意幫忙。可是死神會說：「這不香。」|Stone flowers! I'm sure the knives would have helped. But the lords would say, "They don't smell."
a|surprised|他們請了螞蟻。螞蟻從門縫爬出去，把死神自己花園的花，一瓣一瓣搬進來。|They asked the ants. Out they went, under the door. And petal by petal they carried in the flowers from the lords' own garden.
o|請小小的朋友去拿|Ask some very small friends
a|surprised|小小的朋友，對了！他們請了螞蟻，從門縫爬出去。|Very small friends is right! They asked the ants, who went out under the door.
a|happy|螞蟻把死神自己花園的花，一瓣一瓣搬進來。守衛還在那裡唱歌，都沒有發現。|Petal by petal they carried in the flowers from the lords' own garden. The guards were singing, and never noticed.
o|叫刀去把門砍開|Have the knives cut down the door
a|happy|砍門！這樣就出得去了。可是出去，就算輸了。|Cut down the door! They'd get out. But if they got out, they'd have lost.
a|surprised|他們請了螞蟻。螞蟻從門縫爬出去，把死神自己花園的花，一瓣一瓣搬進來。|They asked the ants. Out they went, under the door. And petal by petal they carried in the flowers from the lords' own garden.
q|end
r
g|happy|拿他們自己的花，還給他們。|They gave them back their own flowers.
g|idle|這樣不算偷。他們自己要的。|That isn't stealing. They asked for them.
s|palace-hall-dusk
a|happy|早上，四碗花放在桌上。死神看了看花，又看了看自己光光的花園。|In the morning there were four bowls of flowers on the table. The lords looked at them, and then at their own bare garden.
a|idle|死神氣到說不出話。他們指著下一間屋子。|They were too angry to speak. They just pointed to the next house.
g|idle|我有一個問題。|I've got a question.
a|idle|嗯？|Mm?
g|idle|他們那麼會想辦法。死神叫他們來，他們可以不來。|They're so good at finding a way out. When they were sent for, they could've found a way not to go.
a|surprised|……|…
g|idle|他們是自己想來的。|They wanted to come.
s|home
a|nervous|……你先不要跟別人說。第三間屋子，換 Nadir。|…Don't tell anyone yet. It's Nadir's turn for the third.
g|happy|好。叫他多穿一件。你剛才一直在搓手。|All right. Tell him to put on something warm. You keep rubbing your hands.

# 3
g|nervous|Ahd 叫我多穿一件。我穿了三件。今天會冷嗎？|Ahd told me to put on something warm. I've got three things on. Is it going to be cold?
a|happy|好冷。所以要請你幫忙，你最懂這個。|Very cold. That's why I need you. You know all about this.
g|happy|好！冷的定義是：熱跑掉了！|All right! Definition of cold: the heat's got away!
s|palace-hall-dusk
a|idle|有一對雙胞胎，在地底下跟死神比賽。他們每晚要住一間可怕的屋子。|There are twin brothers under the earth, playing against the lords of death. Every night they've got to sleep in a terrible house.
a|idle|他們過了黑屋子，也過了刀屋子。今天是第三間。|They've come through the Dark House, and the House of Knives. Tonight's the third.
s|cave-dusk
b|wind
a|nervous|門一打開，風就吹出來了。裡面都是冰，還在下冰雹。|They opened the door, and out came the wind. It was all ice inside, and it was hailing.
g|surprised|室內下冰雹？！雲在哪裡？！|Hail, indoors?! Where's the cloud?!
a|happy|書上沒有寫雲。|The book doesn't mention a cloud.
a|nervous|弟弟的牙齒一直響。喀喀喀喀。哥哥的眉毛都白了。|The younger one's teeth were chattering. The elder one's eyebrows had gone white.
g|nervous|喀喀喀……你不要學得那麼像，我也開始冷了。|Ch-ch-ch… Don't do it so well. Now I'm getting cold, too.
a|idle|死神在外面等。他們想，明天早上打開門，就會看到兩根冰柱。|The lords were waiting outside. In the morning, they thought, we'll open the door, and find two icicles.
a|idle|兄弟倆看了看四周。角落裡有冰，有石頭，還有幾塊好舊的木頭。|The brothers looked round. In the corners there was ice, and stone, and some very old bits of wood.
q|要怎麼撐到早上？|How will they last till morning?
o|一直跑，一直跳|Keep running and jumping
a|happy|一直跑！跑一個小時會好熱。跑到半夜，就會好累，然後更冷。|Keep running! You'd be hot for an hour. By midnight you'd be tired out, and then you'd be even colder.
a|surprised|他們撿了角落的舊松木來燒。松木有油，濕濕的也燒得起來。|They gathered up the old pine from the corners, and burned it. Pine's got resin in it. It'll burn even when it's damp.
o|用冰蓋一間小屋子|Build a little house of ice
a|surprised|冰屋子！聽說好北邊真的有人這樣住。你怎麼會知道？|A house of ice! They say that people really do live like that, in the far north. How did you know?
a|happy|這對兄弟用的是舊松木。松木有油，濕濕的也燒得起來。|These two used the old pine. It's got resin in it, so it'll burn even when it's damp.
o|燒那些舊木頭|Burn the old wood
a|surprised|舊木頭，對了！那是老松木，裡面有油，濕濕的也燒得起來。|The old wood is right! It was pine, with resin in it. It'll burn even when it's damp.
q|end
r
g|happy|松脂！！我就知道！越老的松木，油越多！|Resin!! I knew it! The older the pine, the more there is!
g|happy|而且冰雹掉進火裡會變成水，水再變成霧，霧會把熱留住！他們贏了！|And when the hail falls in the fire it turns to water, and then to mist, and the mist holds in the heat! They've won!
a|surprised|……我都沒有想到霧。|…I never thought of the mist.
b|off
a|idle|火燒起來了。兄弟倆坐在旁邊，把手伸出來烤。冰一滴一滴掉下來。|The fire caught. The brothers sat beside it, holding out their hands. The ice began to drip.
a|sad|弟弟看著火，看了好久。然後，他問了一句話。|The younger one looked into the fire for a long while. And then he asked something.
a|sad|弟弟說：「他們那時候，有沒有火？」|"Did they have a fire, back then?" he said.
g|idle|「他們」？是誰？|"They"? Who's "they"?
a|sad|哥哥沒有回答。他又放了一塊木頭進去。|The elder one didn't answer. He put another bit of wood on.
g|idle|……姊，這個不是在說天氣。|…Sis, he isn't talking about the weather.
a|idle|嗯。|No.
g|idle|他問的時候，哥哥就知道是誰。所以他們兩個一直都在想同一件事。|His brother knew who he meant without asking. So they've both been thinking about the same thing all along.
s|palace-hall-dusk
a|happy|早上，死神打開門。兩兄弟走出來，臉紅紅的，還很暖。|In the morning the lords opened the door. Out came the brothers, warm, and pink in the face.
a|angry|死神說：「好。這麼喜歡熱鬧，下一間，有好多朋友在等你們。」|"Very well," said the lords. "If you like company, there are plenty of friends waiting in the next one."
g|nervous|這種口氣說的朋友，一定不是朋友。|When they say "friends" like that, they don't mean friends.
s|home
a|happy|沒錯。可是我認識一個人，看到牠們，會真的當成朋友。|No, they don't. But I know somebody who'd think that they were.
g|happy|Chandani！！|Chandani!!

# 4
g|happy|Nadir 說今天有好多朋友！是什麼動物！！|Nadir says that there are lots of friends today! What sort of animals?!
a|nervous|他有沒有跟你說，是死神養的？|Did he tell you that the lords of death keep them?
g|surprised|死神也養動物？！那他們也不是全部都壞嘛！|The lords of death keep animals?! Then they can't be all bad!
s|palace-hall-dusk
a|idle|有一對雙胞胎，在地底下闖關。黑屋子，刀屋子，冷屋子，都過了。|There are twin brothers under the earth, going from house to house. They've been through the dark, and the knives, and the cold.
a|nervous|第四間屋子的門後面，有聲音。呼嚕，呼嚕。還有爪子在抓地。|There was a noise behind the fourth door. Rrrr. Rrrr. And claws, scratching at the floor.
g|happy|是大貓！！|It's big cats!!
a|surprised|你怎麼知道？|How did you know?
g|happy|小貓也是這樣叫的！這個比較低！所以比較大！|Little ones sound just like that! This is lower! So it's bigger!
s|cave-dusk
a|nervous|門關上了。裡面擠滿了豹，黃黃的眼睛，一對一對亮起來。|The door closed. The house was full of jaguars. Pair by pair, their yellow eyes lit up.
a|nervous|牠們圍成一圈，越走越近，肚子都扁扁的。|They made a ring, and it kept getting smaller. Their bellies were quite flat.
g|sad|……肚子扁扁的？|…Their bellies were flat?
g|angry|死神沒有餵牠們！！養了又不餵！！我收回剛才的話！！|They don't feed them!! They keep them, and they don't feed them!! I take back what I said!!
a|happy|對。那現在怎麼辦呢？|That's right. So what now?
q|兄弟倆要怎麼做？|What should the brothers do?
o|把帶來的骨頭分給牠們|Share out the bones they'd brought
a|surprised|分骨頭，對了！一隻一根，排好隊。牠們一咬住，就誰都不想理了。|Share out the bones is right! One each, in a line. Once they'd got their teeth into them, they weren't interested in anybody.
o|裝成豹，跟著一起叫|Pretend to be jaguars, and growl
a|happy|裝成豹！弟弟身上真的有豹的花紋，書上這樣說。可是牠們餓了，不會聽你叫。|Growl! The younger one's supposed to have had spots like a jaguar. But when they're hungry, they won't listen.
a|surprised|他們把帶來的骨頭拿出來，一隻分一根。豹咬住骨頭，就誰都不想理了。|They took out the bones that they'd brought, one for each. Once the jaguars had those, they weren't interested in anybody.
o|唱歌哄牠們睡覺|Sing them to sleep
a|happy|唱歌！小驢子可能會睡。肚子餓的話，唱什麼都睡不著。|Sing! Donkeys might drop off. But you can't, on an empty stomach, whatever anyone sings.
a|surprised|他們把帶來的骨頭拿出來，一隻分一根。豹咬住骨頭，就誰都不想理了。|They took out the bones that they'd brought, one for each. Once the jaguars had those, they weren't interested in anybody.
q|end
r
g|happy|對！！不是壞，是餓！！先吃飯！！|Yes!! They weren't bad, they were hungry!! Dinner first!!
a|happy|整間屋子都是喀啦喀啦的聲音。死神在外面聽到，高興得跳起來。|All you could hear was crunching. Outside, the lords heard it, and jumped for joy.
a|happy|死神說：「聽！在咬他們的骨頭了！」|"Listen!" they said. "They're crunching up their bones!"
g|happy|哈哈哈！是在吃點心！|Wakakaka! They're having a snack!
a|idle|不過，有一件事，我一直在想。|There's one thing that I keep wondering about, though.
a|idle|哥哥要把骨頭丟出去以前，每一根都先拿到眼睛前面，看過一次。|Before he gave them away, the elder brother held up every single bone, and looked at it.
g|idle|他在看什麼？有沒有刺嗎？我餵魚頭以前也會看。|What for? Splinters? I check for those, too.
a|sad|弟弟小聲問：「不是吧？」哥哥說：「不是。都是鹿的。」|"It isn't, is it?" whispered the younger. "No," said his brother. "They're all from deer."
g|idle|……|…
g|sad|他們怕是別的骨頭。|They were afraid that it was somebody else's.
a|sad|嗯。|Mm.
g|sad|他們在找人對不對。我找小驢子的時候，也是一邊想找到，一邊怕找到。|They're looking for someone, aren't they. When I look for a lost donkey, I want to find it. And I'm afraid to.
a|surprised|……Chandani。|…Chandani.
g|nervous|我是不是說太多了？|Did I say too much?
s|palace-hall-dusk
a|happy|沒有。你說得剛剛好。早上門打開，豹全部睡著了，肚子圓圓的。|No. You said just enough. When the door opened in the morning, the jaguars were all asleep, with round bellies.
g|happy|太好了！！兩個人都沒有事，大貓也沒有事！|Hooray!! They're both all right, and so are the big cats!
s|home
a|idle|第五間，沒有動物，也沒有刀。什麼都沒有，只有火。|There aren't any animals in the fifth house, or any knives. There's nothing in there but fire.
g|nervous|火……那要找不會怕的人。|Fire… You'll need somebody who won't be scared.
a|happy|我想找一個會看火的人。|I was thinking of somebody who likes to look at it.

# 5
a|idle|今天要請你看火。|I'd like you to look at a fire today.
g|happy|好。我會看火。火每一次都不一樣。|All right. I'm good at that. It's never the same twice.
a|happy|我就是這樣想的，才留給你。|That's what I thought. That's why I saved this one for you.
s|palace-hall-dusk
a|idle|有一對雙胞胎，在地底下闖關。黑的，利的，冷的，有牙齒的，都過了。|There are twin brothers under the earth, going from house to house. They've been through the dark, and the sharp, and the cold, and the one with teeth.
g|idle|四間了。那裡一共有幾間？|That's four. How many are there?
a|idle|六間。這是第五間。|Six. This is the fifth.
s|blacksmith-workshop-dusk
a|surprised|門一打開，全部都是火。地上是火，牆上是火，連天花板都是。|The door opened, and it was all fire. There was fire on the floor, and on the walls, and even on the ceiling.
g|surprised|……好亮。|…It's so bright.
a|nervous|死神把門關上，就回去睡了。死神說：「這次連看都不用看。」|The lords shut the door, and went off to bed. "We needn't even watch, this time," they said.
g|idle|他們沒有看。那就沒有人知道裡面發生什麼事了。|They didn't watch. So nobody knows what happened in there.
a|surprised|對！書上這一段，只有寫：他們沒有燒到，早上走出來，還是好好的。|That's right! All the book says is that they weren't burned. In the morning they walked out, quite all right.
a|idle|沒有寫是怎麼做到的。所以我想請你們一起想。|It doesn't say how. So I'd like you two to work it out.
g|happy|空的一格。我喜歡。|An empty space. I like those.
q|你覺得，他們是怎麼跟火過了一個晚上的？|How do you think they spent the night with the fire?
o|跳舞給火看|They danced for it
a|happy|跳舞！他們一動，火就跟著動。火大概從來沒有跟人一起跳過。|They danced! When they moved, the fire moved, too. I don't suppose that it had ever had anyone to dance with.
m|happy|火認出他們來了，跟那天晚上一樣，跟著他們一起跳舞。|The fire knew them. It danced along with them, just as it had that night.
o|坐著，慢慢跟火聊天|They sat, and had a talk with it
a|happy|聊天！一直燒一直燒，也沒有人問它累不累。它聽著聽著，就變小了。|They talked! It burned and it burned, and nobody had ever asked if it was tired. As it listened, it grew smaller.
m|happy|火認出他們來了，跟那天晚上一樣，彎下來聽他們說話。|The fire knew them. It bent down to listen, just as it had that night.
o|安安靜靜，看著火|They kept quiet, and watched it
a|happy|看著火。大家看到它都會跑，只有他們沒有跑。它就不用一直追了。|They watched it. Everyone always runs from a fire. They didn't, and so it had nobody to chase.
m|happy|火認出他們來了，跟那天晚上一樣，安安靜靜地亮著。|The fire knew them. It shone quietly for them, just as it had that night.
q|end
r
g|happy|嗯。我也是這樣想的。|Mm. That's what I thought, too.
g|idle|火的邊一直在變。因為大家都離它好遠，沒有人幫它畫出來。|A fire's edge keeps changing. Everyone stays so far away that nobody's ever drawn it.
a|surprised|所以要有人靠近一點看。|So it needs somebody to come closer, and look.
g|happy|不要太近。剛剛好就好。|Not too close. Just right.
a|idle|後來火安靜下來了。屋子裡好亮，比前面幾間都亮。|After a while the fire settled. It was very bright in there. It was brighter than any of the other houses.
a|idle|兄弟倆蹲下來，用手指在灰上面畫畫。|The brothers crouched down, and began to draw in the ash with their fingers.
g|happy|畫什麼？|What did they draw?
a|idle|地圖。大廳在這裡，花園在這裡，六間屋子在這裡。|A map. Here's the hall, and here's the garden, and here are the six houses.
g|idle|他們一邊闖關，一邊在記路。|So all the time, they've been learning the way.
a|sad|嗯。哥哥又畫了一個長長的方塊。那是死神的球場。|Mm. Then the elder brother drew a long box. That's the lords' ball court.
a|sad|畫到那裡，他的手指就停下來了。|And there his finger stopped.
g|idle|停在哪裡？中間，還是邊邊？|Stopped where? In the middle, or at the side?
a|surprised|……角落。|…In a corner.
g|idle|那裡有一個東西。他還沒有畫，因為他還沒有看到。|There's something there. He hasn't drawn it, because he hasn't seen it yet.
a|nervous|你、你怎麼……|H-how do you…
g|sad|停下來的線，都是這樣。|Lines are always like that, when they stop.
g|idle|我不知道是什麼。可是我有一點難過。|I don't know what it is. But I'm a bit sad.
s|palace-hall-dusk
a|happy|天亮了。死神來掃灰，結果兩個人走出來，頭髮都沒有焦。|In the morning the lords came to sweep up the ashes. And out walked the two of them, without a hair singed.
s|home
g|idle|剩一間了。|There's one left.
a|nervous|最後一間，會有好多東西飛來飛去，一直叫。|In the last one, there are lots of things flying about, and squeaking.
g|nervous|……那個我不行。|…I couldn't do that one.
a|happy|我知道。所以那間給 Shirin。她應該會比牠們更大聲。|I know. That's why it's Shirin's. I expect she'll be louder than they are.

# 6
g|happy|大家都不肯跟我說前面怎麼了！每個人都說「等你最後一間」！|Nobody will tell me what's happened! They all say, "Wait for the last one"!
a|happy|今天就是最後一間。|This is the last one.
g|nervous|……為什麼是我？是不是最可怕的？|…Why me? Is it the scariest?
a|nervous|是、是最有趣的。|It's the m-most interesting.
s|palace-hall-dusk
a|idle|一對雙胞胎，在地底下跟死神比賽。他們住過五間可怕的屋子，全部平安出來了。|Twin brothers are playing against the lords of death. They've slept in five terrible houses, and come out safe from all of them.
a|idle|今天晚上是第六間。住完這間，明天就要比賽打球了。|Tonight's the sixth. And tomorrow is the ball game.
s|cave-dusk
a|nervous|門關上了。頭上有聲音。啪啪啪啪，吱吱吱吱。|The door closed. There was a noise overhead. Flap flap flap. Eek eek eek.
g|surprised|啊啊啊啊蝙蝠！！！|AAAAH! BATS!!!
a|surprised|你、你比牠們還大聲。|Y-you're louder than they are.
a|idle|整間屋子都是蝙蝠，好大的那種，爪子跟刀一樣。|The whole house was full of bats. They were enormous, with claws like knives.
a|happy|兄弟倆有兩根長長的吹箭筒。他們把自己變得好小，鑽進去躲起來。|The brothers each had a long blowpipe. They made themselves very small, and crept inside to hide.
g|happy|好！！躲好！！不要出來！！一整晚都不要出來！！|Good!! Stay there!! Don't come out!! Don't come out all night!!
a|idle|蝙蝠在外面飛了一整晚。後來，聲音慢慢變小了。|The bats flew round them all night. And after a while the noise died down.
a|idle|弟弟在筒子裡問：「哥，天亮了沒有？」|"Is it morning yet?" said the younger one, inside his pipe.
a|nervous|哥哥說：「我看一下。」|"I'll have a look," said the elder.
g|surprised|不要看！！！|Don't look!!!
g|nervous|……不行，如果是我，我也會看。我一定會看。|…Oh, no, I would, though. I'd look. I know I would.
a|surprised|他把頭伸出去。啪！一隻蝙蝠飛過來，把他的頭叼走了。|He put out his head. Flap! Down came a bat, and carried it off.
g|surprised|頭？！！頭！！！整顆？！！|His head?!! His HEAD?!! All of it?!!
a|nervous|不會痛！那裡是地底下！他的頭還會說話！它說：「哎呀。」|It didn't hurt! It's the underworld! The head could still talk! It said, "Oh, bother."
g|surprised|「哎呀」？！！|"Oh, bother"?!!
a|nervous|死神把頭掛在球場上面，說：「我們贏了。明天就拿它當球打。」|The lords hung it up over the ball court. "We've won," they said. "Tomorrow we'll use it for the ball."
q|弟弟只剩一個晚上。他要怎麼辦？|The younger brother's got one night left. What does he do?
o|去求死神把頭還他|Beg the lords to give it back
a|happy|去求他們！死神最喜歡人家求他了。求完，還是不會還。|Beg! The lords love it when people beg. And then they still wouldn't have given it back.
a|surprised|弟弟找來一顆南瓜，刻上眼睛、鼻子和嘴巴，先放在哥哥的脖子上。|He found a squash, and carved it with eyes, and a nose, and a mouth. And he set it on his brother's neck for now.
o|找一顆差不多大的東西頂著|Find something about the same size
a|surprised|差不多大的，對了！他找來一顆南瓜，刻上眼睛、鼻子和嘴巴。|Something the same size is right! He found a squash, and carved it with eyes, and a nose, and a mouth.
a|happy|放在哥哥脖子上，剛剛好。遠遠看，誰都看不出來。|He set it on his brother's neck. It fitted. From a distance, nobody could tell.
o|自己一個人去比賽|Play the match by himself
a|happy|自己去！好勇敢。可是球賽要兩個人，少一個就算輸。|By himself! That's brave. But you need two to play. One short, and you've lost.
a|surprised|弟弟找來一顆南瓜，刻上眼睛、鼻子和嘴巴，先放在哥哥的脖子上。|He found a squash, and carved it with eyes, and a nose, and a mouth. And he set it on his brother's neck for now.
q|end
r
g|happy|南瓜頭！！哈哈哈哈！！有沒有刻帥一點！！|A squash for a head!! Ha ha ha!! Did he carve him handsome?!
a|happy|我想應該有。那是他哥哥。|I should think so. It was his brother.
s|palace-court
a|idle|第二天，球賽開始了。弟弟用力一撞，球飛出場外，飛進樹叢裡。|The next day the game began. The younger brother gave the ball a mighty thump. Out it flew, off the court, and into the bushes.
a|happy|樹叢裡跳出一隻兔子，咚咚咚一直跑。死神以為那是球，全部追過去了。|A rabbit jumped out, and went bouncing away. The lords thought that it was the ball. They all ran after it.
g|happy|去追兔子了！！快快快！！換頭！！|They're chasing the rabbit!! Quick, quick!! Swap the heads!!
a|happy|弟弟馬上把哥哥的頭拿下來，換回去。南瓜掛上去。死神都沒有發現。|He took down his brother's head, and put it back on, and hung up the squash instead. The lords never noticed.
a|surprised|最後一球，打中南瓜。啪！種子噴得死神滿臉都是。兄弟倆贏了。|The last ball hit the squash. Splat! There were seeds all over the lords' faces. The brothers had won.
g|happy|贏了！！！好好笑！！那他們可以回家了！！|They won!!! That's so funny!! So now they can go home!!
a|sad|……他們沒有回家。|…They didn't go home.
g|surprised|為什麼？贏了耶？|Why not? They've won!
a|sad|大家都走了以後，弟弟走到球場的一個角落，跪下來，把手放在地上。|When everyone had gone, the younger brother went over to a corner of the court. He knelt down, and laid his hand on the ground.
g|idle|……|…
g|idle|他們來，根本不是為了打球。|It was never about the game.
s|home
a|idle|六間屋子都過完了。你可以把大家叫來嗎？我一個人不敢說最後一段。|That's all six houses. Would you call everybody? I don't dare tell the last part by myself.
g|happy|我馬上去！我的聲音比蝙蝠還大！|I'll go right now! I'm louder than the bats!

# final
a|idle|六間屋子都過了，球賽也贏了。|They've come through all six houses, and they've won the game.
a|idle|他們本來可以回家的。今天要說，他們為什麼沒有走。|They could have gone home. Today I'll tell you why they didn't.
g|idle|（把椅子往前拉了一點）|(pulling the chair a little closer)

# notes
@vellamo
a|idle|Vellamo 在黑屋子記得的，是牆角兩支燒完的火把。|What Vellamo remembers from the Dark House is two burned-out torches in the corner.
@ahd
a|idle|Ahd 記得，死神說過「上次那兩個」。她還說，他們是自己想來的。|Ahd remembers "the last two". And she says that the brothers wanted to come.
@nadir
a|idle|Nadir 記得，弟弟在火旁邊問：「他們那時候，有沒有火？」|Nadir remembers what the younger one asked, by the fire. "Did they have a fire, back then?"
@chandani
a|idle|Chandani 記得，哥哥每一根骨頭都先看過。她說，他們在找人。|Chandani remembers him looking at every bone. They were looking for someone, she says.
@mizan
a|idle|Mizan 記得那張地圖。哥哥的手指，停在球場的角落。|Mizan remembers the map, and the finger that stopped in a corner of the ball court.
@shirin
a|idle|Shirin 記得，贏了以後，弟弟跪在那個角落，把手放在地上。|Shirin remembers that after they'd won, the younger one knelt in that corner, with his hand on the ground.

# yours
@vellamo
g|idle|牆角有兩支燒完的火把。有人來過，而且第一關就沒有過。|There were two burned-out torches in the corner. Somebody had been there before, and never got past the first house.
@ahd
g|idle|死神說「上次那兩個」。還有，他們是自己想來的。|The lords said "the last two". And the brothers wanted to come.
@nadir
g|idle|弟弟問：「他們那時候，有沒有火？」哥哥知道他在說誰。|"Did they have a fire, back then?" said the younger one. And his brother knew who he meant.
@chandani
g|sad|哥哥每一根骨頭都看過。他們在找人。|He looked at every single bone. They were looking for someone.
@mizan
g|idle|地圖上，他的手指停在球場的角落。|On the map, his finger stopped in a corner of the ball court.
@shirin
g|sad|贏了以後，弟弟跪在那個角落，手放在地上。|After they'd won, he knelt in that corner, with his hand on the ground.

# end dawn
q|他們到底是為了什麼來的？|So why did they come?
o|來拿死神的寶物|To take the lords' treasure
a|happy|寶物！死神的大廳一定有好多。可是他們什麼都沒有拿。你再看看那兩支火把。|Treasure! There must have been plenty in that hall. But they never took a thing. Think of those two torches.
a|sad|他們是來找爸爸的。爸爸和伯伯，就是「上次那兩個」。|They came to find their father. He and their uncle were "the last two".
o|來找他們的爸爸|To find their father
a|sad|來找爸爸。……對了。爸爸和伯伯，就是「上次那兩個」。|To find their father. …That's right. He and their uncle were "the last two".
o|來替大家打敗死神|To beat the lords, for everybody's sake
a|surprised|打敗死神！最後他們也做到了。可是一開始，是為了一個人。|To beat the lords! They did that, too, in the end. But it began with one person.
a|sad|他們是來找爸爸的。爸爸和伯伯，就是「上次那兩個」。|They came to find their father. He and their uncle were "the last two".
q|end
r
s|cave-dusk
a|sad|爸爸以前也喜歡打球，也被叫下來。第一個晚上，他把火把點亮了，就輸了。|Their father had loved to play ball, too, and he'd been sent for. On the first night he lit the torch. And so he lost.
a|sad|那時候兩兄弟還沒有出生。他們從來沒有見過他。|The brothers hadn't been born yet. They'd never met him.
a|idle|是家裡的一隻老鼠說的：「你們的爸爸，睡在死神球場的角落。」|It was a mouse at home who told them. "Your father's asleep," it said, "in a corner of the lords' ball court."
s|palace-hall-dusk
a|idle|他們打扮成兩個會變戲法的窮人，回到死神的大廳，在那裡表演。|They dressed up as two poor conjurors, and went back to the lords' hall to perform.
a|happy|他們把一間屋子燒掉，又把它變回來，一點都沒有壞。|They burned down a house, and then brought it back, as good as new.
k|5
a|happy|死神看得好高興，一直拍手。死神說：「再來！再來！你們要什麼，我們都給！」|The lords were delighted. They clapped and clapped. "More! More!" they said. "We'll give you anything you want!"
a|surprised|哥哥說：「我們只問一件事。睡在球場角落的那個人，叫什麼名字？」|"Just tell us one thing," said the elder. "The man who's asleep in the corner of the ball court. What's his name?"
a|angry|死神笑著說：「誰記得啊！輸掉的人，沒有名字。」|"Who remembers?" said the lords, laughing. "People who lose haven't got names."
a|angry|兄弟倆把破衣服脫掉，說出自己的名字，再大聲說出爸爸的名字。|The brothers threw off their rags. They told them their names. And then, very loudly, they told them their father's.
a|nervous|死神全部安靜了。他們發抖的時候，手上的骨頭喀喀響。|The lords went quiet. They were shaking so hard that you could hear their bones rattle.
a|happy|從那天起，死神再也不可以隨便叫人下來。送給他們的，只剩下破掉的罐子。|From that day on, the lords could never again send for people as they pleased. All that anyone brings them now is broken pots.
s|palace-court-dusk
a|sad|他們走到球場的角落，跟爸爸說話。爸爸沒有辦法再回家了。|They went to the corner of the court, and spoke to their father. He couldn't come home any more.
a|sad|他們對爸爸說：「大家會記得你的名字。以後的人，都會先來看你。」|"Your name won't be forgotten," they told him. "People will always come to see you first."
s|sky
a|happy|然後，他們往上走，一直走到天上。一個變成太陽，一個變成月亮。|Then they went up, and up, right into the sky. One became the sun, and the other became the moon.
a|happy|這一句是我自己加的：每天早上，第一道光都會先照到那個角落。|I added this bit: every morning, the first light falls on that corner.
s|home
@after
a|sad|爸爸只是做了大家都會做的事。天黑了，就把火把點起來。|Their father only did what anybody would do. It was dark, and so he lit the torch.
a|idle|他輸給一條不公平的規則。我想，兄弟倆從第一個晚上，就想跟他說這句話。|He lost to an unfair rule. I think they'd been wanting to tell him that, ever since the first night.
@vellamo
g|sad|那兩支火把……弟弟還幫它們擦灰……|Those two torches… He wiped the dust off them…
a|sad|嗯。他一看到就知道了。|Mm. He knew the moment he saw them.
g|idle|你把最重要的道具，放在第一場的角落，然後一句話都不說。|You put the most important prop of all in a corner of the first scene, and never said a word.
g|sad|……這個我學不來。|…I couldn't do that.
a|idle|你有發現它不是隨便擺的。|You noticed that it wasn't there by accident.
g|happy|對！我有發現！那我分一半的功勞！剩下一半，給螢火蟲！|I did! I noticed! So I'll take half the credit! And the other half's for the fireflies!
@ahd
g|idle|他們自己想來的。我那時候不知道為什麼。|They wanted to come. I didn't know why, then.
a|sad|現在知道了。|Now you do.
g|idle|嗯。換成我，我也會去。|Mm. I'd have gone, too.
g|happy|他們沒有用刀。從頭到尾都沒有。刀放下來，花是螞蟻搬的，最後用問的。|They never used a blade. Not once. They got the knives to lie down, and ants to fetch the flowers. And in the end, they asked.
a|surprised|……對耶。最後是用問的。|…You're right. In the end, they just asked.
g|idle|我會記住這個辦法。|I'll remember how they did it.
@nadir
g|sad|他問「有沒有火」，是在問爸爸冷不冷。|When he asked if they'd had a fire, he was asking if their father was cold.
a|sad|……嗯。|…Mm.
g|idle|爸爸只有住過第一間。所以冷的那間，他沒有去過。他沒有冷到。|He only ever got to the first house. So he never went in the cold one. He wasn't cold.
a|surprised|你什麼時候算出來的？|When did you work that out?
g|happy|剛才。我覺得要有人去跟弟弟說一聲。|Just now. I thought somebody ought to tell him.
g|idle|姊，太陽跟月亮是兩兄弟，那他們就不能一起玩了。只有天快亮的時候碰得到。|Sis, if the sun and the moon are brothers, they can't play together any more. They only meet just before dawn.
a|happy|所以那個時候的天空，最好看。|That's why the sky's so lovely then.
@chandani
g|sad|他們真的在找人……是爸爸……|They really were looking for someone… It was their father…
a|sad|你第四間就知道了。|You knew that in the fourth house.
g|sad|我好希望我猜錯。|I was hoping that I was wrong.
g|idle|可是他們找到了。找到了，就可以跟他說話。這樣比較好。|But they found him. And once you've found somebody, you can talk to them. It's better that way.
a|idle|嗯。|Mm.
g|happy|而且第一道光會照到他！我每天早上起床，也要跟太陽說早安！說兩次！|And the first light falls on him! When I get up I'm going to say good morning to the sun! Twice!
a|happy|另外一次給誰？|Who's the other one for?
g|happy|給他爸爸！太陽會幫我帶過去！|For his father! The sun can take it to him!
@mizan
g|idle|停下來的地方，就是那裡。|So that's where the line stopped.
a|sad|嗯。你說，因為他還沒有看到。|Mm. You said that he hadn't seen it yet.
g|idle|現在可以畫完了。|Now it can be finished.
a|idle|你會怎麼畫？|How would you draw it?
g|happy|一個圓的在上面。一個有時候圓，有時候彎的，也在上面。|There's a round one up above. And one that's sometimes round, and sometimes curved. That's up there, too.
g|idle|下面一個小小的角落。三個連起來，剛剛好。|And down below there's one little corner. If you join up the three, it's just right.
g|sad|……今天的窗戶，比平常亮。|…The window's brighter than usual today.
@shirin
g|sad|我前面還在笑南瓜……結果是這樣的故事……|And there I was, laughing at the squash… And it was this sort of story…
a|happy|南瓜本來就很好笑。他們自己也有笑。|The squash was funny. They laughed, too.
g|sad|從來沒有見過爸爸，還是來了。住了六間那麼可怕的房間……|They'd never even met him, and they came. And slept in six awful rooms…
g|happy|我決定了！以後我再也不抱怨我的房間小了！裡面沒有蝙蝠！|I've made up my mind! I'm never going to complain about my little room again! There aren't any bats in it!
a|happy|也沒有豹。|Or jaguars.
g|happy|對！而且早上有太陽！現在我知道，那是哥哥出門了！|That's right! And it gets the sun in the morning! And now I know who that is!
`
});
