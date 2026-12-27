/* 〈兩姊妹的豎琴〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js */
TEA.stories.push({
  id: 'two-sisters',
  title: '兩姊妹的豎琴|The Two Sisters\' Harp',
  blurb: '姊姊約妹妹去海邊看船。後來有一把豎琴，沒有人碰，自己唱起歌來。|A girl takes her sister to the shore to look for ships. Later there\'s a harp that nobody touches, and it begins to sing.',
  region: 'europe', place: '英國與北歐|Britain and Scandinavia',
  origin: '流傳在英國和北歐的民謠。一六五六年，英國已經把它印在單張的歌紙上賣，叫〈磨坊主人和國王的女兒〉。後來蘇格蘭記下了好幾種唱法，挪威、瑞典、丹麥、冰島和法羅群島也都有自己的版本。|A ballad sung in Britain and Scandinavia. By 1656 it was on sale in England as a printed song sheet, "The Miller and the King\'s Daughter". Several versions were later written down in Scotland, and Norway, Sweden, Denmark, Iceland and the Faroe Islands all have their own.',
  history: '每個地方改得都不一樣。英國的琴會說出兇手，挪威的琴摔碎以後，妹妹就活過來。傳到美洲以後，豎琴常常不見了，罪落到磨坊主人身上。格林童話裡也有相近的故事：牧羊人撿到一根骨頭，做成號角的吹嘴，它唱出了哥哥殺死弟弟的事。|Each place changed it. In Britain the harp names the culprit. In Norway it\'s smashed, and the younger sister comes back to life. In America the harp often vanishes, and the blame falls on the miller. The Grimms have a cousin of the tale: a shepherd makes a horn\'s mouthpiece from a bone, and it sings of a brother killed by his brother.',
  parts: ['手套和項鍊', '看船', '水裡的天鵝', '三根弦', '婚禮'],
  endings: [
    { id: 'strings', title: '三根弦說的話|What the Three Strings Said', hint: '最多人唱的說法：琴自己開口了。|The way it\'s sung most: the harp speaks for itself.', source: '英格蘭和蘇格蘭的民謠|ballads from England and Scotland' },
    { id: 'broken', title: '摔碎的豎琴|The Broken Harp', hint: '北方山谷的說法：有人把琴舉了起來。|From the northern valleys: somebody lifts the harp up high.', source: '挪威山谷裡的民謠|ballads from the valleys of Norway' },
    { id: 'miller', title: '磨坊門口|At the Mill Gate', hint: '沒有豎琴的說法：項鍊去了哪裡。|The one with no harp in it: where the necklace went.', source: '英國和美洲較晚的唱法|later versions sung in Britain and America' }
  ],
  script: `
# open
a|idle|今天的故事，本來是唱出來的。北方好幾個國家都在唱。|Today's story was made to be sung. Several countries in the north still sing it.
a|idle|裡面有一把豎琴。沒有人碰它，它自己會響。|There's a harp in it. Nobody touches it, and it plays by itself.
@nadir
g|surprised|自己會響？是旁邊有東西在震動嗎？|By itself? Was something next to it vibrating?
a|happy|你聽完再告訴我。|Listen first, then you tell me.
g|happy|好！我會注意桌子有沒有在晃！|All right! I'll watch whether the table shakes!
@ahd
g|idle|唱出來的？那你要唱嗎？|It's sung? Then will you sing it?
a|nervous|……我用說的。|…I'll just say it.
g|happy|可惜。|Pity.
@vellamo
g|happy|北方的歌！水手教過我兩首！|Songs from the north! Some sailors taught me two!
a|happy|是高興的歌嗎？|Are they happy ones?
g|nervous|一首是沉船。另一首……也是沉船。|One's about a shipwreck. The other one… is also about a shipwreck.
@mizan
g|surprised|沒有人碰，就響了。|Nobody touched it, and it made a sound.
a|idle|嗯。你覺得奇怪嗎？|Mm. Does that seem strange to you?
g|happy|還好。我家的門也會。|Not really. My door does it, too.
@chandani
g|nervous|自、自己會響？！是鬼嗎？|B-by itself?! Is it a ghost?
a|idle|是一個妹妹。|It's somebody's little sister.
g|happy|喔……那我不怕。妹妹不可怕。|Oh… then I'm not scared. Little sisters aren't scary.
@shirin
g|lovestruck|豎琴！今天有音樂會！|A harp! We're having a concert today!
a|nervous|跟你想的不太一樣……|It isn't quite what you're picturing…
g|happy|沒關係！我最會聽了！眼睛閉起來就好！|Never mind! I'm very good at listening! You just close your eyes!

# recap
a|idle|前面你還記得吧。我說快一點。|You remember the first part, I think. I'll be quick.
s|shoreline|ocean
a|idle|國王有兩個女兒。騎士送了姊姊戒指，喜歡的卻是妹妹。|A king had two daughters. A knight gave the elder a ring, but it was the younger he loved.
a|idle|姊姊約妹妹去海邊看船，把她推進水裡，也沒有伸手拉她。|The elder took her sister to look for ships, pushed her in, and wouldn't give her a hand.
a|idle|妹妹漂到磨坊。打水的女孩以為是天鵝。她的金項鍊不見了。|She drifted to a mill, where a girl took her for a swan. Her gold necklace was gone.
a|idle|有個彈琴的人用她的頭髮做了弦，帶著豎琴走進國王的大廳。|A harper made strings from her hair, and carried his harp into the king's hall.
a|idle|那天是姊姊和騎士的婚禮。琴放在地上，弦自己發起抖來。|It was the elder sister's wedding to the knight. On the floor, the strings began to tremble.
@nadir
g|idle|我後來拿自己的頭髮試過。太短了，只有「嘣」一聲。|I tried it with my own hair. It's too short. All I got was "ping".
g|happy|所以一定要很長的。好，換你說。|So it has to be really long. All right, your turn.
@ahd
g|idle|那條項鍊，我還記著。|I haven't forgotten that necklace.
g|idle|今天會有人問嗎？|Will anyone ask about it today?
@vellamo
g|nervous|我現在聽人彈琴，都先看他的弦是什麼顏色！|Whenever I hear a harp now, I check the colour of the strings first!
g|happy|上次是羊腸做的！我好安心！快說！|Last time they were sheep gut! Such a relief! Go on!
@mizan
g|idle|我做了一個小的。三根線，綁在木框上。|I made a little one. Three threads, tied to a wooden frame.
g|happy|風來就會響。它沒有要說什麼，只是響。|It sounds when the wind comes. It isn't telling me anything. It just sounds.
@chandani
g|happy|我現在去河邊都帶繩子！還有帶小黑！|I always take a rope to the river now! And I take Blackie!
g|nervous|最後那一段路，小黑怎樣都不肯走。牠好聰明。|Blackie won't go the last bit, whatever I do. He's so clever.
@shirin
g|idle|那條項鍊，我算了三次，還是對不上。|I've been over that necklace three times, and it still doesn't add up.
g|happy|快說！我要結賬！|Go on! I want to close the books!

# 1
s|palace-court
a|idle|北方有位國王，他有兩個女兒，在同一個房間裡長大。|There was a king in the north with two daughters, who grew up in the same room.
a|idle|姊姊的頭髮是黑的，妹妹的頭髮是金色的，好長。|The elder had black hair. The younger one's was gold, and very long.
a|idle|有位騎士常常來作客。他先送姊姊一副手套，和一枚戒指。|A knight often came to visit. First he gave the elder a pair of gloves, and a ring.
a|idle|可是他每次來，眼睛都看著妹妹。|But whenever he came, it was the younger he looked at.
a|idle|後來他送妹妹一條金項鍊，說要娶她。|Then he gave the younger a gold necklace, and said he'd marry her.
a|idle|妹妹高興地戴給姊姊看。姊姊說：「很好看。」|She was so happy, she put it on to show her sister. "Very pretty," said the elder.
a|sad|這一句是我自己加的：那副手套，姊姊從此沒有再戴過。|This line I added myself: from then on, the elder never wore the gloves again.
@nadir
g|surprised|頭髮為什麼會是金色的？因為北方太陽比較少嗎？|Why would hair be gold? Is it because there's less sun in the north?
a|idle|有人這樣說。不過聽說那裡的夏天，太陽整晚都不下山。|Some say so. Though I hear that in summer up there, the sun stays up all night.
g|surprised|整晚？！那他們什麼時候看星星？！|All night?! Then when do they look at the stars?!
@ahd
g|idle|他先送了姊姊戒指。|He gave the elder sister a ring first.
g|angry|改變主意可以。可是應該先去跟她說清楚，再送別人東西。|He's allowed to change his mind. But he should've told her plainly, before he gave gifts to anyone else.
a|sad|他大概以為，她自己會懂。|He probably thought she'd work it out.
g|idle|她是懂了。那是最壞的一種說法。|She did work it out. It's the worst way there is of being told.
@vellamo
g|happy|手套、戒指、項鍊！禮物一個比一個貴，要出事了！|Gloves, a ring, a necklace! The presents keep getting dearer. There's going to be trouble!
g|nervous|「很好看」這三個字，我聽了背後都涼了。|And that "Very pretty". It sent a shiver down my back.
@mizan
g|idle|他送了三樣東西，都是照手指和脖子的大小做的。|He gave three things, all made to fit a finger, a hand, a neck.
g|idle|可是他沒有看人。我不喜歡這個人。|But he didn't look at the person. I don't like this man.
a|surprised|……你很少這樣說。|…You hardly ever say that.
@chandani
g|sad|姊姊好可憐喔。收到禮物，他卻一直看別人。|Poor big sister. She got a present, and he kept looking at someone else.
g|idle|摸小驢子的時候，旁邊那隻也會把頭伸過來。要兩隻一起摸。|When you pat one donkey, the next one pokes its head over. You've got to pat both.
a|idle|他只能選一個人。|He could only choose one.
g|sad|那就不要先摸啊……|Then he shouldn't have started patting…
@shirin
g|lovestruck|騎士！會騎馬，會送禮物！|A knight! He rides, and he brings presents!
g|angry|……等一下。先追姊姊，再追妹妹？同一間房子？！|…Hang on. First he's after one sister, then the other? In the same house?!
a|idle|我還沒說他長什麼樣子。|I haven't told you what he looks like yet.
g|angry|不用說了！退貨！|Don't bother! Send him back!

# 2
s|shoreline|ocean
a|idle|有一天早上，姊姊說：「父親的船要回來了，我們去看。」|"Father's ships are coming in," the elder said one morning. "Let's go and see."
a|idle|她牽著妹妹的手，走到海邊。|She took her sister's hand, and they walked down to the sea.
a|idle|我是照白鹽港的海想的。那裡的水，應該還要冷得多。|I'm picturing the sea at White Salt Port. The water up there must be far colder.
a|idle|妹妹站到最前面的石頭上找船。姊姊從背後推了她一把。|The younger stood on the farthest rock to look for ships. Her sister pushed her from behind.
a|idle|妹妹喊：「姊姊，把手給我！我的土地分你一半！」|"Sister, give me your hand!" cried the younger. "You can have half my land!"
a|idle|姊姊不說話。妹妹又喊：「那他也給你！」|Her sister said nothing. "Then you can have him, too!" cried the younger.
a|idle|姊姊說：「你不在了，他本來就是我的。」|"With you gone," said the elder, "he's mine anyway."
a|sad|她把手收到背後。海水把妹妹帶走了。|She put her hand behind her back. And the sea took her sister away.
@nadir
g|sad|……她們是牽著手走去的。|…They walked there holding hands.
a|sad|嗯。|Mm.
g|nervous|姊，以前你牽我過街，我都在看天上。我沒有想過要看路。|Sis, when you used to take me across the street, I was always looking up. I never thought to watch the road.
a|sad|不用看。我有在看。|You didn't need to. I was watching it.
@ahd
g|angry|推她是第一次。不伸手，是第二次。|Pushing her was the first time. Not giving her hand was the second.
g|angry|第一次可以說是衝動。第二次，她想過了。|She could call the first a moment's madness. The second time, she'd thought about it.
a|sad|妹妹還喊了兩次。|And her sister called out twice.
g|sad|嗯。所以她有兩次機會。|Yes. So she had two chances.
@vellamo
g|sad|……我以為她會伸手。|…I thought she'd put her hand out.
g|sad|妹妹每喊一句，我都覺得下一句她就會伸手了。|Each time the girl called, I thought, next time she'll do it.
a|sad|唱這首歌的人，就是要你這樣等。|That's what the singer wants. For you to wait.
g|angry|唱歌的人好壞！|Well, it's cruel of the singer!
@mizan
g|idle|一隻手伸出來。一隻手收回去。|One hand reaching out. One hand drawing back.
g|sad|（用兩根手指比了一小段距離）中間只有這麼寬。|(holding two fingers a little way apart) There was only this much between them.
@chandani
g|surprised|推、推下去了？！那是她妹妹耶！|She p-pushed her in?! But that's her sister!
g|idle|去水邊要帶一條繩子，還要帶一隻驢子。|If you go near water, you should take a rope, and a donkey.
a|surprised|為什麼要帶驢子？|Why a donkey?
g|idle|驢子不想往前的時候，誰都推不動。站在牠旁邊最安全。|When a donkey won't go forward, nobody can push it. It's the safest place to stand.
@shirin
g|nervous|「我們去看船」。她連理由都想好了……|"Let's go and see the ships." She'd even thought up a reason…
g|nervous|我不會游泳。聽到這裡，我的腳都縮起來了。|I can't swim. I've pulled my feet right up, just listening to this.
a|idle|你想學嗎？|Would you like to learn?
g|sad|想啊！可是喀什噶爾哪裡有水！|I'd love to! But where's the water in Kashgar?

# 3
s|farmland
a|idle|水流把妹妹帶進一條河。河邊有一間磨麵粉的磨坊。|The current carried her into a river, and on the river was a flour mill.
a|idle|磨坊主人的女兒要做麵包，提著水桶出來打水。|The miller's daughter was making bread, and came out with a bucket for water.
a|idle|她往回跑，喊：「爸爸！水裡有一隻天鵝！」|She ran back inside. "Father!" she cried. "There's a swan in the water!"
a|idle|天鵝是一種白色的大鳥，脖子好長。我沒見過，先當成很大的鵝。|A swan's a great white bird with a very long neck. I've never seen one, so I'm imagining a huge goose.
a|idle|磨坊主人關上水閘，水輪停了。他走下去，把牠抱了上來。|The miller shut the sluice, and the wheel stopped. He waded in and lifted it out.
a|idle|是一個穿白衣服的女孩。她已經死了。|It was a girl in a white dress, and she was dead.
a|idle|她的金項鍊不見了。這首歌裡，沒有人問它去了哪裡。|Her gold necklace was gone. In this song, nobody asks where it went.
a|sad|我總會想到打水的女孩。從那天起，她怎麼敢自己去打水呢？|I always think of the girl with the bucket. How did she dare fetch water on her own after that?
@nadir
g|happy|天鵝我在圖上看過！牠的脖子有二十幾塊骨頭！人只有七塊！|I've seen a swan in a picture! Its neck has over twenty bones! We've only got seven!
g|sad|……她看錯，不奇怪。白色的，又在水上，又很遠。|…It isn't odd that she got it wrong. It was white, and on the water, and far away.
a|sad|你在替她說話。|You're standing up for her.
g|nervous|因為她可能會一直想，我怎麼會看錯。|Because she might keep on thinking, how could I have got it wrong?
@ahd
g|idle|他先關水閘，才下水。做得對。|He shut the sluice before he went in. That was right.
g|idle|項鍊的事，應該要問。|Someone should ask about the necklace.
a|idle|沒有人問。|Nobody does.
g|idle|好。那我記著。|Fine. Then I'll remember it.
@vellamo
g|surprised|「水裡有一隻天鵝」……這句太漂亮了。|"There's a swan in the water"… That's such a beautiful line.
g|nervous|我差點就看到那隻鳥了。結果你後面接那個！|I could almost see the bird. And then you followed it with that!
a|nervous|那我把那句說得普通一點？|Shall I make the line plainer, then?
g|happy|不行！一個字都不准改！|Don't you dare! Not one word!
@mizan
g|idle|水輪平常一直在響。停下來的時候，反而最大聲。|A mill wheel's always making a noise. It's loudest when it stops.
g|sad|那天的麵包，應該沒有烤。|I don't suppose the bread got baked that day.
@chandani
g|sad|我可以抱抱那個打水的姊姊嗎？|Can I give the girl with the bucket a hug?
a|sad|她在故事裡，抱不到。|She's in the story. We can't reach her.
g|idle|那你寫一隻鵝陪她。真的鵝，會咬人的那種。|Then write her a goose, for company. A real one. The kind that bites.
a|happy|好。寫一隻很兇的。|All right. A very fierce one.
@shirin
g|idle|等一下。項鍊。|Hold on. The necklace.
a|surprised|嗯？|Hm?
g|idle|金的，脖子那麼長一圈，不會自己掉。櫃檯少一條，當天就要查。|A gold one doesn't just fall off. If one went missing at my counter, we'd look into it that same day.
a|idle|歌裡沒有人查。|Nobody in the song looks into it.

# 4
s|caravan-road-dusk
a|idle|傍晚，有個彈豎琴的人經過河邊。他走遍各地，靠彈琴吃飯。|At dusk a harper came by the river. He travelled all over, and earned his bread by playing.
a|idle|豎琴像一張很大的弓，上面繃著弦，靠在肩膀上彈。|A harp's like a great big bow with many strings, and you play it leaning on your shoulder.
a|idle|他看見那個女孩，在她旁邊坐下，嘆了一口氣。|He saw the girl, sat down beside her, and sighed.
a|idle|他剪下三束金色的頭髮，搓成三根弦，裝在琴上。|He cut three locks of her golden hair, twisted them into three strings, and put them on a harp.
a|nervous|歌裡還說琴身是用她的骨頭做的。這一句我說小聲一點。|The song also says the frame was made from her bones. I'll say that bit quietly.
a|idle|為什麼這樣做，歌裡沒有講。我想他是怕沒有人記得她。|It never says why he did it. I think he was afraid nobody would remember her.
a|sad|如果是我寫，會讓打水的女孩送他一塊麵包，再看那些弦一眼。|If I were writing it, the girl with the bucket would bring him bread, and look at the strings once more.
@nadir
g|happy|頭髮很強韌的！一束頭髮，可以吊起好重的東西！|Hair's really strong! One lock can hold up something very heavy!
g|idle|不過當弦會一直走音。天氣潮濕，頭髮就會變長。|It'd keep going out of tune, though. Hair gets longer in damp weather.
a|idle|所以她唱得不太準？|So she'd sing a little off key?
g|sad|嗯。可是她家裡的人，應該聽得出來。|Mm. But I think her family would know her.
@ahd
g|headache|沒有問過她，就剪了她的頭髮。|He cut her hair without asking her.
a|sad|他沒有辦法問了。|He couldn't ask her any more.
g|idle|那應該先去找她的家人。|Then he should have looked for her family first.
g|sad|……可是他不知道她是誰。換成我，我也不知道該怎麼做。|…But he didn't know who she was. In his place, I wouldn't know what to do either.
@vellamo
g|surprised|骨頭？！|Bones?!
a|nervous|小聲一點。|Not so loud.
g|nervous|（壓低聲音）骨頭？！|(whispering) Bones?!
g|happy|……好可怕。可是我好想聽它是什麼聲音。|…How horrible. But I'd so love to hear what it sounds like.
@mizan
g|idle|頭髮本來是彎的。拉直了，才會有聲音。|Hair's curved to begin with. It has to be pulled straight before it'll make a sound.
g|happy|長的聲音低，短的聲音高。三根，就可以說三句話。|Long ones are low, short ones are high. With three, you could say three things.
@chandani
g|sad|那把琴會不會冷？|Is the harp cold, do you think?
a|surprised|琴？|The harp?
g|idle|她在水裡那麼久。要用布包起來，厚一點的。|She was in the water for ages. It should be wrapped in a cloth. A nice thick one.
a|happy|……好。他有一塊厚的布。|…All right. He has a thick cloth.
@shirin
g|lovestruck|彈琴的！是會閉著眼睛彈的那種嗎？|A musician! Is he the sort who plays with his eyes closed?
a|happy|你想到誰了？|Who are you thinking of?
g|nervous|沒有！我沒有想到誰！|No one! I wasn't thinking of anyone!
g|sad|……可是這把琴，我不想聽他彈。|…But I wouldn't want to hear him play this one.

# 5
s|palace-hall
a|idle|彈琴的人走到國王的大廳。裡面點滿了燈，正在辦婚禮。|The harper came to the king's hall. It was full of lamps, and there was a wedding going on.
a|idle|新娘是姊姊，新郎是那位騎士。|The bride was the elder sister. The groom was the knight.
a|idle|大家都以為，妹妹是自己掉進海裡的。姊姊就是這樣說的。|Everyone believed the younger had fallen into the sea by accident. That's what her sister had told them.
a|sad|國王旁邊空著一張椅子。那張椅子是我自己加的。|Beside the king was an empty chair. I added the chair myself.
a|idle|國王說：「彈一首高興的吧。」|"Play us something cheerful," said the king.
a|idle|彈琴的人把豎琴放在石頭地上，還沒有坐下。|The harper set his harp on the stone floor. He hadn't even sat down.
b|wind
a|idle|門沒有關好，風吹了進來。三根金色的弦開始發抖。|The door was ajar, and the wind blew in. Three golden strings began to tremble.
a|idle|姊姊抬起頭。她認得那個顏色。|The elder sister looked up. She knew that colour.
@nadir
g|idle|風真的會讓弦響。不用有人碰。|Wind really can make strings sound. Nobody has to touch them.
a|idle|所以是風？|So it was the wind?
g|nervous|……前面一半是風。|…The first half was the wind.
@ahd
g|angry|那個騎士，有沒有去海邊找過她？|That knight. Did he ever go down to the sea to look for her?
a|sad|歌裡沒有唱。|The song doesn't say.
g|angry|那就是沒有。|Then he didn't.
@vellamo
g|happy|全部的人都在同一間屋子裡！兇手還穿著新娘的衣服！|Everybody in the same room! And the culprit in a wedding dress!
g|happy|最後一場戲，座位排得太漂亮了！|What a seating plan for the last scene!
g|nervous|快，誰去把門關上！……不對，不要關！|Quick, somebody shut that door! …No, wait, don't!
@mizan
g|idle|琴的肚子是空的。空的才會響。|A harp's hollow inside. It has to be, or it won't sound.
g|sad|那張椅子也是空的。大廳裡最安靜的，是這兩樣東西。|The chair's empty as well. Those two were the quietest things in the hall.
a|sad|再過一會兒，就剩一樣了。|In a moment, there'll only be one.
@chandani
g|sad|姊姊現在，是不是也很害怕？|Is the big sister scared, too, right now?
a|sad|應該是。|I should think so.
g|nervous|那她現在站起來說：「是我。」還來得及嗎？|If she stood up now and said "It was me", would it be too late?
a|sad|……還來得及一點點。|…Not quite too late.
@shirin
g|sad|我最喜歡婚禮了。可是這一場，我連甜點都不想拿。|I love weddings. But I wouldn't even take a sweet at this one.
g|angry|妹妹才走多久？新郎連換一件衣服的時間都沒有吧！|How long has her sister been gone? He's barely had time to change his clothes!
a|idle|你今天對他好兇。|You're being very hard on him today.
g|angry|哼。我還沒開始呢。|Hmph. I haven't even started.

# fork
a|idle|弦響了以後，每個地方唱的都不一樣。|Once the strings begin to sound, every place sings it differently.
a|idle|還有一種唱法，那把琴從來沒有出現過。|There's even one that says there never was a harp.
a|idle|今天說哪一種呢？|Which shall I tell today?

# end strings
s|palace-hall-dusk|wind
a|idle|海那邊有一座大島，島上的人最常這樣唱。|There's a big island across the sea, and this is how they mostly sing it there.
a|idle|沒有人碰琴。第一根弦自己響了，是妹妹的聲音。|Nobody touched the harp. The first string sounded by itself, in the younger sister's voice.
a|idle|琴唱：「再見了，父親。」國王站了起來。|"Goodbye, Father," sang the harp. The king got to his feet.
a|idle|第二根弦唱：「再見了，母親。」王后摀住了嘴巴。|"Goodbye, Mother," sang the second string. The queen put her hand to her mouth.
a|idle|第三根弦過了一會兒才響。姊姊往門口退了一步。|It was a moment before the third string sounded. The elder sister took a step towards the door.
a|idle|琴唱：「是姊姊把我推進海裡的。」|"It was my sister," sang the harp, "who pushed me into the sea."
b|off
a|idle|風停了。每個人都看著新娘，沒有人說話。|The wind dropped. Everyone was looking at the bride, and no one spoke.
a|idle|姊姊後來怎麼樣，很多人都不唱。他們唱到這裡就停了。|Many singers leave out what became of the elder sister. This is where they stop.
@after
a|idle|那時候大家都在看姊姊。我會想去看新郎。|Everyone was looking at the elder sister. I'd want to look at the groom.
a|idle|他送了姊姊戒指，又送妹妹項鍊。三根弦，沒有一根提到他。|He gave one a ring and the other a necklace. Three strings, and not one of them mentions him.
a|sad|如果是我寫，會有第四根弦。它問他：「你去海邊找過我嗎？」|I'd write a fourth string. "Did you ever go to the sea to look for me?" it would ask him.
@nadir
g|sad|她先跟爸爸媽媽說再見，最後才說是誰推的。|She said goodbye to her parents first. Only then did she say who'd pushed her.
a|sad|你覺得為什麼？|Why, do you think?
g|idle|因為說完那一句，大家就聽不進別的了。|Because once she'd said that, nobody would hear anything else.
a|sad|……對。|…Yes.
g|nervous|姊，如果我變成一把琴，你認得出來嗎？|Sis, if I turned into a harp, would you know me?
a|happy|認得出來。你會先講頭髮遇到水會變長。|I would. You'd start by telling us how hair gets longer in the damp.
g|happy|嗯！三根弦都會講這個！|Yes! On all three strings!
@ahd
g|idle|說出來了。這種事，應該要說出來。|It's been said. A thing like that ought to be said.
a|idle|最後是一把琴說的。|In the end, it was a harp that said it.
g|angry|因為活著的人都沒有問。她父親沒有，那個騎士也沒有。|Because none of the living had asked. Not her father, and not that knight.
a|idle|換成你，第一句會問什麼？|What would you have asked first?
g|headache|我會問姊姊：「你是從哪一天開始難過的？」|I'd have said to the elder, "What day did it start to hurt?"
a|surprised|你不先問她做了什麼？|Not what she'd done?
g|sad|琴會說那一件。我問的這件，沒有人會替她說。|The harp can tell us that. Nobody's going to tell us the other.
g|happy|……你剛剛說第三根弦之前，等了一下。我喜歡聽你這樣說。|…You waited, just now, before the third string. I like it when you tell it that way.
@vellamo
g|happy|三句台詞，全場都不敢動！這個主角連嘴巴都沒有！|Three lines, and the whole room's frozen! And our heroine hasn't even got a mouth!
a|happy|她只有弦。|She's only got strings.
g|idle|先說再見，再說兇手。順序換過來，就差多了。|Goodbyes first, then the culprit. Swap them round and it's not half so good.
g|angry|扣分的是那個騎士！第一段就惹事，最後一句台詞都沒有！|The knight's the one losing points! He starts all the trouble, and he doesn't get a single line at the end!
a|idle|所以我想給他第四根弦。|That's why I'd like to give him a fourth string.
g|happy|加進去！加進去我就給滿分！|Put it in! Put it in, and it's full marks!
g|sad|……我聽過水手唱這種歌。唱完大家都不說話，過一會兒才倒酒。|…I've heard sailors sing songs like this. Nobody speaks afterwards. It's a while before anyone pours.
a|sad|那我們也等一會兒，再倒茶。|Then we'll wait a while, too, before the tea.
@mizan
g|idle|第一根弦最長，第三根最短。所以最後一句，聲音最高。|The first string's the longest and the third's the shortest. So the last line was the highest.
a|surprised|我剛才說的時候，沒有想到這個。|I didn't think of that when I was telling it.
g|idle|高的聲音，傳到最後一排也聽得見。她選得很好。|A high note reaches the very back row. She chose well.
g|sad|（摸了摸自己的髮尾）……「再見了」。奇怪。|(touching the ends of their hair) …"Goodbye." How odd.
a|sad|怎麼了？|What is it?
g|sad|不知道。忽然覺得茶好燙，不想喝了。|I don't know. The tea seems too hot, all of a sudden. I don't want it.
a|idle|那就先放著。等一下再喝。|Then leave it there. Drink it later.
@chandani
g|sad|跟爸爸說再見……跟媽媽說再見……|Goodbye to her father… goodbye to her mother…
g|idle|琴唱完以後，要住在哪裡？|Where does the harp live, after it's finished singing?
a|idle|歌裡沒有說。|The song doesn't say.
g|happy|放在媽媽的房間！每天早上打開窗戶，讓風進去！|In her mum's room! They can open the window every morning and let the wind in!
a|happy|這樣她每天都可以說一句話。|Then she'd get to say something every day.
g|happy|嗯！叫她說「早安」！不要再說「再見」了！|Yes! She can say "Good morning"! No more "Goodbye"!
a|sad|……好。第一句就寫「早安」。|…All right. "Good morning." I'll write that first.
@shirin
g|sad|國王還說要一首高興的……|And the king had asked for something cheerful…
a|sad|嗯。他以為只是來聽音樂的。|Mm. He thought he was just there for the music.
g|angry|好，現在說那個騎士！兩份禮物都是他送的，他一句話都沒有？！|Right, now for that knight! He gave both presents, and he hasn't a word to say?!
a|idle|你到現在還沒說過他帥。|You still haven't called him handsome.
g|idle|帥沒有用。這種客人，舊賬沒有結清，我不會讓他開新的。|Looks are no good. If a customer hasn't settled his old account, I don't open him a new one.
g|sad|姊姊也傻。為了這種人，把每天幫她綁頭髮的人推下去了。|And the elder was a fool. She pushed in the one person who did her hair every day, for the sake of that.
a|sad|……對。她們是同一個房間長大的。|…Yes. They grew up in the same room.

# end broken
s|palace-hall-dusk|wind
a|idle|更北邊的山谷裡，唱的是另外一種。|In the valleys farther north, they sing a different one.
a|idle|第一根弦唱：「新娘是我姊姊。」|"The bride is my sister," sang the first string.
a|idle|第二根弦唱：「新郎本來要娶的是我。」|"The groom was going to marry me," sang the second.
a|idle|新娘哭了起來，怎麼樣都停不下來。|The bride began to cry, and couldn't stop.
a|idle|客人對新郎說：「把琴摔了吧！」他把豎琴舉起來，往地上一摔。|"Break the harp!" the guests told the groom. He lifted it high, and smashed it on the floor.
s|palace-hall
a|happy|琴碎了。碎片中間，站著一個活生生的女孩，頭髮是金色的。|The harp broke. And there among the pieces stood a living girl, with golden hair.
a|idle|這一句是我自己加的：她看了看自己的手，再看姊姊。|This line I added myself: she looked at her hands, and then at her sister.
a|idle|姊姊後來受了罰。每個山谷唱的都不一樣，大多罰得很重。|The elder was punished. Each valley sings it differently, but it's mostly harsh.
@after
a|sad|我會想到彈琴的人。他走了好遠的路，一首曲子都還沒彈。|I think about the harper. He'd come such a long way, and hadn't played a single tune.
a|sad|大家圍著妹妹，沒有人問他：「那是你的琴嗎？」|Everyone was crowding round the girl. No one asked him, "Was that your harp?"
a|idle|如果是我寫，妹妹會幫他撿碎片，再親手送他三根頭髮。|If I were writing it, she'd help him pick up the pieces, and give him three hairs with her own hand.
@nadir
g|surprised|摔碎就活了？！等一下，這個要怎麼解釋？！|It breaks and she's alive?! Wait, how do you explain that?!
g|idle|除非琴是她的殼。像蟬那樣，殼裂開了，裡面的才能出來。|Unless the harp's her shell. Like a cicada. It has to split before what's inside can get out.
a|happy|你幫它想到道理了。|You've found it a reason.
g|happy|嗯！所以不能好好收在盒子裡！收得越好，她越出不來！|Mm! So you mustn't keep it safe in a box! The safer it is, the longer she's stuck!
g|nervous|……姊，我小時候打破過你一個杯子。藍色的。|…Sis, I broke a cup of yours when I was little. A blue one.
a|surprised|原來是你。|So that was you.
g|nervous|我看過了。裡面沒有人。|I did check. There wasn't anybody in it.
@ahd
g|surprised|她回來了？|She came back?
a|happy|回來了。|She came back.
g|happy|……好。|…Good.
a|happy|你不先問合不合規矩？|You're not going to ask whether it's allowed?
g|happy|等一下再問。先給她一件乾的衣服，厚一點，領子要高。|Later. Get her something dry to wear first. Thick, with a high collar.
a|sad|那姊姊呢？|And the elder sister?
g|headache|要判。可是罰得太重，妹妹剛回來，又要少一個人。|She has to answer for it. But if it's too harsh, the girl's only just back, and she loses somebody again.
g|idle|……應該先問妹妹。別人都不要先開口。|…They should ask the younger one first. Nobody else should speak before her.
@vellamo
g|surprised|摔了？！人家的琴耶！你知道那個要做多久嗎！|He smashed it?! That was somebody's harp! Do you know how long those take to make?!
a|happy|你先聽後面那一句。|Listen to the next line.
g|surprised|……她站起來了？！|…She's standing up?!
g|happy|好！摔得好！再摔一把！|Good! Well smashed! Do another one!
a|nervous|沒有第二把了。|There isn't another one.
g|idle|前面憋得好久，這裡好痛快！只扣半分，那一眼我還想看下去。|After all that holding my breath, what a relief! Half a point off. I wanted more of that look.
a|sad|你覺得她會說什麼？|What do you think she'd say?
g|sad|「你的手好冰。」……我覺得她會先說這個。|"Your hands are like ice." …I think she'd say that first.
@mizan
g|happy|琴碎了，人就完整了。|The harp's in pieces, and she's whole.
a|idle|那些碎片呢？|And the pieces?
g|happy|很好看。每一塊都不一樣，而且不用再拼回去。|They're nice to look at. Each one's different, and nobody has to put them together again.
g|idle|我想到一個笑話。那個人為什麼要摔琴？|I've thought of a joke. Why did he smash the harp?
a|surprised|……為什麼？|…Why?
g|happy|因為他們談不下去了。|Because it kept harping on about it.
a|happy|（把茶杯放下，免得灑出來）|(putting her cup down before it spills)
@chandani
g|laughing|活了！她活了！哇嘎嘎！|She's alive! She's alive! Wakakaka!
g|nervous|可是地上都是碎片。她沒有穿鞋子吧？會踩到！|But there are bits all over the floor. She hasn't got any shoes on, has she? She'll tread on them!
a|surprised|……我沒有想到鞋子。|…I never thought about shoes.
g|idle|叫她先不要動！我去拿掃把，掃完再背她出來！|Tell her not to move! I'll get a broom, and sweep up, and then I'll carry her out!
a|happy|那我把你寫進去。拿掃把的那一個。|I'll write you in, then. You're the one with the broom.
g|happy|要寫得很勇敢喔！|Make me really brave!
a|happy|（提筆）……她衝進大廳，手上拿著一支掃把。|(picking up her pen) …She charged into the hall, broom in hand.
@shirin
g|surprised|活了？！我手帕都拿出來了！|She's alive?! I'd already got my handkerchief out!
a|happy|那可以收起來了。|You can put it away, then.
g|happy|不行，高興也要用！|No, I need it for happy tears, too!
a|idle|那她跟騎士呢？你想要他們在一起嗎？|What about her and the knight? Would you like them to be together?
g|idle|不想。|No.
a|surprised|這麼快就決定了？|That was quick.
g|idle|他差一點就娶了別人耶。她剛回來，應該先睡飽，吃一頓熱的。|He was about to marry someone else! She's only just back. She needs a good sleep and a hot meal first.
g|happy|睡飽了，再把那條項鍊找回來賣掉，給自己買一艘船！|And when she's rested, she can find that necklace, sell it, and buy herself a ship!

# end miller
s|farmland
a|idle|這一種，前面有一段要改。妹妹漂到磨坊的時候，還活著。|For this one, I have to change something. When she drifted down to the mill, she was still alive.
a|idle|磨坊主人把她拉上岸。她說：「送我回家，這條金項鍊給你。」|The miller pulled her out. "Take me home," she said, "and you can have this gold necklace."
a|idle|他接過項鍊，又把她推回水裡。|He took the necklace, and pushed her back into the water.
a|idle|所以沒有豎琴，也沒有弦。彈琴的人沒有出現過。|So there's no harp, and there are no strings. The harper never comes into it.
s|farmland-dusk
a|idle|後來這件事被人知道了。他在自己磨坊的門口被處死。|Later it all came out. The miller was put to death at his own mill gate.
a|idle|歌就唱到這裡。姊姊去了哪裡，沒有人再提起。|And that's where the song ends. Nobody mentions the elder sister again.
s|palace-hall
a|sad|這一句是我自己加的：國王的大廳裡，婚禮照樣辦了。|This line I added myself: in the king's hall, the wedding went ahead just the same.
@after
a|sad|我會想到磨坊主人的女兒，就是出來打水的那個女孩。|I think about the miller's daughter, the girl who came out for water.
a|sad|她喊爸爸來，是要他救人的。後來，她連爸爸也沒有了。|She called her father so that he'd help. And in the end, she lost her father, too.
a|idle|如果是我寫，會讓她離開那條河，去別的地方開一間麵包店。|If I were writing it, she'd leave that river, and open a bakery somewhere else.
@nadir
g|sad|她已經上岸了。|She was already out of the water.
a|sad|嗯。|Mm.
g|angry|打水的女孩沒有做錯！她看見了，就喊了！|The girl with the bucket did nothing wrong! She saw something, and she called out!
g|angry|觀察的人，只要把看到的說出來。後面的事，不能算在她頭上！|An observer's job is to say what they see. What happens after that can't be her fault!
a|surprised|你今天好堅持。|You feel strongly about this.
g|nervous|因為晚上睡不著的時候，她一定會一直算。|Because when she can't sleep, she's bound to keep going over it.
a|sad|那要有人去跟她說。|Then somebody needs to tell her.
g|idle|你寫一個弟弟給她。弟弟會說。|Write her a little brother. He'll tell her.
@ahd
g|angry|項鍊去了哪裡，現在知道了。|So now we know where the necklace went.
a|idle|你從一開始就在問。|You've been asking from the start.
g|angry|他收了項鍊，就是答應送她回家。|He took the necklace. That was a promise to take her home.
g|idle|兩個人推過她。只有一個人受罰。|Two people pushed her. Only one was punished.
a|sad|另外一個，是國王的女兒。|The other one was the king's daughter.
g|sad|……歌裡有唱這一句嗎？|…Does the song say that?
a|idle|沒有。唱到磨坊門口，就不唱了。|No. It gets as far as the mill gate, and stops.
g|idle|那你剛剛那場婚禮，加得對。應該要有人記得她還在那裡。|Then you were right to add the wedding. Somebody ought to remember she's still there.
@vellamo
g|surprised|就這樣？姊姊呢？！|Is that it? What about the sister?!
a|idle|沒有了。|That's all there is.
g|angry|開場就在的兇手，到結尾不見了？！這個洞也太大了！扣兩分！|The culprit's there from the first scene, and she just vanishes?! That's an enormous hole! Two points off!
g|sad|……等一下。我在路上聽過好多真的案子，都是這樣結束的。|…Hold on. I've heard plenty of real cases on the road, and that's just how they finish.
a|sad|抓到一個，就不找了。|They catch one, and stop looking.
g|sad|嗯。大家鬆了一口氣，回家吃飯。|Mm. Everybody breathes out and goes home to dinner.
g|idle|兩分還它。這個洞留著，我以後才會一直想到。|It can have its two points back. If the hole's still there, I'll keep thinking about it.
a|idle|（替她把茶加滿）|(topping up her tea)
@mizan
g|idle|水輪轉一圈，會回到原來的地方。|A mill wheel goes round once, and it's back where it started.
g|sad|她也是。上了岸，又回到水裡。|So did she. Out of the water, and back in.
a|sad|只差一步，就回家了。|She was one step from going home.
g|idle|項鍊也是一個圈。從騎士到妹妹，再到磨坊主人，都沒有好事。|The necklace is a circle, too. From the knight to the sister to the miller, and no good to any of them.
a|idle|你會怎麼處理它？|What would you do with it?
g|idle|從中間剪開，拉直。這樣就只是一條線了。|Cut it in the middle and pull it straight. Then it's only a line.
g|happy|一條線可以用來量東西。量岸邊有多遠。|You can measure with a line. You could measure how far it is to the bank.
@chandani
g|angry|他是大人耶！都已經拉上來了！|He's a grown-up! He'd already got her out!
g|angry|拉上來，就是要送回家啊！不然為什麼要拉！|If you pull someone out, you take them home! Why else would you do it?!
a|sad|嗯。本來應該是這樣。|Mm. That's how it should have gone.
g|nervous|……那打水的姊姊，現在誰陪她？|…Then who's looking after the girl with the bucket now?
a|idle|你有辦法嗎？|Have you got an idea?
g|idle|有！來坎貝開麵包店！早上驢子會排隊，我也會排！|Yes! She can open her bakery in Cambay! The donkeys will queue up every morning, and so will I!
g|happy|我們洗驢子的那條河，水只到膝蓋。她不用怕。|The river where we wash the donkeys only comes up to your knees. She needn't be scared.
a|happy|（寫下來）……坎貝。水只到膝蓋。|(writing it down) …Cambay. Water up to the knees.
@shirin
g|idle|好，我來對一下賬。項鍊，找到了。|Right, let me go over the books. One necklace: found.
a|idle|在磨坊主人手上。|The miller had it.
g|idle|推她的有兩個人。歌裡只收了一筆。|Two people pushed her. The song's only collected from one.
a|sad|另外一筆呢？|And the other?
g|idle|那個叫呆賬，沒有人敢去要的那種。我們櫃檯也有，都寫得好小。|That's a bad debt. The sort nobody dares ask for. We've some at the bank, always written very small.
a|sad|寫得小，就比較不會有人問。|If it's small, fewer people ask.
g|sad|所以我抄賬的時候，都會偷偷把它抄大一點。|So when I copy out the ledger, I always make it a little bigger, on the quiet.
g|happy|你也寫大一點！「姊姊」兩個字，要寫得跟「磨坊」一樣大！|You do it, too! Write "sister" every bit as big as "mill"!
`
});
