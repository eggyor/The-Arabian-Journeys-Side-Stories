/* 〈長髮公主〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   從仙女的角度看:她怕失去女孩,才蓋了沒有門的塔。第五段停在她拿起剪刀的那一刻。 */
TEA.stories.push({
  id: 'long-hair',
  title: '長髮公主|Rapunzel',
  blurb: '高塔沒有門，只有一扇窗。女孩把長髮放下來，仙女就爬上去。她為什麼要蓋這樣的塔？|The tower has no door, only a window. The girl lets down her hair, and the fairy climbs up. Why would anyone build a tower like that?',
  region: 'europe', place: '德國、法國與義大利|Germany, France and Italy',
  origin: '歐洲童話。大約四百年前，義大利的巴西萊先寫下來。後來法國的拉福斯夫人寫了仙女的版本，傳到德國，格林兄弟把它收進了童話集。|A European fairy tale. An Italian, Basile, wrote it down about 400 years ago. Later a Frenchwoman, Mademoiselle de La Force, told it with a fairy. That version reached Germany, and the Brothers Grimm put it in their collection.',
  history: '抓走女孩的人一直在變。義大利是吃人的女妖，法國是仙女，格林兄弟後來改成女巫，越改越壞。女孩的名字倒是沒變，都是一種青菜。用長髮當梯子的情節，一千年前的波斯史詩《列王紀》裡就有了。|The one who takes the girl keeps changing. In Italy she\'s an ogress, and in France a fairy. The Grimms ended up calling her a sorceress, and she got nastier each time. The girl is always named after a plant you can eat, though. Letting down long hair for a lover to climb is already in the Shahnameh, the Persian epic, a thousand years ago.',
  parts: ['隔壁的花園', '沒有門的塔', '窗邊的歌', '晚上的客人', '剪刀'],
  endings: [
    { id: 'desert', title: '荒野裡的歌|A Song in the Wild', hint: '德國的說法：他們要走好多年，才找得到對方。|As told in Germany: it takes them years to find each other.', source: '格林童話|the Brothers Grimm' },
    { id: 'acorns', title: '三顆橡實|Three Acorns', hint: '義大利的說法：她沒有等誰來救，自己先跑了。|As told in Italy: she doesn\'t wait to be rescued.', source: '義大利，巴西萊《五日談》|Basile\'s Pentamerone, Italy' },
    { id: 'chariot', title: '仙女的馬車|The Fairy\'s Carriage', hint: '法國的說法：這一次，仙女後悔了。|As told in France: this time, the fairy\'s sorry.', source: '法國，拉福斯夫人〈佩西內特〉|Persinette, by Mademoiselle de La Force, France' }
  ],
  script: `
# open
a|idle|今天說一個住在高塔上的女孩。她的頭髮好長，長到可以當梯子。|Today it's about a girl in a tall tower. Her hair's so long that you can climb it like a ladder.
a|idle|不過我最想說的，是把她關起來的那個仙女。|But the one I really want to talk about is the fairy who shut her in.
@nadir
g|surprised|當梯子？頭髮要多長？|Like a ladder? How long is it?
a|idle|大概十個人躺下來那麼長。|About as long as ten people lying head to foot.
g|happy|等一下，我算一下要留幾年！|Hold on, I'm working out how many years that takes!
@ahd
g|angry|把人關起來的，你想說她？|You want to talk about the one who locked her up?
a|nervous|嗯。我想知道她怎麼會變成那樣。|Mm. I want to know how she came to do it.
g|idle|好。我先聽。生氣等一下再說。|All right. I'll listen first, and be angry later.
@vellamo
g|happy|幫壞人說話！這個我喜歡！|Sticking up for the villain! I like it!
a|nervous|我沒有說她是對的。|I'm not saying she was right.
g|happy|我知道！所以才有意思！|I know! That's what makes it interesting!
@mizan
g|happy|高塔。一條直的線，上面有一個小小的方形。|A tower. A straight line, with a little square at the top.
a|idle|還有一條彎彎的，從方形裡面垂下來。|And a wavy one, hanging out of the square.
g|surprised|那條是頭髮？|Is that the hair?
@chandani
g|surprised|頭髮當梯子？！那不會痛嗎？！|They climb up her hair?! Doesn't that hurt?!
a|nervous|我每次都在想這個。|I wonder about that every time.
g|nervous|我光是梳頭髮，就會叫了……|I yell just from combing mine…
@shirin
g|happy|長髮！高塔！一定有王子對不對！|Long hair! A tower! There's a prince, isn't there!
a|happy|有。可是要等到第四段。|There is. You've got to wait till part four, though.
g|surprised|那麼後面？！好，我忍！|That late?! All right, I'll be brave!

# recap
a|idle|前面我很快說一次。|I'll go quickly over the first part.
s|private-courtyard
a|idle|一對夫妻偷摘了仙女花園裡的菜，仙女要他們拿剛出生的女兒來換。|A couple stole some greens from a fairy's garden. In return, she took their newborn daughter.
a|idle|仙女把女孩養大。因為怕失去她，就讓她住進一座沒有門的塔。|The fairy brought her up. She was so afraid of losing her that she put her in a tower with no door.
a|idle|女孩把長髮放下來，仙女就爬上去。後來王子也學會了。|The girl let down her hair, and the fairy climbed up. Then a prince learned the trick.
a|idle|有一天，仙女發現了。她一隻手抓著頭髮，一隻手拿起剪刀。|One day the fairy found out. She took hold of the hair in one hand, and a pair of scissors in the other.
@nadir
g|happy|我算出來了！要留一百年以上！|I worked it out! It'd take over a hundred years to grow!
g|idle|所以那個仙女一定有用魔法。說吧。|So the fairy must have used magic. Go on.
@ahd
g|idle|我記得。我還沒有生完氣。|I remember. I'm not done being angry.
g|idle|不過說吧。|But go on.
@vellamo
g|idle|我上次回去，把庫房的鑰匙多打了一副給學徒。|After last time, I had a spare storeroom key made for my apprentice.
g|happy|都是你害的！快說！|That's your doing! Go on!
@mizan
g|idle|我畫了那座塔。後來幫它加了一個門。|I drew that tower. And then I gave it a door.
g|happy|好看多了。說吧。|It looks much better. Go on.
@chandani
g|happy|我今天綁了辮子來！這樣就不怕人家爬！|I've come in plaits today! So nobody can climb me!
a|surprised|……辮子好像比較好爬。|…I think plaits are easier to climb.
@shirin
g|happy|剪刀！停在剪刀那裡！我記得！|The scissors! You stopped at the scissors! I remember!
g|nervous|這幾天我剪線頭都會緊張！快說！|I've been nervous about cutting threads all week! Go on!

# 1
s|private-courtyard
a|idle|從前有一對夫妻，快要有小孩了。隔壁住著一個仙女。|Once there was a couple who were expecting a baby. A fairy lived next door.
a|idle|仙女的花園裡什麼都有，可是牆好高，從來沒有人進去過。|The fairy's garden had everything in it. But the wall was high, and nobody ever went in.
a|happy|太太從窗戶看到一片萵苣，好綠，好新鮮。她想吃得睡不著。|From her window the wife saw some salad greens, so fresh that she couldn't sleep for wanting them.
a|idle|先生半夜爬過牆，偷拔了一把。太太吃完，第二天更想吃了。|That night her husband climbed the wall, and stole a handful. The next day she wanted even more.
s|private-courtyard-dusk
a|surprised|他又去了一次。這次，仙女就站在牆邊等他。|So he went again. This time the fairy was waiting by the wall.
a|idle|仙女說：「你要多少都可以拿。可是孩子出生以後，要給我。」|"Take as much as you want," said the fairy. "But when the baby's born, you'll give it to me."
a|sad|先生太害怕了，就說好。書上沒有寫，他回家怎麼跟太太說。|He was so frightened that he said yes. The book doesn't say how he told his wife.
@nadir
g|surprised|一把青菜換一個小孩？！這個不等於！|A handful of salad for a baby?! That doesn't balance!
g|idle|而且仙女什麼都有。她為什麼想要小孩？|And the fairy's got everything. Why would she want a baby?
@ahd
g|angry|偷東西，賠東西。不可以拿小孩賠。|If you steal, you pay it back. You don't pay with a child.
g|angry|他答應得太快了。|He said yes far too fast.
@vellamo
g|nervous|千萬不要在半夜、站在人家牆上的時候談生意！|Never do business in the middle of the night, on top of somebody's wall!
g|idle|仙女一開口就要孩子。她等這個機會等好久了吧。|She asked for the baby straight off. I bet she'd been waiting for this.
@mizan
g|idle|她的花園什麼都有，牆好高，沒有人進去過。|She's got everything in that garden, and a high wall, and nobody's ever been in.
g|sad|那就只有她一個人在裡面。|So she's the only one in there.
@chandani
g|sad|不可以拿小寶寶換！給她小蘿蔔就好了啊！|You can't swap a baby! Give her a radish!
g|idle|萵苣我知道！小驢子也會為了那個爬牆！|I know about salad greens! The donkeys would climb a wall for them, too!
@shirin
g|angry|這種合約在我們錢莊，當場就作廢！|At our bank, we'd tear that contract up on the spot!
g|sad|而且沒有問過太太！她隔天早上知道了怎麼辦……|And nobody asked his wife! What did she do, when he told her in the morning…

# 2
s|private-courtyard
a|idle|孩子出生那天，仙女來了。她幫女孩取名叫萵苣，就是那種菜。|The day the baby was born, the fairy came. She named her Rapunzel. It's what those greens were called.
a|happy|仙女對她很好。給她最軟的衣服，教她唱歌，每天幫她梳頭。|The fairy was good to her. She gave her soft clothes, and taught her to sing, and combed her hair.
a|idle|女孩越長越好看。她開始會爬到樹上，看牆外面有什麼。|The girl grew lovelier every year. She began to climb the trees, to see what was over the wall.
a|sad|仙女看到了，那天晚上沒有睡著。她怕有一天，女孩會走掉。|The fairy saw her, and didn't sleep that night. She was afraid that one day the girl would go.
s|forest
a|idle|女孩十二歲那年，仙女帶她到森林裡，讓她住進一座塔。|When the girl was twelve, the fairy took her to the forest, and put her in a tower.
a|idle|塔沒有門，也沒有樓梯。只有最上面有一扇小窗。|It had no door, and it had no stairs. There was only one little window, right at the top.
a|sad|如果是我寫，會先寫仙女砌最後一塊磚的時候，手有沒有停一下。|If I were writing it, I'd ask if her hand stopped for a moment, before the last brick.
@nadir
g|nervous|沒有門，也沒有樓梯，那失火怎麼辦？|No door, and no stairs? What if there's a fire?
g|idle|蓋的人沒有想到裡面的人要怎麼出來。她只想到外面的人不能進去。|She never thought about how to get out. She only thought about nobody getting in.
@ahd
g|angry|對她好，跟關起來，不能放在一起算。|Being kind to her doesn't make up for locking her in.
g|idle|十二歲。她會記得外面的樣子。|She's twelve. She'll remember what it's like outside.
@vellamo
g|idle|仙女看到她在看牆外面，就睡不著了。這個我有點懂。|The fairy saw her looking over the wall, and couldn't sleep. I sort of understand that.
g|sad|可是你應該幫她準備鞋子，不是把門拆掉啊。|But you ought to get her some good shoes. You don't take away the door.
@mizan
g|sad|她先有一道牆。後來把牆變得更窄，更高。|First she had a wall. Then she made it narrower, and taller.
g|idle|怕的時候畫出來的東西，都會越來越小。|When you're frightened, everything you draw comes out smaller.
@chandani
g|sad|只有一個窗戶……那要怎麼跑步……|There's only one window… Where's she supposed to run…
g|idle|小驢子關在裡面三天，就會開始踢牆壁。|If you shut a donkey in for three days, it starts kicking the walls.
@shirin
g|surprised|名字叫萵苣？！她認真的嗎？！|She called her Salad?! Seriously?!
g|sad|……每次叫她，就想起她是怎麼來的。這樣取名字好寂寞。|…Every time she called her, she'd remember how she got her. It's such a lonely way to name somebody.

# 3
s|sky
a|idle|塔裡什麼都不缺，有漂亮的衣服，有好吃的東西。|There was everything in the tower: pretty clothes, and good things to eat.
a|idle|女孩的頭髮一直沒有剪。編成辮子，可以從窗口一直垂到地上。|Nobody ever cut the girl's hair. When she plaited it, it reached from the window all the way to the ground.
a|idle|仙女每天來，都在塔下喊：「萵苣，把頭髮放下來。」|Every day the fairy came, and called up from below. "Rapunzel, let down your hair."
a|idle|女孩把頭髮繞在窗鉤上，放下去。仙女就抓著頭髮爬上來。|The girl wound it round a hook by the window, and let it fall. And the fairy climbed up.
a|happy|其他時候，女孩就自己唱歌。她把看到的鳥，一隻一隻編進歌裡。|The rest of the time, the girl sang. She put every bird that she saw into a song.
a|happy|波斯有一首好老的詩，也有這樣的長髮。可是那個人捨不得爬。|There's a very old Persian poem with long hair like that in it. But that man couldn't bear to climb it.
a|happy|他說：「你會痛。」然後自己拿了一條繩子出來。|"It'd hurt you," he said. And he got out a rope.
@nadir
g|idle|繞在鉤子上，頭皮就不用出力了。這個設計有想過。|If it goes round a hook, there's no pull on her head. Somebody's thought about that.
g|happy|波斯那個人更好！他自己帶繩子！|But I like the Persian one better! He brought his own rope!
@ahd
g|happy|帶繩子的那個，很好。|The one with the rope. Good.
g|idle|仙女有魔法。她可以變一條梯子。她沒有。|The fairy's got magic. She could've made a ladder, and she didn't.
@vellamo
g|happy|出門帶繩子！波斯那位是專業的！|He carries a rope! That Persian's a professional!
g|idle|仙女每天都來耶。蓋得那麼高，結果自己每天爬。|She comes every single day, though. She built it that high, and she's the one who has to climb it.
@mizan
g|idle|辮子是路。塔沒有門，路就長在她身上。|The plait's a road. There isn't a door, so the road had to grow on her.
g|sad|可是她自己不能走那條路。|But she's the only one who can't use it.
@chandani
g|happy|波斯的那個人好好！他怕她痛！|The Persian man's so nice! He didn't want to hurt her!
g|idle|仙女有沒有問過她會不會痛？|Did the fairy ever ask her if it hurt?
a|sad|……書上沒有。|…Not in the book.
@shirin
g|lovestruck|「你會痛」！！波斯人！！我就知道！！|"It'd hurt you"!! Persians!! I knew it!!
g|happy|那個人我要了！你可以繼續說德國的了！|I'll have him! You can carry on with the German one!

# 4
s|forest-dusk
a|idle|有一天，一個王子騎馬經過，聽到塔上有人唱歌。|One day a prince came riding by, and heard somebody singing in the tower.
a|idle|他繞了好幾圈，找不到門。回家以後，還是一直想那個歌聲。|He went round and round, and couldn't find a door. He went home, and couldn't stop thinking about that voice.
a|idle|他天天來聽。有一天他躲在樹後面，看到仙女是怎麼上去的。|He came to listen every day. And one day, from behind a tree, he saw how the fairy got up.
a|nervous|等天黑了，他也在塔下喊：「萵苣，把頭髮放下來。」|He waited till dark. Then he stood under the tower, and called, "Rapunzel, let down your hair."
a|surprised|女孩看到上來的是別人，嚇了一大跳。她好多年沒有看過別人了。|She got a terrible fright when she saw who it was. She hadn't seen anybody else for years.
s|sky-dusk
a|idle|王子說：「我聽到你唱歌，就沒有辦法不來。」他們聊到天快亮。|"I heard you singing," said the prince, "and I had to come." They talked until it was nearly morning.
a|happy|後來他每次來，都帶一束絲線。女孩要自己編一條梯子，走下去。|After that he brought her a skein of silk each time. She was going to weave herself a ladder, and walk down.
@nadir
g|surprised|他為什麼不一次帶一條繩子來？！|Why didn't he just bring a rope?!
a|surprised|……大家都這樣問。|…Everybody asks that.
g|happy|波斯那個人就會！|The Persian one would've!
@ahd
g|angry|他學仙女的聲音騙她。不好。|He copied the fairy's voice to trick her. I don't like it.
g|happy|梯子她自己編。這個好。|She's making the ladder herself, though. I like that.
@vellamo
g|happy|每次一束絲線！這樣他就每次都有理由來！這個人會做生意！|One skein at a time! So he's always got a reason to come back! He'd do well in business!
g|surprised|啊，不對，她在等著出去耶！你給我一次帶完！|Oh, but wait, she's stuck in there! Bring the lot, you!
@mizan
g|happy|她在做另一條路。這次不是長在她身上的。|She's making another road. This one doesn't grow on her.
g|idle|絲線一根一根放進去。那種樣子，我想看。|One thread after another. I'd like to see that.
@chandani
g|happy|她有朋友了！終於有人陪她聊天！|She's got a friend! There's somebody to talk to at last!
g|nervous|可是他怎麼不敲一下……啊，沒有門。|He could've knocked first, though… Oh. There's no door.
@shirin
g|lovestruck|來了！第四段！「沒有辦法不來」！！|Here he is! Part four! "I had to come"!!
g|idle|不過先學別人的聲音騙她開門，這個要扣一點。|But he did copy somebody's voice to get in. I'm taking a point off for that.

# 5
s|sky-dusk
a|idle|梯子編到一半的時候，有一天，仙女又爬上來了。|The ladder was half done. One day the fairy came climbing up again.
a|surprised|女孩隨口問：「為什麼拉你上來，比拉王子重那麼多？」|"Why are you so much heavier to pull up than the prince?" asked the girl, without thinking.
a|nervous|話說出來，兩個人都安靜了。|And then neither of them said a word.
a|sad|仙女看到床底下的絲線，也看到那條編到一半的梯子。|The fairy saw the silk under the bed. She saw the ladder, half made.
a|sad|她說：「我把你跟全世界分開，你還是找到了一個人。」|"I kept you away from the whole world," she said, "and you still found somebody."
a|sad|這一句是我自己加的：她本來想問，你是不是要走了。|This line's my own: she'd wanted to ask, are you going to leave me?
a|idle|仙女一隻手抓住頭髮，一隻手拿起剪刀。|The fairy took hold of the hair in one hand, and a pair of scissors in the other.
@nadir
g|nervous|她問重量！因為她真的想知道！我也會這樣說溜嘴！|She asked about the weight! She really wanted to know! I'd have let it slip, too!
g|sad|……姊，剪刀先放下啦。|…Can she put the scissors down?
@ahd
g|idle|她怕的事情，是她自己做出來的。|The thing she's afraid of is her own doing.
g|angry|有門的話，那個女孩說不定晚上會回來。|If there'd been a door, that girl might have come home at night.
@vellamo
g|nervous|啊啊，說溜嘴了！我學徒也是這樣！藏了半天，自己講出來！|Oh no, she's let it slip! My apprentices do that! They hide it for days, and then they tell me themselves!
g|sad|仙女應該先坐下來喝杯茶的。拿著剪刀不能談事情。|The fairy ought to sit down and have a cup of tea. You can't talk with scissors in your hand.
@mizan
g|sad|剪斷了，仙女自己也上不來了。|If she cuts it, she can't get up there again, either.
g|idle|她沒有想到這個。那是她唯一的路。|She hasn't thought of that. It's the only road she's got.
@chandani
g|nervous|不要剪！好好講！|Don't cut it! Talk to her!
g|sad|仙女是不是在哭？我覺得她在哭。|Is the fairy crying? I think she's crying.
@shirin
g|sad|「你是不是要走了」……這句她怎麼不說出來……|"Are you going to leave me…" Why doesn't she just say it…
g|nervous|剪刀！等一下！大家先冷靜！|The scissors! Wait! Everybody calm down!

# fork
a|idle|拿起剪刀以後，三個國家的人說得都不一樣。|What happens to the scissors depends on which country you're in.
a|sad|我每次說到這裡，都希望她先放下來一下。|Every time I get here, I wish she'd put them down for a moment.
a|idle|你想聽哪一個？|Which one would you like?

# end desert
s|sky-dusk
a|sad|她剪下去了。她把女孩送到好遠的荒野，丟在那裡。|She cut it. Then she took the girl far away into the wild, and left her there.
a|nervous|晚上王子來了。仙女把剪下來的辮子放下去，讓他爬上來。|That night the prince came. The fairy let down the plait that she'd cut off, and he climbed it.
a|sad|仙女說：「你的小鳥不在了。」王子跳下塔，荊棘刺傷了他的眼睛。|"Your little bird's gone," said the fairy. The prince leapt from the window, and thorns hurt his eyes.
a|sad|他看不見了，在森林裡走了好幾年。|He couldn't see any more. He wandered the forests for years.
s|caravan-road
a|surprised|有一天，他聽到有人在唱歌。歌裡有好多鳥。|Then one day he heard somebody singing. There were a great many birds in the song.
a|happy|是她。她已經學會自己蓋房子、找水喝，還生了一對雙胞胎。|It was her. She'd learned to build a house, and find water. And she'd had twins.
a|happy|她抱著他哭。眼淚掉進他的眼睛裡，他就看見了。|She held him, and cried. Her tears fell into his eyes, and he could see.
@after
a|sad|故事後來沒有再說到仙女。|The story never mentions the fairy again.
a|sad|辮子放下去以後就沒有了，她是怎麼下塔的，沒有人知道。|She'd let the plait go. Nobody knows how she got down from that tower.
a|sad|說不定她還在上面。蓋塔的人，最後自己住進去了。|Perhaps she's still up there. She built it, and in the end she was the one who lived in it.
@nadir
g|surprised|對耶！頭髮剪了，又沒有樓梯！她下不來！|That's right! The hair's cut off, and there aren't any stairs! She can't get down!
a|sad|嗯。我想了好久才發現的。|Mm. It took me ages to notice.
g|idle|她是仙女，應該可以飛吧。|She's a fairy, though. She can probably fly.
a|idle|那她以前為什麼要爬？|Then why did she always climb?
g|surprised|……對。她可以飛，可是她每天都用爬的。|…Right. She could fly, but she climbed up every day.
g|sad|她是不是喜歡有人放頭髮下來等她？|Do you think she liked having somebody let it down for her?
@ahd
g|happy|她自己蓋了房子。|She built her own house.
a|happy|嗯。她從來沒有學過。|Mm. Nobody had ever taught her how.
g|idle|被丟在荒野，還帶著兩個小孩。她比王子厲害。|She was left in the wild, with two babies. She's tougher than he is.
a|idle|王子也走了好幾年。|He did walk for years.
g|idle|嗯。看不見還一直走。……也可以。|Mm. He couldn't see, and he kept on walking. …He'll do.
g|angry|仙女我還是生氣。|I'm still angry with the fairy.
a|sad|我知道。|I know.
@vellamo
g|sad|「你的小鳥不在了」……她說這句的時候，自己也沒有小鳥了吧。|"Your little bird's gone…" It was her little bird, too, though.
a|sad|嗯。她把兩個人的都剪掉了。|Mm. She cut it off for both of them.
g|idle|氣頭上做的決定就是這樣，價錢都是後來才看到。|That's what happens when you decide things in a temper. You only see the price later.
g|happy|不過那個女孩！荒野求生，還帶雙胞胎！|But that girl! Surviving in the wild, with twins!
g|happy|她來我商隊，我直接讓她管補給！|If she joined my caravan, I'd put her in charge of supplies!
a|happy|九十分？|Ninety points?
g|happy|九十四！仙女那邊沒交代，扣六分！|Ninety-four! Six off, for never telling us about the fairy!
@mizan
g|idle|他看不見的時候，是用聽的找到她。|He couldn't see, and he found her by listening.
a|idle|第一次也是。他先聽到歌。|It was like that the first time, too. He heard the song first.
g|happy|那他本來就不需要眼睛。|Then he never needed his eyes for it.
a|surprised|……真的耶。|…That's true.
g|idle|歌裡的鳥變多了。她在塔上只看得到飛過去的。|There were more birds in the song by then. From the tower, she only saw the ones that flew past.
g|happy|後來她可以走過去看。|Afterwards, she could walk over and look.
@chandani
g|sad|他看不見，還一個人走了那麼久……有沒有人牽他……|He couldn't see, and he was all by himself… Did anybody hold his hand…
a|sad|書上沒有寫。我希望有。|The book doesn't say. I hope so.
g|happy|一定有驢子帶他！驢子會認路！|A donkey must have led him! Donkeys know the way!
a|happy|那就當作有一隻。|Let's say there was one, then.
g|happy|雙胞胎耶！一次兩個小寶寶！|And twins! Two babies at once!
g|idle|他們家一定有門。我希望有好多個門。|I bet their house has a door. I hope it's got lots of doors.
@shirin
g|sad|好幾年……唱著唱著，他就聽到了……|All those years… And she was singing, and he heard her…
a|sad|手帕在這裡。|Here's a handkerchief.
g|sad|眼淚掉進眼睛裡就好了……這種事只有故事裡才有……|Her tears fell in his eyes, and he could see… That only happens in stories…
g|idle|可是我覺得有一點是真的。有人為你哭，你真的會比較看得清楚。|There's something true in it, though. When somebody cries for you, you do see things more clearly.
a|surprised|……你怎麼會說出這種話。|…Where did you get that from?
g|happy|我平常就很會！只是我說太多，你沒有注意到！|I say things like that all the time! I just talk so much that you miss them!

# end acorns
s|sky-dusk
a|nervous|義大利的說法裡，她不是仙女，是會吃人的女妖。|In Italy she isn't a fairy. She's an ogress, and she eats people.
a|idle|女妖放下剪刀，冷笑了一下。|The ogress put down the scissors, and gave a cold laugh.
a|idle|女妖說：「你跑不掉的。除非你找到廚房梁上那三顆橡實。」|"You can't run away," she said. "Not unless you find the three acorns up in the kitchen rafters."
a|happy|……她自己說出來了。那天晚上，女孩就把橡實拿走了。|…So she told her. And that very night, the girl took them.
s|forest-dusk|wind
a|idle|梯子只編了一半，剩下的他們用跳的。兩個人手牽手跑，女妖在後面追。|The ladder was only half made, so they jumped the rest. They ran hand in hand, with the ogress behind.
a|surprised|女孩丟出第一顆，變成一隻大狗。女妖丟麵包給牠吃。|The girl threw the first acorn. It turned into a huge dog. The ogress tossed it some bread.
a|surprised|第二顆變成獅子。女妖披上一張驢皮，獅子嚇跑了。|The second became a lion. The ogress put on a donkey's skin, and frightened it away.
q|第三顆變成什麼？|What did the third one turn into?
o|一隻狼|A wolf
a|surprised|狼，對了！狼不怕驢子。狼最喜歡驢子了。|A wolf is right! Wolves aren't afraid of donkeys. They're very fond of them.
o|另一座塔|Another tower
a|surprised|把女妖關進塔裡，好主意！不過書上是狼，牠最喜歡驢子了。|Shut the ogress in it! Good idea! But in the book it's a wolf, and wolves love donkeys.
o|就是一顆橡實|Just an acorn
a|happy|那他們就慘了。是一隻狼。狼最喜歡驢子了。|Then they'd have been in trouble. It's a wolf, and wolves are very fond of donkeys.
q|end
r
a|nervous|女妖還披著驢皮，來不及脫。狼一口就把她吞下去了。|The ogress was still in her donkey skin, with no time to take it off. The wolf swallowed her in one gulp.
@after
a|sad|那張驢皮原本是一隻驢子的。牠那天只是在田裡吃草。|That skin had belonged to a donkey. It was only out in the field that day, eating grass.
a|sad|故事跑得太快，沒有人停下來看牠。|The story was running so fast that nobody stopped to look.
@nadir
g|happy|她自己把密碼說出來了！|She gave away the password herself!
a|happy|嗯。說得好得意。|Mm. She was so pleased with herself.
g|idle|跟女孩說溜嘴剛好一樣。兩個人都說溜嘴一次。|It's just like the girl letting it slip. They did it once each.
a|surprised|……我沒有發現。|…I hadn't noticed that.
g|happy|三顆是有順序的！前兩顆她都躲過，最後被自己的辦法害到！|And there's an order to it! She got past the dog and the lion, and then her own trick got her!
g|happy|這個結構很漂亮！|That's very neatly built!
@ahd
g|happy|她沒有等。橡實一到手，當天晚上就走。|She didn't wait. She got the acorns, and she left that night.
a|happy|王子這次只有跟著跑。|The prince just ran along with her.
g|idle|跟得上就好。|He kept up. That's enough.
g|headache|驢子不該死。|The donkey shouldn't have died.
a|sad|嗯。|Mm.
g|idle|……這個不要跟 Chandani 說。|…Don't tell Chandani about this one.
a|nervous|我換一張皮跟她說。|I'll give her a different skin.
@vellamo
g|happy|哈哈哈！「你跑不掉的，除非——」！反派都忍不住要講！|Ha ha ha! "You can't run away, unless…" Villains just can't help themselves!
a|happy|不講的話，故事就停在那裡了。|If she hadn't, the story would've stopped right there.
g|happy|這個版本節奏好快！我喜歡！追趕的戲就是要一樣一樣丟！|This one really moves! I love it! That's how you do a chase, throw one thing after another!
g|idle|不過同情心都沒了。女妖被吃掉，大家就拍手。|There's no room to feel sorry for anyone, though. The ogress gets eaten, and everyone claps.
a|sad|嗯。所以法國人才把她改成仙女吧。|Mm. Perhaps that's why the French made her a fairy.
g|happy|八十八分！市集上講這個，保證收得到錢！|Eighty-eight! Tell this one at the market, and you're sure to get paid!
@mizan
g|happy|三顆一樣的東西，裡面都不一樣。|Three things that look the same, and they're all different inside.
a|idle|橡實本來就是這樣。每一顆都裝著一棵樹。|Acorns are like that. There's a tree in every one.
g|idle|女妖換了形狀，去騙獅子。然後忘記換回來。|The ogress changed her shape to fool the lion. And then she forgot to change back.
g|sad|裝成別的東西太久，就會被當成那個東西。|If you pretend to be something for too long, that's what people take you for.
a|surprised|……這句好像可以放在好多故事裡。|…That'd fit a lot of stories.
g|happy|你可以寫。我不收錢。|You can have it. I don't charge.
@chandani
g|surprised|驢皮？！！哪裡來的驢皮？！！|A donkey's skin?!! Where did she get a donkey's skin?!!
a|nervous|……我、我說錯了。是一條毯子。灰色的。|…I, I got that wrong. It was a blanket. A grey one.
g|nervous|真的？|Really?
a|nervous|嗯。毛毛的毯子。|Mm. A furry blanket.
g|happy|喔！那隻驢子在旁邊看對不對！牠把毯子借她的！|Oh! So the donkey was just standing by! It lent her the blanket!
a|sad|……對。牠後來回去吃草了。|…Yes. And then it went back to its grass.
g|laughing|太好了！哇嘎嘎！狼咬到一嘴毛毯！|Hooray! Wakakaka! The wolf got a mouthful of blanket!
@shirin
g|happy|這個我可以！手牽手一直跑！後面還有獅子！|I like this one! Running hand in hand! With a lion behind them!
a|nervous|你不會怕嗎？|Doesn't it scare you?
g|lovestruck|有人牽著就不會！|Not if somebody's holding my hand!
g|idle|而且這次沒有人受傷，也沒有走散，當天晚上就在一起了。|And this time nobody gets hurt, and nobody gets lost. They're together that very night.
g|happy|偶爾也要有這種的！不用每次都那麼辛苦！|We need one like that now and then! It needn't be such hard work every time!
a|happy|嗯。你今天手帕是乾的。|Mm. Your handkerchief's still dry.

# end chariot
s|sky-dusk
a|sad|她剪下去了。可是她沒有把女孩丟在荒野。|She cut it. But she didn't leave the girl in the wild.
s|shoreline|ocean
a|idle|她把女孩帶到海邊，給她一間小房子，裡面的食物永遠吃不完。|She took her to the seashore, and gave her a little house. The food in it never ran out.
a|idle|過了好幾年，王子聽著歌聲找來了。女孩和一對雙胞胎在等他。|Years went by. The prince heard her singing, and found the house. There she was, with their twins.
a|nervous|仙女知道了，又生氣了。麵包變成石頭，水變成水晶。|The fairy found out, and she was angry again. The bread turned to stone, and the water to crystal.
s|shoreline-dusk|ocean
a|sad|他們什麼都沒有了。四個人就抱在一起，沒有人要走。|They had nothing left. The four of them held on to each other, and not one of them would leave.
a|sad|仙女在遠處看著。她想起女孩小的時候，也這樣抱過她。|The fairy watched from far away. She remembered that the girl used to hold on to her like that.
a|surprised|她駕著一輛金色的馬車來了。她說：「上車吧。我送你們回家。」|She came in a golden carriage. "Get in," she said. "I'll take you home."
a|happy|這一段是我自己加的：仙女回到花園，在那面高牆上開了一扇門。|This bit's my own: the fairy went back to her garden, knocked a hole in that high wall, and put in a door.
@after
a|sad|法國人寫到她心軟，就停了。沒有說女孩有沒有原諒她。|The French story stops when her heart softens. It doesn't say if the girl forgave her.
a|sad|我覺得不用馬上原諒。有門就好，想來的時候可以來。|I don't think she has to, not right away. There's a door now. She can come if she wants to.
@nadir
g|idle|一開始的爸爸媽媽呢？仙女有沒有跟他們說？|What about her first mum and dad? Did the fairy ever tell them?
a|surprised|……沒有。故事裡沒有再說到他們。|…No. The story never goes back to them.
g|idle|他們就住隔壁耶。拆牆的時候一定會聽到。|But they live next door. They'd hear her knocking down the wall.
a|happy|嗯。那應該會有人探頭出來看。|Mm. Then somebody would've put their head out to look.
g|happy|對！然後就要解釋了！她一定很緊張！|Yes! And then she'd have to explain! She'd be so nervous!
a|happy|你幫我想好第四種了。|You've just thought of a fourth ending for me.
@ahd
g|idle|她有來接。|She came for them.
a|idle|嗯。你還生氣嗎？|Mm. Are you still angry?
g|idle|……一半。|…Half.
g|idle|做錯事，回頭去做對的。這樣可以。可是剪掉的那些年，沒有還。|She did wrong, and she went back and put it right. That'll do. But she can't give back those years.
a|sad|嗯。還不了。|Mm. She can't.
g|idle|所以要裝門。以後每天都開著。|So she needs that door. And she's got to leave it open, every day.
a|happy|好。我幫她寫上去。|All right. I'll write that in for her.
@vellamo
g|sad|「上車吧。我送你們回家。」……這種人就是不會說對不起。|"Get in. I'll take you home." …People like that never can say sorry.
a|idle|你覺得那就是道歉？|You think that was her apology?
g|happy|當然！還開了金色的馬車來！那是她最貴的一句對不起！|Of course! She brought a golden carriage! It's the most expensive sorry she had!
g|idle|而且她不是說「回我家」。她說「送你們回家」。|And she didn't say "back to my house". She said "I'll take you home".
a|surprised|……你聽得好仔細。|…You really were listening.
g|happy|九十六分！那扇門加兩分！|Ninety-six! With two extra for the door!
@mizan
g|happy|牆上有一個洞。那個形狀是門。|There's a hole in the wall. And its shape is a door.
a|happy|嗯。最後才有的。|Mm. She got there in the end.
g|idle|她一開始就有牆，沒有門。塔也沒有門。海邊的小房子有嗎？|She had a wall with no door, and a tower with no door. Did the little house by the sea have one?
a|surprised|……有。王子走進去了。|…It did. The prince walked in.
g|happy|那她那時候就開始會了。只是自己不知道。|Then she'd already begun to learn. She just didn't know it.
a|happy|……我也不知道。是你看出來的。|…I didn't know, either. You're the one who saw it.
@chandani
g|sad|仙女那麼怕她走掉……可是關起來，她就更想走啊。|She was so scared that she'd go… But if you shut her in, she only wants to go more.
a|sad|嗯。你的小驢子呢？|Mm. What about your donkeys?
g|happy|我早上都把門打開！晚上牠們會自己回來！|I open the gate every morning! They come home by themselves at night!
a|idle|你不怕牠們不回來嗎？|Aren't you afraid that they won't?
g|nervous|怕啊！每天都怕一下下！|I am! A little bit, every single day!
g|happy|可是回來的時候，就會好高興！|But then they do, and I'm so happy!
a|surprised|……應該叫仙女去跟你學。|…That fairy should take lessons from you.
@shirin
g|sad|她想起小時候那個抱抱……就心軟了……|She remembered those hugs… And she gave in…
a|sad|嗯。她一直都記得。|Mm. She'd remembered all along.
g|idle|我媽每次寫信，最後都問我錢夠不夠用。我在錢莊上班耶。|My mum ends every letter by asking if I've got enough money. I work at a bank.
g|sad|現在想想，她其實是想問我什麼時候回去。|I think what she's really asking is when I'm coming home.
a|surprised|……跟仙女一樣，說不出口的那一句。|…Like the fairy. The thing she couldn't say.
g|happy|我今天就回信！跟她說我下次放假就回去！|I'm writing back today! I'll tell her I'm coming on my next holiday!
`
});
