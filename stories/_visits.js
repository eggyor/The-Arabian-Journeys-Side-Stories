/* 進門寒暄、道別、等客人時 Ariadne 的獨白和小動作。和故事無關,所有故事共用。
   格式和故事一樣:誰|表情|中文|English
   # hello 1～5 → 每次隨機播一組,不會和上一次重複。要多寫就加 # hello 6,以此類推。
   # bye 1～5   → 道別,一樣隨機。
   # wait       → 等客人時隨機輪播。整句放在括號裡的是小動作,嘴巴不會動。 */
TEA.visits = `
# hello 1
@nadir
g|happy|姊，我走了一千零九步。比上次少十一步。|Sis, it took me a thousand and nine steps. Eleven fewer than last time.
a|happy|抄近路了？|Did you take a shortcut?
g|nervous|……腿變長了。應該。|…My legs got longer. I think.
a|idle|進來坐。茶剛好。|Come and sit. The tea's just ready.
@ahd
g|idle|（把杏仁放在桌上）順路買的。|(Setting almonds on the table) They were on the way.
a|happy|賣杏仁的在城的另一邊。|The almond seller is across town.
g|nervous|……我走的那條路，順路。|…On the way I took, it was on the way.
@vellamo
g|happy|我來了！今天的點心是什麼？|I'm here! What are the sweets today?
a|idle|你應該先說你好。|You're supposed to say hello first.
g|happy|你好！今天的點心是什麼？|Hello! What are the sweets today?
@mizan
g|idle|門開了四十五度。剛好可以進來。|The door is open forty-five degrees. Just enough to come in.
a|happy|我特地留的。|I left it that way for you.
g|happy|嗯。我看出來了。|Mm. I noticed.
@chandani
g|nervous|姊、姊姊，我可以進來嗎？腳有擦乾淨。|A-Ariadne, can I come in? I wiped my feet.
a|happy|當然。阿芒呢？|Of course. Where's Amang?
g|sad|在外面。牠也擦了腳，可是門太小。|Outside. He wiped his too, but the door's too small.
a|idle|那我們說大聲一點，讓牠聽見。|Then we'll speak up so he can hear.
@shirin
g|happy|下班了下班了！今天誰都不准跟我提利息！|Work's over, work's over! Nobody say the word interest to me!
a|idle|我沒有要提。|I wasn't going to.
g|surprised|你剛剛差一點。我看得出來。|You nearly did just now. I can tell.

# hello 2
@nadir
g|idle|姊，你的燈油又少了。|Sis, your lamp oil's gone down again.
a|nervous|昨天寫得晚了一點。|I wrote a little late last night.
g|idle|少了三指。那是「很晚」。|Down three fingers. That's very late.
a|happy|……今天早點睡。先喝茶。|…I'll sleep early tonight. Tea first.
@ahd
g|idle|窗戶的插銷鬆了。我修好了。|The window latch was loose. I fixed it.
a|surprised|你還沒進門就修好了？|Before you even came in?
g|nervous|在外面等的時候，手閒著。|My hands were idle while I waited outside.
@vellamo
g|happy|不要動，這個光線好漂亮！……拍好了。|Don't move, the light's gorgeous! …Got it.
a|nervous|我還拿著抹布。|I'm still holding the dishcloth.
g|happy|對啊，很有生活感。這叫質地。|Exactly, it feels lived-in. That's called texture.
@mizan
g|idle|你的書架，今天是照高低排的。|Your shelf is arranged by height today.
a|happy|昨天是照顏色。你喜歡哪一種？|Yesterday it was by colour. Which do you prefer?
g|idle|今天的。像一座山。|Today's. It looks like a mountain.
@chandani
g|happy|我帶了蘿蔔！人也可以吃的那種！|I brought radishes! The kind people can eat too!
a|happy|謝謝。切成圓片，配茶吃。|Thank you. I'll slice them into rounds, to go with the tea.
g|laughing|哇嘎嘎！驢子的點心變成人的點心了！|Wakakaka! Donkey snacks turned into people snacks!
@shirin
g|sad|你看我的手。今天蓋了兩百個章。|Look at my hands. I stamped two hundred papers today.
a|idle|有一個蓋在手背上。|There's one on the back of your hand.
g|surprised|啊！難怪大家一直看我。|Ah! No wonder everyone kept staring.
a|happy|「已核准」。很適合你。|"Approved." It suits you.

# hello 3
@nadir
g|nervous|（往窗外看了一眼）今天有雲，看不到星星。|(Glancing out the window) It's cloudy. No stars tonight.
a|idle|所以你來了。|So you came here.
g|nervous|……不是只有看不到的時候才來。|…I don't only come when I can't see them.
a|happy|我知道。坐吧。|I know. Sit down.
@ahd
g|idle|街口的狗，今天沒有對我叫。|The dog on the corner didn't bark at me today.
a|happy|牠認得你了。|It knows you now.
g|happy|……嗯。大概是杏仁的關係。|…Mm. It's probably the almonds.
@vellamo
g|idle|會長問我去哪裡，我說去考察市場。|The guildmaster asked where I was going. I said market research.
a|idle|這裡沒有市場。|There's no market here.
g|happy|有茶，有點心，有故事。供給很穩定嘛！|There's tea, sweets and stories. A very steady supply!
@mizan
g|nervous|（往後讓了半步）剛剛門口有很多人。|(Stepping half a pace back) There were many people by your door just now.
a|idle|現在沒有了。慢慢來。|They're gone now. Take your time.
g|happy|嗯。這裡的人數，剛好。|Mm. The number of people in here is just right.
@chandani
g|happy|姊姊，你看！我今天的頭巾沒有歪！|Ariadne, look! My headscarf isn't crooked today!
a|happy|很整齊。誰幫你綁的？|Very neat. Who tied it for you?
g|nervous|我自己！綁了八次……所以遲到了。|Me! It took eight tries… so I'm late.
@shirin
g|lovestruck|你猜我剛剛在路口遇到誰！|Guess who I just saw at the corner!
a|idle|很帥的人。|Someone handsome.
g|surprised|你怎麼知道？！|How did you know?!
a|happy|你的頭巾重新整理過了。|You've straightened your headscarf.

# hello 4
@nadir
g|happy|姊，我今天跟賣餅的人說話了。|Sis, I talked to the bread seller today.
a|surprised|說了什麼？|What did you say?
g|nervous|「一塊。」|"One."
a|happy|說得很清楚。|Very clearly put.
@ahd
g|idle|你的屋頂有一塊瓦鬆了。|One of your roof tiles is loose.
a|idle|它一直都是鬆的。|It's always been loose.
g|idle|我下次帶工具來。|I'll bring tools next time.
a|happy|你上次也是這樣說。|That's what you said last time.
@vellamo
g|nervous|你有沒有看到我的商路簿？|Have you seen my route book?
a|idle|在你手上。|It's in your hand.
g|surprised|……喔！我是在測試你。|…Oh! I was testing you.
a|happy|那我通過了。|Then I passed.
@mizan
g|idle|我走過來的時候，有一片葉子一直跟著我。|A leaf followed me the whole way here.
a|idle|現在呢？|Where is it now?
g|happy|在我的頭巾上。停在正中間。|On my headscarf. Right in the centre.
a|happy|那請它一起坐。|Then ask it to sit down, too.
@chandani
g|nervous|剛剛路上有一隻鵝，一直看我。|There was a goose on the road, and it kept looking at me.
a|surprised|牠追你了嗎？|Did it chase you?
g|happy|沒有！我瞪回去了！用傭兵的眼神！|No! I glared back! With my mercenary stare!
a|happy|很厲害。先喝茶。|Well done. Have some tea.
@shirin
g|happy|我帶了開心果！要分大家吃的！|I brought pistachios! To share!
a|idle|袋子好像空空的。|The bag looks rather empty.
g|nervous|路上有一點遠嘛。|It was a bit of a walk, all right?
a|happy|還剩三顆。我們慢慢吃。|Three left. We'll take our time over them.

# hello 5
@nadir
g|surprised|姊，我在路上看到一顆石頭，扁得很完美。|Sis, I saw a stone on the road. It was perfectly flat.
a|happy|放進口袋了？|Is it in your pocket?
g|nervous|……放了四顆。|…Four of them are.
a|idle|難怪你走路有聲音。|No wonder you rattle when you walk.
@ahd
g|nervous|（拍了拍斗篷）風大。我把沙子帶進來了。|(Brushing off her cloak) It's windy. I've brought sand in.
a|idle|沒關係。地毯喜歡沙子。|It's fine. The rug likes sand.
g|idle|地毯不會喜歡沙子。|Rugs don't like sand.
a|happy|那就是我喜歡有人來。|Then I suppose I like having someone come.
@vellamo
g|sad|我今天算錯賬，多給了客人兩個銅幣。|I got my sums wrong today and gave a customer two coppers too many.
a|idle|他還你了嗎？|Did he give them back?
g|happy|還了！他還說我看起來很需要喝茶。|He did! And he said I looked like I needed some tea.
a|happy|他說得對。坐吧。|He was right. Sit down.
@mizan
g|idle|我在門外站了一會兒。|I stood outside your door for a while.
a|surprised|怎麼不敲門？|Why didn't you knock?
g|happy|窗戶的光照在地上，是一個很好的菱形。|The light from your window made a very good diamond on the ground.
a|happy|看完了就好。進來吧。|As long as you've finished looking. Come in.
@chandani
g|happy|姊姊！我今天學會吹口哨了！|Ariadne! I learned to whistle today!
a|happy|吹給我聽。|Let me hear it.
g|nervous|（用力吹了一口氣）……阿芒有聽到。|(Blowing very hard) …Amang heard it.
a|idle|那就算數。|Then it counts.
@shirin
g|angry|今天有客人說他的錢不見了，還怪我們！|A customer lost his money today and blamed us for it!
a|nervous|後來呢？|What happened?
g|happy|在他自己的鞋子裡！|It was in his own shoe!
a|happy|辛苦了。先喝一杯。|Poor you. Have a cup first.

# bye 1
@nadir
g|happy|姊，我回去把今天的寫下來。你也早點睡。|Sis, I'll go home and write today down. You sleep early too.
a|happy|路上不要只看天空。|Don't only look at the sky on the way.
@ahd
g|idle|門我會帶上。窗戶也看過了。|I'll close the door. I checked the window too.
a|happy|下次再來。|Come again.
g|nervous|……嗯。順路的話。|…Mm. If it's on the way.
@vellamo
g|happy|這場我給很高分喔！下次續集記得找我！|High marks from me! Call me for the sequel!
a|happy|點心盤空了，我就知道你要走了。|The sweets are gone. I could tell you were leaving.
@mizan
g|idle|時間差不多了。……我說了「差不多」。|It's roughly time. …I said "roughly."
a|happy|進步了。路上小心。|That's progress. Take care.
@chandani
g|happy|我要去講給阿芒聽！牠一定等到睡著了！|I'm going to tell Amang all of it! He must have fallen asleep waiting!
a|happy|難過的地方，說慢一點。|Go slowly over the sad parts.
g|happy|嗯！我會摸著牠的耳朵說。|I will! I'll hold his ears while I tell it.
@shirin
g|sad|明天又要上班了。讓我再喝一口。|Work again tomorrow. Let me have one more sip.
a|happy|帶一塊點心路上吃。|Take a sweet for the road.
g|happy|兩塊。明天那塊也先給我。|Two. Give me tomorrow's now as well.

# bye 2
@nadir
g|nervous|姊，外面有點黑。……我只是說一聲。|Sis, it's a bit dark out. …I'm just mentioning it.
a|happy|燈拿去。明天再還我。|Take the lamp. Bring it back tomorrow.
@ahd
g|idle|故事我記住了。一個字都沒有漏。|I've memorised the story. Not a word missing.
a|happy|那我下次換一個說法。|Then I'll tell it differently next time.
g|happy|……那兩個我都記。|…Then I'll remember both.
@vellamo
g|surprised|啊，天都暗了！會長一定發現了！|Oh, it's dark already! The guildmaster must have noticed!
a|idle|考察得很徹底。|A very thorough bit of research.
g|happy|對，我就這樣寫在報告上！|Right, that's going straight in the report!
@mizan
g|idle|今天的故事，我會畫成一張圖。|I'll draw today's story as a figure.
a|surprised|可以讓我看嗎？|May I see it?
g|happy|可以。等它自己停下來的時候。|Yes. When it stops by itself.
@chandani
g|sad|要走了喔……|I have to go already…
a|happy|故事還有好幾個。不會跑掉。|There are more stories. They won't run away.
g|happy|好！那它們比驢子乖。|Okay! Then they're better behaved than donkeys.
@shirin
g|happy|今天的事，我一個字都不會說出去。|I won't breathe a word of today to anyone.
a|idle|故事可以說出去。|You're allowed to tell people the story.
g|happy|真的？太好了，我明天第一個跟同事講！|Really? Great, my coworkers hear it first thing tomorrow!

# bye 3
@nadir
g|idle|姊，杯底的茶葉像仙后座。我先記下來。|Sis, the tea leaves in my cup look like Cassiopeia. Let me write that down.
a|happy|記完再走，不急。|Finish it before you go. There's no rush.
@ahd
g|idle|杯子洗好了。放在架子上。|The cups are washed. They're on the shelf.
a|surprised|什麼時候洗的？|When did you do that?
g|nervous|你在想事情的時候。|While you were thinking.
@vellamo
g|surprised|我的相機呢？！……喔，在脖子上。|Where's my camera?! …Oh, round my neck.
a|happy|商路簿在手上，錢包在腰上。|Route book in your hand, purse on your belt.
g|happy|那就都到齊了！走囉！|Then we're all here! Off I go!
@mizan
g|idle|茶喝完了，杯底有一個圓。|The tea's finished. There's a circle at the bottom of the cup.
a|happy|那是喝得剛好的意思。|That means you drank just the right amount.
g|happy|嗯。剛好。|Mm. Just right.
@chandani
g|nervous|外、外面是不是有聲音？|Is, is there a noise outside?
a|idle|是阿芒在咬門。|That's Amang chewing the door.
g|surprised|啊！不可以！那個不是蘿蔔！|Ah! No! That's not a radish!
@shirin
g|happy|好，精神都回來了！明天再蓋兩百個章！|Right, I feel alive again! Two hundred more stamps tomorrow!
a|happy|手先休息一晚。|Rest your hands tonight.
g|idle|對。明天的事，明天再煩。|True. Tomorrow's troubles can wait for tomorrow.

# bye 4
@nadir
g|nervous|我可以帶一塊糖走嗎？做實驗用的。|Can I take a sweet with me? For an experiment.
a|happy|你會在路上吃掉。|You'll eat it on the way.
g|nervous|……那也是實驗。|…That's an experiment, too.
@ahd
g|idle|天黑了。門鎖好再睡。|It's dark. Lock the door before you sleep.
a|happy|你到家也要休息。|You get some rest when you're home, too.
g|nervous|……我會。|…I will.
@vellamo
g|happy|今天的照片洗出來，送你一張！|I'll give you a print of today's photo!
a|idle|我有閉眼睛嗎？|Were my eyes closed?
g|nervous|……光線很美。|…The light's lovely.
@mizan
g|idle|我回去的時候，會走另外半圈。|I'll walk the other half going home.
a|surprised|另外半圈？|The other half?
g|happy|來的時候走了一半。合起來是一個圓。|I walked one half coming here. Together they make a circle.
@chandani
g|happy|姊姊，我檢查過了，桌子底下沒有壞人！|Ariadne, I checked. There are no bad guys under the table!
a|happy|謝謝。這樣我就放心了。|Thank you. I feel much safer.
g|laughing|哇嘎嘎！有事就大聲叫我！|Wakakaka! Just shout if you need me!
@shirin
g|lovestruck|我還是繞那條路回去好了……|Maybe I'll take the other road home…
a|idle|那條比較遠。|That one's longer.
g|happy|可是風景比較帥。|But the view's more handsome.

# bye 5
@nadir
g|idle|姊，明天早上有霧。出門要慢一點。|Sis, there'll be fog tomorrow morning. Go slowly when you're out.
a|happy|好。謝謝你告訴我。|I will. Thank you for telling me.
g|happy|……那就好。|…Good, then.
@ahd
g|idle|剩下的杏仁留給你。|The rest of the almonds are for you.
a|happy|你自己不帶一點？|Won't you take some?
g|nervous|我下次來，再吃。|I'll have some next time I come.
@vellamo
g|idle|聽完故事的晚上，回家的路好像比較短。|The road home always seems shorter after a story.
a|happy|那你慢慢走。|Then walk slowly.
g|happy|對，走慢一點才划算！|Right, get my money's worth!
@mizan
g|happy|（往前走了半步）今天也很好。|(Taking half a step forward) Today was good, too.
a|happy|嗯。路上小心。|Mm. Take care on the way.
@chandani
g|nervous|故事裡的人，現在也在睡覺嗎？|Are the people in the story asleep now, too?
a|happy|嗯。說完了，他們就去睡了。|Mm. When the telling's done, they go to bed.
g|happy|那我小聲一點走。|Then I'll leave quietly.
@shirin
g|nervous|糟糕，我忘了今天要寫信回家。|Oh no, I forgot to write home today.
a|idle|就寫你今天聽的故事。|Write down the story you just heard.
g|happy|好主意！不然我媽只會問我錢夠不夠用。|Good idea! Otherwise my mother only asks if I've got enough money.

# wait
a|idle|水快開了。再放一點薄荷。|The water's nearly boiling. A little more mint.
a|idle|（把茶壺的把手轉向右邊，又轉回來）|(She turns the teapot's handle to the right, then turns it back.)
a|idle|這一頁的邊上還有空位。寫什麼好呢。|There's still room in this margin. What shall I put there?
a|happy|點心多擺一塊。Vellamo 來的話會不夠。|One more sweet on the plate. There won't be enough if Vellamo comes.
a|idle|（用筆桿輕輕敲著桌邊，敲了七下）|(She taps the table edge with her pen. Seven times.)
a|idle|同一個故事，換一個人聽，說起來就不一樣。|Tell the same story to someone else, and it comes out different.
a|nervous|墨又沾到袖子了。|Ink on my sleeve again.
a|nervous|（偷偷把沾到墨的袖口摺進去）|(She quietly folds the inky cuff out of sight.)
a|idle|窗外的影子移到桌腳了。還早。|The window's shadow has reached the table leg. It's early yet.
a|sad|有個說書人說到一半就走了。我還在替他想結尾。|A storyteller once left halfway through. I'm still thinking up his ending.
a|happy|有腳步聲。……是門口那隻貓。|Footsteps. …It's the cat by the door.
a|happy|（從窗縫丟出一小塊餅，貓叼走了）|(She drops a bit of bread through the window. The cat makes off with it.)
a|idle|坐墊要排成一圈，還是排成一排？|Should the cushions go in a circle, or a row?
a|idle|（把坐墊拍鬆，退後一步看了看，又挪了一點）|(She plumps a cushion, steps back to look, and nudges it over a little.)
a|sad|故事裡的人從來不說自己餓了。可是走了那麼遠的路。|People in stories never say they're hungry. But they've walked so far.
a|happy|今天的麵包烤得剛好。沾橄欖油就夠了。|The bread came out just right today. Olive oil is all it needs.
a|idle|（數了數盤子裡的點心，再數一次）|(She counts the sweets on the plate, then counts again.)
a|surprised|少了一塊。……是我自己吃的。|One's missing. …I ate it.
a|idle|這支筆很舊了。寫出來的字也跟著舊。|This pen is so old, even the words come out old.
a|idle|（對著燈光檢查一張紙，紙上什麼都還沒有寫）|(She holds a sheet up to the light. There's nothing on it yet.)
a|nervous|剛剛想到一句很好的。……忘了。|I had a very good line just now. …It's gone.
a|happy|（在紙角畫了一頭很小的驢子）|(She draws a very small donkey in the corner of the page.)
a|idle|如果書架會說話，最下面那一排一定最多抱怨。|If the shelves could talk, the bottom row would do the most complaining.
a|idle|（抽出一本書，翻到有摺角的那一頁，讀著讀著坐了下來）|(She pulls out a book, finds the dog-eared page, and sits down without noticing.)
a|idle|沒去過的地方，我都先用去過的地方來想。大概都想錯了。|I picture places I've never been out of places I have. I expect I get them all wrong.
a|happy|想錯也有好處。這樣我就有兩個地方了。|Getting it wrong has its uses. That way I have two places.
a|idle|（吹了吹茶，閉上眼睛喝了第一口）|(She blows on her tea and takes the first sip with her eyes closed.)
a|sad|昨天那個故事裡，船夫後來去哪了？沒有人說。|What became of the ferryman in yesterday's story? Nobody ever said.
a|idle|風把窗戶推開了一點。也算是客人。|The wind's pushed the window open a little. That counts as a guest.
a|idle|（把頭髮攏到耳後，墨點留在臉頰上）|(She tucks her hair behind her ear and leaves a spot of ink on her cheek.)
a|happy|好了。茶、點心、故事，都準備好了。|There. Tea, sweets, story. Everything's ready.
a|idle|（往門口看了一眼，低下頭繼續寫）|(She glances at the door, then goes back to writing.)
`;
