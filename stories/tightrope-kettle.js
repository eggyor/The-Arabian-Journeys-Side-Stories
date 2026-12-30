/* 〈會走鋼索的茶壺〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   輕鬆好笑的一篇。前五段依最多人知道的童話版,停在收破爛的人想「接下來怎麼辦」。
   結尾:放回廟裡(童話)／先賣掉再逃走(長野、岩手的民間說法)／老和尚的茶壺(茂林寺的傳說)。
   茶席上那個普通的茶壺是這篇的固定笑點,一位客人最多用三次。 */
TEA.stories.push({
  id: 'tightrope-kettle',
  title: '會走鋼索的茶壺|The Tightrope Teakettle',
  blurb: '廟裡買了一個舊茶壺，一放到火上，它就長出腳和尾巴，喊著好燙。後來它找到一份更好的工作。|A temple buys an old kettle. The moment it\'s put on the fire it grows feet and a tail, and shouts that it\'s hot. In the end, it finds a better job.',
  region: 'eastasia', place: '日本|Japan',
  origin: '日本很有名的童話，叫〈文福茶釜〉。故事發生在群馬縣的茂林寺，那座廟是真的，傳說中的茶壺到現在還收在廟裡，門口站著二十一隻狸貓像。十七、十八世紀時，已經有印成書的版本。|A famous Japanese tale, called Bunbuku Chagama. It\'s set at Morin-ji, a real temple in Gunma. They still keep the kettle that\'s said to be the one, and twenty-one statues of tanuki stand at the gate. Printed versions go back to the seventeenth and eighteenth centuries.',
  history: '廟裡自己的傳說比較安靜，說的是一個水永遠倒不完的茶壺。後來民間加上了好燙、好痛、逃跑，再後來才有走鋼索，變成大家最喜歡的樣子。有些地方說變成茶壺的是狐狸。「文福」這兩個字，有人說是水燒開的咕嚕聲，也有人說是「把福氣分給大家」。|The temple\'s own legend is quieter. It tells of a kettle that never ran dry. Then people added the "Hot!" and the "Ouch!" and the running away. The tightrope came later still, and that\'s how everyone likes it best. In some places it\'s a fox who turns into the kettle. "Bunbuku" may be the sound of water bubbling, or it may mean "sharing out good luck".',
  parts: ['舊茶壺', '好痛', '半夜的聲音', '鋼索', '數錢'],
  endings: [
    { id: 'temple', title: '放回架子上|Back on the Shelf', hint: '收破爛的人把茶壺送回廟裡，還帶了一個條件。|The junk man takes the kettle back to the temple, and he\'s got one condition.', source: '日本童話，十九世紀的版本|the Japanese fairy tale, 19th-century versions' },
    { id: 'escape', title: '三兩金子|Three Pieces of Gold', hint: '有人說，前面少說了一段：他們早就認識。|Some say that we\'ve left out a bit. Those two had met before.', source: '長野和岩手的民間說法|folk tellings from Nagano and Iwate' },
    { id: 'monk', title: '倒不完的茶|The Tea That Never Ran Out', hint: '廟裡的人說，變成狸貓的不是茶壺。|At the temple they say that it wasn\'t the kettle who was a tanuki.', source: '茂林寺的傳說|the legend of Morin-ji' }
  ],
  script: `
# open
a|happy|今天的故事，主角是一個茶壺。|The hero of today's story is a kettle.
a|nervous|不是這一個。這一個很普通。我檢查過了。|Not this one. This one's quite ordinary. I've checked.
@nadir
g|surprised|你怎麼檢查的？！|How did you check?!
a|happy|跟它說早安。它沒有回答。|I said good morning. It didn't answer.
g|idle|這個方法不夠嚴格。……我等一下再試一次。|That isn't very rigorous. …I'll try again in a minute.
@ahd
g|idle|（看著桌上的茶壺）|(looking at the teapot on the table)
a|happy|它真的很普通。|It really is quite ordinary.
g|idle|嗯。我先看著。|Mm. I'll keep an eye on it.
@vellamo
g|happy|茶壺當主角！我喜歡！道具終於出頭了！|A kettle for a hero! I love it! Props get their turn at last!
a|happy|而且它真的會上台。|And it really does go on stage.
g|surprised|上台？！表演什麼？！快說！|On stage?! What does it do?! Tell me!
@mizan
g|happy|茶壺的形狀好。圓的，有一個洞，會呼吸。|I like the shape of a kettle. It's round, and it's got a hole, and it breathes.
a|surprised|呼吸？|Breathes?
g|idle|水開的時候。|When the water boils.
@chandani
g|happy|今天有動物嗎？！|Are there any animals today?!
a|happy|有。可是牠先假裝不是動物。|Yes. But at first it's pretending that it isn't one.
g|happy|好聰明！我不會說破！|How clever! I won't give it away!
@shirin
g|happy|今天心情好像很好耶！不是會哭的那種對不對！|You're in a good mood! It isn't one that makes you cry, is it?!
a|happy|不是。今天是好笑的。|No. Today's a funny one.
g|happy|太好了！我只帶了一條手帕！|Oh good! I've only brought one handkerchief!

# recap
a|idle|前面我說快一點。|I'll go quickly over the first part.
s|mosque-courtyard
a|happy|廟裡買了一個舊茶壺，一放到火上，就長出腳和尾巴，滿屋子跑。|A temple bought an old kettle. On the fire it grew feet and a tail, and ran all round the room.
a|idle|和尚把它賣給一個收破爛的窮人。原來它是一隻狸貓變的。|The abbot sold it to a poor junk man. It was really a tanuki, who'd changed his shape.
a|happy|窮人分牠吃飯。牠就走鋼索給大家看，兩個人都賺了好多錢。|The junk man shared his dinner. So the kettle walked the tightrope, and the two of them grew rich.
a|idle|現在，收破爛的人看著睡著的茶壺，想接下來要怎麼辦。|And now the junk man's looking at the sleeping kettle, and wondering what to do next.
@nadir
g|happy|我記得！重心！尾巴！扇子！|I remember! Balance! The tail! The fan!
g|happy|我在家裡的門檻上試過了！三步！|I tried it on the doorstep at home! Three steps!
@ahd
g|idle|三個條件，他都有做到。我記得。|There were three conditions, and he kept them all. I remember.
g|happy|（看了一眼桌上的茶壺）它今天沒有動。|(glancing at the teapot) It hasn't moved today.
@vellamo
g|happy|我去問了！全城沒有一個茶壺願意跟我簽約！|I asked around! Not one kettle in this city will sign with me!
g|happy|快說，牠後來還有沒有演出！|Tell me, does it ever perform again?!
@mizan
g|happy|圓圓的，走在直直的上面。我畫了好多張。|Something round, walking on something straight. I've drawn it over and over.
g|idle|牠睡著的時候，是不是又變圓了？說吧。|When it's asleep, does it go round again? Go on.
@chandani
g|happy|牠睡著了嗎？！小小聲！不要吵牠！|Is it asleep?! Shh! Don't wake it!
g|happy|你小聲說，我小聲聽！|You tell it quietly, and I'll listen quietly!
@shirin
g|happy|我記得！那天他們分錢，一人一半！|I remember! They split the money, half each!
g|happy|這種老闆去哪裡找！快說後來怎麼了！|Where do you find a boss like that? Go on, what happened next?

# 1
s|mosque-courtyard
a|idle|日本有一座廟，廟裡的老和尚最喜歡喝茶。|There was a temple in Japan, and the old abbot who lived there loved his tea.
a|idle|有一天，他在舊貨攤看到一個鐵做的大茶壺，圓圓的，好可愛。|One day, on a second-hand stall, he saw a big iron kettle. It was round, and rather sweet.
a|happy|他買回來，擦了又擦，放在膝蓋上看，越看越喜歡。看著看著，就睡著了。|He took it home, and polished it, and sat with it on his knee. The more he looked, the more he liked it. And then he nodded off.
a|happy|我喜歡這個和尚。我買到新的墨水，也是這樣。|I like this abbot. I'm just the same with a new bottle of ink.
a|idle|醒來以後，他說：「來泡茶吧。」他把茶壺裝滿水，放到火上。|"Let's have some tea," he said, when he woke up. He filled the kettle, and put it on the fire.
a|surprised|水還沒有開，茶壺就先動了一下。|And before the water was even warm, the kettle gave a twitch.
q|茶壺怎麼了？|What did the kettle do?
o|開始唱歌|It began to sing
a|happy|唱歌！水快開的時候，真的會有一點像唱歌。可是這次，是用叫的。|It sang! Kettles do, a bit, just before they boil. But this one was shouting.
a|surprised|「好燙好燙好燙！」它長出一個頭，四隻腳，還有一條毛毛的尾巴。|"Hot, hot, hot!" it yelled. And out came a head, and four feet, and a furry tail.
o|長出腳和尾巴|It grew feet and a tail
a|surprised|腳和尾巴，對了！還有一個頭。它大喊：「好燙好燙好燙！」|Feet and a tail is right! And a head, too. "Hot, hot, hot!" it yelled.
o|漏水了|It leaked
a|happy|漏水！舊貨攤買的，很有可能。老和尚也先看了一下底下。|It leaked! From a second-hand stall, that's quite likely. The abbot looked underneath, too.
a|surprised|沒有漏。是長出了四隻腳，還有一條毛毛的尾巴。它大喊：「好燙好燙好燙！」|No leak. There were four feet, and a furry tail. "Hot, hot, hot!" it yelled.
q|end
r
a|happy|它從火上跳下來，滿屋子跑，水灑得到處都是。|It leaped off the fire, and tore round the room, splashing water everywhere.
@nadir
g|surprised|鐵的東西長出毛？！鐵跟毛完全不一樣啊！！|Fur, on iron?! They're not the same thing at all!!
g|idle|……姊，你剛才看我們家的茶壺，看了三次。|…Sis, you've looked at our teapot three times just now.
@ahd
g|happy|它喊燙。那就是活的。|It said that it was hot. So it's alive.
g|idle|活的，不可以放在火上。老和尚不知道，不能怪他。|You mustn't put anything alive on a fire. He didn't know, though. It isn't his fault.
@vellamo
g|happy|買茶壺，送一隻動物！這個攤子我要去！|Buy one kettle, get one animal free! I'm going to that stall!
g|happy|而且等火燒起來才現身！出場時間抓得好準！|And it waits for the fire before it shows itself! What an entrance!
@mizan
g|happy|圓的，忽然多了四隻腳。那就是會走的圓。|Something round, and all at once it's got four feet. It's a circle that walks.
g|idle|它忍了一下。水還沒開，它先動了一下。|It did try to bear it. It only twitched, at first.
@chandani
g|surprised|好燙好燙！！快下來！！腳有沒有燙到？！|Hot, hot!! Get down!! Did it burn its feet?!
g|sad|屁股！是屁股在火上！！更可憐！！|Its bottom! It was sitting on the fire!! That's even worse!!
@shirin
g|happy|哈哈哈哈！老和尚的臉！我好想看他的臉！|Ha ha ha! The abbot's face! I'd love to have seen his face!
g|happy|他只是想喝一杯茶！|All he wanted was a cup of tea!

# 2
s|mosque-courtyard
a|happy|老和尚大叫。三個小和尚拿著掃把跑進來，茶壺就繞著柱子跑。|The abbot yelled. In ran three young monks with brooms, and round and round the pillars went the kettle.
a|idle|好不容易抓到了。大家低頭一看，手上只是一個普通的茶壺。|At last they caught it. They looked down, and there was nothing in their hands but an ordinary kettle.
a|happy|老和尚看看小和尚，小和尚看看老和尚。地上都是水。|The abbot looked at the monks. The monks looked at the abbot. There was water all over the floor.
a|idle|老和尚說：「可能是我老了，看錯了。拿去河邊洗乾淨。」|"Perhaps I'm just getting old," said the abbot. "Take it down to the river, and give it a scrub."
s|shoreline
a|idle|最小的小和尚蹲在河邊，刷子沾一把沙子，用力刷茶壺的背。|The youngest monk crouched by the river with a brush and a handful of sand, and scrubbed its back as hard as he could.
a|sad|如果是我寫，會先寫這個小和尚。地上的水是他擦的，茶壺也是他洗的。|If I were writing it, I'd start with him. He'd mopped the floor, and now he'd got the kettle to do.
q|茶壺小聲說了什麼？|What did the kettle say, very quietly?
o|「小和尚，好痛」|"Ouch, young monk"
a|surprised|「好痛」，對了！它說：「小和尚，好痛，你輕一點刷。」|"Ouch" is right! "Ouch, young monk," it said. "Do go gently."
o|「左邊一點」|"Left a bit"
a|happy|「左邊一點」！那就變成在抓背了。沙子刷起來，沒有那麼舒服。|"Left a bit!" As if he were scratching its back. But scrubbing with sand isn't as nice as that.
a|surprised|它說的是：「小和尚，好痛，你輕一點刷。」|What it said was, "Ouch, young monk. Do go gently."
o|「我自己洗就好」|"I can wash myself, thank you"
a|happy|自己洗！好有禮貌的茶壺。可是它的手太短，洗不到背。|What a polite kettle! But its arms are too short to reach.
a|surprised|它說的是：「小和尚，好痛，你輕一點刷。」|What it said was, "Ouch, young monk. Do go gently."
q|end
r
a|happy|小和尚嚇得把刷子丟進河裡。他抱著茶壺跑回去，一路上都在跟它說對不起。|He was so startled that he threw his brush in the river. He ran all the way back with the kettle in his arms, saying sorry to it.
@nadir
g|happy|小和尚有聽到！老和尚沒有聽到！現在有兩個證人了！|The young monk heard it! That makes two witnesses!
g|idle|不過他太早把刷子丟掉了。應該再刷一次，確認一下。|He shouldn't have thrown away the brush, though. He ought to have scrubbed it again, to make sure.
a|nervous|不可以。|No, he oughtn't.
@ahd
g|happy|他有說對不起。跟茶壺說。|He said sorry. To a kettle.
g|idle|這個小和尚很好。|He's a good boy.
@vellamo
g|happy|哈哈哈！三個人追一個茶壺，繞著柱子跑！這個一定要用真人演！|Ha ha ha! Three monks and a kettle, round and round the pillars! You'd have to do that live!
g|happy|然後一抓到就裝死！這隻是老手！|And the moment they catch it, it plays dead! It's an old hand!
@mizan
g|idle|它一被抓到，就把手腳收起來了。|When it was caught, it tucked in its hands and feet.
g|happy|我也會這樣。人太多的時候。|I do that, too. When there are too many people.
@chandani
g|angry|沙子刷背會痛！！要用軟的刷子，順著毛刷！！|You can't use sand!! You need a soft brush, and you go with the fur!!
g|happy|小和尚沒有學過而已！我可以教他！|He just hasn't been taught! I could show him!
@shirin
g|idle|「可能是我老了，看錯了。」我們主管也是這樣，出了事都說看錯。|"Perhaps I'm just getting old." Our manager says that, too, whenever something goes wrong.
g|happy|然後擦地板的都是最小的那個！我懂！我也擦過！|And it's always the youngest who mops the floor! I know! I've done it!

# 3
s|market-stall
a|idle|老和尚越想越怕。剛好門口來了一個收破爛的人，他就把茶壺賣掉了。|The more the abbot thought about it, the less he liked it. A junk man came to the gate, and he sold it to him.
a|idle|收破爛的人好窮。他花掉身上最後一點錢，晚上只剩一個飯糰。|The junk man was very poor. He spent the last of his money on it. For supper he had one rice ball.
s|inn-room-dusk
a|surprised|半夜，他聽到一個聲音：「喂，喂。你睡著了嗎？」|In the middle of the night, he heard a voice. "I say," it said. "Are you asleep?"
a|surprised|他坐起來。茶壺上面有一個頭，下面有四隻腳，尾巴搖來搖去。|He sat up. There was a head on top of the kettle, and four feet underneath, and a tail waving to and fro.
a|happy|牠說：「我是狸貓。」狸貓我沒看過，聽說胖胖的，像貓，又像狗，眼睛旁邊黑黑的。|"I'm a tanuki," it said. I've never seen one. I'm told that they're plump, and a bit like a cat, and a bit like a dog, with dark rings round their eyes.
a|sad|牠說：「我變成茶壺，就變不回去了。我肚子好餓。」|"I turned into a kettle," it said, "and I can't quite turn back. And I'm terribly hungry."
q|收破爛的人怎麼做？|What did the junk man do?
o|大叫，跑出去|He yelled, and ran outside
a|happy|大叫！我應該會這樣。可是外面好冷，而且他也肚子餓，知道那是什麼感覺。|Yelled! I expect I would. But it was cold out. And he was hungry, too. He knew what it was like.
a|surprised|他把最後一個飯糰剝成兩半，一半給茶壺。|He broke his last rice ball in two, and gave half to the kettle.
o|把飯糰分給牠|He shared his rice ball
a|surprised|分飯糰，對了！最後一個，剝成兩半。一個人吃，一個茶壺吃。|Shared it is right! It was his last one, and he broke it in two. Half for the man, and half for the kettle.
o|拿水給牠喝|He gave it some water
a|happy|拿水！牠說：「我肚子裡已經全部都是水了。」|Water! "I'm full of water already," it said.
a|surprised|他就把最後一個飯糰剝成兩半，一半給茶壺。|So he broke his last rice ball in two, and gave half to the kettle.
q|end
r
a|happy|牠吃完，擦擦嘴巴，說：「你這個人很好。我們來做生意吧。」|It ate it up, and wiped its mouth. "You're a good man," it said. "Let's go into business."
@nadir
g|surprised|他們兩個都沒有錢，也沒有東西吃，然後要開公司？！|They've got no money, and no food, and they're starting a company?!
g|happy|可是一個會說話的茶壺，這個資產好大！|But a talking kettle's a very big asset!
@ahd
g|happy|最後一個。還是分了。|It was his last one. And he shared it.
g|idle|牠有說清楚自己是什麼。也有說餓。兩個都很老實。|And it told him what it was. And that it was hungry. They're both honest.
@vellamo
g|happy|「我們來做生意吧」！！我最喜歡的一句話！！|"Let's go into business"!! Those are my favourite words in the world!!
g|happy|我第一個合夥人，也是分我半個餅的人！後來他把帳篷弄丟了！|My first partner was somebody who shared half a flatbread with me, too! And then he lost our tent!
@mizan
g|idle|變了一半，變不回去。所以牠是兩個形狀。|It's stuck halfway. So it's two shapes at once.
g|happy|兩個都喜歡的話，不用變回去也可以。|If it likes them both, it needn't change back.
@chandani
g|sad|牠變不回去了……還餓肚子……|It can't change back… And it's hungry…
g|happy|可是牠遇到好人了！！狸貓！我也想看狸貓！胖胖的！|But it's found somebody nice!! I want to see a tanuki! A plump one!
@shirin
g|happy|半夜聽到「你睡著了嗎」，要是我就回答：「睡著了！」|If somebody said "Are you asleep?" to me in the night, I'd say, "Yes!"
g|idle|不過會先分你吃的，這種人可以一起做生意。這是真的。|But if he shares his food before anything else, you can go into business with him. That's true, you know.

# 4
s|inn-room
a|idle|茶壺說：「我會走鋼索。可是我有三個條件。」|"I can walk a tightrope," said the kettle. "But I've got three conditions."
a|happy|牠說：「不可以把我放在火上。不可以把我關在箱子裡。吃飯要一起吃。」|"Don't put me on the fire," it said. "Don't shut me in a box. And we eat together."
a|happy|收破爛的人說：「好。」他去搭了一個帳篷，自己打鼓。|"Done," said the junk man. He put up a tent, and he played the drum himself.
s|market-stall
a|happy|他在門口喊：「來看喔！會走鋼索的茶壺！」一開始，只來了三個小孩。|"Roll up, roll up!" he called at the door. "See the tightrope teakettle!" At first, only three children came.
a|surprised|咚，咚，咚。茶壺一隻手拿傘，一隻手拿扇子，走上了鋼索。|Boom, boom, boom. With a parasol in one hand, and a fan in the other, the kettle stepped out on to the rope.
a|nervous|走到正中間，有一陣風吹過來。牠晃了一下。|It got to the very middle. And there came a gust of wind. It wobbled.
q|牠怎麼沒有掉下來？|How did it keep from falling?
o|把尾巴當成棍子|It used its tail for a pole
a|surprised|尾巴，對了！牠把尾巴伸得直直的，左邊一下，右邊一下，就站穩了。|Its tail is right! It stuck it out straight. A bit to the left, a bit to the right, and it was steady.
o|用傘飛起來|It flew, with the parasol
a|happy|用傘飛！三個小孩也是這樣猜的，還叫牠飛一個。可是鐵茶壺好重。|It flew! The three children thought so, too. They asked it to do it again. But iron's heavy.
a|surprised|牠是把尾巴伸得直直的，左邊一下，右邊一下，就站穩了。|It stuck its tail out straight. A bit to the left, a bit to the right, and it was steady.
o|趕快變回茶壺|It turned back into a kettle, quickly
a|happy|變回茶壺！那就會咚一聲，滾下去了。牠平常嚇到都是這樣，這次忍住了。|Back into a kettle! It'd have gone rolling off, clang. That's what it does when it's frightened. This time it didn't.
a|surprised|牠把尾巴伸得直直的，左邊一下，右邊一下，就站穩了。|It stuck its tail out straight. A bit to the left, a bit to the right, and it was steady.
q|end
r
a|happy|三個小孩拍手拍到手都紅了。第二天，來了三十個人。第三天，帳篷坐不下了。|The three children clapped till their hands were red. The next day thirty people came. The day after, they couldn't all fit in the tent.
a|sad|我總會想到那三個小孩。沒有他們回去說，就沒有後面的人。|I always think of those three. If they hadn't gone home and told everyone, nobody else would have come.
@nadir
g|happy|尾巴是平衡桿！重心在底下！圓的底本來就會自己回正！|Its tail's a balancing pole! And its weight's at the bottom! Round things right themselves!
g|happy|所以茶壺比人適合走鋼索！這個可以寫成報告！|So kettles are better at it than people! I could write a paper on that!
@ahd
g|happy|三個條件，都不難。|Three conditions, and none of them's hard.
g|idle|可是第三個，很多人做不到。|But a lot of people couldn't manage the third.
@vellamo
g|happy|我要簽牠！！我現在就要簽牠！！三個條件我全部答應！！|I want to sign it!! Right now!! I accept all three conditions!!
g|happy|第一場三個人，第二場三十個人！靠的是演得好！我第一場只有一隻羊！|Three on the first night, and thirty on the second! That's what comes of being good! My first audience was one goat!
@mizan
g|happy|一條直直的線。上面有一個圓的，在晃。|There's a straight line. And there's something round on it, wobbling.
g|surprised|這是我聽過最好看的一張圖。|That's the best picture I've ever heard.
@chandani
g|happy|不要掉不要掉不要掉……站穩了！！！|Don't fall, don't fall, don't fall… It did it!!!
g|laughing|好棒！！茶壺好棒！！|Hooray!! Hooray for the kettle!!
@shirin
g|happy|一手拿傘，一手拿扇子！好漂亮！！我要坐第一排！！|A parasol in one hand, and a fan in the other! How lovely!! I want a seat in the front row!!
g|idle|而且他自己打鼓。老闆自己打鼓的地方，我願意去上班。|And he plays the drum himself. I'd work anywhere that the boss plays the drum.

# 5
s|caravan-road
a|happy|他們走過好多城。連大人物都請他們去家裡表演。|They went from city to city. Even great lords sent for them to perform.
a|happy|晚上，兩個就坐在帳篷裡數錢。一個給你，一個給我。一個給你，一個給我。|At night they'd sit in the tent, and count the money. One for you, and one for me. One for you, and one for me.
a|happy|火生在外面，離茶壺遠遠的。箱子的蓋子，從來沒有蓋過。|He lit the fire outside, a long way from the kettle. And he never once put the lid on the box.
s|caravan-road-dusk
a|idle|過了好幾年。有一天晚上，茶壺數到一半，就睡著了。|The years went by. One night the kettle fell asleep, halfway through the counting.
a|sad|收破爛的人看著牠。鐵的地方有一點生鏽，腳底的毛也磨掉了。|The junk man looked at it. There was a little rust on the iron. And the fur had worn away from under its feet.
a|idle|他看看那一大堆錢，又看看茶壺，想了一整個晚上。|He looked at the great heap of money. He looked at the kettle. And he thought about it all night.
q|你覺得，茶壺現在最想要什麼？|What do you think the kettle wants most, now?
o|繼續表演|To go on performing
a|happy|繼續表演！聽到拍手，牠的尾巴每次都會翹起來。這個是真的。|To go on! Its tail always goes up when people clap. That's quite true.
o|好好睡一覺|A good long sleep
a|idle|好好睡覺。睡到自己醒，沒有人敲鼓。收破爛的人也這樣想。|A good sleep. With nobody banging a drum. The junk man thought so, too.
o|有一個自己的地方|A place of its own
a|surprised|自己的地方……帳篷每天都在換。牠從來沒有說過，可是我也這樣想。|A place of its own… The tent's somewhere new every day. It's never said so. But I think that, too.
q|end
r
@nadir
g|idle|鐵會生鏽，是因為水和空氣。牠每天流汗，所以鏽得比較快。|Iron rusts because of water and air. It sweats every day, so it rusts faster.
g|sad|……要擦油。每天擦一點點，就不會了。他們沒有人知道嗎？|…You've got to oil it. A little every day, and it won't. Didn't either of them know?
@ahd
g|happy|火在外面。箱子沒有蓋。好幾年都是。|The fire's outside. The box is open. And it's been like that for years.
g|happy|他答應的，全部都有做到。我很少聽到這種故事。|He kept every promise. I don't often hear a story like that.
@vellamo
g|sad|腳底的毛磨掉了……我認識的老演員，都是這樣。|The fur's gone from under its feet… The old performers I know are all like that.
g|idle|他們不會自己說累。要旁邊的人看到才行。|They never say that they're tired. Somebody's got to notice.
@mizan
g|idle|一個給你，一個給我。兩堆會一樣高。|One for you, and one for me. The two heaps would be the same height.
g|happy|然後中間睡著一個圓圓的。|And in between there's something round, asleep.
@chandani
g|sad|牠數到一半就睡著了……好累喔……|It fell asleep in the middle of counting… It's so tired…
g|happy|小驢子也會走著走著就睡著！我就停下來，等牠睡完！|Donkeys fall asleep while they're walking, too! I just stop, and wait till they've finished!
@shirin
g|surprised|一人一半？！不是九比一？！也沒有扣場地費？！|Half each?! Not nine to one?! And nothing off for the tent?!
g|sad|這種老闆，我找了好多年……|I've been looking for a boss like that for years…

# fork
a|idle|天亮的時候，收破爛的人想好了。|By morning, the junk man had made up his mind.
a|happy|接下來，有三種說法。有一種還要回到最前面，補一段。|There are three ways to go on. For one of them, we've got to go right back to the beginning, and put in a bit that I left out.
a|happy|你想聽哪一種？|Which would you like?

# end temple
s|mosque-courtyard
a|idle|收破爛的人抱著茶壺，回到那座廟。他帶著一半的錢，還有好多飯糰。|The junk man took the kettle back to the temple. He took half the money, and a great many rice balls.
a|nervous|老和尚看到茶壺，馬上躲到柱子後面。|The abbot saw the kettle, and hid behind a pillar.
a|idle|收破爛的人說：「牠以前就在這裡睡得最好。我想請你們讓牠住下來。」|"This is where it always slept best," said the junk man. "I'd like to ask if it can stay."
a|happy|他說：「不可以放在火上。不可以關在箱子裡。吃飯的時候，要叫牠。」|"You mustn't put it on the fire," he said. "You mustn't shut it in a box. And when it's dinner time, please call it."
a|happy|老和尚從柱子後面走出來，摸摸茶壺的背。這一次，他摸得好輕好輕。|The abbot came out from behind his pillar. He stroked the kettle's back, very, very gently.
a|idle|他們把茶壺放在最好的架子上，每天在前面放一碗飯。|They put it on the best shelf in the temple. And every day they set a bowl of rice in front of it.
a|idle|從那天起，茶壺再也沒有動過。|From that day on, the kettle never moved again.
a|happy|後面這一句是我自己加的：可是那個碗，每天早上都是空的。|I added this bit: but every morning, the bowl was empty.
@after
a|happy|放飯的，一定是那個最小的小和尚。他那時候，應該已經不小了。|I'm sure that it was the youngest monk who brought the rice. By then he can't have been so young.
a|sad|收破爛的人後來呢？沒有人寫。他要一個人收帳篷了。|And the junk man? Nobody says. He'd have had to take down the tent by himself.
@nadir
g|happy|碗是空的！那就是有吃！茶壺還醒著！|The bowl was empty! So it ate it! It's still awake!
a|happy|也可能是小和尚自己吃的。|It might've been the young monk who ate it.
g|surprised|要做對照組！放兩碗！一碗放在茶壺前面，一碗放在小和尚前面！|You'd need a control! Two bowls! One in front of the kettle, and one in front of the monk!
a|idle|如果兩碗都空了呢？|And if they're both empty?
g|happy|……那大家都吃飽了！實驗成功！|…Then everybody's had dinner! A complete success!
g|idle|（把自己的餅乾，放了一塊在桌上的茶壺前面）|(putting one of his biscuits in front of the teapot)
@ahd
g|happy|他把三個條件，又說了一次。|He told them the three conditions all over again.
a|happy|嗯。怕他們忘記。|Mm. In case they didn't know.
g|idle|他不是把牠送走。是找一個會照做的地方。|He wasn't giving it away. He was finding a place that would keep the promise.
g|headache|可是第三個，「吃飯要一起吃」。他自己就不能一起吃了。|But there's the third one. "We eat together." He can't, now.
a|sad|……他可以來廟裡吃。|…He could come and eat at the temple.
g|happy|好。那就算有做到。|Good. Then it still counts.
@vellamo
g|sad|退休公演！！我最受不了的就是退休公演！！|A retirement!! I can't bear retirements!!
a|nervous|今天不是說好是好笑的嗎……|I did say that it was a funny one…
g|happy|好笑啊！老和尚躲在柱子後面！我有笑！可是我也有哭！|It was funny! The abbot hid behind a pillar! I laughed! And I'm crying, too!
g|idle|你知道嗎，最好的演員，下台以後都很安靜。|You know, the very best performers are always quiet, once they've left the stage.
a|idle|像茶壺那樣？|Like the kettle?
g|happy|嗯。可是有人拍手，尾巴還是會翹起來。一定的！滿分！|Mm. But if you clapped, that tail would go up. I'm sure of it! Full marks!
@mizan
g|happy|圓的東西放在架子上，剛剛好。|Something round, on a shelf. It's just right.
a|happy|它不動了，也好嗎？|Is it all right, if it doesn't move any more?
g|idle|嗯。它走過直線，現在休息。圓的本來就不用一直走。|Mm. It's walked its line, and now it's resting. A circle doesn't have to go anywhere.
g|idle|（看著桌上的茶壺）這個也沒有動。|(looking at the teapot) This one hasn't moved, either.
a|nervous|這個是普通的……|That one's quite ordinary…
g|happy|嗯。它也這樣說。|Mm. That's what it told me, too.
@chandani
g|happy|有自己的架子！有飯吃！有小和尚！太好了！！|It's got its own shelf! And dinner! And the little monk! Hooray!!
a|happy|收破爛的人也會去看牠。|And I'm sure the junk man visits.
g|happy|會！！我送小驢子去新家，每個月都會去看！帶蘿蔔！|He does!! When I find a donkey a new home, I visit every month! With carrots!
a|idle|牠們記得你嗎？|Do they remember you?
g|happy|記得蘿蔔！|They remember the carrots!
g|idle|飯糰也是。牠一定記得飯糰。|It's the same with rice balls. I bet it remembers the rice ball.
@shirin
g|happy|退休金一半，有房間，三餐還有人叫！這個退休好好！|Half the money for a pension, and its own room, and somebody to call it for dinner! What a lovely way to retire!
a|happy|你也想要嗎？|Would you like that?
g|happy|我想要！可是我們錢莊退休，只送一支筆！|I would! But at the bank, all you get is a pen!
a|surprised|一支筆？|A pen?
g|sad|上面還刻著錢莊的名字。拿去哪裡都像在上班。|With the bank's name on it. Wherever you take it, you look as if you're at work.
g|happy|所以我決定了！我要改行去走鋼索！|So I've made up my mind! I'm going to take up tightrope walking!

# end escape
s|forest
a|surprised|山裡面的人說，前面少說了一段。茶壺還沒有去廟裡以前，他們早就認識了。|Up in the hills, they say that we've left out a bit. Those two had met before the kettle ever got to the temple.
a|idle|那個窮人在山上，從陷阱裡救了一隻狸貓。狸貓說：「我要報答你。」|The poor man had once let a tanuki out of a trap, up on the mountain. "I'm going to repay you," it said.
a|happy|牠頭上放一片葉子，翻一個跟斗，變成茶壺。牠說：「拿我去廟裡賣，不要說是我。」|It put a leaf on its head, and turned a somersault, and there was a kettle. "Sell me to the temple," it said. "And don't tell them who I am."
a|happy|老和尚好喜歡，付了三兩金子。窮人一輩子都沒有看過那麼多錢。|The abbot loved it, and paid three pieces of gold. The poor man had never seen so much money in his life.
s|mosque-courtyard
a|surprised|所以，後來小和尚刷牠，牠喊好痛。放到火上，牠喊好燙。這些都是真的。|So when the young monk scrubbed it, it really did hurt. And when they put it on the fire, it really was hot.
a|happy|牠忍了又忍，最後忍不住了，露出尾巴，從窗戶跳出去，一路跑回山上。|It bore it, and bore it, and then it couldn't bear it. Out came the tail. It jumped through the window, and ran all the way home to the mountain.
a|idle|走鋼索的那些，是後來的人加上去的。他們覺得，牠這麼會變，不表演好可惜。|The tightrope was put in afterwards. People thought it was a waste, for somebody so talented not to go on stage.
@after
a|idle|窮人有錢了，狸貓報恩了，大家都很高興。只有老和尚，三兩金子和茶壺都沒有了。|The poor man's got his money, and the tanuki's paid its debt, and everyone's happy. All but the abbot. He's lost three pieces of gold, and he's lost his kettle.
a|sad|他是真的很喜歡那個茶壺。他還抱著它睡著過。|He did love that kettle. He'd fallen asleep with it on his knee.
@nadir
g|surprised|等一下，那牠是詐騙的共犯耶！！|Wait, so it's an accomplice! It's fraud!!
a|nervous|好像是。|I suppose so.
g|happy|可是牠付的代價是：背被沙子刷，屁股被火燒！這樣有沒有抵銷？|But it got its back scrubbed with sand, and its bottom burned! Does that cancel it out?
a|happy|你算算看。|You do the sums.
g|idle|三兩金子，減掉一次好痛，減掉一次好燙……單位不一樣，算不出來！|Three pieces of gold, take away one "ouch", take away one "hot"… They aren't in the same units! It can't be done!
g|happy|不過牠變得那麼像，老和尚看了那麼久都沒有發現。技術分滿分！|But it was such a good kettle that he looked at it for ages, and never noticed. Full marks for technique!
@ahd
g|headache|騙人。|They cheated him.
a|idle|嗯。可是牠是為了報恩。|Mm. But it was to repay a kindness.
g|angry|報恩，不可以用別人的錢。老和尚沒有做錯事。|You can't repay somebody with someone else's money. The abbot hadn't done anything wrong.
a|surprised|那要怎麼辦？|What should it do, then?
g|idle|牠應該回去，讓老和尚泡一次茶。真的泡。|It ought to go back, and let him make his tea. Just once. Properly.
g|happy|用溫的水就好。不要太燙。|He could use warm water. Not too hot.
@vellamo
g|happy|哈哈哈哈！原來是一夥的！！從一開始就是！！|Ha ha ha! They were in it together!! Right from the start!!
a|happy|你前面還說要去那個攤子。|You said that you wanted to go to that stall.
g|happy|我更想去了！我要看他怎麼賣的！「這個壺啊，會認主人喔！」|I want to go even more! I want to hear his patter! "This kettle knows its own master, sir!"
g|idle|不過，我不賣會逃跑的貨。客人回頭來找你，一次就夠了。|I don't sell goods that run away, though. If a customer comes back angry, even once, that's once too often.
a|idle|你碰過？|Has that happened to you?
g|nervous|有。我賣出去一隻鸚鵡，牠第二天自己飛回來，還說：「錢呢？」|Yes. I sold a parrot, and the next day it flew back, and said, "Where's the money?"
@mizan
g|happy|頭上放一片葉子，翻一圈。|A leaf on its head, and one turn over.
a|happy|你想試試看嗎？|Do you want to try it?
g|idle|想。可是我不知道要變成什麼。|Yes. But I don't know what I'd turn into.
g|idle|牠是為了朋友，才變成圓的。被刷，被燒，都還是圓的。|It turned round for a friend. It got scrubbed, and it got burned, and it stayed round.
g|idle|只有忍不住的時候，才跑出來一點點。|It only came out a little, when it couldn't bear it any longer.
g|happy|最後尾巴跑出來。那條尾巴，我最喜歡。那是牠自己的。|And at the end, out came the tail. I like that tail best. That part was its own.
@chandani
g|happy|牠跑回家了！！太好了！！沒有人再刷牠了！！|It got home!! Hooray!! Nobody's going to scrub it any more!!
a|happy|你不覺得牠騙人嗎？|Don't you think that it cheated?
g|nervous|有一點……可是牠是想謝謝人家嘛……|A bit… But it only wanted to say thank you…
g|happy|啊！那叫窮人去跟老和尚說對不起，然後還一兩！|Oh! Then the poor man can go and say sorry to the abbot, and give him back one piece of gold!
a|happy|只還一兩？|Only one?
g|happy|一兩還給他，一兩買茶壺送他！真的茶壺！剩下一兩，買飯糰！|One to give back, and one to buy him a kettle! A real one! And the last one's for rice balls!
@shirin
g|surprised|三兩金子買一個會跑的茶壺！！老和尚沒有要求驗貨嗎！！|Three pieces of gold for a kettle that runs away!! Didn't he have it checked?!
a|happy|他抱著它睡了一覺。|He had a nap with it.
g|happy|那個不算驗貨！！|That doesn't count as checking!!
g|idle|不過我覺得他沒有虧。以後泡茶，每次都有故事可以說。|I don't think that he did so badly, though. Every time he makes tea, he's got a story to tell.
a|surprised|……你這樣一說，好像賺到了。|…When you put it like that, it sounds like a bargain.
g|happy|對吧！三兩金子，說一輩子！我也要買一個！|Doesn't it! Three pieces of gold, and you can tell it all your life! I want one!

# end monk
s|mosque-courtyard-dusk
a|surprised|廟裡自己的說法，跟前面全部都不一樣。那個茶壺，就只是一個茶壺。|At the temple itself, they tell it quite differently. The kettle was only a kettle.
a|idle|廟裡有一位老和尚，叫守鶴。有一次來了一千個客人，他拿出自己的茶壺倒茶。|There was an old monk there, called Shukaku. Once there were a thousand guests, and he brought out his own kettle to serve them.
a|happy|一百個人喝完，還有。五百個人喝完，還有。倒了一天一夜，水都沒有變少。|A hundred people drank, and there was still some left. Five hundred, and there was still some left. He poured all day and all night, and it never ran dry.
a|happy|守鶴說：「這叫分福。把福氣分出去，就不會用完。」|"It's called sharing out good luck," said Shukaku. "When you share it, it doesn't run out."
a|idle|換了一位方丈，又換了一位，守鶴還在。大家都沒有想過，他到底幾歲。|One abbot followed another, and Shukaku was still there. It never occurred to anyone to wonder how old he was.
a|surprised|有一天，他睡午覺，睡得好熟。衣服底下，露出一條毛毛的尾巴。|And then one day he was having his nap, sound asleep. And from under his robe there peeped a furry tail.
a|idle|守鶴醒來，看到大家的臉，就知道了。他說：「我活了好幾千年了。謝謝你們的照顧。」|Shukaku woke, and saw their faces, and he understood. "I've lived for thousands of years," he said. "Thank you for having me."
a|sad|他要走了。走以前，他把好久以前看過的事，像畫一樣變出來給大家看。茶壺，他留了下來。|He had to go. But first he showed them the things that he'd seen long ago, like pictures in the air. And he left them the kettle.
@after
a|sad|書上沒有寫，是誰第一個看到尾巴的。我想，他一定好後悔叫了出來。|It doesn't say who saw the tail first. I think that he must have been so sorry that he cried out.
a|idle|如果他幫他把被子拉好，就好了。|If only he'd just pulled the blanket over it.
@nadir
g|happy|倒不完的水！！那個壺裡面一定有連到別的地方！！|Water that never runs out!! That kettle must've been connected to somewhere else!!
a|happy|守鶴說，是因為有分給別人。|Shukaku said that it was because he shared it.
g|idle|……這個沒有辦法做實驗。|…You can't test that.
g|happy|啊，可以！我以前去問你字，你教了我，你也沒有變少！|Oh, yes, you can! When I used to ask you what a word meant, you told me, and you didn't have any less!
a|surprised|……Nadir。|…Nadir.
g|happy|知識就是倒不完的！證明完畢！|So knowledge never runs out! Proof complete!
@ahd
g|idle|他在那裡住了那麼久。倒茶，做事。|He'd lived there all that time. He'd poured the tea, and done his work.
a|sad|嗯。|Mm.
g|angry|有尾巴，又怎麼樣。|So he had a tail. What does that matter?
a|idle|他們好像沒有趕他。是他自己說要走。|I don't think that they sent him away. He said it himself.
g|headache|……沒有人說「留下來」嗎？|…Didn't anybody say, "Stay"?
a|sad|書上沒有寫。|It doesn't say.
g|idle|應該要有人說的。這種話，不說的話，對方不會知道。|Somebody should have. If you don't say it, they'll never know.
@vellamo
g|surprised|一千個客人！一天一夜！一個人倒茶！！這個場面！！|A thousand guests! All day and all night! And one man pouring!! What a scene!!
a|happy|而且沒有人發現水沒有變少。|And nobody noticed that it wasn't going down.
g|idle|最後他把以前看過的事，變出來給大家看。那是他的告別演出。|And at the end he showed them everything that he'd seen. That was his farewell performance.
g|sad|活了幾千年，全部收在心裡，只演了一場。|Thousands of years, and he'd kept it all to himself. And he gave just the one show.
a|sad|嗯。|Mm.
g|happy|我要坐在第一排，拍手拍到他不好意思走！|I'd have sat in the front row, and clapped till he was too embarrassed to leave!
@mizan
g|idle|睡著的時候，形狀會跑出來。|When you're asleep, your real shape comes out.
a|surprised|嗯。大家都會嗎？|Mm. Does everybody's?
g|happy|應該會。所以我都在屋頂上睡。|I think so. That's why I sleep on the roof.
g|idle|他在那裡敢睡得那麼熟。那裡一定很好。|He wasn't afraid to sleep like that, there. It must've been a good place.
a|sad|……對。他是放心了，才會露出來。|…Yes. He'd only let it show because he felt safe.
g|sad|嗯。所以有一點難過。|Mm. That's why it's a bit sad.
@chandani
g|sad|有尾巴有什麼關係！！我認識的好朋友都有尾巴！！|What does it matter if he's got a tail?! All my best friends have got tails!!
a|happy|說得也是。|That's true.
g|happy|如果我在那裡，我會說：「哇！好漂亮的尾巴！」然後繼續喝茶！|If I'd been there, I'd have said, "Oh! What a lovely tail!" and gone on drinking my tea!
a|sad|那他就不用走了。|Then he needn't have gone.
g|idle|嗯。大家都嚇一跳，所以他也嚇一跳。只要有一個人沒有嚇到就好了。|Mm. They all got a fright, and so he did, too. It only needs one person who isn't frightened.
g|happy|那個人就讓我來當！|I'll be the one!
@shirin
g|sad|「謝謝你們的照顧」……不行，我只帶了一條手帕……|"Thank you for having me…" Oh no, I've only got the one handkerchief…
a|nervous|對不起，我以為這個不會哭……|I'm sorry, I didn't think that this one would make you cry…
g|sad|我們錢莊有一位倒茶的伯伯。做了三十年，大家只叫他「倒茶的」。|There was an old man who made the tea at our bank. He'd been there for thirty years, and everyone just called him "Tea".
g|idle|他最後一天，我才問他叫什麼名字。|I didn't ask him his name till his very last day.
a|sad|他叫什麼？|What was it?
g|happy|不告訴你！他說是秘密！可是我每年都會收到他寄來的茶葉！|I can't tell you! He said that it's a secret! But he sends me tea every year!
`
});
