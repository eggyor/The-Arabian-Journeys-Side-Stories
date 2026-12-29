/* 〈騎士的謎題〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   每段一題,玩家自己選答案(q、o、r 的寫法見規範第 1 節)。客人先猜,再揭曉。
   選錯不會中斷。別的版本真的有人這樣答的,要讓 Ariadne 說出來。
   另外還要猜「騎士是誰」,三種結尾就是三種身分。五段裡的小線索是 Ariadne 自己加的,第五段她會承認。 */
TEA.stories.push({
  id: 'knight-riddles',
  title: '騎士的謎題|The Knight\'s Riddles',
  blurb: '半夜有個騎士來敲門，要最小的妹妹回答他的謎題。一起猜答案，也猜猜看他是誰。|A knight knocks at midnight, and sets the youngest sister his riddles. Guess the answers, and guess who he is.',
  region: 'europe', place: '英格蘭與蘇格蘭|England and Scotland',
  origin: '這裡把三首古老的民謠合在一起說。最早的一首，一四五○年左右就有人抄下來，那時候出題的是魔鬼。沒有核的櫻桃，出自蘇格蘭的〈韋德本上尉求婚記〉。沒有針線的衣服，出自〈精靈騎士〉。|This telling joins three old ballads. The oldest was copied down around 1450, and there it\'s the devil who asks. The cherry without a stone is from the Scottish "Captain Wedderburn\'s Courtship". The shirt without a stitch is from "The Elfin Knight".',
  history: '出題的人一直在換。先是魔鬼，後來變成來求婚的騎士，在蘇格蘭又變回魔鬼。同一題的答案也會變，比路還長的，有人說是愛，有人說是風。〈精靈騎士〉的難題沒有謎底，後來慢慢變成〈史卡博羅市集〉，傳到了現在。|The one who asks keeps changing. First it\'s the devil, then a knight come courting, and in Scotland it\'s the devil again. The answers change, too. Longer than the road is love in one version, and the wind in another. The tasks in "The Elfin Knight" have no answers at all. Little by little that song turned into "Scarborough Fair", which people still sing.',
  parts: ['敲門', '蠟燭', '路', '櫻桃', '最深的地方'],
  endings: [
    { id: 'knight', title: '真的是騎士|He Really Is a Knight', hint: '英格蘭的唱法：她全部答對了。|As sung in England: she gets them all right.', source: '十七世紀的英格蘭民謠〈巧解謎語〉|"Riddles Wisely Expounded", an English ballad of the seventeenth century' },
    { id: 'devil', title: '說出他的名字|Say His Name', hint: '蘇格蘭的唱法：一樣的題目，一樣的答案。|As sung in Scotland: the same riddle, and the same answer.', source: '〈巧解謎語〉的蘇格蘭版本|a Scottish version of the same ballad' },
    { id: 'elf', title: '沒有謎底|No Answer', hint: '另一首歌的唱法：這一題，還要再猜一次。|From another song: you\'ll have to guess once more.', source: '蘇格蘭民謠〈精靈騎士〉|"The Elfin Knight", a Scottish ballad' }
  ],
  script: `
# open
a|happy|今天有五個謎題。每一題，都要請你猜。|There are five riddles today. You get to guess at every one.
a|idle|還有一個更大的謎題：出題的人，到底是誰？|And there's a bigger one besides. Who's the one asking them?
@nadir
g|happy|五題！還有一題大的！那就是六題！|Five! And a big one! That makes six!
a|happy|你還沒有聽就開始算了。|You're counting before you've heard any.
g|happy|我把紙帶來了！要記錄答對率！|I've brought paper! I'm keeping score!
@ahd
g|headache|謎題。我不太會。|Riddles. I'm not much good at them.
a|idle|沒關係。答錯了也不會怎麼樣。|It doesn't matter. Nothing happens if you're wrong.
g|idle|故事裡的人呢？|What about the one in the story?
a|nervous|……她答錯的話，就有關係了。|…It matters if she's wrong.
@vellamo
g|happy|猜謎！輸的人洗杯子！|Riddles! The loser washes the cups!
a|surprised|每次都是我洗的。|I always wash them.
g|happy|所以你今天有機會贏啊！|So today's your chance!
@mizan
g|happy|謎題有兩個形狀。外面一個，裡面一個。|A riddle's got two shapes. One outside, and one inside.
a|idle|你都先看哪一個？|Which do you look at first?
g|idle|中間的縫。|The gap in between.
@chandani
g|nervous|我、我會努力！可以問驢子嗎？|I-I'll do my best! Can I ask the donkeys?
a|happy|牠們在門外，問得到。|They're just outside. Go ahead.
g|happy|（對著門口）阿芒！你也要一起想喔！|(calling through the door) Amang! You've got to think, too!
@shirin
g|happy|半夜！騎士！還出謎題！這是來求婚的吧！|Midnight! A knight! With riddles! He's come to propose!
a|happy|你怎麼還沒聽就知道是半夜？|How did you know it was midnight?
g|happy|騎士都是半夜來的！白天來的是收稅的！|Knights always come at midnight! If they come in the daytime, it's for the taxes!

# recap
a|idle|前面你還記得吧。我說快一點。|You remember the first part, I think. I'll be quick.
s|inn-dining-hall-dusk
a|idle|半夜有個騎士來敲門。家裡住著三個姊妹。|At midnight a knight knocked at the door. Three sisters lived in the house.
a|idle|他說答對謎題，他就娶她。答錯了，就要跟他走。最小的妹妹說好。|Answer his riddles, and he'd marry her. Get one wrong, and she'd have to go with him. The youngest agreed.
a|idle|比號角還響的是雷。比刺還尖的是餓。比路還長的是愛。|Louder than a horn is thunder. Sharper than a thorn is hunger. Longer than the road is love.
a|idle|沒有核的櫻桃，是櫻桃花。比海還深的，是地獄。|A cherry with no stone is a cherry in flower. And deeper than the sea is hell.
a|nervous|五題都過了。騎士站起來，說還有最後一題。|She'd got through all five. The knight stood up, and said there was one more.
@nadir
g|happy|我回去考了全班！餓那一題，只有兩個人答對！|I tried them on the whole class! Only two people got the one about hunger!
g|idle|那兩個人剛好沒吃早餐。說吧！|They'd both missed breakfast. Go on!
@ahd
g|idle|我走路的時候，自己想了一題。|I made one up while I was walking.
g|headache|可是我忘了答案。說吧。|But I've forgotten the answer. Go on.
@vellamo
g|happy|我拿去考客人，答對的打九折！|I tried them on my customers! Ten per cent off if they got it right!
g|sad|結果大家都好聰明。你快說！|They turned out to be terribly clever. Go on!
@mizan
g|idle|我一直在想那朵櫻桃花。|I keep thinking about that cherry flower.
g|happy|它還不知道自己會有核。說吧。|It doesn't know yet that it'll have a stone. Go on.
@chandani
g|happy|我考了驢子！打雷那題，小黑答對了！|I tried them on the donkeys! Blackie got the one about thunder!
g|idle|牠叫得好大聲，剛好那時候打雷。快說！|He brayed really loudly, and just then it thundered. Go on!
@shirin
g|happy|我把「愛」那題寫在紙條上，塞給 Kamran 了！|I wrote the one about love on a bit of paper, and slipped it to Kamran!
g|sad|他拿來墊琴腳。快說！|He's using it to prop up his instrument. Go on!

# 1
s|inn-dining-hall-dusk|wind
a|idle|北方有一間房子，住著三個姊妹。有一天半夜，有人敲門。|In a house in the north lived three sisters. One midnight there came a knock.
a|idle|大姊去開門。二姊搬了椅子。最小的妹妹拿著蠟燭站在旁邊。|The eldest went to open the door. The second fetched a chair. The youngest stood by with a candle.
a|idle|進來的是一個騎士，長得好高。外面有風，可是沒有聽到馬的聲音。|In came a knight, very tall. The wind was blowing, but nobody had heard a horse.
a|idle|他說：「我有幾個謎題。答得出來，我就娶你。」|"I've got some riddles," he said. "If you can answer them, I'll marry you."
a|nervous|他又說：「答不出來，就跟我走。」|"If you can't," he added, "you'll come with me."
a|idle|最小的妹妹說：「你問吧。」|"Ask away," said the youngest.
a|idle|騎士問了第一題：「什麼比號角還響？」|The knight asked his first riddle. "What's louder than a horn?"
q|什麼比號角還響？|What's louder than a horn?
o|謠言|Gossip
a|surprised|猜謠言的，也算對！有一種唱法真的這樣答。|Gossip counts, too! There's a version where that really is the answer.
o|雷聲|Thunder
a|happy|猜雷聲，對了！好多唱法都是這個答案。|Thunder's right! It's the answer in most versions.
o|驢子|A donkey
a|happy|驢子也是很響啦。可是沒有人這樣唱過。|Donkeys are very loud. But nobody's ever sung it that way.
q|end
@nadir
g|happy|雷聲！閃電先到，聲音後到！我每次都有數中間差幾秒！|Thunder! You see the flash first, and then you hear it! I always count the seconds in between!
g|idle|不過「號角」是誰吹的？站在旁邊的話，號角比較響。|Who's blowing the horn, though? If you're standing next to it, the horn's louder.
@ahd
g|idle|喊人的聲音。找不到人的時候。|Someone calling. When they can't find a person.
a|sad|……那真的好響。|…That is loud.
g|idle|我也不知道對不對。你說。|I don't know if it's right. Go on.
@vellamo
g|happy|謠言！我在港口說一句話，還沒走到街尾，已經有人說給我聽了！|Gossip! I say one thing at the harbour, and before I'm at the end of the street, somebody's telling it to me!
g|happy|而且還多了一段！|With an extra bit added!
@mizan
g|idle|雷。號角是一條線，雷是整片。|Thunder. A horn's a line. Thunder's the whole sky.
g|happy|不過我比較喜歡雷走掉以後的聲音。|I like the sound better when it's just gone, though.
@chandani
g|happy|驢子！！小黑叫的時候，整個坎貝都聽得到！|A donkey!! When Blackie brays, you can hear him all over Cambay!
g|nervous|……還是打雷？打雷的時候，連小黑都不敢叫。|…Or is it thunder? Even Blackie goes quiet for that.
@shirin
g|nervous|是……大家都不講話的時候？那種安靜最大聲了。|Is it… when everybody stops talking? That sort of quiet's the loudest of all.
a|surprised|好厲害的答案。|What a good answer.
g|happy|真的嗎？！那我可以加分嗎？！|Really?! Do I get extra points?!
@then
r
a|idle|妹妹說：「雷聲比號角還響。」|"Thunder's louder than a horn," said the youngest.
a|idle|號角只有一個村子聽得到。打雷的話，山的那一邊也聽得到。|One village can hear a horn. But thunder, they hear on the far side of the hills.
a|happy|騎士點點頭。外面剛好打了一聲雷。|The knight nodded. Just then there was a clap of thunder outside.

# 2
a|idle|大姊給騎士倒了一碗湯。他說謝謝，可是一口也沒有喝。|The eldest poured the knight a bowl of soup. He thanked her, but he didn't touch it.
a|idle|他靠近的時候，蠟燭的火就往旁邊歪。他退回去，火又站直了。|Whenever he leaned closer, the candle flame bent away. When he sat back, it stood up straight again.
a|idle|二姊以為是風，去把窗戶關起來。|The second sister thought it was the wind, and went to shut the window.
a|nervous|窗戶本來就是關著的。|The window was shut already.
a|sad|我總會想，大姊跟二姊那時候看到了什麼。歌裡都只看著妹妹。|I always wonder what the other two saw just then. The song only ever looks at the youngest.
a|idle|騎士問了第二題：「什麼比刺還尖？」|The knight asked his second riddle. "What's sharper than a thorn?"
q|什麼比刺還尖？|What's sharper than a thorn?
o|針|A needle
a|happy|針是好老實的答案。可是謎題喜歡看不見的東西。|A needle's a good honest answer. But riddles like things you can't see.
o|壞話|Unkind words
a|surprised|壞話，現在真的有人這樣唱。不過那是後來才換上去的。|Unkind words! Some people do sing it that way now. Somebody put it in later, though.
o|肚子餓|Hunger
a|happy|肚子餓，對了！從最早的歌到現在，這個答案幾乎沒有換過。|Hunger's right! From the oldest song to now, that answer's hardly ever changed.
q|end
@nadir
g|idle|針！不對，太簡單了。那就是針尖上的東西！|A needle! No, that's too easy. Then it's whatever's on the point of the needle!
a|happy|針尖上有什麼？|What's on the point of a needle?
g|surprised|……我不知道！我要回去看！|…I don't know! I'll have to go and look!
@ahd
g|idle|餓。|Hunger.
a|surprised|你一下子就知道了。|You knew that at once.
g|idle|嗯。|Mm.
@vellamo
g|happy|壞話！刺拔掉就好了，壞話拔不掉！|Unkind words! You can pull out a thorn, but you can't pull those out!
g|idle|而且過了三年，洗碗洗到一半，又會忽然想起來。|And three years later, you're halfway through the washing-up, and back it comes.
@mizan
g|idle|冬天早上，第一口空氣。|The first breath on a winter morning.
g|happy|會從鼻子一直尖到裡面。|It's sharp all the way in.
@chandani
g|happy|小驢子的牙齒！新長出來的那種！|A little donkey's teeth! The brand-new ones!
g|idle|可是咬人的時候，都是因為肚子餓……啊！是肚子餓！|But they only bite when they're hungry… Oh! It's hunger!
@shirin
g|happy|客人的眼神！我們少給一個銅錢的時候！|The look a customer gives you! When you're one copper short!
g|nervous|那個真的會刺到背上。|You can feel it right between your shoulder blades.
@then
r
a|idle|妹妹說：「餓比刺還尖。」她一直看著那碗湯。|"Hunger's sharper than a thorn," said the youngest. She was looking at the bowl of soup.
a|idle|刺是從外面刺你。肚子餓的時候，是從裡面刺的。|A thorn pricks you from outside. Hunger pricks you from inside.
a|idle|騎士也看了那碗湯一眼。他說：「你說對了。」|The knight glanced at it, too. "Right again," he said.

# 3
a|idle|騎士好像有點高興。他把椅子拉近了一點。|The knight seemed rather pleased. He pulled his chair a little closer.
a|idle|妹妹問他：「你從哪裡來的？」他說：「很遠的地方。」|"Where have you come from?" the youngest asked. "A long way off," he said.
a|idle|她又問：「路上有泥巴嗎？」他說有。|"Was the road muddy?" she asked. He said it was.
a|nervous|可是他的靴子好乾淨，一點泥巴都沒有。|But his boots were clean, without a speck of mud on them.
a|idle|妹妹什麼都沒說，把蠟燭換到另外一隻手。|The youngest said nothing, and moved the candle to her other hand.
a|idle|騎士問了第三題：「什麼比路還長？」|The knight asked his third riddle. "What's longer than the road?"
q|什麼比路還長？|What's longer than the road?
o|風|The wind
a|surprised|風也對！有一個地方就是這樣唱的。|The wind's right, too! That's how they sing it in one place. It goes farther than any road.
o|愛|Love
a|happy|愛，對了！大部分的人都是這樣唱的。|Love's right! That's how most people sing it.
o|回家的路|The road home
a|sad|回家的路……我喜歡這個。歌裡沒有，我寫在旁邊好了。|The road home… I like that. It isn't in the song, but I'll put it in the margin.
q|end
@nadir
g|happy|影子！傍晚的時候，影子比路還長！|A shadow! In the evening, it's longer than the road!
g|idle|而且太陽下山的那一下，會變成沒有盡頭。|And just as the sun goes down, there's no end to it.
@ahd
g|headache|路就是路。走完了，就是那麼長。|A road's a road. When you've walked it, that's how long it is.
a|happy|那有沒有走完了，還沒有完的？|Is there anything that isn't over when you've got to the end?
g|surprised|……有。等人的時候。|…Yes. Waiting for someone.
@vellamo
g|happy|這題我是專家！比路還長的，就是回家的路！|I'm the expert on this one! What's longer than the road is the road home!
g|idle|明明是同一條，走回來就是比較長。每次都是。|It's the very same road, and it's always longer going back. Every time.
@mizan
g|happy|圓。路有兩頭，圓沒有。|A circle. A road's got two ends, and a circle hasn't.
a|happy|你每一題都答圓嗎？|Do you say circles for everything?
g|idle|只有對的時候。|Only when it's right.
@chandani
g|idle|想念！我有時候走到一半，會想阿芒，走到了還在想！|Missing somebody! I'll be halfway there, thinking about Amang, and when I get there I'm still thinking!
g|surprised|咦？可是我都騎阿芒耶。那是在想誰？|Huh? But I'm always riding Amang. So who am I thinking of?
@shirin
g|lovestruck|愛！愛！愛！當然是愛！|Love! Love! Love! Of course it's love!
a|happy|你答得比她還快。|You were quicker than she was.
g|happy|這題是我的！誰都不可以跟我搶！|This one's mine! Nobody else can have it!
@then
r
a|idle|妹妹說：「愛比路還長。」|"Love's longer than the road," said the youngest.
a|idle|路再長，也會走到底。喜歡一個人，是找不到底的。|However long a road is, it stops somewhere. Loving someone doesn't.
a|surprised|騎士這次沒有馬上說話。過了一會兒，才說：「也對。」|This time the knight didn't answer at once. "That's right, too," he said after a while.

# 4
a|idle|騎士說：「前面三題都是比大小。下一題不一樣。」|"Those three were all about more and less," said the knight. "The next one's different."
a|nervous|這一題是我從另一首歌借來的。在那首歌裡，是女孩出題給男生。|I've borrowed this one from another song, as a matter of fact. In that song, it's the girl who asks the man.
a|idle|大姊跟二姊坐在樓梯上，手牽著手，不敢出聲。|The two elder sisters sat on the stairs, holding hands, and didn't dare make a sound.
a|idle|蠟燭只剩一半了。騎士的影子在牆上，好像比他晚了一點點才動。|The candle was half gone. The knight's shadow on the wall seemed to move a little later than he did.
a|idle|他說：「給我一顆櫻桃，裡面沒有核。」|"Give me a cherry," he said, "that hasn't got a stone."
a|idle|我自己猜的時候，想了三天。|When I tried to guess it, it took me three days.
q|什麼櫻桃沒有核？|What cherry has no stone?
o|還在開花的櫻桃|A cherry in flower
a|happy|還在開花的，對了！你好厲害，我想了三天耶。|One in flower, that's right! You're so clever. It took me three days.
o|畫在紙上的櫻桃|A painted cherry
a|surprised|畫的櫻桃……真的沒有核。我居然找不到理由說你錯。|A painted cherry… hasn't got a stone, either. I can't think of any reason why you're wrong.
o|被吃掉的櫻桃|One that's been eaten
a|happy|被吃掉的，核會留在盤子裡啊。會被發現的。|If it's been eaten, the stone's left on the plate. You'd be found out.
q|end
@nadir
g|surprised|時間！答案是時間！還沒長出來的時候，就沒有核！|Time! The answer's time! Before it's grown, there isn't a stone!
a|happy|那叫什麼？|And what do you call that?
g|happy|……花！櫻桃花！！|…A flower! It's a cherry flower!!
@ahd
g|idle|把核拿出來。|Take the stone out.
a|happy|要一開始就沒有的。|It has to be one that never had one.
g|headache|……那他是想吃，還是不想吃？|…Does he want to eat it, or doesn't he?
@vellamo
g|happy|畫的！我買過一顆！在喀什噶爾，畫在盒子上，我還真的伸手去拿！|A painted one! I've bought one! It was on a box, in Kashgar, and I actually reached out to pick it!
g|nervous|那個盒子後來花了我好多錢。|That box ended up costing me a lot of money.
@mizan
g|happy|花。花是櫻桃還沒有決定的樣子。|The flower. That's the cherry before it's made up its mind.
g|idle|裡面空空的，所以什麼都可以放。|It's empty inside. So there's room for anything.
@chandani
g|idle|是不是……還很小的？小小的，還沒有長骨頭？|Is it… one that's still very little? So little that its bones haven't grown?
a|surprised|櫻桃沒有骨頭……可是你好接近！|Cherries don't have bones… But you're so close!
g|happy|還沒長的！那就是花！！|One that hasn't grown yet! A flower!!
@shirin
g|happy|被人咬過一口，不好意思說的那種！|One that somebody's had a bite of, and won't own up to!
g|idle|……不對，核還在。那就是還在談，還沒有定下來的！|…No, there'd still be a stone. Then it's one that's still being talked about, and nothing's settled yet!
@then
r
a|happy|妹妹說：「櫻桃還在開花的時候，就沒有核。」|"When the cherry's in flower," said the youngest, "it hasn't got a stone."
a|happy|騎士笑了。那是他第一次笑，牙齒好白。|The knight laughed. It was the first time he had. His teeth were very white.

# 5
a|idle|蠟燭快要燒完了。騎士問了第五題：「什麼比海還深？」|The candle had nearly burned down. The knight asked his fifth riddle. "What's deeper than the sea?"
a|nervous|他問的時候聲音好小，像在問自己。|He asked it very quietly, as if he were asking himself.
a|idle|妹妹沒有馬上回答。她看了他的靴子，又看了那碗沒有動過的湯。|The youngest didn't answer straight away. She looked at his boots, and at the soup he hadn't touched.
a|idle|她看了牆上的影子，又看了蠟燭。|She looked at the shadow on the wall, and she looked at the candle.
a|nervous|這些小地方，都是我自己加的。歌裡只有題目跟答案。|I added all those little things myself. In the song there are only the riddles and the answers.
a|idle|如果是我寫，我想讓她自己看出來，他是誰。|If I were writing it, I'd want her to work out for herself who he is.
q|什麼比海還深？|What's deeper than the sea?
o|井|A well
a|happy|有的井真的好深。可是歌裡不是這個。|Some wells are very deep indeed. But that isn't the one in the song.
o|地獄|Hell
a|nervous|地獄……對了。歌裡就是這樣答的。|Hell… is right. That's what she says in the song.
o|人心|The human heart
a|surprised|人心，我也是這樣猜的。可是答案再黑一點。|The human heart was my guess, too. The real one's a bit darker.
q|end
@nadir
g|happy|天空！晚上的天空，沒有人量到底過！|The sky! The night sky! Nobody's ever measured to the bottom!
g|idle|至於他是誰……沒有泥巴，影子又比較晚。他不重。他是煙！|As for who he is… there's no mud, and his shadow's late. He doesn't weigh anything. He's smoke!
@ahd
g|idle|地底下。|Under the ground.
g|headache|他是誰，我還不知道。可是我會把門打開。讓她隨時可以跑。|I don't know who he is yet. But I'd open the door. So that she can run whenever she likes.
@vellamo
g|happy|心！人的心！這種問題的答案一定是這個！|The heart! It's always the heart with that sort of question!
g|happy|他是誰我也知道！不喝湯，不沾泥，還會挑時間笑！是演員！|And I know who he is! No soup, no mud, and he picks his moment to smile! He's an actor!
@mizan
g|idle|兩個人中間，沒有說出來的那一塊。|The bit between two people that nobody says.
g|idle|他是……一個還沒有決定的形狀。跟櫻桃一樣。|He's… a shape that hasn't made up its mind. Like the cherry.
@chandani
g|nervous|井……不對，是更黑的……我不敢說。|A well… No, something darker… I don't dare say it.
g|sad|他都不喝湯。他是不是生病了？還是在等人叫他喝？|He won't drink his soup. Is he ill? Or is he waiting for someone to tell him to?
@shirin
g|nervous|是欠債！越陷越深的那種！|Debt! The sort where you keep on sinking!
g|idle|他是誰嘛……長得高，牙齒白，靴子又乾淨。太好了，我反而會怕。|As for who he is… Tall, white teeth, clean boots. That's too good to be true. It makes me nervous.
@then
r
a|idle|妹妹說：「地獄比海還深。」|"Hell's deeper than the sea," said the youngest.
a|idle|海再深，也有一個底。歌裡的人覺得，那個地方沒有。|However deep the sea is, it has a floor. The people who sang this thought that the other place hadn't.
a|surprised|蠟燭的火跳了一下。騎士站了起來。|The candle flame jumped. The knight got to his feet.

# fork
a|idle|他說：「你全部答對了。可是還有最後一題。」|"You've got them all right," he said. "But there's one more."
a|idle|現在要猜最大的那一題了。這個騎士，到底是誰？|Now for the big one. Who is this knight?
a|nervous|唱歌的人，自己都沒有說好。你想聽誰？|The people who sing it have never agreed. Who would you like him to be?

# end knight
s|inn-dining-hall-dusk
a|idle|騎士問：「什麼比最壞的人還壞？」|"What's worse than the worst of people?" asked the knight.
a|idle|妹妹說：「魔鬼。」|"The devil," said the youngest.
a|happy|騎士高興得跳起來：「六題！你全部答對了！」|"Six!" cried the knight, and he jumped for joy. "You've got every one!"
a|happy|他說：「我找了好多年，都沒有人願意陪我猜完。」|"I've been looking for years," he said, "and nobody ever wanted to go on to the end."
a|nervous|靴子為什麼那麼乾淨？他說：「我太緊張，在門口擦了好久。」|And the boots? "I stood on the doorstep and wiped them for ages," he said. "I was so nervous."
a|idle|湯他也喝了。原來他是怕燙。|He had his soup, too. He'd only been waiting for it to cool.
s|private-courtyard
a|happy|他們就結婚了。大姊跟二姊在旁邊撒花。|So they were married. And the two elder sisters threw the flowers.
@after
a|idle|歌裡只說他好高興，娶了她。靴子跟湯，是我幫他想的理由。|The song only says that he was very glad, and married her. I made up the bits about the boots and the soup.
a|sad|歌裡的大姊跟二姊，只在開頭出現一下，後來就沒有再提過。|In the song, the two elder sisters are only there at the beginning. After that they're never mentioned again.
a|idle|她們在樓梯上坐了一整晚。我想，她們一定也偷偷猜了每一題。|They sat on the stairs all night. I'm sure they were guessing, too.
@nadir
g|surprised|就這樣？！他只是喜歡猜謎？！|That's all?! He just likes riddles?!
a|happy|你不喜歡嗎？|Don't you like it?
g|happy|喜歡！我懂他！我也常常找不到人猜到最後一題！|I do! I know how he feels! I can never find anyone who'll go on to the last one!
g|sad|同學都說「夠了夠了」。|They always say, "All right, that's enough."
a|happy|我都有猜完啊。|I always go on to the end.
g|happy|嗯！所以我都拿最難的給你！|Mm! That's why I save the hardest for you!
@ahd
g|idle|他緊張。|So he was nervous.
a|happy|嗯。跟大家想的都不一樣。|Mm. Nobody thought of that.
g|headache|我前面把刀放在手邊了。|I'd put my sword where I could reach it.
a|happy|我有看到。|I saw.
g|idle|嚇人的人，有時候只是不會說話。|People who look frightening sometimes just aren't good at talking.
g|happy|不過，答不出來就要跟他走，這個還是不行。要先改掉。|All the same, "if you can't, you'll come with me" won't do. He's got to change that first.
a|happy|……你很會幫她想。|…You do look out for her.
@vellamo
g|happy|哈哈哈哈！擦靴子！他在門口擦靴子！|Ha ha ha ha! His boots! He was out there wiping his boots!
g|happy|前面氣氛那麼可怕，結果是一個緊張的男生！這個反轉我給九十九！|All that dreadful atmosphere, and it's just a nervous boy! Ninety-nine for the twist!
a|idle|一分扣在哪裡？|What's the one off for?
g|idle|他應該第一句就說「我喜歡猜謎，你要不要玩」。|He should have started with, "I like riddles. Would you like to play?"
g|happy|不過如果那樣，就沒有故事了！|But then there'd be no story!
a|happy|也沒有人洗杯子。|And nobody to wash the cups.
g|nervous|……我答對幾題？|…How many did I get?
@mizan
g|happy|兩個形狀合起來了。|The two shapes fit together.
a|idle|謎題的外面跟裡面？|The inside and the outside of the riddle?
g|happy|他是外面，她是裡面。中間的縫剛好。|He's the outside, and she's the inside. And the gap's just right.
g|idle|姊姊們坐在樓梯上，也是縫。沒有她們，門不會開。|The sisters on the stairs are a gap, too. Without them, the door wouldn't have opened.
a|surprised|……我想了好久，要怎麼說她們。|…I'd been wondering how to say that about them.
g|happy|我把她們畫在門的兩邊。|I'll draw them on either side of the door.
@chandani
g|happy|他喝湯了！！|He drank his soup!!
a|happy|你最擔心這個。|That's what you were worried about.
g|happy|嗯！肯喝湯就沒事了！原來是怕燙！我也怕燙！|Mm! If he'll drink his soup, he's all right! He was only waiting for it to cool! I do that, too!
g|idle|那姊姊們呢？有沒有人陪她們玩？|What about her sisters? Has anyone got a riddle for them?
a|surprised|歌裡沒有。|Not in the song.
g|happy|我來出一題！什麼東西早上四隻腳，中午四隻腳，晚上也四隻腳？|I have! What's got four legs in the morning, and four at noon, and four at night?
a|happy|……驢子？|…A donkey?
g|laughing|哇嘎嘎！你怎麼知道！|Wakakaka! How did you know?!
@shirin
g|lovestruck|求婚！！我就說是求婚！！我第一句就說了！！|A proposal!! I said it was a proposal!! It was the first thing I said!!
a|happy|你真的第一句就說了。|You did. The very first thing.
g|happy|而且愛那一題，他停了一下才說話！那時候就喜歡上了吧！|And when she said love, he went quiet! That's when he fell for her!
a|surprised|……我寫的時候沒有這樣想。可是好像是耶。|…I didn't mean it like that when I wrote it. But I think you're right.
g|happy|這種事我不會看錯！|I'm never wrong about that sort of thing!
g|idle|……Kamran 為什麼要拿去墊琴腳啦。|…Why did Kamran have to use it to prop up his instrument?

# end devil
s|inn-dining-hall-dusk|wind
a|idle|騎士問：「什麼比最壞的人還壞？」|"What's worse than the worst of people?" asked the knight.
a|idle|妹妹看著他，好久沒有說話。蠟燭的火整個歪到另外一邊。|The youngest looked at him, and for a long time said nothing. The candle flame was bent right over.
a|idle|不喝湯的人。沒有腳印的人。影子走得比較慢的人。|He didn't drink. He left no footprints. His shadow was slower than he was.
a|idle|她說：「魔鬼。你就是。」|"The devil," she said. "And that's who you are."
a|surprised|轟的一聲，騎士整個人燒了起來，變成一團藍色的火。|With a roar, the knight went up in a blaze of blue fire.
a|idle|火從煙囪衝出去，不見了。蠟燭也滅了。|It shot up the chimney, and was gone. And the candle went out.
b|off
a|sad|這一句是我自己加的：大姊在黑黑的房間裡，把另一根蠟燭點起來。|This line I added myself: in the dark, the eldest sister lit another candle.
@after
a|idle|在歌裡，魔鬼怕人家叫他的名字。叫對了，他就待不下去。|In the song, the devil can't bear to be named. Say it right, and he can't stay.
a|sad|可是門是大姊打開的。那天晚上，她一定一直在想這件事。|But it was the eldest who'd let him in. I'm sure she was thinking about that all night.
a|sad|所以我讓她去點蠟燭。她也應該有一件事可以做。|So I had her light the candle. I felt she ought to have something to do.
@nadir
g|surprised|影子比較慢！靴子沒有泥巴！我有猜到他不重！|His shadow was slow! There was no mud on his boots! I knew he didn't weigh anything!
a|happy|你說他是煙。|You said he was smoke.
g|happy|他從煙囪出去的！算我對一半！|And he went up the chimney! That's half a point!
g|idle|他前面出的題目，都在說他自己。雷，餓，地獄。他想被人猜到。|All his riddles were about himself. Thunder, hunger, hell. He wanted somebody to guess.
a|surprised|……餓也是他？|…Hunger, too?
g|idle|湯擺在前面，他不能喝。那不是最餓嗎？|There's soup in front of him, and he can't have any. Isn't that the hungriest you can be?
@ahd
g|happy|她看出來了。|She saw through him.
a|happy|嗯。一個一個看出來的。|Mm. One thing at a time.
g|idle|她不是猜的。她整個晚上都在看。這樣很好。|She didn't guess. She'd been watching all night. That's how you do it.
g|headache|大姊不用怪自己。敲門的人說謊，不是開門的人錯。|The eldest needn't blame herself. If the one who knocks is lying, it isn't the fault of the one who opens.
a|sad|她可能還是會想。|I expect she'd still think about it.
g|idle|那就有人陪她坐一下。三個人，一根蠟燭。夠了。|Then somebody can sit with her. Three of them, and one candle. That's enough.
@vellamo
g|surprised|「你就是」！！哇！我背後都涼了！|"And that's who you are"!! Ooh! That gave me a chill!
g|happy|她把答案丟回他臉上！最後一題，題目就是答案！一百分！|She throws the answer right in his face! He asks the riddle, and he is the riddle! A hundred!
a|happy|你猜他是演員。|You guessed he was an actor.
g|happy|他是啊！演了一整晚的騎士！只是忘了把靴子弄髒！|He was! He played a knight all night long! He just forgot to dirty his boots!
g|idle|細節最重要。我的假鬍子都有掉過一次。|It's all in the details. My false moustache fell off once.
a|surprised|你什麼時候戴假鬍子？|When were you wearing a false moustache?
g|nervous|……那是另一個故事。|…That's another story.
@mizan
g|idle|藍色的火。從一個細細的地方出去。|Blue fire, going out through a narrow place.
a|idle|煙囪。|The chimney.
g|idle|嗯。他進來的時候是人的形狀。出去的時候沒有形狀。|Mm. When he came in, he was shaped like a person. When he went out, he hadn't got a shape.
g|sad|大概比較舒服。裝成一個形狀，很累。|I should think that's more comfortable. It's tiring, pretending to be a shape.
a|surprised|……你在替魔鬼想耶。|…You're feeling sorry for the devil.
g|happy|只有想他的形狀。|Only for his shape.
@chandani
g|nervous|魔、魔鬼？！他坐在那裡一整晚？！我還叫他喝湯！|The d-devil?! He was sitting there all night?! And I wanted him to have some soup!
a|happy|你沒有真的叫他。|You didn't really tell him to.
g|nervous|我心裡有叫！|I did in my head!
g|happy|妹妹好厲害！她最小，可是她最厲害！|The youngest's so brave! She's the littlest, and she's the bravest!
a|happy|嗯。她沒有大叫，也沒有跑。|Mm. She didn't scream, and she didn't run.
g|idle|我會大叫。……可是我會叫對名字！|I'd scream. …But I'd scream the right name!
@shirin
g|surprised|我就說條件太好會怕吧！！|I told you! Too good to be true!!
a|happy|你前面真的有說。|You did say so.
g|happy|又高又白又乾淨，半夜跑來，答對就要娶你！沒有一樣正常！|Tall, clean, lovely teeth, turns up at midnight, and offers to marry you! None of that's normal!
g|idle|不過開口的時候真的好難。你明明知道，又怕說錯了，人家會笑你。|It's so hard to say it, though. You know, but you're afraid that if you're wrong, they'll laugh at you.
a|sad|嗯。她想了好久。|Mm. She took a long time.
g|happy|說對了就燒起來！說錯了……大不了道歉嘛！|If you're right, he bursts into flames! And if you're wrong… well, you say sorry!

# end elf
s|inn-dining-hall-dusk
a|idle|騎士把手放在牆上。牆上長出了一點青苔。|The knight put his hand on the wall. A little moss grew where he touched it.
a|idle|他說：「幫我做一件衣服。不可以有接縫，也不可以用針線。」|"Make me a shirt," he said, "without a seam, and without any needlework."
a|surprised|妹妹想了又想。前面每一題，裡面都有答案。這一題是空的。|The youngest thought and thought. All the others had an answer inside. This one was empty.
q|做得出沒有針線的衣服嗎？|Can you make a shirt with no needlework?
o|用蜘蛛網|Out of spider's web
a|happy|好漂亮。可是那是蜘蛛做的，騎士不會算你做的。|How pretty. But the knight would say that the spider made it, and not you.
a|surprised|這種題目，做什麼他都能挑毛病。所以她不做，換她出題。|Whatever you made, he'd find something wrong with it. So she didn't. She set him one instead.
o|用一整片大葉子|Out of one big leaf
a|happy|沒有接縫！可是騎士會嫌它是葉子，不是衣服。|No seams! But then he'd say that it's a leaf, and not a shirt.
a|surprised|這種題目，做什麼他都能挑毛病。所以她不做，換她出題。|Whatever you made, he'd find something wrong with it. So she didn't. She set him one instead.
o|換我出題給他|Set him one instead
a|happy|……你好會。她就是這樣做的。|…Oh, you're good. That's just what she did.
q|end
r
a|idle|妹妹說：「好。那你先幫我耕一塊地，在海水跟沙灘的中間。」|"Very well," said the youngest. "But first plough me a field, between the salt sea and the shore."
a|idle|她說：「用羊角耕，撒滿胡椒，再用一根羽毛綁起來。」|"Plough it with a ram's horn," she said, "and sow it with pepper, and tie it all up with a feather."
a|happy|她最後說：「做完了，你再來拿衣服。」|"When you've done that," she said, "come back, and you can have your shirt."
s|forest-dusk|wind
a|idle|騎士看著她，然後笑了。他是精靈，已經好久沒有人這樣回答他。|The knight looked at her. Then he laughed. He was an elf, and nobody had answered him like that for a very long time.
a|happy|他走回森林裡，一邊走，一邊想那塊地要怎麼耕。|Off he went to the forest, trying to think how to plough that field.
@after
a|idle|這首歌一直唱到後來，連精靈都不見了，只剩下兩個人互相出題。|As the years went by, even the elf dropped out. Only two people were left, setting each other tasks.
a|sad|沒有人知道他們有沒有在一起。衣服跟那塊地，都還沒有做完。|Nobody knows if they ever ended up together. The shirt and the field are both still waiting to be done.
a|sad|大姊跟二姊把桌子收好了。那碗湯，還是滿的。|The two elder sisters cleared the table. The bowl of soup was still full.
@nadir
g|surprised|沒有答案？！前面明明都有！|There's no answer?! But there was one to all the others!
a|happy|這一題沒有。|Not this one.
g|angry|那不公平！|That's not fair!
g|idle|……等一下。她也出了沒有答案的。兩邊都沒有。那就公平了。|…Wait. She set him one with no answer, too. Neither of them's got one. So it is fair.
g|happy|可是我覺得海水跟沙灘中間，退潮的時候有！有一點點！|I think there is a bit between the sea and the shore, though! When the tide's out! Just a little!
a|surprised|……你不要去告訴精靈。|…Don't go and tell the elf.
@ahd
g|happy|這個我喜歡。|I like this one.
a|surprised|你說你不太會猜謎。|You said you weren't good at riddles.
g|idle|這題不用猜。人家要你做做不到的事，你就請他先做。|You don't have to guess. If somebody asks you for the impossible, you ask him to go first.
g|idle|不用生氣，也不用說不要。他自己會走。|You needn't get angry, and you needn't say no. He'll go away by himself.
a|happy|你以後會用嗎？|Will you ever use it?
g|headache|……我大概還是會說不要。可是我會記得這個。|…I'd probably still just say no. But I'll remember it.
@vellamo
g|happy|這個我會唱！！市集上每次都有人唱！|I know this one! There's always somebody singing it at the fair!
a|happy|你唱到哪一段？|Which bit do they sing?
g|happy|全部都忘了，只記得有好多香草！|I've forgotten all of it, except that there are a lot of herbs!
g|idle|不過這樣聽起來，他們兩個根本就是在談戀愛嘛。沒有人要贏。|Now that I hear it like this, they're obviously flirting. Neither of them wants to win.
a|idle|你覺得他會回來嗎？|Do you think he'll come back?
g|happy|會！他現在一定蹲在沙灘上，拿著羊角罵海浪！|Oh yes! He'll be squatting on the beach right now with a ram's horn, swearing at the waves!
@mizan
g|happy|這題沒有裡面。|This one hasn't got an inside.
a|idle|嗯。你一開始說過謎題有兩個形狀。|Mm. You said that a riddle has two shapes.
g|happy|這個只有外面。她就把自己的外面，也放在旁邊。|This one's only got an outside. So she puts her own outside next to it.
g|idle|兩個空的東西，放在一起，就像一對碗。|Two empty things, side by side. They're like a pair of bowls.
a|surprised|所以不用填滿？|So they don't have to be filled?
g|happy|剛好就是空的好。|They're just right empty.
@chandani
g|surprised|精靈！他是精靈！難怪他不喝湯！|An elf! He's an elf! That's why he wouldn't drink the soup!
a|idle|精靈不能吃人的東西嗎？|Can't elves eat people's food?
g|idle|他可能只喝露水。應該要先問的。|Perhaps he only drinks dew. Somebody should have asked.
g|happy|那件衣服我會做！小驢子一生下來就穿好了！沒有針線也沒有縫！|I know how to make that shirt! Little donkeys are born with one on! No needlework, and no seams!
a|surprised|……毛？|…Their coats?
g|laughing|對！哇嘎嘎！叫精靈去當小驢子！|Yes! Wakakaka! Tell the elf to go and be a donkey!
@shirin
g|happy|「做完了，你再來拿」！太帥了！|"When you've done that, come back"! That's so good!
g|idle|這跟我們對難纏的客人說「請先補齊文件」一樣！|It's what we say to difficult customers. "Please bring the rest of your papers first!"
a|happy|他們會補齊嗎？|And do they?
g|happy|不會！可是會記得你！|No! But they remember you!
g|lovestruck|他一邊走一邊想她出的題目……那就是一直在想她啊！|He walks off thinking about her riddle… So he's thinking about her the whole time!
a|surprised|……愛比路還長。|…Love's longer than the road.
g|happy|對！就是那一題！|Yes! It's that one!
`
});
