/* 〈灰姑娘與葉限〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js */
TEA.stories.push({
  id: 'ye-xian',
  title: '灰姑娘與葉限|Cinderella and Ye Xian',
  blurb: '東邊和西邊，都有一個女孩弄丟了一隻鞋。Ariadne 決定把兩個故事疊在一起說。|In the far east and the far west, a girl loses one shoe. Ariadne lays the two stories on top of each other and tells them as one.',
  region: 'world', place: '中國與歐洲|China and Europe',
  origin: '中國的〈葉限〉寫在九世紀的《酉陽雜俎》裡，作者段成式說，是一個南方來的老家人講給他聽的。更早在希臘人的書裡，也有老鷹把一隻鞋丟到埃及國王腿上的故事，常被當成最早的灰姑娘。|China\'s Ye Xian was written down in the ninth century, in Miscellaneous Morsels from Youyang. Its author, Duan Chengshi, heard it from an old servant who came from the south. Earlier still, a Greek writer told of an eagle dropping a sandal into the lap of the king of Egypt, often called the first Cinderella.',
  history: '一六九七年，法國的佩羅寫下仙女教母、南瓜馬車和玻璃鞋，現在最多人知道的就是這一種。格林兄弟的德國版本裡，幫忙的是媽媽墳上的樹和鴿子。一八一二年初版只寫到姊姊削腳，鴿子啄眼睛的懲罰，是後來的版本才加上去的。|In 1697 Charles Perrault gave France the fairy godmother, the pumpkin coach and the glass slipper, the telling most people know today. In the Brothers Grimm\'s German version, help comes from a tree on the mother\'s grave, and from pigeons. The first edition of 1812 has the sisters cutting their feet. The pigeons pecking out their eyes came in later editions.',
  parts: ['爐灰', '池塘裡的魚', '骨頭', '節日', '一隻鞋'],
  endings: [
    { id: 'tide', title: '魚骨與潮水|The Fishbones and the Tide', hint: '東邊的說法：國王也想向魚骨許願。|As told in the east: the king wants wishes, too.', source: '唐代段成式《酉陽雜俎》裡的〈葉限〉|"Ye Xian", in Duan Chengshi\'s Miscellaneous Morsels from Youyang' },
    { id: 'glass', title: '口袋裡的另一隻|The Other One in Her Pocket', hint: '西邊宮廷的說法：她原諒了她們。|As told at a western court: she forgave them.', source: '佩羅一六九七年的〈灰姑娘〉|Charles Perrault\'s "Cinderella" of 1697' },
    { id: 'pigeons', title: '榛樹上的鴿子|The Pigeons in the Hazel Tree', hint: '北方森林的說法：鴿子全都看見了。|As told in the northern woods: the pigeons saw everything.', source: '格林兄弟《兒童與家庭童話集》|the Brothers Grimm, Children\'s and Household Tales' }
  ],
  script: `
# open
a|idle|今天說一隻鞋。|Today, a shoe.
a|idle|最東邊和最西邊都有這個故事。像到我以為是同一個人抄的。|They tell it in the farthest east and the farthest west. So alike, I thought one person had copied both.
@nadir
g|surprised|中間隔著那麼多沙漠跟海耶。故事怎麼過去的？|With all that desert and sea in between? How did it get across?
a|happy|大概是用走的。所以才會掉鞋子。|On foot, I should think. That's how it lost a shoe.
@ahd
g|idle|一隻？另外一隻呢？|One? Where's the other?
a|idle|問得好。整個故事都在等這個答案。|Good question. The whole story's waiting for the answer.
@vellamo
g|happy|鞋子！我有好多意見！走長路的人最懂鞋子！|Shoes! I've got opinions! Nobody knows shoes like someone who travels!
a|idle|這一雙不太適合走長路。|This pair isn't much good for travelling.
g|surprised|那要它做什麼？|Then what's it for?
@mizan
g|idle|一隻鞋沒有辦法自己站著。它會一直靠向另一隻在的那邊。|One shoe can't stand properly by itself. It leans towards where the other should be.
a|happy|……我可以把這句寫在第一頁嗎？|…May I put that on the first page?
g|happy|可以。|You may.
@chandani
g|happy|今天有沒有小動物？|Are there any animals today?
a|nervous|有一條魚。|There's a fish.
g|happy|魚！紅色的嗎？我喜歡紅色的！|A fish! Is it red? I like red ones!
@shirin
g|lovestruck|新鞋！是節日穿的那種嗎？會亮的那種？|New shoes! The kind for feast days? The sparkly kind?
a|happy|金色的。|They're gold.
g|surprised|金色的？！等一下，我先坐好！|Gold?! Hold on, let me sit up straight!

# recap
a|idle|前面你聽過了。我挑要緊的說。|You know the first part. I'll just give you what matters.
s|private-courtyard
a|idle|有個女孩跟著後母過日子，天天做粗活，睡在爐灶旁邊。|A girl lived with her stepmother, did all the hard work, and slept beside the stove.
a|idle|她養了一條魚。後母穿上她的舊衣服，把魚騙出來殺了。|She raised a fish. Her stepmother put on the girl's old clothes, lured it out, and killed it.
a|idle|女孩把魚骨藏在房間裡。她向魚骨許願，要什麼就有什麼。|The girl hid its bones in her room. Whatever she asked them for, she got.
s|barkala-capital-window-dusk
a|idle|節日那天，她穿著綠衣服和金鞋出門，跑回家的時候掉了一隻。|On the feast day she went out in a green dress and gold shoes. Running home, she lost one.
s|private-courtyard-dusk
a|idle|國王的人拿著那隻鞋，一家一家找，現在找到她家了。|The king's men have been taking that shoe from house to house. Now they've come to hers.
@nadir
g|idle|我後來在院子裡練習走路沒有聲音。舅舅問我是不是在偷吃。|I walked round and round our courtyard, trying to make no sound. Uncle asked if I was stealing food.
g|happy|好了，換你說。她站在爐子旁邊。|Right, your turn. She's by the stove.
@ahd
g|idle|後母說：「家裡沒有別人了。」我記得這句。|"There's no one else here," the stepmother said. I remember that.
g|angry|繼續。讓她走出來。|Go on. Let her come out.
@vellamo
g|idle|每次有人送我新衣服，我現在都會想一下，那舊的你要拿去做什麼。|These days when someone gives me something new to wear, I wonder what they want the old one for.
g|happy|來，結尾。我連靴子都脫了，坐得很舒服。|Come on, the ending. I've even got my boots off. I'm all settled.
@mizan
g|idle|那隻鞋在外面走了好遠。她還在原來的地方。|That shoe has travelled such a long way. And she's still where she was.
g|happy|快要碰到了。|They're about to meet.
@chandani
g|sad|魚……|The fish…
g|angry|我沒有忘記喔。我每次看到池子，都會跟裡面的魚說要小心。|I haven't forgotten. Every time I see a pond, I tell the fish to be careful.
@shirin
g|happy|我把去年節日的鞋穿來了！陪她一起等！|I wore last year's feast-day shoes! To keep her company!
g|nervous|……有一點磨腳。快說。|…They pinch a bit. Do hurry.

# 1
s|inn-dining-hall-dusk
a|idle|有一個女孩。東邊的人叫她葉限，西邊的人叫她灰姑娘。|There was a girl. In the east they call her Ye Xian. In the west, Cinderella.
a|idle|她媽媽早就不在了。爸爸又娶了一個妻子，帶來一個妹妹。|Her mother had died long ago. Her father married again, and there was a new sister.
a|idle|後來爸爸也走了。家裡就剩後母說了算。|Then her father died, too. After that, the stepmother's word was law.
a|idle|後母叫她去最陡的山上砍柴，去最深的水邊打水。|She was sent to cut wood on the steepest hills, and to draw water where it was deepest.
a|idle|晚上她睡在爐灶旁邊，因為那裡最暖。早上起來，臉上都是灰。|At night she slept by the stove, because it was warm. In the morning her face was grey with ash.
a|idle|書上說她很聰明，會淘金。就這麼一句，後面再也沒有提過。|The book says she was clever, and good at panning for gold. Just that one line. It never comes up again.
a|sad|我總覺得可惜。大家記得她的鞋，沒有人記得她會什麼。|I always think that's a pity. People remember her shoes. Nobody remembers what she could do.
@nadir
g|happy|淘金很難！要看水流多快，沙子轉到哪裡才停！|Panning for gold is hard! You have to judge the current, and where the sand settles!
g|idle|金子比沙重，會留在最裡面。她一定很會看水。|Gold's heavier than sand, so it stays at the bottom. She must have been good at reading water.
a|happy|那我把這句補進去。|Then I'll put that in.
@ahd
g|angry|打水就打水。為什麼要叫她去最深的地方。|If she needs water, send her for water. Why the deepest place?
a|idle|你覺得呢？|Why do you think?
g|idle|出了事，可以說是她自己不小心。|So if something happened, they could say she'd been careless.
@vellamo
g|idle|第一段就交代了爸爸、媽媽、後母、妹妹，還順便送走兩個。真快。|One scene, and we've met a father, a mother, a stepmother and a sister, and lost two of them. That's quick.
a|idle|太快了嗎？|Too quick?
g|sad|剛好。家裡的事，常常就是這麼快。|No. It often is that quick, in families.
@mizan
g|idle|灰很細。早上的光照進來，她的臉應該是銀色的。|Ash is very fine. When the morning light came in, her face must have looked silver.
a|surprised|沒有人這樣說過她。|No one's ever said that about her.
g|idle|因為大家都叫她去洗臉。|Because they were all telling her to wash.
@chandani
g|nervous|爐灶旁邊真的最暖。我冬天也去跟小驢子擠。|It really is warmest by the stove. In winter I squeeze in with the baby donkeys.
g|sad|可是我是自己想去的……|But I go because I want to…
a|sad|嗯。差在這裡。|Mm. That's the difference.
@shirin
g|angry|砍柴、打水、燒飯，全部是她！那後母負責什麼？|Firewood, water, cooking, all her! So what does the stepmother do?
a|idle|負責說了算。|She has the last word.
g|angry|我就知道！每個地方都有一個人，職位就叫「說了算」！|I knew it! There's one everywhere! It's practically a job title!

# 2
s|private-courtyard
a|idle|有一天打水，她撈到一條小魚，紅色的鰭，金色的眼睛。|One day, drawing water, she scooped up a tiny fish with red fins and golden eyes.
a|idle|她把魚養在盆子裡。魚天天長大，換了好幾個盆都裝不下。|She kept it in a bowl. It grew every day, and outgrew one bowl after another.
a|idle|最後只好放進後院的池塘。她每餐省一口，拿去餵魚。|In the end she had to put it in the pond out the back. She saved it a mouthful from every meal.
a|idle|她一來，魚就把頭靠在岸邊。別人來，魚就不出來。|When she came, it would rest its head on the bank. For anyone else, it stayed down.
a|idle|後母知道了。她對女孩說：「你好辛苦，我給你做了新衣服。」|The stepmother found out. "You work so hard," she told the girl. "I've made you a new dress."
a|idle|女孩穿著新衣服，到好遠的地方打水。後母就穿上那件舊的。|Off went the girl in her new dress, to fetch water a long way away. And the stepmother put on the old one.
a|idle|她走到池邊，喊了一聲。魚把頭靠過來，她從袖子裡抽出刀。|She went to the pond and called. The fish laid its head on the bank, and she drew a knife from her sleeve.
a|sad|如果是我寫，那條魚會先看一眼她的臉。牠只認得那件舊衣服。|If I were writing it, the fish would look at her face first. All it knew was that old dress.
@nadir
g|idle|魚從水裡往上看，外面的東西都是彎的。臉會看不清楚。|When a fish looks up out of the water, everything's bent. It couldn't have seen a face clearly.
g|sad|可是顏色看得到。所以牠看到那件衣服，就放心了。|But it could see colour. So it saw the dress, and felt safe.
a|sad|……嗯。你說的比書上清楚。|…Mm. That's clearer than the book.
@ahd
g|sad|那是後母第一次對她好。|That was the first time her stepmother had been kind to her.
a|idle|她應該很高興吧。穿著新衣服去打水。|She must have been so happy. Fetching water in a new dress.
g|angry|拿別人的高興當工具。這個人，我記住了。|Using someone's happiness as a tool. I'll remember that woman.
@vellamo
g|surprised|等一下，她穿舊衣服騙魚？！這招也太陰了！|Wait, she wore the old dress to fool the fish?! That's so underhand!
g|idle|可是寫得好。前面送新衣服，我還以為她轉性了。|It's good writing, though. When she handed over the new dress, I thought she'd had a change of heart.
g|sad|……我跟那條魚一樣笨。|…I was as silly as the fish.
@mizan
g|idle|衣服是一個人的外面。魚認得外面，就以為裡面也一樣。|Clothes are the outside of a person. The fish knew the outside, so it thought the inside was the same.
g|sad|我穿大袍的時候，袖子很寬。以後袖子裡，我只放畫。|My robes have wide sleeves. From now on, I'll only keep drawings in them.
@chandani
g|surprised|牠把頭靠過來耶……牠以為是她……|It put its head on the bank… It thought it was her…
g|angry|（把椅子往後一推，站了起來）我要去找那個後母！|(Pushing back the chair and standing up) I'm going to find that stepmother!
a|nervous|Chandani，這是故事。她在好遠的地方。|Chandani, it's a story. She's a very long way away.
g|sad|……那我坐下。可是我還在生氣。|…Then I'll sit down. But I'm still cross.
@shirin
g|idle|無緣無故送新衣服，又叫她去最遠的地方。這時候就該覺得怪了。|A new dress for no reason, and then a trip to the farthest well. That's when you ought to wonder.
g|sad|可是一直沒有人對你好，忽然有一個，誰捨得懷疑啊。|But if no one's ever kind to you, and suddenly someone is, who'd have the heart to doubt it?

# 3
a|idle|後母把魚煮來吃了，還說味道特別好。骨頭埋在糞堆底下。|The stepmother cooked the fish and said it was delicious. She buried the bones under the dung heap.
s|farmland-dusk
a|idle|女孩回來，喊了好多聲，水面都沒有動。她跑到野外去哭。|The girl came home and called and called, and the water never stirred. She ran out into the fields and cried.
a|idle|有個人忽然從天上下來。他披著頭髮，穿著粗布衣服。|Then a man came down out of the sky. His hair was loose, and his clothes were rough.
a|idle|他說：「別哭了，你的魚被後母殺了。骨頭在糞堆底下。」|"Don't cry," he said. "Your stepmother has killed your fish. The bones are under the dung heap."
a|idle|他又說：「去挖出來，藏在房間裡。想要什麼，就跟骨頭說。」|"Dig them up and hide them in your room," he went on. "Whatever you want, tell the bones."
a|idle|她照做了。要珠子就有珠子，要吃的就有吃的。|So she did. When she asked for pearls, there were pearls. When she asked for food, there was food.
a|idle|不過她白天還是去砍柴，晚上還是睡在爐灶旁邊，誰都沒有說。|But by day she still cut wood, and by night she still slept by the stove. She didn't tell a soul.
a|sad|如果是我寫，她的第一個願望會先問能不能讓魚回來。|If I were writing it, her first wish would be to ask if the fish could come back.
@nadir
g|idle|骨頭可以留好幾千年。肉不見了，形狀還在。|Bones can last for thousands of years. The flesh goes, and the shape stays.
g|nervous|……牠死了以後，還在照顧她。|…So it was dead, and still looking after her.
a|sad|你也這樣想？|You think so, too?
g|idle|不然骨頭為什麼要聽她的。|Why else would bones listen to her?
@ahd
g|surprised|從天上下來的人，穿粗布衣服？|He came from the sky, and he was wearing rough clothes?
a|idle|嗯。書上就是這樣寫的。|Mm. That's how the book has it.
g|happy|好。會幫忙的人，本來就不用穿得多好。|Good. People who help you don't need to be dressed for it.
@vellamo
g|happy|她拿到這種寶貝，居然還去砍柴！沉得住氣！|She's got a treasure like that, and she still goes out for firewood! What nerve!
g|nervous|換成我，隔天整條街都知道了。我連買到便宜的茶葉都會講三天。|If it were me, the whole street would know by morning. I go on for three days about cheap tea.
@mizan
g|idle|骨頭是魚裡面最整齊的部分。一根一根，排得很好。|The bones are the tidiest part of a fish. One after another, all in order.
a|idle|她把它藏在哪裡呢？|Where do you think she hid them?
g|idle|床底下。擺成魚的樣子。這樣牠才知道自己是誰。|Under her bed. Laid out in the shape of a fish. So it would know what it was.
@chandani
g|sad|我不要珠子。我也不要吃的。|I wouldn't want pearls. I wouldn't want food, either.
a|sad|你要魚回來。|You'd want the fish back.
g|sad|嗯。要是不行……我就每天跟骨頭說早安。|Mm. And if I couldn't have that… I'd say good morning to the bones every day.
@shirin
g|surprised|要什麼有什麼？！那還砍什麼柴！搬出去啊！|Anything she wants?! Then why's she still cutting wood? Move out!
a|idle|搬去哪裡呢？她沒有離開過那裡。|Where to? She'd never been anywhere else.
g|sad|……也對。我光是換一間錢莊，都想了兩年。最後還是沒換。|…True. I spent two years thinking about changing banks. And I never did.

# 4
s|barkala-capital-window-dusk
a|idle|一年一次的節日到了。我想大概像開齋節，整座城的人都出門。|The yearly feast came round. I imagine it was like Eid, with the whole town out of doors.
a|idle|後母帶著妹妹去玩，叫女孩留在家裡看果樹。|The stepmother took the sister and left the girl at home to mind the fruit trees.
a|idle|等她們走遠，她跟魚骨說了一聲。|She waited until they were well away. Then she had a word with the bones.
a|idle|她穿上翠鳥羽毛那種綠的衣服，踩著一雙金鞋，也去了。|She put on a dress as green as a kingfisher and a pair of gold shoes, and she went, too.
a|idle|每個人都回頭看她。妹妹說：「媽媽，那個人好像姊姊。」|Everyone turned to look. "Mother," said the sister, "that girl looks just like her."
a|idle|女孩聽見了，轉身就跑。跑得太急，掉了一隻鞋。|The girl heard, and ran. She ran so fast that she lost a shoe.
a|idle|後母趕回家一看，她抱著果樹，在樹下睡著了。|The stepmother hurried home, and there she was, asleep under a fruit tree with her arms round it.
@nadir
g|idle|抱著樹睡，心跳會太快。後母靠近一點就會發現。|Her heart would've been racing. If the stepmother had come any closer, she'd have noticed.
g|happy|不過她一定先練習過呼吸。很慢，像這樣。（吸氣）|But I bet she'd practised breathing. Slowly, like this. (Breathing in)
a|happy|你怎麼這麼熟？|Why are you so good at that?
g|nervous|……你以前來查房的時候。|…From when you used to check if I was asleep.
@ahd
g|happy|她去了。|She went.
a|idle|嗯。明明可能會被發現。|Mm. Even though she might be caught.
g|idle|節日本來就是大家的。沒有人可以叫她不要去。|A feast day belongs to everybody. No one gets to tell her not to go.
g|happy|……衣服是翠鳥的綠。應該很好看。|…Kingfisher green. That must have been lovely.
@vellamo
g|happy|出場、全場回頭、被認出來、逃跑、裝睡！這段節奏太好了！|She arrives, every head turns, she's spotted, she runs, she pretends to be asleep! What pacing!
g|happy|而且她自己跑回來，自己演完！我要站起來鼓掌！|And she carries it off all by herself! I want to stand up and clap!
@mizan
g|idle|兩隻鞋的腳印，跑到一半變成一隻。|Two shoes' worth of footprints. Then halfway along, only one.
g|happy|一深一淺，一深一淺。這條路的花紋，只有她有。|Deep, faint, deep, faint. Nobody else ever made that pattern on a road.
a|happy|如果有人低頭看，就找得到她了。|Anyone who looked down could have found her.
@chandani
g|happy|她去玩了！有沒有吃到好吃的？|She got to go! Did she have something nice to eat?
a|sad|故事沒有寫。好像一到就被看見了。|It doesn't say. She was noticed almost as soon as she got there.
g|sad|咦，那她連糖都沒有吃到……|Oh. Then she never even got a sweet…
g|nervous|（把一顆糖放在桌子中間）留給她。|(Putting a sweet in the middle of the table) That's for her.
@shirin
g|lovestruck|翠鳥綠配金鞋！天啊，每個人都回頭！|Kingfisher green with gold shoes! Oh, and everybody turning to look!
g|sad|我們錢莊就在開齋節的廣場旁邊。我每年都是在窗口裡面看的。|My bank's right by the square where they hold Eid. Every year I watch it through the counter window.
a|sad|明年呢？|And next year?
g|happy|明年我也要跑出去！掉鞋子也沒關係！|Next year I'm running out there, too! I don't care if I lose a shoe!

# 5
s|palace-hall
a|idle|有個人撿到那隻鞋，拿到海島上賣。最後到了國王手裡。|A man found the shoe and took it to an island to sell. It ended up in the hands of the king.
a|idle|那隻鞋輕得像羽毛，踩在石頭上沒有聲音。|It was as light as a feather, and it made no sound on stone.
a|idle|國王叫宮裡的人試穿，又叫全國的女人試穿。沒有一個合腳。|He had everyone at court try it, and then every woman in the land. It didn't fit a single one.
a|sad|他不信鞋是撿來的，把那個人關起來審問。我總覺得他好冤枉。|He didn't believe it had been found, so he had the man locked up. Poor man. All he did was bend down.
s|private-courtyard-dusk
a|idle|國王的人只好一家一家找，找到了女孩住的地方。|So the king's men went from house to house, until they came to where the girl lived.
a|idle|妹妹試了，穿不進去。後母說：「沒有了，家裡沒有別人了。」|The sister tried it. It wouldn't go on. "That's all," said the stepmother. "There's no one else here."
a|idle|爐灶旁邊站著一個女孩。她臉上有灰，手藏在背後。|By the stove stood a girl, with ash on her face and her hands behind her back.
@nadir
g|surprised|踩在石頭上沒有聲音？！那是怎麼做的？底要很軟，又不能會彎！|No sound on stone?! How do you make that? The sole has to be soft, but it mustn't bend!
a|idle|那個賣鞋的人，也說不出來。|The man who sold it couldn't say, either.
g|sad|他只是撿到。撿到的人，不會知道怎麼做的啊。|He only found it. Finding a thing doesn't mean you know how it's made.
@ahd
g|angry|問不出來就關起來。國王也沒有比後母好多少。|He doesn't get an answer, so he locks a man up. He's hardly better than the stepmother.
a|sad|後面也沒有寫他有沒有被放出來。|It never says if they let him go.
g|idle|那你寫。寫他隔天就回家了，鞋的錢也拿到了。|Then you write it. He was home the next day, and they paid him for the shoe.
@vellamo
g|happy|前面全場回頭，現在全場低頭看腳。這個對比，漂亮！|First every head turned to look at her. Now they're all staring at people's feet. Lovely contrast!
g|nervous|好了，叫她把手拿出來。我快坐不住了。|All right, now get her to show her hands. I can hardly sit still.
@mizan
g|idle|她的手藏在背後。|Her hands are behind her back.
a|idle|你覺得她拿著什麼？|What do you think she's holding?
g|happy|另外一隻。它們隔著一個房間，已經開始互相靠過去了。|The other one. They're a room apart, and they've already begun to lean.
@chandani
g|angry|有別人！爐子旁邊有一個！看那邊！|There is someone else! By the stove! Look over there!
a|idle|後母擋在前面。|The stepmother's in the way.
g|idle|那就蹲低一點，從下面看。我找小驢子，都是找很小的腳。|Then crouch down and look underneath. That's how I find the foals. You look for very little feet.
@shirin
g|angry|「家裡沒有別人了」！人家天天幫你燒飯耶！|"There's no one else here"! She cooks your dinner every single day!
g|sad|這句最傷人了。我去年生病三天，老闆問我：「咦，你有請假嗎？」|That's the cruellest line of all. I was ill for three days last year, and my boss said, "Oh, were you away?"
a|sad|……我會記得你請假的。|…I'd notice if you were away.

# fork
a|idle|說到這裡，兩個故事就疊不起來了。東邊和西邊，走了不一樣的路。|From here on, I can't lay the two stories together any more. East and west go different ways.
a|idle|西邊還有兩種。所以是三種。今天說哪一種呢？|And the west has two of its own. That makes three. Which shall it be today?

# end tide
s|private-courtyard-dusk
a|idle|這是東邊的說法。寫書的人說是家裡一個老家人講給他聽的。|This is how it goes in the east. The man who wrote it down heard it from an old servant in his house.
a|idle|女孩穿上兩隻鞋，走了出來。國王帶她回海島，魚骨也帶走了。|The girl put on both shoes and came forward. The king took her home to his island, and the bones, too.
a|idle|天上飛來石頭，打死了後母和妹妹。村裡的人可憐她們，就埋了。|Stones flew out of the sky and killed the stepmother and sister. The villagers pitied them, and buried them.
s|palace-hall-dusk
a|idle|國王聽說魚骨會給東西，就天天去要。珍珠、寶石，要個不停。|The king heard what the bones could do, and he went to them every day. Pearls, jewels, more and more.
a|idle|過了一年，魚骨不再回答了。|After a year, the bones stopped answering.
s|shoreline-dusk|ocean
a|idle|國王把魚骨埋在海邊，用好多珍珠蓋住，想留著以後再用。|He buried them by the sea under heaps of pearls, meaning to come back for them.
a|idle|有一天晚上漲潮，海水把珍珠和魚骨全都帶走了。|One night the tide came in, and took it all away, the pearls and the bones.
@after
a|sad|那個老家人，書上有寫他的名字。可是大家只記得寫書的人。|The book does give the old servant's name. But people only remember the man who wrote it.
a|sad|他離家好遠。講這個故事的時候，他是不是在想南邊的海？|He was a long way from home. I often wonder if he was thinking of the southern sea when he told it.
a|idle|如果是我寫，最後那個晚上，他也站在岸邊，看著魚游回去。|If it were mine, he'd be standing on the shore that last night, watching the fish swim home.
@nadir
g|happy|漲潮是月亮拉的！所以是月亮把牠帶回去的！|It's the moon that pulls the tide! So the moon took it home!
a|happy|這樣說更好聽了。|That makes it even nicer.
g|idle|骨頭泡在海裡，會慢慢變成沙。所以每一片海灘，都有一點點牠。|And bones in the sea turn slowly into sand. So there's a tiny bit of that fish on every beach.
g|nervous|……下次去海邊，我會走輕一點。|…Next time I'm at the sea, I'll tread softly.
a|sad|我跟你一起。|I'll go with you.
g|happy|那要脫鞋。兩隻都要拿好。|Then we take our shoes off. And hold on to both of them.
@ahd
g|idle|一年。那條魚給了他一年，他沒有說過一次謝謝。|A year. That fish gave to him for a whole year, and he never once said thank you.
a|idle|她以前每餐省一口給牠。|She used to save it a mouthful from every meal.
g|idle|所以牠才會回答。她給過，才去要。他沒有給過，一直要。|That's why it answered. She'd given before she asked. He only asked.
g|sad|石頭那段，我不喜歡。沒有人審過，就從天上掉下來。|I don't like the part with the stones. No one judged them. It just fell from the sky.
a|sad|所以村裡的人才埋了她們吧。|Perhaps that's why the villagers buried them.
g|idle|嗯。那些村裡的人，做得對。|Mm. The villagers did right.
@vellamo
g|surprised|結婚居然不是結局！後面還有！|The wedding isn't the end! There's more!
g|happy|這個我喜歡！大家都只演到婚禮，沒有人敢演第二年！|I love that! Everyone stops at the wedding. Nobody dares do the second year!
a|idle|第二年不太好看。|The second year isn't very pretty.
g|idle|所以才真啊。國王貪心，魚不理他，一場大水，全部帶走。|That's why it's true. The king gets greedy, the fish won't speak to him, and one big tide clears it all away.
g|sad|她站在島上，看著海。那邊就是她家的方向吧。|And she's on that island, looking at the sea. Her home must have been that way.
g|nervous|……等一下，我要去寫信回家。你有紙嗎？|…Hang on, I need to write home. Have you got any paper?
@mizan
g|idle|魚從水裡來，最後回到水裡。中間經過盆子、池塘、鍋子、床底下。|The fish came out of the water, and went back to it. In between, there was a bowl, a pond, a pot, and a bed.
g|happy|每一個都比前一個不像魚住的地方。最後才對。|Each one's less like a place for a fish. Then, at the end, it's right again.
a|happy|好長的一圈。|It's such a long circle.
g|idle|嗯。珍珠也是。它們也是從海裡來的。|Mm. The pearls, too. They came from the sea as well.
a|surprised|……對喔。海只是拿回自己的東西。|…That's true. The sea only took back its own.
g|sad|（望著杯子裡的茶）裡面有漩渦。我看一下就好。|(Gazing into the teacup) There's a swirl in it. I'll just watch for a moment.
@chandani
g|happy|牠回到海裡了！|It went back to the sea!
a|idle|只有骨頭喔。|Only the bones, though.
g|idle|沒關係。骨頭也想回家。|That's all right. Bones want to go home, too.
g|sad|我們棚子後面有一棵樹，老驢子走了，就埋在那裡。夏天那邊最涼。|There's a tree behind our shelter where we bury the old donkeys. It's the coolest spot in summer.
a|sad|他們一定很喜歡。|They must like it there.
g|happy|嗯！小驢子都喜歡去那裡睡午覺！|Mm! All the foals go there for their naps!
g|idle|國王不可以再去挖喔。你要寫下來。|And the king's not allowed to dig it up. You have to write that down.
@shirin
g|angry|這個國王！娶了人家，就為了那堆骨頭！|That king! He married her for a pile of bones!
a|idle|也許一開始是為了鞋。|Perhaps it was for the shoe, to begin with.
g|angry|鞋跟骨頭！就是沒有一個是為了她！|The shoe and the bones! Not one bit of it was for her!
g|idle|而且你看，珍珠全部埋在同一個地方，還靠海。哪有人這樣存錢的。|And look, he put every pearl in one hole, right beside the sea. Who saves money like that?
g|happy|不過她會淘金耶。國王倒了也沒差，她餓不死。|Still, she can pan for gold. If the king goes under, it doesn't matter. She won't starve.
a|surprised|……你還記得那一句。|…You remembered that line.
g|happy|當然啊！女孩子會一門手藝，比十雙金鞋還可靠！|Of course I did! A girl with a trade is better off than a girl with ten pairs of gold shoes!

# end glass
s|palace-court-dusk
a|idle|這是西邊宮廷裡的說法。那裡沒有魚，幫她的是一位會魔法的教母。|This is how they tell it at a western court. There's no fish there. A godmother who knew magic helped her.
a|idle|她把南瓜變成馬車，又從鼠籠裡挑了鬍子最長的老鼠，變成車伕。|She turned a pumpkin into a coach. And she picked the rat with the finest whiskers, and made him the coachman.
a|idle|鞋是玻璃做的。只有一件事要記住，半夜十二點，全部會變回去。|The shoes were glass. There was only one rule. At midnight, everything would turn back.
s|private-courtyard-dusk
a|idle|所以她才跑，才掉了鞋。現在，那隻鞋來到她家了。|That's why she'd run, and lost the shoe. And now it had come to her door.
a|idle|她笑著說：「讓我試試看好嗎？」這裡的姊姊有兩個，都笑她。|"May I try?" she said, smiling. There are two stepsisters here, and they both laughed at her.
a|idle|鞋子剛剛好。她從口袋裡拿出另外一隻，也穿上了。|It fitted. Then she took the other one out of her pocket, and put that on, too.
a|idle|姊姊們跪下來求她原諒。她把她們扶起來，抱了抱。|Her sisters knelt and begged her pardon. She helped them up, and put her arms round them.
a|idle|後來她住進王宮，把兩個姊姊也接了過去。|Later, when she went to live at the palace, she sent for them both.
@after
a|idle|我會想到那隻老鼠。他當了一個晚上的車伕。|I think about that rat. He was a coachman for one night.
a|sad|十二點一到，他站在路中間，手裡的韁繩變成一根南瓜藤。|Then it struck twelve, and there he was in the middle of the road, holding a bit of pumpkin vine.
a|idle|韁繩是我加的。如果是我寫，隔天早上，她會放一塊乳酪謝謝他。|I made up the vine. If it were mine, she'd leave him some cheese next morning, to say thank you.
@nadir
g|surprised|玻璃的鞋？！走一步就會裂！|Glass shoes?! They'd crack at the first step!
a|idle|所以才說是魔法。|That's why it's magic.
g|happy|除非很厚，而且慢慢放涼。這樣做出來的玻璃，可以站一頭羊！|Unless the glass was very thick, and cooled very slowly. You could stand a goat on it!
g|idle|不過十二點全部變回去，只有鞋沒有。為什麼？|But everything turned back at midnight except the shoes. Why?
a|surprised|……我不知道。沒有人說。|…I don't know. Nobody says.
g|happy|那就是故事裡最好的一個問題。我要留著慢慢想。|Then that's the best question in the story. I'm keeping it to think about.
@ahd
g|headache|她原諒了。|She forgave them.
a|idle|你覺得不應該？|You don't think she should have?
g|idle|她們沒有賠，也沒有說做錯了什麼。只說對不起。|They didn't make anything good. They didn't say what they'd done. Only sorry.
g|headache|可是她笑著。她是真的不生氣了。……我不懂。|But she was smiling. She really wasn't angry any more. …I don't understand it.
a|sad|也許她只是想快一點走到下一頁。|Perhaps she only wanted to get on to the next page.
g|idle|……那是她的權利。她決定就好。|…That's her right. It's for her to decide.
g|happy|不過口袋裡那隻鞋，拿出來的時機很好。|She picked a good moment to bring out that other shoe, though.
@vellamo
g|happy|南瓜馬車！老鼠車伕！這個教母的預算也太省了，都用家裡有的！|A pumpkin coach! A rat for a coachman! That godmother's on a budget. She only used what was in the house!
a|happy|而且只能用到十二點。|And only until midnight.
g|happy|租的嘛！我懂，商隊的駱駝也是要準時還的！|It's a hire! I know all about that. You have to bring the camels back on time, too!
g|idle|不過原諒那段，扣一分。太快了，我情緒還沒跟上。|I'm taking off a point for the forgiving, though. It was too quick. I hadn't caught up.
a|idle|你不會原諒她們？|You wouldn't forgive them?
g|nervous|會吧。可是要先讓我罵一頓，再吃一頓飯。照這個順序。|I would. But first I'd shout at them, and then we'd have dinner. In that order.
@mizan
g|happy|玻璃的鞋，穿上去，看到的是腳。|With a glass shoe on, what you see is the foot.
a|surprised|所以大家看到的，是她自己。|So what people saw was her.
g|idle|嗯。金鞋會擋住。玻璃不會。|Mm. Gold hides it. Glass doesn't.
g|happy|這雙鞋，是最誠實的形狀。|It's the most honest shape a shoe can be.
a|happy|你會想做一雙嗎？|Would you like to make a pair?
g|idle|想。穿起來一定很不舒服。我會假裝很舒服。|Yes. They'd be terribly uncomfortable. I'd pretend they weren't.
@chandani
g|happy|老鼠變成車伕！他會不會很高興？他變好高！|The rat got to be a coachman! Do you think he was happy? He was so tall!
a|happy|我想他看到馬，應該嚇了一跳。|I should think the horses gave him a fright.
g|laughing|馬也是老鼠變的對不對！那他們認識！哇嘎嘎！|The horses were mice, weren't they? So they all knew each other! Wakakaka!
g|happy|那乳酪要放很多塊！馬也要吃！|Then she'll need lots of cheese! Some for the horses!
a|idle|姊姊們呢？你原諒她們嗎？|What about the sisters? Do you forgive them?
g|nervous|……她們先去清驢棚。清一個月。然後可以。|…They have to muck out the donkeys first. For a month. Then yes.
@shirin
g|lovestruck|從口袋裡拿出另外一隻！啊——！太帥了！|She took the other one out of her pocket! Oh! She's magnificent!
g|happy|王子都不用出場！我只要看那一幕就好！|The prince needn't even turn up! That one moment will do me!
a|happy|你今天沒有問王子帥不帥。|You haven't asked if the prince was handsome.
g|surprised|對耶！我忘了！|You're right! I forgot!
g|idle|我一直在看姊姊們的臉啊。剛剛還在笑，嘴巴都來不及合起來。|I was too busy watching the sisters. They'd been laughing so hard, they couldn't shut their mouths in time.
g|happy|這種畫面，我可以配三天的飯！|I could live on that for three days!

# end pigeons
s|farmland-dusk
a|idle|這是北方森林的說法。那裡沒有魚，她媽媽的墳上，長著一棵榛樹。|This is how they tell it in the northern woods. There's no fish, only a hazel tree on her mother's grave.
a|idle|她每天去澆水。樹上的鳥，會把她要的東西丟下來。|She watered it every day. And the birds in it would throw down whatever she asked for.
s|private-courtyard-dusk
a|idle|這裡有兩個姊姊。大姊的腳趾塞不進那隻鞋。|There are two sisters here. The elder couldn't get her toe into the shoe.
a|idle|她媽媽遞給她一把刀說：「削掉吧。當了王后，就不用走路了。」|Her mother handed her a knife. "Cut it off," she said. "A queen needn't walk."
a|idle|王子帶她上馬。鴿子在樹上喊：「回頭看，鞋子裡有血。」|The prince took her up on his horse. "Look back!" the pigeons called. "There's blood in the shoe!"
a|idle|二姊的腳跟太大，也一樣。鴿子又喊了一次。|The second sister's heel was too big. It went just the same. And the pigeons called again.
a|idle|王子回來問：「真的沒有別人了嗎？」女孩洗了臉出來，鞋子剛好。|The prince came back. "Is there really no one else?" The girl washed her face, came out, and the shoe fitted.
s|palace-court
a|idle|婚禮那天，兩個姊姊也來了，想分一點好處。|On the wedding day the two sisters came along, hoping for a share of her luck.
a|idle|鴿子飛下來，啄瞎了她們的眼睛。|The pigeons flew down and pecked out their eyes.
@after
a|sad|我會想到大姊接過刀的時候。遞刀給她的，是她自己的媽媽。|I think of the elder sister taking that knife. It was her own mother who handed it to her.
a|sad|她那麼痛，還要坐在馬上笑。沒有人問過她想不想當王后。|She was in such pain, and she had to sit on that horse and smile. Nobody ever asked if she wanted to be queen.
a|idle|如果是我寫，她會把刀放回桌上說：「我穿不下。」|If it were mine, she'd put the knife back on the table and say, "It doesn't fit me."
@nadir
g|nervous|（把兩隻腳縮到椅子上）|(Pulling both feet up onto the chair)
a|sad|對不起。這段有點痛。|I'm sorry. That part hurts a bit.
g|angry|鞋不合腳，應該改鞋。為什麼要改腳？|If the shoe doesn't fit, you alter the shoe. Why would you alter the foot?
g|angry|量錯的時候，要換的是尺！不是被量的東西！|If the measuring's wrong, you change the ruler! Not the thing you're measuring!
a|surprised|……Nadir，這句可以刻在學院門口。|…Nadir, they should carve that over the academy door.
g|nervous|那要刻低一點。小孩子才看得到。|Then carve it low down. So children can read it.
@ahd
g|angry|媽媽遞的刀。|Her own mother gave her the knife.
a|sad|嗯。|Mm.
g|idle|她應該說：「穿不下就算了。家裡還有飯。」|She should have said, "Never mind if it doesn't fit. There's food at home."
g|headache|鴿子說了實話，那是對的。可是眼睛……太多了。|The pigeons told the truth, and that was right. But their eyes… That's too much.
a|idle|多少才算剛好？|How much would have been enough?
g|sad|我不知道。可是她們已經付過一次了。用腳。|I don't know. But they'd already paid once. With their feet.
@vellamo
g|surprised|啄眼睛？！在婚禮上？！我的點心！|Their eyes?! At the wedding?! My poor pastry!
a|nervous|我應該先提醒你的。|I should have warned you.
g|idle|不過這個版本有一點很強。鴿子喊了兩次，王子才肯低頭看。|This one's got something, though. The pigeons have to call out twice before that prince will look down.
g|angry|他抱著人騎馬，居然不知道不是同一個！扣分！扣他的！|He's got her on his horse, and he can't tell it's a different girl! Points off! His points!
g|sad|大姊那段……我就不扣了。她已經夠痛了。|The elder sister… I won't take any off for her. She's hurting enough.
a|sad|嗯。我也這樣想。|Mm. I think so, too.
@mizan
g|idle|鞋是一個形狀，腳是另一個形狀。|The shoe's one shape. The foot's another.
g|sad|她們把自己剪掉一塊，想變成別人的形狀。|They cut a piece off themselves, to be someone else's shape.
a|sad|你不喜歡這一種。|You don't like this one.
g|idle|我做衣服，剪錯的是布。布可以再買。|When I make clothes, it's the cloth I cut wrong. You can buy more cloth.
g|sad|（用拇指慢慢摸過自己的指尖）……都還在。奇怪，我為什麼要數。|(Running a thumb slowly over each fingertip) …All there. That's odd. Why was I counting?
a|sad|我也剛剛數了一次。|I just counted mine, too.
@chandani
g|sad|好痛……那個姊姊，走路一定好痛……|That must hurt so much… How can she even walk?
a|surprised|你在擔心壞姊姊？|You're worried about the wicked sister?
g|nervous|她壞。可是她媽媽給她刀耶。我沒有聽過媽媽給刀的。|She is wicked. But her mother gave her a knife. I've never heard of a mother doing that.
g|sad|要是她媽媽給她的是藥，她說不定就不會那麼壞了。|If her mother had given her medicine instead, maybe she wouldn't be so wicked.
a|sad|……我寫了這麼多次，沒有想到這個。|…I've written this out so many times, and I never thought of that.
g|idle|驢子也是。會踢人的，都是以前被踢過的。|Donkeys are the same. The ones who kick are the ones who got kicked.
@shirin
g|nervous|停停停！削、削掉？！為了一隻鞋？！|Stop, stop! She cut it off?! For a shoe?!
a|nervous|為了當王后。|To be queen.
g|idle|……「當了王后就不用走路了」。這句話好可怕。|…"A queen needn't walk." That's a horrible thing to say.
g|sad|我認識一個女孩，為了嫁得好，把自己最喜歡的事全部戒掉了。|I know a girl who gave up everything she loved, so she'd marry well.
g|sad|外面看不出來。可是我覺得，那也是削掉一塊。|You can't see it from outside. But I think that's cutting a piece off, too.
a|sad|她現在好嗎？|How is she now?
g|happy|前陣子她又開始唱歌了！唱得好難聽！我好高興！|She's started singing again! She's dreadful! I'm so happy!
`
});
