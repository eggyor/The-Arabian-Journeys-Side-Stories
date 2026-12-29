/* 〈烏龜去天上吃飯〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   每段一題猜答案。三個結尾都和「一句話」有關:話被改掉、規矩被學走、忍不住開口。 */
TEA.stories.push({
  id: 'tortoise-sky',
  title: '烏龜去天上吃飯|Tortoise Goes to a Feast in the Sky',
  blurb: '天上請鳥兒吃大餐。烏龜沒有翅膀，也想去。他還幫自己取了一個好奇怪的新名字。猜猜看是什麼？|The birds are invited to a feast in the sky. Tortoise hasn\'t got wings, but he wants to go, too. He gives himself a very odd new name. Can you guess what it is?',
  region: 'africa', place: '奈及利亞與喀麥隆|Nigeria and Cameroon',
  origin: '西非的故事。奈及利亞的伊博人、約魯巴人，還有喀麥隆的巴富特人都會說。烏龜在那裡是最有名的騙子，跟蜘蛛阿南西差不多。|A West African tale, told by the Igbo and Yoruba people of Nigeria and the Bafut people of Cameroon. Tortoise is the great trickster there, much as Anansi the spider is elsewhere.',
  history: '一九五八年，奈及利亞作家阿契貝把它寫進小說《分崩離析》，世界各地的人才跟著認識這隻烏龜。印度也有一隻想飛的烏龜，兩千年前就有人說了，後來翻譯成波斯文和阿拉伯文。希臘那一隻，是被老鷹帶上天的。|In 1958 the Nigerian writer Chinua Achebe put it in his novel Things Fall Apart, and readers all over the world met this tortoise. India has a tortoise who wants to fly, too. That tale is about two thousand years old, and was later translated into Persian and Arabic. In Greece it\'s an eagle who takes the tortoise up.',
  parts: ['肚子餓的烏龜', '新名字', '天上的大餐', '羽毛', '帶一句話'],
  endings: [
    { id: 'shell', title: '硬的東西|Hard Things', hint: '奈及利亞的說法：鸚鵡改了一個字。|As told in Nigeria: Parrot changes one little word.', source: '奈及利亞伊博人的故事|an Igbo tale from Nigeria' },
    { id: 'feet', title: '乾淨的腳|Clean Feet', hint: '接下去的說法：這次換鳥兒請客。|What came after: now it\'s the birds who give a feast.', source: '西非故事的後續|a sequel told to the West African tale' },
    { id: 'stick', title: '一根木棍|A Stick', hint: '印度的說法：想回家，就不可以說話。|As told in India: to get home, he mustn\'t say a word.', source: '印度《本生經》與《五卷書》|the Jataka tales and the Panchatantra, India' }
  ],
  script: `
# open
a|happy|今天說一隻烏龜。他嘴巴好厲害，肚子也好餓。|Today it's about a tortoise. He's a wonderful talker, and he's very hungry.
a|happy|他每次都有鬼主意。你猜猜看，他下一步要做什麼。|He's always got a trick ready. See if you can guess what he'll do next.
@nadir
g|happy|又可以猜！我這次要先想完再回答！|More guessing! This time I'll think before I answer!
a|happy|慢慢想，烏龜也不快。|Take your time. Tortoises aren't quick, either.
g|happy|可是他腦筋很快，對不對！|But I bet his brain is!
@ahd
g|idle|嘴巴厲害的，我比較會防。|I'm on my guard with good talkers.
a|idle|你看看他騙不騙得過你。|See if he can fool you.
g|idle|好。試試看。|All right. Let's see him try.
@vellamo
g|happy|嘴巴厲害，肚子又餓？這不是在說我吧？！|A good talker, and always hungry? You don't mean me, do you?!
a|nervous|是烏龜。|It's a tortoise.
g|happy|我坐駱駝的時候，也是揹著一個殼啊！|I carry everything on my back, too, when I travel!
@mizan
g|happy|烏龜殼上有好多格子。每一格都不一樣。|There are lots of little shapes on a tortoise's shell. They're all different.
a|surprised|今天就會說到，為什麼有那些格子。|Today you might find out how they got there.
g|surprised|真的？那我要聽。|Really? Then I want to hear it.
@chandani
g|happy|烏龜！我喜歡烏龜！他好慢，都不會跑掉！|A tortoise! I love tortoises! They're so slow, they never run away!
a|happy|這一隻會飛喔。|This one flies.
g|surprised|會飛？！！|He flies?!!
@shirin
g|happy|吃飯的故事！我聽了會餓的那種嗎？|A story about dinner! Is it the kind that makes you hungry?
a|idle|會。所以我先放了一盤餅乾。|It is. So I've put out some biscuits.
g|happy|你想得好周到！|You think of everything!

# recap
a|idle|前面我說快一點。|I'll go quickly over the first part.
s|sky
a|idle|天上請鳥兒吃大餐。烏龜跟鳥兒借羽毛，也飛上去了。|The birds were invited to a feast in the sky. Tortoise borrowed some feathers, and flew up, too.
a|idle|他取了一個新名字，叫「你們大家」。|He took a new name for himself. It was All of You.
a|idle|主人說：「菜是給你們大家的。」他就全部吃光了。|"The food's for all of you," said the hosts. So he ate the lot.
a|idle|鳥兒把羽毛都拿回去。他下不來，就請鸚鵡帶話給他太太。|The birds took back their feathers. He was stuck, so he asked Parrot to take a message to his wife.
@nadir
g|idle|我們班有人學他。講師叫你們大家做題目，他說他不叫這個。|Somebody in my class tried it. "All of you, do this one," said the teacher, and he said that wasn't his name.
g|happy|結果他多做兩題！說吧！|He got two extra! Go on!
@ahd
g|idle|我記得。先問清楚是給誰的。|I remember. Always ask who it's for.
g|idle|他怎麼下來？說吧。|How does he get down? Go on.
@vellamo
g|happy|我現在訂合約，都寫客人的本名！|I make sure that I put people's real names on contracts now!
g|happy|不准叫「你們大家」！快說！|Nobody's allowed to be called All of You! Go on!
@mizan
g|happy|我數了隔壁的烏龜。大的有十三格。|I counted the squares on next door's tortoise. There are thirteen big ones.
g|idle|再說一次怎麼來的。|Tell me again how they got there.
@chandani
g|happy|我記得！鸚鵡飛下去了！|I remember! Parrot was flying down!
g|nervous|烏龜還在上面！快點，他會冷！|Tortoise is still up there! Hurry, he'll be cold!
@shirin
g|happy|我這次先吃飽才來的！|I had my dinner before I came this time!
g|happy|可以放心聽他吃了！說吧！|So I can bear to hear him eat! Go on!

# 1
s|farmland
a|idle|有一年都沒有下雨，田裡什麼都沒有長。大家都好餓。|One year it didn't rain, and nothing grew in the fields. Everybody was hungry.
a|idle|烏龜餓得走路的時候，殼裡會咚咚響。|Tortoise had got so thin that he rattled inside his shell when he walked.
a|happy|那時候，他的殼是光光滑滑的，像一個碗。|His shell was quite smooth in those days, like a bowl.
a|surprised|有一天，他看到鳥兒都在打扮。原來天上的人請鳥兒去吃大餐。|One day he saw the birds dressing up. The people of the sky had invited them to a feast.
a|idle|烏龜說：「帶我去吧。」鳥兒說：「不要。你每次都騙我們。」|"Take me with you," said Tortoise. "No," said the birds. "You always trick us."
a|nervous|烏龜說：「我以前不好，現在改了。真的。」他說得好誠懇。|"I used to be bad," said Tortoise, "but I've changed. I really have." He said it so nicely.
a|idle|鳥兒心軟了。可是他沒有翅膀。|The birds felt sorry for him. But he hadn't got any wings.
q|烏龜要怎麼上天？|How does Tortoise get up to the sky?
o|抓著老鷹的腳|Hold on to an eagle's feet
a|happy|抓著老鷹上去，希臘的烏龜就是這樣！不過這一隻不是。|Holding on to an eagle is how the Greek tortoise did it! But not this one.
a|surprised|他跟每隻鳥借一根羽毛。只少一根，誰都不會捨不得。|He borrowed one feather from each bird. It was only one, so nobody minded.
o|跟每隻鳥借一根羽毛|Borrow a feather from every bird
a|surprised|一隻借一根，對了！這樣誰都不會捨不得。|One feather from each is right! That way, nobody minds.
o|爬一座很高的山|Climb a very high mountain
a|happy|用爬的話，等他到了，大餐早就吃完了。|If he'd climbed, the feast would have been over long before he got there.
a|surprised|他跟每隻鳥借一根羽毛。只少一根，誰都不會捨不得。|He borrowed one feather from each bird. It was only one, so nobody minded.
q|end
r
a|happy|他用一根一根借來的羽毛，做了兩隻好大的翅膀，什麼顏色都有。|He made two great wings out of borrowed feathers. They had every colour in them.
@nadir
g|surprised|羽毛不夠吧？！他的殼那麼重！|That can't be enough feathers! His shell's so heavy!
g|idle|……除非他真的餓得很瘦。啊，所以故事先說他餓得咚咚響！|…Unless he's really thin. Oh! That's why you said he rattled!
@ahd
g|idle|「我改了。真的。」|"I've changed. I really have."
g|headache|真的改了的人，不會自己說「真的」。|If you've really changed, you don't need to say "really".
@vellamo
g|happy|一人只要一點點，加起來好大一筆！這是集資！|A tiny bit from each, and it adds up to a lot! That's how you raise money!
g|surprised|這隻烏龜懂很多耶！|This tortoise knows a thing or two!
@mizan
g|happy|什麼顏色都有的翅膀。每一根都是別人的。|Wings with every colour in them. And every feather's somebody else's.
g|idle|好漂亮。可是他自己只有一個光光的殼。|They're beautiful. All he's got of his own is a plain shell.
@chandani
g|sad|他餓到會咚咚響……好可憐……|He was so hungry that he rattled… Poor thing…
g|happy|鳥兒好好喔！每隻都借他！|And the birds are so nice! They all lent him one!
@shirin
g|idle|借東西要寫借條。一根羽毛也要寫。|You should always get a receipt. Even for a feather.
g|nervous|我已經在擔心了……大家都好好騙……|I'm worried already… They're all so easy to fool…

# 2
s|sky|wind
a|happy|大家一起往上飛。烏龜第一次看到雲的上面。|Up they all flew. Tortoise had never seen the top of a cloud before.
a|happy|他一路說笑話，說故事。鳥兒都搶著飛在他旁邊。|He told jokes and stories all the way. The birds all wanted to fly next to him.
a|idle|鳥兒說：「他好會說話。到了上面，讓他代表我們吧。」|"He's such a good talker," said the birds. "When we get there, he should speak for us."
a|idle|烏龜說：「好啊。可是有一個規矩，你們一定要知道。」|"I'd be glad to," said Tortoise. "But there's a custom that you ought to know about."
a|idle|烏龜說：「去吃大餐，每個人都要取一個新名字。」|"When you go to a great feast," said Tortoise, "everybody has to take a new name."
a|happy|鳥兒從來沒聽過，可是覺得好好玩，就都取了一個。|The birds had never heard of it. But it sounded fun, so they each chose one.
a|happy|有的叫天的兒子，有的叫早上的風。最後輪到烏龜。|One was Son of the Sky, and one was Morning Wind. Then it was Tortoise's turn.
q|烏龜的新名字是什麼？|What's Tortoise's new name?
o|鳥的國王|King of the Birds
a|happy|叫國王的話，鳥兒會生氣，把他丟下去。他要更小心。|If he'd said king, the birds would have dropped him. He was more careful than that.
o|好餓好餓|Very Very Hungry
a|happy|好餓好餓！好誠實。他要是這麼老實，就沒有這個故事了。|Very Very Hungry! That's honest. If he were that honest, there'd be no story.
o|你們大家|All of You
a|surprised|「你們大家」，對了！你怎麼想得到這個？|All of You is right! How did you ever think of that?
q|end
@nadir
g|idle|一定有原因。取名字是為了等一下要用。|There's got to be a reason. He needs that name for something.
g|happy|我要叫北極星！這樣大家迷路都會找我！|I'd be the North Star! Then everybody would look for me when they got lost!
@ahd
g|angry|突然多出來的規矩，要小心。|Watch out for rules that turn up out of nowhere.
g|idle|我不取。我用我的名字。|I wouldn't take one. I'll use my own.
@vellamo
g|happy|我要叫「下次打折」！|I'd be Discount Next Time!
g|idle|不過他說「你們一定要知道」的時候，我背上涼了一下。|But when he said "you ought to know about", I got a chill down my back.
@mizan
g|idle|早上的風。這個名字好。|Morning Wind. That's a good name.
g|happy|我想叫沒有角的形狀。|I'd like to be Shape With No Corners.
@chandani
g|happy|我要叫小驢子的媽媽！不對，要叫勇敢的傭兵！|I'd be Mother of Donkeys! No, wait, Brave Mercenary!
g|nervous|可以取兩個嗎？|Can you have two?
@shirin
g|happy|我要叫月亮旁邊的那一個！|I'd be The One Beside the Moon!
g|surprised|等一下，誰會看到新名字？主人會照名字發菜嗎？|Wait. Who's going to hear these names? Do the hosts serve people by name?
@then
r
a|happy|他說：「我叫『你們大家』。」鳥兒只覺得這個名字好怪。|"I'll be All of You," he said. The birds thought that it was an odd name, and that was all.

# 3
s|sky
a|idle|天上的人看到他們，好高興。看到烏龜，還以為他是鳥的國王。|The people of the sky were delighted to see them. They took Tortoise for the king of the birds.
a|happy|烏龜說了一段好漂亮的話，謝謝主人。鳥兒都好得意。|Tortoise made a lovely speech to thank them. The birds felt very proud.
a|happy|菜端上來了。有熱湯，有魚有肉，有山藥泥，還有一大壺椰子酒。|Then came the food. There was hot soup, and meat and fish, and mashed yam, and a great pot of palm wine.
a|idle|鳥兒好幾個月沒有吃飽了，全都盯著看。|The birds hadn't had a proper meal for months. They couldn't take their eyes off it.
a|idle|主人說：「請用。」這時候，烏龜站起來，問了主人一句話。|"Please, eat," said the hosts. And just then Tortoise stood up, and asked them a question.
q|烏龜問了什麼？|What did Tortoise ask?
o|「這些是給誰的？」|"Who's all this for?"
a|surprised|「給誰的」，就是這一句！你想通他的名字了嗎？|"Who's it for" is the one! Have you worked out his name yet?
o|「可以帶回家嗎？」|"Can we take some home?"
a|happy|喀麥隆的鳥兒就想帶回家！可是他問的是，這些是給誰的。|The birds in Cameroon wanted to take some home. But what he asked was, who's all this for?
o|「這個會辣嗎？」|"Is it spicy?"
a|happy|會不會辣也很重要。可是他問的是，這些是給誰的。|That's worth knowing, too. But what he asked was, who's all this for?
q|end
r
a|idle|主人笑著說：「當然是給你們大家的！」|"Why," said the hosts, smiling, "it's for all of you!"
a|happy|烏龜轉頭對鳥兒說：「聽到了嗎？是給『你們大家』的。那是我。」|Tortoise turned to the birds. "Did you hear?" he said. "It's for All of You. That's me."
a|sad|他說鳥兒的菜等一下才會來。然後他坐下來，全部吃光了。|He told them that theirs would come later. Then he sat down, and ate everything.
@nadir
g|surprised|啊——！！名字是這樣用的！！|Aaah!! That's what the name was for!!
g|happy|好過分！可是好聰明！主人說的每一個字都是真的！|That's so mean! And it's so clever! Every word the hosts said was true!
@ahd
g|angry|他們餓了好幾個月。他知道。他也餓過。|They'd been hungry for months. He knew that. He'd been hungry, too.
g|angry|餓過的人，不可以這樣。|If you've been hungry, you don't do that.
@vellamo
g|surprised|他沒有說謊！一個字都沒有！這才可怕！|He didn't tell a lie! Not one! That's what's so scary!
g|idle|合約裡的「大家」是誰，真的要寫清楚。我背上又涼了。|You really do have to write down who "all" is in a contract. There goes my back again.
@mizan
g|surprised|同一句話。主人說的是一個圓，烏龜聽成一個點。|It's the same words. The hosts meant a circle, and Tortoise made it a dot.
g|sad|圓裡面的人，全部都不見了。|And everyone in the circle disappeared.
@chandani
g|angry|騙人！！那是大家的！！大家！！|That's cheating!! It was for everybody!! Everybody!!
g|sad|鳥兒的肚子怎麼辦……|What about the birds' poor tummies…
@shirin
g|angry|羽毛還是跟他們借的！！穿著人家的羽毛吃人家的飯！！|He's even wearing their feathers!! He's got their feathers on, and he's eating their dinner!!
g|nervous|……我生氣的時候會餓。餅乾給我。|…I get hungry when I'm angry. Pass me the biscuits.

# 4
s|sky-dusk
a|idle|烏龜吃得好飽，殼都快要塞不下了。他剩了一點骨頭給鳥兒。|Tortoise ate till he hardly fitted in his shell. He left the birds a few bones.
a|sad|有幾隻鳥吃了骨頭。有幾隻寧願餓著。|Some of them ate the bones. Some would rather go hungry.
a|idle|鳥兒沒有在主人面前吵架。他們說了謝謝，一起走到天的邊邊。|The birds didn't make a scene in front of the hosts. They said thank you, and walked to the edge of the sky.
a|sad|我總會想到主人。他們煮了一整天，還以為每個人都吃飽了。|I always think of the hosts. They'd cooked all day, and they thought that everyone had eaten well.
a|idle|烏龜拍拍肚子說：「好了，我們回家吧！」|Tortoise patted his stomach. "Right," he said. "Let's go home!"
a|idle|鳥兒看著他，全部沒有說話。然後鸚鵡走過來了。|The birds looked at him, and nobody spoke. Then Parrot walked up to him.
q|鳥兒做了什麼？|What did the birds do?
o|一起罵他|They all shouted at him
a|happy|用罵的，他一定罵得贏。鳥兒這次沒有要跟他比嘴巴。|He'd have won a shouting match. This time they weren't going to use words.
a|surprised|鳥兒把自己的羽毛拿回來了。沒有羽毛，他就飛不了。|They took back their own feathers. Without them, he couldn't fly.
o|把他關在天上|They locked him up in the sky
a|happy|不用關。只要做一件小事，他自己就走不了了。|They didn't need to. One small thing, and he couldn't go anywhere.
a|surprised|鳥兒把自己的羽毛拿回來了。沒有羽毛，他就飛不了。|They took back their own feathers. Without them, he couldn't fly.
o|把羽毛拿回來|They took back their feathers
a|surprised|拿回羽毛，對了。本來就是借的。|Took them back is right. They'd only lent them.
q|end
@nadir
g|idle|他忘記一件事。翅膀不是他的。|He's forgotten something. Those wings aren't his.
g|nervous|從那麼高的地方……我不敢算。|From that high up… I don't want to work it out.
@ahd
g|idle|沒有在主人面前吵。鳥兒很有禮貌。|They didn't fight in front of the hosts. Those birds have manners.
g|idle|出了門再算。這樣對。|Settle it outside. That's the right way.
@vellamo
g|happy|來了來了！要收賬了！|Here it comes! Time to pay up!
g|idle|他忘記了，他身上每一樣東西都有主人。|He forgot that everything he's wearing belongs to somebody.
@mizan
g|idle|他們沒有說話。安靜的時候，形狀會變清楚。|They didn't speak. Shapes get clearer when it's quiet.
g|happy|我猜，翅膀要變回一根一根了。|I think those wings are about to turn back into feathers.
@chandani
g|sad|只剩骨頭……還是有鳥兒吃了……牠好餓……|Only bones… And some of them ate them… They were so hungry…
g|angry|烏龜！我本來喜歡你的！|Tortoise! I used to like you!
@shirin
g|sad|主人還以為大家都吃飽了……這個好難過……|And the hosts thought that everyone had eaten… That's so sad…
g|angry|寧願餓著的那幾隻，我請你們吃飯！|Those ones who'd rather go hungry, dinner's on me!
@then
r
a|surprised|一隻一根，剛好拿完。烏龜站在那裡，身上只剩一個光光的殼。|One feather each, and they were all gone. There stood Tortoise, with nothing on but his plain, smooth shell.

# 5
s|sky-dusk|wind
a|nervous|烏龜看看下面。好高，看不到自己的家。|Tortoise looked down. It was so high up that he couldn't see his house.
a|idle|他說：「拜託，誰幫我帶一句話給我太太？」|"Please," he said, "will somebody take a message to my wife?"
a|idle|鳥兒一隻一隻飛走了，沒有人理他。|One by one, the birds flew off. Nobody answered.
a|idle|最後只剩下鸚鵡。鸚鵡是最生氣的那一個。|In the end only Parrot was left. Parrot was the angriest of them all.
a|surprised|鸚鵡想了一下，忽然說：「好啊。我幫你說。」|Parrot thought for a moment. "All right," he said suddenly. "I'll tell her."
a|sad|烏龜好感動。我每次都想提醒他一下。|Tortoise was so touched. I always want to give him a warning.
q|烏龜要太太做什麼？|What does he want his wife to do?
o|搬一個好長的梯子|Fetch a very long ladder
a|happy|梯子要搬到天上，他太太可能會搬到明年。他想到的是用跳的。|She'd still be carrying it next year. No, his idea was to jump.
o|把軟的東西都搬出來|Bring out everything soft
a|surprised|軟的東西，對了！鋪得厚厚的，他就可以跳下來。|Everything soft is right! If she piled it up thick, he could jump.
o|上來一起吃|Come up and eat, too
a|happy|他都吃光了，來了也沒有。他想到的是用跳的。|He's eaten it all, so there's nothing left. No, his idea was to jump.
q|end
@nadir
g|nervous|最生氣的那一個，忽然說好。這個不對。|The angriest one suddenly says yes. That isn't right.
g|idle|鸚鵡最會學人家說話。可是沒有人規定要學得一樣。|Parrots are good at repeating things. But nobody said they've got to get it right.
@ahd
g|idle|他騙人的時候用嘴巴。現在要靠別人的嘴巴。|He tricked them with words. Now he's got to rely on somebody else's.
g|headache|我不會找最生氣的那一個。|I wouldn't have asked the angriest one.
@vellamo
g|nervous|託人帶話最可怕了！帶到的時候都長得不一樣！|Sending a message by somebody else is the worst! It never arrives the same shape!
g|happy|要寫下來啊！寫下來還要蓋章！|Write it down! Write it down, and put a seal on it!
@mizan
g|idle|一句話要走好長一段路。從天上，到地上。|That's a long way for a sentence to go. All the way from the sky.
g|idle|路上可以改變形狀。|It could change shape before it gets there.
@chandani
g|happy|鸚鵡答應了！鸚鵡好好喔！|Parrot said yes! Parrot's so nice!
a|nervous|……嗯。|…Mm.
g|nervous|你剛才「嗯」得好奇怪。|That was a funny "mm".
@shirin
g|nervous|「好啊，我幫你說」……這個口氣我認得！|"All right, I'll tell her…" I know that tone of voice!
g|nervous|我朋友這樣說的時候，都沒有好事！|When my friends say it like that, it's never good!
@then
r
a|idle|烏龜說：「叫她把軟的東西，全部搬到院子裡。」鸚鵡飛走了。|"Tell her to bring everything soft in the house out into the yard," said Tortoise. And Parrot flew down.

# fork
a|idle|烏龜一個人在天上等。他後來怎麼下來，每個地方說得不一樣。|So Tortoise waited up there, all alone. How he gets down depends on who's telling it.
a|happy|這些結局有一個地方一樣。都是因為一句話。|There's one thing that's the same in all of them. It comes down to a few words.
a|idle|你想聽哪一個？|Which one would you like?

# end shell
s|private-courtyard-dusk
a|surprised|鸚鵡對烏龜太太說：「他要你把家裡硬的東西，全部搬出來。」|"He wants you to bring out everything hard in the house," said Parrot to Tortoise's wife.
a|idle|太太覺得奇怪，還是照做了。鋤頭、鍋子、石磨，堆滿了院子。|She thought it was odd, but she did it. Hoes, and pots, and the grinding stone: she filled the whole yard.
s|sky-dusk|wind
a|idle|烏龜從天上看下去。好遠，只看到太太搬了好多東西出來。|Tortoise looked down from the sky. It was so far that he could only see her carrying out a great many things.
a|happy|他說：「太好了！」閉上眼睛就跳了。|"Splendid!" he said. He shut his eyes, and jumped.
s|private-courtyard-dusk
a|surprised|砰！整個村子都聽到了。|Crash! The whole village heard it.
a|nervous|他沒有死。可是那個光光滑滑的殼，碎成了好多片。|He wasn't killed. But that smooth, shiny shell was in pieces.
a|idle|太太請來最好的醫生，把殼一片一片黏回去。|His wife sent for the best doctor there was. He stuck the shell back together, bit by bit.
a|happy|所以烏龜的殼到現在，還是一格一格的。|And that's why a tortoise's shell is all in little pieces, even now.
@after
a|sad|他太太搬了一整個下午。她以為她在幫他。|His wife carried things out all afternoon. She thought that she was helping.
a|sad|後來聽到那一聲，最害怕的應該是她。|When she heard that crash, she must have been more frightened than anyone.
@nadir
g|happy|軟的跟硬的！只差一個字！|Soft and hard! It's only one word!
a|happy|嗯。烏龜自己也只用了一個名字。|Mm. All Tortoise used was one name.
g|happy|所以他們打平了！一個詞換一個詞！|So they're even! A word for a word!
g|idle|可是我覺得黏起來比較好看。以前光光的，什麼都沒有。|I think it looks better stuck together, though. It was so plain before.
a|idle|他每天揹著，自己看不到。|He carries it every day, and he can't see it.
g|idle|那要有人跟他說啊。說他的背後很好看。|Then somebody ought to tell him that it looks nice from behind.
@ahd
g|idle|他太太沒有做錯什麼。|His wife didn't do anything wrong.
a|sad|嗯。|Mm.
g|headache|鸚鵡要氣烏龜，不該用她的手。|If Parrot's angry with Tortoise, he shouldn't use her to do it.
a|surprised|……大家聽到這裡都拍手。沒有人說過這個。|…Everybody claps at this part. Nobody's ever said that.
g|idle|她後來還幫他請醫生。|And then she went and got him a doctor.
g|idle|烏龜欠她最多。|She's the one he owes the most to.
@vellamo
g|happy|哈哈哈砰！活該！我等這一聲等好久了！|Ha ha ha, crash! Serves him right! I've been waiting for that!
g|idle|不過醫生的錢誰付？|Who paid the doctor, though?
a|nervous|……書上沒有寫。|…The book doesn't say.
g|happy|一定是記在「你們大家」的賬上！|I bet it went on All of You's bill!
a|happy|那還是他自己付。|Then he'd be paying for it himself.
g|happy|對！這個名字終於派上正當用場了！九十五分！|Exactly! That name's finally being used honestly! Ninety-five!
@mizan
g|surprised|原來格子是裂開的地方。|So the lines are where it broke.
a|idle|嗯。一片一片黏起來的。|Mm. It was all stuck back together.
g|happy|那我畫了好多次的，是他摔下來的那一天。|Then what I've been drawing, all this time, is the day he fell.
a|surprised|……這樣說，好像有一點痛。|…When you put it like that, it hurts a bit.
g|idle|現在不痛了。變成花紋了。|It doesn't hurt now. It's a pattern.
g|happy|我覺得，光滑的那個不是他。這個才是。|I don't think the smooth one was really him. This one is.
@chandani
g|surprised|啊！鸚鵡騙人！他說硬的！！|Oh! Parrot lied! He said hard!!
a|nervous|嗯。他太生氣了。|Mm. He was very angry.
g|sad|烏龜會痛……雖然他很壞……可是還是會痛……|Tortoise must have been hurt… He was bad… But it still hurts…
a|idle|醫生幫他黏好了。|The doctor mended him.
g|happy|那以後看到烏龜，我要輕輕摸！一格一格摸！|Then when I see a tortoise, I'm going to pat him very gently! One square at a time!
g|idle|然後叫他不可以再用那個名字了。|And tell him he's not to call himself All of You any more.
@shirin
g|surprised|「硬的東西」！！我就說那個口氣有問題！！|"Everything hard"!! I told you there was something in that voice!!
a|happy|你聽出來了。|You spotted it.
g|sad|可是太太好可憐喔……石磨那麼重，她還搬出來……|But his poor wife… That grinding stone's so heavy, and she dragged it out…
g|idle|她心裡一定想，我先生又在搞什麼。可是還是搬了。|She must've thought, what's he up to now? But she did it anyway.
a|idle|你覺得她後來有生氣嗎？|Do you think she was cross with him?
g|happy|有！一邊黏一邊罵！黏一片罵一句！|Yes! She'd have scolded him the whole time! One telling-off for every piece!

# end feet
s|private-courtyard
a|idle|烏龜後來怎麼下來的，這裡就不說了。反正，他下來了。|I'll skip over how he got down in this one. Anyway, he got down.
a|happy|過了不久，換鳥兒請客。這次就在地上，誰都可以來。|A little later it was the birds who gave a feast. It was on the ground this time, and anyone could come.
a|happy|菜擺了好長一排。烏龜聞到香味，馬上就來了。|There was a long row of dishes. Tortoise smelled them, and came straight away.
a|idle|鳥兒說：「歡迎！我們有一個規矩。腳要乾淨，才可以坐下來吃。」|"Welcome!" said the birds. "We've got a custom, too. You have to have clean feet before you sit down."
a|idle|鳥兒飛去河邊洗腳，又飛回來，腳一點都沒有髒。|They flew to the river, washed their feet, and flew back. Their feet were perfectly clean.
s|farmland
a|nervous|烏龜也去洗了。可是他要用走的回來。走到的時候，腳又都是泥巴。|Tortoise went and washed his. But he had to walk back. By the time he got there, they were covered in mud.
a|nervous|他再去洗一次，又走回來，又髒了。再去一次，還是髒的。|He went and washed again, and walked back, and they were muddy again. He tried once more. Still muddy.
a|idle|等他第四次走回來，盤子已經空了。|When he came back the fourth time, the plates were empty.
@after
a|sad|河邊那條路，他來回走了好幾趟。平常他最不喜歡走路了。|He went up and down that path to the river, again and again. And he hates walking.
a|idle|這一句是我自己加的：小鳥「早上的風」留了一塊山藥在路邊。|This line's my own: the little bird called Morning Wind left a piece of yam for him by the path.
@nadir
g|happy|他們學會了！用規矩騙人！跟他學的！|They've learned how to do it! They tricked him with a rule! They got it from him!
a|happy|嗯。他是老師。|Mm. He taught them.
g|idle|可是這題有解耶。他可以拿一塊布，走到了再擦腳。|But there's a way round it, you know. He could take a cloth, and wipe his feet when he got there.
a|surprised|……對耶。|…So he could.
g|happy|或是叫太太揹他！他那麼聰明，怎麼沒有想到？|Or get his wife to carry him! He's so clever. Why didn't he think of it?
g|idle|……可能餓的時候，腦筋就不好了。|…Maybe you can't think when you're hungry.
@ahd
g|idle|鳥兒沒有打他，也沒有罵他。|The birds didn't hit him, or shout at him.
a|idle|只是讓他也餓一次。|They just let him go hungry, once.
g|idle|一次就好。不要第二次。|Once is enough. Not twice.
a|happy|你喜歡這個？|Do you like this one?
g|idle|留山藥的那隻，我喜歡。|I like the one who left the yam.
g|happy|生完氣，還記得他會餓。|It got over being angry, and remembered that he'd be hungry.
@vellamo
g|happy|哈哈！用規矩打敗定規矩的人！漂亮！|Ha! Beat the rule-maker with a rule! Beautiful!
g|idle|這種我遇過。進城要繳鞋子稅，結果我的駱駝有四隻腳。|It's happened to me. There was a town with a tax on shoes, and they counted my camel's four feet.
a|surprised|真的？|Really?
g|happy|真的！我就說牠沒有穿鞋，是光腳！省了一大筆！|Really! I said she wasn't wearing any, she was barefoot! It saved me a fortune!
a|happy|……烏龜應該請你幫忙。|…Tortoise should have asked you.
g|happy|他付不起！這個結局九十分！|He couldn't afford me! Ninety for this ending!
@mizan
g|idle|一條路，走過去，走回來，走過去，走回來。|One path. There and back, and there and back.
a|idle|嗯。每次都一樣。|Mm. It's the same every time.
g|happy|不一樣。那條路上會有好多腳印。|It isn't. There'd be a lot of footprints on that path.
a|surprised|……對。只有他的。|…That's true. And only his.
g|idle|鳥兒洗得好乾淨，可是沒有留下腳印。|The birds' feet were so clean. But they didn't leave any prints.
g|happy|我會想畫烏龜的那條。|I'd rather draw Tortoise's path.
@chandani
g|sad|他走了四趟耶……烏龜走路那麼慢……|He went four times… And tortoises are so slow…
a|sad|嗯。|Mm.
g|idle|他有錯。可是第三趟的時候，我就想叫他坐下了。|He was bad. But by the third time, I wanted to tell him to sit down.
a|idle|小鳥有留山藥給他。|The little bird did leave him some yam.
g|happy|太好了！那隻鳥叫早上的風！我記得牠！|Hooray! That's Morning Wind! I remember that one!
g|happy|烏龜吃到，一定會說對不起！|I bet Tortoise said sorry when he found it!
@shirin
g|happy|這個好！沒有人受傷，可是好解氣！|This is a good one! Nobody gets hurt, and it's so satisfying!
a|happy|你剛才好生氣。|You were very angry before.
g|idle|因為他穿人家的羽毛嘛。現在他踩自己的泥巴，剛剛好。|Well, he had other people's feathers on. Now he's got his own mud on. It's just right.
g|happy|而且四趟耶！吃那麼飽，也該走一走！|And four trips! After a dinner like that, he needed the walk!
a|happy|山藥那一段，你喜歡嗎？|Did you like the bit about the yam?
g|sad|喜歡……我餅乾也想分他一塊了……|I did… Now I want to give him a biscuit, too…

# end stick
s|sky
a|idle|這一個從印度來。那裡也有一隻愛說話的烏龜，要靠鳥兒帶他。|This one's from India. They've got a talkative tortoise there, too, who needs the birds to take him home.
a|happy|我把兩個故事接在一起了，剛剛好。|I've joined the two stories together. They fit.
a|idle|有兩隻雁心軟，飛回來找他。雁說：「你咬住這根棍子的中間。」|Two geese felt sorry for him, and came back. "Bite on the middle of this stick," they said.
a|idle|雁又說：「我們咬兩頭，帶你飛。可是你一路上都不可以說話。」|"We'll take the ends," they said, "and fly you home. But you mustn't say a word all the way."
s|sky|wind
a|happy|他們就飛了。烏龜咬著棍子，真的一句話都沒有說。|And off they flew. Tortoise bit on the stick, and he didn't say a single word.
a|idle|飛過一個村子，小孩指著天上喊：「看！兩隻雁在搬一隻烏龜！」|They flew over a village. "Look!" the children shouted. "Two geese are carrying a tortoise!"
a|nervous|烏龜好想說：「不是搬！是我請他們帶我的！」他忍住了。|"They aren't carrying me! I hired them!" Tortoise wanted to say. He held it in.
a|nervous|小孩又喊：「好好笑喔！」烏龜忍不住了。|"Doesn't he look silly!" shouted the children. And Tortoise couldn't bear it.
a|sad|他張開嘴巴，說：「你們——」|He opened his mouth. "You—" he said.
@after
a|sad|故事就停在那裡。他想說什麼，沒有人知道。|The story stops there. Nobody knows what he was going to say.
a|sad|那兩隻雁還咬著棍子，飛了一段，才發現變輕了。|The two geese were still holding the stick. They'd flown on a little way before they noticed how light it was.
@nadir
g|surprised|「你們——」！！「你們大家」！！|"You—"!! Like "All of You"!!
a|surprised|……啊。|…Oh.
g|happy|他本來想說的，就是他自己的名字！對不對！|He was going to say his own name! Wasn't he!
a|surprised|我把兩個故事接起來的時候，沒有發現這個。|I didn't notice that, when I joined the two stories.
g|happy|我發現的！這個要寫在頁邊！寫我的名字！|I noticed it! Put it in the margin! With my name on it!
a|happy|好。寫「Nadir 發現的」。|All right. "Noticed by Nadir."
@ahd
g|idle|兩隻雁飛回來找他。|Those two geese came back for him.
a|sad|嗯。他們也餓了肚子。|Mm. They'd gone hungry, too.
g|idle|條件只有一個。他也做到了那麼遠。|There was only one condition. And he got that far with it.
a|sad|差一點就到家了。|He was nearly home.
g|idle|被笑的時候不回嘴，很難。我也常常忍不住。|It's hard not to answer when people laugh at you. I can't always do it, either.
a|surprised|你嗎？|You can't?
g|headache|……我只是沒有張開嘴巴。|…I just don't open my mouth.
@vellamo
g|surprised|啊啊啊閉嘴！！你閉嘴就到家了！！|Aaargh, shut up!! Just shut up, and you'll be home!!
a|happy|你剛才也叫得好大聲。|You were rather loud just then.
g|nervous|……對。我也到不了家。|…True. I'd never get home, either.
g|idle|我第一次出門，領隊叫我一整天不要講話，我撐到早上。|On my first trip the leader told me not to talk for a whole day. I lasted till breakfast.
a|idle|然後呢？|And then?
g|happy|然後他就習慣了！九十二分！扣的是我自己心虛！|And then he got used to me! Ninety-two! I took some off because it's a bit too close to home!
@mizan
g|idle|一根直的棍子。兩隻鳥，一隻烏龜。好穩的樣子。|One straight stick. Two birds, and a tortoise. It's nicely balanced.
a|sad|嗯。他一開口就沒有了。|Mm. Until he opened his mouth.
g|idle|下面的小孩也看到那個形狀。他們只是覺得好玩。|The children saw the shape, too. They just thought it was funny.
g|sad|他如果不解釋，那個形狀就會一直在天上。|If he hadn't tried to explain, it'd still be up there.
a|idle|你被人家看的時候，不會想解釋嗎？|Don't you want to explain, when people stare?
g|happy|不會。讓他們看。我繼續飛。|No. I let them look. I keep flying.
@chandani
g|surprised|掉下去了？！！|He fell?!!
a|nervous|……嗯。故事沒有說掉在哪裡。|…Mm. The story doesn't say where.
g|happy|掉在水裡！印度有好多水！我知道！|In the water! There's lots of water in India! I should know!
a|idle|你是那裡來的，你說了算。|You're from there. I'll take your word for it.
g|happy|撲通！然後他就游泳回家了！|Splash! And then he swam home!
g|idle|烏龜在水裡，就不用羽毛，也不用棍子了。|And a tortoise in the water doesn't need feathers. Or a stick.
a|surprised|……這個結局好好。|…That's a lovely ending.
@shirin
g|nervous|我不行。我一定第一個村子就掉下去了。|I couldn't do it. I'd have fallen off over the very first village.
a|happy|你可以忍多久？|How long could you last?
g|happy|現在試！（緊緊閉上嘴巴）|Let's try it now! (pressing her lips together)
a|idle|……今天的餅乾是杏仁的喔。|…They're almond biscuits today, by the way.
g|surprised|杏仁的？！你剛才怎麼沒有說！|Almond?! Why didn't you say so!
a|happy|掉下去了。|And down you go.
g|angry|不公平！！那兩隻雁也沒有給他餅乾啊！！|That's not fair!! Those geese never offered him a biscuit!!
`
});
