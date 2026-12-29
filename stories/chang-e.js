/* 〈嫦娥〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   前五段只說大家都同意的事:藥不見了,她飛走了。不說她為什麼吃,由客人猜。三種結尾就是三種理由。
   結尾「不能讓他吃」是暴君的故事,可以帶到 Ariadne 想去說故事的那一面,不要說破筆名。 */
TEA.stories.push({
  id: 'chang-e',
  title: '嫦娥|Chang\'e',
  blurb: '桌上的藥不見了，嫦娥飛上了月亮。大家只看到這些。她為什麼要吃那包藥？|The medicine\'s gone from the table, and Chang\'e has flown to the moon. That\'s all anyone saw. Why did she take it?',
  region: 'eastasia', place: '中國|China',
  origin: '中國的神話。兩千多年前的竹簡和《淮南子》裡，已經寫到她拿了不死藥，奔向月亮。那時候她叫姮娥，後來因為跟皇帝的名字同音，才改成嫦娥。更早的紀錄裡，甚至沒有提到后羿。|A Chinese myth. Bamboo slips and a book called the Huainanzi, both more than two thousand years old, already say that she took the elixir and fled to the moon. She was called Heng\'e then, and the name was changed because it sounded like an emperor\'s. The earliest record doesn\'t even mention Hou Yi.',
  history: '最早只寫她偷了藥，沒有說為什麼。漢朝的張衡多寫了一位替她占卜的人，還說她到了月亮上，變成一隻蟾蜍。後來民間替她找了理由，有的說是徒弟來搶藥，有的說是后羿當上國王以後變得很殘暴。月餅和中秋拜月，也慢慢跟她連在一起。|At first the books only say that she stole it, not why. Zhang Heng, in the Han dynasty, adds a fortune teller, and says that on the moon she became a toad. Later on, people found reasons for her. In some, an apprentice comes to steal the elixir. In others, Hou Yi has become a cruel king. Little by little she was joined to mooncakes and the Mid-Autumn Festival.',
  parts: ['十個太陽', '九支箭', '一包藥', '沒有點燈的房子', '月亮'],
  endings: [
    { id: 'toad', title: '她偷的|She Stole It', hint: '最早的說法：出發以前，她去問了一個人。|The oldest version: before she went, she asked somebody.', source: '漢朝張衡的《靈憲》|the Ling Xian, by Zhang Heng of the Han dynasty' },
    { id: 'apprentice', title: '有人來搶|Somebody Came for It', hint: '現在最多人說的：那天家裡還有別人。|The one most people tell now: she wasn\'t alone in the house.', source: '中秋節的民間傳說|a folk tale of the Mid-Autumn Festival' },
    { id: 'king', title: '不能讓他吃|He Mustn\'t Have It', hint: '另一種民間說法：后羿後來當了國王。|Another folk version: Hou Yi had become king.', source: '另一種民間傳說|another folk tale' }
  ],
  script: `
# open
a|idle|今天的故事，大家都知道結果，可是不知道為什麼。|With today's story, everyone knows what happened. Nobody agrees why.
a|happy|所以又要請你猜了。你要猜的是理由。|So I'm going to make you guess again. This time, you're guessing the reason.
@nadir
g|happy|猜理由！那要先看證據！|A reason! Then I'll need the evidence first!
a|happy|證據只有一個空盒子。|All there is is an empty box.
g|happy|空盒子可以看出好多東西！|You can tell a lot from an empty box!
@ahd
g|idle|直接問她不行嗎？|Can't we just ask her?
a|idle|她在月亮上。|She's on the moon.
g|headache|……好遠。|…That's far.
@vellamo
g|happy|上次猜犯人，這次猜動機！你越來越會了！|Last time it was who, and this time it's why! You're getting good at this!
a|nervous|我只是照書上唸……|I'm only reading what's in the book…
g|happy|少來！我準備好了！|Oh, come on! I'm ready!
@mizan
g|happy|今天跟月亮有關。|It's about the moon today.
a|surprised|我還沒有說。|I haven't said so yet.
g|idle|你倒茶的時候，看了窗戶兩次。|You looked at the window twice while you were pouring.
@chandani
g|nervous|理由好難猜喔。我可以猜很多個嗎？|Reasons are so hard. Can I guess lots?
a|happy|可以。說不定全部都對。|Of course. They may all be right.
g|happy|那我會！|Then I can do it!
@shirin
g|happy|夫妻的故事對不對！你剛剛說「她」的時候，語氣不一樣！|It's about a married couple! I could tell from the way you said "she"!
a|surprised|……你怎麼每次都聽得出來。|…How do you always know?
g|happy|天分！|It's a gift!

# recap
a|idle|前面你還記得吧。我說快一點。|You remember the first part, I think. I'll be quick.
s|farmland
a|idle|天上有十個太陽，后羿射下了九個，救了大家。|There were ten suns in the sky. Hou Yi shot down nine of them, and saved everyone.
a|idle|西王母給他一包藥。兩個人分就不會死，一個人全吃會飛上天。|He was given some medicine. Shared by two, it stops you dying. Taken by one, it sends you up to the sky.
s|private-courtyard-dusk
a|idle|有一天他回到家，盒子空了，窗戶開著。嫦娥不見了。|One day he came home. The box was empty, and the window was open. His wife, Chang'e, was gone.
a|sad|他追到院子裡，看著她越飛越高，飛到了月亮上。|He ran out into the courtyard, and watched her go higher and higher, all the way to the moon.
a|idle|大家都看到了。可是沒有人知道為什麼。|Everybody saw it. But nobody knew why.
@nadir
g|idle|我把理由列出來了。目前有十四個。|I've made a list of reasons. I've got fourteen so far.
g|nervous|第九個是「手滑」。我想刪掉。說吧。|Number nine's "it slipped". I think I'll cross that out. Go on.
@ahd
g|idle|我每天晚上都會看一下月亮。|I've been taking a look at the moon every night.
g|headache|還是沒有答案。說吧。|It still won't tell me. Go on.
@vellamo
g|happy|我跟別人打賭了！賭她是有苦衷的！|I've made a bet! I said she had her reasons!
g|nervous|賭了一箱茶。你快說！|I've got a crate of tea on it. Go on!
@mizan
g|idle|這幾天月亮變胖了。|The moon's been getting fatter.
g|happy|再兩天就圓了。說吧。|Two more days, and it'll be round. Go on.
@chandani
g|happy|我對月亮揮手了！每天晚上！|I've been waving at the moon! Every night!
g|idle|阿芒也有抬頭。說吧！|Amang looks up, too. Go on!
@shirin
g|angry|我還是覺得，先生回家太晚了！|I still say he came home too late!
g|happy|不過你說說看，我聽！|But go on, I'm listening!

# 1
s|farmland
a|idle|從前，天上有十個太陽。他們是兄弟，住在一棵大樹上。|Once upon a time there were ten suns. They were brothers, and they lived in a great big tree.
a|idle|他們輪流出門，一天一個。|They took turns to go out, one each day.
a|happy|有一天，他們覺得這樣好無聊，十個就一起跑了出來。|One day they were bored with that. So all ten of them ran out together.
a|surprised|田都乾了，河也乾了。石頭燙得可以煎蛋。|The fields dried up, and so did the rivers. You could have fried an egg on the stones.
a|idle|大家躲在山洞裡，不敢出來。|People hid in caves, and didn't dare come out.
a|sad|我總會想，他們一開始只是想跟兄弟一起玩。|I always think that to begin with, they only wanted to play together.
@nadir
g|surprised|十個太陽！那就沒有晚上了！沒有晚上就看不到星星！|Ten suns! Then there'd be no night! And you couldn't see the stars!
g|sad|……太可怕了。|…That's awful.
@ahd
g|headache|我連一個都嫌熱。|One's too hot for me.
g|idle|應該有人告訴他們下面有人。|Somebody should have told them there were people down here.
@vellamo
g|happy|十個兄弟約好一起蹺班！我懂！天氣好的時候真的不想上班！|Ten brothers, all skipping work together! I know the feeling! Who wants to work on a fine day?!
g|nervous|雖然天氣好也是他們害的。|Though I suppose the fine day was their fault.
@mizan
g|happy|十個圓，全部在天上。影子就會有十個。|Ten circles, all in the sky. You'd have ten shadows.
g|idle|站在中間，會像一朵花。|If you stood in the middle, you'd look like a flower.
@chandani
g|surprised|驢子的腳會燙到！動物怎麼辦？！|The donkeys would burn their feet! What about the animals?!
a|idle|都躲到山洞裡了。|They were all in the caves.
g|happy|大家擠在一起！那就好！|All squashed in together! Oh, good!
@shirin
g|happy|十個太陽！衣服一下子就乾了！|Ten suns! Your washing would dry in no time!
g|nervous|……啊，可是田也乾了。對不起，我想得太小了。|…Oh, but so did the fields. Sorry, I wasn't thinking big enough.

# 2
s|farmland
a|idle|有個人叫后羿，箭射得好準。他爬到最高的山上。|There was a man called Hou Yi, who was a wonderful archer. He climbed the highest mountain.
a|idle|他先對太陽喊：「回去吧！下面的人快曬死了！」|First he shouted to the suns. "Go home! The people down here are dying!"
a|idle|他們玩得正高興，沒有人理他。|They were having a lovely time, and they took no notice.
a|surprised|后羿拉開弓。一個太陽掉下來，變成一隻三隻腳的烏鴉。|Hou Yi drew his bow. Down came a sun, and it turned into a crow with three legs.
a|idle|他射了九支箭，掉下來九個。最後一個嚇得躲起來。|He shot nine arrows, and down came nine of them. The last one hid, frightened out of his wits.
a|idle|大家求后羿：「留一個吧。沒有太陽也不行。」|"Leave us one," people begged Hou Yi. "We can't do without a sun."
a|sad|從此天上只有一個太陽。他每天自己出門，再也沒有遲到過。|After that there was only one. He goes out by himself every day, and he's never been late since.
@nadir
g|surprised|三隻腳的烏鴉？！太陽裡面有烏鴉？！|A crow with three legs?! There are crows inside the suns?!
g|happy|太陽上面有時候會有黑點！我聽人說過！原來有人這樣想！|People do say you can sometimes see dark spots on the sun! So that's what somebody thought they were!
@ahd
g|idle|他先喊過。|He called to them first.
a|idle|嗯。|Mm.
g|idle|那就對。先用講的。講不聽，再拉弓。|Then he did it right. You say it first. If they won't listen, you draw your bow.
@vellamo
g|sad|最後那個，九個兄弟都沒了，還要每天去上班。|That last one's lost all nine of his brothers, and he still has to go to work every day.
g|sad|……我以後不罵太陽大了。|…I'll never grumble about the sun again.
@mizan
g|idle|十個變成一個。天空空了好多。|Ten, and then one. That's a lot of empty sky.
g|sad|九個洞，現在都是藍色的。看不出來了。|There are nine holes. They're all blue now, so you can't tell.
@chandani
g|sad|他們變成烏鴉了……烏鴉有沒有受傷？|They turned into crows… Were the crows hurt?
a|nervous|書上沒有寫。|The book doesn't say.
g|idle|那他們就是飛走了！三隻腳站著不會倒！|Then they flew away! With three legs, they can stand up really well!
@shirin
g|lovestruck|英雄！一個人救了全部的人！而且手臂一定很好看！|A hero! He saved everyone, all by himself! And I bet he's got lovely arms!
a|happy|書上真的有寫他的手臂。左邊比較長。|The book does mention his arms. The left one's longer.
g|surprised|……長短不一樣啊？|…They don't match?

# 3
s|palace-court
a|idle|后羿成了大英雄。他娶了嫦娥，兩個人過得很好。|Hou Yi became a great hero. He married Chang'e, and they were happy together.
a|idle|可是人都會老，會死。他不想有一天見不到她。|But people grow old, and die. He didn't want a day to come when he couldn't see her.
s|blue-lapis-mountain-window
a|idle|他走了好遠，去找西王母。聽說她住在最西邊的山上。|He went a very long way to find the Queen Mother of the West. She lives on the westernmost mountain, they say.
a|nervous|最西邊……我每次都想，他是不是有經過我們這裡。|At the end of the west… I always wonder if he came past here.
a|idle|西王母給他一包藥：「兩個人分著吃，就不會死。」|She gave him some medicine. "Share it between two," she said, "and you'll never die."
q|如果一個人全部吃掉呢？|What if one person takes it all?
o|會活兩倍久|They live twice as long
a|idle|不會死的兩倍，還是不會死啊。不是這個。|Twice as long as for ever is still for ever. It isn't that.
o|會變回小孩|They turn back into a child
a|happy|那樣好像也不錯。可是比這個還奇怪。|That might be rather nice. But it's odder than that.
o|會飛起來|They can fly
a|surprised|對了！可是，不是想飛就飛的那種。|That's right! But it isn't the sort where you can fly when you like.
q|end
r
a|idle|西王母又說：「一個人全部吃掉，就會飛上天，再也下不來。」|"If one of you takes it all," she added, "they'll fly up to the sky, and never come down."
a|idle|我是這樣想的：一個人只裝得下一半，多的那一半就把人往上帶。|This is what I think: one body can only hold half. The other half carries you up.
a|idle|后羿把藥帶回家，放在盒子裡，交給嫦娥收好。|Hou Yi took it home, put it in a box, and gave it to Chang'e to keep.
@nadir
g|surprised|兩個人吃是不會死，一個人吃是會飛！量加倍，效果不一樣！|For two, it stops you dying! For one, it makes you fly! Double the dose, and it does something else!
g|idle|她應該寫在紙上貼好。這種話很容易記錯。|She should have written it on a label. That's easy to get muddled.
@ahd
g|idle|他先想到兩個人的份。|He thought of enough for two.
g|happy|不是只替自己拿。這樣好。|He didn't get it just for himself. That's good.
@vellamo
g|happy|有經過我們這裡！一定有！往西走的都會經過！|He did come past! He must have! Everybody going west does!
g|happy|說不定還跟我們商會買過水！我回去翻舊賬！|He may even have bought water from the guild! I'll look in the old books!
@mizan
g|idle|一包藥，兩個形狀。分開是兩個人，合起來是一個人。|One packet, two shapes. Split, it's two people. Whole, it's one.
g|idle|盒子不知道會是哪一個。|The box doesn't know which it'll be.
@chandani
g|happy|他走了那麼遠，是為了可以一直看到她！|He went all that way, so that he could always see her!
g|nervous|……可是我聽到「再也下不來」了。這個不好。|…But I heard "never come down". I don't like that.
@shirin
g|surprised|等一下，那麼重要的東西，放在盒子裡就好了？！沒有鎖？！|Hang on, something that important, and he just puts it in a box?! No lock?!
a|nervous|書上沒有寫鎖。|The book doesn't mention a lock.
g|angry|我就知道！要出事了！|I knew it! There's going to be trouble!

# 4
s|private-courtyard-dusk
a|idle|有一天，后羿出門去了。他回來的時候，天剛剛黑。|One day Hou Yi went out. When he came back, it was just getting dark.
a|idle|家裡沒有點燈。他叫了她的名字，沒有人回答。|There was no lamp lit in the house. He called her name, and nobody answered.
s|inn-room-dusk
a|surprised|桌上有一個盒子，打開的，裡面是空的。|On the table was the box. It was open, and there was nothing in it.
a|idle|窗戶也開著。風把窗簾吹得一動一動的。|The window was open, too. The curtain was stirring in the wind.
a|idle|她的鞋子還在床邊。|Her shoes were still beside the bed.
a|sad|這雙鞋子是我自己加的。書上只有寫盒子。|I added the shoes myself. The book only has the box.
@nadir
g|idle|線索：盒子，窗戶，窗簾。鞋子不算，是你加的。|Clues. Box, window, curtain. The shoes don't count. You made those up.
g|surprised|門呢？！門有沒有壞掉？！你沒有說門！|What about the door?! Was it broken?! You never said!
a|happy|……你好會問。|…You ask very good questions.
@ahd
g|idle|沒有點燈。那她在天黑以前就走了。|There's no lamp. So she'd gone before dark.
g|sad|他如果早一點回來，就看得到了。|If he'd come home sooner, he'd have seen.
@vellamo
g|happy|厲害！什麼都沒有演，只給我看一間空房子！|That's clever! Nothing happens at all, and all I get's an empty house!
g|nervous|鞋子那句害我起雞皮疙瘩，你還說是自己加的！|The shoes gave me goosebumps, and then you say you made them up!
@mizan
g|idle|盒子開著，窗戶也開著。兩個方方的洞。|The box is open, and so's the window. Two square holes.
g|sad|她從一個拿東西，從另一個出去。|She took something from one, and went out through the other.
@chandani
g|sad|他叫她，沒有人回答……我最怕這樣。|He called her, and nobody answered… I hate that.
g|idle|驢子棚如果太安靜，我也會用跑的。|If the donkey shed's too quiet, I run.
@shirin
g|nervous|空盒子……窗戶開著……我、我有好多想法。|An empty box… an open window… I-I've got so many ideas.
g|nervous|有好的，有壞的。我先不說，會破壞氣氛。|Some of them are nice, and some of them aren't. I'd better not say. It'd spoil things.

# 5
s|private-courtyard-dusk|wind
a|idle|后羿跑到院子裡，抬起頭。|Hou Yi ran out into the courtyard, and looked up.
a|surprised|嫦娥在半空中，越飛越高，頭髮和衣服都散開了。|There was Chang'e in the air, going higher and higher, with her hair and her clothes streaming out.
a|idle|他一直追，追過田，追過河。他追一步，她就遠一步。|He ran after her, over the fields, and over the river. With every step he took, she was a step farther off.
a|idle|他可以射下太陽。這一次，他的箭一點用也沒有。|He could shoot down the sun. This time his arrows were no use at all.
a|idle|她飛到了月亮上。|She flew all the way to the moon.
b|off
a|idle|大家都看到了。可是她為什麼要吃，每個人說的都不一樣。|Everybody saw it. But they've all got a different story about why she did it.
a|idle|你覺得呢？|What do you think?
q|她為什麼要吃那包藥？|Why did she take the medicine?
o|她自己想吃|She wanted to
a|idle|她自己想。最早的書，就只有寫到這裡。|She wanted to. The oldest books don't go any further than that.
o|有人逼她|Somebody forced her
a|sad|有人逼她……那天家裡，說不定真的還有別人。|Somebody forced her… Perhaps she really wasn't alone in the house that day.
o|她在保護別人|She was protecting someone
a|surprised|保護別人。那你覺得，她在保護誰？|Protecting someone. Then who do you think it was?
o|她以為是糖|She thought it was sweets
a|happy|……我也很想相信這個。書上要是有就好了。|…I'd love to believe that one. If only it were in a book.
q|end
@nadir
g|idle|我覺得……她想知道月亮上面有什麼。|I think… she wanted to know what's on the moon.
a|surprised|就這樣？|Is that all?
g|happy|這個理由很夠了！我也會想去！……可是我會先留紙條。|That's plenty! I'd want to go, too! …I'd leave a note first, though.
@ahd
g|headache|她應該有非吃不可的事。|I think there was something that left her no choice.
a|idle|你相信她。|You believe her.
g|idle|她幫他收東西。會收東西的人，不會隨便拿。|She looks after his things for him. People like that don't just help themselves.
@vellamo
g|idle|我猜她被關太久了。英雄的太太，出門大家都只看她先生。|I'd say she was fed up. When you're a hero's wife, everyone looks past you at your husband.
g|nervous|……不過我打的賭是「有苦衷」，這個算嗎？|…I did bet she had her reasons, though. Does that count?
@mizan
g|idle|她往上飛的時候，沒有往下看。|She didn't look down, on her way up.
a|surprised|書上沒有寫。|The book doesn't say that.
g|sad|往下看，就會太重。飛不起來。|If you look down, you're too heavy. You can't fly.
@chandani
g|happy|我猜她是不小心的！她以為是糖！|I think it was an accident! She thought it was sweets!
a|happy|一整包？|The whole packet?
g|nervous|……我會吃一整包。|…I'd eat the whole packet.
@shirin
g|nervous|好的那種，是她在保護他。壞的那種，是他們吵架了。|The nice one is that she was protecting him. The other one is that they'd had a quarrel.
g|sad|我好想聽好的喔。可是他回家真的太晚了。|I do so want it to be the nice one. But he really was late home.
@then
r

# fork
a|happy|我先不說誰猜對。|I shan't tell you if you're right.
a|idle|最早的書說的是一種。過了一千多年，大家又說成了別的樣子。|The oldest book has one reason. A thousand years and more went by, and people told it differently.
a|idle|盒子一樣是空的。你想聽哪一個理由？|The box is just as empty, whichever it is. Which reason would you like?

# end toad
s|inn-room-dusk
a|idle|最早的書上，就只寫了一個字：偷。|In the oldest books, there's only one word for it. She stole it.
a|idle|她拿了藥，可是她有點怕，就先去找人占卜。那個人叫有黃。|She took the medicine. But she was a little afraid, so she went to a fortune teller. The name was You Huang.
a|idle|有黃說：「是吉。你會一個人往西邊走，路上天會好黑。」|"It's a good sign," said You Huang. "You'll go westward, all alone, and the sky will be very dark."
a|happy|有黃又說：「不要驚，不要怕。以後會很好的。」|"Don't be startled," You Huang went on, "and don't be afraid. You'll do very well, afterwards."
s|sky-dusk
a|idle|她就把藥吃了，一個人飛過黑黑的天空。|So she took it, and flew through the dark sky by herself.
a|surprised|到了月亮上，她變成了一隻蟾蜍。|And when she reached the moon, she turned into a toad.
a|idle|現在月亮上有一塊黑影，有人說那就是她。|There's a dark patch on the moon, and some people say that's her.
@after
a|sad|後來的人都不喜歡蟾蜍這一段，就把它刪掉了。|People didn't care for the toad later on, so they left that part out.
a|sad|他們也把有黃刪掉了。整個故事裡，只有這個人叫她不要怕。|They left out You Huang, too. The only one in the whole story who ever told her not to be afraid.
@nadir
g|happy|所以那塊黑影是蟾蜍！我一直覺得像一張臉！|So that patch is a toad! I always thought it was a face!
a|happy|也有人說像兔子。|Some people see a rabbit.
g|idle|看的人住的地方不一樣，月亮就會轉一個角度。所以都對！|It depends where you live. The moon's tilted a different way. So they're all right!
a|surprised|……都對啊。|…All of them.
g|idle|蟾蜍很好啊。會游泳，晚上也看得到，下雨最高興。|Toads are good. They can swim, and they can see at night, and they're happiest when it rains.
g|sad|可是月亮上沒有雨。……那要叫她小心皮膚。|But it doesn't rain on the moon. …She'll have to look after her skin.
@ahd
g|headache|是偷的。|So she did steal it.
a|idle|嗯。你剛剛說相信她。|Mm. You said you believed her.
g|headache|我說她有非吃不可的事。書上沒寫，不代表沒有。|I said something had left her no choice. If the book doesn't say so, that doesn't mean there wasn't.
a|sad|……你還是相信她。|…You still believe her.
g|idle|她去問過人。心裡沒有事的人，不會去問。|She went and asked somebody. If you've nothing on your mind, you don't go and ask.
g|sad|應該有人問她，你怎麼了。有黃只有說會很好。|Someone should have asked her what was wrong. You Huang only told her it'd be all right.
@vellamo
g|surprised|蟾蜍？！我等了半天，等到一隻蟾蜍？！|A toad?! I've sat here all this time, and I get a toad?!
g|happy|哈哈哈！太好了！沒有人敢這樣寫！加二十分！|Ha ha ha! I love it! Nobody'd dare write that now! Twenty extra points!
a|happy|後來的人刪掉了。|They cut it, later on.
g|angry|刪掉？！最好看的地方耶！|They cut it?! It's the best bit!
g|idle|不過有黃那句真的好。「路上天會好黑，不要怕。」|You Huang's line's lovely, though. "The sky will be very dark. Don't be afraid."
g|sad|我每次一個人出遠門，都想有人先這樣跟我說。|When I set off somewhere on my own, I always wish someone would say that to me.
@mizan
g|happy|月亮是圓的。蟾蜍也是圓的。|The moon's round. Toads are round, too.
a|happy|所以剛好？|So it's just right?
g|happy|嗯。人放上去會有手有腳，不好放。|Mm. A person's got arms and legs. They wouldn't fit.
g|idle|她變成月亮的形狀了。那她就是真的到了。|She's turned into the moon's own shape. So she's really arrived.
a|surprised|……大家都說那是處罰。|…Everybody says it was a punishment.
g|idle|有沒有人問過蟾蜍？|Has anyone asked the toad?
@chandani
g|happy|蟾蜍！蟾蜍很可愛啊！肚子軟軟的！|A toad! But toads are sweet! They've got soft tummies!
a|happy|你喜歡？|You like them?
g|happy|棚子後面就有一隻！牠會幫我吃蚊子！|There's one behind our shed! It eats the mosquitoes for me!
g|sad|可是她一個人在那裡，都沒有別的蟾蜍……|But she's up there all alone, without any other toads…
a|sad|嗯。|Mm.
g|happy|不對！後來有兔子啊！牠們可以一起玩！一個跳高，一個跳低！|No, wait! There's the rabbit, too! They can play together! One jumps high, and one jumps low!
@shirin
g|surprised|變成蟾蜍？！她本來是大美人耶！|A toad?! But she's supposed to be a great beauty!
a|nervous|早一點的書上，沒有寫她漂不漂亮。|The older books don't say whether she was beautiful.
g|surprised|……對耶。只有寫她走了。|…Oh. They only say that she went.
g|idle|後來的人把她寫漂亮，把蟾蜍刪掉，再幫她找理由。|So later on they made her beautiful, and got rid of the toad, and thought up a reason for her.
g|sad|好像一定要漂亮又有苦衷，大家才願意原諒她。|As if she had to be beautiful, and have a good excuse, before anyone would forgive her.
a|surprised|……Shirin，你今天好厲害。|…Shirin, you're very sharp today.

# end apprentice
s|private-courtyard-dusk
a|idle|現在最多人這樣說。那天后羿出門，有個徒弟說肚子痛，沒有去。|This is how most people tell it now. One of Hou Yi's apprentices said he had a stomach ache, and stayed behind.
a|angry|徒弟叫逢蒙。他早就看到那個盒子了。|His name was Peng Meng, and he'd had his eye on that box for some time.
s|inn-room-dusk
a|nervous|他拿著劍，走進房間說：「把藥給我。」|He walked in with a sword. "Give me the medicine," he said.
a|idle|嫦娥打不過他。她也不能把藥給這種人。|Chang'e couldn't fight him. And she couldn't let a man like that have it.
a|surprised|她打開盒子，一口全部吞下去。她的腳就離開了地上。|She opened the box, and swallowed it all in one go. And her feet left the floor.
s|private-courtyard-dusk
a|sad|后羿知道以後，在院子裡擺了一張桌子，放上她愛吃的水果和點心。|When Hou Yi found out, he put a table in the courtyard, and laid out the fruit and sweets she liked best.
a|idle|鄰居看到了，也在自己家的院子裡擺了一張。|The neighbours saw it, and they put out a table in their own courtyards.
a|happy|從此每年月亮最圓的那天，大家都會這樣做。|And from then on, people did it every year, on the night when the moon's at its roundest.
@after
a|sad|那包藥，本來是兩個人的份。|That medicine was meant for two.
a|sad|她只要慢一點，分一半給徒弟，自己也不會死。可是她沒有。|If she'd shared it with the apprentice, she'd have lived for ever, too. But she didn't.
a|idle|第一個跟著擺桌子的鄰居，書上沒有寫是誰。我好想知道。|The book doesn't say which neighbour was the first to put out a table. I'd love to know.
@nadir
g|surprised|門！是徒弟！所以門沒有壞！因為他本來就在家裡！|The door! It was the apprentice! So it wasn't broken! He was in the house already!
a|happy|你問得好準。|It was just the right question.
g|happy|鞋子也對了！她來不及穿！|And the shoes fit, too! She'd no time to put them on!
a|surprised|……鞋子是我加的。|…I made those up.
g|idle|那你加得很準。|Then you made them up very well.
g|happy|月亮最圓的時候也最近！食物擺那天，她看得最清楚！|When it's roundest, you see it best! So that's when she'd see the food best, too!
@ahd
g|happy|我就說。非吃不可。|I said so. She had no choice.
a|happy|你猜對了。|You guessed right.
g|angry|那個徒弟。先生不在，拿劍對著師母。|That apprentice. His master's out, and he points a sword at his master's wife.
g|idle|她打不過，可是她沒有給。這樣就是贏了。|She couldn't beat him. But she didn't give it to him. That's winning.
a|sad|可是她回不來了。|But she can't come back.
g|sad|……嗯。贏了也會這樣。|…Mm. That can happen, even when you win.
@vellamo
g|happy|我的茶！！我贏了！！有苦衷！！|My tea!! I've won!! She had her reasons!!
a|happy|恭喜。|Congratulations.
g|idle|不過這個版本，我扣徒弟五十分，后羿也扣十分。|In this version, though, it's fifty off the apprentice, and ten off Hou Yi.
a|surprised|后羿怎麼了？|What did Hou Yi do?
g|angry|徒弟裝病耶！連這個都看不出來？！我學徒裝病，我看腳就知道！|The boy was pretending to be ill! And he couldn't tell?! When mine try it, I can tell from their feet!
g|sad|……擺桌子那段加回來。全部加回來。|…He gets them back for the table. All of them.
@mizan
g|idle|第一張桌子旁邊，多了第二張。|Next to the first table, there's a second one.
a|idle|嗯。|Mm.
g|happy|從月亮上看下來，本來只有一個小點。後來整個地上都是。|From the moon, there'd be one little dot. And after that, they'd be all over the ground.
a|surprised|像星星。|Like stars.
g|happy|嗯。她那邊也有天空了。|Mm. Now she's got a sky, too.
g|sad|（忽然不說話了，拿袖子擦了一下眼睛）|(falling silent all of a sudden, and wiping an eye with a sleeve)
@chandani
g|angry|徒弟太壞了！肚子痛還騙人！肚子痛很痛耶！|He's horrible! Lying about a stomach ache! They really hurt!
g|happy|嫦娥好勇敢！一口吞下去！|She was so brave! All in one go!
a|happy|不是以為是糖。|So she didn't think it was sweets.
g|idle|嗯。……桌上擺的，她吃得到嗎？|Mm. …Can she eat what's on the table?
a|sad|應該吃不到。|I don't think so.
g|happy|那看得到就好！我今晚也要擺！擺烤餅和蘿蔔！蘿蔔給兔子！|But she can see it! I'm putting some out tonight! Flatbread, and turnips! The rabbit can have the turnips!
@shirin
g|sad|好的那種！是好的那種！|It's the nice one! It was the nice one!
a|happy|你一直想聽的。|It's the one you wanted.
g|sad|可是好的也好難過……他擺了她愛吃的……他都記得……|But it's so sad, even so… He put out all her favourites… He remembered them all…
g|sad|早知道會這樣，那天就早一點回家嘛……|If he'd only come home a bit earlier that day…
a|sad|（遞手帕）|(passing her a handkerchief)
g|happy|（擤鼻子）……鄰居我知道是誰。一定是平常最愛探頭看的那個。|(blowing her nose) …I know who the neighbour was. It'll have been the nosy one.

# end king
s|palace-hall
a|idle|還有一種說法，后羿後來當了國王。大家感謝他，都叫他當。|Some people say that Hou Yi became king. They were all so grateful that they asked him to.
a|sad|可是過了幾年，他就變了。誰的話都不聽，動不動就罰人。|But after a few years he changed. He wouldn't listen to anyone, and he punished people for nothing at all.
a|nervous|他說：「我要吃那包藥。我要永遠當國王。」|"I'm going to take that medicine," he said. "I'm going to be king for ever."
s|inn-room-dusk
a|idle|那天晚上，嫦娥抱著盒子坐了好久。|That night Chang'e sat with the box in her lap for a long time.
a|sad|她記得他站在山上，對太陽喊下面有人。|She remembered him up on the mountain, shouting to the suns that there were people down below.
a|idle|她就把藥全部吃了。這樣，誰都不會永遠當國王。|Then she took all of it. Now nobody would be king for ever.
s|sky-dusk
a|idle|后羿追出來，對著月亮拉開弓。有人說他射了三箭，都沒有射到。|Hou Yi ran out, and drew his bow at the moon. Some say he shot three arrows, and missed with every one.
@after
a|idle|大家都感謝嫦娥。每年月亮圓的時候，就想起她。|Everybody was grateful to Chang'e. They think of her every year, when the moon's full.
a|sad|我想的是山上那個后羿。他對太陽喊的那一句，是真心的。|I think of Hou Yi on that mountain. When he shouted that people were dying, he meant it.
a|nervous|如果是我，會每晚跟他說那個故事，說到他想起來那是他自己。|If it were me, I'd tell him that story every night. I'd go on till he remembered who it was about.
@nadir
g|sad|他變成第十一個太陽了。|He's turned into the eleventh sun.
a|surprised|……什麼？|…What?
g|idle|他一直在天上，不肯下來，下面的人都很熱。|He's up there, and he won't come down, and everyone below is burning.
a|sad|……我說了這麼多次，都沒有看到這個。|…I've told it so many times, and I never saw that.
g|idle|那要有人先喊他。像他以前喊太陽那樣。|Then someone needs to shout to him first. The way he shouted to the suns.
g|happy|姊，你聲音太小了，我幫你喊！|Your voice is too quiet. I'll do the shouting for you!
@ahd
g|headache|是好人，後來變了。這種我最不會判。|He was good, and then he changed. Those are the ones I can't judge.
a|sad|你會怎麼做？|What would you do?
g|idle|拿走他手上會害人的東西。她做了。|Take away whatever he could hurt people with. She did that.
g|idle|然後有人留下來，跟他說他做錯了。她不在了，就沒有人了。|And then somebody has to stay, and tell him he's wrong. She was gone, so there wasn't anyone.
a|idle|所以我想去跟他說故事。|That's why I'd like to go and tell him stories.
g|happy|嗯。那就有人了。我站旁邊。|Mm. Then there's someone. I'll stand next to you.
@vellamo
g|surprised|英雄變成大壞蛋？！你前面都不講！|The hero's turned into the villain?! And you never said a word!
a|nervous|前面他真的是英雄。|He really was a hero, before.
g|idle|這個動機最好。不為錢，也不為愛，是「夠了」。九十七分。|This is the best motive. It's not for money, and it's not for love. It's "enough". Ninety-seven.
a|idle|三分呢？|And the other three?
g|sad|她一個人坐在那裡抱盒子，那段太短了。她一定想了整個晚上。|The bit where she sits with the box is too short. She must have been thinking all night.
g|happy|你說要每天晚上去跟他說故事？第一天我陪你去。我負責鼓掌。|So you'd tell him stories every night? I'll come with you the first time. I'll do the clapping.
@mizan
g|idle|他以前的箭，是往上射，為了下面的人。|He used to shoot upwards, for the people below.
a|sad|嗯。|Mm.
g|sad|這次也是往上。可是是為了他自己。|This time he's shooting upwards, too. But it's for himself.
g|idle|弓是一樣的。人的形狀變了。|It's the same bow. It's the man who's a different shape.
a|sad|變得回去嗎？|Can he change back?
g|happy|月亮每個月都變回去。可以慢慢來。|The moon does, every month. It can take its time.
@chandani
g|surprised|他變壞了？！他本來那麼好！|He turned bad?! But he was so nice!
a|sad|嗯。|Mm.
g|sad|是不是大家一直說他好厲害，都沒有人敢跟他說「你這樣不對」？|Did everyone just keep on telling him he was wonderful? And nobody dared say, "That's not right"?
a|surprised|……大概就是這樣。|…I think that's just what it was.
g|happy|那要養一隻驢子！驢子不管你是不是國王！你做錯了，牠就坐下來！|Then he needs a donkey! Donkeys don't care if you're a king! If you're wrong, they sit down!
g|laughing|哇嘎嘎！國王拉不動！大家都看到了！|Wakakaka! And the king can't budge it! And everybody's watching!
@shirin
g|sad|……這個不是吵架。|…So it wasn't a quarrel.
a|idle|嗯。你猜的兩種，都有一點。|No. But both your guesses were a little bit right.
g|idle|她在保護大家。也是在保護他。不讓他變成更壞的人。|She was protecting everyone. And she was protecting him, too. From getting any worse.
a|surprised|……嗯。|…Yes.
g|angry|可是憑什麼是她走啊！做錯事的是他耶！|But why should she be the one who has to go?! He's the one who did wrong!
g|happy|我要改！她把他送上月亮！自己留下來當女王！|I'm changing it! She sends him to the moon! And she stays here and is queen!
a|happy|……這個版本，我要寫在頁邊。|…I'm putting that one in the margin.
`
});
