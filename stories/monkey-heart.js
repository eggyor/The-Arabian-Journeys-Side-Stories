/* 〈猴子的心〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js */
TEA.stories.push({
  id: 'monkey-heart',
  title: '猴子的心|The Monkey\'s Heart',
  blurb: '鱷魚想要猴子的心。猴子說，真不巧，今天沒有帶在身上。|A crocodile wants a monkey\'s heart. What a pity, says the monkey. I haven\'t got it with me today.',
  region: 'southasia', place: '印度、東非與日本|India, East Africa and Japan',
  origin: '印度的老故事。《五卷書》第四卷就是用猴子和鱷魚開頭的，講的是「怎麼失去已經得到的東西」。佛教的《本生經》也收了相近的一篇，故事裡的猴子是佛陀的前世。|An old tale from India. The monkey and the crocodile open the fourth book of the Panchatantra, which is about losing what you have already gained. The Buddhist Jataka tales include a similar story, in which the monkey is the Buddha in an earlier life.',
  history: '每到一個地方，角色就換一次。東非的斯瓦希里人說的是鯊魚，猴子還在樹上多講了一個驢子的故事。日本要的是猴子的肝，派去騙猴子的是水母，最後變成「水母為什麼沒有骨頭」的由來。中國也有龍替太太找猴子心的說法。|The cast changes from place to place. In the Swahili telling, from East Africa, it\'s a shark, and the monkey sits in his tree and tells an extra story about a donkey. In Japan it\'s the monkey\'s liver that\'s wanted, a jellyfish is sent to trick him, and the tale explains why jellyfish have no bones. In China, a dragon wants the heart for his wife.',
  parts: ['樹下的客人', '鱷魚的太太', '去作客', '海中央', '掛在樹上'],
  endings: [
    { id: 'fruit', title: '不再掉下來的果子|No More Fruit', hint: '印度的說法：猴子回到樹上，說了一句話。|As told in India: the monkey gets back to his tree, and says one thing.', source: '印度的《五卷書》|the Panchatantra, from India' },
    { id: 'donkey', title: '洗衣人的驢子|The Washerman\'s Donkey', hint: '東非海岸的說法：猴子坐在樹上，說起了故事。|As told on the coast of East Africa: the monkey sits in his tree and tells a story.', source: '東非的斯瓦希里故事|a Swahili tale from East Africa' },
    { id: 'jellyfish', title: '水母的骨頭|The Jellyfish\'s Bones', hint: '日本的說法：那時候的水母，還有骨頭。|As told in Japan: in those days, jellyfish still had bones.', source: '日本的民間故事|a Japanese folk tale' }
  ],
  script: `
# open
a|idle|今天的故事跟著商船走過好多港口。每到一個地方，就變一點樣子。|Today's story has been carried to a great many ports. It changes a little at each one.
a|happy|裡面有一隻猴子，說牠把心忘在樹上了。|There's a monkey in it who says he's left his heart up a tree.
@nadir
g|surprised|心？忘在樹上？那牠怎麼還能說話？|His heart? Up a tree? Then how can he still talk?
a|happy|你等一下可以問牠。|You can ask him in a moment.
g|happy|好！我看牠怎麼解釋！|All right! Let's hear him explain that!
@ahd
g|idle|忘在樹上？|Left it up a tree?
a|idle|牠是這樣說的。|So he says.
g|idle|那就是沒有忘。|Then he didn't.
@vellamo
g|happy|「我把心忘在樹上了」！好會說！是情話嗎？|"I left my heart up a tree"! What a line! Is he in love?
a|nervous|是救命的話。|He's trying to stay alive.
g|surprised|那更好了！|Even better!
@mizan
g|idle|掛在樹上的話，應該是紅的。|If it's hanging in a tree, it ought to be red.
a|happy|嗯。旁邊還有好多果子。|Mm. With lots of fruit all round it.
g|happy|那就找不到了。藏得真好。|Then nobody could find it. What a good hiding place.
@chandani
g|happy|猴子！今天有猴子！|A monkey! There's a monkey today!
a|happy|還有一隻鱷魚。|And a crocodile.
g|surprised|一起？！牠們是朋友嗎？|Together?! Are they friends?
@shirin
g|idle|心忘在別的地方，我也有過。上個月，在香料攤前面。|I've left my heart somewhere, too. Last month, by the spice stall.
a|happy|後來有找回來嗎？|Did you get it back?
g|happy|有啊！又忘在別的攤子了！|Oh, yes! And then I left it at another stall!

# recap
a|idle|前面你還記得吧。我說快一點。|You remember the first part, I think. I'll be quick.
s|shoreline-dusk|ocean
a|idle|猴子住在海邊的果樹上。牠天天請鱷魚吃果子，變成了好朋友。|A monkey lived in a fruit tree by the sea. Every day he gave a crocodile fruit, and they became friends.
a|idle|鱷魚的太太說她病了，要吃猴子的心才會好。|The crocodile's wife said she was ill, and only a monkey's heart would cure her.
a|idle|鱷魚就騙猴子去家裡吃飯，揹著牠游到海中央，才說出實話。|So he asked the monkey to dinner, carried him out to sea on his back, and only then told him the truth.
a|idle|猴子說：「我的心掛在樹上，沒有帶出來。」|"My heart's hanging in the tree," said the monkey. "I didn't bring it."
a|idle|鱷魚相信了，揹著牠往回游。現在快要靠岸了。|The crocodile believed him, and turned back. Now they've nearly reached the shore.
@nadir
g|idle|我後來把手放在胸口數過。一天大概跳十萬下。|I put my hand on my chest and counted. It beats about a hundred thousand times a day.
g|happy|所以絕對不能掛在樹上！好，換你說！|So you definitely can't hang it in a tree! All right, your turn!
@ahd
g|idle|猴子上岸以後，先不要回頭。|When the monkey gets ashore, he shouldn't look back.
g|idle|說吧。我想知道牠有沒有回頭。|Go on. I want to know if he does.
@vellamo
g|happy|前幾天有人催我付錢，我說：「錢掛在樹上了。」|Someone was pressing me to pay up the other day. "My money's hanging in a tree," I said.
g|nervous|他沒有像鱷魚那麼好騙。你快說。|He wasn't as easy to fool as the crocodile. Do go on.
@mizan
g|happy|我畫了一棵樹，上面掛滿了心。|I drew a tree with hearts hanging all over it.
g|idle|有人說要買。我說還沒有熟。|Someone wanted to buy it. I said they weren't ripe yet.
@chandani
g|nervous|快一點快一點！猴子還坐在鱷魚背上！|Hurry, hurry! He's still on the crocodile's back!
g|happy|我有幫牠留一塊烤餅！|I've saved him some flatbread!
@shirin
g|happy|我現在下班的時候，都說：「心已經先回家了。」|When it's time to go home now, I say, "My heart's already left."
g|nervous|老闆說那人留下來就好。快說！|My boss said the rest of me could stay, then. Go on!

# 1
s|shoreline|ocean
a|idle|海邊有一棵大果樹。樹上住著一隻猴子，只有牠自己。|There was a great fruit tree by the sea. A monkey lived in it, all by himself.
a|idle|有一天，一隻鱷魚游累了，爬到樹下休息。|One day a crocodile, tired of swimming, crawled out to rest underneath.
a|idle|鱷魚我沒有見過。聽說像一根長滿牙齒的木頭，會自己游泳。|I've never seen a crocodile. I'm told it's like a log full of teeth, and it swims by itself.
a|idle|猴子說：「來了就是客人。請你吃果子。」牠丟了幾顆下去。|"You're here, so you're my guest," said the monkey. "Have some fruit." And he threw some down.
a|idle|鱷魚沒有吃過這麼甜的東西。第二天牠又來了，第三天也來。|The crocodile had never tasted anything so sweet. He came back the next day, and the day after that.
a|happy|牠們天天聊到太陽下山，變成了好朋友。|They talked every day until the sun went down, and they became good friends.
a|idle|猴子聽說牠有太太，就多摘一些，說：「這些帶回去給她。」|The monkey heard he had a wife, and picked a few more. "Take these home to her," he said.
@nadir
g|surprised|一個住樹上，一個住水裡。本來根本不會說到話！|One lives up a tree and one lives in the water. They'd never normally talk at all!
g|happy|一個看得到遠的地方，一個看得到水底下！有好多事可以聊！|One can see a long way off, and the other can see under the water! Think how much there is to talk about!
@ahd
g|idle|牠先請人吃東西，才問對方是誰。|He offered food first, and asked who it was afterwards.
a|idle|你覺得太大意了？|Do you think that was careless?
g|happy|不會。在沙漠裡也是這樣。先給水，再問名字。|No. It's the same in the desert. Water first, then names.
@vellamo
g|happy|吃果子的和吃肉的，天天坐在一起！|A fruit eater and a meat eater, sitting together every day!
g|nervous|開場這麼溫馨，後面一定有事。我先不要太喜歡牠們。|If it starts this cosy, something's coming. I'd better not get too fond of them.
a|idle|來得及嗎？|Is there still time?
g|sad|……來不及了。|…No. Too late.
@mizan
g|idle|猴子在上面，鱷魚在下面。果子從中間掉下去。|The monkey's above, the crocodile's below, and the fruit falls down the middle.
g|happy|每天都畫一條直線。我喜歡。|It draws a straight line every day. I like that.
@chandani
g|happy|鱷魚我知道！眼睛露出來，其他都藏在水裡！|I know about crocodiles! Their eyes stick out, and the rest is hidden in the water!
a|surprised|你看過？|You've seen one?
g|nervous|遠遠地看過。大人說那是木頭。然後木頭眨眼睛了。|From far away. The grown-ups said it was a log. Then the log blinked.
@shirin
g|happy|請牠吃，還多送一份給太太！這隻猴子好會做人！|He feeds his friend, and he sends some for the wife! That monkey's got lovely manners!
g|idle|送禮就是要這樣。送到家裡那一位手上，才算送到。|That's how to give a present. It hasn't arrived till it reaches the one at home.

# 2
s|underwater
a|idle|鱷魚的家在水底。牠天天帶果子回家，可是都天黑了才到。|The crocodile lived down under the water. He brought fruit home every day, but never before dark.
a|idle|太太問：「這是誰給的？」鱷魚說：「我的好朋友，一隻猴子。」|"Who gave you these?" asked his wife. "My good friend," said the crocodile. "He's a monkey."
a|idle|太太心想：「天天吃這麼甜的果子，牠的心一定更甜。」|"If he eats such sweet fruit every day," she thought, "his heart must be sweeter still."
a|idle|過了幾天，她不肯吃飯，說：「我病了。吃到猴子的心才會好。」|A few days later she stopped eating. "I'm ill," she said, "and only that monkey's heart will cure me."
a|idle|鱷魚說：「不行，牠是我的朋友。」她說：「那你看著我死吧。」|"I can't. He's my friend," said the crocodile. "Then watch me die," said his wife.
a|idle|鱷魚整個晚上都沒有睡。牠只有一個太太，也只有一個朋友。|The crocodile didn't sleep all night. He had only one wife, and he had only one friend.
a|sad|我總會想到前面那些晚上。她一個人等到飯涼，等到水底全黑了。|I always think of the evenings before that. She'd sat alone till dinner was cold and the water was black.
@nadir
g|idle|心不會比較甜。心是肌肉，一直在動，應該很硬。|Hearts aren't sweet. A heart's a muscle, and it never stops moving. It'd be tough.
a|nervous|你怎麼知道？|How do you know?
g|nervous|書上寫的。市場賣的羊心，我也戳過。|I read it. And I poked a sheep's heart at the market.
@ahd
g|headache|一邊是太太，一邊是朋友。|His wife on one side, and his friend on the other.
a|idle|換成你，會怎麼辦？|What would you do?
g|headache|……不知道。|…I don't know.
g|idle|可是這件事，猴子還不知道。應該先告訴牠。|But the monkey hasn't heard about any of this. Somebody ought to tell him first.
@vellamo
g|surprised|等一下，她真的病了嗎？|Wait, is she really ill?
a|idle|有的書說是真的，有的說是裝的。|Some books say so. Some say she's pretending.
g|happy|裝的比較好看！|Pretending makes a better story!
g|sad|……不過天天等到天黑，換成我，我也會裝病。|…Though if I had to wait till dark every night, I'd pretend to be ill, too.
@mizan
g|idle|她沒有見過猴子。她只見過果子。|She's never seen the monkey. She's only seen the fruit.
g|idle|所以她心裡的那顆心，大概也是果子的樣子。|So the heart she's imagining probably looks like a piece of fruit.
@chandani
g|angry|猴子還送她果子耶！怎麼可以想吃牠！|But he sent her fruit! How can she want to eat him?!
a|sad|她沒有見過牠。|She's never met him.
g|sad|那就帶她一起去玩啊。一個人在家裡，再甜的果子也不好吃。|Then he should've taken her along. Even sweet fruit isn't nice when you're home by yourself.
@shirin
g|angry|天天跟朋友聊到天黑才回家？換成我也生氣！|Out talking with his friend till dark, every single day? I'd be cross, too!
a|idle|你站在太太那一邊。|You're on the wife's side.
g|nervous|前半段是。後面要挖人家的心，我就不敢站了。|For the first half. Once she's after somebody's heart, I'd rather not be.

# 3
s|shoreline|ocean
a|idle|第二天，鱷魚很晚才來，給牠果子也不吃。|The next day the crocodile came late, and wouldn't touch his fruit.
a|idle|猴子問：「怎麼了？」鱷魚說：「我太太想請你來家裡吃飯。」|"What's wrong?" asked the monkey. "My wife would like you to come to dinner," said the crocodile.
a|idle|猴子說：「我不會游泳。」鱷魚說：「坐在我背上就好。」|"I can't swim," said the monkey. "You can sit on my back," said the crocodile.
a|happy|猴子好高興。沒有人請牠去家裡吃過飯。|The monkey was delighted. Nobody had ever asked him home to dinner before.
a|sad|這一句是我自己加的：牠用葉子包了最漂亮的果子，要送給太太。|This line I added myself: he chose his best fruit and wrapped it in a leaf, as a present for the wife.
a|idle|牠跳到鱷魚背上，跟自己的樹揮了揮手。|He jumped onto the crocodile's back, and waved goodbye to his tree.
@nadir
g|nervous|牠不會游泳，還坐上去？|He can't swim, and he still got on?
a|sad|牠沒有想那麼多。|He didn't stop to think.
g|idle|嗯。如果是朋友，就不會先問水有多深。|Mm. If it's a friend, you don't ask how deep the water is.
@ahd
g|angry|牠騙了朋友。|He lied to his friend.
g|idle|說話的時候，牠一定沒有看著猴子。|I'm sure he didn't look at him when he said it.
a|surprised|書上沒有寫這個。|The book doesn't mention that.
g|idle|第一次騙朋友的人，都會看旁邊。|People look away, the first time they lie to a friend.
@vellamo
g|nervous|還帶禮物！不要帶禮物啊！|He's bringing a present! Oh, don't bring a present!
g|angry|而且那包果子是你自己加的！你太過分了！|And you added the present yourself! That's just cruel!
a|nervous|要我拿掉嗎？|Shall I take it out?
g|sad|……留著。|…Leave it in.
@mizan
g|idle|鱷魚的背是一格一格凸起來的，像好多小山。|A crocodile's back is all little bumps. Like a lot of tiny hills.
g|happy|猴子坐在會動的山上。牠一開始應該覺得很好玩。|So the monkey's sitting on hills that move. I expect he enjoyed it at first.
@chandani
g|angry|不要上去！！|Don't get on!!
a|sad|牠聽不到。|He can't hear you.
g|sad|牠還跟樹揮手……|He even waved to his tree…
@shirin
g|sad|第一次去別人家吃飯，牠一定還把毛梳好了……|His first time going to dinner at someone's house. I bet he combed his fur…
g|nervous|請客的人自己不吃東西，那頓飯就不能去。我去老闆家吃過一次。|If the one inviting you isn't eating, don't go. I went to dinner at my boss's once.
a|nervous|結果呢？|What happened?
g|angry|叫我對賬對到半夜！|He had me checking accounts till midnight!

# 4
s|ship-underway|ocean
a|idle|這裡我借船上看出去的海。四面都是水，看不到岸。|I've borrowed the view from a ship for this. Water on every side, and no land in sight.
a|idle|鱷魚越游越慢，身體往下沉。水淹到了猴子的腳。|The crocodile swam slower and slower, and began to sink. The water reached the monkey's feet.
a|idle|猴子說：「朋友，水好冷。我們是不是走錯路了？」|"My friend, the water's cold," said the monkey. "Have we gone the wrong way?"
a|idle|鱷魚沒有回頭。牠說：「我太太病了，要吃猴子的心才會好。」|The crocodile didn't look round. "My wife's ill," he said, "and only a monkey's heart will cure her."
a|idle|牠又說：「你是我最好的朋友。我想，應該讓你知道。」|"You're my best friend," he added. "I thought you ought to know."
a|sad|猴子抱著那包果子，往左看，往右看。每一邊都是水。|The monkey held on to his present and looked left, and looked right. There was water everywhere.
@nadir
g|surprised|到海中央才說？！|He waited till the middle of the sea to say so?!
g|happy|不過還好牠有說！不說的話，猴子就沒有時間想辦法了！|It's lucky he said it at all, though! If he hadn't, there'd be no time to think of anything!
a|idle|嗯。就差在這一句。|Mm. It all hangs on that one sentence.
@ahd
g|angry|在岸上講，還可以商量。到了海中央，猴子已經沒得選了。|If he'd said it on shore, they could have talked. Out at sea, the monkey hasn't any choice.
a|sad|可是牠還是說了。|He did say it, though.
g|headache|嗯。比不說好一點。……只好一點。|Yes. It's a little better than not saying it. …Only a little.
@vellamo
g|surprised|壞人自己把計畫說出來了？！哪有這麼差勁的壞人！|The villain just tells him the plan?! What a hopeless villain!
g|idle|……牠根本不想當壞人吧。牠在等人叫牠停下來。|…He doesn't want to be one, does he? He's waiting for somebody to stop him.
a|surprised|我沒有這樣想過。|I'd never thought of that.
@mizan
g|idle|四面都是水，中間只有一個點。|Water all round, and one dot in the middle.
g|sad|點上面有兩個。可是猴子現在一定覺得，只有自己。|There are two of them on the dot. But I think the monkey feels there's only one.
@chandani
g|angry|最好的朋友才不會這樣！|Best friends don't do that!
g|nervous|猴子快點想！你很聰明的！你們偷過我三塊烤餅！|Think, monkey, think! You're clever! Your lot have stolen three of my flatbreads!
a|happy|牠正在想。|He's thinking.
@shirin
g|idle|「我想，應該讓你知道。」這句話我聽過。|"I thought you ought to know." I've heard that one before.
g|angry|老闆要扣我錢的時候，都是這樣開頭的！|It's how my boss starts when he's going to dock my pay!

# 5
s|ship-underway-dusk|ocean
a|idle|猴子想了一下，忽然笑了。|The monkey thought for a moment. Then, all at once, he laughed.
a|idle|牠說：「你怎麼不早說？我的心沒有帶在身上呀。」|"Why didn't you say so before?" he said. "I haven't got my heart with me."
a|idle|鱷魚問：「那在哪裡？」猴子說：「掛在樹上。猴子出門都這樣。」|"Where is it, then?" asked the crocodile. "Hanging in my tree," said the monkey. "We always leave them there."
a|idle|牠又說：「我們整天跳來跳去，帶著會撞壞。走，回去拿。」|"All that jumping about would damage it," he added. "Come on. Let's go back and get it."
a|idle|鱷魚鬆了一口氣，馬上轉頭。牠往回游，比來的時候快多了。|The crocodile was so relieved. He turned round at once, and swam back much faster than he'd come.
s|shoreline-dusk|ocean
a|idle|岸邊越來越近。猴子已經看得到自己的樹了。|The shore came closer and closer. The monkey could see his own tree.
a|sad|如果是我寫，鱷魚第一天就會帶太太來。三個一起坐在樹下吃果子。|If I were writing it, he'd have brought his wife the first day, and they'd all have had fruit together.
@nadir
g|happy|牠把心說成可以拆下來的東西！這個想法好新！|He made his heart sound like something you can take off! What an original idea!
a|happy|你相信嗎？|Did you believe him?
g|nervous|……有。一下下。|…Yes. Just for a second.
@ahd
g|idle|這個謊可以說。|That lie's allowed.
g|happy|……「猴子出門都這樣」。那樹上不就掛滿了。|…"We always leave them there." There must be trees full of them.
a|surprised|你在笑。|You're laughing.
@vellamo
g|happy|水都淹到腳了，牠還編得出理由！「帶著會撞壞」！|His feet are in the water, and he can still think up a reason! "It would damage it"!
g|happy|這種人來跟我談生意，我一定輸！加分！|If someone like that came to bargain with me, I'd lose! Extra points!
@mizan
g|happy|一棵樹上掛滿了心。風一吹，全部一起晃。|A tree full of hearts. When the wind blows, they all swing together.
a|happy|都是紅色的？|Are they all red?
g|idle|有的紅，有的還沒有熟。|Some are. Some aren't ripe yet.
@chandani
g|happy|我就說吧！牠好聰明！|I told you! He's so clever!
g|nervous|……心真的沒有掛在樹上，對不對？|…It isn't really hanging in the tree, is it?
a|happy|你摸摸看自己的。|Feel for your own.
g|happy|（把手放在胸口）在！跳得好快！|(putting a hand on her chest) It's here! It's going really fast!
@shirin
g|lovestruck|牠說話的時候，聲音一定都沒有抖！好帥！|I bet his voice didn't even shake! How dashing!
a|nervous|……我們說的是猴子。|…We're talking about a monkey.
g|happy|帥就是帥！|Dashing is dashing!

# fork
a|idle|船走到哪裡，這個故事就在哪裡換一個樣子。|Wherever the ships took this story, it changed.
a|idle|鱷魚會變成別的動物。有的地方，連要的東西都不是心。|The crocodile turns into other animals. In one place, it isn't even the heart they want.
a|idle|今天停在哪一個港口呢？|Which port shall we stop at today?

# end fruit
s|shoreline-dusk|ocean
a|idle|這是印度人的說法。還沒有靠岸，猴子就跳出去，抓住了樹枝。|This is how it's told in India. Before they'd even landed, the monkey jumped, and caught hold of a branch.
a|idle|鱷魚在樹下說：「朋友，快把心丟下來。我太太在等。」|"My friend, throw down your heart," said the crocodile, under the tree. "My wife's waiting."
a|idle|猴子說：「誰的心會放在身體外面？它一直都在我這裡。」|"Who keeps his heart outside his body?" said the monkey. "It's been here with me all along."
a|idle|鱷魚說：「我剛才是開玩笑的。你下來，我們再去我家吧。」|"I was only joking before," said the crocodile. "Come down, and we'll go to my house after all."
a|idle|猴子說：「你走吧。我不會再下去了。」|"Go home," said the monkey. "I'm never coming down again."
a|sad|鱷魚在樹下等到天黑。這一次，沒有果子掉下來。|The crocodile waited under the tree until dark. This time, no fruit fell.
s|underwater-dusk
a|idle|牠慢慢游回家。心沒有拿到，朋友也沒有了。|He swam slowly home. He hadn't got the heart, and he hadn't got a friend.
@after
a|idle|太太還在家裡等。她後來好了沒有，每本書說的都不一樣。|His wife was still waiting at home. Whether she got better depends on which book you read.
a|sad|她從頭到尾都不知道，猴子包了一份禮物要給她。|She never found out that the monkey had wrapped a present for her.
a|sad|如果是我寫，那包果子會掉在鱷魚背上，被牠一路帶回家。|If I were writing it, the present would have dropped on his back, and he'd have carried it all the way home.
@nadir
g|idle|果子熟了，自己會掉。要讓它一顆都不掉，猴子得一直接著。|Ripe fruit falls by itself. If none fell at all, the monkey must have been catching it.
a|surprised|……牠整個晚上都在接？|…All evening?
g|nervous|或是牠搬家了。那棵樹現在沒有人住。|Or he's moved. And nobody lives in that tree now.
a|sad|我沒有想到牠會搬家。|I never thought of him moving.
g|sad|鱷魚應該還是會去看。換成我，我會去看。|I think the crocodile still goes to look. I would.
g|happy|那就在樹下放一條魚！先不要說話，放著就好！|He should leave a fish under the tree! He needn't say anything! Just leave it there!
a|happy|猴子不吃魚。|Monkeys don't eat fish.
g|happy|沒關係！牠會知道是誰放的！|That doesn't matter! He'd know who it was from!
@ahd
g|angry|「開玩笑的」。這一句最不應該。|"I was only joking." That's the worst thing he said.
a|sad|比騙牠去吃飯還糟？|Worse than the lie about dinner?
g|idle|嗯。做錯了又說沒有做，猴子想原諒牠都沒有辦法。|Yes. If he won't admit he did it, the monkey can't forgive him even if he wants to.
a|idle|如果牠說的是對不起呢？|And if he'd said sorry?
g|headache|……猴子還是不會下來。也不應該下來。|…The monkey still wouldn't come down. And he shouldn't.
g|idle|可是過一陣子，也許會丟一顆果子。|But after a while, he might throw down one piece of fruit.
a|sad|只丟一顆？|Only one?
g|happy|一顆就夠了。第一天也是從那裡開始的。|One's enough. That's how it started the first time.
@vellamo
g|sad|「沒有果子掉下來。」……好，我認輸。|"No fruit fell." …All right, you win.
g|idle|前面天天掉，最後一天不掉。不用解釋，大家都懂。滿分。|It fell every day, and on the last day it didn't. You needn't explain a thing. Full marks.
a|happy|今天沒有要扣的？|Nothing to take off?
g|angry|有！「我是開玩笑的」！牠明明可以說一百句別的！|There is! "I was only joking"! He could have said a hundred other things!
a|idle|你會讓牠說哪一句？|Which would you give him?
g|sad|……我跟一個朋友吵過架，在她家門口站了半天，一句都想不出來。|…I fell out with a friend once. I stood outside her door for ages, and couldn't think of one.
a|sad|後來呢？|What happened?
g|happy|她出來罵我擋到駱駝了！然後就和好了！|She came out and shouted at me for blocking the camels! And we were friends again!
@mizan
g|idle|以前有一條線，從樹上到水裡。現在沒有了。|There used to be a line from the tree to the water. Now it's gone.
a|idle|樹還在，水也還在。|The tree's still there. So's the water.
g|idle|嗯。可是我一直看到中間空的那裡。|Mm. But I keep looking at the gap in the middle.
g|sad|（把手裡的果乾放回盤子上）……牠等到天黑。|(putting a piece of dried fruit back on the plate) …He waited until dark.
a|sad|你在替鱷魚難過嗎？|Are you sad for the crocodile?
g|sad|我不知道。牠做的事不好。可是天黑了。|I don't know. He did a bad thing. But it was dark.
a|sad|嗯。……我去把燈點起來。|Mm. …I'll go and light the lamp.
@chandani
g|angry|騙人！牠才不是開玩笑！|Liar! He wasn't joking at all!
a|idle|猴子也沒有相信。|The monkey didn't believe him, either.
g|sad|可是猴子又變成自己一個了……|But now the monkey's all by himself again…
a|sad|嗯。跟開頭一樣。|Mm. Just like at the start.
g|nervous|牠以後還敢請別人吃果子嗎？|Will he ever dare to give anyone fruit again?
a|sad|你覺得呢？|What do you think?
g|happy|敢！先請小鳥！小鳥沒有牙齒！|He will! Birds first! Birds haven't got teeth!
g|happy|然後請我！我帶烤餅去換，牠就不用再偷了！|And then me! I'll bring flatbread to swap, and he won't have to steal it any more!
@shirin
g|sad|心沒有拿到，朋友也沒有了。兩邊都虧。|No heart, and no friend. He lost out both ways.
a|idle|你會怎麼勸牠？|What would you have told him?
g|idle|第一天就帶太太去，說：「這是我朋友，這是我太太。」才十個字！|Take your wife along on the first day! "This is my friend. This is my wife." It's eight words!
a|surprised|……真的只有十個字。|…It really is only eight.
g|angry|好多人就是懶得說這十個字，最後賠一大筆！|So many people can't be bothered with those eight words, and it costs them a fortune!
g|nervous|我也有一次。朋友見了新朋友，我忘記介紹，她氣了我三天。|I did it once. I forgot to introduce a friend of mine, and she wouldn't speak to me for three days.
a|happy|後來怎麼和好的？|How did you make it up?
g|happy|開心果！一大包！送到她手上！|Pistachios! A great big bag! Put right into her hands!

# end donkey
s|shoreline-dusk|ocean
a|idle|在非洲東邊的海岸，鱷魚換成了鯊魚，生病的是海裡的國王。|On the east coast of Africa, it's a shark instead, and it's the king of the sea who's ill.
a|idle|猴子爬上樹，就不出聲了。鯊魚喊：「下來吧，我們走了！」|The monkey climbed his tree, and said nothing more. "Come down!" called the shark. "Let's be off!"
a|idle|猴子說：「你當我是洗衣人的驢子嗎？」牠說了一個故事。|"Do you take me for the washerman's donkey?" said the monkey. And he told him a story.
s|forest
a|idle|有隻獅子病了，想吃驢子。兔子就去說好話，把洗衣人的驢子騙來。|A lion was ill, and wanted a donkey to eat. So a hare sweet-talked the washerman's donkey into coming.
a|idle|驢子被獅子抓傷，逃了回去。兔子又去請，牠居然又來了一次。|The lion clawed the donkey, and it got away. The hare went to fetch it again. And it came back.
a|sad|這一次，牠沒有逃掉。|This time, it didn't get away.
a|idle|獅子找不到牠的心。兔子說：「牠要是有心，怎麼會來第二次？」|The lion couldn't find its heart. "If it had one," said the hare, "would it have come a second time?"
s|shoreline-dusk|ocean
a|idle|猴子說完，對鯊魚說：「我已經去過一次了。再見。」|"And I've already been once," the monkey told the shark, when he'd finished. "Goodbye."
@after
a|idle|聽到這裡，大家都笑那隻驢子傻。|Everyone laughs at the donkey when they get to this part.
a|sad|牠叫什麼名字，故事裡沒有說。只說牠是洗衣人的。|The story never tells us its name. It only says whose it was.
a|sad|如果是我寫，天黑以後，洗衣人會提著燈出來找牠。|If I were writing it, the washerman would come out after dark with a lamp, looking for it.
@nadir
g|happy|故事裡面還有故事！猴子是用故事打贏的！|There's a story inside the story! He won with a story!
a|happy|你喜歡這一種。|You like this one.
g|idle|可是兔子的結論不對。驢子有心，才會相信牠第二次。|The hare got it wrong, though. It must have had a heart, or it wouldn't have trusted him twice.
a|surprised|……這句我可以寫下來嗎？|…May I write that down?
g|surprised|哪一句？我在說身體構造。|Write what down? I'm talking about anatomy.
a|happy|好。身體構造。|All right. Anatomy.
g|happy|沒有心的話，牠連第一次都走不到！|Without a heart, it couldn't even have walked there the first time!
@ahd
g|angry|兔子騙了兩次。大家卻笑驢子。|The hare lied twice. And it's the donkey they laugh at.
a|sad|嗯。故事常常這樣。|Mm. Stories often do that.
g|idle|相信別人不是錯。騙人的那個才要罰。|Trusting someone isn't wrong. It's the liar who should be punished.
a|idle|那猴子呢？牠也騙了鯊魚。|What about the monkey? He lied to the shark.
g|headache|……猴子騙人，是為了回家。兔子騙人，是為了吃的。|…The monkey lied to get home. The hare lied for its dinner.
g|idle|所以要先問為什麼，再問有沒有騙。|So ask why first. Then ask whether it was a lie.
a|happy|這個順序好。|I like that order.
g|happy|你學兔子說話的時候，聲音變了。我差一點就相信牠。|Your voice changed when you did the hare. I very nearly believed it.
@vellamo
g|surprised|都要結束了，居然又開了一個新故事？！|It's nearly over, and he starts a whole new story?!
a|nervous|太長了嗎？|Is it too long?
g|happy|不會！壞人在下面等，主角坐在樹上慢慢說！氣死牠！|No! The villain's stuck down there, and our hero just sits and takes his time! It must be driving him mad!
g|idle|別人這時候都在逃命。牠敢坐下來說故事，膽子好大。|Anyone else would be running for their life. It takes nerve to sit down and tell a story.
a|idle|故事還沒說完，就不用下去了。|As long as he's still talking, he doesn't have to come down.
g|happy|你也是啊！你的故事還沒說完，我們就不用走了！|You're the same! As long as you're still talking, we don't have to leave!
a|surprised|……我又沒有關門。|…I haven't locked the door.
g|happy|沒有關才厲害啊！|That's what's so impressive!
@mizan
g|idle|一個故事裡面有另一個。像盒子裡的盒子。|One story inside another. Like a box in a box.
a|happy|裡面那個比較小。|The inside one's smaller.
g|sad|比較小，可是比較重。驢子在最裡面。|Smaller, but heavier. The donkey's right at the bottom.
a|sad|嗯。|Mm.
g|idle|我想到一個笑話。驢子為什麼找不到心？|I've thought of a joke. Why couldn't they find the donkey's heart?
a|surprised|……為什麼？|…Why?
g|happy|因為牠太不小心了。|Because its heart wasn't in it.
a|happy|（把臉轉過去，肩膀在抖）|(turning away, shoulders shaking)
@chandani
g|angry|驢子才不笨！！|Donkeys are NOT stupid!!
a|nervous|是猴子說的。我沒有說。|The monkey said it. I didn't.
g|angry|驢子被嚇過的地方，絕對不會再去！怎麼拉都不去！小黑就是這樣！|If a donkey's been scared somewhere, it won't ever go back! You can pull and pull! Blackie's just like that!
a|idle|那牠為什麼又去了一次？|Then why did this one go again?
g|sad|……一定是兔子騙牠，說有朋友在等牠。|…The hare must have told it there was a friend waiting.
a|sad|……那牠第二次去，是去找朋友的。|…So the second time, it went to see its friend.
g|sad|嗯。牠是最好的驢子。|Mm. It was the best donkey ever.
g|angry|猴子要道歉！|That monkey should say sorry!
@shirin
g|idle|來第二次的客人，我們叫熟客。|When a customer comes back, we call them a regular.
a|idle|聽起來是好事。|That sounds like a good thing.
g|nervous|對櫃檯是好事。對客人就不一定了。|It is for the bank. It isn't always for the customer.
g|idle|有個賣瓜的，被同一個人騙了兩次錢。第三次他又要來簽字。|There was a melon seller who'd been cheated twice by the same man. He came in to sign with him a third time.
a|nervous|你有攔住他嗎？|Did you stop him?
g|nervous|我說印章壞了，今天不能辦。|I told them the seal was broken, and we couldn't do it that day.
a|happy|那印章什麼時候修好的？|And when did it get mended?
g|happy|那個騙子一出門就好了！|The moment that crook was out of the door!

# end jellyfish
s|underwater
a|idle|在日本的說法裡，前面全錯了。沒有鱷魚，病的是海底龍宮的王后。|In Japan they say that's all wrong. There's no crocodile. It's a queen under the sea who's ill.
a|idle|大夫說：「要吃猴子的肝才會好。」國王就派水母去騙一隻來。|"Only a monkey's liver will cure her," said the doctor. So the king sent a jellyfish to trick one.
a|idle|那時候的水母有骨頭，也有硬硬的殼。|In those days the jellyfish had bones, and a good hard shell.
a|idle|牠揹著猴子過海。半路上，牠覺得猴子好可憐，就說了出來。|He carried a monkey out to sea on his back. Halfway there, he felt sorry for him, and told him everything.
s|shoreline|ocean
a|idle|猴子說：「我的肝掛在松樹上曬。你載我回去拿。」|"I left my liver drying on a pine tree," said the monkey. "Take me back, and I'll get it."
a|idle|一靠岸，猴子就爬到樹上，不下來了。水母只好自己回去。|As soon as they landed, he went up the tree and stayed there. The jellyfish had to go home alone.
s|underwater-dusk
a|idle|國王氣壞了，叫人打牠，打到牠一根骨頭都沒有。|The king was furious. He had him beaten until there wasn't a bone left in him.
a|sad|所以到現在，水母還是軟軟的，在海裡漂來漂去。|And that's why jellyfish are soft to this day, drifting about in the sea.
@after
a|sad|水母會被打，是因為牠把實話說了出來。|The jellyfish was beaten because he'd told the truth.
a|sad|大家都在想王后的病。會覺得猴子可憐的，只有牠一個。|Everyone was thinking about the queen. He was the only one who felt sorry for the monkey.
a|idle|如果是我寫，猴子每年會到海邊來一次，丟一顆果子給牠。|If I were writing it, the monkey would come down to the sea once a year, and throw him some fruit.
@nadir
g|happy|水母真的沒有骨頭！身體裡幾乎都是水！|Jellyfish really don't have bones! They're nearly all water!
a|idle|所以這個故事說得通？|So the story works?
g|happy|牠們本來就沒有！而且很方便，大浪打過來也不會斷！|They never had any! And it's handy, because big waves can't break them!
a|idle|那國王等於沒有罰到牠。|Then the king didn't really punish him.
g|idle|嗯。……可是被打的時候，還是會痛吧。|Mm. …But it would still hurt, being beaten.
a|sad|會的。|It would.
g|sad|那我剛剛不應該說很方便。|Then I shouldn't have said it was handy.
a|sad|沒關係。牠聽到不會斷，會高興的。|It's all right. I think he'd be glad to hear that waves can't break him.
@ahd
g|angry|牠說了實話，結果被打的是牠。|He told the truth, and he's the one who got beaten.
a|idle|可是牠也沒有做完國王交代的事。|He didn't do what the king had asked him to, though.
g|headache|對。答應了就要做到。……可是這件事，本來就不應該答應。|No. If you agree to a thing, you should do it. …But he should never have agreed to this.
a|idle|所以牠錯了嗎？|So was he wrong?
g|idle|錯在太早點頭。說出來那一句，沒有錯。|He was wrong to say yes so quickly. He wasn't wrong to tell.
g|sad|王后的病，後來呢？|What happened to the queen?
a|sad|書上沒有寫。|The book doesn't say.
g|idle|那要找別的藥。不可以再派一個人去騙。|Then they need another medicine. They mustn't send somebody else to lie for them.
@vellamo
g|surprised|等一下，最後被罰的是水母？！|Hold on, it's the jellyfish who gets punished?!
g|angry|全部的人裡面，就牠心最好！骨頭還沒了！扣五分！|He's the kindest one in the whole story! And he loses his bones! Five points off!
a|idle|這個故事，本來就是要說水母為什麼是軟的。|The point of it is to explain why jellyfish are soft.
g|idle|那可以這樣寫：「牠的心太軟了，後來就全身都軟了。」|Then write it like this: "He was so soft-hearted that the rest of him went soft as well."
a|surprised|……比原來的好。|…That's better than the original.
g|happy|拿去用！不收錢！|It's yours! No charge!
g|sad|我在船上看過一大群，晚上會發光。那時候只覺得好漂亮。|I saw a whole crowd of them from a ship once, glowing in the dark. All I thought was how pretty they were.
a|sad|現在也還是很漂亮。|They still are.
@mizan
g|happy|我喜歡水母現在的樣子。圓圓的，一開一合。|I like the way jellyfish look now. Round, and opening and closing.
a|sad|牠是被打成這樣的。|He was beaten into that shape.
g|idle|嗯。我知道。我還是喜歡。|Mm. I know. I still like it.
a|idle|你會怎麼畫牠？|How would you draw him?
g|idle|不畫線。線像骨頭。用水，再加一點點顏色。|No lines. Lines are like bones. Just water, and a very little colour.
g|happy|畫好以後對著光，後面有什麼都看得到。|Then you hold it up to the light, and you can see whatever's behind it.
a|happy|所以牠藏不住話。|That's why he can't keep a secret.
g|happy|嗯。有骨頭的時候就這樣了。|Mm. He was like that when he had bones, too.
@chandani
g|sad|牠好心告訴猴子，還被打……|He was being kind, and he got beaten for it…
g|angry|國王要治病，自己去說啊！為什麼叫別人去騙！|If the king wants a cure, he should go and ask! Why send somebody else to tell lies?!
a|sad|嗯。國王一直坐在龍宮裡。|Mm. The king just sat in his palace.
g|nervous|猴子有沒有跟水母說謝謝？|Did the monkey say thank you to the jellyfish?
a|sad|書上沒有寫。|The book doesn't say.
g|happy|那我幫牠說！（對著窗外大喊）水母！謝謝你！|I'll do it for him, then! (shouting out of the window) Jellyfish! Thank you!
a|happy|這裡離海好遠。|We're a long way from the sea.
g|happy|沒關係！我會叫河水帶過去！|That's all right! I'll ask the river to take it!
@shirin
g|idle|這個故事最有問題的是大夫。|The real problem in this story is the doctor.
a|surprised|大夫？|The doctor?
g|idle|要拿別人的命去換的東西，根本不可以寫在藥單上。|If it costs somebody else's life, you can't put it on a prescription.
g|angry|結果被罰的是跑腿的！每次都是跑腿的！|And who gets punished? The errand boy! It's always the errand boy!
a|idle|你也幫人跑過腿？|Have you run errands like that?
g|sad|第一年，老闆叫我去收賬。那家人的米缸是空的。|In my first year, my boss sent me to collect a debt. There was nothing in their rice jar.
a|sad|你怎麼回去說的？|What did you tell him?
g|nervous|我說沒有人在家。……你不可以寫下來喔！|I said nobody was in. …Don't you dare write that down!
`
});
