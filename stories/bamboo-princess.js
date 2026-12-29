/* 〈輝夜姬〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   前四段猜求婚的人怎麼作弊,第五段停在「我不是這裡的人」,不說她從哪裡來。
   結尾就是她從哪裡來:月亮(竹取物語)／富士山(山腳的傳說)／沒有人知道(今昔物語集)。第三個結尾裡原本只有三個求婚的人。 */
TEA.stories.push({
  id: 'bamboo-princess',
  title: '輝夜姬|The Bamboo Princess',
  blurb: '竹子裡撿到的女孩長大了，五個有地位的人搶著娶她。她請他們一人帶一樣寶物來。五個人，五種作弊的方法。|A girl found in a bamboo stem has grown up, and five great lords all want to marry her. She asks each of them to bring her a treasure. Five men, and five different ways to cheat.',
  region: 'eastasia', place: '日本|Japan',
  origin: '出自《竹取物語》，大約寫在九世紀末到十世紀初，是日本留下來最古老的故事書。作者是誰，到現在都不知道。|From The Tale of the Bamboo Cutter, written in about the late ninth or early tenth century. It\'s the oldest storybook that Japan still has. Nobody knows who wrote it.',
  history: '十二世紀的《今昔物語集》也有這個故事，裡面只有三個求婚的人，也沒有說她是從哪裡來的。富士山腳下的人說，她回去的地方是富士山，不是月亮，那裡到現在還有一條「回頭坡」。原書裡，去拿燕子貝殼的人最後過世了，Ariadne 只說他從高處摔下來。|It\'s in the twelfth-century Tales of Times Now Past, too. There, only three men come courting, and nobody says where she\'s from. People at the foot of Mount Fuji say that she went back to the mountain, and not to the moon. They still have a "Looking Back Slope". In the old book the man who reached for the swallow\'s shell dies of his fall. Ariadne only says that he fell.',
  parts: ['會發光的竹子', '石碗', '珍珠樹枝', '燒不壞的皮衣', '窗戶外面'],
  endings: [
    { id: 'moon', title: '她從月亮來|From the Moon', hint: '穿上那件衣服，就什麼都不記得了。|Once she puts on that robe, she won\'t remember a thing.', source: '《竹取物語》，九到十世紀|The Tale of the Bamboo Cutter, 9th–10th century' },
    { id: 'mountain', title: '她從山上來|From the Mountain', hint: '山腳下的人說，她沒有飛走，她是走上去的。|The people at the foot of the mountain say that she didn\'t fly. She walked.', source: '富士山腳的傳說|a legend from the foot of Mount Fuji' },
    { id: 'nobody', title: '沒有人知道|Nobody Knows', hint: '國王問她：「你是鬼，還是神？」|"Are you a demon," said the king, "or a god?"', source: '《今昔物語集》，十二世紀|Tales of Times Now Past, 12th century' }
  ],
  script: `
# open
a|happy|今天說日本的故事。有五個人要送禮物，五個人都有一點不老實。|A story from Japan today. Five men have to bring a present, and not one of them's quite honest.
a|happy|你幫我看看，他們是怎麼作弊的。|Help me catch them cheating.
@nadir
g|happy|抓作弊！我監考過！我知道他們會看哪裡！|Catching cheats! I've watched over exams! I know where they look!
a|surprised|他們都看哪裡？|Where do they look?
g|happy|看我有沒有在看！|To see if I'm looking!
@ahd
g|headache|送禮物，為什麼要不老實？|Why would you cheat with a present?
a|idle|因為那個禮物太難拿了。|Because it's so hard to get.
g|idle|那就說拿不到。|Then say that you couldn't.
@vellamo
g|happy|假貨！終於有我可以當評審的故事了！|Fakes! At last, a story where I'm the expert!
a|happy|這次有五件，你要看仔細。|There are five this time. Look closely.
g|happy|放心！我一眼看材料，兩眼看手工，三眼看賣的人！|Don't worry! One look for the stuff, two for the work, and three for the man who's selling it!
@mizan
g|idle|五樣東西。形狀都不一樣嗎？|Five things. Are they all different shapes?
a|happy|碗，樹枝，衣服，珠子，還有貝殼。|A bowl, a branch, a robe, a jewel, and a shell.
g|happy|好。我先看碗。|Good. I'll start with the bowl.
@chandani
g|happy|禮物！我最喜歡送禮物了！|Presents! I love giving presents!
a|happy|你都送什麼？|What do you give?
g|happy|蘿蔔！真的蘿蔔！|Carrots! Real carrots!
@shirin
g|lovestruck|五個人追一個！！快說，誰最帥！！|Five men after one girl!! Go on, who's the handsomest?!
a|nervous|書上只有寫他們多有錢。|The book only says how rich they were.
g|idle|那就是不帥。繼續。|Then they weren't. Go on.

# recap
a|idle|前面我說快一點。|I'll go quickly over the first part.
s|bamboo-grove
a|idle|老爺爺在竹子裡撿到一個小女孩。她長大了，好多人想娶她。|An old man found a tiny girl in a bamboo stem. She grew up, and everyone wanted to marry her.
a|happy|她要五個人各帶一樣寶物來。有人騙她，有人被騙，沒有一個成功。|She asked five men to bring her five treasures. Some tried to trick her, and some got tricked. They all failed.
a|idle|連國王也想娶她。她不肯，可是他們寫了三年的信。|Even the king wanted to marry her. She said no, but they wrote to each other for three years.
s|inn-room-dusk
a|sad|後來她天天看著窗戶外面哭。她說：「我不是這裡的人，有人要來接我了。」|After that she sat at the window every night, and cried. "I don't belong here," she said. "Somebody's coming for me."
@nadir
g|idle|我記得！她是哪裡的人，還沒有說！|I remember! We don't know where she's from yet!
g|happy|我列了七個可能！你說一個，我劃掉一個！|I've got seven theories! You tell me one, and I'll cross it out!
@ahd
g|idle|我記得。五個人都沒有帶回來。|I remember. None of the five managed it.
g|idle|然後她哭了。今天說這裡。|And then she cried. That's where we are.
@vellamo
g|happy|那五件假貨，我每一件都還記得破綻在哪裡！|I still remember what gave away every one of those fakes!
g|idle|不過今天不看貨。看她去哪裡。說吧。|But no fakes today. Today I want to know where she goes. Go on.
@mizan
g|idle|窗戶外面。她在看的那個地方。|Out of the window. The place that she's looking at.
g|happy|我想了幾天，看了好多窗戶。說吧。|I've been thinking about it, and looking out of a lot of windows. Go on.
@chandani
g|sad|她還在哭嗎？！我每天都有想到她！|Is she still crying?! I think of her every day!
g|nervous|快說，誰要來接她？是好人嗎？|Quick, who's coming for her? Are they nice?
@shirin
g|happy|五個都淘汰了！我記得好清楚！|All five of them out! I remember it perfectly!
g|sad|可是她要走了……你慢慢說，不要一下子就走。|But she's leaving… Take it slowly. Don't make her go right away.

# 1
s|bamboo-grove
a|idle|有一位老爺爺，每天到山裡砍竹子。他和老婆婆兩個人，沒有孩子。|There was an old man who went to the hills every day to cut bamboo. He and his wife had no children.
a|surprised|有一天，有一根竹子在發光。他走過去看，裡面坐著一個小女孩。|One day a bamboo stem was shining. He went to look, and there was a girl sitting in it.
a|happy|她只有三根手指頭那麼高。老爺爺用手心捧著她，走回家去。|She was only as tall as three fingers. He carried her home in the palm of his hand.
a|idle|老婆婆怕壓到她，把她放在籃子裡睡。|His wife put her to bed in a basket, so that nobody would squash her.
a|sad|如果是我寫，會先寫那個籃子。他編了一輩子籃子，那天第一次裝了一個孩子。|If I were writing it, I'd start with the basket. He'd made them all his life. This was the first with a child in it.
q|從那天起，老爺爺砍竹子，常常會發現什麼？|From that day on, what did he keep finding in the bamboo?
o|金子|Gold
a|surprised|金子，對了！一節一節，裡面裝得滿滿的。|Gold is right! Stem after stem, full of it.
o|又一個小女孩|Another little girl
a|happy|又一個！那籃子就不夠用了。不過只有她一個。|Another! He'd have run out of baskets. But there was only one of her.
a|surprised|他發現的是金子。好像有人在幫忙出養她的錢。|What he found was gold. As if somebody were paying for her keep.
o|好多蟲|Lots of bugs
a|happy|好多蟲！那個平常就有。她來了以後，不一樣了。|Bugs! There were always bugs. After she came, it was different.
a|surprised|他發現的是金子。好像有人在幫忙出養她的錢。|What he found was gold. As if somebody were paying for her keep.
q|end
r
s|inn-room
a|happy|女孩三個月就長大了。她在的地方，晚上不用點燈。大家叫她輝夜姬。|In three months she was grown up. Where she was, you didn't need a lamp at night. They called her Kaguya, the shining one.
@nadir
g|surprised|三根手指，三個月，長到這麼高！那一天要長……她睡覺的時候會發出聲音吧！|Three fingers to full height, in three months! That's so much every day… You'd be able to hear her growing!
g|happy|竹子真的會喔！長得快的時候，有「啪」的聲音！|Bamboo really does that! When it grows fast, it goes "pop"!
@ahd
g|idle|金子是誰放的？|Who put the gold there?
a|idle|書上這時候還沒有說。|The book doesn't say yet.
g|idle|嗯。有人知道她在那裡。我先記住。|Mm. Somebody knows where she is. I'll remember that.
@vellamo
g|happy|不用點燈！省下來的燈油錢，一年就好多！|No lamps! Think what they'd save on oil!
g|happy|而且竹子裡有金子！我明天就去看我那三根竹竿！|And gold in the bamboo! I'm checking my three tent poles tomorrow!
@mizan
g|happy|竹子裡面，一節一節，都是空的房間。|Inside bamboo, it's all empty little rooms.
g|idle|她住的是剛剛好的一間。|Hers was just right.
@chandani
g|happy|好小！！可以放在手心！！|She's so small!! She'd fit in your hand!!
g|happy|小驢子生出來就好大一隻。我也想要一隻可以放口袋的！|Donkeys are big from the start. I'd love one that I could put in my pocket!
@shirin
g|happy|老夫婦終於有孩子了！還附生活費！|They've got a child at last! And she comes with an allowance!
g|idle|這種一次付清的最讓人擔心。通常是因為以後不會再見面。|It worries me when it's all paid up front, though. It usually means that they don't expect to meet again.

# 2
s|private-courtyard-dusk
a|idle|好多人想娶她。最後剩下五個，都是有錢有地位的人，下雪天也站在門口。|Everyone wanted to marry her. In the end there were five left, all rich and grand. They stood at the gate even in the snow.
a|idle|輝夜姬不想嫁人。老爺爺說：「我都七十歲了，我怕以後沒有人照顧你。」|Kaguya didn't want to marry. "I'm seventy," said the old man. "Who's going to look after you?"
a|happy|她說：「那請他們一人帶一樣東西來。帶得來的，我就相信他。」|"Then let each of them bring me something," she said. "If he can, I'll believe him."
a|happy|會發光的石碗，長珍珠的樹枝，燒不壞的皮衣，龍的珠子，燕子的貝殼。|A stone bowl that shines. A branch that grows pearls. A robe that won't burn. A dragon's jewel. A swallow's shell.
a|nervous|沒有一樣是買得到的。第一個人要拿的，是天竺一位聖人用過的石碗。|You couldn't buy any of them. The first man had to bring the bowl that a holy man had used in India.
a|idle|他說：「我現在就出發！」過了三年，他拿著一個石碗回來了。|"I'll leave at once!" he said. Three years later, there he was with a stone bowl.
q|那個碗是從哪裡來的？|Where did he get it?
o|真的去了天竺|He really went to India
a|happy|真的去了！我一開始也相信他。三年，時間剛剛好。|He really went! I believed him, too, at first. Three years is about right.
a|surprised|其實他根本沒有出門。碗是在附近山上的廟裡拿的，全是黑黑的灰。|In fact he never left. He'd got it from a temple up the hill. It was black with soot.
o|自己拿石頭刻的|He carved it himself
a|happy|自己刻！那還算有誠意。他連這個都懶。|Carved it! At least that would've been some trouble. He couldn't even be bothered to do that.
a|surprised|碗是在附近山上的廟裡拿的，黑黑的，全是灰。|He'd got it from a temple up the hill. It was black with soot.
o|附近的廟裡|A temple nearby
a|surprised|附近的廟，對了！他根本沒有出門。碗上面黑黑的，全是灰。|A temple nearby is right! He'd never left at all. The bowl was black with soot.
q|end
r
a|happy|輝夜姬把碗拿到暗的地方看。真的那一個會發光。這一個，一點光都沒有。|Kaguya looked at it in the dark. The real one shines. This one didn't, not a bit.
@nadir
g|happy|她有做實驗！先問「真的會怎樣」，再去看！好棒的方法！|She did an experiment! She asked what a real one would do, and then she looked! What a good method!
g|angry|三年！他至少要把灰擦掉吧！|Three years! He might've wiped off the soot!
@ahd
g|angry|說要出發，然後三年都躲在家裡。|He said that he was leaving, and then he hid at home for three years.
g|idle|三年，真的走，走得到。|In three years, you could actually walk there.
@vellamo
g|surprised|太爛了！這個假貨太爛了！|That's terrible! That's a terrible fake!
g|angry|十分！沒有發光也沒有準備說法！連演都不演！|Ten! It doesn't shine, and he hasn't even got a story ready! He isn't even trying!
@mizan
g|idle|灰黑黑的碗。其實滿好看的。|A black, sooty bowl. I'd rather like it, really.
g|idle|他如果說「我只有這個」，我會收下。|If he'd said, "This is all I've got," I'd have taken it.
@chandani
g|angry|那是廟裡的碗耶！！他有沒有還人家？！|But that's the temple's bowl!! Did he put it back?!
g|sad|廟裡的人一定找了三年……|They must've been looking for it for three years…
@shirin
g|idle|「我現在就出發」。這種客人，你問他到哪了，他都說快到了。|"I'll leave at once." There are customers like that. You ask where they are, and they're always nearly there.
g|happy|好，第一個出局！下一個！|Right, that's one out! Next!

# 3
s|shoreline
a|idle|第二個人要拿海上仙山的樹枝。銀的根，金的枝，長的是珍珠。|The second had to bring a branch from an enchanted island. It had silver roots and a golden stem, and it grew pearls.
a|happy|那座山在東邊的海上，誰都沒去過。我想，應該離瓦克瓦克不遠。|The island's out in the eastern sea, and nobody's ever been there. I expect it's not far from Waq-Waq.
s|private-courtyard
a|surprised|過了三年，他真的拿著一根樹枝回來。金的，亮亮的，一顆珍珠都沒少。|Three years later he came back with a branch. It was gold, and it shone, and every pearl was there.
a|happy|他說：「我在海上漂了四百天！遇到怪物！還遇到仙女！」|"I was four hundred days at sea!" he said. "I met monsters! And I met a fairy!"
a|sad|老爺爺聽到哭了，馬上去鋪新房的床。輝夜姬一句話都說不出來。|The old man wept to hear it, and hurried off to make up the bridal bed. Kaguya couldn't say a word.
a|nervous|就在這個時候，有六個人衝進了院子。|And just at that moment, six people came running into the yard.
q|那六個人是誰？|Who were they?
o|海上的仙女|Fairies from the island
a|happy|仙女來了！那他就是說真話。可是她們沒有來，因為他沒有去過。|The fairies! Then he'd have been telling the truth. But they weren't coming, because he'd never been.
a|surprised|是六個工匠。樹枝是他們做的，做了好幾年，還沒有拿到錢。|They were six craftsmen. They'd made the branch. It had taken them years, and they hadn't been paid.
o|來要錢的工匠|Craftsmen who wanted their money
a|surprised|工匠，對了！樹枝是他們做的，做了好幾年，還沒有拿到錢。|Craftsmen is right! They'd made the branch. It had taken them years, and they hadn't been paid.
o|他的另外六個太太|His other six wives
a|happy|六個太太！你想得好壞，我喜歡。不過來的人，手上都是繭。|Six wives! That's wicked. I like it. But the ones who came had rough hands.
a|surprised|是六個工匠。樹枝是他們做的，做了好幾年，還沒有拿到錢。|They were six craftsmen. They'd made the branch. It had taken them years, and they hadn't been paid.
q|end
r
a|happy|輝夜姬笑了。她把樹枝還給那個人，又送了好多禮物給工匠。|Kaguya laughed. She gave him back his branch. And she gave the craftsmen a great many presents.
a|sad|可是他們回家的路上，被那個人攔下來，禮物全部搶走了。我每次都想跳過這一句。|But he stopped them on the way home, and took them all away. I always want to skip that line.
@nadir
g|surprised|四百天的故事都是編的？！他連怪物都想好了！|He made up the whole four hundred days?! Even the monsters!
g|idle|如果我是老師，作文滿分，實驗零分。|If I were his teacher, I'd give him full marks for composition, and none for the experiment.
@ahd
g|angry|搶工匠的東西。五個裡面，這個最壞。|He robbed the craftsmen. Of all five, he's the worst.
g|angry|做了就要付錢。沒有第二句話。|If they did the work, you pay them. There's nothing more to say.
@vellamo
g|happy|這件好！手工九十八！故事九十五！我差一點就買了！|Now that's a good one! Ninety-eight for the work! Ninety-five for the story! I nearly bought it!
g|angry|然後你告訴我他沒付工錢？！全部歸零！！|And then you tell me that he didn't pay them?! Nothing!! He gets nothing!!
@mizan
g|surprised|他們用手，做了一根世界上沒有的樹枝。|They made a branch with their hands. It was a branch that didn't exist.
g|idle|那它就是真的了。只是不是從島上來的。|Then it's a real one. It just isn't from the island.
@chandani
g|angry|壞人！！還給人家！！|You bad man!! Give it back!!
g|happy|我知道了，我們去告訴廚房，以後都不要煮飯給他吃！|I know, let's tell the kitchen! Nobody's to cook him any dinner ever again!
@shirin
g|happy|我最喜歡「就在這個時候」了！！結婚前一刻，債主上門！！|I love "just at that moment"!! Right before the wedding, in come the people he owes!!
g|idle|結婚以前要查三件事：有沒有錢，有沒有債，有沒有付人家工錢。|There are three things to check before you marry a man. Has he got money? Does he owe any? And does he pay his workmen?

# 4
s|merchant-guildhall
a|idle|第三個人最有錢。他要找火老鼠的皮做的衣服，火燒不壞。|The third was the richest. He had to find a robe made of fire-rat skin, that no flame can burn.
a|happy|他寫信給一個外國商人。商人說，那是從很遠的西邊買來的。西邊就是我們這裡。|He wrote to a foreign merchant, who said that it had come from far away in the west. That's us.
a|idle|那件皮衣好漂亮，深藍色的，毛尖會發金光。他花了一整船的金子。|It was a beautiful robe, deep blue, with gold at the tip of every hair. He'd paid a shipload of gold for it.
a|happy|他沒有騙人。他自己也真的相信。那天他還特別換了新衣服，準備住下來。|He wasn't lying. He believed in it himself. He'd dressed up that day, and he was planning to stay.
a|happy|老爺爺一看就說：「這一件是真的！快請他進來坐！」|"This one's real!" said the old man, as soon as he saw it. "Quick, ask him in!"
a|sad|如果是我寫，會讓那個外國商人晚上睡不著。可是書上沒有再提到他。|If I were writing it, that merchant would be lying awake at night. But the book never mentions him again.
q|輝夜姬怎麼知道是真的還是假的？|How did Kaguya find out if it was real?
o|丟進火裡|She threw it in the fire
a|surprised|丟進火裡，對了！真的火老鼠皮，燒過會更亮。|In the fire is right! Real fire-rat skin only comes out brighter.
o|找一隻老鼠來認|She asked a rat to look at it
a|happy|找老鼠來認！「這是你表哥嗎？」我好想看這一段。|A rat! "Is this your cousin?" I'd love to have seen that.
a|surprised|她用的辦法更直接，把衣服丟進火裡。真的就燒不壞。|She did something simpler. She threw it in the fire. If it were real, it wouldn't burn.
o|穿穿看會不會熱|She tried it on, to see if it was hot
a|happy|穿穿看！那萬一是假的，她就收下禮物了。她沒有碰。|Tried it on! But then she'd have accepted it. She didn't touch it.
a|surprised|她請人把衣服丟進火裡。真的就燒不壞。|She had it thrown in the fire. If it were real, it wouldn't burn.
q|end
@nadir
g|happy|這個實驗只能做一次！因為做完樣本可能就沒有了！好緊張！|You can only do that experiment once! There may not be a sample left! Oh, I'm nervous!
g|idle|可是如果他不敢做，那就已經有答案了。|If he doesn't dare, though, then you've already got your answer.
@ahd
g|idle|他沒有騙人。這個跟前面兩個不一樣。|He isn't lying. He's not like the first two.
g|headache|可是他也沒有自己去。只有付錢。|But he didn't go himself, either. He just paid.
@vellamo
g|surprised|等一下，「西邊」？！哪個商人？！不要說是我們商會的！！|Wait, "the west"?! Which merchant?! Don't tell me it was one of ours!!
g|nervous|深藍色，毛尖發金光……我好像在倉庫看過很像的……|Deep blue, with gold tips… I think I've seen something like that in the storeroom…
@mizan
g|idle|他相信它是真的。所以他穿新衣服來。|He believes it's real. That's why he dressed up.
g|sad|……我不想看他等一下的臉。|…I don't want to see his face in a minute.
@chandani
g|nervous|火老鼠是真的嗎？牠們住在火裡面嗎？腳不會燙嗎？|Are fire rats real? Do they live in the fire? Don't their feet hurt?
g|sad|如果是真的，那要好多隻才能做一件衣服……我希望是假的。|If it's real, it'd take so many of them to make a robe… I hope it's a fake.
@shirin
g|nervous|一整船的金子，貨到了才驗？！順序錯了啊叔叔！！|A shipload of gold, and he checks it afterwards?! That's the wrong way round, uncle!!
g|idle|我們都說，越漂亮的，越要先找人看。東西是，人也是。|We always say, the prettier it is, the more you should get a second opinion. That goes for things, and it goes for people.
@then
r
a|surprised|轟！衣服一下子就燒光了。那個人的臉，綠得像草。|Whoosh! It was gone in a moment. His face went as green as grass.
a|idle|第四個人要去拿龍的珠子。遇到大風浪，他跪在船上說：「我不敢了！」|The fourth went after the dragon's jewel. He met a storm, and fell on his knees in the boat. "I'm sorry!" he said.

# 5
s|private-courtyard
a|idle|第五個人聽說，燕子會生出貝殼。他坐在籃子裡，叫人把他拉上屋頂。|The fifth had heard that swallows lay shells. He sat in a basket, and had himself pulled up to the roof.
a|sad|他抓到了！繩子斷了，他摔下來。打開手一看，只是一塊燕子的舊大便。|"I've got it!" he said. The rope broke, and he fell. He opened his hand. It was only an old swallow dropping.
a|sad|輝夜姬寫了一封信去問他好不好。那是她第一次，覺得有一點難過。|Kaguya wrote to ask how he was. It was the first time that she'd felt a little sad.
a|idle|後來連國王也想娶她。她不肯，可是他們寫信，寫了三年。|After that, even the king wanted to marry her. She said no. But they wrote to each other for three years.
s|inn-room-dusk
a|nervous|第三年的夏天，她每天晚上坐在窗戶旁邊，看著外面，一直哭。|In the summer of the third year she sat at the window every night, looking out, and crying.
q|你覺得她為什麼哭？|Why do you think she's crying?
o|她想家|She's homesick
a|idle|想家。老爺爺也這樣猜。他說：「可是你的家在這裡呀。」|Homesick. The old man thought so, too. "But this is your home," he said.
o|她不想走|She doesn't want to leave
a|surprised|不想走……你怎麼會這樣想？她還沒有跟任何人說過。|She doesn't want to leave… What makes you say that? She hadn't told a soul.
o|她喜歡上國王了|She's fallen for the king
a|happy|喜歡國王。三年的信，她每一封都有回。也許有一點。|The king. She answered every one of his letters. Perhaps she had, a little.
q|end
r
a|sad|她終於說了：「我不是這裡的人。時間到了，有人要來接我。」|At last she told them. "I don't belong here," she said. "It's time. Somebody's coming to fetch me."
a|sad|老爺爺說：「誰敢來？你是我從竹子裡抱回來的！」他一下子老了好多。|"Let them try!" said the old man. "I carried you home from the bamboo myself!" All at once he looked much older.
@nadir
g|nervous|等一下，誰會來？從哪裡來？竹子裡的金子是不是同一個人放的？|Wait, who's coming? From where? Is it the same people who put the gold in the bamboo?
g|sad|……她要走，也不早一點說。|…If she had to go, she might've told them sooner.
@ahd
g|sad|「你是我抱回來的。」他只有這個理由。|"I carried you home." That's the only reason he's got.
g|idle|這個理由夠了。|It's a good enough reason.
@vellamo
g|sad|笑不出來了。你前面讓我笑五次，就是為了這裡，對不對。|I can't laugh now. You made me laugh five times, just so that you could do this.
g|idle|……出門的人，都是最後一天才說。因為早說，會走不掉。|…People who are leaving always tell you on the last day. If they said it sooner, they'd never get away.
@mizan
g|idle|她在籃子裡睡過。那時候剛剛好。|She used to sleep in that basket. It was just right for her then.
g|sad|籃子應該還在。沒有人會丟掉那個。|I expect they've still got it. You wouldn't throw that away.
@chandani
g|sad|不要走！！可以不要走嗎！！|Don't go!! Can't she stay?!
g|happy|我們把門綁起來！叫小黑坐在門口！他坐下去就誰都推不動！|Let's tie the door shut! And Blackie can sit in front of it! When he sits down, nobody can budge him!
@shirin
g|surprised|燕子大便那個，她還寫信去問耶！她心軟了！|She even wrote to the one with the bird dropping! She's going soft!
g|sad|剛剛開始會難過，就要走了……時間好壞喔。|She's only just learned to be sad about people, and now she's got to go… What horrid timing.

# fork
a|idle|老爺爺問她：「你從哪裡來？」|"Where do you come from?" said the old man.
a|idle|這個問題，三個地方的人有三種答案。|There are three answers to that. It depends who's telling it.
a|happy|你選一個。|You choose.

# end moon
s|inn-room-dusk
a|idle|最老的書說，她從月亮來。她在那裡做錯了事，要到地上住一段時間。|The oldest book says that she came from the moon. She'd done something wrong there, and had to live on earth for a time.
a|nervous|月圓那天晚上，國王派了兩千個人守著屋子。天一亮，亮得像白天。|On the night of the full moon, the king sent two thousand men to guard the house. All at once it was as bright as day.
s|sky-dusk
a|idle|月亮上的人站在雲上。兩千個人，手都抬不起來，箭都射不出去。|The people of the moon were standing on a cloud. Not one of the two thousand could lift his arms, or shoot an arrow.
a|nervous|他們帶來一件衣服。穿上以後，就不會再煩惱，也不會記得地上的人。|They'd brought her a robe. Whoever puts it on has no more cares. And she won't remember anyone on earth.
a|surprised|月亮上的人說：「快穿上，不要浪費時間。」她說：「等一下。讓我先寫一封信。」|"Hurry and put it on," they said. "Wait," said Kaguya. "I've got a letter to write first."
a|sad|她慢慢地寫完，把自己的舊衣服留給老爺爺和老婆婆。然後，她穿上了那一件。|She took her time over it. She left her old robe for the old couple. Then she put on the new one.
a|idle|她還留下一瓶藥給國王，喝了不會死。國王叫人拿到最高的山上，和信一起燒了。|She'd left the king some medicine, too, so that he'd never die. He sent it to the top of the highest mountain, and had it burned with her letter.
a|idle|那座山叫富士山。那時候，山頂上天天都在冒煙。|The mountain's called Fuji. In those days there was always smoke at the top.
@after
a|sad|老婆婆只有在最前面和最後面出現。書上說，她和老爺爺哭到生病，什麼藥都不肯吃。|The old woman's only there at the beginning and the end. The book says that they both wept till they were ill, and wouldn't take any medicine.
a|sad|我總會想到那件舊衣服。大小還是她的。|I always think of the old robe. It was still the right size for her.
@nadir
g|surprised|不會死的藥，他燒掉了？！那是唯一的樣本耶！！|The medicine that stops you dying, and he burned it?! That was the only sample!!
a|idle|他說，見不到她，不死有什麼用。|He said, what's the use, if he couldn't see her.
g|idle|……嗯。如果是我，我會留一點點，研究看看。|…Mm. I'd have kept a little bit, to study.
g|idle|可是我研究的時候，應該會一直想到那封信。|But I expect I'd keep thinking about the letter.
a|sad|嗯。|Mm.
g|sad|姊，那種衣服如果有人叫你穿，你要先跟我說。|Sis, if anybody ever tells you to put on a robe like that, tell me first.
a|happy|我會先寫一封信。|I'd write a letter first.
g|angry|不要寫信！不要穿！|Don't write a letter! Don't put it on!
@ahd
g|idle|她叫他們等，他們就等了。|She told them to wait, and they did.
a|surprised|……對。兩千個人都做不到。|…Yes. Two thousand men couldn't manage that.
g|happy|她寫完才穿。這個我記住了。|She finished it, and then she put it on. I'll remember that.
g|headache|可是忘記，不應該是別人叫你忘的。|But you shouldn't have to forget because somebody tells you to.
a|sad|你會想留下來嗎，那些難過的？|Would you want to keep them? The sad things?
g|idle|要。那也是我的。|Yes. They're mine, too.
@vellamo
g|sad|「等一下。讓我先寫一封信。」|"Wait. I've got a letter to write first."
a|idle|你喜歡這一句。|You like that line.
g|idle|整個故事，她就只有那麼一點點時間是自己的。她拿來寫信。|In the whole story, she's got that one little moment to herself. And she writes a letter.
g|sad|我每次出發以前，大家都在催。我也都說等一下。|They're always hurrying me, before I leave. And I always say, "Wait."
a|surprised|你在做什麼？|What are you doing?
g|happy|在門後面寫字啊。寫「我會回來」。很小，你找找看。|I'm writing behind the door. "I'll be back." It's very small. See if you can find it.
@mizan
g|idle|她把發光的帶走了。屋子裡第一次要點燈。|She took the light with her. They had to light a lamp, for the first time.
a|sad|……我沒有想到這個。|…I never thought of that.
g|sad|他們要買燈油了。|They'd need to buy oil.
a|sad|嗯。|Mm.
g|idle|舊衣服上，會有一點光嗎？|Would there be any light left on the old robe?
a|idle|書上沒有寫。我想應該有一點。|It doesn't say. I'd like to think that there was a little.
g|happy|那就不要洗。|Then they mustn't wash it.
@chandani
g|sad|她忘記了嗎？真的都忘記了嗎？|Did she forget? Did she really forget everything?
a|sad|穿上就忘記了。|Once she'd put it on.
g|sad|那老爺爺和老婆婆記得就好。有兩個人記得，很多了。|Then it's all right, as long as the old people remember. That's two of them. Two's a lot.
g|happy|小驢子送到別人家，有時候也會忘記我。可是我去看牠，牠的耳朵會動一下！|When the little donkeys go to new homes, sometimes they forget me, too. But when I visit, their ears twitch!
a|surprised|耳朵記得。|Their ears remember.
g|happy|嗯！所以月亮圓的時候，她的耳朵一定也會動一下！|Mm! So when the moon's full, I bet her ears twitch, too!
@shirin
g|angry|什麼叫不要浪費時間！！人家在寫信耶！！|What do they mean, "Hurry"?! She's writing a letter!!
a|happy|你好生氣。|You're really angry.
g|angry|我們每天都有這種人！信寫到一半，後面一直咳嗽！|We get them every day! Somebody's halfway through a letter, and the man behind keeps coughing!
g|happy|我都會說：「請慢慢寫。這位叔叔很喜歡等。」|I always say, "Take your time. This gentleman loves waiting."
a|happy|你如果在那朵雲上就好了。|I wish you'd been on that cloud.
g|idle|我會給她再多一張紙。真的，我會說印章還沒有乾。|I'd have given her another sheet. Really. I'd have said that the seal wasn't dry yet.

# end mountain
s|forest
a|surprised|富士山腳下的人說，跟月亮沒有關係。她是從山上來的。|The people at the foot of Mount Fuji say that it's nothing to do with the moon. She came from the mountain.
a|idle|他們說，沒有人來接她，也沒有雲。她自己穿好鞋子，走出門。|They say that nobody came for her, and there wasn't any cloud. She put on her own shoes, and walked out of the door.
a|sad|上山的路有一個斜坡。她走幾步，就回頭看一次。走幾步，又回頭看一次。|There's a slope on the way up. She walked a few steps, and looked back. She walked a few more, and looked back again.
a|happy|那個地方現在還叫「回頭坡」。|They still call it the Looking Back Slope.
s|cave
a|idle|她走到山頂，走進一個山洞。那裡的人說，她本來就是那座山的神。|She came to the top, and went into a cave. They say that she'd been the goddess of that mountain all along.
a|idle|所以她沒有離開。從村子裡抬起頭，每天都看得到她。|So she didn't go away. In the village, you only had to look up, and there she was, every day.
a|happy|村子裡有一座小廟。那裡的人說，拜的是在家裡照顧她的那個女僕。|There's a little shrine in the village. People say that it's for the maid who'd looked after her at home.
@after
a|surprised|我找了好多本書，都沒有提到那個女僕。可是山腳下的人，替她蓋了一座廟。|I looked in a great many books, and not one of them mentions the maid. But the people there built her a shrine.
a|happy|她每天幫輝夜姬梳頭髮。我想，回頭坡上，輝夜姬也有回頭看她。|She must have combed that hair every day. I think that on the slope, Kaguya was looking back at her, too.
@nadir
g|happy|這個合理！看得到，可以走路去，還有地名當證據！|This one makes sense! You can see it, you can walk there, and there's a place name for evidence!
a|happy|所以你把其他的劃掉了？|So you've crossed out the others?
g|idle|……沒有。月亮也是每天看得到。兩個的證據一樣多。|…No. You can see the moon every day, too. The evidence is the same.
g|happy|啊！所以重點是「抬頭看得到」！兩邊的人都選了看得到的地方！|Oh! So the important thing is that you can look up and see it! They both picked somewhere that they could see!
a|surprised|……你說得好對。|…That's so true.
g|happy|真的嗎！我寫下來！|Is it? I'll write that down!
@ahd
g|happy|她自己穿鞋，自己走。|She put on her own shoes, and walked there herself.
a|happy|你喜歡這一種。|You like this one.
g|idle|嗯。前面大家都在決定她要去哪裡。這裡是她自己走的。|Mm. Everybody's been deciding where she ought to go. Here, she just walks.
g|headache|可是她一直回頭。那是不是不想去？|But she kept looking back. Does that mean she didn't want to?
a|idle|我想，兩個都是真的。|I think it was both.
g|happy|……嗯。我出門的時候也會回頭。看你的燈有沒有關。|…Mm. I look back, too, when I leave here. To see if you've put out your lamp.
@vellamo
g|happy|回頭坡！！我知道那種坡！！|The Looking Back Slope!! I know that slope!!
a|surprised|你去過？|You've been there?
g|idle|沒有。可是每個城外面都有一個。走到那裡，再走幾步，就看不到家了。|No. But there's one outside every city. A few more steps, and you can't see home any more.
g|happy|我們商隊都會在那裡停下來，假裝綁駱駝的繩子。|The caravan always stops there, and we all pretend to be tightening the ropes.
a|happy|每一次都要綁嗎？|Every single time?
g|happy|每一次！那些繩子綁得超緊！九十九分！|Every single time! Those are very tight ropes! Ninety-nine!
@mizan
g|happy|她變成一座山。|She turned into a mountain.
a|happy|你喜歡山的形狀嗎？|Do you like the shape of it?
g|happy|嗯。兩邊慢慢下來，剛剛好。從哪一邊看都一樣。|Mm. It comes down slowly on both sides. It's just right. It's the same whichever way you look.
g|idle|她本來只有三根手指頭高。|She used to be three fingers tall.
a|surprised|……現在全日本最高。|…And now she's the tallest thing in Japan.
g|happy|遠一點看，還是三根手指。我會用手比一下。|From far away, she still is. I'd hold up my hand, and measure.
@chandani
g|happy|女僕有自己的廟！！太好了！！|The maid's got her own shrine!! Hooray!!
a|happy|你第一個就想到她。|You thought of her first.
g|happy|因為每天梳頭髮的人最辛苦！小驢子的毛我每天都要梳！|Because whoever does the combing works the hardest! I comb the donkeys every single day!
g|idle|而且這樣老爺爺也看得到她！早上砍竹子，抬頭說一聲早安就好！|And the old man can see her! When he goes to cut bamboo, he can just look up and say good morning!
a|happy|嗯。每天都可以說。|Mm. Every single day.
g|happy|這個結尾我要帶回去！跟棚子裡的大家說！|I'm taking this ending home! I'm going to tell everybody in the shed!
@shirin
g|happy|沒有走遠！就在旁邊！這個結尾我可以！|She didn't go far! She's right there! I can live with this one!
a|happy|不難過嗎？|It isn't sad?
g|idle|走幾步回頭一次，那裡有一點。不過後來每天看得到，就扯平了。|The looking back is, a bit. But then they see her every day, so it evens out.
g|happy|那國王呢？他也可以每天看！|What about the king? He can look every day, too!
a|happy|書上說，他也爬上去找過她。|Some say that he climbed up to look for her.
g|lovestruck|真的？！爬那麼高？！好，國王加分！五個輸給他一個！|Really?! All that way?! Right, extra marks for the king! He beats the other five put together!

# end nobody
s|palace-court
a|surprised|有一本比較短的書，前面說得不太一樣。求婚的人只有三個，都沒有名字。|There's a shorter book that tells it differently. Only three men came courting, and it doesn't give their names.
a|happy|她要他們抓天上的雷，摘三千年開一次的花，還有拿一個不用打就會響的鼓。|She told them to catch the thunder, and pick a flower that blooms every three thousand years, and find a drum that sounds without being hit.
a|idle|三個人都沒有回來。國王覺得好奇，自己騎馬去看她。|None of them came back. The king was curious, and he rode out to see her himself.
a|nervous|國王說：「跟我回去吧。」她說：「我不能去。我不是人。」|"Come home with me," said the king. "I can't," she said. "I'm not a human being."
a|surprised|國王問：「那你是什麼？是鬼，還是神？」|"Then what are you?" he said. "Are you a demon? Or a god?"
a|idle|她說：「我不是鬼，也不是神。天上有人要來接我了。」|"I'm not a demon, and I'm not a god," she said. "Some people are coming for me from the sky."
s|sky
a|idle|說完，真的有好多人從天上下來，用轎子把她接走了。長得跟這裡的人都不一樣。|And down they came, a crowd of them, with a chair to carry her in. They didn't look like anyone from here.
a|idle|書的最後一句大概是這樣：她到底是誰，沒有人知道。|The book ends more or less like this: nobody ever knew who she was.
@after
a|sad|國王一直在問她是什麼。書上沒有寫，老爺爺有沒有問過。|The king keeps asking what she is. It doesn't say if the old man ever did.
a|happy|這一句是我自己加的：老爺爺每次都說，她是我女兒呀。|I added this bit: "She's my daughter," the old man always said.
@nadir
g|surprised|沒有答案？！書就這樣結束了？！|No answer?! And that's the end of the book?!
a|happy|嗯。寫書的人老實說，不知道。|Mm. Whoever wrote it was honest. They didn't know.
g|idle|……我本來要生氣。可是我想了一下，這是最科學的寫法。|…I was going to be cross. But when you think about it, that's the most scientific way to write it.
g|happy|不知道的就寫「不知道」！講師都不肯這樣寫！|If you don't know, write "don't know"! The lecturers never will!
g|happy|我的七個可能都還在！一個都沒有劃掉！|And I've still got all seven theories! I haven't had to cross out one!
a|happy|你好像很高興。|You look rather pleased.
g|happy|嗯！這樣我可以繼續想！|Mm! It means that I can keep on thinking!
@ahd
g|idle|老爺爺沒有問。|The old man didn't ask.
a|happy|那是我加的。|I made that up.
g|happy|加得好。|It's good.
a|idle|你會想問嗎？如果是你撿到她。|Would you? If you'd been the one to find her?
g|headache|……會。我會問她會不會冷。|…Yes. I'd ask if she was cold.
g|idle|其他的，她想說再說。|She can tell me the rest when she likes.
@vellamo
g|surprised|不用打就會響的鼓？！這個我要！賣給半夜的守衛！|A drum that sounds without being hit?! I want one! I could sell it to night watchmen!
a|happy|你沒有注意她是誰嗎？|Don't you wonder who she was?
g|idle|有啊。可是她自己都說了，不是這個，也不是那個。|Of course. But she told us herself. Not this, and not that.
g|idle|出門在外，天天有人問你是哪裡人。答到後來，我都說：「路上的人。」|When you're travelling, they ask you every day where you're from. In the end I just say, "The road."
a|surprised|……他們聽得懂嗎？|…Do they understand?
g|happy|聽不懂！可是會多給我一碗湯！九十四分！|No! But they give me an extra bowl of soup! Ninety-four!
@mizan
g|happy|「不是鬼，也不是神。」這個答案好。|"I'm not a demon, and I'm not a god." That's a good answer.
a|idle|你喜歡？|You like it?
g|idle|嗯。大家給你兩個格子，叫你選一個。她兩個都不進去。|Mm. They give you two boxes, and tell you to choose. She won't get into either.
a|sad|……國王一定很難懂。|…It must've been hard for the king.
g|happy|不用打就會響的鼓，也是這樣。它沒有告訴別人為什麼。|The drum that sounds by itself is like that, too. It doesn't tell anybody why.
g|idle|我想，她就是那個形狀。沒有名字的那種。|I think that's just the shape she was. One without a name.
@chandani
g|happy|她是老爺爺的女兒啊！！|She's the old man's daughter!!
a|happy|你好像一點都不覺得難。|You make it sound so easy.
g|happy|不難啊！人家問我小黑是什麼驢子，我都說是我的驢子！|It is easy! People ask me what sort of donkey Blackie is, and I say he's my donkey!
g|nervous|不過「長得跟這裡的人都不一樣」，是怎麼不一樣？有尾巴嗎？|But when it says that they didn't look like us… How? Did they have tails?
a|happy|書上沒有寫。你可以自己想。|It doesn't say. You can decide.
g|happy|那我要有尾巴！搖尾巴的來接她，她就不會怕了！|Then I say tails! If they were wagging their tails, she wouldn't have been scared!
@shirin
g|surprised|就這樣？！不知道？！我看完五個男的，你給我「不知道」？！|That's it?! Nobody knows?! I sat through five men, and I get "nobody knows"?!
a|nervous|這本書只有三個男的……|There are only three in this book…
g|angry|那更少！！|That's even worse!!
g|idle|好啦。其實我懂。有個客人每個月來存一個銅錢，從來不說名字。|Oh, all right. I do understand. We've got a customer who comes in every month to save one copper coin. She never gives her name.
a|surprised|那賬簿上怎麼寫？|What do you put in the ledger?
g|happy|寫「那位太太」！大家都知道是誰，這樣就夠了！|"That lady"! We all know who it means, and that's enough!
`
});
