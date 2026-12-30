/* 〈市場裡的死神〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   「薩邁拉之約」。原本很短,重點是一個被看錯的表情:僕人以為死神在兇他,其實她是嚇了一跳。
   第 1 段先問玩家看到什麼表情(沒有對錯),第 5 段才揭曉。第 3 段路上的小孩揮手,也是被看錯的手勢,結尾會用到。
   調子要安靜,不要嚇人。死神用「她」,是照毛姆的版本;結尾三的古老版本裡是天使。
   結尾:約好的晚上(原本的結局)／遲到(借用《塔木德》裡「做好事救了命」的故事)／國王的風(魯米)。
   討論時不要提到 Ariadne 的母親,也不要讓 Ahd 說起家人。 */
TEA.stories.push({
  id: 'market-death',
  title: '市場裡的死神|Death in the Marketplace',
  blurb: '僕人去市場買東西，在人群裡看到了死神。死神看了他一眼。他借了最快的馬，逃到別的城去。|A servant goes to market, and sees Death in the crowd. She gives him a look. He borrows the fastest horse there is, and flees to another city.',
  region: 'arab', place: '巴格達|Baghdad',
  origin: '一個流傳很廣的老故事。九世紀的阿拉伯文書裡已經有了，更早的猶太經典《塔木德》也有很像的一則。現在最有名的樣子，是英國作家毛姆在一九三三年寫的，只有短短一頁，由死神自己來說。|A very old story, told in many places. It was in Arabic books by the ninth century, and there\'s one much like it in the Talmud, which is older still. The version best known today is by the English writer Somerset Maugham, from 1933. It\'s barely a page long, and Death tells it herself.',
  history: '每個版本的人都逃了，只是逃的地方不同：路斯、印度，或是薩邁拉。詩人魯米把它寫進長詩，幫忙的人變成了所羅門國王。毛姆的死神是一位女士。路上的小孩、無花果，還有第二個結局的寫法，是 Ariadne 加的。|In every version the man runs away. But he runs to different places: to Luz, to India, or to Samarra. The poet Rumi put it in his great poem, and there it\'s King Solomon who helps him. Maugham made Death a woman. The boy on the road, the figs, and the way the second ending\'s told are Ariadne\'s.',
  parts: ['灰色的衣服', '最快的馬', '路上', '無花果', '她的本子'],
  endings: [
    { id: 'samarra', title: '約好的晚上|The Appointment', hint: '他到了薩邁拉。井邊已經坐了一個人。|He gets to Samarra. There\'s somebody already sitting by the well.', source: '毛姆，一九三三年；九世紀起的阿拉伯故事|Somerset Maugham, 1933; Arabic tales from the ninth century on' },
    { id: 'late', title: '遲到|Late', hint: '快到城門的時候，他終於回頭看了一眼。|He\'s almost at the gate when he looks back at last.', source: '《塔木德》裡做好事救了命的故事，Ariadne 接上去的|a tale in the Talmud of a kindness that saves a life, joined on by Ariadne' },
    { id: 'wind', title: '國王的風|The King\'s Wind', hint: '更老的說法裡，借馬的人是一位國王。他借的是風。|In an older telling, it\'s a king who helps him. And it isn\'t a horse that he lends. It\'s the wind.', source: '波斯詩人魯米的長詩，十三世紀|Rumi\'s Masnavi, 13th century' }
  ],
  script: `
# open
a|idle|今天的故事很短，也很安靜。裡面有死神。|Today's story's short, and it's quiet. Death's in it.
a|nervous|可是她不可怕。我、我保證。|But she isn't frightening. I p-promise.
@nadir
g|nervous|你說「我保證」的時候，結巴了。|You stammered when you said, "I promise."
a|happy|那是因為我每次都會結巴。|That's because I always do.
g|happy|對喔。好，我相信你！|Oh, yes. All right, I believe you!
@ahd
g|idle|嗯。|Mm.
a|idle|你不想聽的話，可以換一個。|We can have a different one, if you'd rather.
g|happy|不用。你坐近一點說。|No. Come a bit closer, and tell it.
@vellamo
g|surprised|死神？！是客人還是賣東西的？！|Death?! Is she a customer, or has she got a stall?!
a|happy|她在市場裡。買什麼，後面會說。|She's at the market. You'll hear what she buys.
g|happy|死神也要買東西！我就知道，生意人不怕沒有客人！|So even Death goes shopping! I always say that a trader never runs out of customers!
@mizan
g|idle|安靜的好。|I like a quiet one.
a|idle|你會怕死神嗎？|Are you afraid of Death?
g|happy|不知道。沒有見過。說不定很好畫。|I don't know. We haven't met. She might be nice to draw.
@chandani
g|nervous|會有動物死掉嗎？|Do any animals die?
a|happy|不會。有一匹馬，跑得好快，後來好好的。|No. There's a horse who runs very fast, and he's quite all right at the end.
g|happy|那我可以聽！人的話，我會幫他加油！|Then I can listen! And if it's a person, I'll cheer for him!
@shirin
g|nervous|我今天帶了四條手帕。是不是還不夠？|I've brought four handkerchiefs today. Is that enough?
a|happy|看你選哪一個結局。|It depends on which ending you choose.
g|sad|這種回答就是不夠的意思！|That means that it isn't!

# recap
a|idle|茶還熱。我先把前面說一遍。|The tea's still hot. I'll run through the first part.
s|market-stall
a|idle|僕人在巴格達的市場看到死神。死神看了他一眼，還舉起手。|A servant saw Death in the market in Baghdad. She gave him a look, and raised her hand.
a|nervous|他以為死神在兇他，就跟主人借馬，往薩邁拉逃。|He thought that she was threatening him. So he borrowed his master's horse, and fled to Samarra.
a|idle|主人去市場找死神，問她為什麼要嚇他的僕人。|The master went to the market, to ask Death why she'd frightened his servant.
a|surprised|死神說：「我沒有兇他。我是嚇了一跳。我們約好今天晚上見面，在薩邁拉。」|"I wasn't threatening him," said Death. "He gave me a start. We've got an appointment tonight. In Samarra."
@nadir
g|surprised|我想了好幾天！她如果沒有嚇一跳，他就不會去薩邁拉！那她約的是誰？！|I've been thinking about it for days! If she hadn't been startled, he'd never have gone! So who was she meeting?!
g|happy|快說。我筆記本都畫滿圈圈了。|Go on. My notebook's full of circles.
@ahd
g|idle|馬還在跑。我記得停在那裡。|The horse was still running. That's where you left it.
g|idle|說吧。我想知道他有沒有回頭。|Go on. I want to know if he ever looked back.
@vellamo
g|surprised|我那天回家，在路上看到一個穿灰衣服的，馬上繞到另一條街！|On my way home I saw somebody in grey, and I went right round by another street!
g|happy|結果是賣麵粉的！好了，快說後來！|It was the flour seller! Right. What happens?
@mizan
g|idle|一個表情，看錯了。後來就跑了那麼遠。|He misread one look, and he ran all that way.
g|happy|我最近看人，都多看一下。|I've been looking at people a little longer.
@chandani
g|nervous|那匹馬現在還好嗎？有沒有喝水？|Is the horse all right? Has he had any water?
g|happy|還有那個揮手的小孩！我一直在想他！|And that boy who was waving! I keep thinking about him!
@shirin
g|sad|我第一次聽完就想哭了！他越跑越近耶！|I wanted to cry the first time! The harder he ran, the closer he got!
g|nervous|手帕準備好了。|I've got my handkerchiefs.

# 1
s|market-stall
a|idle|巴格達有一位商人，家裡有一個年輕的僕人。僕人每天早上都去市場買東西。|There was a merchant in Baghdad who had a young servant. Every morning the servant went to market for him.
a|happy|那天的市場好擠。賣魚的在喊，賣布的也在喊，小孩從大家的腿中間鑽過去。|It was very crowded that day. The fish seller was shouting, and the cloth seller was shouting, and children ran about between people's legs.
a|surprised|有人撞了他一下。他回過頭，看到一個穿灰色衣服的女人。|Somebody bumped into him. He turned round, and there was a woman in grey.
a|nervous|他一看就知道她是誰。沒有人告訴他。那種事，看到就會知道。|He knew who she was. Nobody told him. It's the sort of thing you know when you see it.
a|nervous|是死神。她也看著他。她舉起一隻手，臉上的表情變了。|It was Death. She was looking at him, too. She raised one hand, and her face changed.
q|你覺得，那是什麼表情？|What do you think was in her face?
o|她在生氣|She was angry
a|nervous|生氣。僕人也是這樣想的。他覺得，她舉手是要抓他。|Angry. That's what the servant thought. He thought that she'd raised her hand to grab him.
o|她嚇了一跳|She was startled
a|surprised|嚇一跳？死神也會嚇一跳嗎？你先記著。僕人想的跟你不一樣，他覺得她在生氣。|Startled? Can you startle Death? Hold on to that. The servant didn't think so. He thought that she was angry.
o|她有一點難過|She was a little sad
a|idle|難過……好像也有可能。僕人沒有想到這個。他覺得她在生氣。|Sad… She might have been. That never occurred to the servant. He thought that she was angry.
q|end
r
a|nervous|他沒有再看第二眼。籃子掉在地上，洋蔥滾得到處都是，他轉身就跑。|He didn't look twice. He dropped his basket, and the onions rolled everywhere, and he turned and ran.
a|happy|我總會想到那些洋蔥。後來有一位老太太，把它們一顆一顆撿起來，放回籃子裡。|I always think of those onions. An old lady picked them up afterwards, one by one, and put them back in the basket.
@nadir
g|idle|他只看了一眼，就決定是生氣。只有一筆資料。|He took one look, and decided that she was angry. That's only one piece of evidence.
g|nervous|不過如果是我，我大概也不會留下來看第二筆。|I don't suppose that I'd have stayed for a second one, though.
@ahd
g|idle|有人舉手，先看手上有沒有東西。她有嗎？|When someone raises a hand, you look to see if there's anything in it. Was there?
a|idle|沒有。空的。|No. It was empty.
g|idle|……那我不會跑。我會問她要做什麼。|…Then I wouldn't run. I'd ask her what she wanted.
@vellamo
g|idle|在外面做生意，最怕看錯臉。我把「牙齒痛」看成「不喜歡」，少賣了一車。|The worst thing in my trade is misreading a face. I took a toothache for a no, once, and lost a whole cartload.
g|happy|後來我都先問：「您是哪裡不舒服？」|Now I always ask first. "Is something hurting you?"
@mizan
g|idle|臉會動。他只看到其中一下。|A face moves. He only saw one moment of it.
g|happy|洋蔥滾開的樣子一定很好看。大家都在躲，只有老太太彎下來。|The onions must have looked lovely, rolling away. Everybody jumped back, and only the old lady bent down.
@chandani
g|happy|老太太好好！我也會幫忙撿！|What a nice old lady! I'd have helped her!
g|idle|有些驢子看起來很兇，其實是牙齒長長的，嘴巴閉不起來。|Some donkeys look fierce. But it's only that they've got long teeth, and can't shut their mouths.
@shirin
g|nervous|我也會跑！我還會尖叫！|I'd have run, too! And I'd have screamed!
g|idle|可是我常常也被看錯。我在算錢的時候，大家都以為我在生氣。|But people are always misreading me, too. When I'm counting, they think I'm cross.

# 2
s|private-courtyard
a|nervous|僕人一路跑回家，臉白得像紙。他抓著主人的袖子，話都說不清楚。|The servant ran all the way home, as white as paper. He clutched his master's sleeve, and could hardly speak.
a|nervous|他說：「主人！我看到死神了！她瞪我，還要抓我！借我一匹馬，求求你！」|"Master!" he said. "I've seen Death! She glared at me, and tried to grab me! Lend me a horse, I beg you!"
a|idle|主人很喜歡這個年輕人。他沒有笑他，也沒有問東問西。|The master was fond of the young man. He didn't laugh, and he didn't ask a lot of questions.
a|happy|他牽出家裡最快的一匹馬，又塞了一袋麵包給他，說：「快去。不要擔心我。」|He led out the fastest horse he had, and pushed a bag of bread into his hands. "Go," he said. "Don't worry about me."
q|僕人決定逃去哪裡？|Where did the servant decide to go?
o|躲在主人家的地窖|Down in the master's cellar
a|happy|地窖！很近，又涼。可是他覺得，死神一定會先找家裡。|The cellar! It's close, and it's cool. But he thought that Death was sure to look at home first.
a|surprised|他要去薩邁拉。那是另一座城，在北邊，馬跑一整天，天黑以前才到得了。|He'd go to Samarra. It's another city, to the north. It'd take the horse all day to get there before dark.
o|另一座城，薩邁拉|To another city, Samarra
a|surprised|薩邁拉，對了！在北邊，馬要跑一整天。他心想：「那裡沒有人認識我，死神也找不到。」|Samarra is right! It's to the north, a whole day's ride. Nobody knew him there, he thought. Death would never find him.
o|坐船到海上去|Out to sea on a boat
a|happy|坐船！海好大，很難找。可是巴格達離海好遠，還要等船。他一刻都不想等。|A boat! The sea's a big place to look. But it's a long way from Baghdad, and he'd have to wait. He couldn't bear to wait.
a|surprised|他要去薩邁拉。那是另一座城，在北邊，馬跑一整天，天黑以前才到得了。|He'd go to Samarra. It's another city, to the north. It'd take the horse all day to get there before dark.
q|end
r
a|nervous|他抱了主人一下，跳上馬。門還沒有開好，他就衝出去了。|He gave his master a hug, and jumped on. The gate wasn't even properly open before he was through it.
a|idle|薩邁拉有一座高高的塔，路繞在外面，一圈一圈轉上去。他小時候聽人說過，一直想去看。|There's a tall tower in Samarra, with a path that winds round and round the outside. He'd heard about it when he was small, and had always wanted to see it.
@nadir
g|happy|那座塔我知道！外面是螺旋的！我也想去！|I know that tower! It's a spiral on the outside! I want to go, too!
g|idle|不過，為什麼死神會找不到薩邁拉？她應該有地圖吧。|But why wouldn't Death be able to find Samarra? I expect that she's got a map.
@ahd
g|happy|主人什麼都沒有問，先給馬。這個人好。|He didn't ask any questions. He got him the horse. That's a good man.
g|idle|還有麵包。怕到那種樣子的人，不會記得帶吃的。|And the bread. When you're that frightened, you don't remember to bring food.
@vellamo
g|surprised|最快的馬，馬上就借？！沒有押金？！|His fastest horse, just like that?! No deposit?!
g|happy|……這個主人，我想認識。|…I'd like to know that man.
@mizan
g|idle|他一直想去看那座塔。今天剛好可以去。|He'd always wanted to see that tower. And today he can.
g|idle|只是他今天不是要去看塔。|Only today he isn't going there to see it.
@chandani
g|nervous|馬要跑一整天？！中間要休息！要喝水！要走一走！|The horse has got to run all day?! He needs a rest! And water! And a bit of a walk!
g|happy|主人給了麵包，那有沒有給蘿蔔？|He gave him bread. Did he give him any carrots?
@shirin
g|sad|「不要擔心我」……他自己也會怕啊，死神就在同一個城裡……|"Don't worry about me…" He must have been frightened, too. She was in the same city…
g|happy|我們錢莊的主管只會說：「你的工作誰做？」|My manager would just say, "And who's going to do your work?"

# 3
s|caravan-road
a|idle|馬跑出城門，跑過田，跑過一排一排的棕櫚樹。他一直看著前面。|The horse galloped out of the gate, past the fields, and past row after row of palm trees. He kept his eyes on the road ahead.
a|idle|有一群人在樹下吃午飯，對他喊：「來坐一下吧！」他沒有聽見。|Some people were having their lunch under a tree. "Come and sit down!" they called. He didn't hear.
a|idle|河邊有好多白色的鳥，一起飛起來。他也沒有看見。|A great flock of white birds flew up from the river. He didn't see that, either.
a|nervous|後面有聲音。他回頭看了一下。好遠的地方，有一個小孩一邊跑，一邊對他揮手。|There was a noise behind him. He glanced back. A long way off, a small boy was running after him, waving.
a|nervous|他想：「又是一隻舉起來的手！一定是她叫來的！」他把馬騎得更快了。|"Another raised hand!" he thought. "She must have sent him!" And he rode even faster.
q|那個小孩為什麼揮手？|Why was the boy waving?
o|想要搭他的馬|He wanted a ride
a|happy|搭馬！我小時候看到馬，也會這樣。可是這個小孩手上，拿著一樣東西。|A ride! I'd have wanted one, at that age. But this boy had something in his hand.
a|surprised|是那袋麵包。它從馬背上掉下來了，小孩想還給他。|It was the bag of bread. It had fallen off the horse, and the boy wanted to give it back.
o|前面的路壞掉了|The road ahead was washed out
a|happy|路壞掉！那真的要快點跟他說。不過前面的路好好的。|Washed out! Then he'd really need to know. But there was nothing wrong with the road.
a|surprised|是那袋麵包。它從馬背上掉下來了，小孩想還給他。|It was the bag of bread. It had fallen off the horse, and the boy wanted to give it back.
o|他掉了東西|He'd dropped something
a|surprised|掉了東西，對了！那袋麵包，從馬背上掉下來了。小孩撿到，想還給他。|Dropped something is right! The bag of bread had fallen off the horse. The boy had picked it up, and wanted to give it back.
q|end
r
a|sad|那一天，我想他最少錯過了三件好事。小孩是我加的，他後來一直追。|I think he missed at least three good things that day. I added the boy. He went on running after him.
@nadir
g|surprised|他又看錯了！！同一個錯誤，一天兩次！！|He's done it again!! The same mistake, twice in one day!!
g|idle|因為他已經決定大家都要抓他了，所以每一隻手看起來都一樣。|He'd made up his mind that they were all after him. So every hand looked the same.
@ahd
g|idle|一直看後面，會以為每個人都在追你。|If you keep looking over your shoulder, you think that everyone's chasing you.
g|happy|那個小孩，跑步的力氣很好。|That boy's a good runner.
@vellamo
g|sad|有人請他吃午飯耶！！樹底下！！免費的！！|They asked him to lunch!! In the shade!! For nothing!!
g|idle|我在路上趕過好多次。後來想起來，記得的都是有坐下來的那幾次。|I've hurried down plenty of roads. But when I look back, the times I remember are the ones when I sat down.
@mizan
g|sad|白色的鳥，一起飛起來。他沒有看到。|All those white birds flew up, and he didn't see.
g|idle|那我幫他看。|Then I'll look at them for him.
@chandani
g|sad|小孩追得好累，他都不停下來……|The boy was running so hard, and he wouldn't stop…
g|happy|我也追過！客人忘了帶走帽子，我追了三條街！後來是騎阿芒去追的！|I've done that! Somebody left his hat behind, and I ran three streets! In the end I had to go after him on Amang!
@shirin
g|nervous|我有一次在路上聽到有人叫我，我以為是來催賬的，走超快！|I heard somebody calling me in the street, once. I thought that it was about a bill, and I walked as fast as I could!
g|happy|結果是賣糖的叔叔，說我多付了錢！|It was the man from the sweet stall. I'd paid him too much!

# 4
s|market-stall
a|idle|僕人走了以後，主人越想越生氣。這孩子這麼乖，為什麼要嚇他？|When the servant had gone, the master grew angry. He was such a good boy. Why frighten him?
a|idle|他穿上外套，自己走到市場去，要找死神說清楚。|He put on his coat, and walked to the market himself, to have it out with Death.
a|happy|他沒有看過死神。他站在人群中間，一個一個看過去。|He'd never seen her. He stood there in the crowd, and looked at them one by one.
q|他怎麼認出死神的？|How did he know which was Death?
o|只有她不趕時間|She was the only one not in a hurry
a|surprised|不趕時間，對了！大家都在擠，在喊，在算錢。只有一個人慢慢走，慢慢看。|Not in a hurry is right! They were all pushing, and shouting, and counting their money. Only one of them was strolling along, and looking at things.
o|她旁邊很冷|It was cold where she stood
a|happy|很冷！聽起來很像死神。可是那天的太陽，把她的袖子也曬得暖暖的。|Cold! That sounds like Death. But the sun was shining on her sleeves, the same as on everybody's.
a|surprised|大家都在擠，在喊，在算錢。只有一個人慢慢走，慢慢看，一點都不趕時間。|They were all pushing, and shouting, and counting their money. Only one of them was strolling along, and looking at things, in no hurry at all.
o|大家都躲著她|Everyone kept away from her
a|happy|躲著她！其實剛好相反。大家都從她旁邊擠過去，沒有人注意到她。|Kept away! It was the opposite. They all pushed right past her, and nobody noticed.
a|surprised|大家都在擠，在喊，在算錢。只有一個人慢慢走，慢慢看，一點都不趕時間。|They were all pushing, and shouting, and counting their money. Only one of them was strolling along, and looking at things, in no hurry at all.
q|end
r
a|happy|她站在賣無花果的攤子前面，挑了好一會兒，拿起一顆最軟的。|She was at the fig stall. She took her time choosing, and picked up the softest one.
a|idle|主人走過去。他的手在發抖，可是他還是走過去了。|The master went up to her. His hands were shaking. But he went.
a|happy|無花果是我自己加的。我想，她走那麼多路，也會想吃甜的。|I made up the figs. She does so much walking. I thought that she might like something sweet.
@nadir
g|happy|死神也要排隊買無花果！那我比較不怕了！|Even Death has to queue for figs! I'm not so scared of her now!
g|idle|不趕時間……因為她知道每件事是幾點。只有不知道的人才會趕。|She isn't in a hurry… because she knows when everything happens. It's only people who don't know that hurry.
@ahd
g|happy|手在發抖，還是走過去。我敬他一杯。|His hands were shaking, and he still went. I'll drink to him.
g|idle|（把茶杯舉高了一點）|(raising her cup a little)
@vellamo
g|happy|賣無花果的一定不知道自己接到多大的客人！|I bet the fig seller never knew what a customer he'd got!
g|nervous|如果是我的攤子……我會說「送您，不用錢」。然後手一直抖。|If it had been my stall… I'd have said, "It's on the house." And my hands wouldn't have stopped shaking.
@mizan
g|happy|她會挑最軟的。她懂。|She chose the softest. She knows about figs.
g|idle|市場裡，只有她在看東西。其他人都在看錢。|She was the only one there who was looking at things. The rest were looking at their money.
@chandani
g|happy|主人自己去找死神，因為她嚇到他家的小孩！我也會去！|He went to find her himself, because she'd frightened his boy! I'd go, too!
g|angry|誰嚇小黑，我就去找誰！就算是死神也一樣！|If anyone frightens Blackie, I go and find them! Even if it's Death!
@shirin
g|sad|這個主人怎麼這麼好……我要換工作……|Why's he so nice… I want to work for him…
g|happy|而且死神自己一個人逛街吃無花果，忽然有一點可愛。|And there's Death, all by herself, buying a fig. She's rather sweet, all of a sudden.

# 5
s|market-stall
a|idle|主人說：「你今天早上，為什麼要兇我的僕人？他還那麼年輕。」|"Why did you threaten my servant this morning?" said the master. "He's so young."
a|surprised|死神放下無花果，看著他，好像聽不懂。她說：「兇他？我沒有兇他。」|Death put down her fig, and looked at him as if she didn't understand. "Threaten him?" she said. "I didn't."
a|idle|主人說：「你舉起手，還瞪他。」|"You raised your hand," he said, "and glared at him."
a|nervous|死神想了想，有點不好意思，說：「那不是瞪。那是我嚇了一跳。」|Death thought about it. She looked a little embarrassed. "That wasn't a glare," she said. "He gave me a start."
q|死神為什麼會嚇一跳？|Why was Death startled?
o|她沒想到有人看得到她|She didn't think that anyone could see her
a|happy|看得到她！嗯，這個也會嚇到。可是主人現在也看著她，她很習慣。|See her! That would give anyone a start. But the master was looking at her now, and she didn't mind that.
a|surprised|她翻開一本小本子，說：「我看到他在巴格達，好奇怪。我們約好今天晚上見面，在薩邁拉。」|She opened a little book. "I was surprised to see him in Baghdad," she said. "We've got an appointment tonight. In Samarra."
o|她把他認錯了|She'd taken him for someone else
a|happy|認錯人！如果是這樣就好了。她翻開一本小本子，看了又看。沒有認錯。|Someone else! I wish that she had. She opened a little book, and looked, and looked again. It was him.
a|surprised|死神說：「我看到他在巴格達，好奇怪。我們約好今天晚上見面，在薩邁拉。」|"I was surprised to see him in Baghdad," she said. "We've got an appointment tonight. In Samarra."
o|他今天不應該在那裡|He wasn't supposed to be there that day
a|surprised|不應該在那裡……對了。她翻開一本小本子，指著上面的字。|He wasn't supposed to be there… That's right. She opened a little book, and pointed to a line.
a|surprised|死神說：「我看到他在巴格達，好奇怪。我們約好今天晚上見面，在薩邁拉。」|"I was surprised to see him in Baghdad," she said. "We've got an appointment tonight. In Samarra."
q|end
r
a|sad|我第一次讀到這一句，把書合起來，過了一下才又打開。|The first time I read that line I had to shut the book. It was a little while before I opened it again.
a|sad|主人沒有說話。那匹最快的馬，是他借的。|The master didn't say anything. It was he who'd lent him the fastest horse.
@nadir
g|surprised|……等一下。等一下等一下。他是因為看到她，才去薩邁拉的！|…Wait. Wait, wait. He only went to Samarra because he saw her!
g|nervous|可是她是因為他要去薩邁拉，才嚇一跳的！哪一個先？！頭好痛！|But she was only startled because he was supposed to be in Samarra! Which comes first?! It's making my brain hurt!
@ahd
g|headache|……|…
g|idle|手是空的。我就說，應該要問她。|Her hand was empty. I said that he should've asked.
@vellamo
g|surprised|……我手臂上的毛全部站起來了。|…All the hairs on my arms are standing up.
g|idle|好厲害的一句台詞。這麼短。說的人還拿著無花果。|What a line. And it's so short. And she's got a fig in her hand when she says it.
@mizan
g|idle|原來是嚇一跳。|So she was startled.
g|sad|他看錯了一張臉。如果再看一下，就會看到了。|He misread one face. If he'd looked a moment longer, he'd have seen.
@chandani
g|sad|不要去！！快回來！！馬馬，轉彎！！|Don't go!! Come back!! Turn round, horse!!
g|nervous|追不上了嗎？叫小孩再跑快一點！|Is it too late to catch him? Tell that boy to run faster!
@shirin
g|surprised|所以他越跑……就越近……？！|So the further he runs… the closer he gets…?!
g|sad|不行，我要先用第一條手帕。|No, I need the first handkerchief.

# fork
a|idle|太陽快下山了。僕人已經看得到薩邁拉的塔，一圈一圈的，在天空前面。|The sun was going down. The servant could already see the tower of Samarra, winding up against the sky.
a|idle|後來怎麼樣，有三種說法。你選。|There are three ways to go on from there. You choose.

# end samarra
s|caravan-road-dusk
a|idle|他到了。城門開著，沒有人追來。他從馬上下來，腿都軟了。|He'd made it. The gate stood open, and nobody had followed him. He got down from the horse, and his legs nearly gave way.
a|happy|他先給馬喝水。然後他自己也彎下來，喝了好大一口。|He gave the horse a drink first. And then he bent down, and took a great gulp himself.
a|idle|井邊已經坐了一個人，穿著灰色的衣服。|There was somebody already sitting by the well, in grey.
a|surprised|她說：「你早上嚇了我一跳。」他愣了一下，說：「你也嚇了我一跳。」|"You gave me a start this morning," she said. He stared at her. "You gave me one, too," he said.
a|idle|她把一袋麵包放在他旁邊。「有個小孩追了你一天，追不到，請我帶來。」|She put down a bag of bread beside him. "A little boy ran after you all day," she said. "He couldn't catch you, so he asked me to bring it."
a|sad|他看著麵包，說：「我可以先吃完嗎？」她說：「可以。我不趕時間。」|He looked at the bread. "May I finish this first?" he said. "Of course," she said. "I'm in no hurry."
a|happy|他一邊吃，一邊抬頭看那座塔。太陽最後的光，正好一圈一圈，走到塔的上面。|He ate, and he looked up at the tower. The last of the sun was winding round it, up and up, to the very top.
a|idle|他說：「原來是這個樣子。真好看。」後來天黑了，他們就一起走了。|"So that's what it looks like," he said. "It's beautiful." And then it was dark, and they left together.
@after
a|idle|老版本停在死神那句話，沒有說薩邁拉的晚上。麵包和塔，是我自己加的。|The old versions end with what Death says. They never tell you about the night in Samarra. The bread and the tower are mine.
a|sad|還有那個小孩，跑了一整天。我讓死神跟他說：「你做得很好，回家吧。」|And that little boy had run all day. I had Death say to him, "You did well. Go home now."
@nadir
g|sad|他終於看到塔了。|He got to see the tower.
a|sad|嗯。|Mm.
g|idle|我本來想算，他要怎麼做才逃得掉。算了好幾種，都不行。|I was trying to work out how he could have got away. I tried lots of ways. None of them work.
g|idle|後來我想，題目可能不是這個。題目是，那一天要怎麼過。|And then I thought, perhaps that isn't the question. Perhaps the question's how to spend the day.
a|surprised|……Nadir。|…Nadir.
g|happy|我會去吃那個午飯！樹底下的！然後看鳥！然後再去看塔！|I'd have had that lunch! Under the tree! And looked at the birds! And then gone to see the tower!
g|nervous|姊，你今天可以不要太早睡嗎？我們喝完這壺。|Sis, do you have to go to bed early tonight? Let's finish the pot.
@ahd
g|idle|她等他吃完。|She let him finish.
a|idle|嗯。|Mm.
g|idle|我以為會很可怕。沒有。|I thought it'd be frightening. It wasn't.
g|idle|有話要今天說。有想看的東西，今天去看。|If you've got something to say, say it today. If there's something that you want to see, go today.
a|idle|你有想說的嗎？|Is there anything that you want to say?
g|happy|……你的茶很好喝。以前沒有說過。|…I like your tea. I've never told you.
a|happy|你每次都喝完。我知道。|You always finish it. I knew.
g|happy|嗯。還是要說。|Mm. It still ought to be said.
@vellamo
g|sad|「原來是這個樣子」……他跑了一整天，最後一刻才抬頭……|"So that's what it looks like…" He ran all day, and he only looked up at the very end…
a|sad|嗯。|Mm.
g|idle|我也是啦。去過好多城，有些只記得倉庫在哪裡。|I'm no better. I've been to so many cities, and all I remember of some of them is where the warehouse is.
g|happy|我決定了！下次每到一個城，第一件事，先找一個高的地方坐下來！|I've made up my mind! From now on, in every city, the first thing I'll do is find somewhere high up, and sit down!
a|happy|生意呢？|What about business?
g|happy|生意不趕時間！……好吧，趕一點點。坐一杯茶的時間！|Business isn't in a hurry! …All right, it is a bit. I'll sit for one cup of tea!
@mizan
g|idle|光走到塔的上面。那個時候，他有在看。|The light went up to the top of the tower. And he was looking.
a|idle|嗯。|Mm.
g|idle|那一天前面的都沒有看到。可是最後這個，他看得很清楚。|He missed everything else that day. But he saw that very clearly.
g|happy|有看到一個，就不是空的一天。|If you've seen one thing, it wasn't an empty day.
a|sad|你覺得一個就夠了嗎？|Is one enough, do you think?
g|idle|不夠。可是有。|No. But it's one.
g|happy|（看了看窗戶，又看了看桌子）我今天已經有四個了。|(looking at the window, and then at the table) I've got four already today.
@chandani
g|sad|他有先給馬喝水……他是好人……|He gave the horse a drink first… He was a good man…
a|sad|嗯，他有。|Yes. He was.
g|idle|棚子裡的老驢子要走的時候，我都會坐在旁邊。不用做什麼。坐著就好。|When one of our old donkeys is going, I always sit beside it. You needn't do anything. You just sit there.
g|idle|死神也有坐著等他吃完。那她應該不是壞人。|Death sat there, too, and let him finish. So I don't think that she's bad.
a|idle|我也這樣想。|I don't, either.
g|happy|馬後來呢？有人帶牠回家嗎？|What about the horse? Did somebody take him home?
a|happy|那個小孩帶的。騎著回去的。|The boy did. He rode him all the way.
g|happy|他本來就想騎！我就知道！|He'd wanted a ride all along! I knew it!
@shirin
g|sad|「我可以先吃完嗎」……「我不趕時間」……嗚……|"May I finish this first…" "I'm in no hurry…" Oh…
a|sad|第二條手帕？|Is that the second handkerchief?
g|sad|第三條了……可是好奇怪，我不是很難過的那種哭……|The third… But it's funny. It isn't the sad sort of crying…
g|idle|他們兩個坐在那裡，好像朋友一樣。跑了一整天，最後才發現不用跑。|They sat there like friends. He'd run all day, and in the end he needn't have run at all.
a|idle|嗯。|Mm.
g|happy|我明天要寫信給媽媽。本來想下個禮拜再寫的。明天就寫。不對，今天晚上！|I'm going to write to my mother tomorrow. I was going to leave it till next week. I'll do it tomorrow. No, tonight!

# end late
s|caravan-road-dusk
a|idle|快到城門了，馬慢了下來。後面好遠好遠的地方，有人在喊。聲音都啞了。|He was almost at the gate, and the horse had slowed down. Far, far behind him somebody was calling. The voice had gone quite hoarse.
a|nervous|他想繼續走。可是那個聲音，一點都不像死神。他回頭，這次看了第二眼。|He wanted to ride on. But it didn't sound like Death at all. He looked back. And this time he looked twice.
a|surprised|是一個小孩，一跛一跛的，手上抱著一袋麵包。他追了一整天。|It was a little boy, limping, with a bag of bread in his arms. He'd been running all day.
a|sad|小孩說：「你、你的麵包……」說完就坐在地上，站不起來了。他家在好遠的後面。|"Y-your bread…" said the boy. And then he sat down in the road, and couldn't get up again. His home was a very long way back.
a|idle|僕人看看城門，又看看小孩。天快黑了。他把小孩抱上馬，轉過頭，往回走。|The servant looked at the gate, and he looked at the boy. It was nearly dark. He lifted him on to the horse, and turned round, and went back.
s|farmland
a|happy|小孩的媽媽一直說謝謝，一定要他吃了晚飯再走。等他走到薩邁拉，已經是第二天早上了。|The boy's mother thanked him over and over. She wouldn't let him go without his supper. By the time he got to Samarra, it was the next morning.
s|caravan-road
a|surprised|井邊坐著一個穿灰色衣服的人，正在打瞌睡。她醒過來，翻開本子，那一行字不見了。|There was somebody in grey sitting by the well, fast asleep. She woke, and opened her book. The line had gone.
a|happy|她說：「你遲到了。」他說：「對不起。」她想了想，說：「沒關係。我再找時間。你先去吃早餐。」|"You're late," she said. "I'm sorry," he said. She thought it over. "Never mind," she said. "I'll find another time. Go and have your breakfast."
@after
a|idle|老版本裡，沒有人逃得掉。可是《塔木德》還有一個故事，說有人分了一碗飯給窮人，本來那天會死，後來沒有。|In the old versions nobody gets away. But there's another story in the Talmud. Somebody was going to die that day. But she gave her dinner to a poor man, and she didn't.
a|happy|我把兩個故事接在一起，這是我自己加的。做好事不一定每次都來得及。可是我想要有一次。|I joined the two stories up. That's my own doing. A kindness can't always be in time. But I wanted it to be, just once.
@nadir
g|happy|遲到！！遲到救了他！！我就知道遲到有用！！|He was late!! Being late saved him!! I always knew that it was good for something!!
a|happy|你不可以跟講師這樣說。|You can't tell your lecturer that.
g|happy|我是因為幫助小孩才遲到的！……好吧，我是因為睡過頭。|I was late because I was helping a child! …All right, I overslept.
g|idle|姊，他早上看了一眼就跑。晚上看了第二眼。差別只有這樣。|Sis, in the morning he looked once, and ran. In the evening he looked twice. That's the only difference.
a|surprised|……對。只有這樣。|…Yes. That's all it was.
g|happy|第二筆資料救了一條命！我要寫在筆記本第一頁！|The second piece of evidence saved a life! I'm putting that on the first page of my notebook!
@ahd
g|happy|他轉回去了。|He turned back.
a|happy|嗯。|Mm.
g|idle|那個時候，他以為轉回去會死。他還是轉了。|And he thought that turning back would kill him. He did it anyway.
g|idle|所以不是運氣。|So it wasn't luck.
a|idle|他不知道本子上的字會不見。|He didn't know that the line would disappear.
g|happy|不知道才算。知道的話，誰都會。|That's why it counts. If they knew, anyone would.
g|happy|這個結尾，我喜歡。你加得好。|I like this ending. It's good that you put it in.
@vellamo
g|happy|哈哈哈哈！！死神等到睡著！！|Ha ha ha!! Death fell asleep waiting for him!!
a|happy|她等了一整個晚上。|She'd waited all night.
g|happy|「你遲到了。」「對不起。」這兩句太好笑了！我要在客棧演這段！|"You're late." "I'm sorry." That's so funny! I'm going to do that bit at the inn!
g|idle|我等客人的時候也這樣。等到最後都忘了要生氣，只想叫他去吃飯。|I get like that when I'm waiting for a customer. In the end I forget to be cross. I just want him to go and eat something.
a|happy|你演死神，誰演僕人？|If you're Death, who's the servant?
g|happy|駱駝！牠每次都遲到！|My camel! He's always late!
@mizan
g|happy|字不見了。那一行現在是空的。|The line had gone. So now there's a space.
a|happy|嗯。|Mm.
g|idle|他可以自己寫了。|He can write in it himself.
a|idle|你覺得他會寫什麼？|What do you think he'll write?
g|happy|早餐。|Breakfast.
g|idle|然後去看那座塔。他今天是真的去看塔了。|And then he'll go and see the tower. This time, that's really what he's there for.
@chandani
g|happy|耶！！！小孩追到了！！！馬也慢下來了！！！|Hooray!!! The boy caught him!!! And the horse got to slow down!!!
a|happy|你剛才叫他跑快一點，他聽到了。|You told him to run faster. He must have heard.
g|happy|我有幫忙！！|I helped!!
g|idle|迷路的小驢子，我都會抱回去。有時候很遠，天都黑了。可是不能放在那裡啊。|When I find a lost little donkey, I always carry it home. Sometimes it's a long way, and it gets dark. But you can't just leave it there.
a|idle|你有想過自己會怎麼樣嗎？|Do you ever think about what might happen to you?
g|happy|沒有！那時候只有想牠！跟他一樣！|No! I only think about the donkey! Just like him!
@shirin
g|surprised|不見了？！字不見了？！他不會死？！|It's gone?! The line's gone?! He isn't going to die?!
a|happy|今天不會。|Not today.
g|happy|啊啊啊啊太好了！！！我四條手帕都準備好了，結果是用來擦高興的！！！|AAAAH! I'm so glad!!! I had four handkerchiefs ready, and they're all for happy tears!!!
g|idle|而且她說「我再找時間」。好像在改約會。|And she said, "I'll find another time." It's like changing a date.
g|happy|以後有人遲到，我都不罵了！說不定他剛剛抱一個小孩回家！|I'm never going to scold anyone for being late again! They might have been carrying a child home!
a|happy|你的主管也是嗎？|Even your manager?
g|idle|……他沒有。他那個是睡過頭。|…Not him. He overslept.

# end wind
s|palace-hall
a|idle|在更老的說法裡，僕人的主人，是所羅門國王。大家都說連風都聽他的話。|In an older telling, the man runs to King Solomon. They say that even the wind did as he told it.
a|nervous|那個人跑進王宮，嘴唇都發青了，說：「死神瞪了我一眼！叫風把我送走！越遠越好！」|He came running into the palace, and his lips had gone blue. "Death glared at me!" he said. "Tell the wind to carry me off! As far as it can!"
a|idle|國王說：「你要去哪裡？」他說：「印度！」那是他想得到最遠的地方。|"Where do you want to go?" said the king. "India!" said the man. It was the furthest place that he could think of.
s|sky|wind
a|surprised|國王招了招手。風把他抱起來，飛過海，飛過山，不到一天就放在印度的地上。|The king beckoned. The wind picked him up, and flew him over the sea and the mountains. In less than a day it set him down in India.
s|palace-hall-dusk
a|idle|第二天，死神來見國王。國王問：「你為什麼要瞪那個可憐的人？」|The next day Death came to see the king. "Why did you glare at that poor man?" he said.
a|surprised|死神說：「我沒有瞪他。我是想不通。我那天要在印度見他，可是他還在這裡。」|"I didn't," said Death. "I was puzzled. I was supposed to meet him in India that day. And there he was, still here."
a|surprised|「我還在想，就算他有一百對翅膀，也來不及啊。」|"I was thinking that if he'd had a hundred pairs of wings, he'd never have got there in time."
a|sad|國王低下頭，看著自己招過手的那隻手。|The king bowed his head, and looked at the hand that he'd beckoned with.
@after
a|sad|最後那一句是我自己加的。詩裡沒有寫國王後來怎麼想。|I added that last line. The poem doesn't say how the king felt.
a|idle|我想到借馬的主人，也想到國王。他們都是因為心軟，才幫忙的。|It made me think of the master with the horse, and the king. They only helped because they were kind.
@nadir
g|surprised|死神自己也算不出來？！她那天在想他要怎麼過去？！|Even Death couldn't work it out?! She was worrying about how he'd get there?!
a|happy|嗯。她想了一整天。|Mm. She'd thought about it all day.
g|happy|一百對翅膀，一個時辰可以飛多遠……我可以算給她……|A hundred pairs of wings. How fast would that go… I could work it out for her…
g|idle|不過國王好可憐。他不知道。他只有聽到一半的資料。|I'm sorry for the king, though. He didn't know. He'd only been told half of it.
a|sad|如果他知道呢？|And if he had known?
g|idle|……那他要跟那個人說嗎？我想不出來。這題好難。我先不寫答案。|…Would he have to tell the man? I can't work that out. It's a hard one. I'll leave it blank for now.
@ahd
g|idle|國王沒有做錯。|The king didn't do anything wrong.
a|sad|他覺得是他送他去的。|He thinks that it was he who sent him.
g|idle|有人來求救，臉都白了。你不會先問清楚。你先幫。|Somebody comes to you for help, as white as a sheet. You don't stop to ask questions. You help.
g|idle|後來變成怎樣，不是他給的。他給的是馬，是風。|What came of it isn't what he gave. He gave him a horse. He gave him the wind.
a|surprised|……我想把這句，說給國王聽。|…I'd like to tell the king that.
g|happy|好。順便跟主人說。他也在等。|Do. And tell the master, too. He needs to hear it.
@vellamo
g|surprised|一天到印度？！坐風的？！一張票多少錢？！|India in a day?! By wind?! How much is a ticket?!
a|happy|不用錢。國王請的。|It was free. The king paid.
g|sad|結果是去那裡……這種便宜，還是不要貪好了。|And look where it took him… Perhaps I won't be greedy, after all.
g|idle|我給過人一張地圖，好好心的，結果他在那條路上被雨困了十天。我難過好久。|I gave somebody a map, once. I meant it kindly. And the rains caught him on that road, and he was stuck for ten days. I felt awful.
a|idle|他有怪你嗎？|Did he blame you?
g|happy|沒有！他說那十天，他學會了煮扁豆！還請我吃！|No! He said that he'd learned to cook lentils! He even made me some!
@mizan
g|idle|同一隻手。招一下，風就來了。|It was the same hand. He beckoned, and the wind came.
a|sad|他現在覺得那隻手很重。|I think that it feels heavy to him now.
g|idle|嗯。我有時候畫完一張，也會這樣看手。|Mm. I look at my hand like that, sometimes, when I've finished a drawing.
g|idle|不知道它把人帶到哪裡去了。|I don't know where it's taken people.
a|idle|你會想收回來嗎？|Do you wish that you could take it back?
g|idle|收不回來。風走了。|You can't. The wind's gone.
g|happy|可是那個人飛過了海，也飛過了山。他是所有版本裡，看到最多東西的一個。|But that man flew over the sea, and over the mountains. In all the versions, he's the one who saw the most.
@chandani
g|surprised|印度！！那是我家那邊耶！！|India!! That's where I come from!!
a|happy|對喔！|Oh, so it is!
g|happy|那他到的時候，會有人給他喝椰子水！我們那邊的人都會！|Then somebody would have given him some coconut water when he got there! They always do, where I come from!
g|idle|國王不要難過。他怕怕的來，國王有抱抱他，叫風帶他去他想去的地方。|The king shouldn't be sad. The man came to him all frightened. And the king was kind, and sent him where he wanted to go.
a|sad|你覺得那樣就好了嗎？|Do you think that's enough?
g|idle|嗯。牠們最後的時候，我也只能做這樣。|Mm. When it's their time, that's all I can do for them, too.
g|happy|這樣就很多了。|And it's quite a lot.
@shirin
g|sad|國王看自己的手……不要看啦……不是你的錯……|He's looking at his hand… Oh, don't… It isn't your fault…
a|sad|嗯。|Mm.
g|idle|有個客人急著領錢，要去看他的老師。我幫他插隊，辦得好快。後來他沒有趕上。|There was a customer who had to have his money at once, to go and see his old teacher. I put him to the front, and did it as fast as I could. He was still too late.
g|sad|我想了好久，是不是我哪裡弄錯了。|I kept wondering if I'd done something wrong.
a|idle|後來呢？|And then?
g|happy|他回來跟我說謝謝。他說：「那天只有你這裡是快的。」|He came back to thank me. "That day," he said, "yours was the only place that hurried."
g|sad|所以國王，那個人在風裡面，一定也有說謝謝。只是風太大了，你沒有聽到。|So, Your Majesty, I'm sure that man said thank you, up there in the wind. It was only too loud for you to hear.
`
});
