/* 〈三隻熊〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   前五段不說破闖進去的是誰,只說「有人」,由客人猜。三種結尾就是三種答案。 */
TEA.stories.push({
  id: 'three-bears',
  title: '三隻熊|The Three Bears',
  blurb: '三隻熊出門散步。有人進了牠們的家，吃了粥，坐壞了椅子，還睡在床上。是誰？|Three bears go out for a walk. Somebody gets into their house, eats the porridge, breaks a chair, and falls asleep in a bed. Who was it?',
  region: 'europe', place: '英國|England',
  origin: '英國的故事。現在找得到最早的一本，是一八三一年伊蓮諾．穆爾做給四歲姪子的生日禮物，字和圖都是她自己畫的。一八三七年，詩人騷塞把另一個版本印在書裡，大家才熟悉起來。|An English tale. The earliest copy we have is a birthday present that Eleanor Mure made for her four-year-old nephew in 1831, writing and painting it all herself. In 1837 the poet Robert Southey put another version in print, and it became well known.',
  history: '闖進去的人一直在換。穆爾和騷塞寫的都是老婦人，民間還有狐狸的版本，有人認為那才是最老的。一八四九年，昆德爾改成小女孩，理由是老婦人的故事已經太多了。她先是銀頭髮，後來才變成金髮。三隻熊也慢慢變成了爸爸、媽媽和孩子。|The intruder keeps changing. Mure and Southey both have an old woman. There\'s also a version with a fox, which some people think is the oldest. In 1849 Joseph Cundall made it a little girl, because, he said, there were already so many stories about old women. Her hair was silver first, and gold only later. And little by little the three bears turned into a father, a mother and a child.',
  parts: ['三碗粥', '三張椅子', '三張床', '有人來過', '棉被裡'],
  endings: [
    { id: 'fox', title: '是狐狸|It Was a Fox', hint: '民間的老說法：三隻熊開會，要怎麼處罰牠。|An old country version: the bears hold a meeting about what to do.', source: '英國民間的〈抓抓腳〉|"Scrapefoot", an English folk version' },
    { id: 'old-woman', title: '是老婦人|It Was an Old Woman', hint: '一八三一年的說法：火和水都拿她沒辦法。|From 1831: neither fire nor water can do a thing to her.', source: '一八三一年穆爾的手工書|Eleanor Mure\'s handmade book of 1831' },
    { id: 'girl', title: '是小女孩|It Was a Little Girl', hint: '一八四九年以後的說法：她醒過來了。|From 1849 onwards: she wakes up.', source: '一八四九年昆德爾的書|Joseph Cundall\'s book of 1849' }
  ],
  script: `
# open
a|happy|今天的故事好短，也沒有人會死。|Today's story's a short one, and nobody dies.
a|idle|有人闖進三隻熊的家。我先不說是誰，你猜猜看。|Somebody gets into the house of three bears. I shan't tell you who. See if you can guess.
@nadir
g|happy|熊有家？！有門嗎？！|Bears have a house?! With a door?!
a|happy|有門，有窗，還有椅子。|A door, and windows, and chairs, too.
g|surprised|誰做的椅子？！熊的手可以拿鋸子嗎？！|Who made the chairs?! Can a bear hold a saw?!
@ahd
g|idle|闖進別人家，不對。|You don't break into people's houses.
a|idle|是熊的家。|It's a bears' house.
g|idle|熊的家也是家。|A bears' house is still a house.
@vellamo
g|happy|猜犯人！我最喜歡這種！|A whodunnit! I love those!
g|happy|我現在就猜！是管家！|I'll guess right now! It was the butler!
a|nervous|……熊沒有管家。|…Bears don't have a butler.
@mizan
g|happy|三隻熊。三是一個好數字。|Three bears. Three's a good number.
a|happy|今天會有好多三。|There are lots of threes today.
g|happy|（在桌上排了三顆棗子，一大一中一小）|(laying three dates on the table, big, middling and small)
@chandani
g|surprised|熊！三隻！有小的嗎？！|Bears! Three of them! Is there a little one?!
a|happy|有。一隻小小熊。|There is. A very little bear.
g|happy|好！不管是誰闖進去，我都站小小熊那邊！|Right! I don't care who gets in, I'm on the little bear's side!
@shirin
g|happy|沒有人會死！太好了！我上次哭到眼睛腫起來！|Nobody dies! Thank goodness! Last time I cried till my eyes were puffy!
a|nervous|對不起……|I'm sorry…
g|happy|今天我要一直笑！說吧！|Today I'm going to laugh the whole time! Go on!

# recap
a|idle|前面你還記得吧。我說快一點。|You remember the first part, I think. I'll be quick.
s|forest
a|idle|三隻熊煮好粥，太燙了，就出去散步。|Three bears made some porridge. It was too hot, so they went for a walk.
s|inn-dining-hall
a|idle|有人進了牠們家，喝光了小小熊的粥，又坐壞了小小熊的椅子。|Somebody got into their house, ate up the little bear's porridge, and broke the little bear's chair.
s|inn-room
a|idle|三隻熊回來，一間一間找。最後走進了睡覺的房間。|The bears came back, and went from room to room. Last of all they came to the bedroom.
a|surprised|小小熊說：「有人睡在我的床上，還在這裡！」|"Somebody's been sleeping in my bed," said the little bear, "and they're still here!"
@nadir
g|happy|我試過了！同一鍋粥，小碗會先涼！|I've tried it! It's the same porridge, but the small bowl cools first!
g|surprised|所以小小熊那碗剛剛好，不是運氣！說吧！|So it wasn't luck that the little bear's was just right! Go on!
@ahd
g|idle|我修好了我家的門閂。|I've mended the bolt on my door.
g|idle|熊也應該修。說吧。|The bears should, too. Go on.
@vellamo
g|happy|我把每一個可能的犯人都列出來了！|I've made a list of all the suspects!
g|happy|管家還在上面！快說！|The butler's still on it! Go on!
@mizan
g|idle|那三顆棗子，我一直沒有吃。|I never did eat those three dates.
g|happy|現在大的變小了，中的變皺了。說吧。|The big one's shrunk now, and the middling one's gone wrinkly. Go on.
@chandani
g|happy|我幫小小熊想好了！椅子壞掉，可以坐在驢子上！|I've worked it out for the little bear! If your chair's broken, you can sit on a donkey!
g|happy|快說！|Go on!
@shirin
g|happy|我回去跟同事演過了！我演小小熊！|We acted it out at work! I was the little bear!
g|idle|主管演大熊。他不用演。快說！|My boss was the big one. He didn't have to act. Go on!

# 1
s|forest
a|idle|森林裡有一間房子，住著大大熊、中熊，還有小小熊。|In a house in the wood lived a great big bear, a middling bear, and a little small bear.
a|idle|熊的房子我沒見過，先借一間客棧。你把椅子想大一點。|I've never seen a bears' house, so I've borrowed an inn. Make the chairs a bit bigger.
s|inn-dining-hall
a|idle|早上，牠們煮了粥，盛成三碗。大碗，中碗，小小碗。|In the morning they made porridge, and put it in a big bowl, a middling bowl, and a little small bowl.
a|idle|粥太燙了。大大熊說：「我們先去散步。」|It was too hot. "Let's go for a walk first," said the great big bear.
a|surprised|牠們一走，就有人來了。先看看窗戶，再看看鑰匙孔。|No sooner had they gone than somebody came. They looked in at the window, and then through the keyhole.
a|idle|門沒有鎖。熊從來不會去別人家，所以也沒想過別人會來。|The door wasn't locked. The bears never went into other people's houses, so it hadn't occurred to them.
a|idle|那個人先喝大碗的，太燙。再喝中碗的，太涼。|They tried the big bowl. Too hot. They tried the middling bowl. Too cold.
a|happy|小小碗的剛剛好，就全部喝光了。|The little small one was just right. So they ate it all up.
@nadir
g|surprised|等一下！中碗比大碗涼，小碗應該更涼才對！|Wait! If the middling bowl's colder than the big one, the little one should be colder still!
g|idle|……除非小小熊的碗有蓋子。牠是最聰明的那隻。|…Unless the little bear's had a lid on. It's the cleverest one.
@ahd
g|idle|看了窗戶，又看鑰匙孔。那就是知道裡面沒有人。|They looked in the window, and through the keyhole. So they knew there was nobody in.
g|angry|是故意的。|It was on purpose.
@vellamo
g|happy|每一碗都要試！這個犯人很挑嘛！|They try every single bowl! Fussy, this suspect!
g|happy|有品味！我先排除管家！|They've got taste! That rules out the butler!
@mizan
g|happy|太燙。太涼。剛剛好。|Too hot. Too cold. Just right.
g|happy|「剛好」！這個人跟我一樣！|"Just right"! They're like me!
@chandani
g|surprised|喝光了？！那小小熊的早餐呢？！|All of it?! What about the little bear's breakfast?!
g|sad|牠散步回來一定很餓耶……|It'll be so hungry when it gets back…
@shirin
g|happy|三碗都喝了！我去吃喜酒也是這樣，每道都嚐一口！|They try all three! I'm like that at weddings, I have a taste of everything!
g|nervous|……不過我有被邀請啦。|…I've been invited, though.

# 2
s|inn-dining-hall
a|idle|吃飽了，那個人想坐一下。旁邊有三張椅子。|Now they'd eaten, they wanted to sit down. There were three chairs.
a|idle|大大熊的太硬，中熊的太軟。小小熊的又是剛剛好。|The great big bear's was too hard. The middling bear's was too soft. The little one's was just right again.
a|happy|那個人舒舒服服地坐著，還搖了兩下。|They sat back nice and comfortably, and rocked a bit.
q|接下來，椅子怎麼了？|What happens to the chair next?
o|一直搖，停不下來|It won't stop rocking
a|happy|停不下來也很可怕。可是比那個還快。|That would be scary, too. But it's quicker than that.
o|壞掉了|It breaks
a|happy|你有聽到聲音對不對。|You heard it creak, didn't you?
o|椅子也睡著了|It falls asleep as well
a|happy|熊的家具，說不定會喔。可是這張沒有。|With bears' furniture, you never know. But not this one.
q|end
r
a|surprised|啪！椅子底掉了，那個人坐在地上。|Crack! The bottom fell out of the chair, and down they went on the floor.
a|idle|那張是小小熊的椅子，做得小小的。那個人還一直搖。|It was the little bear's chair, and it wasn't made for that. And they would keep rocking.
a|idle|那個人站起來，罵了椅子一句，就上樓去了。|They got up, said something rude to the chair, and went upstairs.
a|sad|如果是我寫，會有人把那張椅子扶起來。|If I were writing it, somebody would have stood that chair up again.
@nadir
g|surprised|小小熊的椅子裝得下那個人，又被坐壞了！|They fit into the little bear's chair, and then they broke it!
g|happy|所以那個人不大，可是比小小熊重！線索！|So they aren't big, but they're heavier than the little bear! That's a clue!
@ahd
g|angry|坐壞別人的椅子，還罵椅子。|They break somebody's chair, and then they're rude to it.
g|idle|應該留下來修。|They ought to stay and mend it.
@vellamo
g|happy|罵椅子！哈哈哈！我也罵過椅子！|Rude to the chair! Ha ha ha! I've done that!
a|happy|然後呢？|And then?
g|nervous|隔天椅子還在那裡，我覺得它在看我。|Next day it was still there. I felt as if it was looking at me.
@mizan
g|sad|剛剛好的東西，用一次就壞了。|It was just right, and it broke the first time.
g|idle|壞掉的椅子也有形狀。像一個張開的嘴巴。|A broken chair's got a shape, too. It's like an open mouth.
@chandani
g|sad|小小熊的！又是小小熊的！|The little bear's! The little bear's again!
g|angry|為什麼都挑小的欺負！|Why do they always pick on the little one!
@shirin
g|happy|哈哈哈哈！掉下去了！|Ha ha ha ha! Down they go!
g|happy|對不起！可是「啪」一聲，真的好好笑！|I'm sorry! But that "crack" is so funny!

# 3
s|inn-room
a|idle|樓上有三張床。大大熊的，枕頭太高。|Upstairs there were three beds. The great big bear's was too high at the head.
a|idle|中熊的，腳那邊太高。|The middling bear's was too high at the foot.
a|happy|小小熊的，哪裡都剛剛好。|The little small bear's wasn't too high anywhere. It was just right.
a|idle|那個人蓋上棉被，蓋到頭上，就睡著了。|They pulled the covers right up over their head, and fell asleep.
a|idle|外面，三隻熊散完步，慢慢走回家。|Outside, the three bears had finished their walk, and were strolling home.
a|sad|我總會想，那個人是有多累，才會在別人家睡得那麼熟。|I always wonder how tired they must have been, to sleep so soundly in somebody else's house.
@nadir
g|idle|為什麼不快點走？拿了東西，就應該跑啊。|Why don't they just leave? If you've been stealing, you ought to run.
g|surprised|……除非不是來拿東西的！|…Unless they didn't come to steal!
@ahd
g|headache|吃了，坐了，現在還睡。|They've eaten, and they've sat, and now they're asleep.
g|idle|……也許是沒有地方去。|…Perhaps they've nowhere to go.
@vellamo
g|happy|蓋到頭上！這下連臉都看不到！你故意的！|Over their head! So now we can't even see the face! You did that on purpose!
a|happy|書上真的這樣寫。|It really says so in the book.
g|happy|那我對這個作者另眼相看！|Then I think a lot more of the author!
@mizan
g|happy|一碗，一張椅子，一張床。都是最小的。|A bowl, a chair, a bed. It's always the smallest.
g|idle|那個人的心，大概也是那個大小。|I think that's the size their heart is, too.
@chandani
g|surprised|睡著了？！不可以睡！熊要回來了！|Asleep?! They mustn't sleep! The bears are coming!
g|nervous|快起來——（小聲）快起來——|Wake up… (in a whisper) Wake up…
a|happy|你剛剛不是站小小熊那邊？|I thought you were on the little bear's side.
@shirin
g|idle|可以睡到那麼熟，好羨慕喔。|Imagine sleeping that well. I'm so jealous.
g|happy|我們錢莊屋頂也剛剛好，可是下面會喊我的名字。|The roof at our bank's just right as well, but then they shout for me from below.

# 4
s|inn-dining-hall
a|idle|三隻熊回到家。大大熊看看碗，說：「有人碰過我的粥！」|The bears came home. The great big bear looked at his bowl. "Somebody's been at my porridge!" he said.
a|idle|中熊說：「也有人碰過我的粥！」|"Somebody's been at my porridge, too!" said the middling bear.
a|sad|小小熊說：「有人碰過我的粥，還全部喝光了！」|"Somebody's been at my porridge," said the little small bear, "and eaten it all up!"
a|idle|大大熊說：「有人坐過我的椅子！」中熊說：「我的也是！」|"Somebody's been in my chair!" said the great big bear. "And mine!" said the middling bear.
a|sad|小小熊說：「有人坐過我的椅子，還把它坐壞了！」|"Somebody's been in my chair," said the little small bear, "and broken it right through!"
a|nervous|說大大熊的時候，聲音要很粗。我、我練習過了。|You're supposed to do the great big bear in a great gruff voice. I-I've been practising.
@nadir
g|happy|姊！再一次！大大熊那句再一次！|Do it again! Do the big bear again!
a|nervous|（咳了一聲）有、有人碰過我的粥。|(clearing her throat) S-somebody's been at my porridge.
g|happy|好像舅舅找不到眼鏡的時候！|You sound just like Uncle when he can't find his glasses!
@ahd
g|happy|……你剛剛的聲音。|…That voice you did.
a|nervous|不像嗎？|Wasn't it any good?
g|happy|不像。可是你可以再做一次。|No. But you can do it again.
@vellamo
g|happy|不行不行，大大熊要這樣——有！人！碰！過！|No, no, the big bear goes like this. SOMEBODY'S! BEEN! AT!
a|surprised|……茶杯在晃。|…The cups are rattling.
g|happy|這才叫大大熊！|Now that's a big bear!
@mizan
g|happy|大聲，中聲，小聲。三個圓，一個比一個小。|Loud, and middling, and soft. Three circles, each one smaller.
g|idle|小小聲的那個，最清楚。|The little soft one's the clearest.
@chandani
g|sad|大大熊的有剩，中熊的也有剩。只有小小熊的什麼都沒有了。|The big bear's got some left, and so has the middling one. Only the little bear's got nothing.
g|angry|分給牠啊！一人給牠一半！|Share with it! They can both give it half!
@shirin
g|happy|「有人碰過我的粥，還全部喝光了！」（捏著鼻子）我像不像？！|"And eaten it all up!" (pinching her nose) Do I sound like it?!
a|happy|好像。|You do.
g|happy|我就說我有天分！|I knew I had a gift!

# 5
s|inn-room
a|idle|三隻熊一步一步上樓。|Step by step, the three bears went upstairs.
a|idle|大大熊說：「有人睡過我的床！」中熊說：「我的也是！」|"Somebody's been in my bed!" said the great big bear. "And mine!" said the middling bear.
a|idle|小小熊走到自己的床邊。棉被鼓鼓的，會一上一下。|The little small bear went over to its own bed. There was a lump under the covers. It was going up and down.
a|surprised|小小熊說：「有人睡在我的床上，還在這裡！」|"Somebody's been in my bed," said the little small bear, "and they're still here!"
a|idle|大大熊的聲音，那個人在夢裡聽成打雷。中熊的，聽成有人在說話。|In their sleep they'd heard the big bear as thunder, and the middling bear as somebody talking in a dream.
a|idle|只有小小熊的聲音又尖又細，一下子就把人叫醒了。|But the little bear's voice was so shrill that it woke them up at once.
a|surprised|棉被動了一下。|The covers moved.
q|棉被裡是誰？|Who's under the covers?
o|一隻狐狸|A fox
a|happy|狐狸啊。會偷吃東西，又會自己開門。很有道理。|A fox. They steal food, and they can open doors. That makes sense.
o|一位老婆婆|An old woman
a|surprised|老婆婆！大部分的人都猜不到這個。|An old woman! Most people never think of that.
o|一個小女孩|A little girl
a|happy|小女孩。小小熊的椅子跟床，她都剛剛好。|A little girl. The little bear's chair and bed would be just right for her.
o|第四隻熊|A fourth bear
a|surprised|第四隻！那牠們就要煮四碗粥了。|A fourth! Then they'll have to make four bowls of porridge.
q|end
@nadir
g|surprised|尖的聲音比較容易叫醒人！真的！|High sounds do wake you up more easily! It's true!
g|nervous|……等一下，三隻熊站在床邊看著你，那才會醒吧！|…Hang on, three bears are standing there looking at you! That's what'd wake you up!
@ahd
g|idle|（手已經放在刀上）|(her hand already on her sword)
a|surprised|Ahd，是故事。|Ahd, it's a story.
g|nervous|……我知道。|…I know.
@vellamo
g|happy|揭曉！快點揭曉！我猜是熊的親戚！|The reveal! Quick, the reveal! I say it's a relation!
g|happy|這種不請自來，吃完還睡的，一定是親戚！|Turns up uninvited, eats, and goes to sleep? It's got to be family!
@mizan
g|idle|棉被裡面，是一個還不知道的形狀。|There's a shape under the covers, and we don't know it yet.
g|happy|不要太快打開。這樣很好看。|Don't lift them too soon. It's lovely like this.
@chandani
g|nervous|（躲到墊子後面，只露出眼睛）|(ducking behind a cushion, with only her eyes showing)
g|nervous|是、是誰……是大的還是小的……|Wh-who is it… Is it big, or little…
@shirin
g|happy|是帥哥！拜託是帥哥！|A handsome stranger! Please let it be a handsome stranger!
a|nervous|……坐得進小小熊的椅子喔。|…One who fits in the little bear's chair.
g|surprised|啊。那是小帥哥！|Oh. A small handsome stranger!
@then
r

# fork
a|happy|好，要掀棉被了。|Right. Time to lift the covers.
a|idle|奇怪的是，每個地方掀開來，裡面的人都不一樣。|The funny thing is, there's somebody different underneath, depending on who's telling it.
a|idle|做的事情一模一樣，後來的下場可差多了。你想看到誰？|They all did the same things, but they don't all get the same treatment. Who would you like it to be?

# end fox
s|inn-room
a|surprised|棉被裡是一隻狐狸。牠叫抓抓腳。|It was a fox. His name was Scrapefoot.
a|idle|三隻熊把牠圍住，開了一個會。|The three bears stood round him, and held a meeting.
a|idle|大大熊說：「把牠吊起來！」中熊說：「把牠丟進水裡！」|"Let's hang him!" said the great big bear. "Let's drown him!" said the middling bear.
a|idle|小小熊說：「把牠從窗戶丟出去就好。」|"Let's just throw him out of the window," said the little small bear.
a|happy|大大熊抓一邊，中熊抓一邊，一、二、三，丟！|The big bear took one end, and the middling bear took the other. One, two, three, and out he went!
s|forest
a|idle|狐狸坐起來，搖搖這隻腳，又搖搖那隻腳。|The fox sat up. He shook one leg, and then he shook another.
a|happy|牠說：「沒有斷！」就跑回家了，再也沒有來過。|"Nothing broken!" he said. And he ran off home, and never came back.
@after
a|idle|小小熊的粥被喝光了，椅子也坐壞了。|The little bear had lost its porridge and its chair.
a|happy|可是牠想到的處罰，是最輕的。|And yet it's the one who thought of the lightest punishment.
a|sad|那張椅子後來怎麼樣，書上沒有寫。|The book doesn't say what became of that chair.
@nadir
g|happy|犯人是狐狸！不大，可是比小小熊重！我的線索對了！|It was a fox! Not big, but heavier than the little bear! My clue was right!
a|happy|你好厲害。|You're very clever.
g|surprised|可是狐狸會喝粥嗎？！會坐椅子嗎？！|But do foxes eat porridge?! Do they sit in chairs?!
a|happy|你前面都沒有問熊會不會。|You never asked whether bears do.
g|nervous|……對耶。我被故事騙過去了。|…So I didn't. The story got past me.
g|idle|二樓丟下來，落在草叢，腳沒有斷。這個算得出來。我等一下算。|Out of an upstairs window, into the bushes, and nothing broken. I can work that out. I'll do it later.
@ahd
g|happy|小小熊判得好。|The little bear judged it well.
a|idle|你覺得不會太輕嗎？|You don't think it's too light?
g|idle|牠吃了一碗粥，坐壞一張椅子。不用吊起來。|He ate a bowl of porridge, and broke a chair. You don't hang someone for that.
g|idle|要賠。先丟出去，再叫牠賠。|He should pay for it. Throw him out first, and then make him pay.
a|happy|牠跑掉了。|He ran away.
g|idle|我會去找牠。椅子要修兩天，牠來扶著。|I'd go and find him. It takes two days to mend a chair. He can hold it steady.
@vellamo
g|happy|狐狸！我猜親戚猜錯了！不過這個更好！|A fox! I was wrong about the relation! But this is even better!
g|happy|吊起來、淹死、丟窗戶！一個比一個小！連開會都是大中小！|Hang him, drown him, chuck him out! Each one's smaller than the last! Even the meeting comes in three sizes!
a|happy|你有發現。|You noticed.
g|happy|「沒有斷！」我每次從駱駝上摔下來，也是先說這句！|"Nothing broken!" That's what I always say when I fall off a camel!
a|surprised|你常常摔？|Do you fall off a lot?
g|nervous|……以前。以前。|…I used to. Used to.
@mizan
g|happy|狐狸從方方的窗戶出去。那個方方的洞裡，剛好有一隻狐狸。|A fox goes out through a square window. For a moment, there's a fox in the square. Just right.
a|happy|只有一下子。|Only for a moment.
g|happy|一下子就夠了。我畫那一下。|A moment's enough. That's the bit I'll draw.
g|idle|（把最小的那顆棗子推過來）這是小小熊的。牠最大。|(pushing the smallest date across) This one's the little bear. It's the biggest.
a|surprised|最小的最大？|The smallest is the biggest?
g|happy|嗯。今天是。|Mm. Today it is.
@chandani
g|happy|小小熊好棒！牠最小，可是牠最乖！|Well done, little bear! It's the smallest, and it's the best!
g|happy|而且狐狸也沒有受傷！大家都沒事！|And the fox isn't hurt! Everybody's all right!
a|happy|只有椅子有事。|Except the chair.
g|idle|椅子我來修！我會用繩子綁！我們棚子的椅子都是我綁的！|I'll mend it! I can tie it up with rope! I've done all the chairs in our shed!
a|idle|坐起來怎麼樣？|What are they like to sit on?
g|laughing|會搖！哇嘎嘎！大家都搶著坐！|They wobble! Wakakaka! Everybody fights over them!
@shirin
g|surprised|狐狸？！我的小帥哥呢？！|A fox?! What about my small handsome stranger?!
a|happy|牠的毛很漂亮。|He's got lovely fur.
g|happy|……好吧！那就算！|…Oh, all right! He'll do!
g|idle|不過這種會我好熟。大的喊最狠，中的跟著喊，只有小的有用。|I know that sort of meeting, though. The big one shouts, the middling one joins in, and only the little one's any use.
a|idle|你們錢莊也這樣？|Is that what it's like at the bank?
g|happy|對！而且最後，都說是大的想出來的！|Yes! And afterwards they say it was the big one's idea!

# end old-woman
s|inn-room
a|surprised|棉被裡是一個老婦人。她跳起來，躲進衣櫃。|It was an old woman. She leapt up, and hid in a cupboard.
a|idle|原來她早上來過，想跟熊當朋友。熊說不要，她就生氣了。|She'd called that morning, hoping to make friends. The bears had said no, and she'd taken offence.
a|angry|三隻熊把她拖出來，丟進火裡。火燒不著她。|The bears dragged her out, and threw her on the fire. It wouldn't burn her.
a|nervous|牠們又把她丟進水裡。她浮在上面。|So they threw her in the water. She floated.
s|watchtower
a|surprised|三隻熊沒有辦法了，就把她丟上城裡最高的塔尖。|They were at their wits' end. So they tossed her up on top of the tallest steeple in the city.
a|happy|書上寫，你如果去看，她現在還在上面。|The book says that if you go and look, she's still up there.
a|idle|這本書是一位姑姑做的，送給四歲的姪子當生日禮物。|An aunt made this book. It was a birthday present for her nephew, who was four.
@after
a|sad|一樣是喝粥、坐椅子、睡覺。狐狸只是從窗戶出去，她要坐在塔上。|She did the same things. When it's a fox, he only goes out of the window. She has to sit on a steeple.
a|sad|而且只有這本書有寫，她一開始是去敲門的。|And this is the only book that says she'd come to pay a call to begin with.
a|nervous|不知道那個姪子，那天晚上有沒有睡著。|I do wonder if that nephew got any sleep that night.
@nadir
g|surprised|火燒不著，水淹不死！她是什麼做的？！|Fire won't burn her, and water won't drown her! What's she made of?!
a|idle|書上沒有解釋。|The book doesn't explain.
g|happy|會浮，又不會燒……是浮石！火山噴出來的那種！|She floats, and she doesn't burn… Pumice! It comes out of volcanoes!
a|happy|老婦人是浮石做的？|The old woman's made of pumice?
g|idle|那她坐在塔上不會冷。可是會有鳥。|Then she won't be cold up there. She'll have birds, though.
g|happy|鳥會陪她！比熊好！|The birds'll keep her company! They're nicer than bears!
@ahd
g|headache|她想當朋友。|She wanted to be friends.
a|sad|嗯。熊說不要。|Mm. And the bears said no.
g|idle|說不要可以。那是牠們的門。|They're allowed to say no. It's their door.
g|idle|她闖進去，不對。可是丟進火裡，更不對。|She was wrong to go in. But throwing her on a fire's worse.
a|idle|那要怎麼判？|So what's your verdict?
g|headache|……三隻熊去塔上，把她接下來。她修椅子。然後大家喝一次粥。|…The bears go up the steeple, and get her down. She mends the chair. And then they all have porridge.
@vellamo
g|surprised|塔尖？！最後是塔尖？！|A steeple?! It ends with a steeple?!
g|happy|哈哈哈哈！這個姑姑是天才！四歲生日禮物耶！|Ha ha ha ha! That aunt's a genius! For a four-year-old's birthday!
a|happy|幾分？|How many points?
g|happy|一百二！膽子加二十！|A hundred and twenty! Twenty extra for nerve!
g|idle|不過那個老太太……去敲門，人家說不要。這種我遇過。|That old lady, though… She pays a call, and they turn her away. That's happened to me.
g|sad|站在門口的時候，會假裝自己只是路過。|You stand there on the doorstep, and pretend you were just passing.
@mizan
g|happy|塔尖是三角形的。她坐在一個點上。|A steeple's a triangle. She's sitting on a point.
a|nervous|不會痛嗎？|Doesn't it hurt?
g|idle|大概會。可是那裡看得最遠。|I expect it does. But you can see farthest from there.
g|happy|三隻熊出來散步，她都看得到。大的，中的，小的。|She can see the three bears when they go for their walk. Big, and middling, and small.
g|sad|……從那麼高看，三隻都是一樣大。|…From that high up, they're all the same size.
a|surprised|……嗯。|…Mm.
@chandani
g|surprised|老婆婆？！丟進火裡？！不可以！！|An old lady?! On the fire?! They can't!!
a|nervous|沒有燒到。|She didn't get burned.
g|angry|沒有燒到也不可以！她只是想交朋友！|They still can't! She only wanted to make friends!
g|sad|……我剛剛說我站小小熊那邊，我現在好難過。|…I said I was on the little bear's side. Now I feel awful.
a|sad|兩邊都可以站的。|You can be on both sides.
g|happy|那我去塔下面喊：「老婆婆！我當你的朋友！」她一定聽得到！|Then I'll stand under the steeple and shout, "Grandma! I'll be your friend!" She'll hear me!
@shirin
g|happy|丟上塔尖！哈哈哈哈！我的眼淚！|Up on a steeple! Ha ha ha ha! I'm crying!
a|happy|今天是笑出來的。|From laughing, this time.
g|happy|對！（擦眼睛）……等一下。她是先來敲門的？|Yes! (wiping her eyes) …Wait. She knocked first?
a|idle|嗯。早上來的。|Mm. That morning.
g|idle|那就是鄰居啊。住在附近，沒有人理她。|Then she's a neighbour. She lives nearby, and nobody talks to her.
g|sad|……我們那條街也有一個。我明天帶點心去好了。|…There's one in my street. I think I'll take her some sweets tomorrow.

# end girl
s|inn-room
a|surprised|棉被裡是一個小女孩。她的頭髮亮亮的。|It was a little girl. She had bright shining hair.
a|idle|她一睜開眼睛，就看到三隻熊排成一排，在看她。|She opened her eyes, and there were three bears in a row, looking at her.
a|surprised|她大叫一聲，從窗戶跳出去，跑進了森林。|She gave a shriek, jumped out of the window, and ran off into the wood.
s|farmland
a|idle|她一路跑回家，以後再也沒有去過三隻熊的家。|She ran all the way home, and never went near the bears' house again.
a|idle|寫書的人把老婦人改成女孩，理由是老婦人的故事太多了。|The writer had changed the old woman to a girl. There were too many old women in stories, he said.
a|happy|從那以後，大家就只記得女孩了。|And from then on, the girl was the only one people remembered.
s|inn-dining-hall
a|sad|這一句是我自己加的：小小熊坐在地上吃晚飯。|This line I added myself: the little bear had its supper sitting on the floor.
@after
a|idle|女孩沒有被丟出去，也沒有被抓住。她就跑掉了。|Nobody threw her out, and nobody caught her. She just ran away.
a|sad|換成狐狸和老婦人，三隻熊都好凶。換成她，大家都說好可愛。|When it's a fox or an old woman, the bears are so fierce. When it's her, people only say how sweet she is.
a|sad|小小熊的粥和椅子，每一次都沒有人賠。|Whoever it is, nobody ever pays the little bear for the porridge and the chair.
@nadir
g|surprised|所以老婦人被換掉，只是因為太多了？！|So the old woman got swapped, just because there were too many of them?!
a|happy|他真的這樣寫。|That's really what he wrote.
g|happy|那以後女孩的故事太多，會不會又換掉？！|When there are too many girls, will they swap her, too?!
a|surprised|……說不定會。|…They might.
g|happy|換成弟弟！我可以！我會把粥留一半！|Swap her for a little brother! I could do it! I'd leave half the porridge!
g|idle|椅子我就不坐了。我會先看榫頭。|I wouldn't sit in the chair, though. I'd check the joints first.
@ahd
g|headache|是小孩。|It's a child.
a|idle|嗯。判得下去嗎？|Mm. Can you still pass sentence?
g|headache|……可以。小孩也要說對不起。|…Yes. Children have to say sorry, too.
g|idle|不用丟，也不用罵。帶她回去，敲門，說完再回家。|You don't throw her out, and you don't shout. You take her back, she knocks, she says it, and she goes home.
a|happy|誰帶她去？|Who takes her?
g|idle|我。三隻熊，她一個人會怕。|I would. There are three bears. She'd be scared by herself.
@vellamo
g|happy|排成一排看她！哈哈哈！這個畫面太好了！|All in a row, looking at her! Ha ha ha! What a picture!
g|idle|不過結尾有點弱。跑回家，然後呢？|It's a weak ending, though. She runs home, and then what?
a|idle|沒有然後了。|That's all there is.
g|angry|扣十分！闖禍的人不用負責，看的人會空空的！|Ten points off! If nobody has to answer for it, it leaves you feeling empty!
g|happy|你加的那句比較好。小小熊坐在地上。加回來十五分！|Your line's better. The little bear on the floor. Fifteen points back on!
a|surprised|那就多了五分。|Then it's five points up.
@mizan
g|idle|狐狸。老婦人。女孩。棉被的形狀每次都一樣。|A fox. An old woman. A girl. The covers make the same shape every time.
a|idle|嗯。|Mm.
g|happy|大家先看到形狀，再決定要不要生氣。|People see the shape first. Then they decide whether to be angry.
a|surprised|……你說得好準。|…That's exactly it.
g|idle|我以前也被人看成好幾種東西。後來我就不管了，去屋頂上。|People used to see me as all sorts of things. After a while I stopped minding, and went up on the roof.
g|happy|屋頂剛剛好。|The roof's just right.
@chandani
g|surprised|是小女孩！她有沒有跌倒？！從窗戶跳下去耶！|A little girl! Did she fall over?! She jumped out of a window!
a|happy|沒有。跑得好快。|No. She was very quick.
g|sad|她一定嚇死了……可是小小熊也很難過……|She must have been so scared… But the little bear's sad, too…
g|happy|她可以帶新的粥回來！兩個小的一起吃！她們一樣大耶！|She can bring some more porridge! The two little ones can eat it together! They're the same size!
a|surprised|……椅子剛剛好，床也剛剛好。真的一樣大。|…The chair was just right, and the bed was just right. So they are.
g|laughing|那她們就是朋友啊！哇嘎嘎！只是還不知道！|Then they're friends! Wakakaka! They just don't know it yet!
@shirin
g|happy|三隻熊排一排！我會嚇到連鞋子都不要了！|Three bears in a row! I'd have left my shoes behind!
g|idle|不過她回家以後，一定沒有跟媽媽說。|I bet she never told her mother, though.
a|happy|你怎麼知道？|How do you know?
g|nervous|因為我小時候吃光別人的喜餅，也是回家什麼都沒說。|Because when I was little I ate up someone's wedding cakes, and I went home and never said a word.
a|surprised|後來呢？|What happened?
g|happy|嘴邊都是糖粉！我媽媽一看就知道了！|I had sugar all round my mouth! My mother knew the minute she saw me!
`
});
