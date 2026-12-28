/* 〈譚林〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   原本的民謠有懷孕和半強迫的情節,這裡改成兩人在林子裡認識、互相喜歡。不引歌詞。 */
TEA.stories.push({
  id: 'tam-lin',
  title: '譚林|Tam Lin',
  blurb: '他被仙后帶走了。要救他，就得在半夜抱住他，不管他變成什麼，都不能放手。|The fairy queen took him away. To win him back, she must hold him at midnight, and not let go, whatever he turns into.',
  region: 'europe', place: '蘇格蘭|Scotland',
  origin: '蘇格蘭邊境的民謠，至少在一五四九年就有人提到這個名字。後來由蔡爾德收進《英格蘭與蘇格蘭民謠集》，光是他的書裡就有十幾種歌詞。故事裡的樹林叫卡特霍，真的有這個地方。|A ballad from the Scottish Borders. The name was already known by 1549. Francis James Child later printed more than a dozen versions in The English and Scottish Popular Ballads. Carterhaugh, the wood in the story, is a real place.',
  history: '每個唱的人，變的東西都不太一樣，有蛇、有熊、有獅子，也有燒紅的鐵。多數歌詞裡，珍妮特是因為懷了他的孩子才回去找他，這裡沒有這樣說。最後開口的常常是仙后，她說的話也有好幾種，有時是詛咒，有時是後悔，還有一次說要付工錢。|What he turns into depends on who\'s singing: a snake, a bear, a lion, red-hot iron. In most versions Janet goes back to him because she\'s expecting his child, which isn\'t how it\'s told here. The fairy queen often has the last word, and that changes as well. Sometimes it\'s a curse, sometimes regret, and once she offers to pay him his wages.',
  parts: ['不可以去的樹林', '從馬上摔下來', '第七年', '半夜的十字路口', '不放手'],
  endings: [
    { id: 'hold-fast', title: '木頭的眼睛|Eyes of Wood', hint: '最多人唱的說法：仙后很生氣。|The way it\'s most often sung: the queen is furious.', source: '十八世紀末的蘇格蘭民謠|a Scottish ballad, from the late eighteenth century' },
    { id: 'wages', title: '七年的工錢|Seven Years\' Wages', hint: '比較少人唱的說法：仙后叫他等一下。|A rarer version: the queen asks him to wait.', source: '蔡爾德民謠第三十九號的另一種歌詞|another version of Child Ballad no. 39' },
    { id: 'that-year', title: '那一年交了誰|Who They Sent That Year', hint: 'Ariadne 自己寫的：天亮以前，還少一個人。|Ariadne\'s own: it\'s nearly dawn, and they\'re one short.', source: 'Ariadne 的頁邊註|Ariadne\'s marginalia' }
  ],
  script: `
# open
a|idle|今天的故事本來是一首歌，唱的人都說那片樹林不可以去。|Today's story used to be a song. Everyone who sings it says you mustn't go to that wood.
a|idle|不過我想先請你記住一個人。她是仙后。|But there's somebody I'd like you to keep in mind. She's the fairy queen.
@nadir
g|idle|仙后是什麼？跟精靈一樣嗎？|What's a fairy queen? Is she like the jinn?
a|idle|很像。她住在一座綠色的山裡面。|Rather like them. She lives inside a green hill.
g|happy|山裡面！是空的山！我知道有這種山！|Inside a hill! A hollow one! I know about those!
@ahd
g|idle|不可以去，為什麼有人去？|If you mustn't go, why does somebody go?
a|happy|因為那是她家的樹林。|Because it's her family's wood.
g|idle|那是她對。|Then she's in the right.
@vellamo
g|happy|越說不可以去，我越想去！|Tell me I mustn't, and I want to go even more!
a|happy|你跟故事裡的女孩一樣。|You're just like the girl in the story.
g|happy|那她一定很好看！|Then she must be gorgeous!
@mizan
g|happy|歌有形狀。會繞回來。|Songs have a shape. They come round again.
a|idle|這首有好多種唱法，繞的地方都不一樣。|This one's sung lots of ways. They all come round in a different place.
g|happy|那是好幾個圓疊在一起。|So it's a lot of circles, one on top of another.
@chandani
g|nervous|不可以去的樹林……裡面有什麼？！|A wood you mustn't go to… What's in it?!
a|idle|有玫瑰，還有一個人。|Roses. And somebody.
g|surprised|就這樣？那我覺得可以去！|Is that all? Then I think you can go!
@shirin
g|happy|是愛情嗎？！你剛剛的語氣，是愛情對不對！|Is it a love story?! It is, isn't it! I can hear it in your voice!
a|nervous|……是。|…It is.
g|lovestruck|（馬上坐好，抱住墊子）|(sitting up at once, and hugging a cushion)

# recap
a|idle|前面你還記得吧。我說快一點。|You remember the first part, I think. I'll be quick.
s|forest-dusk|wind
a|idle|珍妮特在樹林裡認識了譚林。他摔下馬的時候，被仙后帶走了。|Janet met Tam Lin in the wood. He'd fallen from his horse, and the fairy queen had taken him.
a|idle|仙人每七年要交一個人給地獄。他怕今年輪到自己。|Every seven years the fairies had to give someone to hell. He was afraid that this year it'd be him.
a|idle|珍妮特半夜等在十字路口，把他從白馬上拉下來，緊緊抱住。|At midnight Janet waited at the crossroads. She pulled him off his white horse, and held him tight.
a|surprised|他變成蛇，變成熊，變成獅子，又變成燒紅的鐵。她都沒有放手。|He turned into a snake, and a bear, and a lion, and red-hot iron. She never let go.
a|idle|最後他變回了人。仙后停下馬，轉過頭來。|At last he was a man again. The fairy queen stopped her horse, and turned round.
@nadir
g|idle|我查過了。燒紅的鐵，手要包濕布，而且只能抓很短。|I looked it up. If iron's red-hot, you need wet cloth round your hands, and you can only hold it for a moment.
g|surprised|她是怎麼做到的？！說吧！|How did she do it?! Go on!
@ahd
g|idle|我這幾天抱過一袋麵粉，看可以抱多久。|I've been holding a sack of flour, to see how long I could.
g|happy|麵粉不會變成熊。說吧。|Flour doesn't turn into a bear. Go on.
@vellamo
g|happy|我把這首歌學起來了！只會變成獅子那一段！|I've learned the song! Only the bit with the lion!
g|nervous|隔壁叫我不要再唱了。快說！|Next door asked me to stop. Go on!
@mizan
g|idle|我把他變的東西，全部畫在同一個輪廓裡面。|I drew everything he turned into, all inside one outline.
g|happy|是她手臂的形狀。說吧。|It's the shape of her arms. Go on.
@chandani
g|happy|我練習過了！我抱著小黑，牠一直掙扎，我都沒有放！|I've been practising! I held on to Blackie, and he struggled and struggled, and I didn't let go!
g|nervous|後來牠生氣了。快說！|Then he got cross. Go on!
@shirin
g|lovestruck|我連作夢都在十字路口等！|I've been waiting at crossroads in my dreams!
g|angry|結果等到我們主管！快說，我要洗眼睛！|And who turns up? My boss! Go on, I need to get him out of my head!

# 1
s|forest
a|idle|有一片樹林，大人都叫女孩子不要去。他們說林子裡有個譚林。|There was a wood, and all the girls were told to keep away. Tam Lin was in there, people said.
a|idle|女孩珍妮特偏要去。那片樹林，是父親送給她的。|A girl called Janet went anyway. Her father had given her that wood.
a|idle|她穿著綠裙子，在井邊摘了兩朵玫瑰。|She put on a green skirt, and by the well she picked two roses.
a|surprised|忽然有人說：「你為什麼摘我的花？」是一個年輕人。|"Why are you picking my flowers?" somebody said. It was a young man.
a|idle|她說：「這是我的樹林，我摘花不用問你。」|"It's my wood," she said. "I needn't ask you."
a|happy|他愣了一下，笑了。後來她又去了好多次。|He was taken aback, and then he laughed. After that, she went back again and again.
@nadir
g|surprised|她穿綠色去樹林！那不就看不到了！|She wore green, in a wood! Then you wouldn't be able to see her!
g|idle|他還是看到了。他的眼睛很好。|But he saw her. He's got good eyes.
@ahd
g|happy|「不用問你。」說得好。|"I needn't ask you." Well said.
g|idle|自己的東西，就是不用問。|If it's yours, you don't have to.
@vellamo
g|happy|第一次見面就吵架！這種開場最好看！|They quarrel the minute they meet! That's the best way to start!
g|happy|而且兩個人都說是自己的！地契拿出來啊！|And they both say it's theirs! Come on, show us the deeds!
@mizan
g|happy|綠色的裙子，綠色的樹林。只有玫瑰看得到。|A green skirt, in a green wood. The roses are all you can see.
g|idle|兩朵。剛好一人一朵。|Two of them. One each. Just right.
@chandani
g|happy|他笑了！會笑的就不是壞人！|He laughed! If they laugh, they aren't bad people!
g|idle|他自己一個人在樹林裡，都吃什麼？|What does he eat, all alone in the wood?
@shirin
g|lovestruck|又去了好多次！好多次！|She went back again and again! Again and again!
g|happy|第一次是摘花，第二次就不是了！我懂！|The first time, it was for flowers! The second time, it wasn't! I know how it is!

# 2
s|forest-dusk|wind
a|idle|有一天，珍妮特問他：「你是人，還是仙人？」|"Are you a man, or one of the fairies?" Janet asked him one day.
a|idle|譚林說：「我是人。我爺爺是這附近的領主。」|"I'm a man," said Tam Lin. "My grandfather's a lord, not far from here."
a|idle|他說：「有一天好冷，我打獵回來，從馬上摔了下去。」|"One bitter day I was riding home from the hunt," he said, "and I fell from my horse."
a|idle|他又說：「仙后剛好經過，把我帶走了。」|"The fairy queen was passing," he went on, "and she took me."
a|idle|她把他帶進一座綠色的山。裡面沒有冬天，也沒有人會老。|She carried him off into a green hill. There's no winter there, and nobody grows old.
a|sad|他說是被抓走的。我總會想，那天如果沒有人經過，他會怎麼樣。|He says she caught him. I always wonder what would've happened if nobody had come by that day.
@nadir
g|idle|好冷的天氣，從馬上摔下來，躺在地上。|It's bitterly cold, and he's fallen off his horse, and he's lying on the ground.
g|surprised|……那很危險！仙后是第一個發現他的人！|…That's really dangerous! She's the one who found him!
@ahd
g|headache|救了他，可是不讓他走。|She saved him. But she won't let him go.
a|idle|你覺得這樣叫什麼？|What would you call that?
g|headache|……我還沒有想到那個字。|…I haven't found the word yet.
@vellamo
g|happy|沒有冬天，不會老，還有人養！哪裡不好了！|No winter, no getting old, and all your meals found! What's wrong with that?!
g|sad|……啊。沒有冬天，就等不到春天。我收回。|…Oh. If there's no winter, spring never comes. I take it back.
@mizan
g|happy|綠色的山，裡面是空的。像一個倒過來的碗。|A green hill, and it's hollow. Like a bowl turned upside down.
g|idle|碗倒過來，東西就出不去了。|If you turn a bowl over, nothing inside can get out.
@chandani
g|surprised|馬呢？！他摔下來，馬跑去哪裡了？！|What about the horse?! He fell off, so where did it go?!
a|idle|歌裡沒有唱。|The song doesn't say.
g|idle|牠應該自己回家了。馬都認得路。……家裡的人一定嚇死了。|I think it went home by itself. Horses know the way. …They must have been so frightened, when it turned up.
@shirin
g|surprised|仙后親自把他帶回家？！|The queen took him home with her?! In person?!
g|idle|……她是不是喜歡他？你剛剛沒有說。|…Does she like him? You didn't say.
a|nervous|歌裡也沒有說。|The song doesn't, either.

# 3
s|forest-dusk|wind
a|sad|譚林說：「仙人每過七年，要交一個人給地獄。」|"Every seven years," said Tam Lin, "the fairies have to give someone to hell."
a|nervous|他又說：「今年是第七年。我怕他們會選我。」|"This is the seventh year," he said. "I'm afraid it'll be me."
a|surprised|珍妮特問：「要怎麼救你？」|"How can I save you?" asked Janet.
a|idle|他說：「今天半夜，仙人會騎馬經過十字路口。」|"At midnight tonight," he said, "the fairies will ride past the crossroads."
a|idle|他說：「黑馬過去，別動。棕馬過去，別動。騎白馬的是我。」|"Let the black horses go by," he said. "Let the brown ones go by. I'll be on the white one."
a|idle|他又說：「把我拉下來，抱住我。他們會把我變成可怕的東西。」|"Pull me down, and hold me," he added. "They'll turn me into terrible things."
a|idle|他最後說：「你抱緊我，我不會傷到你。」|"Hold on tight," he said, "and I won't hurt you."
a|sad|歌裡只有他說怕。騎黑馬和棕馬的人怕不怕，沒有人唱。|He's the only one who says he's afraid. Nobody sings about whether the ones on the other horses are.
@nadir
g|idle|他只說「怕」。沒有說仙后選了他。|He only says he's afraid. He doesn't say the queen's chosen him.
g|surprised|他有去問嗎？！|Did he ask?!
a|surprised|……歌裡沒有。|…Not in the song.
@ahd
g|angry|每七年交一個人。誰定的？|Someone, every seven years. Who decided that?
a|idle|地獄定的吧。|Hell did, I suppose.
g|idle|那應該去找他們談。不是一直交。|Then someone ought to go and talk to them. You can't just keep on paying.
@vellamo
g|happy|先黑馬，再棕馬，最後白馬！顏色一個比一個亮！會安排！|First the black, then the brown, and then the white! Lighter each time! That's good staging!
g|nervous|不過「可怕的東西」是什麼？你先跟我說有幾種。|But what sort of "terrible things"? Tell me how many, at least.
@mizan
g|idle|他把自己要變的形狀，先跟她說了。|He's telling her beforehand about the shapes he'll be.
g|happy|這樣她抱的時候，就知道裡面是誰。|So when she's holding him, she'll know who's inside.
@chandani
g|nervous|地、地獄？！交、交一個人？！|H-hell?! They g-give them a person?!
g|angry|不可以！誰都不可以！交東西就好了嘛！交蘿蔔！|They can't! Not anybody! Why not give them something else?! Give them turnips!
@shirin
g|happy|「騎白馬的是我」！這句我可以聽十次！|"I'll be on the white one"! I could listen to that ten times!
g|nervous|……等一下，他是說今天半夜？！她都不用準備嗎？！|…Hang on, he means tonight?! Doesn't she get any time to get ready?!

# 4
s|caravan-road-dusk|wind
a|idle|那天晚上好黑。珍妮特披著綠色的斗篷，躲在十字路口。|It was very dark that night. Janet hid at the crossroads, in her green cloak.
a|nervous|我沒見過仙人的隊伍。我都想成半夜的商隊，只是鈴鐺比較小。|I've never seen the fairies ride. I think of a caravan at night, only with smaller bells.
a|idle|到了半夜，她聽見馬具在響。|At midnight she heard harness ringing.
a|idle|黑馬走過去了。棕馬走過去了。她都沒有動。|The black horses went by. The brown horses went by. She didn't move.
a|surprised|白馬來了。她衝出去，把騎馬的人拉了下來。|Then came the white one. She ran out, and pulled the rider down.
a|idle|隊伍裡有人大喊：「譚林被搶走了！」|"Tam Lin's been taken!" somebody shouted.
@nadir
g|surprised|那麼黑，她怎麼看得出是棕馬還是黑馬？！|It's so dark! How can she tell brown from black?!
g|happy|聽聲音！她蹲在地上，一匹一匹數的！|By the sound! She was crouching down, and counting them one by one!
@ahd
g|idle|前面兩次都不動，比衝出去難。|Keeping still for the first two is harder than running out.
a|surprised|為什麼？|Why's that?
g|idle|每一匹都有可能是。她要相信他說的。|It might be any of them. She has to trust what he told her.
@vellamo
g|nervous|我不敢呼吸了。|I'm holding my breath.
g|nervous|你剛剛故意停下來！就在白馬來之前！|You did that pause on purpose! Just before the white horse!
@mizan
g|idle|四條路，中間一個點。她蹲在點上。|Four roads, and a dot in the middle. She's crouching on the dot.
g|happy|隊伍是一條線。她把線上的一個點拿走了。|They're riding in a line. And she takes one dot out of it.
@chandani
g|happy|半夜的商隊！我走過！鈴鐺聲音會先到，人才到！|A caravan at night! I've been on one! You hear the bells first, and then the people come!
g|surprised|白馬有沒有嚇到？！背上的人突然不見了！|Did the white horse get a fright?! There was somebody on its back, and then there wasn't!
@shirin
g|lovestruck|她把他從馬上拉下來！她拉他耶！|She pulled him off his horse! She did!
g|happy|我看過那麼多故事，都是男生來搶人！這次換了！|In all the stories I've read, it's the man who does the snatching! Not this time!

# 5
s|caravan-road-dusk|wind
a|idle|珍妮特抱住他，坐在地上。他開始變了。|Janet sat on the ground, with her arms round him. And he began to change.
a|nervous|他變成一條蛇，在她手裡扭來扭去。她沒有放。|He turned into a snake, twisting in her hands. She didn't let go.
a|nervous|他變成一隻熊，又變成一頭獅子。她閉上眼睛，抱得更緊。|He turned into a bear, and then a lion. She shut her eyes, and held him tighter.
a|surprised|最後，他變成一塊燒紅的鐵。|And last of all he turned into red-hot iron.
a|idle|她抱著鐵，跳進旁邊的井裡。水整個冒起了煙。|She took the iron in her arms, and jumped into the well. The water went up in steam.
b|off
a|happy|水裡站著一個人，是譚林。她用綠斗篷把他包起來。|There was a man standing in the water, and it was Tam Lin. She wrapped him in her green cloak.
a|sad|如果是我寫，會寫她的手。大家只顧著說他變了什麼。|If I were writing it, I'd write about her hands. Everyone's so busy with what he turned into.
@nadir
g|nervous|燒紅的鐵！馬上放進水裡是對的！不要抹油！|Red-hot iron! Straight into the water, that's right! Don't put oil on it!
g|sad|……她的手一定還是很痛。|…I bet her hands still hurt.
@ahd
g|idle|我會抱。|I'd hold on.
a|surprised|你怎麼那麼快就決定了？|You decided that very quickly.
g|idle|他先說過，不會傷到她。知道是誰，就抱。|He told her he wouldn't hurt her. If I know who it is, I hold on.
@vellamo
g|happy|跳進井裡！！我以為她會放手！結果她帶著一起跳！|She jumped into the well!! I thought she'd let go! And she took it in with her!
g|happy|滿分！現在就滿分！後面怎麼樣我都不管！|Full marks! Full marks right now! I don't care what happens next!
@mizan
g|happy|蛇是長的。熊是圓的。獅子有邊邊。鐵是直的。|A snake's long. A bear's round. A lion's got edges. Iron's straight.
g|idle|她的手臂，四種都抱得住。那是一個很大的形狀。|Her arms can hold all four. That's a very big shape.
@chandani
g|surprised|熊！獅子！那不是跟抱很大的貓一樣嗎！|A bear! A lion! Isn't that just like hugging a very big cat?!
a|happy|……是會咬人的貓。|…One that bites.
g|idle|生病的驢子也會亂踢。你抱著牠，牠就知道你沒有要走。|Sick donkeys kick out, too. If you hold on to them, they know you're not leaving.
@shirin
g|sad|（一句話都沒有說，把墊子抱得好緊）|(not saying a word, and squeezing the cushion)
a|nervous|Shirin？|Shirin?
g|sad|……等一下。我現在也不能放手。|…Wait. I can't let go just yet, either.

# fork
a|idle|唱歌的人，到這裡都會停一下。因為仙后要說話了。|This is where the singers stop for breath. The fairy queen's about to speak.
a|idle|她說什麼，每個地方唱的都不一樣。|What she says depends on where you hear it.
a|nervous|還有一種，她沒有說話，是我自己寫的。你想聽哪一種？|And in one of them she doesn't speak. I wrote that one myself. Which would you like?

# end hold-fast
s|caravan-road-dusk|wind
a|idle|仙后氣壞了。她說：「她搶走了我最好的騎士！」|The fairy queen was furious. "She's taken the best of all my knights!" she said.
a|idle|她詛咒珍妮特，說她會變醜，會死得很難看。|She put a curse on Janet, and wished her an ugly face and an ugly death.
a|nervous|她又對譚林說：「早知道這樣，我會把你的眼睛換成木頭。」|"If I'd known," she told Tam Lin, "I'd have given you eyes of wood."
a|nervous|有的歌裡還多一句：「再把你的心，換成石頭。」|In some versions there's one thing more. "And a heart of stone," she says.
a|idle|說完，她就帶著隊伍走了。歌到這裡就結束了。|And with that, she and her riders were gone. That's the end of the song.
s|forest
a|happy|譚林和珍妮特一起走回家。天剛剛亮。|Tam Lin and Janet walked home together. It was just getting light.
@after
a|idle|最後一句話是仙后說的。沒有人回答她。|The queen has the last word. Nobody answers her.
a|sad|木頭的眼睛，看不見別人。石頭的心，不會想走。|Eyes of wood can't see anyone else. A heart of stone doesn't want to leave.
a|sad|她罵得好凶。可是我聽起來，她是在說她捨不得。|She's so harsh about it. But what I hear is that she can't bear to lose him.
@nadir
g|idle|木頭的眼睛不好。會長蟲。|Wooden eyes are no good. They get woodworm.
a|happy|她應該不是認真的。|I don't think she really meant it.
g|surprised|不是認真的？！那為什麼要說？！|She didn't mean it?! Then why say it?!
a|idle|難過的時候，有的人會說很凶的話。|When some people are sad, they say something fierce.
g|idle|……像我說「我才不要你陪」的時候。|…Like when I say, "I don't want you to come with me."
a|surprised|原來那句是這個意思。|So that's what it means.
g|nervous|我、我是在說仙后！|I-I'm talking about the queen!
@ahd
g|headache|她把他救起來，又說要拿走他的眼睛。|She rescued him, and now she says she'd have taken his eyes.
a|sad|嗯。|Mm.
g|idle|喜歡一個人，不可以拿走他看別人的眼睛。|If you're fond of someone, you can't take away the eyes they look at other people with.
g|angry|那樣他就不是他了。留下來也沒有用。|Then he wouldn't be him any more. There'd be no use keeping him.
a|idle|可是她只是嘴巴說，沒有真的做。|She only said it, though. She didn't do it.
g|idle|……嗯。隊伍那麼多人，她要搶，搶得回來。|…Mm. With all those riders, she could have taken him back.
g|happy|她沒有。這個我記下來。|And she didn't. I'll remember that.
@vellamo
g|happy|反派最後一句話！而且說完就走！帥！|The villain gets the last line! And then she just leaves! What style!
a|idle|你覺得她是反派？|You think she's the villain?
g|idle|歌是贏的人唱的嘛。贏的人都會把對方唱得凶一點。|Well, it's the winners who sing the song. And they always make the other side sound worse.
a|happy|如果是仙后來唱呢？|What if the queen were singing it?
g|happy|那就變成：「我撿到一個快凍死的人，養了七年，他跟別人跑了！」|Then it'd go, "I found him freezing, and fed him for seven years, and he ran off with somebody else!"
g|sad|……這首也會紅。|…That'd be a hit, too.
@mizan
g|idle|木頭和石頭，都是不會動的東西。|Wood and stone. Neither of them moves.
a|idle|嗯。|Mm.
g|idle|他剛剛一直在動。蛇，熊，獅子，鐵。|He was moving, all that time. Snake, bear, lion, iron.
g|sad|仙后想要他停下來。珍妮特讓他變，再等他變回來。|The queen wants him to stay still. Janet lets him change, and waits for him to change back.
a|surprised|……你說得比歌還清楚。|…You put it better than the song does.
g|happy|因為我有畫。|That's because I drew it.
@chandani
g|happy|贏了！回家了！太好了！|She won! They went home! Hooray!
g|angry|可是仙后怎麼可以罵人醜！珍妮特的手還在痛耶！|But the queen can't go round calling people ugly! Janet's hands are still hurting!
a|idle|仙后也很難過。|The queen's sad, too.
g|idle|難過要說「我好難過」啊。說別人醜，別人怎麼會知道？|Then she should say, "I'm sad." If she says someone's ugly, how's anybody supposed to know?
a|surprised|……嗯。|…Mm.
g|happy|叫她跟我說！我教她！先吸一口氣，再說！|Tell her to come and see me! I'll teach her! You take a deep breath first, and then you say it!
@shirin
g|lovestruck|天剛剛亮，兩個人一起走回家……啊——|It's just getting light, and they walk home together… Aah…
a|happy|你可以放開墊子了。|You can let go of the cushion now.
g|happy|不要！我還要抱一下！|No! I'm not done with it!
g|idle|不過仙后那句「早知道」，我聽了有點難過。|That "if I'd known" of hers made me a bit sad, though.
a|sad|為什麼？|Why?
g|sad|會說早知道的人，都是沒有發現的人。她今天晚上才知道自己喜歡他。|People who say that are the ones who never noticed. She didn't know she loved him till tonight.

# end wages
s|caravan-road-dusk|wind
a|idle|有個地方的人這樣唱。仙后沒有罵人，她喊的是「等一下」。|There's a place where they sing it differently. The queen doesn't curse anyone. "Wait," she calls.
a|idle|她說：「譚林，先別走。我把你的工錢算給你。」|"Don't go yet, Tam Lin," she says. "Let me pay you your wages."
a|idle|有人替他回答：「他父親有田有地，不缺你的錢。」|"His father has land enough," somebody answers for him. "He doesn't need money from you."
a|sad|仙后就把手收回去了。|So the queen drew back her hand.
a|sad|她說：「早知道你今天早上就要走，我會把你的心換成石頭。」|"If I'd known this morning that you'd leave," she said, "I'd have given you a heart of stone."
a|sad|這一句是我自己加的：那袋錢，她早就準備好了。|This line I added myself: she'd had the money ready for some time.
a|idle|隊伍走了。十字路口什麼都沒有留下。|The riders went on. There was nothing left at the crossroads.
@after
a|idle|這種唱法好少見。我第一次看到的時候，看了三次。|It's rarely sung this way. When I first came across it, I read it three times.
a|sad|七年的工錢，她記得。沒有人叫她記。|Seven years' wages, and she'd kept count. Nobody told her to.
a|sad|譚林站在旁邊，沒有說話。我一直想知道他在想什麼。|Tam Lin stood there, and said nothing. I've always wondered what he was thinking.
@nadir
g|surprised|工錢？！所以他在那邊有工作？！|Wages?! So he had a job there?!
a|idle|當騎士吧。|I suppose he was a knight.
g|idle|那七年要怎麼算？山裡面沒有冬天。沒有冬天，就不知道過了幾年。|But how do you count seven years? There's no winter in the hill, so you can't tell how long it's been.
a|surprised|……真的耶。|…That's true.
g|idle|所以她是特別去數的。她一定有做記號。|So she must have gone out of her way to count. She'd have had to make marks.
g|sad|一年一條。畫了七條。|One for every year. Seven of them.
@ahd
g|idle|他應該收。|He should have taken it.
a|idle|為什麼？他們不缺錢。|Why? They don't need the money.
g|idle|不是缺不缺。做了七年，她要算清楚。收了，兩邊就都不欠。|That's not the point. He did seven years, and she wants to settle it. If he takes it, they're even.
g|headache|不收，她就一直欠著。她不喜歡欠。|If he doesn't, she'll owe him for ever. She doesn't like owing.
a|surprised|你好像很懂她。|You seem to understand her.
g|nervous|……我也不喜歡欠。|…I don't like owing, either.
@vellamo
g|surprised|就一句「我算工錢給你」！整個人就不一樣了！|One line! "Let me pay you your wages"! And she's a different person!
a|happy|你前面說滿分了。|You've given it full marks already.
g|happy|再加十分！加給仙后！|Ten more! For the queen!
g|idle|我帶過一個學徒，走的那天，我也是在那邊一直算錢給他。|I had an apprentice once. The day he left, I just went on and on counting out his pay.
a|idle|算錯了嗎？|Did you get it wrong?
g|sad|沒有。算完，他就要走了嘛。|No. But once I'd finished, he'd be off, wouldn't he?
@mizan
g|idle|她的手伸出來，又收回去。|She holds out her hand, and then takes it back.
a|sad|嗯。|Mm.
g|idle|中間有一袋錢的形狀。沒有人拿。|In between, there's the shape of a bag of money. Nobody takes it.
g|sad|（把手伸出來，看著自己的手心）|(holding out a hand, and looking at the palm)
a|surprised|……你要什麼？|…What would you like?
g|happy|放一顆棗子就好。空的不好看。|A date will do. It doesn't look right empty.
@chandani
g|sad|仙后好可憐喔……人家要給他錢，還被說不要。|Poor queen… She wants to give him something, and they say they don't want it.
a|sad|嗯。|Mm.
g|happy|他可以說謝謝啊！不拿錢，也可以說謝謝！|He could say thank you! Even if he doesn't take the money, he can still say it!
g|idle|他摔下來的時候，是她撿到他的耶。|She's the one who picked him up when he fell off his horse, you know.
a|surprised|……對。他也忘了。|…Yes. He'd forgotten that, too.
g|happy|那叫他寫信！放在十字路口！隊伍七年後會經過！|He can write to her, then! And leave it at the crossroads! They'll come by again in seven years!
@shirin
g|surprised|仙后會算工錢？！七年份？！沒有拖欠？！|The queen pays wages?! Seven years' worth?! Nothing owing?!
g|happy|我要去那座山上班！|I want to work in that hill!
a|nervous|每七年要交一個人喔。|They send someone to hell every seven years, you know.
g|nervous|……我再考慮一下。|…I'll have to think about it.
g|idle|不過走的那天，主管追出來說「等一下」……我會哭。|But if I was leaving, and my boss ran out after me and said "wait"… I'd cry.
a|happy|他會嗎？|Would he?
g|angry|他只會追出來叫我還鑰匙！|He'd only want his keys back!

# end that-year
s|caravan-road-dusk|wind
a|idle|這一段是我自己寫的。仙后沒有追，也沒有罵人。|I wrote this one myself. The queen didn't go after them, and she didn't curse anyone.
a|sad|譚林走了，可是地獄還在等。天亮以前，還少一個人。|Tam Lin was gone, but hell was still waiting. It was nearly dawn, and they were one short.
a|idle|她拿出名單，一個一個看。每一個名字，都是她撿回來的。|She took out her list, and went down it name by name. Every one was somebody she'd picked up.
a|sad|有人摔下馬，有人在雪地裡迷路，有人掉進井裡，沒有人來找。|One had fallen from a horse. One was lost in the snow. One had gone down a well, and nobody had come to look.
a|sad|她把名單摺好，收起來，騎上那匹空著的白馬。|She folded up the list, and put it away. Then she got up on the white horse, now that it had no rider.
a|surprised|隊伍問她：「誰去？」她說：「我去跟他們說。」|"Who's going?" asked the riders. "I'll go and talk to them," she said.
a|idle|七年後，隊伍又走過十字路口。最前面那匹白馬上，沒有人。|Seven years later the fairies rode past the crossroads again. In front was the white horse, with nobody on it.
a|idle|可是後面的人，一個也沒有少。|But of all those behind it, not one was missing.
@after
a|nervous|歌裡從來沒有說仙后選了譚林。那只是他怕。|The song never says the queen had chosen Tam Lin. He was only afraid of it.
a|sad|所以我想，她本來打算交誰？也許她每七年都這樣，坐著看名單。|So I wondered who she was going to send. Perhaps she did this every seven years, and sat there with her list.
a|idle|她後來有沒有說贏，我沒有寫。我只知道，沒有人再被交出去。|I haven't written whether she won. All I know is that nobody else was sent.
@nadir
g|surprised|騎黑馬跟棕馬的人，全部都是撿來的？！|The people on the black horses and the brown horses, she'd found them all?!
a|idle|我是這樣想的。|That's what I thought.
g|happy|那座山是醫院！沒有冬天，也不會老，摔壞的人去那裡最好！|Then that hill's a hospital! No winter, and nobody gets old! It's the best place if you've had a fall!
a|surprised|……我都沒有想到。|…That never occurred to me.
g|idle|白馬空著，還是走在最前面。沒有人去騎它。|The white horse is empty, and it still goes in front. Nobody else rides it.
g|sad|……他們在幫她留位子。|…They're keeping her place.
@ahd
g|idle|我前面說過應該去找他們談。|I said someone ought to go and talk to them.
a|happy|嗯。我聽到的時候，嚇了一跳。|Mm. It gave me a start when you did.
g|idle|她自己去。沒有叫別人。|She went herself. She didn't send anyone.
g|headache|可是她去以前，應該跟隊伍說清楚。她只說了一句。|But she should have explained, before she went. She only said one thing.
a|sad|她怕說多了，他們不讓她去。|She was afraid that if she said more, they wouldn't let her go.
g|sad|……那更應該說。|…Then she should have said it all the more.
g|idle|如果是你，要說。我會不讓你去。可是要說。|If it's you, say it. I won't let you go. But say it.
@vellamo
g|sad|……你寫這種的時候，可不可以先通知我。|…When you're going to do one like that, could you warn me?
a|nervous|我說了，是我自己寫的。|I did say I'd written it.
g|sad|那不算通知！那是陷阱！|That isn't a warning! That's a trap!
g|idle|「我去跟他們說。」沒有拔劍，也沒有哭。就是去說。|"I'll go and talk to them." She doesn't draw a sword, and she doesn't cry. She just goes to talk.
a|surprised|……|…
g|happy|這個人我認識。她現在正在幫我倒茶。|I know somebody like that. She's pouring my tea.
@mizan
g|idle|隊伍本來是一條線。前面少了一個點。|The riders were a line. Now there's a dot missing at the front.
a|sad|嗯。|Mm.
g|happy|可是線沒有斷。後面的都跟著那個空的地方走。|But the line hasn't broken. They're all following the empty place.
a|surprised|跟著空的地方？|Following the empty place?
g|idle|嗯。她在的時候是那個形狀。不在的時候，也是。|Mm. That was her shape when she was there. It's still her shape now.
g|happy|所以畫得出來。|So I can draw it.
@chandani
g|sad|（吸鼻子）仙后去了，會不會回來？|(sniffing) Is she going to come back?
a|sad|我沒有寫。|I haven't written it.
g|angry|會回來！她一定會回來！白馬都還在等她！|She is! She's got to! The white horse is still waiting for her!
a|idle|你怎麼知道牠在等？|How do you know it's waiting?
g|idle|如果不等了，牠就會讓別人騎啊。馬都是這樣。|If it wasn't, it'd let somebody else ride it. That's what horses are like.
a|surprised|……我寫的時候，沒有想到這個。|…I didn't think of that when I wrote it.
g|happy|那你現在知道了！她會回來的！|Well, now you know! She's coming back!
@shirin
g|sad|不行，我要換一個墊子。這個濕了。|I'm sorry, I need another cushion. This one's wet.
a|nervous|（遞墊子）|(handing her one)
g|sad|譚林知道嗎？他以為她要交他耶。他還跟珍妮特說他怕。|Does Tam Lin know? He thought she was going to send him. He told Janet he was afraid.
a|sad|他不知道。歌裡的人都以為她是壞人。|He doesn't. Everyone in the song thinks she's wicked.
g|angry|去跟他說啊！七年後他們經過，叫他自己去看那匹馬！|Then somebody tell him! In seven years, when they come by, make him go and look at that horse!
a|surprised|……他也許真的有去。|…Perhaps he did go.
g|lovestruck|有！一定有！你把它寫進去！就在十字路口！|He did! He must have! Put it in! Right there at the crossroads!
`
});
