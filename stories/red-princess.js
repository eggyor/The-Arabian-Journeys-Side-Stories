/* 〈紅色的公主〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   整篇的重點是「不說話,用東西打啞謎」。第 2～5 段每一步都先猜意思,再揭曉。
   原書失敗的人會死、頭掛在城門上,這裡改成帽子掛在城門上;他穿紅衣服的理由也跟著改輕。
   結尾:同一種語言(內扎米)／換你猜(哥齊的劇本)／他其實看不懂(印度迦梨陀娑的傳說,那裡用手勢)。
   第一個結尾裡,每位客人都不說話,放一樣東西在桌上,讓 Ariadne 猜。 */
TEA.stories.push({
  id: 'red-princess',
  title: '紅色的公主|The Princess in Red',
  blurb: '公主不想隨便嫁人，就躲進山上的城堡。有一個人找到了她。最後一關，兩個人隔著簾子，一句話都不說，只送東西。|A princess who won\'t marry just anyone shuts herself up in a castle on a mountain. One man finds her. For the last test they sit on either side of a curtain. They don\'t say a word. They only send each other things.',
  region: 'arab', place: '波斯|Persia',
  origin: '出自波斯詩人內扎米的長詩《七美圖》，寫於一一九七年。詩裡有七座顏色不同的宮殿，七位公主各說一個故事，這是紅色那一座的，在星期二晚上說。|From Haft Paykar, The Seven Beauties, a long poem that the Persian poet Nizami finished in 1197. In it seven princesses, in seven palaces of different colours, each tell a story. This is the one from the red palace, and it\'s told on a Tuesday night.',
  history: '故事傳到歐洲，公主變得又冷又可怕，搬到了中國，名字叫杜蘭朵，後來成為有名的歌劇。印度也有不說話的比賽，不過那一次，兩個人完全誤會了對方。原書裡，猜錯的人會沒命，Ariadne 改成只留下帽子。|When the story got to Europe the princess grew cold and terrible, and moved to China. She was called Turandot, and she ended up in a famous opera. India has a contest without words, too, but in that one the two of them completely misunderstand each other. In the old poem, those who failed lost their heads. Ariadne lets them off with losing their hats.',
  parts: ['城門上的帽子', '兩顆珍珠', '一把糖', '戒指', '藍珠子'],
  endings: [
    { id: 'same', title: '同一種語言|The Same Language', hint: '國王什麼都看不懂。公主一樣一樣說給他聽。|The king hasn\'t understood a thing. The princess explains it all to him.', source: '內扎米《七美圖》，一一九七年|Nizami, Haft Paykar, 1197' },
    { id: 'name', title: '換你猜|Your Turn to Guess', hint: '公主反悔了。他說：「那我也出一題。」|The princess changes her mind. "Then I\'ll set you one, too," he says.', source: '哥齊的劇本《杜蘭朵》，一七六二年|Turandot, a play by Carlo Gozzi, 1762' },
    { id: 'fool', title: '他其實看不懂|He Hadn\'t a Clue', hint: '印度人說，從頭到尾，他都以為她要打他。|In India they say that he thought she was going to hit him, all the way through.', source: '印度詩人迦梨陀娑的傳說|the legend of the Indian poet Kalidasa' }
  ],
  script: `
# open
a|happy|今天的故事，有好長一段，沒有人說話。|There's a long part of today's story where nobody says a word.
a|idle|（把一顆杏仁放在桌上，推過去）|(putting an almond on the table, and pushing it across)
@nadir
g|idle|……一顆杏仁。是「一」的意思？還是「開始」？|…One almond. Does it mean "one"? Or "begin"?
a|happy|是「請吃」。|It means "help yourself".
g|surprised|太難了！！線索不夠！！|That's too hard!! There wasn't enough to go on!!
@ahd
g|idle|（拿起來，剝成兩半，放一半回去）|(picking it up, breaking it in two, and putting half back)
a|surprised|……你一下子就會了。|…You got it at once.
g|happy|不說話，我會。|I'm good at not talking.
@vellamo
g|surprised|不說話？！你叫我不說話？！|Nobody talks?! You want me not to talk?!
a|happy|是故事裡的人不說話。|Only the people in the story.
g|happy|喔！嚇我一跳！那我可以繼續說！|Oh! You gave me a fright! Then I can carry on!
@mizan
g|happy|（把杏仁轉了一圈，尖尖的那邊對著窗戶）|(turning the almond round, till its point faces the window)
a|surprised|這是什麼意思？|What does that mean?
g|idle|它想看外面。|It wants to look out.
@chandani
g|happy|給我的嗎？！謝謝！|Is that for me?! Thank you!
a|happy|對。你答對了。|Yes. That's the right answer.
g|happy|（從口袋拿出一顆椰棗，放在桌上）換你！|(taking a date out of her pocket, and putting it on the table) Your turn!
@shirin
g|lovestruck|一顆杏仁……是「我心裡只有你一個」的意思！！|One almond… It means "there's only you in my heart"!!
a|nervous|是「請吃」的意思。|It means "help yourself".
g|happy|不管！今天的故事一定很浪漫！|I don't care! I can tell that today's going to be romantic!

# recap
a|idle|我先把前面收一收，再接著說。|Let me gather up the first part, and then I'll go on.
s|watchtower
a|idle|公主躲在山上的城堡，出了好難的關卡。有一個穿紅衣服的人，全部過了。|A princess shut herself up in a mountain castle, behind some very hard tests. A man dressed in red passed them all.
s|palace-hall
a|idle|最後一關在國王面前。兩個人隔著簾子，不說話，只送東西。|The last was in front of the king. They sat with a curtain between them, and sent each other things, and never spoke.
a|happy|珍珠，糖，牛奶，戒指，最後他加了一顆不值錢的藍珠子。|Pearls, and sugar, and milk, and a ring. And at the end he added one blue bead that wasn't worth a penny.
a|surprised|公主笑了。國王說：「你們剛才，到底在說什麼？」|The princess laughed. "What on earth," said the king, "were you two talking about?"
@nadir
g|happy|我把那些東西全部列成表了！左邊是東西，右邊是意思！|I've put it all in a table! Things on the left, and what they mean on the right!
g|idle|右邊最下面還空著。就是結局。|The last space on the right's still empty. That's the ending.
@ahd
g|idle|我記得。五樣東西，沒有一句話。|I remember. Five things, and not one word.
g|happy|（把椅子拉近，看著 Ariadne，沒有說話）|(pulling her chair closer, and looking at Ariadne, and saying nothing)
@vellamo
g|happy|（指自己，指茶，指 Ariadne，轉手）|(pointing at herself, at the tea, at Ariadne, and winding her hand)
a|happy|「我坐好了，茶也有了，你快說」？|"I'm sitting down, I've got my tea, get on with it"?
g|happy|全對！！我練了三天！！|All correct!! I practised for three days!!
@mizan
g|happy|簾子還在中間。我每天都有想到那個簾子。|The curtain's still between them. I've thought about that curtain every day.
g|idle|今天會拉開嗎？|Does it open today?
@chandani
g|happy|我跟小黑試過了！我放一根蘿蔔，牠放一隻腳！|I tried it with Blackie! I put down a carrot, and he put down a hoof!
g|happy|意思是「再一根」！我一看就懂！|It meant "another one"! I understood right away!
@shirin
g|happy|公主笑了！！我記得停在公主笑了！！|The princess laughed!! That's where we stopped!! She laughed!!
g|happy|今天結婚對不對！|They get married today, don't they?!

# 1
s|palace-court
a|idle|有一位公主，什麼書都讀過，還會做機關。來求婚的人，排到了城外。|There was a princess who'd read every book, and could build machines, too. The men who wanted to marry her queued right out of the city.
a|happy|她搬到山上的城堡，在城門掛上自己的畫，寫著：「找得到我的人，我就考慮。」|She moved to a castle on a mountain, and hung her portrait on the city gate. "If you can find me," it said, "I'll think about it."
s|watchtower
a|nervous|上山的路，兩邊站著會動的鐵人，手上拿著劍，揮來揮去。城堡的門，怎麼找都找不到。|All the way up stood iron men that moved, swinging their swords. And nobody could find the castle door.
a|idle|好多人去了，又逃回來。帽子掉在路上，守衛就撿來，掛在城門上，掛了一整排。|Plenty of men went up, and came running back. The guards picked up the hats that they'd dropped, and hung them on the gate in a long row.
a|sad|我總會想，帽子的主人後來呢？老書寫得更可怕，我把它改成帽子了。|I always wonder what became of their owners. The old book's much grimmer. I've turned it into hats.
a|idle|有一個人看了公主的畫，又看了那排帽子。他沒有馬上去。他先跟一位老人學了一年。|One man looked at the picture. And then he looked at the hats. He didn't go at once. First he studied for a year with a wise old man.
a|surprised|他換上紅衣服，走過鐵人，一個一個關掉。最後，他站在一面光光的牆前面。|He put on red clothes, and walked up past the iron men, switching them off one by one. And there he stood, before a bare wall.
q|看不見的門，他怎麼找到的？|How did he find a door that he couldn't see?
o|敲牆壁，聽聲音|He knocked, and listened
a|surprised|聽聲音，對了！他一邊走，一邊咚咚咚敲。有一個地方，聲音不一樣，後面是空的。|Listened is right! He went along the wall, knocking. In one place it sounded different. It was hollow behind.
o|等公主自己出來|He waited for her to come out
a|happy|等她出來！她裡面有三年份的書，還有三年份的糧食。會等好久。|Waited! She'd got three years' worth of books in there, and three years' worth of food. It'd have been a long wait.
a|surprised|他一邊走，一邊咚咚咚敲牆壁。有一個地方，聲音不一樣，後面是空的。|He went along the wall, knocking. In one place it sounded different. It was hollow behind.
o|從上面爬進去|He climbed over
a|happy|爬進去！前面有人試過。他的帽子，是最高的那一頂。|Climbed! Somebody had tried that. His was the hat at the very top of the row.
a|surprised|他一邊走，一邊咚咚咚敲牆壁。有一個地方，聲音不一樣，後面是空的。|He went along the wall, knocking. In one place it sounded different. It was hollow behind.
q|end
r
a|happy|門開了。公主在裡面說：「你先回城裡，去我爸爸那裡。還有最後一關。」|The door opened. "Go back to the city, to my father's," said the princess from inside. "There's one last test."
@nadir
g|happy|會做機關的公主！！我要跟她做朋友！！|A princess who builds machines!! I want to be friends with her!!
g|idle|而且他先學一年才去。其他人都只看畫，沒有看帽子。|And he studied for a year first. The others only looked at the picture. He looked at the hats.
@ahd
g|happy|她說「我就考慮」。不是「我就嫁」。這樣說好。|She said, "I'll think about it," and not, "I'll marry you." That's a good way to put it.
g|idle|鐵人是關掉的，不是打壞的。這個人也好。|And he switched the iron men off. He didn't smash them. I like him, too.
@vellamo
g|happy|帽子掛一整排！那個城門一定很好看！我要去那裡賣帽子！|A whole row of hats! What a gate! I want to sell hats there!
g|happy|「客人，您上山以前，要不要先買一頂備用的？」|"Before you go up, sir, may I sell you a spare?"
@mizan
g|happy|敲一敲，聽哪裡是空的。我也是這樣找位子坐的。|You knock, and listen for the hollow place. That's how I find somewhere to sit.
g|idle|牆很會藏。可是聲音不會說謊。|A wall's good at hiding. But a sound can't lie.
@chandani
g|nervous|掉帽子的人，頭會不會冷？|Weren't their heads cold, without their hats?
g|happy|穿紅衣服很好！走丟了，遠遠就看得到！|It's good that he wore red! If he got lost, you'd see him from miles away!
@shirin
g|happy|先學一年！！這個有誠意！！|He studied for a year!! Now that's serious!!
g|idle|其他人都是看一眼就衝上去。我們錢莊也很多，看到利息高就衝，然後帽子就沒了。|The rest took one look, and charged. We get that at the bank. They see a high rate, and in they rush. And off come their hats.

# 2
s|palace-hall
a|idle|兩天以後，大家都到了王宮。國王坐在中間，城裡的人站滿了兩邊。|Two days later everybody came to the palace. The king sat in the middle, and the people stood packed on both sides.
a|idle|公主坐在一片紅色的簾子後面。穿紅衣服的人，坐在另一邊。|The princess sat behind a red curtain. The man in red sat on the other side.
a|happy|國王說：「好，開始問吧！」大家都伸長了脖子。|"Very well, ask him!" said the king. Everyone craned their necks.
a|surprised|公主一句話都沒有說。她拿下兩隻耳朵上的小珍珠，叫人送過去。|The princess didn't say a word. She took the two little pearls from her ears, and had them carried across.
a|idle|兩顆一樣大的小珍珠，放在盤子上。|There were two little pearls on a dish, both the same size.
a|nervous|全部的人都看著他。國王看看左邊，又看看右邊，不知道發生了什麼事。|They were all looking at him. The king looked left, and he looked right. He'd no idea what was going on.
q|兩顆珍珠，公主是在說什麼？|What was she saying with the two pearls?
o|「只有你跟我」|"There's only you and me"
a|happy|「你跟我」！好甜。可是他們才剛見面，公主沒有這麼快。|"You and me!" How sweet. But they'd only just met. She wasn't as quick as that.
a|surprised|她說的是：「人的一輩子好短，只有兩天。」你想怎麼過？|What she said was, "Life's very short. It's only two days long." How will you spend them?
o|「一輩子，只有兩天」|"Life's only two days long"
a|surprised|只有兩天，對了！她說的是：一輩子好短。你想怎麼過？|Two days is right! Life's very short, she was saying. How will you spend it?
o|「我有兩個條件」|"I've got two conditions"
a|happy|兩個條件！聽起來很會做生意。不過她問的，是更大的事。|Two conditions! She'd be good in business. But she was asking about something bigger.
a|surprised|她說的是：「人的一輩子好短，只有兩天。」你想怎麼過？|What she said was, "Life's very short. It's only two days long." How will you spend them?
q|end
r
a|happy|他把珍珠放在手心，掂一掂，加了三顆一模一樣的，五顆一起送回去。|He weighed them in the palm of his hand. Then he added three just like them, and sent back all five.
a|idle|他說的是：「就算有五天，也是一下子就過了。」|What he said was, "Even if it were five, they'd be gone before we knew it."
@nadir
g|surprised|二加三等於五，結果是在討論人生？！|Two plus three makes five, and they were talking about life?!
g|idle|他沒有說「不對」，也沒有說「對」。他說「你說得對，而且更糟」。|He didn't say, "No," and he didn't say, "Yes." He said, "You're right, and it's even worse."
@ahd
g|idle|兩天。五天。都很短。|Two days. Five days. They're both short.
g|happy|第一句就問這個。她不浪費時間。|And that's the very first thing she asked. She doesn't waste any time.
@vellamo
g|happy|全場安靜！國王看不懂！觀眾也看不懂！只有他們兩個懂！|Dead silence! The king's lost! The crowd's lost! And those two understand perfectly!
g|happy|這種戲最難演了！我第一次服了不說話的人！|That's the hardest sort of scene there is! For once I take my hat off to people who don't talk!
@mizan
g|happy|他先掂一掂。他有聽珍珠說話。|He weighed them first. He was listening to the pearls.
g|idle|兩顆是一條線。五顆，就可以排成一個圓。|Two make a line. With five, you can make a circle.
@chandani
g|nervous|好難喔！如果是我，我會說謝謝，然後戴起來！|That's hard! I'd have said thank you, and put them on!
g|sad|兩天好短……不過可以摸兩天的驢子，也很好。|Two days isn't long… But you could stroke donkeys for both of them. That'd be all right.
@shirin
g|surprised|第一句就聊一輩子？！別人都先問你喜歡吃什麼耶！！|She starts with their whole lives?! Most people ask you what you like to eat!!
g|lovestruck|可是他聽懂了……第一句就聽懂了……|But he understood… He understood the very first thing she said…

# 3
s|palace-hall
a|idle|公主秤了秤那五顆珍珠。重量全部一樣。她點點頭。|The princess weighed the five pearls. They were all exactly the same. She nodded.
a|surprised|然後她拿起一塊石頭，把五顆珍珠全部磨成了粉。|And then she took a stone, and ground all five of them to powder.
a|nervous|國王叫了一聲。那是好貴的珍珠。|The king let out a cry. They'd been very good pearls.
a|idle|她抓了一把白白的糖，倒進去，攪一攪，送了過去。|She threw in a handful of white sugar, and stirred it, and sent it across.
a|happy|盤子裡白白的一堆。哪個是糖，哪個是珍珠，誰都看不出來。|There was a white heap on the dish. Nobody could have told which was sugar, and which was pearl.
a|sad|我每次都會想到端盤子的那個人。來來回回，走了一整天，也不敢問。|I always think of the servant with the dish. To and fro, all day long, and never daring to ask.
q|他要怎麼把糖和珍珠分開？|How does he separate the sugar from the pearls?
o|倒牛奶進去|Pour in some milk
a|surprised|牛奶，對了！糖一碰到牛奶就化掉了，珍珠還好好地留在杯子底下。|Milk is right! The sugar melts away in it. And the pearl stays there, quite safe, at the bottom of the glass.
o|請螞蟻來搬糖|Get the ants to carry off the sugar
a|happy|螞蟻！真的可以！只是要等好幾天，國王大概會先睡著。|Ants! That would really work! But it'd take days, and the king would have nodded off.
a|surprised|他要了一杯牛奶，倒進去。糖一下子就化掉了，珍珠還留在杯子底下。|He asked for a glass of milk, and poured it all in. The sugar melted away, and the pearl stayed at the bottom.
o|用嘴巴吹|Blow on it
a|happy|用吹的！呼！然後國王的鬍子上，全部都是珍珠粉。|Blow! Puff! And the king would've had powdered pearl all over his beard.
a|surprised|他要了一杯牛奶，倒進去。糖一下子就化掉了，珍珠還留在杯子底下。|He asked for a glass of milk, and poured it all in. The sugar melted away, and the pearl stayed at the bottom.
q|end
r
a|idle|公主的意思是：「一輩子這麼短，又常常跟甜甜的東西混在一起，分不清楚。」|"Life's so short," the princess was saying, "and it gets mixed up with sweet things, till you can't tell which is which."
a|happy|他的意思是：「一點點牛奶就夠了。重要的，會留下來。」公主把牛奶喝了，一口都沒剩。|"A drop of milk's enough," he was saying. "What matters will stay." The princess drank it, every drop.
@nadir
g|happy|溶解度！！糖會溶，珍珠不會！！他用化學回答人生的問題！！|It's solubility!! Sugar dissolves, and pearl doesn't!! He answered a question about life with chemistry!!
g|surprised|杯子底下的粉，她一定有秤過！看有沒有少！換成是我，我就會這樣做！！|I bet she weighed what was left, to see if any had gone! That's how I'd do it!!
@ahd
g|idle|重要的，會留下來。|What matters will stay.
g|happy|……這句我喜歡。我會記著。|…I like that. I'll remember it.
@vellamo
g|sad|五顆！！磨成粉！！我的心也跟著碎了！！|Five of them!! Ground to powder!! And my heart along with them!!
g|happy|不過這個表演，我願意付珍珠的錢去看。|I'd pay the price of those pearls to see it, though.
@mizan
g|happy|糖不見了。可是牛奶變甜了。|The sugar's gone. But the milk's sweet now.
g|idle|所以它沒有不見。只是換了一個地方。|So it isn't gone. It's only moved.
@chandani
g|happy|牛奶！！我也會用牛奶！！|Milk!! I'd have used milk, too!!
g|happy|小驢子不肯吃藥，加到牛奶裡牠就喝光光！|When a little donkey won't take its medicine, I put it in milk, and it drinks the lot!
@shirin
g|nervous|公主喝掉了……她喝他給的東西了……|She drank it… She drank something that he gave her…
g|happy|我們錢莊的人說肯喝你倒的茶，就有一半機會！|At the bank they say that if she'll drink the tea you pour, you're halfway there!

# 4
s|palace-hall
a|idle|簾子後面，安靜了好一陣子。|For a while nothing stirred behind the curtain.
a|surprised|公主把手上的戒指拿下來，叫人送過去。大家都吸了一口氣。|Then the princess took a ring from her finger, and had it sent across. They all drew in their breath.
a|happy|他沒有加東西，也沒有還給她。他把戒指戴上了。|He didn't add anything to it, and he didn't send it back. He put it on.
a|idle|然後，他送過去一顆珍珠。只有一顆，亮得像一盞小燈。|And then he sent her a pearl. There was only one, and it shone like a little lamp.
a|idle|他的意思是：「像你這樣的，世界上只有一個。」|"There's only one like you in all the world," he was saying.
a|happy|公主看了好久。她把自己的項鍊拆開，一顆一顆找，找到了一顆。|She looked at it for a long while. Then she undid her necklace, and went through it, pearl by pearl, until she found one.
a|surprised|跟他那顆，一模一樣。她把兩顆放在一起，又送了回去。|It was exactly like his. She laid the two side by side, and sent them back.
q|公主這次是在說什麼？|What was she saying this time?
o|「這種珍珠我也有，不稀奇」|"I've got one, too. It's nothing special"
a|happy|不稀奇！如果是這樣，他就要戴著一頂帽子回家了。喔，是沒有戴。|Nothing special! Then he'd have gone home with his hat. Oh. Without it.
a|surprised|她說的是：「有。另外一個，就是你。」|What she said was, "There is another. It's you."
o|「還給你」|"You can have it back"
a|happy|還給他！那她送一顆就好了，不用找那麼久，還多送一顆。|Have it back! Then she'd only have sent the one. She needn't have searched for so long, and put in another.
a|surprised|她說的是：「有。另外一個，就是你。」|What she said was, "There is another. It's you."
o|「有。另外一個就是你」|"There is another. It's you"
a|surprised|……對了。他說世界上只有一個。她說有兩個，另外一個是你。|…That's right. He'd said that there was only one in the world. There are two, she said, and you're the other.
q|end
r
@nadir
g|idle|她不是說「我答應」。她說「我們一樣」。這兩句不一樣。|She didn't say, "I accept." She said, "We're the same." Those aren't the same thing.
g|happy|後面那句比較好！等號比較好！|The second one's better! I like an equals sign!
@ahd
g|happy|她找了好久才找到一樣的。|It took her a long time to find one that matched.
g|idle|所以她是認真的。隨便拿一顆，會比較快。|So she meant it. It'd have been quicker to pick any old one.
@vellamo
g|happy|她把整條項鍊拆了！！全部都拆了！！|She took her whole necklace apart!! All of it!!
g|happy|我改口！不說話也可以演得這麼好！九十九！我扣一分，是因為我嫉妒！|I take it all back! You can do it without a word! Ninety-nine! I took one off because I'm jealous!
@mizan
g|happy|兩顆一樣的，中間有一個空的地方。|Two the same. And there's a space between them.
g|idle|那個空的地方，剛剛好。|The space is just right.
@chandani
g|happy|找到一樣的了！！我也會！！兩隻小驢子走一樣快，就是好朋友！！|She found one the same!! I know about that!! If two donkeys walk at the same speed, they're best friends!!
g|happy|不用說話！走在一起就知道！|They needn't talk! You can tell from the way they walk!
@shirin
g|lovestruck|「另外一個就是你」……她沒有說話，可是她說了……|"You're the other one…" She never said a word, and she said it…
g|sad|我要哭了。我帶了三條。我學乖了。|I'm going to cry. I brought three. I've learned my lesson.

# 5
s|palace-hall
a|idle|兩顆珍珠放在盤子上。他拿起來看，左邊一顆，右邊一顆，連他都分不出來。|Two pearls lay on the dish. He picked them up, one in each hand. Even he couldn't tell them apart.
a|nervous|旁邊有人小聲說：「要找第三顆吧？」可是世界上，沒有第三顆了。|"He'll need a third one," somebody whispered. But there wasn't a third, not in the whole world.
a|surprised|他想了想，叫人去市場買一樣東西。那樣東西，一個銅錢可以買一把。|He thought about it. Then he sent to the market for something. You could buy a handful of them for a copper coin.
a|happy|他把那樣東西，放在兩顆珍珠的中間，送了過去。|He put it between the two pearls, and sent them across.
a|idle|簾子後面，先是安靜，然後有一點點聲音。|There was silence behind the curtain. And then a tiny sound.
q|他放了什麼？|What did he put there?
o|一顆藍色的玻璃珠|A blue glass bead
a|surprised|藍珠子，對了！就是掛在小孩和駱駝脖子上，擋壞眼神的那種。|A blue bead is right! It was the sort that you hang on babies and camels, to keep off the evil eye.
o|一根紅線|A red thread
a|happy|紅線！把兩顆綁在一起。這個也好好，我想留著以後用。|A red thread! To tie them together. That's lovely. I'm going to save that one for later.
a|surprised|他放的，是一顆藍色的玻璃珠。掛在小孩和駱駝脖子上，擋壞眼神的那種。|What he put there was a blue glass bead, the sort that you hang on babies and camels, to keep off the evil eye.
o|他的帽子|His hat
a|happy|帽子！「我也留一頂給你。」公主應該也會笑。|His hat! "Here, have mine, too." I expect she'd have laughed at that.
a|surprised|他放的，是一顆藍色的玻璃珠。掛在小孩和駱駝脖子上，擋壞眼神的那種。|What he put there was a blue glass bead, the sort that you hang on babies and camels, to keep off the evil eye.
q|end
r
a|idle|他的意思是：「這兩個在一起，太好了。要小心保護，不要被人嫉妒。」|"These two are so good together," he was saying, "that we'd better look after them, in case somebody's envious."
a|happy|簾子後面的聲音，是公主在笑。她把兩顆珍珠戴回耳朵，把藍珠子戴在手指上。|The sound behind the curtain was the princess laughing. She put the pearls in her ears, and the blue bead on her finger.
a|happy|公主說了今天的第一句話：「爸爸，好了。」國王說：「什麼好了？」|Then she spoke, for the first time that day. "That's settled, Father," she said. "What is?" said the king.
@nadir
g|happy|珍珠後面接一顆玻璃！最便宜的！結果是最好的答案！|Pearl, pearl, and then glass! It's the cheapest of the lot! And it's the best answer!
g|idle|因為珍珠只能比大小。藍珠子不跟它們比。|You can only compare a pearl with a pearl. The bead isn't competing.
@ahd
g|happy|他想的是保護。|He was thinking about how to keep it safe.
g|idle|我家門口也掛了一顆。是別人送的。|There's one by my door, too. Somebody gave it to me.
@vellamo
g|happy|一個銅錢一把的那種！！我天天在賣！！|A handful for a copper!! I sell those every day!!
g|happy|從明天開始漲價！牌子上寫：「公主戴的同一款」！|The price is going up tomorrow! And there'll be a sign: "As worn by the princess"!
@mizan
g|happy|中間空的地方，他放了一顆藍的。|There was a space in the middle, and he put something blue there.
g|surprised|白，藍，白。這樣就畫完了。不能再多了。|White, blue, white. That's the picture finished. You couldn't add another thing.
@chandani
g|happy|藍珠子！！我們家三十三頭都有戴！！|Blue beads!! All thirty-three of mine wear them!!
g|happy|因為牠們每一頭都太可愛了！會被嫉妒！|Because they're all so sweet that people might be envious!
@shirin
g|happy|她笑了！！終於笑了！！|She laughed!! At last!!
g|lovestruck|送珍珠的人好多。會想到怕你被別人嫉妒的，只有一個。|Plenty of men would send pearls. There's only one who'd think of keeping her safe.

# fork
a|happy|國王站了起來。他看了一整天，一樣都沒有看懂。|The king got to his feet. He'd watched all day, and he hadn't understood a thing.
a|idle|國王說：「你們剛才，到底在說什麼？」|"What on earth," he said, "were you two talking about?"
a|happy|後來怎麼樣，有三種說法。你選。|There are three ways to go on from there. You choose.

# end same
s|palace-hall
a|happy|公主走出簾子，把東西一樣一樣擺在桌上，說給爸爸聽。|The princess came out from behind the curtain. She laid the things out on the table, one by one, and explained.
a|idle|公主說：「前面那些人，都在想怎麼贏我。只有他，一直在聽我說什麼。」|"All those others were trying to beat me," she said. "He was the only one who listened to what I was saying."
a|surprised|國王看了看那顆藍珠子，又看了看女兒，也笑了。|The king looked at the blue bead, and he looked at his daughter, and he laughed, too.
s|palace-court
a|idle|結婚那天，那個人先去了城門。他把那一排帽子拿下來，一頂一頂送回主人家。|On the day of the wedding, the man went to the city gate first. He took down the whole row of hats, and carried each one back to its owner.
a|idle|公主問他，為什麼一直穿紅的。他說：「那些帽子沒有人記得。我想要有人看到。」|The princess asked him why he always wore red. "Nobody remembered those hats," he said. "I wanted somebody to notice."
a|happy|後來，公主也開始穿紅的。大家就叫她紅色的公主。|After that the princess took to wearing red, too. And that's why they call her the Princess in Red.
a|happy|送帽子那一段是我自己加的：老書比較難過，我想讓帽子回家。|I made up the part about returning the hats. The old book's sadder than that. I wanted the hats to go home.
@after
a|happy|端盤子的人，那天也收到了一樣東西。公主親手倒了一杯牛奶給他，加了糖。|The servant with the dish was given something that day, too. The princess poured him a glass of milk herself, with sugar in it.
a|happy|這也是我加的。他走了一整天，總要有人請他喝一杯。|I made that up, too. He'd been on his feet all day. Somebody ought to give him a drink.
@nadir
g|happy|換我出題！不可以說話！|My turn! No talking!
g|idle|（把自己的餅乾剝成兩半，大的推過來，小的留著）|(breaking his biscuit in two, pushing the big half over, and keeping the small one)
a|happy|「我把大的給你」？|"You have the big half"?
g|happy|還有！再看！|There's more! Look again!
a|surprised|……斷掉的邊，兩塊可以合起來。|…The broken edges fit together.
g|happy|對！所以不管大的小的，本來就是同一塊！我想了整段故事！|Yes! So it doesn't matter which is bigger, they came from the same biscuit! I've been working on it all through the story!
a|happy|（把兩塊合起來，又分開，把大的推回去）|(fitting them together, and parting them again, and pushing the big half back)
g|surprised|咦！！你怎麼這樣回答！！|Hey!! You can't answer like that!!
@ahd
g|idle|（把茶杯拿起來，喝完，倒過來放在桌上）|(picking up her cup, drinking it to the last drop, and turning it upside down)
a|idle|「喝完了」？|"I've finished"?
g|idle|（搖搖頭，指指杯子底下的那一圈水印）|(shaking her head, and pointing to the ring that the cup has left)
a|surprised|……每次你坐的地方，桌上都有這個圈。|…There's always a ring like that, where you sit.
g|happy|嗯。我每次都坐這裡。|Mm. I always sit here.
a|happy|那我不擦掉了。|Then I shan't wipe it off.
g|happy|（點頭）|(nodding)
@vellamo
g|happy|我也來！我做得到！不說話！|Let me! I can do it! No talking!
g|happy|（放一粒鹽。放一顆椰棗。放一枚外國的銅錢。指門。指椅子。）|(putting down a grain of salt, and a date, and a foreign coin. Pointing at the door. Pointing at the chair.)
a|idle|我想想……「我去了賣鹽的地方，賣椰棗的地方，很遠的地方……」|Let me see… "I've been where the salt comes from, and where the dates come from, and a very long way off…"
a|happy|「……然後都會從那個門，回到這張椅子。」|"…And I always come back through that door, to this chair."
g|happy|啊啊啊憋死我了！！對！！全對！！|Aaah, I nearly burst!! Yes!! All correct!!
g|happy|我不說話的時間破紀錄了！剛才有沒有人數！|That's the longest I've ever been quiet! Was anybody counting?!
@mizan
g|idle|（在桌上放了一片葉子。過一下，又把它轉了半圈。）|(putting a leaf on the table. After a moment, he turns it half round.)
a|idle|葉子……轉了半圈，尖尖的對著我。|A leaf… And now that you've turned it, the point's towards me.
g|happy|嗯。|Mm.
a|idle|「風往這邊吹」？|"The wind's blowing this way"?
g|happy|差一點。它本來對著窗戶。|Nearly. It was pointing at the window.
a|surprised|……「想看的東西，換地方了」？|…"There's something else that I'd rather look at"?
g|happy|今天的故事，比外面好看。|Today's story's better than what's outside.
@chandani
g|happy|我要！我要！我有準備！|Me! Me! I've got one ready!
g|happy|（放一根蘿蔔。放兩根蘿蔔。放三根蘿蔔。）|(putting down a carrot. Then two carrots. Then three.)
a|happy|「一輩子有六天」？|"Life's six days long"?
g|happy|不是！！|No!!
a|idle|「我，你，還有小黑」？|"You, and me, and Blackie"?
g|surprised|哇！！猜對了！！後面那三根都是小黑的！！|Oh!! You got it!! Those last three are all for Blackie!!
a|happy|（拿了一根，放回她手上）|(taking one, and putting it back in her hand)
g|happy|我懂！「回家給牠」！|I know! "Take this home to him"!
@shirin
g|lovestruck|「只有他，一直在聽我說什麼」……這句我要寫在手上……|"He was the only one who listened…" I'm going to write that on my hand…
g|happy|好，換我！（把三條手帕疊好，放在桌上，推過來一條。）|Right, my turn! (folding her three handkerchiefs, laying them on the table, and pushing one over)
a|idle|「借我一條」？|"You're lending me one"?
g|happy|（搖頭，指指自己的眼睛，再指指 Ariadne 的）|(shaking her head, and pointing at her own eyes, and then at Ariadne's)
a|surprised|「你想哭的時候，也可以在我面前哭」？|"You can cry in front of me, too, if you want"?
g|sad|……你怎麼一次就猜對……害我現在就要用了……|…How did you get it in one… Now I need it myself…
a|happy|（把那條手帕推回去）|(pushing the handkerchief back)

# end name
s|palace-hall
a|surprised|歐洲人說她一點都不高興。她站起來說：「不算！我不嫁！」|In Europe they say that she wasn't pleased at all. She stood up. "It doesn't count!" she said. "I won't marry him!"
a|idle|國王說：「你自己說過的話，要算數啊。」公主的臉都白了。|"You gave your word," said the king. The princess went quite pale.
a|idle|那個人看著她，看了一下。他說：「那我也出一題。你猜對了，就不用嫁。」|The man looked at her for a moment. "Then I'll set you one, too," he said. "If you get it right, you needn't marry me."
a|surprised|他說：「我叫什麼名字？明天天亮以前，告訴我。」|"What's my name?" he said. "Tell me before the sun comes up."
s|palace-court-dusk
a|nervous|那天晚上，全城都沒有人睡覺。公主派人一家一家去問。沒有人認識他。|Nobody in the city slept that night. The princess sent from door to door. Nobody knew him.
a|idle|快天亮的時候，有一個女僕問出來了。她小聲告訴了公主。|And then, just before dawn, one of her maids found out. She whispered it to the princess.
s|palace-hall
a|surprised|公主走進大廳，看著他，說出了他的名字。她贏了。她可以不用嫁了。|The princess walked into the hall, and looked at him, and said his name. She'd won. She needn't marry him.
a|happy|他點點頭，轉身要走。公主說：「等一下。現在是我自己選的了。」她把戒指遞給他。|He bowed, and turned to go. "Wait," she said. "Now it's me who's choosing." And she held out the ring.
@after
a|idle|「我自己選的」那一句，是我自己加的。劇本裡，她只說她改變心意了。|"It's me who's choosing" is mine. In the play, she only says that she's changed her mind.
a|sad|問出名字的那個女僕，是跟他套話套出來的。沒有人問過她，那天晚上心裡怎麼想。|The maid had tricked his name out of him. Nobody asks what was in her heart that night.
@nadir
g|surprised|等一下！他本來贏了耶！他把贏的還給她！|Wait! He'd already won! And he gave it back to her!
a|happy|嗯。|Mm.
g|idle|因為那樣的贏，她不高興。所以對他來說，那個不算答對。|Because she wasn't happy with it. So for him, that didn't count as the right answer.
g|happy|他重新出了一題，讓「願意」也變成一個選項！|He set a new question, so that "yes" could be one of the choices!
a|surprised|……對。前面她只有「輸」跟「贏」。|…That's true. Before that, she only had "win" and "lose".
g|happy|題目出得不好，要改題目，不是改學生！我要跟講師說！|If it's a bad question, you change the question, and not the student! I'm going to tell my lecturer that!
@ahd
g|happy|他給她一條路，可以走。|He gave her a way out.
a|happy|嗯。|Mm.
g|happy|她走到門口，自己走回來。這個結尾好。|She got as far as the door, and came back by herself. That's a good ending.
g|headache|可是那個女僕。|But that maid.
a|sad|嗯。|Mm.
g|idle|他相信她，才說的。她拿去告訴別人。……她一定睡不著。|He told her because he trusted her. And she passed it on. …She can't have slept.
g|idle|應該有人要去跟她說，後來沒有事了。|Somebody ought to go and tell her that it turned out all right.
@vellamo
g|happy|全城不睡覺找一個名字！！這一幕一定要有燈籠！！好多燈籠！！|The whole city awake, hunting for a name!! That scene has got to have lanterns!! Hundreds of lanterns!!
a|happy|你會怎麼藏自己的名字？|How would you hide your name?
g|happy|我藏不了！我一進城，三條街都知道我來了！|I couldn't! The moment I'm in the city, three streets know about it!
g|idle|不過我碰過不肯說名字的客人。我都說：「那我叫你什麼？」|I've had customers who wouldn't give a name, though. I always say, "Then what shall I call you?"
a|idle|他們怎麼說？|And what do they say?
g|happy|有一個想了好久，說：「老朋友。」我們第一次見面耶！我馬上打八折！|One thought about it for ages, and said, "Old friend." We'd only just met! I gave him twenty per cent off on the spot!
@mizan
g|idle|他把名字給她猜。|He gave her his name to guess.
a|idle|為什麼是名字呢？|Why his name, do you think?
g|idle|她出的題目，都在問他懂不懂她。他這一題，是問她想不想認識他。|All her questions were asking if he understood her. His asks if she'd like to know him.
a|surprised|……我寫了那麼久，都沒有想到。|…I've been over it so many times, and I never saw that.
g|happy|簾子本來是她的。這次換他站在簾子後面。|It used to be her curtain. This time he was the one behind it.
g|happy|後來兩邊都拉開了。|And in the end, they were both open.
@chandani
g|happy|叫名字最重要了！！|Names are the most important thing!!
a|happy|你每天早上都叫兩遍。|You call them all twice, every morning.
g|happy|嗯！知道名字，就是認識了！認識了，才可以當家人！|Mm! When you know somebody's name, you've met! And you've got to have met, before you can be family!
g|nervous|所以公主本來要嫁給一個不知道名字的人耶。那好可怕喔。|So she was going to marry somebody, and she didn't even know his name. That's scary.
a|surprised|……對。前面都沒有人發現這件事。|…Yes. Nobody had noticed that.
g|happy|她現在知道了！所以她說好！我懂她！|And now she does! So she said yes! I understand her!
@shirin
g|surprised|等一下！！她贏了！！她可以走！！然後她……！！|Wait!! She won!! She could go!! And then she…!!
a|happy|她說等一下。|She said, "Wait."
g|lovestruck|啊啊啊啊啊！！！這個好！！！這個最好！！！|AAAAH!!! That's good!!! That's the best!!!
g|sad|有人願意讓你贏，讓你走……你就不想走了……|When somebody's willing to let you win, and let you go… you don't want to go any more…
a|happy|手帕夠嗎？|Have you got enough handkerchiefs?
g|happy|第二條！還有一條！夠！|That's the second! There's one more! I'm all right!

# end fool
s|palace-court
a|surprised|印度人也有一個不說話的比賽。那裡用的不是珍珠，是手。|There's a contest without words in India, too. They didn't use pearls, there. They used their hands.
a|happy|公主太聰明了，辯論每次都贏。輸的學者很生氣，去找了一個最笨的砍柴人來。|The princess was so clever that she won every debate. The scholars who'd lost were cross. They went and found the stupidest woodcutter they could.
a|happy|學者說：「這位大師在修行，不可以說話。」公主就伸出一根手指頭：「世界是一個。」|"This great master's taken a vow of silence," they said. So the princess held up one finger. The world is one.
a|surprised|砍柴人想：「她要戳我一隻眼睛！」他馬上伸出兩根：「我戳你兩隻！」|"She's going to poke me in the eye!" thought the woodcutter. He held up two. "Then I'll poke you in both!"
a|happy|公主好佩服。她張開五根手指頭：「世界有五種東西。」|The princess was most impressed. She held up her open hand. "The world's made of five things," she meant.
a|surprised|砍柴人想：「她要打我！」他握起拳頭。公主想：「對，五種合在一起，才是一個人。」她嫁了。|"She's going to slap me!" he thought, and made a fist. "Yes," thought the princess, "all five make one person." And she married him.
s|inn-room-dusk
a|nervous|那天晚上，外面有駱駝在叫。公主問是什麼。他連「駱駝」都說不好。她把他趕了出去。|That night a camel bellowed outside. "What's that?" she said. He couldn't even say "camel" properly. She threw him out.
a|idle|他走了好多年，學了好多東西。有一天，他回來敲門。他變成了全印度最會寫詩的人。|He was gone for years, and he studied and studied. And one day he came back, and knocked at the door. He'd become the greatest poet in India.
@after
a|idle|那個人叫迦梨陀娑，是真的詩人。寫得太好了，大家才想像他以前一定很笨。|His name was Kalidasa, and he was a real poet. He was so good that people liked to imagine he'd once been a fool.
a|sad|只是，沒有人寫公主後來怎麼樣。她被騙了，還要自己一個人想明白。|But nobody says what became of the princess. She'd been tricked, and she had to work it out all by herself.
@nadir
g|happy|哈哈哈哈！！她在講宇宙！！他在講眼睛！！|Ha ha ha!! She's talking about the universe!! And he's talking about eyes!!
g|happy|可是兩邊都覺得自己聽懂了！這是最糟糕的實驗結果！|And they both think that they've understood! That's the worst result you can get!
a|happy|你有遇過嗎？|Has that ever happened to you?
g|nervous|有。我上次問講師一個問題，他點頭，我就照做。後來他是在打瞌睡。|Yes. I asked the lecturer something, and he nodded, so I went ahead. It turned out that he was dozing off.
a|surprised|你做了什麼？|What had you asked him?
g|nervous|「我可以把那面牆塗成黑色的嗎？」|"May I paint that wall black?"
@ahd
g|headache|學者騙她，也騙他。兩個人都被騙了。|The scholars tricked her, and they tricked him. They were both tricked.
a|sad|嗯。|Mm.
g|angry|輸了就輸了。輸不起，去找一個無辜的人來。這種人最不行。|If you lose, you lose. They couldn't take it, so they dragged in some poor man who'd done nothing. I can't stand people like that.
g|idle|砍柴人後來有回來。學那麼多年，回來敲門。|But the woodcutter came back. He studied all those years, and then he came and knocked.
a|idle|你喜歡他。|You like him.
g|happy|嗯。他自己去把它變成真的。|Mm. He went and made it true.
@vellamo
g|happy|戳眼睛！！哈哈哈哈我不行了！！|Poke her in the eye!! Ha ha ha, I can't bear it!!
g|happy|我第一次去外國做生意就是這樣！他搖頭，我以為不買，一直降價！|That's just like my first trip abroad! He shook his head, so I thought that he wasn't buying, and I kept dropping the price!
a|surprised|結果呢？|And?
g|happy|他們那裡，搖頭是「好」的意思！！我降了五次！！|Where he comes from, shaking your head means yes!! I dropped it five times!!
g|sad|……他每次都說好，我每次都更便宜。|…Every time he said yes, I made it cheaper.
g|happy|滿分！！這個故事是在演我！！|Full marks!! This story's about me!!
@mizan
g|happy|一根手指頭。她看到宇宙，他看到眼睛。|One finger. She saw the universe, and he saw an eye.
a|happy|同一根手指頭。|And it was the same finger.
g|idle|嗯。我說的話，別人常常也聽成別的。|Mm. People often hear something else, when I say things.
a|idle|你會想解釋嗎？|Do you want to explain?
g|happy|以前會。後來發現，有時候他們聽成的比較好。|I used to. And then I found that sometimes what they heard was better.
g|idle|公主聽到的那一句，本來沒有人說。可是它很好。|What the princess heard, nobody had actually said. But it was good.
@chandani
g|happy|他好可憐！他以為要被打，還是坐在那裡沒有跑！|Poor man! He thought that he was going to be hit, and he still didn't run away!
a|happy|對耶，他很勇敢。|That's true. He was brave.
g|happy|駱駝我也說不好！我剛來的時候，把「駱駝」說成「漂亮」！|I couldn't say "camel" either! When I first came, I said "beautiful" instead!
a|surprised|然後呢？|And what happened?
g|happy|我一整個禮拜都在說：「哇，好大一隻漂亮！」大家都好高興！沒有人告訴我！|For a whole week I went about saying, "Oh, what a big beautiful!" Everyone was so pleased! Nobody told me!
g|idle|公主應該教他的。教一下就會了。|She should have taught him. He'd soon have picked it up.
@shirin
g|happy|哈哈哈哈！！我以為在看愛情故事！！結果在看吵架！！|Ha ha ha!! I thought that it was a love story!! And it was a fight!!
g|nervous|等一下，那我跟 Kamran……他上次對我舉了兩根手指頭……|Wait, what about me and Kamran… Last time, he held up two fingers at me…
a|nervous|什、什麼時候？|W-when?
g|nervous|他在錢莊門口！我想了三天！「我們兩個」？「兩點見」？|At the door of the bank! I've been thinking about it for three days! "The two of us"? "See you at two"?
a|idle|他手上有拿東西嗎？|Was he carrying anything?
g|surprised|……他來領錢。他要領兩百。|…He'd come to take out some money. Two hundred.
`
});
