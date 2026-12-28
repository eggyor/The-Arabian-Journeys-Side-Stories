/* 〈傑克與魔豆〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js */
TEA.stories.push({
  id: 'jack-beanstalk',
  title: '傑克與魔豆|Jack and the Beanstalk',
  blurb: '傑克三次爬到雲上，三次帶走巨人的寶物。每一次，廚房裡都還有另外一個人。|Three times Jack climbs above the clouds, and three times he takes the giant\'s treasure. Each time, there\'s somebody else in the kitchen.',
  region: 'europe', place: '英國|England',
  origin: '英國的故事。一七三四年就有人把它印在書裡，不過那是一個開玩笑的版本。一八○七年出了一本給小孩看的書，叫《傑克與豆莖》，大家熟悉的樣子差不多就在那裡了。|An English tale. It was in print by 1734, though only as a comic version. In 1807 came a children\'s book, The History of Jack and the Bean-Stalk, and most of the story we know is already there.',
  history: '一八○七年的書加了一位仙女，說巨人殺了傑克的父親，所以傑克沒有做錯。一八九○年，雅各布斯寫下他小時候在澳洲聽到的版本，裡面沒有仙女，也沒有理由。現在最常印的是這一種。有研究推測，「男孩偷走巨人寶物」這類故事，可能已經有五千年。|The 1807 book has a fairy who says the giant killed Jack\'s father, so Jack did nothing wrong. In 1890 Joseph Jacobs wrote down the version he\'d heard as a boy in Australia, with no fairy and no excuse. That\'s the one most often printed now. One study suggests that tales of a boy who steals a giant\'s treasure may be five thousand years old.',
  parts: ['五顆豆子', '雲上的早餐', '會下金蛋的雞', '洗衣服的鍋子', '斧頭'],
  endings: [
    { id: 'no-reason', title: '沒有理由|No Excuse', hint: '最常見的說法：傑克後來過得很好。|The one most people know: Jack does very well for himself.', source: '一八九○年雅各布斯的《英國童話》|Joseph Jacobs\'s English Fairy Tales, 1890' },
    { id: 'fairy', title: '仙女說的|What the Fairy Said', hint: '更早的書：雲上面還有一個人在等傑克。|From an earlier book: somebody else was waiting above the clouds.', source: '一八○七年的《傑克與豆莖》|The History of Jack and the Bean-Stalk, 1807' },
    { id: 'fourth', title: '第四次|The Fourth Time', hint: 'Ariadne 自己寫的：傑克又爬上去了一次。|Ariadne\'s own: Jack climbs up once more.', source: 'Ariadne 的頁邊註|Ariadne\'s marginalia' }
  ],
  script: `
# open
a|idle|今天說一個男孩爬到雲上，偷了巨人三樣東西。|Today a boy climbs up above the clouds, and steals three things from a giant.
a|idle|不過我想請你們多看一個人。她是巨人的太太。|But there's somebody else I'd like you to watch. She's the giant's wife.
@nadir
g|happy|巨人！有多大？！|A giant! How big?!
a|idle|書上沒有寫。|The book doesn't say.
g|happy|那我要從他吃多少開始算！|Then I'll work it out from how much he eats!
@ahd
g|idle|爬到雲上。用什麼爬？|Above the clouds. What does he climb?
a|idle|豆子長出來的莖。|A beanstalk.
g|nervous|……沒有樓梯嗎？|…Aren't there any stairs?
@vellamo
g|happy|偷巨人的東西！我喜歡有膽子的！|He steals from a giant! I like someone with nerve!
g|idle|不過你為什麼特別說他太太？裡面一定有事。|But why bring up the wife? There's more to this, isn't there.
@mizan
g|happy|爬到雲上，就可以看到雲的背面。|If he's above the clouds, he can see the other side of them.
a|happy|傑克好像沒有看。|I don't think Jack looked.
g|sad|好可惜。|What a pity.
@chandani
g|surprised|豆子？！跟我們家的豆子一樣的名字！|Bean?! That's my donkey's name!
a|happy|這次真的是豆子。吃的那種。|These are real beans. The sort you eat.
g|happy|好！那我不會搞混！|All right! Then I shan't mix them up!
@shirin
g|happy|巨人的太太！她怎麼會嫁給他的？！|A giant's wife! How did she come to marry him?!
a|nervous|書上沒有寫。|The book doesn't say.
g|angry|每次都不寫！|They never do!

# recap
a|idle|前面你還記得吧。我說快一點。|You remember the first part, I think. I'll be quick.
s|sky
a|idle|傑克用一頭牛換了五顆豆子。一夜之間，豆莖長到了雲上。|Jack swapped a cow for five beans. Overnight, a beanstalk grew up into the clouds.
a|idle|雲上住著會吃小孩的巨人。他太太給傑克早餐，還把他藏起來。|A giant who ate children lived up there. His wife gave Jack breakfast, and hid him.
a|idle|傑克第一次拿走一袋金子，第二次抱走會下金蛋的雞。|The first time, Jack took a bag of gold. The second time, it was a hen that laid golden eggs.
a|idle|第三次他躲著巨人的太太，自己溜進去，拿走了會唱歌的豎琴。|The third time he kept out of her sight, slipped in, and took a harp that could sing.
a|idle|巨人追了下來。傑克砍斷豆莖，巨人就摔死了。|The giant came down after him. Jack cut through the beanstalk, and the giant fell to his death.
@nadir
g|happy|我種了五顆豆子！最高的那一棵，已經到我的膝蓋了！|I planted five beans! The tallest is up to my knee!
g|idle|到雲上還要一陣子。你先說。|It'll be a while before it reaches the clouds. You go on.
@ahd
g|idle|那頓早餐，我想了幾天。|I've been thinking about that breakfast.
g|headache|還沒有想通。說吧。|I haven't worked it out yet. Go on.
@vellamo
g|happy|我現在看到廚房，都會多看一眼誰在煮飯！|Now, whenever I pass a kitchen, I look to see who's cooking!
g|happy|都是你害的！快說！|It's all your fault! Go on!
@mizan
g|idle|我畫了那根豆莖。紙不夠長，接了三張。|I drew the beanstalk. The paper wasn't long enough, so I joined up three sheets.
g|happy|上面那張還是空的。說吧。|The top one's still empty. Go on.
@chandani
g|happy|我回去告訴豆子，有人用五顆豆子換一頭牛！|I told Bean that somebody gave five beans for a cow!
g|nervous|牠好像在想自己值多少。你快說！|I think she's wondering what she's worth. Go on!
@shirin
g|idle|我問過我們錢莊，雞可不可以拿來抵押。|I asked at the bank whether we'd take a hen as security.
g|happy|主管說要先看牠下蛋。好，你說！|My boss said he'd have to watch it lay first. Right, go on!

# 1
s|farmland
a|idle|傑克跟媽媽兩個人住。家裡只有一頭牛，後來牛也沒有奶了。|Jack lived alone with his mother. All they had was one cow, and one day she stopped giving milk.
a|idle|媽媽叫他把牛牽去市場賣掉。|His mother sent him to market to sell her.
a|idle|路上有個老人說：「我用五顆豆子換。一個晚上就會長到天上。」|"I'll give you five beans for her," said an old man on the road. "They'll grow up to the sky overnight."
a|happy|傑克就換了，高高興興地回家。|So Jack swapped, and went home very pleased with himself.
a|angry|媽媽氣壞了。她把豆子丟到窗外，叫他不准吃晚飯。|His mother was furious. She threw the beans out of the window, and sent him to bed with no supper.
a|surprised|第二天早上，房間裡好暗。窗外有一根好大的豆莖，長到雲裡。|Next morning his room was dark. Outside stood a huge beanstalk, going right up into the clouds.
@nadir
g|surprised|一個晚上？！那它要喝掉多少水？！旁邊的井一定乾了！|Overnight?! How much water did it drink?! The well must have gone dry!
g|happy|如果把耳朵貼在上面，應該聽得到它在長！|If you put your ear against it, I bet you could hear it growing!
@ahd
g|idle|老人說會長到天上，就真的長到天上。|The old man said they'd grow up to the sky, and they did.
g|headache|他沒有騙人。可是媽媽也沒有生錯氣。|He told the truth. But the mother wasn't wrong to be angry.
@vellamo
g|angry|一頭牛換五顆豆子！我的學徒這樣做，我會跳起來！|A cow for five beans! If my apprentice did that, I'd hit the ceiling!
a|happy|可是是真的魔豆。|But they really were magic.
g|nervous|……那要看後來賺多少。先記著。|…Then it depends how much he makes. I'll put it on the slate.
@mizan
g|happy|窗戶變成綠色的了。|His window's gone green.
g|idle|醒來的時候，房間裡應該都是葉子的影子。|There'd have been leaf shadows all over the room when he woke up.
@chandani
g|sad|那頭牛呢？！牛被牽去哪裡了？！|What about the cow?! Where did they take her?!
a|surprised|老人牽走了。後來就沒有再說到牠。|The old man led her away. The story never mentions her again.
g|sad|……希望那邊的草好吃。|…I hope the grass is nice there.
@shirin
g|angry|沒有收據，沒有證人，牛就這樣給人家了？！|No receipt, no witness, and he just hands over the cow?!
g|idle|……我們錢莊也有客人這樣。都說那個人看起來很老實。|…We get customers like that, too. They always say he had an honest face.

# 2
s|sky|wind
a|idle|傑克一直爬，爬到雲上。那裡有一條路，還有一間好大的房子。|Jack climbed and climbed, up above the clouds. There was a road there, and a great big house.
a|idle|門口站著一個好高大的女人。傑克說：「可以給我一點早餐嗎？」|A great tall woman stood at the door. "Could you give me some breakfast?" asked Jack.
a|nervous|她說：「快走吧。我先生最喜歡吃的，就是小男孩。」|"You'd better go," she said. "There's nothing my husband likes better than little boys."
s|inn-dining-hall
a|idle|可是她還是讓他進來，給了他麵包、乳酪和牛奶。|But she let him in all the same, and gave him bread and cheese and milk.
a|surprised|地板開始震動。巨人回來了。她趕快把傑克藏進爐子裡。|The floor began to shake. The giant was home. Quickly she hid Jack in the oven.
a|idle|巨人說：「有人的味道！」她說：「你在做夢吧。快去洗臉。」|"I smell a boy!" said the giant. "You're dreaming," she said. "Go and wash your face."
a|idle|巨人吃飽，數著金子睡著了。傑克拿了一袋，爬回家。|The giant ate, and fell asleep counting his gold. Jack took a bag of it, and climbed down home.
a|sad|我每次都停在那盤早餐。她明明知道會有危險。|I always stop at that breakfast. She knew how dangerous it was.
@nadir
g|happy|（在紙上算）他早餐吃三頭牛，那他大概有……五層樓高！|(scribbling sums) Suppose he has three oxen for breakfast. Then he's about… five floors high!
g|nervous|……那骨頭會撐不住。難怪他吃飽就要睡覺。|…His bones would never hold him up. No wonder he has a nap after meals.
@ahd
g|angry|她給他吃的，還把他藏起來。他拿了她家的東西。|She fed him, and hid him. And he took things from her house.
a|sad|嗯。|Mm.
g|headache|……可是那個巨人吃小孩。|…But that giant eats children.
@vellamo
g|happy|「你在做夢吧，快去洗臉」！太厲害了！|"You're dreaming, go and wash your face"! She's brilliant!
g|idle|這句話她說得好順。以前一定也藏過別人。|It comes out so easily. I bet she's hidden people before.
@mizan
g|happy|他坐在巨人的椅子上，腳應該碰不到地。|If he sat on a giant's chair, his feet wouldn't touch the floor.
g|idle|牛奶也不是一杯。是一個池塘。|And that's not a cup of milk. It's a pond.
@chandani
g|happy|這個太太好好！她自己也會怕，還是給他吃飯！|She's so nice! She's scared, too, and she still feeds him!
g|angry|傑克！你有沒有說謝謝！|Jack! Did you say thank you?!
a|sad|……書上沒有寫。|…The book doesn't say.
@shirin
g|surprised|她先生吃小男孩？！她還每天幫他煮飯？！|Her husband eats little boys?! And she cooks for him every day?!
g|sad|那麼大的房子，沒有鄰居，也沒有人可以說話……|Such a big house, and no neighbours, and nobody to talk to…

# 3
s|sky|wind
a|idle|金子用完了，傑克又爬上去。太太站在門口，認出了他。|When the gold ran out, Jack climbed up again. She was standing at the door, and she knew him.
a|idle|她說：「你上次來的那天，我先生丟了一袋金子。」|"The day you came," she said, "my husband lost a bag of gold."
a|idle|傑克說：「這件事我知道一點。可是我太餓了，說不出來。」|"I could tell you something about that," said Jack. "But I'm too hungry to talk."
a|idle|她太想知道了，又讓他進來，又給他吃的。|She did so want to know. She let him in again, and fed him again.
s|inn-dining-hall
a|idle|巨人回來，傑克又躲進爐子裡。巨人叫人把雞抱來。|The giant came home, and into the oven went Jack. The giant called for his hen.
a|happy|他說：「下蛋。」那隻雞就下了一顆金蛋。|"Lay," he said. And the hen laid a golden egg.
a|idle|巨人睡著了，傑克抱起雞就跑。雞叫了一聲，巨人醒了。|The giant fell asleep, and Jack grabbed the hen and ran. She clucked, and the giant woke up.
a|sad|他問：「你把我的雞怎麼了？」如果是我寫，會寫太太怎麼回答。|"Wife, what have you done with my hen?" he said. If I were writing it, I'd say what she answered.
@nadir
g|nervous|金子比蛋重好多！那隻雞走路一定會往後倒！|Gold's so much heavier than egg! That hen must tip over backwards when she walks!
g|happy|牠平常都吃什麼？！我想看牠的飼料！|What do they feed her?! I'd like to see it!
@ahd
g|idle|金子不見了，雞也不見了。巨人第一個問的是她。|The gold goes, and then the hen goes. And she's the one he asks.
g|angry|傑克在跑的時候，有沒有想到這個？|Did Jack think of that while he was running?
a|sad|書上沒有寫。|The book doesn't say.
@vellamo
g|happy|「我太餓了，說不出來」！這個騙子有天分！|"I'm too hungry to talk"! That boy's a born swindler!
g|sad|可是她是真的想聽。……這裡我笑不出來。|But she really did want to hear. …I can't laugh at that part.
@mizan
g|idle|金蛋不會孵出小雞。|A golden egg won't hatch.
g|sad|好漂亮，可是裡面沒有人。|It's lovely. But there's nobody in there.
@chandani
g|surprised|雞被抱走了？！牠有沒有嚇到？！|He took the hen?! Was she frightened?!
a|nervous|牠叫了一聲。|She clucked.
g|sad|那就是有嚇到！傑克你抱好一點啊！|Then she was! Jack, hold her properly!
@shirin
g|happy|一天一顆金蛋！一年就是三百六十五顆！|One golden egg a day! That's three hundred and sixty-five a year!
g|nervous|……對不起。我的手自己在算。|…Sorry. My hands do that by themselves.
a|happy|沒關係。|It's all right.

# 4
s|sky|wind
a|idle|有了那隻雞，傑克已經什麼都不缺了。可是他還想再去。|Now he had the hen, Jack wanted for nothing. But he still wanted to go back.
a|idle|這一次，他沒有去敲門。他等太太出門打水，自己溜了進去。|This time he didn't knock. He waited till she went out for water, and slipped in by himself.
s|inn-dining-hall
a|idle|他躲進洗衣服的大鍋子裡。巨人回來說：「有人的味道！」|He hid in the big pot where she boiled the washing. The giant came in. "I smell a boy!" he said.
a|idle|太太說：「如果是偷金子的那個，一定躲在爐子裡。」|"If it's the one who stole your gold," said his wife, "he'll be in the oven."
a|surprised|他們打開爐子，裡面是空的。|They opened the oven. It was empty.
a|idle|巨人吃飽，叫人拿來一把金色的豎琴，對它說：「唱歌。」|The giant ate, and called for a golden harp. "Sing," he told it.
a|idle|琴聲好美，巨人睡著了。傑克抱起豎琴就跑。|It sang beautifully, and the giant fell asleep. Jack grabbed the harp and ran.
@nadir
g|idle|她猜爐子，因為前兩次都是爐子。|She said the oven because it was the oven both times before.
g|happy|傑克換地方了！他知道她會記得！|So Jack changed places! He knew she'd remember!
@ahd
g|idle|這一次他不敢見她。|He didn't dare face her this time.
a|surprised|你覺得他是不敢？|You think he didn't dare?
g|idle|覺得自己沒有錯的人，會敲門。|If you think you've done nothing wrong, you knock.
@vellamo
g|surprised|等一下！她這次幫巨人找他了！|Wait! This time she's helping the giant look for him!
g|sad|……也對。被騙兩次，第三次誰還會幫你。|…Well, yes. He'd tricked her twice. Who'd help you a third time?
@mizan
g|idle|爐子打開，裡面是空的。|They open the oven, and it's empty.
g|idle|早餐的時候，那裡面本來有一個人。她應該看了好一會兒。|There used to be somebody in there, at breakfast time. I think she looked for quite a while.
@chandani
g|nervous|洗衣服的鍋子？！那裡面有沒有熱水？！|The washing pot?! Was there hot water in it?!
a|happy|沒有。那天沒有洗衣服。|No. It wasn't washing day.
g|happy|呼！嚇死我了！|Phew! You had me worried!
@shirin
g|angry|有雞了還不夠？！他是要開店嗎！|Isn't the hen enough?! Is he opening a shop?!
g|idle|這種客人我見過。第三次來的時候，都不跟我打招呼。|I've met customers like that. By the third visit, they don't say hello.

# 5
s|sky|wind
a|surprised|豎琴忽然大叫：「主人！主人！」|All at once the harp called out, "Master! Master!"
a|idle|巨人醒了，追了出來。傑克拚命跑，抓住豆莖往下爬。|The giant woke, and came after him. Jack ran for his life, and climbed down the beanstalk.
a|nervous|整根豆莖都在晃。巨人也爬下來了。|The whole beanstalk was shaking. The giant was climbing down, too.
s|farmland
a|idle|傑克大喊：「媽媽！拿斧頭來！」|"Mother!" shouted Jack. "Bring me an axe!"
a|surprised|媽媽跑出來，看到雲裡伸出兩條好大的腿，嚇得不敢動。|His mother ran out. Two enormous legs were coming through the clouds, and she stood there frozen.
a|idle|傑克跳到地上，砍了兩下，豆莖就斷了。|Jack jumped down, and with two blows he cut the beanstalk through.
b|off
a|idle|巨人摔了下來，死了。豆莖也跟著倒了。|The giant came crashing down, and died. The beanstalk fell after him.
a|sad|我總會抬頭看。上面還有一個人。|I always look up. There's still somebody up there.
@nadir
g|nervous|那麼重的人，從雲上掉下來，地上會有一個大洞。|Somebody that heavy, falling from the clouds. There'd be an enormous hole.
g|idle|下雨以後會變成湖。過幾年就沒有人知道為什麼有湖了。|The rain would turn it into a lake. In a few years, nobody'd know why there was a lake there.
@ahd
g|idle|豆莖斷了，她就下不來了。|With the beanstalk gone, she can't get down.
a|surprised|……你也在看上面。|…You're looking up there, too.
g|idle|你一開始就叫我看她。|You asked me to watch her.
@vellamo
g|happy|兩條腿從雲裡伸下來！這一幕好！媽媽的反應也好！|Two legs coming down through the clouds! What a scene! And his mother's face!
g|idle|豎琴也很重要。它想回家。沒有人問過它。|The harp matters, too. It wanted to go home. Nobody'd asked it.
@mizan
g|idle|往上長的線，倒下來就變成一條路了。|A line that went up. When it falls, it's a road.
g|sad|可是這條路，她走不到。|But she can't get to that road.
@chandani
g|happy|巨人不會再吃小孩了！|He won't eat any more children!
g|sad|……可是那個太太要自己吃早餐了。|…But his wife has to have breakfast all by herself now.
@shirin
g|surprised|她在上面，先生在下面，樓梯沒有了？！|She's up there, and her husband's down here, and there's no way down?!
g|sad|……沒有人會去告訴她。|…And nobody'll go and tell her.

# fork
a|idle|到這裡，大家說的都差不多。|Up to here, most people tell it much the same way.
a|idle|不一樣的是後來怎麼說傑克。有人給他一個理由，有人沒有。|What changes is what they say about Jack. Some give him an excuse, and some don't.
a|nervous|還有一個，是我自己寫的。今天說哪一種呢？|And there's one I wrote myself. Which shall I tell today?

# end no-reason
s|farmland
a|idle|傑克把豎琴拿給媽媽看。|Jack showed the harp to his mother.
s|palace-court
a|idle|他們讓人來聽豎琴唱歌，又賣金蛋，變得好有錢。|People came to hear the harp, and they sold the golden eggs, and they grew very rich.
a|happy|傑克娶了一位公主，從此過著幸福快樂的日子。|Jack married a princess, and they all lived happily ever after.
a|idle|故事就這樣結束了。沒有人問那些東西是哪裡來的。|And that's the end. Nobody asked where it had all come from.
a|idle|寫下這個版本的人，叫雅各布斯。這是他小時候在澳洲聽來的。|The man who wrote this one down was called Jacobs. He'd heard it as a boy in Australia.
a|idle|那時候別的書都幫傑克找了理由。他小時候聽到的沒有。|Other books at the time gave Jack an excuse. The one he'd heard as a child had none.
@after
a|idle|我喜歡他沒有加理由。這樣我們才會自己想。|I like it that he didn't add one. It leaves us to think for ourselves.
a|sad|可是巨人的太太，在鍋子旁邊以後，就沒有再出現了。|But after that last time in the kitchen, the giant's wife is never mentioned again.
a|sad|傑克有了公主，有了豎琴，還有金蛋。沒有一句話說到那頓早餐。|Jack had his princess, and the harp, and the golden eggs. There's not one word about that breakfast.
@nadir
g|idle|所以傑克做對了三件事：爬得快，躲得好，斧頭借得到。|So Jack got three things right. He climbed fast, he hid well, and he had an axe handy.
a|happy|沒有一件是好人才會的。|You don't have to be good to do any of those.
g|surprised|啊！真的！|Oh! That's true!
g|idle|那意思就是，好運氣不會先看你乖不乖。|So the story's saying that good luck doesn't check whether you've been good.
a|surprised|……我可以寫下來嗎？|…May I write that down?
g|happy|可以！也要寫那隻雞的飼料！|Yes! Put in what the hen ate, too!
@ahd
g|headache|他沒有理由，可是過得很好。|He's got no excuse, and he does very well.
a|idle|你不喜歡？|You don't like it?
g|idle|不喜歡。可是比較像真的。|No. But it's more like real life.
g|headache|巨人吃小孩，應該要有人去擋。傑克也不是為了這個去的。|Somebody ought to stop a giant who eats children. But that isn't why Jack went.
a|sad|嗯。他是去拿東西的。|Mm. He went to get things.
g|idle|做的事剛好是好的，跟想做好事，不一樣。|Doing something that turns out good isn't the same as meaning to do good.
g|happy|你說的時候，沒有幫他說好話。這樣很好。|You didn't make excuses for him when you told it. I liked that.
@vellamo
g|happy|好敢寫！主角是小偷，還娶到公主！|That takes nerve! The hero's a thief, and he gets the princess!
a|happy|幾分？|How many points?
g|idle|誠實加十分。公主扣五分，她是最後一句才跑出來的。|Ten for honesty. Minus five for the princess. She only turns up in the last line.
a|happy|她連名字都沒有。|She hasn't even got a name.
g|happy|我在港口也聽過這種。說自己怎麼發財的，講到一半都會跳過一段。|I hear these at the harbour. Men telling you how they got rich. They always skip a bit in the middle.
a|idle|跳過哪一段？|Which bit?
g|sad|誰請他們吃過飯。|Who gave them their dinner.
@mizan
g|idle|豎琴、金蛋、公主。都是亮的。|The harp, the eggs, the princess. They're all shiny.
a|idle|嗯。|Mm.
g|idle|早餐不亮。所以沒有畫進去。|Breakfast isn't shiny. So it's been left out.
a|sad|……你要畫嗎？|…Will you draw it?
g|happy|畫好了。麵包在這裡。乳酪在這裡。盤子比人還大。|I have. Here's the bread. Here's the cheese. The plate's bigger than he is.
g|sad|她我只畫了手。我不知道她長什麼樣子。|I only drew her hands. I don't know what she looks like.
@chandani
g|angry|他沒有回去說謝謝？！|He never went back to say thank you?!
a|sad|沒有。|No.
g|angry|也沒有說對不起？！|Or sorry?!
a|sad|書上都沒有。|The book doesn't have either of them.
g|sad|娶到公主也沒有用！那個太太一定還在想，他有沒有吃飽！|It's no good marrying a princess! I bet the giant's wife's still wondering if he got enough to eat!
g|happy|我跟你說！我每次吃完你的餅，都有說謝謝！|You know what? I always say thank you when I've had your bread!
a|happy|嗯。每次都有。|Mm. You do. Every time.
@shirin
g|happy|有公主！長得好看嗎？！|There's a princess! Is she pretty?!
a|nervous|只寫了一句。|She only gets one line.
g|angry|一句？！太小氣了！|One line?! How mean!
g|idle|而且她有沒有問，他的錢是哪裡來的？我們開戶都要問。|And did she ask where his money came from? We have to, when someone opens an account.
a|happy|傑克會怎麼寫？|What would Jack put?
g|happy|「早餐時間，朋友送的。」|"From a friend, at breakfast."
g|angry|退件！我會把他退件！|Rejected! I'd send him straight back!

# end fairy
s|sky
a|idle|在更早的書裡，傑克第一次爬到雲上，就遇到一個老婆婆。|In an earlier book, the first time Jack gets above the clouds, he meets an old woman.
a|idle|她說：「我是仙女。你知道你父親是怎麼死的嗎？」|"I'm a fairy," she said. "Do you know how your father died?"
a|nervous|她又說：「是那個巨人殺了他，搶走你們家的東西。」|"That giant killed him," she went on, "and took everything your family had."
a|idle|她說豆子也是她安排的，要傑克上來處罰巨人。|She said the beans were her doing, too. She wanted Jack to come up and punish the giant.
a|idle|所以在這本書裡，傑克不是小偷。他是去拿回自己家的東西。|So in this book, Jack isn't a thief. He's taking back what belonged to his family.
s|farmland
a|idle|巨人死了以後，仙女來了，把這些事全部告訴傑克的媽媽。|When the giant was dead, the fairy came, and told Jack's mother the whole story.
a|happy|傑克答應以後會乖乖聽話，母子兩個人過得很好。|Jack promised to be a good son from then on, and the two of them lived happily.
@after
a|idle|大家聽了都鬆一口氣。原來巨人是壞人，傑克沒有做錯。|Everybody's relieved to hear it. The giant was wicked all along, and Jack did nothing wrong.
a|sad|可是巨人的太太不知道這件事。也沒有人去問她知不知道。|But the giant's wife isn't told. And nobody asks what she knew.
a|sad|另一本書寫，她看到先生摔下去，急著下樓，踩到裙子，也摔死了。|In another book, she sees her husband fall. She runs downstairs, trips on her dress, and dies as well.
a|sad|傑克只說了一句，她對我很好。|All Jack says is that she'd been kind to him.
@nadir
g|idle|這件事只有仙女一個人說。|Only the fairy says so.
a|idle|嗯。|Mm.
g|happy|那還不能算證明！至少要有兩個人看到！|Then it isn't proved yet! You need at least two people who saw it!
g|idle|而且豆子是她給的，叫他上去的也是她。她不能當證人。|And she's the one with the beans, and she's the one who sent him up. She can't be the witness.
a|surprised|我說了那麼多次，都沒有想到要問她。|I've told it so many times, and I never thought to question her.
g|happy|有沒有別人可以問？……巨人的太太！|Is there anyone else to ask? …The giant's wife!
a|sad|嗯。那時候已經來不及了。|Mm. It was too late by then.
@ahd
g|idle|拿回自己家的東西，這個我可以接受。|Taking back what was yours. I can accept that.
a|idle|那早餐呢？|What about the breakfast?
g|headache|……|…
g|idle|東西是巨人搶的，不是她搶的。她給他的麵包，是真的給他的。|The giant took those things. She didn't. And the bread she gave him was really hers to give.
a|sad|所以還是欠她。|So he still owes her.
g|idle|欠。有理由，也還是欠。|He does. A good reason doesn't change that.
g|happy|這樣我就想通了。|There. Now I've worked it out.
@vellamo
g|angry|又來了！寫到一半怕主角不夠好，就叫仙女出來說明！|Not again! They get worried the hero isn't nice enough, so out comes a fairy to explain!
a|happy|扣分？|Points off?
g|angry|扣十分！她還說豆子也是她安排的！那傑克自己做了什麼！|Ten! And she says the beans were her idea! So what did Jack do?!
g|idle|不過我懂寫書的人。那是給小孩看的，他怕小孩學壞。|I do see why, though. It's for children. The author was afraid they'd copy him.
a|idle|你小時候聽到這裡，會怎麼想？|What would you have thought, when you were little?
g|happy|我會想，那把豎琴借我聽一下！|I'd have thought, let me have a go on that harp!
@mizan
g|idle|同一個巨人。前一頁是黑的，仙女說完就更黑了。|It's the same giant. He was dark before. The fairy talks, and he goes darker.
a|idle|傑克呢？|And Jack?
g|idle|變白了。他也沒有動。是旁邊的顏色換了。|He's gone white. He didn't move. It's the colour beside him that changed.
a|surprised|……真的是這樣。|…That's just how it works.
g|happy|畫畫也會這樣。所以我旁邊都先空著。|It's like that with painting, too. So I leave the edges empty at first.
g|sad|她踩到裙子的那一格，我不想畫。|I don't want to draw the bit where she trips.
a|sad|不用畫。|You don't have to.
@chandani
g|angry|巨人殺了他爸爸？！太壞了！傑克你做得對！|He killed Jack's father?! That's horrible! Good for you, Jack!
a|idle|嗯。|Mm.
g|happy|那東西都是他們家的！雞也是！|So it was all theirs! The hen, too!
g|surprised|……咦？那他一開始怎麼不跟太太說？|…Huh? Then why didn't he just tell her?
a|surprised|說什麼？|Tell her what?
g|idle|說那是我家的雞啊！她人那麼好，說不定會幫他抱出來！|That it's his hen! She's so nice, she might have carried it out for him!
a|happy|……嗯。說不定會。|…Mm. She might have.
@shirin
g|surprised|殺父之仇！這個好！這個有八卦！|He killed his father! Now that's more like it! That's proper gossip!
g|idle|可是等一下。她嫁過去的時候，知道先生的錢是哪裡來的嗎？|But wait. When she married him, did she know where the money came from?
a|sad|沒有人問過她。|Nobody ever asked her.
g|sad|我們錢莊也有這種太太。先生欠錢跑了，她才知道有那張借據。|We get wives like that at the bank. The husband runs off, and that's when she finds out there's a debt.
a|idle|那你怎麼辦？|What do you do?
g|idle|先倒茶。然後把印章收起來。|I pour her some tea. And I put the stamp away.
g|happy|借據明天再說！不會跑掉的！|The debt can wait till tomorrow! It isn't going anywhere!

# end fourth
s|farmland
a|idle|這一段是我自己寫的。窗外的草裡，還有一顆豆子沒有發芽。|I wrote this one myself. In the grass under the window, there was one bean that hadn't sprouted.
a|idle|傑克把它種下去。第二天早上，他又爬到雲上。|Jack planted it. Next morning, he climbed up above the clouds again.
s|sky
a|idle|這一次他敲了門。他帶了媽媽烤的麵包，還抱著那把豎琴。|This time he knocked. He'd brought some bread his mother had baked, and he was carrying the harp.
a|idle|太太開了門，問：「我先生呢？」|The giant's wife opened the door. "Where's my husband?" she asked.
a|sad|傑克把每一件事都說了，沒有說自己餓。|Jack told her all of it. He didn't say he was hungry.
a|sad|她坐在門口，坐到太陽下山。她沒有罵他，也沒有說沒關係。|She sat on the doorstep till the sun went down. She didn't shout at him, or tell him it was all right.
a|idle|傑克問：「你要不要下來？」她說：「我自己會想。」|"Would you like to come down?" asked Jack. "I'll think about it," she said.
a|idle|傑克爬回家，把斧頭收了起來。那根豆莖，他沒有砍。|Jack climbed down home, and put the axe away. He left that beanstalk standing.
@after
a|nervous|我沒有寫她後來有沒有下來。|I haven't written whether she came down.
a|sad|那麼多書都沒有問過她。我想，這一次應該讓她自己決定。|All those books, and nobody ever asked her. I thought this time it ought to be up to her.
a|idle|我只寫了那根豆莖還在。|All I wrote is that the beanstalk's still there.
@nadir
g|happy|第六顆？不對，還是五顆！只是有一顆比較慢！|Was there a sixth? No, there were still five! One was just slower!
a|happy|嗯。它比較慢。|Mm. It was slower.
g|idle|種子會這樣。一起種的，也會有一顆晚幾天。那不是壞掉。|Seeds do that. You plant them together, and one comes up days later. It hasn't gone bad.
a|idle|如果她要下來，要爬多久？|If she does come down, how long would it take?
g|idle|她的腳比較長……大概半天。可是要看她怕不怕高。|Her legs are longer… About half a day. It depends whether she minds heights.
g|happy|可以先在中間的葉子上休息！我會跟她說哪一片比較穩！|She can have a rest on a leaf halfway! I'd tell her which one's strongest!
@ahd
g|idle|他敲門了。|He knocked.
a|idle|嗯。|Mm.
g|idle|說出來，比砍豆莖難。|Telling her's harder than cutting it down.
a|sad|她沒有原諒他。你覺得這樣可以嗎？|She doesn't forgive him. Do you think that's all right?
g|idle|可以。他要做的，是去告訴她。原不原諒，是她的事。|Yes. Going to tell her is his job. Forgiving him is hers.
g|headache|……不過，要再爬一次那麼高。|…He had to climb all that way again, though.
a|happy|你比較在意這個？|Is that the part that bothers you?
g|nervous|沒有。|No.
@vellamo
g|surprised|你沒有寫她有沒有下來？！|You haven't written whether she comes down?!
a|nervous|不行嗎？|Is that wrong?
g|angry|我會睡不著的！|I shan't be able to sleep!
g|idle|……不過一個人在一個地方住久了，不會說走就走。|…But when you've lived somewhere that long, you don't just up and leave.
g|sad|我第一次出門，也在門口站了好久。鞋子都穿好了。|The first time I left home, I stood at the door for ages, too. I had my shoes on and everything.
a|idle|後來怎麼走的？|What made you go, in the end?
g|happy|聞到隔壁在煮魚，太臭了！我就走了！滿分！|Next door started cooking fish! It stank! So off I went! Full marks!
@mizan
g|happy|這根豆莖，跟前面那根不一樣。|This beanstalk isn't like the other one.
a|idle|哪裡不一樣？|How is it different?
g|idle|前面那根，只有傑克在用。這根，兩邊都可以走。|Only Jack used the first one. With this one, you can go from either end.
a|happy|嗯。|Mm.
g|happy|我把上面那張紙畫好了。她坐在門口。腳放在雲裡。|I've finished the top sheet. She's sitting on the step. Her feet are in the clouds.
g|sad|（看著自己的畫）……奇怪。紙濕了。|(looking at his drawing) …That's odd. The paper's wet.
a|sad|……我去拿布。|…I'll get a cloth.
@chandani
g|happy|他帶麵包去了！太好了！|He took her some bread! Hooray!
g|sad|可是她先生不在了……就算他好壞，她也會難過吧。|But her husband's gone… Even if he was horrible, she must be sad.
a|sad|嗯。兩種都會有。|Mm. She can be both.
g|happy|那她下來，可以先來找我！我有豆子，還有豆子二號……|When she comes down, she can come and see me first! I've got Bean, and Bean the Second…
a|happy|牠們會不會怕她？|Won't they be scared of her?
g|laughing|不會！她那麼高，可以一次摸到全部的驢子！哇嘎嘎！|No! She's so tall, she can pat all the donkeys at once! Wakakaka!
@shirin
g|sad|她在門口坐到太陽下山……我胸口好悶。|She sat there until the sun went down… It makes my chest ache.
a|sad|……喝口茶。|…Have some tea.
g|idle|「我自己會想」。這句話好帥。|"I'll think about it." That's such a good line.
a|happy|你喜歡？|You like it?
g|happy|喜歡！我們主管叫我加班，我下次也要這樣說！|I love it! Next time my boss wants me to work late, that's what I'll say!
a|nervous|他會怎麼樣？|What will he do?
g|nervous|……扣我的錢。|…Dock my pay.
`
});
