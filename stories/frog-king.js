/* 〈青蛙王子〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   客人在這篇猜「魔法怎麼解開」。第五段每人猜一個,選結尾就是選答案。
   睡覺的地方一律寫成枕頭上,維持輕鬆好笑。 */
TEA.stories.push({
  id: 'frog-king',
  title: '青蛙王子|The Frog King',
  blurb: '青蛙幫公主撈回金球，還說自己中了魔法。要怎麼做，魔法才會解開？|A frog fetches a princess\'s golden ball, and says he\'s under a spell. How do you break it?',
  region: 'europe', place: '德國與蘇格蘭|Germany and Scotland',
  origin: '格林兄弟把它放在童話集的第一篇，一八一二年出版。蘇格蘭的說法可能更早，一五四九年的一本書裡就提過〈世界盡頭的井〉，故事裡的女孩不是公主，是被叫去打水的繼女。|The Brothers Grimm put it first in their collection, published in 1812. Scotland may have had the story earlier: a book of 1549 already mentions "The Well of the World\'s End". The girl in that one isn\'t a princess. She\'s a stepdaughter who\'s been sent for water.',
  history: '解開魔法的方法一直在變。格林寫的是摔到牆上，蘇格蘭是砍下青蛙的頭。一八二三年，泰勒把故事翻成英文，覺得摔牆太粗魯，改成讓青蛙在枕頭上睡三個晚上。大家現在最熟的親吻，反而是後來才出現的，這幾本早期的書裡都沒有。|The way to break the spell keeps changing. In the Grimms\' book he\'s thrown against a wall. In Scotland his head\'s cut off. When Edgar Taylor translated it into English in 1823, he changed the wall to three nights asleep on a pillow. The kiss that everybody knows came later, and isn\'t in any of these early books.',
  parts: ['金球', '答應', '啪嗒，啪嗒', '同一個盤子', '枕頭'],
  endings: [
    { id: 'wall', title: '摔到牆上|Against the Wall', hint: '德國的說法：公主受夠了。|As told in Germany: the princess has had enough.', source: '一八一二年的《格林童話》|the Grimms\' tales, 1812' },
    { id: 'axe', title: '拿斧頭來|Fetch an Axe', hint: '蘇格蘭的說法：青蛙自己開口要的。|As told in Scotland: it\'s the frog who asks for it.', source: '蘇格蘭的〈世界盡頭的井〉|"The Well of the World\'s End", from Scotland' },
    { id: 'three-nights', title: '三個晚上|Three Nights', hint: '英文版的說法：什麼都沒有做。|From the English translation: nobody does anything.', source: '一八二三年泰勒的英文譯本|Edgar Taylor\'s English translation, 1823' }
  ],
  script: `
# open
a|happy|今天有一隻青蛙，他說自己中了魔法。|There's a frog today. He says he's under a spell.
a|happy|你要猜的是，怎麼做才能解開。每個地方的方法都不一樣喔。|You have to guess how to break it. They've got a different way of doing it everywhere.
@nadir
g|happy|解魔法！可以試幾次？！|Breaking a spell! How many tries do I get?!
a|idle|青蛙只有一隻。|There's only one frog.
g|nervous|……那要小心一點試。|…I'd better be careful, then.
@ahd
g|idle|誰下的魔法？|Who put it on him?
a|idle|一個壞女巫。書上只寫了一句。|A wicked witch. She only gets one line.
g|idle|那應該去找女巫。|Then somebody should go and see the witch.
@vellamo
g|happy|這個我會！我在好多客棧都聽過！|I know this one! I've heard it at lots of inns!
a|happy|每一間說的都一樣嗎？|Was it the same at every inn?
g|surprised|……啊，不一樣耶！|…Oh. No, it wasn't!
@mizan
g|happy|青蛙的形狀很好。蹲著是圓的，跳起來是長的。|Frogs are a good shape. They're round when they sit, and long when they jump.
a|happy|今天他大部分都蹲著。|This one mostly sits.
g|happy|剛好。|Just right.
@chandani
g|surprised|青蛙！他一個人嗎？有沒有朋友？|A frog! Is he all alone? Has he got any friends?
a|idle|他住在井裡，一個人。|He lives in a well. All alone.
g|happy|那我知道怎麼解了！先當朋友！|Then I know how to do it! Make friends first!
@shirin
g|lovestruck|中了魔法的青蛙！裡面一定是王子！|A frog under a spell! It's got to be a prince in there!
a|nervous|書名都寫出來了……|It does say so in the title…
g|happy|對吧！我就知道！|See! I knew it!

# recap
a|idle|我先把前面的線拉一遍。|Let me run the first part of the thread through my fingers.
s|forest
a|idle|公主的金球掉進井裡。青蛙幫她撈上來，她答應當他的朋友。|A princess dropped her golden ball down a well. A frog fetched it, and she promised to be his friend.
a|nervous|她拿了球就跑掉了。|She took the ball, and ran.
s|palace-hall
a|idle|第二天青蛙來敲門。國王叫她遵守約定。|Next day the frog came knocking. The king said that a promise is a promise.
a|idle|青蛙坐在桌上，吃了她盤子裡的東西，又要睡她的枕頭。|The frog sat on the table, and ate off her plate. Then he wanted to sleep on her pillow.
a|idle|他說自己中了魔法。可是要怎麼解，他不肯先說。|He said he was under a spell. But he wouldn't tell her how to break it.
@nadir
g|happy|我去問了一隻青蛙。牠跳走了。|I went and asked a frog. It hopped away.
g|idle|所以還不能下結論。|So I haven't got a result yet.
@ahd
g|idle|我這幾天答應別人以前，都會先想三次。|I've been thinking three times before I promise anything.
g|idle|買菜變得好慢。說吧。|Shopping takes for ever now. Go on.
@vellamo
g|happy|我去那幾間客棧對過答案了！|I went back to those inns, and compared answers!
g|angry|他們吵起來了！你快說，我要去公布！|They had a row about it! Go on, I've got to tell them who's right!
@mizan
g|idle|我畫了那隻青蛙。畫到一半，覺得裡面有別的東西。|I drew the frog. Halfway through, I felt there was something else inside.
g|happy|我先停在那裡。|I've stopped there for now.
@chandani
g|happy|我找到一隻青蛙！我跟牠說了早安！|I found a frog! I said good morning to it!
g|idle|牠沒有變。不過牠也沒有跑！|It didn't change. But it didn't run away, either!
@shirin
g|happy|我把錢莊後面那口井看過了！|I had a look in the well behind the bank!
g|sad|只有一隻鞋子，還不成對。快說！|There was only a shoe. It didn't even have a partner. Go on!

# 1
s|forest
a|idle|有個公主，最喜歡玩一顆金球。她在井邊把它丟高，再接住。|There was a princess who loved her golden ball. She'd toss it up beside the well, and catch it again.
a|idle|有一天她沒接到。金球滾啊滾，撲通一聲，掉進井裡。|One day she missed. The golden ball rolled and rolled, and went plop into the well.
a|sad|井好深，看不到底。她坐在旁邊大哭。|The well was so deep that you couldn't see the bottom. She sat down beside it, and howled.
a|idle|她越哭越大聲，連樹上的鳥都飛走了。|She howled louder and louder, till the birds flew out of the trees.
a|surprised|有人說：「你哭得石頭都要難過了。怎麼了？」|"You'd make a stone feel sorry for you," somebody said. "What's the matter?"
a|idle|她抬頭一看，沒有人。只有一隻青蛙，把大大的頭伸出水面。|She looked round. There was nobody there, only a frog, poking his fat head out of the water.
@nadir
g|happy|會說話的青蛙！而且會先問原因！|A frog who talks! And he asks what's wrong first!
g|idle|金子好重。他要用力踢水，才拿得上來。|Gold's so heavy. He'd have to kick really hard to bring it up.
@ahd
g|idle|球掉了，再買一顆就好。|She's lost a ball. She can buy another.
a|idle|是金的。|It was gold.
g|idle|……那是我會去撈。|…Then I'd go in after it.
@vellamo
g|happy|「石頭都要難過了」！這隻青蛙會講話！|"You'd make a stone feel sorry"! This frog's got a way with words!
g|idle|當過王子的，就是不一樣……啊，我先不能說。|You can tell he's been a pr… Oh. I'm not supposed to say yet.
@mizan
g|happy|金色的圓，掉進黑色的圓裡面。|A gold circle, falling into a black circle.
g|idle|撲通的時候，還有好多水的圓。|And when it goes plop, there are lots of circles of water.
@chandani
g|happy|青蛙好好喔！看到人家哭，就出來問！|What a nice frog! He sees somebody crying, and comes out to ask!
g|idle|我也是這樣。所以我都有帶糖。|I'm like that, too. That's why I always carry sweets.
@shirin
g|sad|掉東西真的會哭！我上次掉一個耳環，哭到店家都來幫忙找！|You do cry when you lose things! I lost an earring once, and cried so much that the whole shop came to look!
a|idle|有找到嗎？|Did they find it?
g|nervous|……在我另一邊的耳朵上。|…It was in my other ear.

# 2
s|forest
a|idle|公主說：「我的金球掉下去了。你要是撈上來，我什麼都給你。」|"My golden ball's down there," said the princess. "If you get it back, you can have anything you like."
q|青蛙會要什麼？|What will the frog ask for?
o|公主的王冠|Her crown
a|idle|王冠啊。青蛙戴起來會掉到脖子上。他沒有要。|Her crown. It'd slip down round his neck. He didn't want it.
a|idle|他在井裡一個人住了好久。他想要的，是有人當他的朋友。|He'd lived all alone in that well for so long. What he wanted was a friend.
o|當她的朋友|To be her friend
a|surprised|對了！你怎麼知道他一個人很無聊？|That's right! How did you know he was lonely?
o|好多好多蒼蠅|Lots and lots of flies
a|happy|他應該要考慮一下的。可是他沒有要。|He ought to have thought about that. But he didn't ask for them.
a|idle|他在井裡一個人住了好久。他想要的，是有人當他的朋友。|He'd lived all alone in that well for so long. What he wanted was a friend.
q|end
r
a|idle|青蛙說：「我不要珠寶，也不要衣服。」|"I don't want your jewels," said the frog, "or your clothes."
a|idle|他說：「我要當你的朋友。跟你同桌吃飯，睡在你的枕頭上。」|"I want to be your friend," he said, "and eat at your table, and sleep on your pillow."
a|happy|公主說：「好好好，都答應你！」|"Yes, yes, I promise!" said the princess.
a|nervous|她心想：「一隻青蛙，又不會真的來。」|"He's only a frog," she thought. "He'll never really come."
a|idle|青蛙潛下去，把球叼上來。公主拿了就跑。|Down went the frog, and brought up the ball. The princess snatched it, and ran.
a|sad|他在後面喊：「等等我！我跑不快！」如果是我寫，她會回頭一次。|"Wait for me!" he called. "I can't run that fast!" If I were writing it, she'd have looked back once.
@nadir
g|surprised|他要的東西好奇怪！不要錢，要枕頭！|What a funny thing to ask for! Not money, but a pillow!
g|happy|這是線索！枕頭跟魔法有關！|That's a clue! The pillow's got something to do with the spell!
@ahd
g|angry|她答應的時候，就沒有要做。|She never meant to do it, even when she promised.
g|idle|可是青蛙也不對。人家在哭，你趁這個時候開條件。|But the frog's wrong, too. She was crying, and that's when he started making terms.
@vellamo
g|happy|哈哈！「什麼都給你」！這句話千萬不可以說！|Ha! "Anything you like"! Never, ever say that!
g|happy|我第一年做生意就說過！最後送出去三張地毯！|I said it my first year in trade! I ended up giving away three carpets!
@mizan
g|idle|她跑的時候是直線。他跳的時候是一個一個的弧。|She runs in a straight line. He goes in arches, one after another.
g|sad|弧比較慢。|Arches are slower.
@chandani
g|sad|「我跑不快」……等等他嘛！他的腳那麼短！|"I can't run that fast"… Wait for him! He's got such short legs!
g|angry|而且她說好要當朋友的！|And she said she'd be his friend!
@shirin
g|nervous|這個我也不好說她……金球拿到的時候，真的會忘記。|I can't really blame her… When you get your golden ball back, you do forget everything else.
g|happy|可是青蛙有證據！他全部記得！她慘了！|But that frog remembers every word! She's in for it now!

# 3
s|palace-hall
a|idle|第二天，公主跟國王一起吃飯。外面有聲音，啪嗒，啪嗒。|Next day the princess was at dinner with the king, when there was a noise outside. Splish, splash. Splish, splash.
a|idle|那個聲音爬上了大理石樓梯，然後敲門。|It came up the marble stairs, and then it knocked at the door.
a|surprised|公主打開門，看到青蛙，砰一聲又把門關上。|The princess opened it, saw the frog, and slammed it shut again.
a|idle|國王問：「外面是誰？有巨人要抓你嗎？」|"Who is it?" asked the king. "Is there a giant come to get you?"
a|nervous|公主說：「不是巨人，是一隻討厭的青蛙。」她只好全部說出來。|"It isn't a giant," said the princess. "It's a horrid frog." And she had to tell him everything.
a|idle|國王說：「答應過的事，就要做到。去開門。」|"If you've promised, you must do it," said the king. "Go and let him in."
@nadir
g|happy|啪嗒！啪嗒！姊，樓梯有幾階？！|Splish! Splash! How many stairs were there?!
a|nervous|書上沒有寫……|The book doesn't say…
g|surprised|青蛙跳樓梯超辛苦的！他一定跳了一整天！|It's really hard for a frog to jump up stairs! It must have taken him all day!
@ahd
g|happy|國王說得對。|The king's right.
g|headache|……可是他沒有問青蛙，那些條件是怎麼來的。|…But he never asked the frog how he got her to agree.
@vellamo
g|happy|「有巨人要抓你嗎」！國王好幽默！|"Is there a giant come to get you"! I like this king!
g|happy|我要是國王，我也想看看是誰，會讓她把門甩那麼大聲！|I'd want to see who it was, too, if she slammed the door like that!
@mizan
g|happy|啪嗒，啪嗒。濕的腳印，一個一個走上白色的樓梯。|Splish, splash. Wet footprints, all the way up the white stairs.
g|idle|門關上了。腳印停在門口。|The door shuts. The footprints stop outside.
@chandani
g|happy|他來了！他自己走來的！好遠耶！|He came! All by himself! It's such a long way!
g|angry|怎麼可以對客人關門！要先給他水！青蛙沒有水會乾掉！|You can't shut the door on a guest! You've got to give him some water! Frogs dry out!
@shirin
g|happy|哈哈哈！在爸爸面前被抓到！|Ha ha ha! Found out in front of her father!
g|nervous|我懂那個感覺。整張桌子忽然安靜下來。|I know that feeling. The whole table goes quiet.

# 4
s|palace-hall
a|idle|青蛙跳進來，說：「把我抱到你旁邊。」|In hopped the frog. "Lift me up beside you," he said.
a|idle|他坐在椅子上，又說要坐到桌上。坐到桌上，又說盤子太遠。|He got on the chair, and wanted to be on the table. He got on the table, and the plate was too far away.
a|idle|他說：「把金盤子推過來一點，我們一起吃。」|"Push your golden plate a bit nearer," he said, "so we can eat together."
a|nervous|他吃得好香。公主每一口都吞不下去。|He enjoyed his dinner very much. The princess could hardly swallow a bite.
a|idle|吃飽了，他說：「我累了。帶我去你的枕頭上睡。」|When he'd had enough, he said, "I'm tired. Carry me up to your pillow."
a|sad|公主哭了。國王不高興地看著她，她就用兩根手指把青蛙拎起來。|The princess began to cry. But the king gave her a stern look, so she picked up the frog with two fingers.
a|sad|我總會想，她那天晚上，有沒有一個人可以說話。|I always wonder if she had anyone to talk to that night.
@nadir
g|idle|他的要求一次比一次近。椅子，桌子，盤子，枕頭。|Every time, he asks to be a bit nearer. Chair, table, plate, pillow.
g|surprised|像在接近什麼！是不是距離要夠近，魔法才會動？！|He's closing in! Maybe the spell only works if he's near enough?!
@ahd
g|headache|她在哭。|She's crying.
a|sad|嗯。|Mm.
g|idle|答應過的要做到。可是她每讓一步，他就多要一步。|You keep your promises. But every time she gives way, he wants a bit more.
@vellamo
g|happy|這隻青蛙臉皮好厚！我開始喜歡他了！|What a cheek he's got! I'm starting to like him!
g|sad|……可是公主那邊我也懂。飯吃到一半，有人一直靠過來。|…I do feel for the princess, though. You're trying to eat, and somebody keeps edging closer.
@mizan
g|idle|兩根手指拎著。中間吊著一隻青蛙。|Two fingers, and a frog dangling in between.
g|happy|她想碰的地方越少越好。那個形狀好小。|She wants to touch as little of him as she can. It makes a very small shape.
@chandani
g|surprised|用兩根手指？！這樣他會不舒服！要用兩隻手捧！|With two fingers?! That's not comfy! You've got to cup your hands!
g|sad|……可是她哭了耶。她真的不喜歡。那怎麼辦……|…But she's crying. She really doesn't like it. What do we do…
@shirin
g|idle|她每一口都吞不下去，還要被爸爸瞪。|She can't get a bite down, and her father's glaring at her.
g|sad|小時候被叫去跟不喜歡的親戚坐，就是這樣。|It's like when you're little, and they make you sit by a relation you don't like.

# 5
s|inn-room-dusk
a|idle|公主把青蛙放在房間的角落，自己躺下來睡。|The princess put the frog in a corner of her room, and lay down to sleep.
a|idle|過了一會兒，啪嗒，啪嗒。青蛙到了床邊。|After a while, there it was again. Splish, splash. The frog was beside her bed.
a|idle|他說：「我也累了。把我放到枕頭上，不然我跟你父親說。」|"I'm tired, too," he said. "Put me on your pillow, or I'll tell your father."
a|idle|她坐起來，看著他。他也看著她。|She sat up, and looked at him. He looked at her.
a|idle|他就是在這裡解開魔法的。|And this is where the spell's broken.
a|happy|好了。換你猜，是怎麼解開的？|Right. It's your turn. How?
q|魔法要怎麼解開？|How do you break the spell?
o|親他一下|Kiss him
a|happy|親一下。我就知道會有人這樣猜。|A kiss. I knew somebody would say that.
o|用力摔到牆上|Throw him at the wall
a|surprised|摔、摔牆？！你看起來那麼溫柔……|Th-throw him?! And you look so gentle…
o|砍掉他的頭|Chop off his head
a|nervous|……你有沒有聽過這個故事？沒有？那你好可怕。|…Have you heard this story before? No? Then you're scary.
o|讓他好好睡覺|Let him have a good sleep
a|happy|睡一覺就好。我生病的時候，也是這樣想的。|Just sleep it off. That's what I think when I'm ill.
q|end
@nadir
g|happy|先曬乾，再泡水！變兩次，就變回去了！|Dry him out, and then put him back in water! Change him twice, and he's back to normal!
a|happy|這個書上沒有。|That one's not in any of the books.
g|happy|那是他們還沒有試！|They just haven't tried it!
@ahd
g|idle|問他。他自己應該知道。|Ask him. He ought to know.
a|happy|他不肯說。|He won't say.
g|headache|……那我會先叫他下去。說清楚了再上來。|…Then I'd tell him to get down. He can come back up when he's explained.
@vellamo
g|happy|親一下！我每間客棧聽到的都是親一下！|A kiss! It was a kiss at every inn I've been to!
a|happy|你剛剛不是說每一間都不一樣？|You said they were all different.
g|nervous|親的地方不一樣……額頭、臉、還有一間說親腳。|They kissed different places… forehead, cheek, and one of them said his foot.
@mizan
g|idle|把他轉過來。裡面的翻到外面。|Turn him inside out.
a|surprised|怎麼翻？|How?
g|happy|打一個好大的呵欠。|A very big yawn.
@chandani
g|happy|抱一下！抱久一點！他一個人在井裡那麼久！|A hug! A long one! He's been alone in that well for ages!
g|idle|……可是她要自己想抱才可以。|…But only if she wants to.
@shirin
g|lovestruck|親一下！當然是親一下！這還用猜嗎！|A kiss! Of course it's a kiss! Do you even have to ask?!
a|nervous|嗯……|Mm…
g|surprised|你那個「嗯」是什麼意思？！不是嗎？！|What do you mean, "mm"?! Isn't it?!
@then
r

# fork
a|happy|現在大家都說是親一下。可是我翻了好多本老的書，一本都沒有。|People always say it's a kiss now. But I've been through a lot of old books, and it isn't in any of them.
a|idle|一個在德國，一個在蘇格蘭，還有一個，是翻譯的人自己改的。|One's from Germany, and one's from Scotland, and one was changed by the man who translated it.
a|nervous|有兩個有一點粗魯。你想試哪一種？|Two of them are a little rough. Which would you like to try?

# end wall
s|inn-room-dusk
a|surprised|公主氣壞了，抓起青蛙，用力往牆上一摔！|The princess was furious. She snatched up the frog, and threw him at the wall with all her might!
a|angry|她說：「這下你可以睡了吧，討厭的青蛙！」|"Now you can go to sleep, you horrid frog!" she said.
a|surprised|啪！掉下來的不是青蛙，是一個王子，眼睛好漂亮。|Splat! It wasn't a frog that fell down. It was a prince, with beautiful eyes.
a|idle|他說只有她能救他。兩個人聊了一整晚，後來就結婚了。|She was the only one who could have saved him, he said. They talked all night, and later on they were married.
s|caravan-road
a|idle|早上來了一輛馬車。車夫是王子的老僕人，叫海因里希。|In the morning a coach came. The driver was the prince's old servant, and his name was Heinrich.
a|sad|王子變成青蛙的時候，他太難過，怕心會裂開，就用三圈鐵箍住。|He'd been so sad for his master that he had three iron bands put round his heart, to stop it breaking.
a|surprised|路上「啪」的一聲，又一聲，又一聲。王子以為車子壞了。|On the way there was a loud crack, and another, and another. The prince thought the coach was breaking.
a|happy|海因里希說：「不是車子。是我心上的鐵箍斷了。」|"It isn't the coach," said Heinrich. "It's the bands coming off my heart."
@after
a|sad|故事的名字本來有一半是他的：〈青蛙王子，或鐵海因里希〉。|Half of the title used to be his. In the book it's "The Frog King, or Iron Heinrich".
a|sad|後來大家只叫它〈青蛙王子〉。另外一半不見了。|Now people just call it "The Frog King". The other half's gone.
a|idle|青蛙在井裡等人。他在外面等青蛙。|The frog was down in the well, waiting for somebody. And Heinrich was outside, waiting for the frog.
@nadir
g|surprised|摔牆？！這個我沒有猜到！|Against the wall?! I'd never have guessed that!
g|happy|所以要很快、很用力！撞的那一下，魔法就掉了！|So it has to be fast, and hard! The bump knocks the spell off!
a|nervous|不可以試喔。|You mustn't try it.
g|nervous|我不會！我只是想想！|I won't! I was only thinking!
g|idle|鐵箍也是。東西變大，鐵就會斷。他的心變大了。|It's the same with the bands. If the thing inside gets bigger, the iron snaps. His heart got bigger.
a|surprised|……嗯。因為高興。|…Mm. Because he was happy.
@ahd
g|happy|摔得好。|Good throw.
a|surprised|你前面說過，答應的事要做到。|You said people should keep their promises.
g|idle|她答應當朋友。朋友不會說「不然我跟你父親說」。|She promised to be his friend. Friends don't say, "or I'll tell your father."
g|idle|她忍到現在，才第一次說不要。所以魔法才解開。|She'd put up with it all that time. It was the first time she'd said no. That's why it worked.
a|surprised|……我唸了那麼多次，都覺得是她脾氣不好。|…All the times I've read it, I thought she had a bad temper.
g|happy|海因里希很好。三圈鐵，他一定很重。還是來接他了。|I like Heinrich. Three bands of iron must be heavy. And he still came to fetch him.
@vellamo
g|happy|哈哈哈哈！摔牆！我要回去跟那幾間客棧說！|Ha ha ha ha! Against the wall! Wait till I tell them at those inns!
g|happy|王子還很有禮貌，被摔了還說謝謝！一百分！|And he's so polite about it! He gets thrown at a wall, and says thank you! A hundred!
a|idle|海因里希呢？|What about Heinrich?
g|sad|……你就是要在我笑的時候說這個。|…You would save that for when I'm laughing.
g|sad|那三聲「啪」，我會記住。整個故事裡面，最好聽的聲音就是這個。|I'll remember those three cracks. That's the best sound in the whole story.
g|idle|他等王子等了那麼久，標題還被拿掉一半。扣編書的人十分！|He waited all that time, and then they cut him off the title. Ten points off the editor!
@mizan
g|happy|圓的，丟出去，變成長的。|Round. You throw it. And it's long.
a|happy|你前面說過，青蛙跳起來是長的。|You said frogs are long when they jump.
g|happy|嗯。他跳得比較遠。|Mm. He jumped farther than usual.
g|idle|三圈鐵。心在裡面，被抱得很緊。|Three rings of iron, holding a heart very tight.
g|sad|斷掉的時候，他會不會有一點冷？|When they came off, do you think he felt a bit cold?
a|surprised|……王子坐在他後面。應該不會。|…The prince was sitting right behind him. I don't think so.
@chandani
g|surprised|摔牆？！不可以摔青蛙！！|Against the wall?! You mustn't throw frogs!!
a|nervous|他變成王子了，沒有受傷。|He turned into a prince. He wasn't hurt.
g|angry|沒有受傷也不可以！……可是她哭了，他還一直說要。|You still mustn't! …But she was crying, and he just went on and on.
g|idle|兩個都不對。那兩個都要說對不起。|They were both wrong. So they've both got to say sorry.
a|happy|他們聊了一整晚。也許有說。|They talked all night. Perhaps they did.
g|happy|海因里希最乖！我要給他一塊餅！給他三塊！一圈一塊！|Heinrich's the best! I'm giving him some bread! Three pieces! One for each band!
@shirin
g|surprised|摔——牆？！我的親一下呢？！|Against the WALL?! What happened to my kiss?!
a|happy|這是最早的版本。|This is the oldest one.
g|happy|……不過等一下，這個好痛快！我也想摔！|…Hang on, though, it's rather satisfying! I'd like to throw something!
a|nervous|不要摔杯子。|Not the cups, please.
g|sad|可是海因里希……三圈鐵……是怕自己的心裂開……|But Heinrich… Three bands of iron… to stop his heart breaking…
g|lovestruck|主角是他吧！這才是愛！王子你去旁邊！|He's the hero! That's what I call love! Move over, Prince!

# end axe
s|farmland
a|idle|在蘇格蘭，她不是公主，是一個被後母討厭的女孩。前面要改一下。|In Scotland she isn't a princess. She's a girl with a stepmother who can't stand her. The beginning's different.
a|idle|後母給她一個篩子，叫她去世界盡頭的井，裝滿水回來。|Her stepmother gave her a sieve, and told her to fill it at the well at the world's end.
a|idle|水一直漏。青蛙說：「你答應聽我一個晚上的話，我就教你。」|The water ran straight through. "Promise to do as I say for one night," said a frog, "and I'll tell you how."
a|happy|他說：「用青苔塞住，再抹上泥巴。」篩子就不漏了。|"Stop it with moss, and daub it with clay," he said. And the sieve held water.
s|inn-room-dusk
a|idle|那天晚上他來了，吃了飯，睡了覺。天快亮的時候，他說話了。|That night he came. He had his supper, and he had his sleep. And just before dawn he spoke.
a|nervous|他說：「去拿斧頭來，把我的頭砍下來。」|"Fetch an axe," he said, "and chop off my head."
a|sad|她不肯。他說：「你答應過，今天晚上都聽我的。」|She didn't want to. "You promised," he said, "to do as I say all night."
a|surprised|她閉上眼睛，砍了下去。站在那裡的，是一個王子。|She shut her eyes, and brought down the axe. And there stood a prince.
@after
a|sad|他沒有先告訴她。她真的以為自己在殺一隻幫過她的青蛙。|He never told her that he'd turn into a prince. She really thought she was killing a frog who'd helped her.
a|sad|王子後來帶她走了。那個篩子還留在後母家裡。|The prince took her away with him. The sieve stayed behind at her stepmother's.
a|idle|用青苔和泥巴補過的篩子，還是裝得住水。我好喜歡那個篩子。|Mended with moss and clay, it still held water. I'm very fond of that sieve.
@nadir
g|happy|青苔加泥巴！這個是真的！會膨脹，洞就塞住了！|Moss and clay! That really works! It swells up, and plugs the holes!
g|happy|這隻青蛙懂材料！|This frog knows his materials!
a|idle|斧頭那裡呢？|And the bit with the axe?
g|nervous|……我不喜歡。實驗失敗的話，就沒有第二次了。|…I don't like it. If the experiment goes wrong, you don't get a second go.
g|idle|他應該先說結果。做危險的事，兩個人都要知道會怎麼樣。|He should have told her what would happen. If it's dangerous, both people have to know.
a|happy|嗯。我也這樣想。|Mm. I think so, too.
@ahd
g|headache|「你答應過，今天晚上都聽我的。」|"You promised to do as I say all night."
a|sad|嗯。|Mm.
g|angry|這種話不可以答應。聽什麼都不知道，就說好。|You mustn't promise a thing like that. You say yes, and you don't even know to what.
g|idle|可是她要水。後母在等。她沒有別的路。|But she needed the water. Her stepmother was waiting. She'd no other way.
g|sad|閉上眼睛砍下去的那個人，比被砍的人難。|It's harder for the one who shuts her eyes than for the one who gets the axe.
a|surprised|……大家都說她運氣好。|…People always say how lucky she was.
@vellamo
g|surprised|砍頭？！青蛙自己要求的？！|Chop his head off?! And the frog asked for it?!
g|happy|蘇格蘭人在想什麼！我要去！我要去看那口井！|What are they like, those Scots?! I want to go! I want to see that well!
a|happy|在世界盡頭喔。|It's at the end of the world, you know.
g|happy|那更要去！我去過的地方，大家本來也都說是盡頭！|All the more reason! Everywhere I've been, people said it was the end of the world!
g|idle|而且每次到了，都有人在那裡打水。|And whenever I get there, somebody's fetching water.
g|happy|只有一件事我不能接受。那個篩子，怎麼沒有帶走！|There's only one thing I can't forgive. How could they leave the sieve behind?!
@mizan
g|happy|篩子全部都是洞。青苔把洞變成不是洞。|A sieve's all holes. The moss turns them into not-holes.
a|happy|你也喜歡那個篩子。|You like the sieve, too.
g|happy|嗯。它本來是拿來為難她的。|Mm. They gave it to her to make things hard.
g|idle|現在是一個碗。|And now it's a bowl.
a|surprised|……從來沒有人這樣說過它。|…Nobody's ever put it like that.
g|sad|頭那段，我沒有看。我在看篩子。|I didn't look at the bit with the head. I was looking at the sieve.
@chandani
g|nervous|（兩隻手蓋住眼睛）砍、砍了嗎？！可以看了嗎？！|(both hands over her eyes) D-did she do it?! Can I look?!
a|happy|可以了。他變成王子了。|You can look. He's a prince.
g|angry|他怎麼可以叫人家做這種事！她會嚇到作惡夢！|How could he ask her to do that! She'll have bad dreams!
a|sad|嗯。他沒有先跟她說。|Mm. He never warned her.
g|idle|幫小驢子拔刺，我也會先說「會痛一下下喔」。|When I pull a thorn out of a little donkey, I always say, "This'll hurt for a second."
g|happy|要先說！說了就不怕了！|You've got to tell them first! Then they aren't scared!
@shirin
g|surprised|斧頭？！我要一個親吻，你給我一把斧頭？！|An axe?! I ask for a kiss, and you give me an axe?!
a|nervous|我說過有兩個比較粗魯……|I did say two of them were rough…
g|idle|這個女孩好可憐。後母為難她，青蛙叫她聽話，都不好好說。|Poor girl, though. Her stepmother bullies her, the frog orders her about, and nobody explains a thing.
g|angry|我們老闆也是！「你先去做就對了！」然後出事了再說！|My boss is like that! "Just do it!" he says! And you find out why when it all goes wrong!
a|surprised|你都怎麼辦？|What do you do?
g|happy|叫他寫下來，蓋章！青蛙也應該蓋一個腳印！|I make him write it down, and stamp it! That frog should've put his foot on it!

# end three-nights
s|inn-room-dusk
a|idle|有個英國人把故事翻成英文。他覺得摔牆太粗魯了，就改掉。|An Englishman was translating the story. He got to the wall, and thought it was too rough. So he changed it.
a|idle|他寫的是，公主把青蛙放到枕頭上。青蛙就睡了。|In his version, the princess puts the frog on the pillow. And he goes to sleep.
a|idle|天一亮，他就跳下床，自己走了。公主鬆了一口氣。|At daybreak he hopped down, and off he went. The princess was very relieved.
a|idle|第二天晚上他又來了。第三天晚上也來了。|The second night he came again. And the third night, too.
s|inn-room
a|surprised|第三天早上，她睜開眼睛。床邊站著一個王子，正看著她。|On the third morning she opened her eyes. There beside the bed stood a prince, looking at her.
a|happy|他說：「你讓我睡了三個晚上，魔法就解開了。」|"You let me sleep here for three nights," he said, "and that's broken the spell."
a|idle|再後來，又有人覺得三個晚上太久，就變成了親一下。|Later still, somebody must have thought three nights was too long. And so it turned into a kiss.
@after
a|idle|光看英文的故事，不會知道他改過。要把兩本書放在一起才看得出來。|You'd never know it from the English story. You have to put the two books side by side to see.
a|sad|讀英文的小孩，一直不知道公主生過氣。|Children who read it in English never knew the princess had lost her temper.
a|nervous|我抄書的時候也會想改。可是我會寫在旁邊，不會寫在裡面。|I'm tempted to change things, too, when I copy. But I write it in the margin. I don't put it in the text.
@nadir
g|happy|三個晚上！要重複三次，結果才算數！這個人懂！|Three nights! You've got to do it three times before it counts! He understands!
a|happy|可是是他自己改的。|But he made it up.
g|surprised|他改了，故事裡沒有寫？！那是假的紀錄！|He changed it, and the story doesn't say?! That's a false record!
g|angry|學院會叫他站著，把整本書重抄！|At the academy they'd make him stand up and copy the whole book out again!
a|idle|如果他有寫呢？|What if he'd said so?
g|happy|有寫就可以！「我把牆改成枕頭」！多寫一行就好！|Then it's fine! "I changed the wall to a pillow"! It's only one line!
@ahd
g|idle|三個晚上，他每天早上自己走。|Three nights, and every morning he left on his own.
a|idle|嗯。|Mm.
g|happy|這隻比較有禮貌。|This one's got better manners.
g|headache|可是公主那時候是怕的。翻譯的人把她怕的地方拿掉了。|But the princess was frightened. And the translator took that out.
a|sad|他大概覺得，這樣比較好看。|I suppose he thought it was nicer.
g|idle|你抄的時候寫在旁邊。這樣好。兩個都還在。|You write it in the margin. That's better. Then they're both still there.
@vellamo
g|surprised|所以親一下，是改了又改才出來的？！|So the kiss only turned up after they'd changed it, and changed it again?!
a|happy|嗯。你聽的那幾間客棧，都是後來的。|Mm. What you heard at those inns is the later version.
g|happy|一開始是摔牆，後來是睡覺，再後來是親一下！一次比一次軟！|First it's the wall, then it's a sleep, and then it's a kiss! Softer every time!
g|idle|再過一百年，大概只要說聲早安就好了。|Give it another hundred years, and all she'll have to do is say good morning.
a|happy|……說不定喔。|…I wouldn't be surprised.
g|happy|八十分！扣二十分，我想看摔牆！|Eighty! Twenty off, because I wanted to see the wall!
@mizan
g|happy|枕頭上會有一個小小的凹下去。青蛙的形狀。|There'd be a little dent in the pillow. The shape of a frog.
a|idle|三個晚上，都在同一個地方嗎？|In the same place all three nights?
g|idle|第一天在最邊邊。第二天近一點。第三天，在中間。|The first night, right at the edge. The second, a bit nearer. The third, in the middle.
a|surprised|……你怎麼知道？|…How do you know?
g|happy|她每天讓一點。所以才要三個晚上。|She made a bit more room each night. That's why it took three.
g|happy|（把墊子往 Ariadne 這邊拉近一點點）|(shifting his cushion a tiny bit closer to Ariadne)
@chandani
g|happy|我猜對了！陪他睡覺就好了！跟抱一下差不多！|I was right! You just let him sleep! That's nearly the same as a hug!
a|happy|差不多。|Nearly.
g|happy|小驢子剛來的時候都會怕。我就睡在旁邊，不碰牠。|Little donkeys are frightened when they first come. I just sleep nearby, and don't touch them.
g|idle|第一天牠站著。第二天坐下來。第三天，頭就在我肚子上了！|The first night, they stand. The second, they lie down. And on the third morning, there's a head on my tummy!
a|surprised|……也是三天。|…Three nights, too.
g|laughing|哇嘎嘎！可是牠還是驢子！|Wakakaka! But it's still a donkey!
@shirin
g|happy|親一下！終於有親一下了！雖然只有最後一句！|The kiss! At last! Even if it's only the last line!
a|happy|而且是後來的人加的。|And somebody added it afterwards.
g|happy|加得好！那個人是誰？！我要請他吃飯！|Good for them! Who was it?! I'll buy them dinner!
a|idle|沒有人知道。好多人都找過，找不到第一個寫的人。|Nobody knows. Lots of people have looked, and they can't find who wrote it first.
g|surprised|這麼重要的事，居然沒有人承認？！|Something that important, and nobody's owned up?!
g|lovestruck|……不過三個晚上也不錯。早上睜開眼睛，有人在看你……啊——！|…Three nights is rather nice, though. You open your eyes in the morning, and somebody's looking at you… Aah!
`
});
