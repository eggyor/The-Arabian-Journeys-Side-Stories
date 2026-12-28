/* 〈夢裡的寶藏〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js */
TEA.stories.push({
  id: 'dream-treasure',
  title: '夢裡的寶藏|The Treasure in the Dream',
  blurb: '他聽了一個夢的話，走了好遠的路，卻被關進牢裡。審他的人說，自己也做過夢。|He listened to a dream, walked a very long way, and ended up in prison. The man who questioned him had been dreaming, too.',
  region: 'arab', place: '巴格達、英國與奧地利|Baghdad, England and Austria',
  origin: '《一千零一夜》裡有一篇，說的是巴格達的人夢到財寶在開羅。十三世紀的波斯詩人魯米，也在長詩《瑪斯納維》裡寫過同一個故事。|One of the tales in the Thousand and One Nights is about a man of Baghdad who dreams that his fortune is in Cairo. The Persian poet Rumi told the same story in the thirteenth century, in his long poem the Masnavi.',
  history: '傳到歐洲以後，開羅常常變成一座橋。英國人說的是倫敦橋，德國人說的是雷根斯堡的橋，一五四一年就有人寫下來。英國的小鎮斯沃弗姆還把主角當成真的人，教堂裡刻了他和他的狗。有的地方多了第二罐財寶，有的地方讓他回頭答謝那個笑他的人。|In Europe, Cairo often turns into a bridge. In England it\'s London Bridge, and in Germany it\'s the bridge at Regensburg, in a version written down by 1541. The English town of Swaffham treats the hero as a real person, and has him carved in its church with his dog. Some places add a second pot of treasure, and in some he goes back to reward the man who laughed at him.',
  parts: ['一個夢', '睡在開羅', '三天', '官員的夢', '回家的路'],
  endings: [
    { id: 'fountain', title: '噴水池底下|Under the Fountain', hint: '《一千零一夜》的說法：有一個人始終不知道。|As told in the Thousand and One Nights: one man never finds out.', source: '《一千零一夜》|the Thousand and One Nights' },
    { id: 'writing', title: '看不懂的字|Words He Couldn\'t Read', hint: '英國的說法：罐子上刻了一行字。|As told in England: there\'s some writing on the pot.', source: '英國的斯沃弗姆小販傳說|the English legend of the Pedlar of Swaffham' },
    { id: 'back', title: '再走一趟|Back Again', hint: '山裡的說法：他挖到以後，又出門了。|As told in the mountains: he digs it up, and then sets out again.', source: '奧地利延巴赫的傳說|a legend from Jenbach, in Austria' }
  ],
  script: `
# open
a|idle|今天說一個人，為了一個夢，走了好遠的路。|Today it's about a man who walked a very long way because of a dream.
a|idle|是《一千零一夜》裡的。我們這裡好多人都聽過。|It's from the Thousand and One Nights. Plenty of people round here know it.
@nadir
g|idle|夢到什麼？|What did he dream?
a|idle|有人告訴他，財寶在哪裡。|Someone told him where to find his fortune.
g|happy|有寫方位和距離嗎？|Did they give a direction and a distance?
a|happy|只說了一座城。|Only a city.
@ahd
g|idle|夢叫他去，他就去了？|A dream told him to go, and he went?
a|idle|嗯。|Mm.
g|sad|那他應該是沒有別的辦法了。|Then I don't suppose he had anything else to try.
@vellamo
g|happy|寶藏！我最喜歡寶藏！|Treasure! I love treasure!
a|idle|你說不定小時候聽過。|You may have heard this one as a child.
g|surprised|有嗎？……啊！是那個！好，我先不說！|Have I? …Oh! That one! All right, I shan't say a word!
@mizan
g|happy|我昨天夢到一扇門。|I dreamt about a door last night.
a|idle|你有打開嗎？|Did you open it?
g|idle|沒有。它是圓的，我一直在看。|No. It was round. I just kept looking at it.
@chandani
g|happy|我昨天夢到驢子會飛！|Last night I dreamt the donkeys could fly!
a|happy|飛去哪裡？|Where did they fly to?
g|nervous|飛去吃早餐。然後我就餓醒了……|To breakfast. And then I woke up hungry…
@shirin
g|lovestruck|我也常常夢到寶藏！都在櫃檯底下！|I'm always dreaming about treasure! It's under the counter!
a|surprised|你有去找過嗎？|Have you ever looked?
g|nervous|那是老闆的錢箱。|That's my boss's money box.

# recap
a|idle|前面你還記得吧。我說快一點。|You remember the first part, I think. I'll be quick.
s|diwan-governors-office-dusk
a|idle|巴格達有個人，錢都沒有了，只剩一棟房子，院子裡有噴水池。|A man in Baghdad had lost all his money. He had only his house left, with a fountain in the courtyard.
a|idle|夢裡有人說：「你的財寶在開羅。」他就走了好遠的路去找。|"Your fortune is in Cairo," said a voice in a dream. So he walked all that way to find it.
a|idle|到了開羅，他被當成小偷，挨了一頓打，關了三天。|In Cairo he was taken for a thief, beaten, and locked up for three days.
a|idle|官員笑他傻，說自己也夢過巴格達有座噴水池，底下埋著錢。|The governor laughed at him. He'd dreamt, too, he said, of money buried under a fountain in Baghdad.
a|idle|那就是他家。他沒有說出來，拿了路費就趕回去。|It was the man's own house. He said nothing, took some money for the road, and hurried home.
a|idle|現在，他站在自己的院子裡，手上拿著鏟子。|Now he's standing in his own courtyard with a spade in his hand.
@nadir
g|idle|我在床邊放了紙筆。夢到什麼，馬上寫下來。|I've put pen and paper by my bed, so I can write down my dreams straight away.
g|nervous|寫了三天，每一張都是「餓」。|I've done it for three days. Every page says "hungry".
@ahd
g|idle|我去看過我們住的那間旅店的井。什麼都沒有。|I had a look in the well at my inn. There's nothing down there.
g|happy|可是水很好喝。說吧。|The water's good, though. Go on.
@vellamo
g|happy|我現在碰到人就問：「你最近有沒有做夢？」|I ask everyone I meet, "Had any dreams lately?"
g|nervous|有個人夢到我欠他錢。你快說！|One man said he'd dreamt I owed him money. Do go on!
@mizan
g|happy|夢裡那扇圓的門，後來打開了。|The round door in my dream opened.
g|idle|裡面還有一扇。先說你的。|There's another one inside. You go first.
@chandani
g|happy|我在棚子裡挖了一個洞！|I dug a hole in our shed!
g|nervous|被罵了。還要自己填回去。|I got told off. And I had to fill it in again.
@shirin
g|idle|我問了櫃檯每個人，最近夢到什麼。|I asked everyone at the counter what they've been dreaming about.
g|happy|全部都夢到放假！好，你說！|Holidays! All of them! Right, go on!

# 1
s|private-courtyard
a|idle|巴格達有個人，本來很有錢。後來，錢一點都沒有了。|There was a man in Baghdad who used to be very rich. Then all his money was gone.
a|idle|他只剩一棟房子。院子裡有座噴水池，是以前的人蓋的。|He had only his house left. In the courtyard was a fountain, built by someone long ago.
a|idle|他天天去幫人搬貨，搬到手都破了，才賺到一餐飯。|Every day he carried loads for other people until his hands bled, and earned himself one meal.
a|idle|有天晚上，他累得睡著了。夢裡有個人對他說話。|One night he fell asleep, worn out, and someone spoke to him in a dream.
a|idle|那個人說：「你的財寶在開羅。去那裡找吧。」|"Your fortune is in Cairo," said the voice. "Go and look for it there."
a|idle|開羅在埃及，中間隔著一大片沙漠，要走一個多月。|Cairo's in Egypt, on the other side of a great desert. It takes more than a month to get there.
a|idle|第二天早上，他鎖上門，真的走了。|The next morning he locked his door. And he really went.
@nadir
g|idle|他去過開羅嗎？|Had he ever been to Cairo?
a|idle|沒有。|No.
g|surprised|那他怎麼夢得到？我夢裡的東西，都是看過的拼起來的！|Then how could he dream about it? Mine are all bits of things I've seen, put together!
a|idle|不一定。我夢過一種顏色，醒來以後怎麼都找不到。|Not always. I once dreamt of a colour, and I've never been able to find it since.
@ahd
g|idle|他把門鎖上了。|He locked the door.
a|idle|嗯。裡面已經沒有值錢的東西。|Mm. There was nothing worth stealing.
g|happy|會想回來的人，才會鎖門。|You lock it if you mean to come back.
@vellamo
g|happy|聽了一個夢，隔天就上路！這種人我喜歡！|He hears a dream, and he's off the next day! That's my sort of person!
g|nervous|我們會長最怕這種人。他說我一個就夠了。|He's just the sort our guildmaster dreads. He says one of me is enough.
@mizan
g|idle|院子中間有水。水裡面會有天空。|Water in the middle of a courtyard. You'd see the sky in it.
g|happy|他天天看，應該都只看到天空。|If he looked every day, I expect that's all he ever saw.
@chandani
g|nervous|手破了，有沒有擦藥？|Did he put anything on his hands?
a|sad|大概沒有錢買藥。|I don't think he could afford it.
g|idle|搬重的東西，要請驢子。還要先跟驢子說謝謝。|If it's heavy, you should ask a donkey. And say thank you first.
@shirin
g|angry|本來很有錢？！怎麼花到一點都不剩？！|He was rich?! How do you spend all of it?!
a|idle|書上沒有細寫。|The book doesn't go into it.
g|idle|不用寫，我都知道。一半請客，一半借給朋友。|It needn't. I can tell you. Half on dinners, and half lent to friends.

# 2
s|caravan-road
a|idle|路上的事，書上只有一句話。中間是我自己補的。|The book gives the journey one line. I've filled in the rest myself.
a|idle|他沒有錢，就跟著商隊走，幫忙餵駱駝，換一口飯吃。|He had no money, so he went along with a caravan, and fed the camels in return for his meals.
a|idle|每天晚上他都等著同一個夢。可是夢沒有再來。|Every night he waited for the same dream. It never came again.
s|mosque-courtyard-dusk
a|idle|走到開羅，天已經黑了。他沒有錢住店，就睡在清真寺的院子裡。|It was dark when he got to Cairo. He couldn't pay for an inn, so he slept in the courtyard of a mosque.
a|idle|那天晚上，有一群小偷跳進隔壁的房子。|That night, a gang of thieves broke into the house next door.
a|idle|屋主大喊：「有小偷！」官兵趕來的時候，小偷都跑光了。|"Thieves!" shouted the people of the house. By the time the guards came, they'd all run off.
a|sad|官兵找了一圈，只看到一個人。就是睡在院子裡的他。|The guards searched all round, and found only one person. It was the man asleep in the courtyard.
@nadir
g|happy|從巴格達走到開羅，北極星會低大概三度！|If you walk from Baghdad to Cairo, the North Star gets about three degrees lower!
g|happy|所以他到的時候，頭上的天空已經不一樣了！|So by the time he got there, he had a different sky over his head!
a|happy|他大概沒有發現。|I don't think he noticed.
g|sad|好可惜。走了那麼遠。|What a pity. After walking all that way.
@ahd
g|angry|小偷跑了，就抓一個跑不動的。|The thieves ran, so they took someone who couldn't.
a|sad|他連發生什麼事都不知道。|He didn't even know what had happened.
g|idle|沒有錢，又沒有人認識他。這種時候，最容易變成是他。|He's got no money, and nobody knows him. It's always someone like that.
@vellamo
g|happy|餵駱駝換飯吃！我們商隊也收過這種人！|Feeding camels for his dinner! We've had people like that with our caravan!
g|nervous|有一個很會唱歌，後來我們只好不讓他唱。|One of them could really sing. In the end we had to make him stop.
a|surprised|為什麼？|Why?
g|happy|駱駝站著聽，都不走了！|The camels stood still to listen! They wouldn't budge!
@mizan
g|idle|好大的院子，一個人睡在裡面。是一個小點。|A big courtyard, and one person asleep in it. A little dot.
g|nervous|拿燈一照，就只會看到那個點。|Shine a lamp in there, and the dot's all you see.
@chandani
g|angry|抓錯了！！小偷從那邊跑的！！|You've got the wrong one!! They went that way!!
a|nervous|你在指我們家的窗戶。|You're pointing at our window.
g|angry|反正不是他！他在睡覺！我可以作證！|Well, it wasn't him! He was asleep! I'll tell them!
@shirin
g|nervous|沒有錢，沒有熟人，也沒有證明。三樣都沒有，完蛋了。|No money, no friends, no papers. He hasn't got one of the three. He's done for.
g|idle|出門要帶一張蓋過章的紙，寫著你是誰。|You should always carry a stamped paper that says who you are.
g|happy|我們錢莊就有！一張兩枚銅錢！|We do them at the bank! Two coppers each!

# 3
s|prison-dusk
a|idle|官兵問都沒有問，就用棍子打他，打到他站不起來。|The guards didn't ask him anything. They beat him with sticks until he couldn't stand.
a|idle|然後把他關進牢裡，一關就是三天。|Then they locked him up, and left him there for three days.
a|sad|窗戶好高，看得到外面的圓頂。開羅長什麼樣子，他都還沒看清楚。|The window was very high, with a dome outside it. He hadn't even had a proper look at Cairo yet.
a|sad|隔壁牢房的人，從縫裡分給他半塊餅。那半塊餅是我自己加的。|The man in the next cell passed him half a flatbread through a crack. I added the flatbread myself.
a|idle|他躺在地上想：「夢說財寶在開羅。原來就是這個。」|"The dream said my fortune was in Cairo," he thought, lying on the floor. "So this is it."
a|idle|真正的小偷有沒有抓到，書上沒有再提。|Whether they ever caught the real thieves, the book doesn't say.
s|prison
a|idle|第四天，門開了。有人說：「長官要親自問你。」|On the fourth day the door opened. "The governor wants to question you himself," someone said.
@nadir
g|sad|他會不會開始覺得，夢是騙他的？|Do you think he's started to believe the dream lied to him?
a|sad|會吧。都躺在地上了。|I should think so. He's lying on the floor.
g|nervous|可是夢沒有說錯啊。它說在開羅，沒有說是哪一天。|But it hasn't been wrong yet. It said Cairo. It didn't say which day.
@ahd
g|angry|先打，再關，最後才問。|They beat him, then locked him up, and then asked.
g|angry|全部倒過來了。應該一開始就問。|It's all backwards. They should have asked first.
@vellamo
g|sad|走了一個多月，換到一頓打……|He walks for more than a month, and gets a beating…
g|idle|好。這裡是最低的地方，後面只能往上走了。|All right. This is the bottom. It can only go up from here.
a|idle|你這麼有把握？|Are you so sure?
g|nervous|沒有。我在安慰自己。|No. I'm trying to cheer myself up.
@mizan
g|idle|半塊餅，是半個圓。|Half a flatbread is half a circle.
g|happy|另外一半在牆的那邊。所以那個圓，中間隔著一道牆。|The other half's on the far side of the wall. So it's one circle, with a wall down the middle.
@chandani
g|sad|分餅的那個人好好喔。他自己也沒有很多吧。|That man with the flatbread's so kind. He can't have had much himself.
g|happy|他叫什麼名字？|What's his name?
a|idle|我還沒有取。|I haven't given him one yet.
g|happy|叫半半！|Call him Halfie!
@shirin
g|sad|三天沒有回去，家裡也沒有人會找他……|Gone for three days, and there's no one at home to look for him…
a|sad|嗯。他一個人住。|Mm. He lives alone.
g|idle|你要是三天沒有開門，我會來敲門喔。|If your door stayed shut for three days, I'd come and knock, you know.
g|idle|會一直敲喔。|I'd keep on knocking.

# 4
s|diwan-governors-office
a|idle|官員問：「你從哪裡來的？」他說：「巴格達。」|"Where are you from?" asked the governor. "Baghdad," he said.
a|idle|官員問：「來開羅做什麼？」他說：「夢裡有人叫我來找財寶。」|"What brings you to Cairo?" asked the governor. "A dream told me my fortune was here," he said.
a|idle|他又說：「結果我找到的，就是那頓打。」|"And what I found," he added, "was that beating."
a|idle|官員哈哈大笑，笑到大牙都露出來了。|The governor laughed until you could see his back teeth.
a|idle|他說：「傻瓜！我也做過這種夢，還做了三次！」|"You fool!" he said. "I've had a dream like that, too. Three times!"
a|idle|他說：「巴格達有棟房子，院子有座噴水池，底下埋著好多錢。」|"There's a house in Baghdad," he said, "and a fountain in the courtyard, and a fortune buried under it."
a|idle|他又說：「我有去嗎？沒有！夢怎麼可以相信！」|"Did I go?" he went on. "I did not! Who believes in dreams?"
a|idle|那個人沒有出聲。那條街，那個院子，那座噴水池，都是他家。|The man didn't make a sound. The street, the courtyard, the fountain: it was his own house.
@nadir
g|surprised|三次！一模一樣的夢做了三次！|Three times! The very same dream, three times!
g|angry|他居然沒有去查！也沒有寫信去問！|And he never checked! He never even wrote to ask!
a|idle|他覺得那樣很傻。|He thought that would be foolish.
g|angry|有線索不查才傻！|It's foolish to have a clue and not check it!
@ahd
g|headache|打錯人的是他。把秘密說出來的，也是他。|He's the one who had the wrong man beaten. And he's the one who told him the secret.
g|headache|……我不知道現在要不要生氣。|…I can't tell whether to be angry with him.
a|happy|可以先等一下。|You can wait a little.
@vellamo
g|surprised|等一下！是他家？！那是他家！！|Wait! His house?! That's HIS house!!
g|happy|兩個人各拿一半的地圖！一個在笑，一個不敢出聲！|They've each got half the map! One's laughing, and the other doesn't dare to breathe!
g|happy|這一場我可以看十次！|I could watch this scene ten times!
@mizan
g|happy|一個夢指過來，一個夢指過去。|One dream points this way, and the other points that way.
g|idle|兩條線剛好在這張桌子上碰到。只碰到一下。|The two lines meet at this table. Just for a moment.
@chandani
g|surprised|是他家！快跟他說啊！|It's his house! Tell him, tell him!
a|idle|他沒有說。|He didn't.
g|surprised|為什麼不……|Why didn't…
g|nervous|……喔。（用兩隻手摀住嘴巴）|…Oh. (putting both hands over her mouth)
@shirin
g|nervous|臉不可以動！千萬不可以動！|Don't move your face! Whatever you do, don't move it!
g|idle|客人不小心說出值錢的事，我們都是這樣。|This is what we do when a customer lets slip something valuable.
a|surprised|……什麼都看不出來。|…I can't tell a thing.
g|happy|練了三年！|It took me three years!

# 5
s|diwan-governors-office-dusk
a|idle|官員看他可憐，給了他一點路費。|The governor felt sorry for him, and gave him some money for the road.
a|idle|他說：「回家去吧。以後不要再聽夢的話了。」|"Go home," he said, "and don't listen to dreams again."
a|idle|那個人說了謝謝。他沒有告訴官員，那是他的家。|The man thanked him. He didn't tell the governor whose house it was.
s|caravan-road-dusk
a|idle|回去的路跟來的時候一樣長。他每天都在想那座噴水池。|The way back was just as long. Every day, he thought about the fountain.
a|idle|他小時候在池邊玩過水。錢沒有了以後，也坐在那裡發呆。|He'd splashed in it as a child. When the money was gone, he'd sat beside it and stared at nothing.
a|sad|我總會想，是誰把東西埋在那裡的。那個人後來怎麼沒有回來拿？|I always wonder who buried it there. Why did they never come back for it?
a|idle|他推開家門。院子裡都是落葉。他放下包袱，去找鏟子。|He pushed open his door. The courtyard was full of leaves. He put down his bundle, and went to find a spade.
@nadir
g|surprised|自己家的東西，要走到開羅才知道！|It's in his own house, and he has to walk to Cairo to find out!
a|idle|要是沒有去呢？|And if he hadn't gone?
g|idle|就不會知道。像看星圖，站太近，只看得到一顆。|Then he'd never know. It's like a star map. If you stand too close, you only see one star.
@ahd
g|headache|他應該告訴那個官員嗎？|Should he have told the governor?
a|idle|官員打過他，也給了他路費。|The man had him beaten. He also gave him money for the road.
g|idle|……我會等到家以後，寫一封信。|…I'd wait till I got home. Then I'd write him a letter.
@vellamo
g|sad|回家的路，我最熟了。|I know all about the road home.
g|idle|去的時候，看什麼都新鮮。回來的時候，連自己家的門都變新鮮了。|On the way out, everything looks new. On the way back, even your own front door does.
@mizan
g|idle|最上面是落葉。下面是石頭。再下面還沒有人看過。|Leaves on top. Stone under that. And under that, nobody's ever looked.
g|happy|慢一點挖。一層一層的，很好看。|Tell him to dig slowly. Layers are nice to look at.
@chandani
g|happy|快挖快挖！我也來幫忙！|Dig, dig! I'll help!
g|idle|小黑也會挖。牠每次都把我種的豆子挖出來。|Blackie can dig, too. He always digs up my beans.
@shirin
g|nervous|挖之前先關門！窗戶也要關！|Shut the door before you dig! And the windows!
g|idle|挖到東西的客人，都是鄰居比我們還早知道。|Whenever a customer digs something up, the neighbours know before we do.
a|happy|他會記得關的。|He'll remember.

# fork
a|idle|他找到鏟子了。底下真的有東西，每個地方都這樣說。|He's found the spade. There really is something down there. Every place agrees on that.
a|idle|不一樣的是後來。有的地方，連開羅都換成了一座橋。|It's what happens afterwards that changes. In some places, even Cairo turns into a bridge.
a|idle|今天說哪一種呢？|Which shall I tell today?

# end fountain
s|private-courtyard-dusk
a|idle|這是《一千零一夜》的說法。他在噴水池底下挖，挖到天黑。|This is how it goes in the Thousand and One Nights. He dug under the fountain until it was dark.
a|idle|鏟子碰到了東西。底下有好多好多金幣。|The spade struck something. There was gold down there, and a great deal of it.
a|idle|官員說的每一樣都對，連位置都對。|Every single thing the governor had said was right, even the spot.
a|happy|這一句是我自己加的：他先把噴水池修好，才去數錢。|This line I added myself: he mended the fountain first, and then he counted the money.
a|idle|他又有錢了，再也不用去幫人搬貨。|He was rich again, and never had to carry loads for anyone.
s|diwan-governors-office-dusk
a|idle|開羅的官員，還是天天坐在那張桌子後面。|In Cairo, the governor still sat behind his table every day.
a|idle|他大概常常跟人說起那個傻瓜，為了一個夢，走了那麼遠。|I expect he often told people about that fool who'd come all that way for a dream.
@after
a|idle|全世界只有他夢過寶藏在哪裡。他把它送了出去，自己不知道。|He was the only person in the world who'd dreamt where it was. He gave it away, and never knew.
a|sad|再也沒有人回去告訴他。|Nobody ever went back to tell him.
a|sad|如果是我寫，那天晚上他會再做一次夢。噴水池底下，已經空了。|If I were writing it, he'd have the dream again that night. There'd be nothing under the fountain any more.
@nadir
g|happy|連位置都對！一點誤差都沒有！|Even the spot was right! He wasn't out by an inch!
a|idle|官員要是知道了，會怎麼樣？|What if the governor knew?
g|idle|他應該把以前做過的夢全部寫下來，一個一個去查。|He ought to write down every dream he's ever had, and check them one by one.
g|surprised|說不定他還夢過別人家的！|He may have dreamt about other people's houses!
a|happy|那全城的人都要去找他了。|The whole city would be at his door.
g|nervous|姊，你有沒有夢過我的？|Sis, have you ever had one about me?
a|happy|有。夢到你又忘記吃晚飯。|I have. I dreamt you'd forgotten your dinner again.
g|nervous|……那個也是真的。|…That one's true, too.
@ahd
g|happy|他先修噴水池。|He mended the fountain first.
a|nervous|那一句是我加的。|I added that line.
g|idle|加得對。挖壞的東西，要先修好。|It's a good one. If you've broken something, you mend it first.
a|idle|換成你，會怎麼還那個官員？|How would you pay the governor back?
g|headache|路費要還。……打的那一份，我不知道怎麼算。|I'd return the travel money. …I don't know how you count the beating.
g|idle|錢寄回去，多放幾枚。再寫一行字：「夢是真的。」|I'd send the money back, with a few coins extra. And one line: "The dream was true."
a|happy|他一定會嚇一跳。|That'd give him a shock.
g|happy|嗯。打的那一份，就這樣算。|Yes. That'll do for the beating.
@vellamo
g|happy|從自己家出發，繞了一大圈，寶藏在自己家！|He leaves home, goes all the way round, and the treasure's at home!
a|idle|你覺得他白走了嗎？|Did he go all that way for nothing?
g|angry|哪有！不走那一趟，根本聽不到官員的夢！|Of course not! If he hadn't gone, he'd never have heard the governor's dream!
g|idle|總評：最後一格和第一格，是同一個院子。這種故事最漂亮。滿分。|Verdict: it ends in the courtyard where it began. There's nothing neater. Full marks.
a|idle|那你呢？你下次什麼時候出門？|What about you? When are you off again?
g|happy|後天！|The day after tomorrow!
g|sad|……不過我走之前，會先在院子裡坐一下。以前都沒有。|…But I'll sit in my courtyard for a bit before I go. I never used to.
a|happy|今天就在這裡多坐一會兒。|Stay here a little longer today, then.
@mizan
g|idle|他走了一個好大的圓，回到同一個點。|He walked in a great big circle, back to the same dot.
a|idle|那個點沒有變。|The dot hadn't changed.
g|idle|嗯。底下的東西，一直都在。是他站的位置變了。|Mm. What was under it was always there. It's where he was standing that changed.
g|happy|池子是圓的，金幣也是圓的。圓底下藏著圓。|The fountain's round, and the coins are round. Circles hidden under a circle.
a|happy|你喜歡這一個。|You like this one.
g|sad|嗯。……你說那個官員，後來會夢到空的池子。|Mm. …You said the governor would dream of it empty.
a|sad|那是我自己想的。|That's only my idea.
g|sad|他醒來的時候，會一直覺得少了什麼。可是他找不到。|He'll wake up feeling something's missing. And he won't be able to find it.
@chandani
g|laughing|找到了！在自己家！哇嘎嘎！|He found it! In his own house! Wakakaka!
g|happy|跟我一樣！我找不到帽子的時候，帽子就在我頭上！|Just like me! When I can't find my hat, it's on my head!
a|happy|真的嗎？|Really?
g|nervous|真的。我找了整個早上。|Really. I looked for it all morning.
a|idle|後來怎麼找到的？|How did you find it?
g|idle|有個叔叔一直笑我。他說：「你頭上那頂好好看。」|A man was laughing at me. "That's a nice one you've got on," he said.
a|surprised|……跟故事一樣。|…It's the same as the story.
g|surprised|有嗎？|Is it?
@shirin
g|happy|挖到了！先存一半！不可以全部放家裡！|He's got it! Put half in the bank! You mustn't keep it all at home!
a|idle|存在你們那裡嗎？|At your bank?
g|happy|當然！我幫他開戶，還送他一包開心果！|Of course! I'd open an account for him, and throw in a bag of pistachios!
g|idle|最可惜的是那個官員。那麼大一筆，自己說出去了。|It's the governor I feel sorry for. A sum like that, and he just talked it away.
a|idle|他不相信嘛。|He didn't believe in it.
g|nervous|我們櫃檯也有過。同事說：「這個人不會有錢的。」就不理他。|It's happened at our counter. "He'll never have any money," someone said, and ignored him.
g|idle|後來那個人發財了，存在別家。|Then the man made a fortune, and he banks somewhere else.
a|happy|你們老闆怎麼說？|What did your boss say?
g|angry|他說：「我早就知道。」騙人！|"I knew it all along," he said. He did not!

# end writing
s|farmland
a|idle|英國有個小販，也做了夢。夢叫他去倫敦，在一座大橋上等。|In England a pedlar had a dream, too. It told him to go to London, and wait on a great bridge.
a|idle|他帶著狗走了好多天，在橋上站了三天。有個店主笑他傻。|He walked for days with his dog, and stood on the bridge for three more. A shopkeeper laughed at him.
a|idle|後面你猜得到。店主夢過一棵樹，那棵樹就在小販家後面。|You can guess the rest. The shopkeeper had dreamt of a tree, and it was the one behind the pedlar's house.
a|idle|他回家挖，挖出一罐錢。罐子上刻了一行字，他看不懂。|He went home and dug up a pot of money. There was some writing on it that he couldn't read.
a|idle|他把空罐子擺在窗邊。有一天，兩個年輕人經過，唸了出來。|He put the empty pot in the window. One day two young men went by, and read it aloud.
a|happy|罐子上寫著：「在我底下，還有一個更好的。」|"Under me lies another, better than I am," it said.
a|idle|他等他們走了，又去挖。底下真的有第二罐，比第一罐多得多。|He waited till they'd gone, and dug again. There was a second pot, with far more in it than the first.
s|merchant-guildhall-dusk
a|happy|他拿錢幫鎮上修了教堂。教堂裡刻了他的像，還有他的狗。|He gave money to rebuild the town's church. There's a carving of him inside, and one of his dog.
@after
a|idle|那行字，是兩個年輕人唸給他聽的。他們唸完就走了。|It was two young men who read him those words. Then they walked on.
a|sad|他們不知道自己唸了什麼。他也沒有追上去說。|They never knew what they'd read. And he didn't run after them to say.
a|idle|如果是我寫，教堂裡會多刻兩個人，張著嘴巴，正在唸字。|If I were writing it, there'd be two more people carved in that church, with their mouths open, reading.
@nadir
g|angry|看不懂的字，怎麼可以就擺在窗邊！要馬上去問啊！|If you can't read something, you don't just put it in the window! You go and ask!
a|idle|還好有人經過。|Luckily, someone came by.
g|idle|我以前看不懂的字，都會拿去問你。|I always used to bring you the words I couldn't read.
a|happy|我記得。你都站在門口。|I remember. You'd stand in the doorway.
g|nervous|你在抄書嘛。我怕吵到你，就先數到一百。|You were copying. I didn't want to disturb you, so I'd count to a hundred first.
a|surprised|……我不知道你在數。|…I didn't know you were counting.
g|happy|沒關係！你每次在六十幾的時候，就抬頭了！|That's all right! You always looked up at about sixty!
@ahd
g|idle|他等那兩個人走了，才去挖。|He waited for them to leave before he dug.
a|idle|你覺得應該叫住他們？|Should he have called them back?
g|headache|東西在他的地裡。……可是字是他們唸的。|It was in his ground. …But they're the ones who read it.
g|idle|至少要請他們吃一頓飯。|He should at least have given them dinner.
a|idle|他後來修了教堂，全鎮的人都用得到。|He did rebuild the church. The whole town could use it.
g|idle|那兩個人說不定也進去躲過雨。算是請到了。|Perhaps those two went in once, to get out of the rain. That can count.
g|happy|你唸罐子上那行字的時候，真的像從地底下傳上來的。|When you read out the words on the pot, it really sounded as if it came from under the ground.
a|nervous|我只是唸得低一點……|I only made my voice a bit lower…
@vellamo
g|happy|第一罐挖出來，我以為演完了！結果底下還有！|When the first pot came up, I thought it was over! And there was another one underneath!
a|happy|你剛剛已經在拍手了。|You'd already started clapping.
g|nervous|拍太早了。|I clapped too soon.
g|idle|線索就擺在窗邊，天天都看得到。這個安排好。加分。|The clue's right there in the window, where he sees it every day. That's good. Extra points.
a|idle|換成你，會去看那行字嗎？|Would you have noticed the writing?
g|happy|會！我連貨箱底下都看！有一次寫著：「下面那箱才是真的。」|I would! I look underneath crates! One of them said, "The real one's the crate below."
a|surprised|真的？那你買到哪一箱？|Really? And which one had you bought?
g|angry|上面那箱！全部是石頭！|The one on top! It was full of stones!
@mizan
g|happy|罐子底下有罐子。那再底下呢？|A pot under a pot. What's under that?
a|surprised|故事裡只有兩罐。|There are only two in the story.
g|idle|因為第二罐上面沒有寫字。沒有寫，也可能還有。|Because there's nothing written on the second one. There could still be more.
a|happy|那他應該一直挖。|Then he should have kept digging.
g|happy|嗯。挖到最後，會有一個人從另一邊把頭伸出來。|Mm. And in the end, someone puts their head out from the other side.
a|happy|他也在找寶藏。|They're looking for treasure, too.
g|happy|他那邊的罐子寫著：「在我上面，還有一個更好的。」|On their pot it says, "Above me lies another, better than I am."
@chandani
g|surprised|有狗！教堂裡有刻狗！|There's a dog! They carved the dog in the church!
a|happy|嗯。就在他旁邊。|Mm. Right beside him.
g|happy|牠陪他走去倫敦，又在橋上站了三天！好乖！|It walked to London with him, and stood on that bridge for three days! Good dog!
g|nervous|牠有沒有分到東西？|Did it get a share?
a|idle|故事只說有刻牠的像。|The story only mentions the carving.
g|angry|要分骨頭！第二罐那麼多錢，可以買一車骨頭！|It should get bones! With all the money in that second pot, he could buy a cartful!
a|happy|好。我寫上去，一車骨頭。|All right. One cartful of bones. I'll write it in.
g|happy|以後小黑也要刻一個！臉要很兇！|They should carve Blackie, too, one day! With a really fierce face!
@shirin
g|surprised|還有第二罐？！比第一罐還多？！|A second pot?! With more in it than the first?!
g|idle|我天天提醒客人，單子要看到最後一行。|That's why I always tell people to read to the very last line.
a|idle|你們的單子，最後一行寫什麼？|What's the last line on your forms?
g|nervous|「手續費另計。」字好小。|"Fees not included." It's very small.
a|nervous|……有人看到過嗎？|…Has anyone ever noticed?
g|nervous|沒有。都是蓋完章才叫。|No. They only yell after I've stamped it.
g|happy|不過他拿錢去修教堂，連狗都有份！這種客人我喜歡！|Still, he rebuilt a church, and even the dog was included! That's the sort of customer I like!
g|lovestruck|會想到狗的男人，心一定很好！|A man who remembers his dog must have a good heart!

# end back
s|farmland-dusk
a|idle|在高山上的村子裡，主角是個農夫。夢叫他去城裡的一座橋上等。|In a village high in the mountains, it's a farmer. His dream told him to go and wait on a bridge in the city.
a|idle|橋上有個站崗的士兵。農夫說了自己的夢，士兵就笑他。|There was a soldier on guard there. The farmer told him his dream, and the soldier laughed at him.
a|idle|士兵說：「我還夢到有個叫卡赫爾的，爐灶下有三罐金子呢！」|"I dreamt of a man called Kachel," said the soldier, "with three pots of gold under his hearth!"
a|happy|農夫就叫卡赫爾。|The farmer's name was Kachel.
s|inn-dining-hall
a|idle|他趕回家，把爐灶整個拆掉。底下真的有三罐金子。|He hurried home and tore up the hearth. And there really were three pots of gold underneath.
a|idle|他太太站在旁邊，手裡還捧著湯鍋。太太是我自己加的。|His wife stood beside him, still holding the soup pot. I added the wife myself.
s|caravan-road
a|idle|挖到以後，他又走了一趟，回去找那個士兵。|When he'd dug it up, he set out again, and went back to find the soldier.
a|idle|卡赫爾說：「你的夢是真的。」他分給士兵好大一份。|"Your dream was true," said Kachel. And he gave the soldier a very generous share.
@after
a|idle|我會想到他太太。那天晚上，家裡沒有爐灶可以煮飯。|I think about his wife. There was no hearth to cook on that night.
a|sad|丈夫先跑去橋上站著，又回來拆爐灶。村子裡的人大概都在笑她。|First he goes off to stand on a bridge, then he wrecks the hearth. The whole village must have laughed.
a|happy|如果是我寫，第一罐金子先拿去買新的爐灶。讓她自己選。|If I were writing it, the first pot of gold would go on a new hearth. And she'd get to choose it.
@nadir
g|happy|他回去把結果告訴士兵！這樣才對！|He went back and told him the result! That's how it should be done!
a|idle|你覺得這個最重要？|Is that the most important part?
g|idle|嗯。士兵以為夢都是假的。沒有人告訴他，他就會一直記錯。|Mm. The soldier thought dreams weren't true. If nobody told him, he'd have gone on being wrong.
a|happy|現在他會去查每一個夢了。|Now he'll be checking every dream he has.
g|nervous|……姊，你上次抄的那本星表，有一頁的數字不對。|…Sis, that star table you copied last time. The figures on one page are wrong.
a|surprised|你怎麼沒有告訴我？|Why didn't you tell me?
g|nervous|我怕你要重抄。……我等一下指給你看。|I was afraid you'd have to copy it again. …I'll show you in a minute.
@ahd
g|happy|他回去了。|He went back.
a|happy|又走了一趟一樣遠的路。|He walked all that way again.
g|idle|他不回去，士兵也不會知道。沒有人會怪他。|The soldier would never have known. No one would've blamed him.
a|idle|可是他還是去了。|But he still went.
g|idle|嗯。這種人，我願意跟他一起過沙漠。|Yes. I'd cross a desert with a man like that.
a|surprised|你很少這樣說。|You don't often say that.
g|happy|因為很少遇到。|I don't often meet one.
@vellamo
g|surprised|他又回去了？！我以為挖到就結束了！|He went back?! I thought it was over once he'd dug it up!
g|happy|士兵站在橋上，遠遠看到那個傻瓜又來了，還揹著一個袋子！|There's the soldier on his bridge, and he sees that fool coming again, with a sack on his back!
a|happy|他一定又先笑了。|I'm sure he laughed first.
g|happy|然後就笑不出來了！滿分！|And then he stopped! Full marks!
g|idle|……我在路上，也有好多人幫過我。|…A lot of people have helped me on the road, too.
a|idle|你有回去找過他們嗎？|Have you ever gone back to find them?
g|sad|有的找得到，有的搬走了。我每次經過，還是會看一下。|Some of them. Some have moved away. I still look whenever I pass.
a|sad|嗯。他們的門口，你都記得。|Mm. You remember all their doors.
@mizan
g|idle|去，回，再去一次。別人只有兩條線，他有三條。|There, and back, and there again. Most people have two lines. He's got three.
a|idle|第三條是多出來的嗎？|Is the third one extra?
g|happy|嗯。多出來的那條最好看。|Mm. The extra one's the nicest.
g|idle|有三罐金子。一罐給自己，一罐給士兵。|There are three pots of gold. One for him, and one for the soldier.
a|idle|還剩一罐。|That leaves one.
g|idle|（在桌上排了三個杯子，看了一會兒）|(setting three cups in a row on the table, and looking at them)
g|happy|給太太。這樣就剛好了。|That's for his wife. Now it's just right.
a|happy|她應該會先拿來煮湯。|I think she'd make soup in it first.
@chandani
g|happy|他有回去說！他是好人！|He went back and told him! He's a good man!
a|happy|嗯。士兵嚇了一大跳。|Mm. The soldier got such a surprise.
g|happy|我也會回去！有一次我都走到家了，又走回去！|I'd go back, too! Once I was already home, and I walked all the way back!
a|idle|你忘了什麼？|What had you forgotten?
g|idle|我忘了告訴那個叔叔，他的驢子耳朵裡有蟲。|I'd forgotten to tell a man his donkey had something in its ear.
a|surprised|天都黑了吧？|Wasn't it dark by then?
g|happy|黑了！可是耳朵很癢，不能等到明天！|It was! But an itchy ear can't wait till tomorrow!
a|happy|……你跟卡赫爾一樣。|…You're just like Kachel.
@shirin
g|surprised|分給他？！還分一大份？！|He shared it?! And gave him a big share?!
g|idle|這叫消息費，本來就該付。可是從來沒有人會自己走回來付。|It's a finder's fee, and it's only right. But nobody ever walks back to pay it.
g|sad|天天都有客人說：「等我發財了，一定回來謝謝你。」|Every day some customer says, "When I'm rich, I'll come back and thank you."
a|sad|有人回來過嗎？|Has anyone?
g|happy|有一個！隔了三年，他帶了一籃杏子來！|One! Three years later, he turned up with a basket of apricots!
a|happy|杏子好吃嗎？|Were they good?
g|happy|酸死了！我全部吃完了！|They were horribly sour! I ate every single one!
g|lovestruck|他叫哈桑！名字我還寫在抽屜裡！|His name's Hassan! I've still got it written in my drawer!
`
});
