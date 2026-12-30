/* 〈路上的六隻動物〉 接力故事(relay):一位神在追一位小姐,沿路問六隻動物「她離我近不近」。
   寫法見 docs/故事寫作規範.md「接力故事」,寫完跑 node tools/check_story.js
   說「很近」的(禿鷹、山獅、隼)得到祝福,說「很遠」的(臭鼬、狐狸、鸚鵡)被罵。順序和內容照原書。
   藏的事:她早就說過不要了,說很遠的三隻才是真話,而且都在幫她。
   線索:1 她沒有回頭／2 臭鼬的尾巴都是沙(牠在掃腳印)／3 神沒有回答「她在等你嗎」／4 狐狸脖子上有藍線(她謝謝牠帶路)／
   5 聽到喊聲她走得更快／6 鸚鵡學她說話:「我說過不要了」。第 1～5 段都不要說破,Shirin 還會覺得很浪漫。
   原書裡他用騙的讓她有了孩子,這裡整段拿掉,Ariadne 只在結局說「還有更過分的事,我不想說」。 */
TEA.stories.push({
  id: 'six-animals', relay: true,
  heading: '遇見的動物（{a}／{b}）|Animals met ({a} of {b})',
  title: '路上的六隻動物|Six Animals on the Road',
  blurb: '一位神穿著金色的衣服，從山上一路跑到海邊。他在找一個人。路上每遇到一隻動物，他都問：「她離我近不近？」|A god in golden clothes is running from the mountains to the sea. He\'s looking for someone. He asks every animal he meets the same thing. "Is she near?"',
  region: 'america', place: '秘魯|Peru',
  veil: {
    origin: '出自秘魯山區瓦羅奇里的一本古書，大約四百年前，用當地的克丘亞語寫成。那是少數用安地斯人自己的語言，把老故事記下來的書。|From an old book made in Huarochiri, in the mountains of Peru, about four hundred years ago. It\'s in Quechua. Very few books tell the old stories of the Andes in a language of the Andes.',
    history: '動物的順序，還有牠們得到什麼，都照書上寫的。當地人用這個故事說明，為什麼每種動物會是現在的樣子。Ariadne 拿掉了一段情節，也加了幾樣小東西。那位神在找誰，要等有人聽完結局，才會寫在這裡。|The animals come in the same order as in the book, and are given the same things. The story explains how each came to be as it is. Ariadne has left one part out, and put a few small things in. Who the god was looking for will be written here once somebody has heard the ending.'
  },
  origin: '出自秘魯山區瓦羅奇里的一本古書，大約四百年前，用當地的克丘亞語寫成。那是少數用安地斯人自己的語言，把老故事記下來的書。|From an old book made in Huarochiri, in the mountains of Peru, about four hundred years ago. It\'s in Quechua. Very few books tell the old stories of the Andes in a language of the Andes.',
  history: '神叫庫尼拉亞，她叫卡維亞卡。書裡他用騙的讓她有了孩子，她才抱著孩子走進海裡，變成兩塊岩石，據說現在還看得到。Ariadne 不說那一段。尾巴上的沙、藍色的線、鸚鵡學的那句話，還有動物後來去看她，都是她加的。|The god is Cuniraya, and she is Cavillaca. In the book he tricks her into having a child. She carries it into the sea, and they turn into two rocks, which people say can still be seen. Ariadne leaves that out. The sand, the blue thread, the parrots\' words and the visits at the end are hers.',
  parts: ['禿鷹', '臭鼬', '山獅', '狐狸', '隼', '鸚鵡'],
  chapters: [
    { guest: 'chandani', title: '禿鷹|The Condor', clue: '禿鷹說：「很近！」牠從天上看到一個小小的人，一直往前走。|"Near!" said the condor. From the sky it had seen someone very small, walking on and on.' },
    { guest: 'nadir', title: '臭鼬|The Skunk', clue: '臭鼬說：「很遠。」牠的尾巴上都是沙。|"Far," said the skunk. There was sand all over its tail.' },
    { guest: 'ahd', title: '山獅|The Puma', clue: '山獅說：「很近！」牠問神一個問題，神沒有回答。|"Near!" said the puma. It asked the god something, and he didn\'t answer.' },
    { guest: 'shirin', title: '狐狸|The Fox', clue: '狐狸說：「很遠。」牠的脖子上綁著一條藍色的線。|"Far," said the fox. There was a blue thread round its neck.' },
    { guest: 'mizan', title: '隼|The Falcon', clue: '隼說：「很近！」神大聲喊她，她走得更快了。|"Near!" said the falcon. The god shouted to her, and she walked faster.' },
    { guest: 'vellamo', title: '鸚鵡|The Parrots', clue: '鸚鵡一直喊：「很遠！」牠們還會學一句話，是她說過的。|"Far!" shouted the parrots. And there was something else they could say. They\'d heard it from her.' }
  ],
  endings: [
    { id: 'island', title: '海上的石頭|The Rock in the Sea', hint: '神跑到海邊了。六隻動物，到底誰說了真話？|The god has come to the sea. Which of the six animals told the truth?', source: '秘魯的瓦羅奇里古書，十七世紀初|the Huarochiri manuscript, Peru, early 17th century' }
  ],
  script: `
# 1
a|happy|今天的故事有六隻動物。第一隻，我當然要先問你。|There are six animals in today's story. So of course I'm asking you first.
g|happy|六隻！！我可以全部都聽嗎！！|Six!! Can I have all of them?!
a|happy|一隻就好。其他的，要留給別人。|Just one. I've got to save some for the others.
g|sad|好吧……那我這隻要很大隻。|All right… Then I want mine to be a big one.
s|sky
a|happy|很大隻。是禿鷹。翅膀張開，比兩個人躺下來還要長。|It's very big. It's a condor. With its wings open, it's longer than two people lying down.
g|surprised|哇！！那牠可以抱兩個人！！|Wow!! Then it could hug two people!!
s|caravan-road
a|idle|好遠的地方有很高的山。有一天，一位神從山上跑下來，跑得好急。|Far away there are some very high mountains. One day a god came running down from them, in a great hurry.
a|happy|他全身穿著金色的衣服，連路邊的石頭都被照亮了。|He was dressed in gold from head to foot. Even the stones by the road lit up.
g|happy|金色的！跑步的時候會不會重？|Gold! Isn't it heavy to run in?
a|idle|他看到禿鷹，就問：「兄弟，前面有一位小姐，對不對？她離我近不近？」|He saw the condor. "Brother," he said, "there's a lady ahead, isn't there? Is she near?"
g|idle|他在找人嗎？她掉了東西，他要還她？|Is he looking for her? Did she drop something, and he wants to give it back?
a|nervous|嗯……先聽禿鷹怎麼說。|Mm… Let's hear what the condor says.
s|sky
a|idle|禿鷹飛得很高，看得很遠。牠看到路上有一個小小的人，一直往前走，沒有回頭。|The condor flew very high, and could see a long way. It saw someone very small on the road, walking on and on, and not looking back.
a|happy|禿鷹說：「很近！你快一點，就追得到了！」|"She's near!" said the condor. "Go a little faster, and you'll catch her!"
s|caravan-road
a|happy|神好高興。他說：「說得好！我要送你一樣東西，永遠都有效。」|The god was delighted. "Well said!" he told it. "I'm going to give you something, and it'll last for ever."
q|他送給禿鷹什麼？|What did he give the condor?
o|一件金色的衣服|A golden coat
a|happy|金色的禿鷹！好漂亮。可是你看過的禿鷹，應該都是黑的。|A golden condor! How lovely. But I expect that all the ones you've heard of are black.
a|surprised|他說：「你飛到哪裡，都找得到東西吃。山裡死掉的動物，全部都給你。」|"Wherever you fly," he said, "you'll find something to eat. Whatever dies in these mountains is yours."
o|到哪裡都有飯吃|Food wherever it goes
a|surprised|有飯吃，對了！他說：「山裡死掉的動物，全部都給你。」|Food is right! "Whatever dies in these mountains," he said, "is yours."
o|好聽的聲音|A beautiful voice
a|happy|好聽的聲音！禿鷹其實不太會叫，只會嘶嘶嘶。他忘記送這個了。|A voice! Condors can't really sing. They only hiss. He must have forgotten that one.
a|surprised|他說：「你飛到哪裡，都找得到東西吃。山裡死掉的動物，全部都給你。」|"Wherever you fly," he said, "you'll find something to eat. Whatever dies in these mountains is yours."
q|end
r
g|idle|死掉的動物……|The ones that die…
g|happy|那很好！有禿鷹在，山上就乾乾淨淨的！牠是收拾的人！|That's good! It keeps the mountains nice and clean! It's the one who tidies up!
a|surprised|……我本來怕你會難過。|…I was afraid that you'd be sad.
g|idle|不會。總要有人做。牠還做得很認真。|No. Somebody's got to do it. And it does it properly.
a|happy|神還說：「誰傷害你，誰就會倒楣。」然後他又往前跑了。|"And if anyone hurts you," said the god, "they'll be sorry." And off he ran again.
g|happy|這位神很好！我喜歡他！問一句話，就送人家一輩子的飯！|I like him! He asks one little question, and gives it dinner for life!
g|idle|希望他趕快找到那位小姐。東西掉了會很急的。|I hope he finds the lady soon. It's horrible when you've lost something.
s|home
a|nervous|……嗯。第二隻，是黑白的，小小的。我想問 Nadir。|…Mm. The second one's black and white, and quite small. I want to ask Nadir.
g|happy|叫他先摸摸牠！|Tell him to stroke it first!

# 2
g|happy|Chandani 說是黑白的，小小的，叫我先摸摸牠！|Chandani says that it's small, and black and white, and I ought to stroke it first!
a|nervous|不要摸。|Don't stroke it.
g|surprised|會咬人？！|Does it bite?!
a|happy|比咬人還糟糕。你等一下就知道了。|It's worse than that. You'll see.
s|caravan-road
a|idle|有一位神，穿著金色的衣服，一路往海邊跑。他在找前面的一位小姐。|A god in golden clothes is running down to the sea. He's looking for a lady, somewhere ahead.
a|idle|他先遇到禿鷹。禿鷹說：「很近！」他好高興，就送牠到哪裡都有飯吃。|First he met a condor. "She's near!" it said. He was so pleased that he gave it food wherever it goes.
g|happy|所以說對答案就有獎品！好，第二題！|So if you get it right, there's a prize! Good. Next question!
s|forest
a|happy|第二隻是臭鼬，那個時候還不臭。牠黑黑白白的，尾巴像一把大刷子。|The second was a skunk. It didn't smell, back then. It was black and white, and its tail was like a big brush.
a|idle|牠站在路中間，喘著氣，尾巴上都是沙。|It was standing in the middle of the road, out of breath. There was sand all over its tail.
g|happy|去野外調查就會這樣！我上次回來，連耳朵裡都有沙！|That's what happens when you do fieldwork! Last time, I even had sand in my ears!
a|idle|神問：「兄弟，她離我近不近？」|"Brother," said the god, "is she near?"
a|idle|臭鼬想了想，說：「很遠。你不用跑了，追不到的。」|The skunk thought about it. "She's far away," it said. "You may as well stop running. You won't catch her."
g|nervous|喔喔。獎品要沒了。|Uh-oh. There goes the prize.
a|angry|神的臉馬上就變了。他說：「你說這種話！好，我也送你一樣東西！」|The god's face changed. "How dare you!" he said. "Very well. I've got something for you, too!"
q|他「送」給臭鼬什麼？|What did he "give" the skunk?
o|臭死人的味道|A terrible smell
a|surprised|味道，對了！他說：「你以後都是臭的！大家看到你就跑！」|A smell is right! "You'll stink for ever!" he said. "Everyone will run when they see you!"
o|很短很短的腳|Very short legs
a|happy|短短的腳！牠的腳本來就很短了。那是牠自己的，不是被罵的。|Short legs! They were short already. Those were its own. It didn't need cursing for that.
a|surprised|他說：「你以後都是臭的！大家看到你就跑！」|"You'll stink for ever!" he said. "Everyone will run when they see you!"
o|永遠都睡不著|It can never sleep
a|surprised|有一點接近！他真的叫牠只能晚上出門。不過最有名的，是另外一樣。|That's quite close! He did say that it could only go out at night. But there's something it's more famous for.
a|surprised|他說：「你以後都是臭的！大家看到你就跑！」|"You'll stink for ever!" he said. "Everyone will run when they see you!"
q|end
r
g|surprised|太過分了！！牠只是說了觀測結果！！|That's not fair!! It only reported what it saw!!
g|angry|如果我說「今天看不到星星」，就要變臭，那誰還敢當學者！|If I say, "No stars tonight," and I get turned into a stink for it, who'd ever be a scholar?!
a|happy|你會怎麼跟他說？|What would you say to him?
g|idle|我會問他：「你想知道她在哪裡，還是想聽到『很近』？」這是兩個不同的問題。|I'd say, "Do you want to know where she is? Or do you want to hear 'near'?" Those are two different questions.
a|surprised|……我要把這句寫下來。|…I'm going to write that down.
g|happy|寫！旁邊畫一隻臭鼬！|Do! And draw a skunk next to it!
a|idle|神氣呼呼地跑走了。臭鼬坐在路中間，聞了聞自己。|The god ran off in a temper. The skunk sat in the road, and sniffed at itself.
g|sad|好想給牠一塊肥皂。|I wish that I could give it some soap.
s|home
a|idle|第三隻很大，也很會打架。我想請 Ahd 來聽。|The third one's big, and it's good in a fight. I'll ask Ahd.
g|happy|跟她說，要說「很近」！|Tell her to say "near"!

# 3
g|idle|Nadir 叫我說「很近」。|Nadir told me to say "near".
a|happy|他怕你也被變臭。|He's afraid that you'll be turned into a stink, too.
g|surprised|……什麼？|…What?
s|caravan-road
a|idle|有一位神，穿著金色的衣服，在找一位小姐。他每遇到一隻動物，就問她離他近不近。|A god in golden clothes is looking for a lady. He asks every animal he meets if she's near.
a|idle|禿鷹說很近，得到吃不完的飯。臭鼬說很遠，就變臭了。|The condor said "near", and got all the food it could eat. The skunk said "far", and was made to stink.
g|headache|這個人只想聽他喜歡的。|He only wants to hear what he likes.
a|nervous|嗯。第三隻，是山獅。|Mm. The third was a puma.
s|cave
a|idle|就是山上的大貓，黃黃的，沒有花紋，走路沒有聲音。牠趴在石頭上，看著他跑過來。|It's a big mountain cat, tawny, with no spots, and it walks without a sound. It lay on a rock, and watched him come.
g|happy|牠看到他，他沒有看到牠。|It saw him, and he didn't see it.
a|happy|對。金色的衣服，老遠就看到了。|That's right. You could see those golden clothes for miles.
a|idle|神問：「她離我近不近？」山獅聞了聞風，說：「很近。快到了。」|"Is she near?" said the god. The puma sniffed the wind. "She's near," it said. "You're almost there."
a|happy|神又高興了，說：「我要讓大家都尊敬你！」|The god was happy again. "I'll have everyone look up to you!" he said.
q|他要大家怎麼尊敬山獅？|How were people to honour the puma?
o|看到牠，要跪下來|Kneel when they see it
a|happy|跪下來！在山上遇到大貓，還跪下來，好像不太聰明。|Kneel! If you meet a big cat on a mountain, kneeling isn't very clever.
a|surprised|他說：「大家跳舞的時候，會把你的皮披在身上，頭也戴在頭上！」|"When they dance," he said, "they'll wear your skin on their backs, and your head on their heads!"
o|每天送羊給牠|Bring it a sheep every day
a|happy|送羊！他有說可以吃那裡的駱馬，不過要自己去抓。|Sheep! He did say that it could eat the llamas there. But it had to catch its own.
a|surprised|尊敬的方法是：「大家跳舞的時候，會把你的皮披在身上，頭也戴在頭上！」|As for the honour, "When they dance," he said, "they'll wear your skin on their backs, and your head on their heads!"
o|跳舞的時候，扮成牠|Dress up as it when they dance
a|surprised|扮成牠，對了！他說：「會把你的皮披在身上，頭也戴在頭上！」|Dress up as it is right! "They'll wear your skin on their backs," he said, "and your head on their heads!"
q|end
r
g|idle|……用牠自己的皮？|…Its own skin?
a|nervous|嗯。|Mm.
g|idle|那要先沒有命，才會有人尊敬。|So it's got to be dead first.
a|surprised|……我抄的時候，也覺得哪裡怪怪的。|…I thought there was something funny about it, too, when I copied it out.
g|idle|這個禮物，我不要。|I wouldn't want that present.
a|happy|山獅大概也在想，要不要說謝謝。|I expect the puma was wondering if it ought to say thank you.
g|idle|我問一件事。那位小姐，知道他要來嗎？|I've got a question. Does the lady know that he's coming?
a|surprised|山獅也問了一樣的。牠說：「她在等你嗎？」|The puma asked the same thing. "Is she waiting for you?" it said.
g|idle|他怎麼說？|What did he say?
a|idle|他沒有說。他整理一下衣服，又跑走了。|He didn't. He straightened his clothes, and ran on.
g|idle|嗯。|Mm.
s|home
a|idle|下一隻是狐狸。我想問 Shirin。|The next one's a fox. I want to ask Shirin.
g|happy|她會喜歡。她喜歡毛很多的。|She'll like that. She likes them fluffy.

# 4
g|lovestruck|聽說有一位穿金色衣服的神，追一位小姐，追過好幾座山！！|I hear that there's a god dressed in gold, and he's chasing a lady over mountain after mountain!!
a|nervous|誰、誰跟你說的？|W-who told you that?
g|happy|Chandani 說他在找人，Ahd 說他很急！兩個加起來，就是愛情！！|Chandani says that he's looking for someone, and Ahd says he's in a hurry! Put them together, and it's love!!
a|nervous|……先聽狐狸。|…Let's hear about the fox.
s|farmland
a|idle|神已經跑過禿鷹、臭鼬和山獅。山越來越矮，風裡有一點鹹鹹的味道。|The god had passed the condor, the skunk and the puma. The hills were getting lower, and there was a taste of salt in the wind.
g|lovestruck|快到海邊了……他們會在海邊見面……|They're nearly at the sea… They'll meet on the beach…
a|happy|路邊坐著一隻狐狸，尾巴毛毛的，脖子上綁著一條藍色的線。|There was a fox sitting by the road, with a bushy tail, and a blue thread tied round its neck.
g|happy|好可愛！！誰幫牠打扮的！！|How sweet!! Who dressed it up?!
a|idle|牠沒有說。神問牠：「她離我近不近？」|It didn't say. "Is she near?" the god asked it.
a|idle|狐狸看了看路，說：「很遠。她已經走很遠了。你回家吧。」|The fox looked down the road. "She's far away," it said. "She's gone a long way by now. You'd better go home."
g|surprised|不要這樣說！！你會變臭的！！|Don't say that!! You'll be made to stink!!
a|happy|臭的已經送過了。這一次，他想了別的。|He'd used up the stink already. This time he thought of something else.
q|他對狐狸說了什麼？|What did he say to the fox?
o|「你的尾巴會掉下來！」|"Your tail will drop off!"
a|happy|尾巴還在！不然今天的狐狸，看起來就像很尖的小狗了。|It's still got its tail! Or foxes today would look like very pointed little dogs.
a|surprised|他說：「大家看到你就追著打！而且你的皮，一毛錢都不值！」|"People will chase you wherever you go!" he said. "And your fur won't be worth a penny!"
o|「你的皮不值錢！」|"Your fur's worthless!"
a|surprised|不值錢，對了！他說：「大家看到你就追著打！皮剝下來，也沒有人要！」|Worthless is right! "People will chase you wherever you go!" he said. "And nobody will want your fur!"
o|「你會忘記回家的路！」|"You'll forget your way home!"
a|happy|忘記路！狐狸最會認路了。這一點，後面還會用到。|Forget the way! Foxes are very good at finding their way. We'll come back to that.
a|surprised|他說：「大家看到你就追著打！而且你的皮，一毛錢都不值！」|"People will chase you wherever you go!" he said. "And your fur won't be worth a penny!"
q|end
r
g|sad|怎麼這樣……牠只是叫他回家……|That's horrid… It only told him to go home…
g|idle|在錢莊，說「不行」的人也都會被罵。明明就是真的不行。|At the bank, it's always the one who says no that gets shouted at. Even when the answer really is no.
a|idle|你被罵過嗎？|Have you been shouted at?
g|happy|天天！有人說我這輩子都不會有好運。那天下班，我就撿到一個銅錢！|Every day! Somebody told me that I'd never have any luck again. And on my way home I found a copper!
a|happy|狐狸也沒有生氣。牠坐在那裡，用腳抓了抓脖子上的線，看著他跑遠。|The fox wasn't cross, either. It sat there, and scratched at its thread, and watched him go.
g|idle|不過，他也是太急了啦！想快點看到喜歡的人，誰都會這樣！|But he was in such a hurry! Anyone would be, if they wanted to see somebody they loved!
g|lovestruck|跑過那麼多座山……如果有人這樣來找我……|All those mountains… If somebody came for me like that…
a|nervous|……Shirin。|…Shirin.
g|happy|嗯？|Mm?
a|nervous|沒、沒事。你先不要哭完，手帕留一條給我。|N-nothing. Don't use up all your handkerchiefs. Save me one.
s|home
a|idle|下一隻在天上，眼睛最好。我想問 Mizan。|The next one's up in the sky, and has the best eyes of all. I'm going to ask Mizan.
g|happy|叫他看清楚一點！我要知道那位小姐穿什麼！|Tell him to look carefully! I want to know what she's wearing!

# 5
g|idle|Shirin 要我看，那位小姐穿什麼。|Shirin wants me to see what the lady's wearing.
a|happy|你看得到的話，跟她說。|If you can see, tell her.
s|caravan-road
a|idle|有一位神，穿著金色的衣服，在追一位小姐，已經問過四隻動物。|A god in golden clothes is following a lady. He's asked four animals already.
a|idle|說很近的，都得到禮物。說很遠的，都被罵了。|The ones that said "near" got presents. The ones that said "far" got cursed.
g|idle|那後面的動物，會越來越不敢說話。|Then the animals further on will be more and more afraid to talk.
a|surprised|……我沒有想過這個。|…I hadn't thought of that.
s|sky
a|idle|第五隻是隼。牠比禿鷹小很多，可是眼睛最尖，連草裡的老鼠都看得到。|The fifth was a falcon. It's much smaller than a condor. But it's got such sharp eyes that it can see a mouse in the grass.
g|happy|上面看下來，路是一條線。|From up there, the road's a line.
a|happy|對。線上有兩個點。後面那個是金色的，好亮。|Yes. And there were two dots on it. The one behind was gold, and very bright.
g|idle|前面那個呢？|And the one in front?
a|idle|沒有發光。走得好快。|That one didn't shine. It was going very fast.
s|caravan-road
a|happy|神問：「她離我近不近？」隼說：「很近！再跑一下就到了！」|"Is she near?" said the god. "Very near!" said the falcon. "Just a little further!"
a|happy|神高興得跳起來，馬上就要送禮物。|The god jumped for joy. He couldn't wait to give it a present.
q|他送給隼什麼？|What did he give the falcon?
o|最好吃的早餐|The best of breakfasts
a|surprised|早餐，對了！他說：「你每天早上，都吃得到最漂亮的小鳥。」就是蜂鳥，像會飛的寶石。|Breakfast is right! "Every morning," he said, "you shall have a hummingbird." They're like flying jewels.
o|最尖的眼睛|The sharpest eyes
a|happy|眼睛！牠本來就有了。他說不定根本沒有注意到。|Eyes! It had those already. Perhaps he hadn't even noticed.
a|surprised|他說：「你每天早上，都吃得到最漂亮的小鳥。」就是蜂鳥，像會飛的寶石。|"Every morning," he said, "you shall have the prettiest little bird to eat." He meant a hummingbird. They're like flying jewels.
o|最大的翅膀|The biggest wings
a|happy|翅膀！最大的已經在禿鷹那裡了。他送東西送到快沒有了。|Wings! The condor's got the biggest ones. He was running out of things to give.
a|surprised|他說：「你每天早上，都吃得到最漂亮的小鳥。」就是蜂鳥，像會飛的寶石。|"Every morning," he said, "you shall have the prettiest little bird to eat." He meant a hummingbird. They're like flying jewels.
q|end
r
g|sad|小鳥沒有說話。牠們也沒有被問。|Nobody asked the little birds.
a|sad|……嗯。他把別人的東西，送給別人。|…No. He was giving away what wasn't his.
s|caravan-road
a|idle|這個時候，神也看到她了。遠遠的，一個小小的背影。|And just then the god saw her, too. She was a long way off, with her back to him.
a|happy|神大聲喊：「等一下！你回頭看看我！看我穿得多好看！」|"Wait!" he shouted. "Turn round, and look at me! See how handsome I am!"
g|idle|她有回頭嗎？|Did she turn round?
a|idle|沒有。她聽到聲音，走得更快了。|No. When she heard him, she walked faster.
g|idle|……|…
g|idle|他一直叫她看他。他沒有問，她要去看什麼。|He keeps telling her to look at him. He never asks what she's going to look at.
a|surprised|你覺得，她要去看什麼？|What do you think it is?
g|idle|海。前面只有海了。|The sea. There's nothing ahead but the sea.
g|idle|走錯路的人會左看右看。她沒有。她知道自己要去哪裡。|When people are lost, they look about them. She doesn't. She knows where she's going.
s|home
a|idle|還有最後一隻。其實是一群，好吵。|There's one more. Well, there's a whole flock of them. They're very noisy.
g|happy|那是 Vellamo。|That'll be for Vellamo.
a|surprised|我、我是說動物很吵！|I m-meant that the animals are noisy!

# 6
g|happy|Mizan 說有一群很吵的，要找我！我就當作是稱讚了！|Mizan says that you've got something noisy, and it's for me! I'll take that as a compliment!
a|nervous|是鸚鵡。我、我只是覺得，你很會跟牠們說話。|It's parrots. I j-just thought that you'd be good with them.
g|happy|當然！我賣過一隻，牠回來跟我要錢！|Of course I am! I sold one, once, and it came back and asked for the money!
s|farmland
a|idle|有一位神，穿著金色的衣服，追一位小姐，已經快到海邊了。|A god in golden clothes has been following a lady. By now he's almost at the sea.
a|idle|說「很近」的動物有禮物，說「很遠」的就被罵。五隻都問過了。|The animals that say "near" get presents. The ones that say "far" get cursed. He's asked five of them.
g|happy|這種客人我最熟！只聽好話！你說「好看」，他就給你小費！|I know that sort of customer! They only want flattery! Say, "It suits you," and you get a tip!
a|happy|那鸚鵡要怎麼說？|So what should the parrots say?
g|happy|「很近！就在前面！金色好適合您！」收錢，下一位！|"She's near! Just ahead! And gold's your colour, sir!" Take the money. Next!
s|forest
a|surprised|可是鸚鵡沒有。他還沒有開口，整群就飛起來大喊：「很遠！很遠！很遠！」|But they didn't. Before he'd even opened his mouth, up they all flew. "Far!" they yelled. "Far! Far!"
g|surprised|他還沒有問耶？！|He hadn't even asked!
a|happy|而且喊得好大聲。連前面的路上，都聽得一清二楚。|And they were so loud. You could have heard them all the way down the road.
a|angry|神氣得臉都紅了。他指著牠們，說了最後一個詛咒。|The god went red with rage. He pointed at them, and laid the last of his curses.
q|他對鸚鵡說了什麼？|What did he say to the parrots?
o|「你們不可以再說話！」|"You'll never speak again!"
a|happy|不可以說話！如果是這樣，你那隻就不會回來要錢了。|Never speak! Then yours wouldn't have come back for its money.
a|surprised|剛好相反！他說：「你們以後，一輩子都要這樣大叫！大家都會嫌你們吵！」|It was just the opposite! "You'll scream like that all your lives!" he said. "And everyone will be sick of the noise!"
o|「你們會變成綠色的！」|"You'll turn green!"
a|happy|變綠色！這個好像是獎品。在樹上，誰都找不到牠們。|Green! That sounds more like a prize. Nobody could find them in a tree.
a|surprised|他說：「你們以後，一輩子都要這樣大叫！大家都會嫌你們吵！」|"You'll scream like that all your lives!" he said. "And everyone will be sick of the noise!"
o|「你們一輩子都要大叫！」|"You'll scream all your lives!"
a|surprised|一輩子大叫，對了！他還說：「大家都會嫌你們吵！」|Scream all your lives is right! "And everyone," he said, "will be sick of the noise!"
q|end
r
g|happy|哈哈哈哈！！牠們本來就在大叫了！！這算什麼詛咒！！|Ha ha ha!! They were screaming already!! What sort of a curse is that?!
a|happy|鸚鵡也是這樣想的。牠們叫得更開心了。|That's what the parrots thought. They screamed louder than ever.
g|happy|好演員！被罵了還加演一場！|There's a trouper for you! Booed, and they do an encore!
a|idle|神摀著耳朵，要跑過去。這個時候，鸚鵡換了一句。|The god put his hands over his ears, and began to run. And then the parrots changed their tune.
a|idle|鸚鵡會學人說話。牠們今天早上，剛聽到一句新的。|Parrots copy what people say. And they'd heard something new that morning.
g|happy|喔！是什麼？路過的人教的？|Oh! What was it? Did somebody passing by teach them?
a|sad|鸚鵡喊：「我說過不要了！我說過不要了！」|"I've already said no!" shouted the parrots. "I've already said no!"
g|surprised|……|…
g|idle|等一下。那是誰的聲音？|Wait. Whose voice was that?
a|sad|嗯。|Mm.
g|angry|……他聽到了嗎？|…Did he hear it?
a|idle|他摀著耳朵。|He'd got his hands over his ears.
g|angry|我的天。大家都坐好。我去把人全部叫來。|Good grief. I'm going to fetch everybody. All of them.
s|home
a|nervous|Shirin 那邊……你要慢慢跟她說。|About Shirin… You'll have to break it to her gently.
g|sad|……我會先帶一塊餅去。|…I'll take her some cake first.

# final
a|idle|六隻動物都問完了。神跑到海邊，路也到這裡就沒有了。|That's all six animals. The god has come to the sea, and there's no more road.
a|idle|三隻說很近，三隻說很遠。有禮物，也有詛咒。|Three said "near", and three said "far". There were presents, and there were curses.
g|idle|（把杯子放下，坐直了）|(putting the cup down, and sitting up straight)

# notes
@chandani
a|idle|Chandani 記得，禿鷹看到一個小小的人，一直往前走，沒有回頭。|Chandani remembers someone very small, seen from the sky, walking on and not looking back.
@nadir
a|idle|Nadir 記得，臭鼬站在路中間喘氣，尾巴上都是沙。|Nadir remembers the skunk in the middle of the road, out of breath, with sand all over its tail.
@ahd
a|idle|Ahd 記得，山獅問：「她在等你嗎？」神沒有回答。|Ahd remembers what the puma asked. "Is she waiting for you?" And the god didn't answer.
@shirin
a|idle|Shirin 記得，狐狸的脖子上，綁著一條藍色的線。|Shirin remembers that the fox had a blue thread tied round its neck.
@mizan
a|idle|Mizan 記得，神一喊，她就走得更快。他說，她知道自己要去哪裡。|Mizan remembers that when the god shouted, she walked faster. She knew where she was going, he says.
@vellamo
a|sad|Vellamo 記得，鸚鵡學的那句話：「我說過不要了。」|Vellamo remembers what the parrots had learned to say. "I've already said no."

# yours
@chandani
g|idle|禿鷹看到她了！小小的，一直往前走，都沒有回頭。|The condor saw her! She was very small, and she kept on walking, and never looked back.
@nadir
g|idle|臭鼬在路中間喘氣，尾巴上都是沙。那不是我說的野外調查。|The skunk was out of breath, with sand all over its tail. That wasn't from fieldwork, was it.
@ahd
g|idle|山獅問他：「她在等你嗎？」他沒有回答。|"Is she waiting for you?" said the puma. He didn't answer.
@shirin
g|sad|狐狸的脖子上，有一條藍色的線。……我那時候只覺得可愛。|The fox had a blue thread round its neck. …And all I said was that it was sweet.
@mizan
g|idle|他一喊，她就走得更快。她不是走丟了。|When he shouted, she walked faster. She wasn't lost.
@vellamo
g|angry|鸚鵡學她說話。她說：「我說過不要了。」|The parrots were copying her. "I've already said no."

# end island
q|六隻動物，誰說了真話？|Which of the animals told the truth?
o|說「很近」的三隻|The three that said "near"
a|idle|從天上看，好像真的很近。可是他跑到最後，都沒有追到。所以不是近的。|It does look near, from the sky. But he ran and ran, and he never caught her. So it can't have been.
a|sad|說真話的，是臭鼬、狐狸和鸚鵡。就是被罵的那三隻。|The skunk, the fox and the parrots told the truth. They're the three he cursed.
o|說「很遠」的三隻|The three that said "far"
a|sad|……對了。臭鼬、狐狸和鸚鵡。說真話的，全部都被罵了。|…That's right. The skunk, the fox, and the parrots. The ones who told the truth were the ones he cursed.
o|大家都說錯了|They were all wrong
a|surprised|都說錯了！我第一次抄的時候，也這樣想過。可是有三隻，其實說對了。|All wrong! I thought so, too, when I first copied it. But three of them were right.
a|sad|說真話的，是臭鼬、狐狸和鸚鵡。就是被罵的那三隻。|The skunk, the fox and the parrots told the truth. They're the three he cursed.
q|end
r
s|farmland
a|idle|那位小姐，每天坐在一棵果樹下面織布。好多人來求婚，她都說不要。|The lady used to sit under a fruit tree, weaving. Plenty of people asked to marry her. She said no to them all.
a|idle|神也來了。他那天穿得破破爛爛的，像一個乞丐。她一樣說不要。|The god came, too. He was in rags that day, like a beggar. And she said no, just the same.
a|sad|神心裡想：「她是嫌我穿得不好看。」他就換上金色的衣服，追了過來。|"It's because of my clothes," he thought. So he put on the golden ones, and came after her.
a|idle|他以為她是對衣服說不要。她是對他說不要。|He thought that she'd said no to the rags. She'd said no to him.
a|sad|老書裡，他還做了更過分的事，騙了她。那一段，我不想說。|In the old book he does something worse. He tricks her. I don't want to tell that part.
s|caravan-road-dusk
a|surprised|所以她走了。臭鼬跟在她後面，用尾巴把腳印一個一個掃掉。|So she left. The skunk came behind her, and swept away her footprints with its tail, one by one.
a|idle|狐狸最會認路，帶她走了一條近路。她從布上抽了一條藍線，綁在牠脖子上，跟牠說謝謝。|The fox was good at finding the way, and showed her a short cut. She pulled a blue thread from her cloth, and tied it round its neck, to say thank you.
a|happy|鸚鵡喊得那麼大聲，不是喊給神聽的。是喊給她聽的：他來了，快走。|And the parrots weren't shouting for the god to hear. They were shouting to her. He's coming. Hurry.
s|shoreline|ocean
a|idle|她走到海邊，站在浪花裡，變成了一座石頭小島。神在岸上喊：「你看看我！」小島沒有回頭。|She came to the sea, and stood among the waves, and turned into a little island of rock. "Look at me!" cried the god from the shore. The island didn't turn round.
a|idle|他喊到天黑，金色的衣服也不亮了。最後，他一個人走回山上去。|He shouted till it was dark, and his golden clothes had stopped shining. And in the end he walked back to the mountains, alone.
s|shoreline-dusk|ocean
a|happy|那些詛咒，後來都變了。臭鼬很臭，所以沒有人敢追牠。狐狸的皮不值錢，所以沒有人要牠的皮。|And the curses turned into something else. The skunk stinks, so nobody dares to chase it. The fox's fur's worth nothing, so nobody wants it.
a|happy|鸚鵡很吵，所以有人來的時候，大家都會先知道。|And the parrots are noisy. So when somebody's coming, everyone knows.
a|happy|結尾是我自己加的：牠們常常去海邊看她。今天發生什麼事，鸚鵡都會說給她聽。|I made up the ending: they often go down to the sea to visit her. And the parrots tell her all the news.
s|home
@after
a|idle|說很近的那三隻，我想也不是壞。禿鷹和隼在天上，看什麼都很近。|I don't think that the three who said "near" were bad. A condor and a falcon are up in the sky. Everything looks near from there.
a|sad|山獅有問：「她在等你嗎？」牠有想到。只是他不回答，牠就沒有再問了。|The puma did ask. "Is she waiting for you?" It had thought of that. But he didn't answer, and so it let the matter drop.
@chandani
g|sad|我那時候說喜歡他……因為他送禿鷹飯吃……|I said that I liked him… Because he gave the condor its dinner…
a|idle|他真的有送。這個是真的。|He did give it. That's true.
g|idle|嗯。對禿鷹好，跟對她好，不一樣。|Mm. Being nice to the condor isn't the same as being nice to her.
g|idle|小驢子不想讓人摸的時候，會把頭轉過去。那就是不要。不用等牠踢人。|When a little donkey doesn't want to be stroked, it turns its head away. That means no. You shouldn't wait till it kicks.
a|surprised|你都會看得出來？|Can you always tell?
g|happy|會！所以我會坐遠一點，等牠自己來！牠不來也沒有關係！|Yes! So I sit further off, and wait for it to come! And if it doesn't, that's all right!
g|happy|還有臭鼬！我收回那句，我要摸牠！臭臭的也要摸！牠最好！|And about the skunk! I still want to stroke it! I don't care if it smells! It's the best one!
@nadir
g|surprised|尾巴！！牠在擦掉證據！！沙是這樣來的！！|Its tail!! It was wiping out the evidence!! That's where the sand came from!!
a|happy|你說那是野外調查。|You said that it was fieldwork.
g|nervous|我看到了，然後我自己編了一個理由，就沒有再問了。這是最不好的那種觀察！|I saw it, and I made up a reason, and stopped asking. That's the worst sort of observing there is!
a|idle|我也沒有提醒你。|I didn't help you, either.
g|idle|他問的那一題，其實有答案。她早就回答過了。他不喜歡，就一直問別人。|He had his answer. She'd given it to him. He didn't like it, and so he kept on asking everybody else.
g|happy|答案不會因為換一件衣服就變！我要把這句貼在實驗室！|You don't get a different answer by changing your clothes! I'm going to put that up in the lab!
@ahd
g|angry|她說過不要了。那就到那裡為止。|She'd said no. That should have been the end of it.
a|sad|嗯。|Mm.
g|idle|他跑過那麼多座山，沒有一次想過這個。|All those mountains, and it never once crossed his mind.
g|happy|臭鼬、狐狸、鸚鵡。牠們知道會被罵，還是說了。|The skunk, the fox, and the parrots. They knew he'd be angry, and they said it anyway.
a|idle|如果是你在路上呢？|What if it had been you, on that road?
g|idle|我會站在路中間。他問幾次，我都說很遠。|I'd have stood in the middle of it. He could ask as often as he liked. I'd have said, "Far."
a|happy|他會把你變臭喔。|He'd have made you stink, you know.
g|happy|沒關係。Nadir 說有肥皂。|I don't mind. Nadir says that he's got soap.
@shirin
g|sad|我還說好浪漫……她在前面走得那麼急……我在後面說好浪漫……|And I said that it was romantic… There she was, hurrying along… And I said that it was romantic…
a|sad|是我沒有先跟你說。你看到的，只有他那一邊。|I ought to have told you. You'd only seen his side of it.
g|sad|可是所有的書都這樣寫啊！追得越遠，就是越喜歡！|But that's how it goes in all the books! The further he runs after her, the more he loves her!
g|idle|……沒有人寫，前面那個人為什麼要走。|…Nobody ever writes about why she's walking away.
a|idle|嗯。所以我想說這個故事。|No. That's why I wanted to tell it.
g|happy|好！以後看到有人追，我先問一句：「她有說好嗎？」有，我才哭！|Right! From now on, when anybody's chasing anybody, I'll ask, "Has she said yes?" And if she has, then I'll cry!
a|happy|那這條手帕先還你。|Then you can have this back for now.
g|happy|留著！說不定下一個故事就用得到了！|Keep it! We might need it for the next one!
@mizan
g|idle|她要去看海。後來她就在海裡面了。|She was going to look at the sea. And now she's in it.
a|idle|你覺得她喜歡那裡嗎？|Do you think that she likes it there?
g|idle|織布的人，每天看線。海也是一條一條的，一直動。|She's a weaver, so she looked at threads all day. The sea's all in lines, too, and they never stop moving.
g|happy|那塊布很大。織不完。她應該不會無聊。|It's a very big cloth. It'll never be finished. I don't think that she'll be bored.
a|surprised|……我寫到她變成石頭，就停在那裡了。|…I'd stopped at the part where she turns to stone.
g|idle|他一直說「看我」。她轉過去，看她想看的。|He kept on saying, "Look at me." She turned, and looked at what she wanted to.
g|happy|鸚鵡會去跟她說話。說完就飛走，不會一直站在那裡等。這樣剛剛好。|The parrots come and talk to her. And then they fly away. They don't stand about, waiting. That's just right.
@vellamo
g|angry|他把耳朵摀起來！！最重要的那句台詞，他沒有聽到！！|He put his hands over his ears!! It's the most important line in the whole play, and he missed it!!
a|sad|嗯。|Mm.
g|idle|不過，我也有過。客人說三次不要，我還在那邊推薦地毯。|I've done it myself, though. The customer's said no three times, and I'm still going on about the rug.
a|surprised|後來呢？|And then?
g|happy|他買了。然後第二天拿來退。從那以後，不要就是不要，我改送他一杯茶！|He bought it. And he brought it back next day. So now, no means no, and I offer them tea instead!
a|happy|這樣比較好。|That's better.
g|happy|對！喝完茶的人，有一半會自己回來！另一半，我賺到一個不討厭我的人！|It is! Half of them come back by themselves! And the other half don't hate me, so I'm still ahead!
g|happy|鸚鵡滿分！！臭鼬滿分！！狐狸也滿分！！神……零分，衣服那一分也扣掉！|Full marks for the parrots!! And the skunk!! And the fox!! And the god… gets nought. I'm even taking off the mark for the clothes!
`
});
