/* 〈借來的身體〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js */
TEA.stories.push({
  id: 'borrowed-body',
  title: '借來的身體|The Borrowed Body',
  blurb: '她只肯嫁全國最好看的人。市集上真的來了一個，只是每一樣都要還。|She\'ll only marry the handsomest man in the land. One turns up at the market. But every bit of him has to be given back.',
  region: 'africa', place: '奈及利亞與獅子山|Nigeria and Sierra Leone',
  origin: '奈及利亞南部卡拉巴爾一帶的故事。一九一〇年，在當地工作的英國官員戴瑞爾把它收進《南奈及利亞民間故事》。書裡的女孩叫阿菲翁。|A story from around Calabar, in southern Nigeria. Elphinstone Dayrell, a British official working there, included it in his Folk Stories from Southern Nigeria in 1910. The girl in his version is called Afiong.',
  history: '西非許多地方都有相近的故事。獅子山的滕內人說，他借來的每一樣都只有一半，救人的是生病的弟弟。這個弟弟還跟著說故事的人渡過大海，在牙買加變成一隻蟑螂，躲在船上去救姊姊。奈及利亞的版本最後勸人聽父母的話，別的版本則勸人不要趕走跟在後面的小孩。|Similar tales are told in many parts of West Africa. Among the Temne of Sierra Leone he borrows only half of everything, and it\'s the girl\'s sick little brother who saves her. That brother crossed the ocean with the storytellers. In Jamaica he turns into a cockroach and hides in the boat to rescue his sisters. The Nigerian version ends by telling girls to obey their parents. Others say you should never drive away a child who follows you.',
  parts: ['三個條件', '四個朋友', '那條線', '空的水缸', '有人敲門'],
  endings: [
    { id: 'wind', title: '兩陣風|Two Winds', hint: '奈及利亞的說法：第一陣太大了。|As told in Nigeria: the first one\'s too strong.', source: '奈及利亞南部的故事|a tale from southern Nigeria' },
    { id: 'net', title: '用漁網打水|Water in a Fishing Net', hint: '獅子山的說法：弟弟偷偷跟在後面。|As told in Sierra Leone: her little brother follows behind.', source: '獅子山滕內人的故事|a Temne tale from Sierra Leone' },
    { id: 'voice', title: '沒有借的那一樣|The One Thing He Didn\'t Borrow', hint: 'Ariadne 自己寫的：她問了他一個問題。|Ariadne\'s own: she asks him a question.', source: 'Ariadne 的頁邊註|Ariadne\'s marginalia' }
  ],
  script: `
# open
a|idle|今天的故事，是從大沙漠的南邊傳過來的。|Today's story comes from south of the great desert.
a|nervous|有一位新郎，他身上的東西都是借來的。|There's a bridegroom in it, and everything he's got is borrowed.
@nadir
g|idle|衣服和鞋子都是借的？|His clothes and shoes?
a|nervous|還有手和腳。|And his arms and legs.
g|surprised|手和腳可以借？！怎麼裝上去？！|You can borrow arms and legs?! How do they go on?!
@ahd
g|idle|借了東西，要還。|If you borrow a thing, you give it back.
a|idle|他都有還。|He does. All of it.
g|happy|好。那我先不討厭他。|Good. Then I won't dislike him yet.
@vellamo
g|happy|全部都是借的？那跟我第一次擺攤一樣！|All borrowed? That's just like my first market stall!
a|happy|桌子也是借的？|Even the table?
g|happy|連客人都是我朋友裝的！|Even the customers were friends of mine!
@mizan
g|idle|借來的東西，邊邊會不太合。|Borrowed things don't quite fit at the edges.
a|surprised|你還沒有聽，就知道了。|You haven't even heard it yet, and you know.
g|happy|嗯。看邊邊就好。|Mm. You just look at the edges.
@chandani
g|happy|我也有借過！我借過阿姨的大鍋子！|I've borrowed things, too! I borrowed a lady's big pot once!
a|idle|有還給她嗎？|Did you give it back?
g|nervous|有……裡面多了一隻小驢子的腳印。|Yes… There was a baby donkey's hoofprint in it.
@shirin
g|lovestruck|新郎！今天有婚禮！|A bridegroom! There's a wedding today!
a|nervous|有是有……|Well, there is…
g|happy|那就好！其他的等一下再說！|Then that's all right! We'll deal with the rest later!

# recap
a|idle|前面你還記得吧。我說快一點。|You remember the first part, I think. I'll be quick.
s|cave-dusk
a|idle|阿菲翁只肯嫁給全國最好看的人。這件事傳到了靈界。|Afiong would only marry the handsomest man in the land. Word of it reached the spirit world.
a|idle|有一顆骷髏頭，向四個朋友借了臉、身體、手臂和腿，去娶了她。|A skull borrowed a face, a body, arms and legs from four friends, and went and married her.
a|idle|回家的路上，朋友一個一個來把東西要回去。只剩下他自己。|On the way home, his friends came one by one and took them back. That left only him.
a|idle|她想回家，他說不行。她天天照顧他的老媽媽，老媽媽把她藏起來。|She wanted to go home. He said no. She looked after his old mother, and the old mother kept her hidden.
a|nervous|靈界的人會吃活人。今天晚上，已經有人來敲過門了。|The spirits eat living people. And tonight, someone's come knocking.
@nadir
g|idle|我量過了。我左手比右手短一點點。|I measured. My left arm's a tiny bit shorter than my right.
g|happy|所以就算是自己的，也不一定剛好！好，你說！|So even your own don't always match! All right, go on!
@ahd
g|idle|她說要回家。那句話我還記得。|She said she wanted to go home. I haven't forgotten.
g|idle|今天要讓她回去。|She's to get there today.
@vellamo
g|nervous|我現在看到太好看的人，都會先看他的脖子有沒有接縫！|Whenever I see someone too good-looking now, I check his neck for a seam!
g|happy|目前都沒有！快說！|None so far! Go on!
@mizan
g|happy|我畫了一顆頭。圓的，兩個洞。|I drew a head. Round, with two holes.
g|idle|大家都說可怕。我覺得剛剛好。|Everybody says it's frightening. I think it's just right.
@chandani
g|nervous|老媽媽的水缸，現在有沒有水？|Is there water in the old mother's jar?
g|happy|我今天早上幫隔壁婆婆裝滿了！好，你說！|I filled up the old lady's next door this morning! All right, go on!
@shirin
g|idle|我把我的三個條件抄下來，貼在抽屜裡了。|I've copied out my three conditions and stuck them in my drawer.
g|nervous|後面加了一行：「不可以是借的。」你快說！|I've added a line: "Must not be borrowed." Go on!

# 1
s|private-courtyard
a|idle|南邊有一座港口城市。有個女孩叫阿菲翁，長得很美。|There's a port town in the south, and a girl lived there called Afiong. She was very beautiful.
a|idle|好多人來提親，有年輕人，也有很有錢的老先生。她都不要。|All sorts of men came asking for her, young ones and rich old ones. She wouldn't have any of them.
a|idle|她說：「我要嫁全國最好看的人。要年輕強壯，還要真心對我。」|"I'll marry the handsomest man in the land," she said. "Young and strong, and he has to truly love me."
a|idle|爸媽勸了好多次，都沒有用。大家都說她太驕傲了。|Her parents pleaded with her, but it was no use. Everyone said she was too proud.
a|sad|我每次都覺得，她開的條件一點都不過分。|I always think there's nothing wrong with what she asked for.
a|idle|這件事越傳越遠，傳到了靈界。靈界是死去的人住的地方。|Word of it spread farther and farther, till it reached the spirit world, where the dead live.
a|idle|那裡有一顆骷髏頭。他心想：「我也想去看看她。」|There was a skull there. "I'd like to go and see her," he thought.
@nadir
g|surprised|骷髏頭沒有耳朵！他是怎麼聽到的？！|Skulls haven't got ears! How did he hear about it?!
g|happy|啊，骨頭也會傳聲音！你敲敲看自己的頭就知道！|Oh, but bone carries sound! Knock on your own head, and you'll see!
@ahd
g|idle|她把要的東西說得很清楚。這樣很好。|She said clearly what she wanted. That's good.
g|angry|來提親的人都在說自己多有錢。有人回答過「真心」那一樣嗎？|They all talked about their money. Did any of them say a word about truly loving her?
a|sad|書上沒有。|Not in the book.
@vellamo
g|happy|「全國最好看的人」！話不可以說這麼滿！一說就會出事！|"The handsomest man in the land"! You can't go saying things like that! It's asking for trouble!
g|nervous|結果聽到的還是一顆頭！|And the one who hears it is a head!
@mizan
g|happy|骷髏頭的形狀很好。圓圓的，有兩個洞，風可以進去。|A skull's a good shape. It's round, with two holes, and the wind can get in.
g|idle|他自己可能不知道。|He may not know that.
@chandani
g|surprised|骷、骷髏頭？！|A s-skull?!
a|idle|他只是聽說了她。還沒有做什麼。|He's only heard about her. He hasn't done anything yet.
g|nervous|……他自己一個人住嗎？|…Does he live all by himself?
@shirin
g|lovestruck|我懂她！好看、強壯、真心！我也是開這三樣！|I'm with her! Handsome, strong, and true! Those are my three as well!
a|happy|有人三樣都有嗎？|Has anyone had all three?
g|sad|每次都少一樣。|There's always one missing.

# 2
s|cave-dusk
a|idle|可是骷髏頭什麼都沒有。他就去找朋友們借。|But the skull had nothing at all. So he went round to his friends to borrow.
a|idle|第一個朋友借他一張好看的臉。第二個朋友借他身體。|One friend lent him a handsome face. Another lent him a body.
a|idle|第三個借他兩隻有力的手臂。第四個借他一雙最好看的腿。|A third lent him two strong arms. A fourth lent him the finest pair of legs there was.
s|market-stall
a|idle|全部裝好以後，他真的變成全國最好看的人。他去了城裡的市集。|When it was all put together, he really was the handsomest man in the land. He went to the market in the town.
a|happy|阿菲翁一看到他，馬上就喜歡上他，請他到家裡坐。|Afiong took one look at him, fell in love, and asked him home.
a|idle|他向她爸媽提親。爸媽說：「我們不知道你從哪裡來。」|He asked her parents for her hand. "We don't know where you come from," they said.
a|idle|可是女兒一直求，他們最後還是答應了。|But she begged and begged, and in the end they gave in.
@nadir
g|nervous|兩隻手臂是一個人的，腿是另一個人的……長短不一定會配。|The arms are one person's, and the legs are another's… They might not match.
g|happy|他在出發以前，一定練習過好多次走路！|He must have practised walking a lot before he set out!
@ahd
g|idle|四個朋友都肯借給他。|All four of his friends were willing to lend.
a|idle|嗯。而且都借最好的。|Mm. And they lent him their best.
g|happy|那他平常應該對朋友不錯。|Then he must be good to his friends.
@vellamo
g|happy|臉、身體、手、腳，全部分開借！這是在準備演戲吧！|Face, body, arms, legs, all from different people! It's like putting on a play!
g|happy|我們商會開幕也是這樣！椅子是隔壁的，花是對面的！|We did that when our guildhall opened! Chairs from next door, and flowers from across the road!
@mizan
g|idle|四個人的東西接在一起，中間會有線。|If you join up things from four people, there'll be lines in between.
g|idle|她應該要看那些線。大家都只看臉。|She should've looked at the lines. Everyone only looks at the face.
@chandani
g|nervous|借他手臂的那個人，這幾天要怎麼吃飯？|The one who lent him his arms… How's he eating his dinner?
a|surprised|……我沒有想過。|…I never thought of that.
g|sad|要有人餵他吧。|Somebody'll have to feed him.
@shirin
g|angry|人家問他從哪裡來，他沒有回答！我聽得很清楚！|They asked him where he came from, and he didn't answer! I noticed!
g|idle|住址那一格空著，我是不收件的。|If the address is left blank, I don't accept the form.
a|idle|可是他真的很好看。|He was very handsome, though.
g|lovestruck|……有多好看？|…How handsome?

# 3
s|caravan-road
a|idle|過了兩天，他說：「我要帶太太回家了。路很遠。」|Two days later he said, "I must take my wife home. It's a long way."
a|idle|爸媽求她不要去。她說：「我要跟他去。」|Her parents begged her not to go. "I'm going with him," she said.
a|idle|他們走了好幾天。前面有一條線，過去就是靈界。|They walked for days. Then they came to a line, and on the other side was the spirit world.
s|forest-dusk
a|idle|才跨過去，就有人站在路邊說：「我的腿呢？」他把腿還了。|They'd barely crossed it when someone at the roadside said, "Where are my legs?" He gave them back.
a|idle|接著有人來拿臉，有人來拿身體，有人來拿手臂。|Then someone came for the face, and someone for the body, and someone for the arms.
a|idle|最後，地上只剩一顆骷髏頭。|In the end, there was only a skull on the ground.
a|sad|我總會想他那時候的心情。還一樣，就少一樣，她都在旁邊看。|I always wonder how he felt. With every bit he gave back there was less of him, and she stood and watched.
@nadir
g|surprised|沒有腿了，後面的路他要怎麼走？！用滾的嗎？！|He's got no legs! How does he go the rest of the way?! Does he roll?!
a|nervous|應該是。|I suppose so.
g|sad|用滾的話，天空會一直轉。|If you rolled, the sky would keep going round.
@ahd
g|idle|他每一樣都還了。沒有賴，也沒有逃。|He gave everything back. He didn't argue, and he didn't run.
g|headache|可是他應該先告訴她。兩件事要分開算。|But he should've told her first. Those are two separate things.
@vellamo
g|nervous|當著新婚太太的面，一個一個來討！我光聽都想挖洞躲起來！|They all came to collect, one by one, in front of his bride! I want to hide in a hole just hearing it!
g|surprised|他們就不能等到明天嗎！|Couldn't they have waited till tomorrow?!
@mizan
g|idle|別人的都拿走了。剩下的那個，才是他。|Everyone else's things are gone. What's left is him.
g|happy|我比較喜歡這個。前面那個太擠了。|I like this one better. The other was too crowded.
@chandani
g|surprised|臉不見了！手也不見了！！|His face is gone! And his arms!!
g|nervous|還的時候會不會痛？|Does it hurt when he gives them back?
a|idle|書上沒有寫。|The book doesn't say.
@shirin
g|surprised|全部都是借的？！|He was ALL borrowed?!
g|angry|我就知道！三樣都有的，一定有問題！|I knew it! If he's got all three, there's something wrong!
g|sad|……害我剛剛還在想要怎麼幫她挑禮服。|…And I'd just been choosing her a wedding dress.

# 4
s|cave
a|idle|她嚇壞了，說：「我要回家。」骷髏頭說：「不行。」|She was terrified. "I want to go home," she said. "No," said the skull.
a|idle|他家裡有一位很老的媽媽，走路都走不穩。|At his house was his mother, who was very old, and unsteady on her feet.
a|idle|阿菲翁好害怕。可是她看到水缸是空的，就去提水。|Afiong was frightened. But she saw that the water jar was empty, and she went and filled it.
a|idle|她天天替老媽媽煮飯，撿柴，掃地。老媽媽越來越喜歡她。|Every day she cooked for the old woman, and fetched wood, and swept. The old woman grew very fond of her.
a|nervous|老媽媽小聲告訴她：「這裡的人會吃活人。千萬不要被看見。」|"They eat living people here," the old woman whispered. "Don't ever let them see you."
a|idle|老媽媽把她藏在屋子最裡面。|And she hid her in the farthest corner of the house.
a|sad|這一句是我自己加的：骷髏頭滾到門口，停在那裡，沒有說話。|This line I added myself: the skull rolled to the doorway and stopped there, and didn't say a word.
@nadir
g|nervous|他停在門口，是不讓她出去，還是不讓別人進來？|Is he stopping her from getting out, or stopping them from getting in?
a|surprised|……我寫的時候，也沒有想好。|…I hadn't made up my mind when I wrote it.
g|idle|那你要先想好。差很多。|You'd better decide. It makes a big difference.
@ahd
g|angry|她說要回家，他說不行。這一句不可以。|She said she wanted to go home, and he said no. That's not allowed.
g|idle|借東西可以解釋，沒有先講可以道歉。這一句不行。|You can explain the borrowing. You can apologise for not telling her. Not this.
@vellamo
g|idle|水缸空了，她就去提水。這個女孩哪裡驕傲了？|The jar's empty, so she goes and fills it. What's proud about that?
a|sad|嗯。前面大家都這樣說她。|Mm. Everyone said she was.
g|angry|都看錯了！扣他們的分！全部扣！|They all got her wrong! Points off for the lot of them!
@mizan
g|idle|頭在地上滾，會有聲音。喀，喀，喀。|A head makes a noise when it rolls. Clack, clack, clack.
g|nervous|停在門口，就沒有聲音了。她一定有發現。|It stopped at the door, and then it was quiet. She must have noticed.
@chandani
g|sad|他沒有手，所以沒有辦法幫媽媽提水……|He hasn't got any hands, so he couldn't fetch water for his mum…
a|sad|嗯。水缸應該空了好幾天。|Mm. I think that jar had been empty for days.
g|sad|他一定天天看著空的水缸。|He must have looked at it every day.
@shirin
g|nervous|才嫁過去第一天，就要去提水！|Her very first day as a bride, and she's fetching water!
a|idle|沒有人叫她去。|Nobody asked her to.
g|sad|……那她人好好。這種人不應該被吃掉。|…Then she's so kind. Somebody like that shouldn't get eaten.

# 5
s|cave-dusk
a|idle|這個晚上是我自己補的。書上只寫了她一直想回家。|I filled in this night myself. The book only says that she longed to go home.
a|nervous|有人來敲門。外面的人說：「你們家裡有別的味道。」|There was a knock at the door. "I can smell something in your house," said someone outside.
a|idle|老媽媽說：「你聞錯了。這裡只有我和我兒子。」|"You're mistaken," said the old mother. "There's only me and my son."
a|nervous|阿菲翁蹲在水缸後面，一動也不敢動。|Afiong crouched behind the water jar, and didn't dare to move.
a|idle|外面的人站了一會兒，走了。大家都知道，他還會再來。|Whoever it was stood there a while, and went away. They all knew he'd be back.
a|idle|她想起爸媽站在門口送她的樣子。|She thought of her parents, standing at the door to see her off.
a|idle|今天晚上，她一定要走。|She had to leave tonight.
@nadir
g|nervous|來的時候走了好幾天。她有沒有記路？|It took days to get there. Did she remember the way?
g|idle|可以看星星。……靈界的星星，不知道是不是一樣的。|She could use the stars. …I wonder if they're the same ones, in the spirit world.
@ahd
g|idle|要走就現在走。先喝水，再把鞋帶綁緊。|If she's going, she should go now. Drink some water first, then tie her shoes tight.
g|idle|東西不要帶。人回去就好。|She shouldn't take anything. Just get herself home.
@vellamo
g|surprised|等一下，她躲的那個水缸，是她自己裝滿的那一個！|Wait, that jar she's hiding behind is the one she filled herself!
g|happy|你前面就先放好了對不對！你好會！|You put it there on purpose, didn't you! You are good!
a|nervous|……有人發現了。|…Somebody noticed.
@mizan
g|idle|屋子裡有三個。一個老的，一個活的，一個圓的。|There are three of them in the house. An old one, a living one, and a round one.
g|sad|只有活的那個，不可以出聲。|And the living one's the only one who mustn't make a sound.
@chandani
g|happy|老媽媽說謊了！好棒的謊！|The old mum told a lie! What a good lie!
g|nervous|快、快點走！等一下那個人又來了！|Q-quick, go! He'll be back in a minute!
@shirin
g|nervous|誰來帶她走都好！風也好，鳥也好！|Anybody can come and get her! The wind! A bird! I don't mind!
g|angry|就是不要再來一個帥哥！|Just not another handsome man!

# fork
a|idle|每個地方都說她有回到家。|Every place agrees that she got home.
a|idle|帶她走的，有的地方是一陣風，有的地方是她的弟弟。|In some it's a wind that takes her. In others it's her little brother.
a|nervous|還有一種，是我自己寫的。今天說哪一種呢？|And there's one I wrote myself. Which shall I tell today?

# end wind
s|cave-dusk
a|idle|這是奈及利亞人的說法。老媽媽說：「我送你回家。」|This is how it's told in Nigeria. "I'll send you home," said the old mother.
a|happy|她先請來一隻會梳頭的蜘蛛，替阿菲翁編了最好看的頭髮。|First she sent for a spider who could dress hair, and it did Afiong's in the very best style.
a|idle|她又送她漂亮的腳鍊，說：「以後要聽爸媽的話喔。」|She gave her anklets as well. "Mind you listen to your parents from now on," she said.
s|sky|wind
a|idle|然後她叫風來。第一陣是暴風。老媽媽說：「太大了，回去。」|Then she called the winds. The first was a tornado. "Too strong," said the old mother. "Off you go."
a|idle|第二陣是輕輕的風。老媽媽說：「就是你了，帶她回家吧。」|The second was a gentle breeze. "You'll do," said the old mother. "Take her home."
s|private-courtyard
a|happy|風把她放在自己家門口。爸媽還以為她早就死了。|It set her down at her own front door. Her parents had thought she was dead.
a|idle|爸爸把軟軟的獸皮鋪在地上，一直鋪到屋裡，不讓她的腳弄髒。|Her father laid soft skins on the ground, all the way to the house, so that her feet wouldn't get dirty.
a|idle|他們慶祝了八天。後來，她嫁給了爸爸的朋友。|They feasted for eight days. And later, she married a friend of her father's.
@after
a|sad|我會想到老媽媽。阿菲翁走了以後，又沒有人幫她提水了。|I think about the old mother. With Afiong gone, she'd nobody to fetch her water.
a|sad|她送走的，是唯一會替她煮飯的人。|She'd sent away the only person who ever cooked for her.
a|idle|如果是我寫，那陣輕輕的風會常常回去，陪她坐一下。|If I were writing it, that gentle breeze would often go back, and sit with her for a while.
@nadir
g|happy|先試大的，不對，再換小的！老媽媽很會做實驗！|She tried the big one, and it was wrong, so she tried a small one! She's good at experiments!
g|surprised|而且蜘蛛有八隻腳！可以同時編四條辮子！|And a spider's got eight legs! It could do four plaits at once!
a|happy|你要不要也請牠編一下？|Would you like it to do yours?
g|nervous|不要。牠會被我的頭髮困住。|No. It'd get stuck in my hair.
g|idle|……爸爸一直鋪獸皮，是因為不知道要說什麼吧。|…I think her father kept laying down skins because he didn't know what to say.
a|sad|……嗯。所以他就一直鋪。|…Mm. So he just kept laying them.
@ahd
g|idle|她幫老媽媽提水。老媽媽送她回家。|She fetched the old woman's water. The old woman sent her home.
a|idle|你覺得是交換嗎？|Was it an exchange, do you think?
g|happy|她提水的時候，不知道後面會有風。所以不算。|She didn't know about the wind when she was fetching water. So it doesn't count as one.
g|headache|可是她後來嫁給爸爸的朋友。這一次，有沒有人問過她？|But then she married her father's friend. Did anyone ask her, this time?
a|sad|書上只說她答應了。|The book only says that she agreed.
g|headache|答應有好多種。|There are a lot of ways of agreeing.
g|idle|我希望那個人看到水缸空了，會自己去提。|I hope he's a man who'd see an empty jar and fill it himself.
@vellamo
g|surprised|逃命之前，還先編頭髮？！|She stops to have her hair done before she escapes?!
a|happy|老媽媽堅持要的。|The old mother insisted.
g|happy|我懂！回家就是要漂漂亮亮的，不可以讓人家擔心！|I understand completely! You've got to look nice when you go home, so they won't worry!
g|idle|我快到家的時候，都會先找一口井，把臉洗乾淨。|When I'm nearly home, I always stop at a well and wash my face.
a|idle|他們看得出來嗎？|Can they tell?
g|sad|看得出來。鞋子都磨破了，怎麼藏。|Of course they can. You can't hide a worn-out pair of shoes.
g|happy|可是他們都會說：「你氣色真好！」|But they always say, "Don't you look well!"
a|sad|……真好。|…That's nice.
@mizan
g|idle|去的時候，走了好幾天。回來的時候，只有從門口到屋裡那麼短。|It took days to get there. The way back was only as long as from the door to the house.
a|happy|而且是軟的。|And soft.
g|happy|嗯。一張接一張，每一張的花紋都不一樣。|Mm. One skin after another, each with a different pattern.
g|sad|老媽媽的水缸，後來又空了。|The old mother's jar will be empty again.
a|sad|你也想到那個。|You thought of that, too.
g|sad|空的水缸有回音。她說話的時候，會聽到自己。|There's an echo in an empty jar. When she talks, she'll hear herself.
a|sad|（把 Mizan 的空茶杯加滿）|(filling Mizan's empty cup)
@chandani
g|happy|老媽媽最好了！風也好！蜘蛛也好！|The old mum's the best! The wind's nice, too! And the spider!
a|idle|那骷髏頭呢？|What about the skull?
g|nervous|……他有說對不起嗎？|…Did he say sorry?
a|sad|書上沒有寫。他後來沒有再出現。|The book doesn't say. He isn't in it after that.
g|idle|那他一定是躲起來了。小驢子做錯事，也會躲在草堆後面。|Then he's hiding. Baby donkeys hide behind the hay when they've been naughty.
a|idle|你會去把牠拉出來嗎？|Do you pull them out?
g|happy|不會。我坐在旁邊等，等一下牠就自己出來了。|No. I sit down next to them and wait. They come out by themselves after a bit.
@shirin
g|happy|回到家了！還有八天的宴會！那個頭髮我也要編！|She's home! And eight days of feasting! I want my hair done like that, too!
a|happy|要先找到那隻蜘蛛。|You'd have to find the spider.
g|surprised|……等一下。最後她嫁給爸爸的朋友？！|…Hang on. She marries her father's friend?!
a|nervous|書上沒有說他多老。|The book doesn't say how old he was.
g|angry|她開的三樣呢？！好看、強壯、真心！後面怎麼都沒有提了！|What about her three conditions?! Handsome, strong, and true! Nobody's even mentioned them!
g|sad|……至少要有真心吧。拜託，至少有那一樣。|…He'd better be true, at least. Please let him have that one.
a|sad|嗯。我也希望是那一樣。|Mm. I hope it's that one, too.

# end net
s|forest-dusk
a|idle|再往西走，有個地方叫獅子山。在那裡，他借的都只有一半。|Farther west there's a place called Sierra Leone. They say he only borrowed half of everything.
a|sad|女孩有個弟弟，身上長了瘡，好癢。姊夫看到他就打，要趕他走。|The girl had a little brother with itchy sores all over him. Her husband beat him, and tried to drive him off.
a|idle|可是弟弟還是遠遠地跟在後面，一直跟到了他們家。|But the boy went on following them, a long way behind, right to the house.
s|cave-dusk
a|nervous|到了半夜，姊夫在磨刀。弟弟忽然說：「我好癢，睡不著。」|At midnight the husband was sharpening his knife. "I'm itchy," said the boy suddenly. "I can't sleep."
a|idle|過了一會兒，他又拿起刀。弟弟說：「我好餓，睡不著。」|After a while, he picked up the knife again. "I'm hungry," said the boy. "I can't sleep."
a|idle|他問：「怎樣你才肯睡？」弟弟說：「媽媽都用漁網打水幫我洗。」|"What will make you sleep?" he asked. "My mother washes me," said the boy, "in water from a fishing net."
s|shoreline-dusk
a|happy|他就拿著漁網去打水。撈起來，漏光了。再撈，又漏光了。|So off he went to fetch water in a net. Up it came, and it all ran out. Up it came again, and out it ran.
a|idle|弟弟搖醒姊姊。兩個人一直跑，平平安安跑回了家。|The boy shook his sister awake. They ran and ran, and got safely home.
@after
a|idle|說故事的人最後會說：「跟在你後面的小孩，不要趕走。」|"Don't drive away the child who follows you." That's how the storyteller ends it.
a|sad|弟弟一路上都在挨打。回家以後，有沒有人對他好一點，沒有寫。|The boy was beaten more than once on the way. It doesn't say if anyone was kinder to him afterwards.
a|sad|如果是我寫，姊姊會用真的水桶打水，好好幫他洗一次澡。|If I were writing it, his sister would fetch water in a proper bucket, and give him a good bath.
@nadir
g|happy|用漁網打水！洞那麼大，永遠都裝不滿！弟弟好聰明！|Water in a fishing net! With holes that big, it'll never fill up! What a clever boy!
a|happy|嗯。他救了姊姊。|Mm. He saved his sister.
g|idle|而且他真的很癢，也真的很餓。所以聽起來才像真的。|And he really was itchy, and he really was hungry. That's why it sounded true.
a|surprised|……對。前面兩句，都是真的。|…Yes. The first two were true.
g|nervous|姊，我小時候也常常跟在你後面。你知道嗎？|Sis, I used to follow you about when I was little, too. Did you know?
a|happy|知道。你口袋裡的東西會響。|I knew. Things rattled in your pockets.
g|surprised|我以為我很安靜！|I thought I was being quiet!
a|happy|所以我才會走慢一點。|That's why I walked slowly.
@ahd
g|angry|弟弟被打成那樣，還是跟著。|They beat him like that, and he still followed.
a|sad|他覺得不對勁，可是沒有人聽他說。|He could tell something was wrong, and nobody would listen.
g|angry|小孩說不對勁，就要停下來聽。|If a child says something's wrong, you stop and listen.
a|idle|換成你，會讓他一起走嗎？|Would you have let him come?
g|idle|會。讓他走在中間，前後都有人。|Yes. I'd put him in the middle, with someone in front and someone behind.
g|happy|瘡要用鹽水洗。我會帶鹽。|You wash sores with salt water. I'd bring salt.
a|happy|……有你一起走，真好。|…I'd like to travel with you.
@vellamo
g|happy|「我好癢」！「我好餓」！「要用漁網打水」！一次比一次好笑！|"I'm itchy"! "I'm hungry"! "Water in a fishing net"! It gets funnier every time!
a|happy|他還真的去了。|And he really went.
g|happy|拿著漁網站在河邊，撈了一整夜！哈哈哈！|Standing by the river with a net, all night long! Ha!
g|idle|總評：最可怕的時候最好笑。這個最難寫。滿分。|Verdict: it's funniest just when it's most frightening. That's the hardest thing to do. Full marks.
a|idle|你也用過這種辦法嗎？|Have you ever done anything like that?
g|happy|有！有強盜攔路，我說：「等一下，我找錢包。」我找了一個時辰！|I have! Some robber stopped us. "Hold on, I'm looking for my purse," I said. I looked for two hours!
a|surprised|他一直等？|He waited?
g|happy|他還幫我找！等他發現，我們商隊早就走遠了！|He helped me look! By the time he caught on, the rest of the caravan was miles away!
@mizan
g|happy|漁網都是洞。水沒有形狀。兩個放在一起，什麼都留不住。|A net's all holes. Water's got no shape. Put them together, and nothing stays.
a|idle|他撈了一整夜。|He was at it all night.
g|idle|他自己也只有一半。一半的人，拿著都是洞的網子。|He was only half there himself. Half a person, with a net full of holes.
a|sad|聽起來好空。|It sounds so empty.
g|idle|弟弟是滿的。他有瘡，有肚子餓，還有姊姊。|The boy was full. He had his sores, and he was hungry, and he had his sister.
g|happy|所以網子不能給弟弟拿。給他一個桶子。|So don't give him the net. Give him a bucket.
a|happy|好。一個大的。|All right. A big one.
@chandani
g|angry|為什麼要打弟弟！！他在生病耶！|Why did he hit him?! He's not well!
a|sad|嗯。他身上好癢。|Mm. He was itching all over.
g|idle|瘡不可以抓。要抹油，再用葉子包起來。我幫驢子弄過。|You mustn't scratch sores. You put oil on, and then wrap them in leaves. I've done it for the donkeys.
g|happy|可是弟弟最厲害！他都沒有打人，就贏了！|But he's the best! He won, and he didn't even hit anybody!
a|happy|他只有說話。|All he did was talk.
g|happy|還有很癢！|And itch!
g|nervous|姊姊回家要抱他喔。輕輕地抱，不然會痛。|His sister's got to hug him when they get home. Gently, or it'll hurt.
a|sad|好。輕輕地。|All right. Gently.
@shirin
g|nervous|半夜磨刀！！我要是她，嚇都嚇醒了！|Sharpening a knife in the middle of the night!! I'd have woken up from sheer fright!
a|idle|她睡得很熟。只有弟弟醒著。|She was fast asleep. Only the boy was awake.
g|happy|弟弟好會拖時間！快關門才來的客人，也是這樣！|He's so good at stalling! It's just like the customers who come in at closing time!
g|angry|先問這個，再問那個，問完了說：「我再想想。」|They ask about this, and then about that, and then it's "I'll think it over"!
a|happy|說不定他們家裡也有人在磨刀。|Perhaps someone's sharpening a knife at home.
g|surprised|……有可能耶！那我以後讓他們坐久一點！|…There might be! I'll let them sit a bit longer, then!

# end voice
s|cave-dusk
a|nervous|這一種是我自己寫的。那天晚上，阿菲翁問了骷髏頭一個問題。|This one's mine. That night, Afiong asked the skull a question.
a|idle|她問：「你身上，有哪一樣是你自己的？」|"Which part of you is really yours?" she asked.
a|idle|骷髏頭想了一下，說：「聲音。我沒有借聲音。」|The skull thought about it. "My voice," he said. "I didn't borrow that."
a|idle|她想起來了。來的路上，他說了好多笑話，她笑了好多次。|She remembered. On the way there he'd told her joke after joke, and she'd laughed and laughed.
a|sad|她說：「你應該先讓我聽這個。你騙了我，我不會留下來。」|"You should have let me hear that first," she said. "You tricked me. I'm not staying."
a|idle|骷髏頭說：「我知道。」他滾在前面帶路，送她回到那條線。|"I know," said the skull. He rolled ahead to show her the way, and took her back to the line.
s|market-stall
a|idle|過了一年，市集上多了一塊布簾。有人在後面說故事，大家都愛聽。|A year later, there was a curtain in the market. Someone behind it was telling stories, and people loved them.
a|idle|布簾上寫著：「裡面是一顆骷髏頭。不怕的人請坐。」|"There's a skull in here," said the notice on it. "If you don't mind, sit down."
a|happy|有一天，阿菲翁經過，認得那個聲音。她坐了下來。|One day Afiong came by, and knew the voice. She sat down.
@after
a|idle|那四個朋友也常常來聽。這一次，他們什麼都不用借他。|His four friends often came to listen, too. This time, they didn't have to lend him anything.
a|nervous|阿菲翁後來有沒有嫁給他，我沒有寫。我覺得不用寫。|I haven't written whether Afiong married him after all. I don't think I need to.
@nadir
g|happy|他先寫清楚裡面是骷髏頭！這樣聽的人才可以自己決定！|He put up a notice saying what's inside! Then people can decide for themselves!
a|happy|你喜歡那張牌子。|You like the notice.
g|idle|骷髏頭裡面是空的，聲音應該有一點嗡嗡的。像在水缸裡說話。|A skull's hollow, so his voice would hum a bit. Like talking inside a water jar.
a|idle|那樣好聽嗎？|Does that sound nice?
g|happy|好聽！我試過！我把頭放進去，說了三個故事！|It does! I've tried it! I put my head in one, and told it three stories!
a|surprised|……誰在聽？|…Who was listening?
g|nervous|水缸。|The jar.
@ahd
g|idle|「你騙了我，我不會留下來。」她說得很好。|"You tricked me. I'm not staying." She said that well.
a|idle|他聽了，就送她回去了。|And when he heard it, he took her home.
g|idle|嗯。前面他說不行。這次他改了。|Yes. He said no, before. This time he changed.
g|headache|可是後來，她又坐下來聽他說故事。……這樣算原諒嗎？|But then she sat down and listened to him. …Is that forgiving him?
a|idle|我也不知道。我只寫到她坐下來。|I don't know, either. I only wrote as far as her sitting down.
g|happy|那就先寫到這裡。後面讓她自己決定。|Then leave it there. Let her decide the rest.
g|happy|……我也再坐一下。你繼續說話就好。|…I'll sit a bit longer, too. You just go on talking.
@vellamo
g|surprised|這是你寫的？！你把恐怖故事寫成這樣？！|You wrote this?! You took a horror story and did THAT with it?!
a|nervous|不恐怖了，會很奇怪嗎？|Is it strange, now it isn't frightening?
g|happy|布簾後面有一顆會說故事的骷髏頭！這個一定賣得掉！票我來賣！|A skull telling stories behind a curtain! It'll sell out! I'll do the tickets!
g|idle|而且是她自己坐下來的，沒有人拉她。加分。|And she sat down by herself. Nobody pulled her. Extra points.
a|idle|你會坐嗎？|Would you sit down?
g|sad|會。……我以前去新的地方，都會先裝得很老練。講話好累。|I would. …When I went somewhere new, I used to act as if I'd seen it all. Talking was so tiring.
a|sad|現在呢？|And now?
g|happy|現在我一開口就是這樣！不怕的人請坐！|Now this is how I sound! If you don't mind, sit down!
@mizan
g|happy|聲音沒有接縫。|There aren't any seams in a voice.
a|happy|你前面就說過，要看那些線。|You did say to look at the lines.
g|idle|嗯。她那時候在看臉。大家都是。|Mm. She was looking at his face. Everyone was.
g|happy|布簾是平的，後面有一個圓的。我想畫這個。|The curtain's flat, and there's something round behind it. I'd like to draw that.
a|idle|那要怎麼畫，才知道後面是他？|How would people know it was him back there?
g|idle|不用畫出來。畫前面坐著的人就好。|I wouldn't draw him. I'd draw the people sitting in front.
g|happy|每一個都在笑。這樣就知道了。|They'd all be laughing. Then you'd know.
@chandani
g|happy|他送她回家了！他有學會！|He took her home! He's learned!
a|happy|嗯。這次他沒有說不行。|Mm. He didn't say no this time.
g|happy|而且他會賺錢了！可以請人幫媽媽提水！|And he's earning money! He can pay someone to fetch his mum's water!
a|surprised|……媽媽。我忘記寫她了。|…His mother. I forgot to write her in.
g|angry|不可以忘記媽媽啊！|You can't forget his mum!
a|nervous|我現在寫。他每天說完故事，都把錢帶回家給媽媽。|I'll do it now. Every day, after his stories, he takes the money home to her.
g|happy|再買一隻驢子！可以揹水，也可以揹他！他就不用滾了！|And he buys a donkey! It can carry the water, and it can carry him! Then he won't have to roll!
@shirin
g|sad|他一路上都在說笑話給她聽……|He told her jokes the whole way…
g|lovestruck|會說笑話，才是最重要的啊！臉是可以借的！|A man who makes you laugh! That's the thing that matters! You can borrow a face!
a|happy|那你的三個條件，要不要改一下？|Are you going to change your three conditions, then?
g|idle|改。第一樣，好笑。第二樣，真心。第三樣……|I am. One, he's funny. Two, he's true. Three…
g|nervous|……還是要有臉。有一點點就好。|…He still needs a face. Just a little one.
a|idle|骷髏頭算有嗎？|Does a skull count?
g|happy|牙齒很整齊！算！|He's got lovely straight teeth! It counts!
`
});
