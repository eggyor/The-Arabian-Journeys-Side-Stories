/* 〈是誰害了說笑話的人〉 接力故事(relay):六段各說給一位固定的朋友聽,集滿六段才有結局。
   寫法見 docs/故事寫作規範.md「接力故事」,寫完跑 node tools/check_story.js
   真相:他一直活著,魚刺卡在喉嚨。每段都藏了一個線索。標題、介紹、出處都不可以說破。 */
TEA.stories.push({
  id: 'whose-fault', relay: true,
  title: '是誰害了說笑話的人|Who Killed the Jester?',
  blurb: '國王最喜歡的說笑話的人，天亮時倒在街上。有人被抓了，又有人喊：「等一下，是我！」六個人，六種說法。|At dawn, the king\'s favourite jester is found lying in the street. A man\'s arrested. Then somebody shouts, "Wait, it was me!" Six people, and six accounts.',
  region: 'arab', place: '《一千零一夜》|The Arabian Nights',
  origin: '出自《一千零一夜》。有的版本說是發生在喀什噶爾，有的說是在更東邊的國家。原本是一個大故事，裡面的人為了活命，又各說了一個故事給國王聽，一層包著一層。|From the Arabian Nights. Some versions set it in Kashgar, and others in a kingdom farther east. It\'s one long tale with others inside it, because the people in it have to tell the king a story each to save their lives.',
  history: '原本的順序是從晚上說到早上。Ariadne 倒過來說，從早上往回查，一次只問一件事：他是從哪裡來的？證人說的話，有一些細節是她補上的。原本的書會笑這個人的身體，她把那些都拿掉了。|The original runs from night to morning. Ariadne tells it backwards, from the morning, and asks one thing at a time: where did he come from? Some of the details in the accounts are hers. The old book makes fun of the man\'s body, and she\'s left all that out.',
  parts: ['隊長', '商人', '管家', '醫生', '女僕', '裁縫'],
  chapters: [
    { guest: 'ahd', title: '隊長的說法|The Captain\'s Account', clue: '天亮時，商人在街上打一個人，那個人已經不動了。抬走的時候，他的手還會晃。|At dawn the merchant was hitting a man who no longer moved. When they carried him off, his arm was still swinging.' },
    { guest: 'mizan', title: '商人的說法|The Merchant\'s Account', clue: '那個人本來就靠在牆邊，忽然倒在商人身上，手還勾到他的頭巾。|The man was already leaning on the wall. He fell on the merchant, and his hand caught the merchant\'s turban.' },
    { guest: 'vellamo', title: '管家的說法|The Steward\'s Account', clue: '管家以為他是小偷，打了他一下，再搬到街上。倒下去的時候，有「呃」一聲。|The steward took him for a thief, hit him, and carried him to the street. When he fell, there was a small "uh".' },
    { guest: 'nadir', title: '醫生的說法|The Doctor\'s Account', clue: '醫生在樓梯上踢倒他，用繩子從煙囪放到隔壁。繩子自己動了一下。醫生沒有檢查他。|The doctor kicked him down the stairs, and let him down next door\'s chimney. The rope gave a jerk. The doctor never examined him.' },
    { guest: 'chandani', title: '女僕的說法|The Maid\'s Account', clue: '有兩個人敲門，給了一枚銀幣就跑了。她在黑漆漆的樓梯上碰到他的手，是暖的。|Two people knocked, gave her a silver coin, and ran. On the dark stairs she touched his hand. It was warm.' },
    { guest: 'shirin', title: '裁縫的說法|The Tailor\'s Account', clue: '他在裁縫家吃飯，被魚刺噎住，就不動了。裁縫太害怕，沒有看他還有沒有呼吸。|He was having supper at the tailor\'s when a fishbone stuck in his throat, and he stopped moving. The tailor was too frightened to check his breathing.' }
  ],
  endings: [
    { id: 'truth', title: '真相|The Truth', hint: '六個人都說完了。|All six have had their say.', source: '《一千零一夜》|The Arabian Nights' }
  ],
  script: `
# 1
a|nervous|今天的故事有一點特別。我想先說給你聽。|Today's story is a bit unusual. I wanted you to hear it first.
g|idle|為什麼是我？|Why me?
a|idle|因為要判斷一個人有沒有罪。我覺得你會聽得最仔細。|Because it's about whether a man's guilty. I think you'll listen the hardest.
g|idle|……好。說吧。|…All right. Go on.
s|kashgar-window-dusk
a|idle|從前，喀什噶爾的國王身邊，有一個說笑話的人。|Once, in Kashgar, the king had a man who told him jokes.
a|happy|他帶著一個小鼓，走到哪裡唱到哪裡。國王一天沒看到他，就吃不下飯。|He carried a little drum, and sang wherever he went. If the king didn't see him for a day, he couldn't eat.
a|nervous|有一天晚上，他沒有回宮。|One night, he didn't come back to the palace.
s|market-stall-dusk
a|idle|天快亮的時候，巡邏的隊長聽到市場裡有人大叫：「抓小偷！」|Just before dawn, the captain of the watch heard someone in the market shouting, "Stop, thief!"
a|idle|隊長跑過去。有一個商人，正用拳頭打一個躺在地上的人。|He ran over. A merchant was hitting a man who lay on the ground.
a|surprised|隊長把商人拉開。躺著的那個人，一動也不動。|The captain pulled him off. The man on the ground didn't move at all.
g|angry|人倒了還打。|He was down, and he was still hitting him.
g|idle|隊長看到的是這個。前面的事，他沒有看到。|That's what the captain saw. He didn't see what came before.
a|sad|隊長拿燈一照，臉都白了。那是國王的說笑話的人。|The captain held up his lamp, and went pale. It was the king's jester.
a|idle|他叫人把他抬走。抬的時候，那個人的手垂下來，一直晃。|He had him carried away. One of his arms hung down, and it swung as they walked.
s|palace-court
a|angry|國王又生氣又難過，說：「誰做的，今天就要他償命。」|The king was furious, and heartbroken. "Whoever did this," he said, "will pay with his life today."
a|idle|隊長說：「是商人，我親眼看到的。」|"It was the merchant," said the captain. "I saw it with my own eyes."
a|nervous|商人喝醉了，嚇得只會說：「我打了他，我打了他。」|The merchant was drunk, and so frightened that all he could say was, "I hit him, I hit him."
q|你覺得呢？是商人做的嗎？|What do you think? Was it the merchant?
o|是他，隊長都看到了|Yes, the captain saw him
a|idle|你覺得是他。隊長也這樣想，所以他沒有再問下去。|You think it was him. So did the captain, and that's why he didn't ask anything else.
o|不是他|No, it wasn't him
a|surprised|你覺得不是他？可是他自己也說打了人。|You think it wasn't? But he said himself that he'd hit him.
o|還不能決定|It's too soon to say
a|happy|還不能決定。嗯，我也喜歡這個答案。|Too soon to say. Mm, I like that answer.
q|end
g|headache|「親眼看到」跟「知道發生什麼事」，不一樣。|Seeing it with your own eyes isn't the same as knowing what happened.
r
g|idle|隊長應該問三件事。他們認識嗎。為什麼打。打以前，那個人在做什麼。|He should've asked three things. Did they know each other. Why did he hit him. And what was the man doing before that.
a|surprised|……他一件都沒有問。|…He didn't ask any of them.
g|angry|那就不能判。|Then they can't sentence him.
a|idle|台子都搭好了，全城的人都來看。商人站在上面，酒終於醒了。|But the platform was already built, and the whole city had come. Up there, the merchant sobered up at last.
a|surprised|商人喊：「等一下！讓我說完！我打他以前，他就站在牆邊了！」|"Wait!" he shouted. "Let me finish! He was already standing by that wall when I got there!"
s|home
g|surprised|然後呢？|And then?
a|nervous|今天只說到這裡。商人的話，我想說給 Mizan 聽。|That's as far as it goes today. The merchant's part is for Mizan.
g|idle|為什麼？|Why?
a|idle|這個故事有六個人的說法。我想請六個人，一人聽一種，再一起想。|There are six accounts in this story. I want six of you to hear one each, and then put them together.
g|happy|我記住我的。手會晃。還有，隊長沒有問。|I'll remember mine. The arm was swinging. And the captain didn't ask.

# 2
a|idle|今天要請你聽一個人的說法。Ahd 已經聽過前面了。|I'd like you to hear one man's side of something. Ahd's heard the part before it.
g|happy|我是中間的一塊？|So I'm a piece in the middle?
a|happy|對。前面我先告訴你。|Yes. I'll tell you what we've got so far.
a|idle|國王有個說笑話的人，天快亮時倒在街上，不會動了。|The king's jester was found in the street just before dawn, not moving.
a|idle|隊長看到一個商人在打他，就把商人抓了，今天就要處死。|The captain saw a merchant hitting him, and arrested him. He's to be put to death today.
a|idle|商人喊：「等一下！我打他以前，他就站在牆邊了！」|"Wait!" shouted the merchant. "He was already standing by that wall when I got there!"
g|idle|站在牆邊。一條直的線，靠著另一條直的線。|Standing by the wall. One straight line, leaning on another.
s|market-stall-dusk
a|idle|商人說，那天晚上他去朋友家喝酒，喝到半夜。|The merchant said that he'd been drinking at a friend's house till the middle of the night.
a|nervous|回家的路上，有人從後面抽走他的頭巾，跑掉了。那是他最貴的一條。|On his way home, somebody pulled the turban off his head from behind, and ran. It was his best one.
a|idle|他氣得不得了，換了一條舊的，再出門去找。|He was very cross. He put on an old one, and went out again to look for it.
a|idle|街上好黑。他走到一家店門口，看到牆邊站著一個人，不說話。|The street was very dark. By a shop he saw a man standing against the wall. He wasn't saying anything.
g|surprised|那個人不說話，也不動？|He wasn't speaking? Or moving?
a|nervous|嗯。商人說：「喂，你在這裡做什麼？」他也不回答。|No. "Hey," said the merchant, "what are you doing here?" There was no answer.
g|idle|有些人就是不喜歡回答。我有時候也不回答。|Some people just don't like answering. I don't, sometimes.
a|surprised|商人從他前面走過去。那個人忽然倒下來，壓在他背上。|The merchant walked past him. And all at once the man fell, right onto his back.
a|surprised|那個人的手，還勾到了商人的頭巾。|And the man's hand caught on his turban.
a|angry|商人想：「又是你！又要偷我的頭巾！」他轉過身，就開始打。|"You again!" thought the merchant. "You're after my turban again!" He turned round, and began to hit him.
g|sad|他沒有看是誰。他看到的是「小偷」。|He didn't look to see who it was. All he saw was "thief".
a|sad|嗯。他把一個陌生人，放進他正在生氣的那個形狀裡。|Mm. He was angry with somebody already, and he put a stranger into that shape.
q|那個人為什麼靠在牆邊？你現在懷疑誰？|Why was he leaning on the wall? Who do you suspect now?
o|還是商人，他在說謊|Still the merchant. He's lying
a|idle|你覺得商人在說謊。他快要被處死了，是有可能會說謊。|You think he's lying. He's about to be put to death, so he might be.
o|偷頭巾的那個人|The one who stole the turban
a|happy|偷頭巾的人！我也想過。後來沒有人再說到他，他大概很高興。|The turban thief! I thought of him, too. Nobody mentions him again. I expect he's pleased.
o|有人把他放在那裡|Somebody put him there
a|surprised|有人把他放在那裡……你想得好快。|Somebody put him there… You're quick.
q|end
r
g|idle|會站的東西，自己會調整。被放著的東西，碰一下就倒。|Something that's standing keeps its own balance. Something that's been put there falls if you touch it.
g|idle|他是被放著的。可是手為什麼會勾住？|He'd been put there. But then why did his hand catch?
a|surprised|……商人說，大概是剛好勾到。|…The merchant said that it must have been by chance.
s|palace-court
a|idle|商人說完了，低著頭：「可是我打了他。這是真的。」|When the merchant had finished, he hung his head. "But I did hit him," he said. "That's true."
a|surprised|這時候，人群裡有人推開大家，跑到台子前面。|And just then somebody came pushing through the crowd, right up to the platform.
a|surprised|那個人喊：「等一下！不是他！是我！」|"Wait!" he shouted. "It wasn't him! It was me!"
s|home
g|surprised|他本來可以不說的。|He needn't have said anything.
a|idle|嗯。沒有人知道他。他是國王的管家。|No. Nobody knew about him. He was the king's steward.
a|idle|他的話，我想說給 Vellamo 聽。|His part's for Vellamo.
g|happy|好。我會畫一條往回走的線。手勾住頭巾的地方，我先畫一個圈。|All right. I'll draw a line going backwards. I'll put a circle where the hand caught.

# 3
g|happy|聽說你有一個故事，要分給大家聽？我是第幾個？|I hear you've got a story that you're sharing out! What number am I?
a|happy|第三個。管家的說法，我想給你。你最懂倉庫。|You're third. You're getting the steward. You know all about storerooms.
g|happy|管家！倉庫！終於有我的專業！前面先跟我說！|A steward! A storeroom! My speciality at last! Tell me what I've missed!
a|idle|國王的說笑話的人，天快亮時倒在街上。隊長抓了打他的商人。|The king's jester was found in the street before dawn. The captain arrested the merchant who was hitting him.
a|idle|商人說，那個人本來就靠在牆邊，是他自己倒過來的。|The merchant says that the man was already leaning on the wall, and fell on him.
a|surprised|正要處死商人的時候，國王的管家跑出來喊：「是我！」|They were about to put the merchant to death when the king's steward ran out. "It was me!" he shouted.
g|surprised|自己跑出來？！躲起來就沒事了耶！|He came out by himself?! He'd have been safe if he'd kept quiet!
s|inn-dining-hall-dusk
a|idle|管家管的是國王的廚房。他家裡放滿了油、奶油，還有蜂蜜。|The steward looked after the king's kitchen. His house was full of oil, and butter, and honey.
a|angry|最近東西一直變少。他一直抓不到是誰。|Lately, things had been going missing. He'd never managed to catch anyone.
g|idle|少的是奶油還是油？|Was it the butter, or the oil?
a|surprised|奶油比較多。……這個重要嗎？|More of the butter. …Does it matter?
g|happy|奶油少得多，是老鼠！偷去賣的人都拿油，比較好搬！|If it's the butter, it's rats! People who steal to sell take oil! It's easier to carry!
a|happy|……管家應該請你去看看。|…He should have asked you to take a look.
a|idle|那天晚上，他去喝喜酒，提著燈籠回家。|That night he'd been to a wedding, and he came home with his lantern.
a|surprised|一開門，他看到煙囪下面站著一個人。|He opened the door. There was a man standing under the chimney.
a|angry|管家喊：「原來是你！從煙囪下來的！」他拿起棍子，打了一下。|"So it's you!" cried the steward. "You come down the chimney!" He took a stick, and hit him.
a|nervous|那個人「呃」了一聲，倒在地上，就不動了。|The man went "uh", and fell to the floor. And he didn't move again.
g|nervous|一下？就一下？|Once? Only once?
a|sad|就一下。管家拿燈籠一照，才發現他手上什麼都沒有拿，只有一個小鼓。|Only once. He held up his lantern. The man had nothing in his hands. All he had was a little drum.
g|sad|……他沒有偷東西。|…He hadn't stolen anything.
a|nervous|管家嚇壞了，揹著他走到市場，讓他靠在一家店的牆邊，就跑了。|The steward was terrified. He carried him to the market on his back, leaned him against a shop wall, and ran.
q|他怎麼會在管家的煙囪下面？你現在懷疑誰？|How did he get under the chimney? Who do you suspect now?
o|管家，他打得太重了|The steward. He hit too hard
a|idle|你覺得是管家。他自己也這樣想，一整夜都沒有睡。|You think it was the steward. So did he. He didn't sleep all night.
o|他是自己爬下來的|He climbed down by himself
a|happy|自己爬下來？抱著小鼓爬煙囪，他也太厲害了。|By himself? Climbing down a chimney with a drum would be quite a trick.
o|有人把他從煙囪放下來|Somebody let him down it
a|surprised|有人從上面放下來。你跟管家後來想的一樣。|Let down from above. That's what the steward thought, later on.
q|end
r
g|idle|小偷會帶袋子，不會帶鼓。帶鼓去偷東西，一走就咚咚響。|A thief brings a sack, not a drum. If you brought a drum, you'd go boom-boom at every step.
g|surprised|而且他那天晚上站了兩次！煙囪下面站一次，牆邊站一次！|And he was stood up twice that night! Once under the chimney, and once against the wall!
a|sad|……他真的好累。|…He must have been so tired.
s|palace-court
a|idle|管家對國王說：「商人打的時候，他早就倒了。不要讓別人替我死。」|"He was finished before the merchant ever touched him," said the steward to the king. "Don't let another man die for me."
a|surprised|隊長才剛把商人放開，換成管家，人群裡又有人喊：「等一下！」|The captain had only just let the merchant go, and taken hold of the steward, when somebody else shouted, "Wait!"
a|surprised|這次是一個醫生。醫生喊：「也不是他！是我！」|This time it was a doctor. "It wasn't him, either!" he cried. "It was me!"
s|home
g|surprised|又一個？！大家排隊認罪喔？！|Another one?! Are they queuing up to confess?!
a|idle|醫生的話，我想說給 Nadir 聽。|The doctor's part's for Nadir.
g|happy|好！那我記住「呃」！還有奶油是老鼠吃的！|All right! I'll remember the "uh"! And that it was rats who ate the butter!

# 4
g|happy|姊！大家都聽過了，只有我還沒有！|Everybody's heard some of it except me!
a|happy|還有兩個人也沒有。醫生的部分，我特別留給你。|There are two others who haven't. I've been saving the doctor for you.
g|happy|好！我帶了紙筆！案情是什麼？|Good! I've brought paper! What are the facts?
a|idle|國王的說笑話的人倒在街上。商人打過他。可是商人說他本來就靠在牆邊。|The king's jester was found in the street. A merchant had hit him, but says he was already leaning on the wall.
a|idle|管家說，牆邊是他放的。他在自己家的煙囪下面打了那個人一棍。|The steward says that he put him there. He'd hit him with a stick, under his own chimney.
a|surprised|現在又有一個醫生跑出來喊：「是我！」|And now a doctor's come running out. "It was me!" he says.
g|idle|所以線索是倒著走的。街上，煙囪，再來是醫生。|So it goes backwards. The street, the chimney, and then the doctor.
s|library-scriptorium-dusk
a|idle|醫生住在管家隔壁，房間在樓上，要爬一道又窄又黑的樓梯。|The doctor lived next door to the steward. His rooms were upstairs, at the top of a dark, narrow staircase.
a|idle|那天晚上，女僕說：「有病人！他們先付了一枚銀幣！」|That night his maid called out, "There's a patient! They've paid in advance, a silver coin!"
a|happy|醫生好高興，從椅子上跳起來就往下跑，連燈都忘了拿。|The doctor was delighted. He jumped out of his chair, and ran for the stairs. He forgot to take a lamp.
g|nervous|沒有燈，跑樓梯……|Running downstairs, without a lamp…
a|surprised|病人就坐在最上面那一階。醫生的腳踢到他，他就一路滾到最下面。|The patient was sitting on the top step. The doctor's foot hit him, and he went rolling all the way to the bottom.
a|nervous|醫生摸著牆走下去，叫他，搖他，都沒有反應。|The doctor felt his way down. He called to him, and shook him. There was no answer.
g|surprised|他有聽心跳嗎？有摸脖子嗎？|Did he listen for his heart? Did he feel his neck?
a|sad|沒有。他只是一直說：「完了，我把病人踢死了。」|No. He just kept saying, "That's it. I've kicked my patient to death."
g|angry|他是醫生耶！！|But he's a doctor!!
a|idle|他太太說：「隔壁管家的煙囪好大。從屋頂放下去，沒有人會知道。」|"Next door's chimney is nice and wide," said his wife. "Let him down it from the roof, and nobody will ever know."
s|sky-dusk
a|nervous|他們用繩子綁住他，從煙囪慢慢放下去。放到一半，繩子自己動了一下。|They tied a rope round him, and let him down slowly. Halfway down, the rope gave a jerk.
a|idle|醫生的太太說：「是風。」|"It's the wind," said his wife.
q|你現在懷疑誰？|Who do you suspect now?
o|醫生，他把人踢下樓|The doctor. He kicked him downstairs
a|idle|你懷疑醫生。從那麼高滾下去，真的好危險。|You suspect the doctor. It was a very bad fall.
o|醫生的太太|The doctor's wife
a|surprised|他太太？煙囪的主意是她出的。她腦筋轉得比醫生快。|His wife? The chimney was her idea. She thinks faster than he does.
o|送病人來的那些人|The people who brought him
a|surprised|送他來的人。對，先付了錢，然後呢？人呢？|The people who brought him. Yes. They paid first, and then where did they go?
q|end
r
g|idle|煙囪裡沒有風。底下的門是關的，管家還沒有回家。|There isn't any wind in a chimney. The door was shut at the bottom. The steward wasn't home yet.
a|surprised|……我沒有想到這個。|…I hadn't thought of that.
g|surprised|那繩子為什麼會動？|Then what made the rope jerk?
g|idle|姊，這個我要寫下來，畫一個大的問號。|I'm writing this one down, with a big question mark.
s|palace-court
a|sad|醫生對國王說：「我一個晚上害了兩個人。一個病人，一個鄰居。」|"I've ruined two people in one night," said the doctor to the king. "A patient, and a neighbour."
a|idle|醫生又說：「放了管家吧。」隊長只好又換一個人。|"Let the steward go," he said. So the captain had to change over again.
a|surprised|這時候，人群最後面有個女孩子舉手：「那個……門是我開的……」|And then, right at the back, a girl put up her hand. "Um," she said. "I'm the one who opened the door…"
s|home
g|happy|是女僕！她有看到是誰送來的！|It's the maid! She saw who brought him!
a|happy|她的話要說給 Chandani 聽。|Her part's for Chandani.
g|idle|叫 Chandani 注意聽！問她那個人是冷的還是暖的！|Tell Chandani to listen carefully! Ask if he was cold or warm!

# 5
g|nervous|Nadir 跑來跟我說，要注意聽冷的還是暖的……我好緊張……|Nadir came running to tell me I've got to listen for cold or warm… I'm so nervous…
a|happy|不用緊張。你只要像平常那樣聽就好。|Don't be. Just listen the way you always do.
a|idle|我先說前面。國王的說笑話的人不會動了，大家在找是誰害的。|Here's what's happened. The king's jester has stopped moving, and they're trying to find out whose fault it was.
a|idle|商人打過他，管家打過他，醫生把他踢下樓。每個人都說：「是我。」|A merchant hit him, a steward hit him, and a doctor kicked him downstairs. And they've all said, "It was me."
g|sad|他好可憐！！一個晚上被打兩次，還滾樓梯！！|Poor thing!! He's been hit twice, and he fell downstairs, all in one night!!
a|sad|嗯。你是第一個先說這個的人。|Mm. You're the first one to say so.
s|library-scriptorium-dusk
a|idle|醫生家的女僕才十四歲。那天晚上，她聽到有人敲門。|The doctor's maid was only fourteen. That night, she heard a knock at the door.
a|nervous|樓梯好黑。她最怕黑了，就摸著牆，一階一階走下去。|The stairs were very dark. She was scared of the dark, so she felt her way along the wall, one step at a time.
g|nervous|我懂……我都會邊走邊唱歌……|I know what that's like… I sing all the way down…
a|idle|門口站著一個男人，一個女人，抱著一個用毯子包起來的人。|There stood a man and a woman, carrying somebody wrapped in a blanket.
a|nervous|女人說：「孩子病了，快請醫生！」男人塞給她一枚銀幣。|"Our child's ill," said the woman. "Fetch the doctor, quickly!" The man pushed a silver coin into her hand.
g|surprised|孩子？說笑話的人是大人耶！|Their child? But the jester's a grown-up!
a|surprised|對。女僕也覺得好大一個孩子。|Yes. The maid thought it was a very big child, too.
a|idle|女僕跑上去叫醫生。那兩個人把他抱上樓梯，讓他坐在最上面，就跑了。|She ran up to call the doctor. The two of them carried him up, sat him on the top step, and ran away.
a|nervous|醫生衝出去以後，她聽到咚咚咚好大的聲音。|The doctor dashed out, and she heard a great bump-bump-bump.
a|nervous|她追出去，在黑漆漆的樓梯上，碰到一隻手。|She went after him. And on the dark stairs, she touched a hand.
g|nervous|手……是、是冷的還是暖的？|A hand… W-was it cold or warm?
a|surprised|暖的。|Warm.
g|surprised|暖的！！|Warm!!
a|idle|女僕心想：「他的手是暖的。」她想告訴醫生。|"His hand's warm," thought the maid. She tried to tell the doctor.
a|sad|可是醫生一直喊「死了死了」，沒有人聽她的。|But he kept shouting that the man was dead, and nobody was listening.
g|angry|要聽她說啊！！小孩子說的也要聽啊！！|They should've listened!! You've got to listen to children, too!!
q|你現在懷疑誰？|Who do you suspect now?
o|女僕，她拿了錢|The maid. She took the money
a|idle|懷疑女僕？她把那枚銀幣一直握在手裡，不敢用。|The maid? She was still holding that coin. She'd been afraid to spend it.
o|抱他來的那兩個人|The two who carried him there
a|surprised|抱他來的那兩個人。他們說了一個謊，那不是他們的孩子。|The two who carried him. They told a lie. He wasn't their child.
o|說不定沒有人害他|Maybe nobody hurt him
a|surprised|沒有人害他？你怎麼會這樣想？……我先不說。|Nobody? What makes you think that? …I'm not saying anything yet.
q|end
r
g|idle|小驢子生病的時候，不動，也不叫。|When a donkey's ill, it doesn't move, and it doesn't make a sound.
g|happy|可是我摸牠的肚子，是暖的，我就知道牠還在。|But I feel its tummy, and if it's warm, I know that it's still there.
a|surprised|……Chandani。|…Chandani.
g|surprised|嗯？我說錯了嗎？|Hm? Did I say something wrong?
a|happy|沒有。你說得好好。你要記住這一句。|No. That was perfect. Remember that one for me.
s|palace-court
a|idle|女僕對國王說：「不是醫生的錯。是有人把他放在樓梯上的。」|"It wasn't the doctor's fault," said the maid to the king. "Somebody left him on the stairs."
a|idle|國王問：「是誰？」女僕說：「太黑了，我沒有看清楚。」|"Who?" asked the king. "It was too dark," said the maid. "I couldn't see."
a|surprised|人群裡，有一對夫妻互相看了一眼。先生說：「是我。」|In the crowd, a husband and wife looked at each other. "It was me," said the husband.
s|home
g|happy|他自己說出來了！好勇敢！|He owned up! That's so brave!
a|idle|他是一個裁縫。他的話要說給 Shirin 聽。|He's a tailor. His part's for Shirin.
g|happy|那是最後一個了對不對！快叫她來！|She's the last one, isn't she! Call her, quick!

# 6
g|happy|終於輪到我！大家都不肯跟我說！Vellamo 只說了「呃」！|My turn at last! Nobody would tell me a thing! All Vellamo said was "uh"!
a|happy|因為你的這一段在最前面。所有的事，都是從你這裡開始的。|That's because yours comes first. Everything starts with your part.
g|surprised|真的嗎？！我坐好了！|Really?! I'm sitting up straight!
a|idle|我快快說。國王的說笑話的人不會動了。商人和管家都打過他。|Quickly, then. The king's jester has stopped moving. A merchant hit him, and so did a steward.
a|idle|醫生把他踢下樓梯。女僕說，是一對夫妻用毯子包著他，抱來的。|A doctor kicked him downstairs. And a maid says that a husband and wife brought him, wrapped in a blanket.
a|idle|現在那個先生站出來了。他是喀什噶爾的裁縫。|Now the husband's come forward. He's a tailor, in Kashgar.
g|surprised|喀什噶爾！我家！！是哪一條街的裁縫？！|Kashgar! That's home!! Which street's he on?!
a|nervous|……書上沒有寫。|…The book doesn't say.
s|kashgar-window-dusk
a|happy|那天傍晚，裁縫坐在店門口縫衣服。說笑話的人打著小鼓，唱著歌走過來。|That evening the tailor sat sewing in his doorway. Along came the jester, beating his little drum and singing.
a|happy|裁縫笑得針都拿不住。裁縫說：「來我家吃飯吧！我太太也想笑一笑。」|The tailor laughed so hard that he dropped his needle. "Come and have supper!" he said. "My wife could do with a laugh, too."
g|happy|這就是喀什噶爾！我們那邊真的會這樣！路過就叫你進去吃飯！|That's Kashgar all over! We really do that! You only have to walk past, and you're asked in for supper!
s|private-courtyard-dusk
a|happy|太太煮了一條好大的魚。說笑話的人一邊吃，一邊講，他們笑到流眼淚。|His wife had cooked a great big fish. The jester talked all through supper, and they laughed till they cried.
a|happy|裁縫的太太說：「再吃一口！」他嘴巴還沒有空，就又開始講下一個笑話。|"Have some more!" said the tailor's wife. And with his mouth still full, he started on another joke.
a|surprised|忽然，他沒有聲音了。他指著喉嚨，臉變紅，然後就倒下去了。|Then suddenly he made no sound. He pointed at his throat. His face went red, and he fell over.
g|nervous|魚刺！！是魚刺！！|A bone!! It's a fishbone!!
a|sad|裁縫叫他，他不動。他太太開始哭。|The tailor called to him, and he didn't move. The tailor's wife began to cry.
g|nervous|有沒有拍他的背？有沒有看他還有沒有呼吸？|Did they pat his back? Did they see if he was breathing?
a|sad|沒有。他們太害怕了。那是國王最喜歡的人，在他們家吃了他們的魚。|No. They were too frightened. He was the king's favourite, and he'd eaten their fish, in their house.
a|idle|他們就用毯子包著他，假裝是生病的孩子，抱去給醫生。|So they wrapped him in a blanket, pretended that he was a sick child, and carried him to the doctor.
g|idle|……他們是要送他去看醫生的。一開始是對的。|…They were taking him to a doctor. They started out doing the right thing.
a|sad|嗯。只是到了門口，又害怕了，就跑了。|Mm. But when they got to the door, they lost their nerve, and ran.
q|六個人都說完了。你懷疑誰？|All six have had their say. Who do you suspect?
o|裁縫，是他家的魚|The tailor. It was his fish
a|idle|你覺得是裁縫。他自己也這樣覺得。他是請人來笑的。|You think it was the tailor. So does he. And all he wanted was to give someone a nice evening.
o|魚|The fish
a|happy|懷疑魚！魚沒有辦法站出來說「是我」。|You suspect the fish! It can't very well come forward and say, "It was me".
o|每個人都有一點|Everybody, a little
a|sad|每個人都有一點。嗯。每個人都少做了一件事。|Everybody, a little. Mm. There's one thing that each of them didn't do.
q|end
r
g|sad|大家都好害怕。一個害怕，就推給下一個。|They were all so frightened. And every time, they passed him on to the next one.
g|surprised|可是等一下！最後大家都自己站出來了耶！|But wait! They all came forward in the end!
a|happy|嗯。沒有人叫他們。|Mm. And nobody made them.
s|palace-court
a|idle|裁縫站上台子。他說：「都是從我開始的。放了其他人吧。」|The tailor stepped up. "It all began with me," he said. "Let the others go."
a|surprised|國王看著他們五個，不知道該怎麼辦。這時候，有人在人群裡笑了出來。|The king looked at the five of them, and didn't know what to do. And then, in the crowd, somebody laughed.
s|home
g|surprised|笑？！誰在笑？！這種時候？！|Laughed?! Who?! At a time like this?!
a|happy|一個理髮師。剩下的，要等我把你們六個人說的放在一起。|A barber. The rest will have to wait till I've put all six of your parts together.
g|nervous|你怎麼可以停在這裡！！我會睡不著！！|You can't stop there!! I'll never sleep!!

# final
a|happy|六個人的說法，都收集好了。今天可以說結局。|I've got all six accounts now. Today, I can tell you the end.
g|happy|（坐得好直）|(sitting up very straight)
a|idle|說以前，我想先把大家記住的東西，放在一起看。|First, I'd like to lay out what everyone remembered, side by side.

# notes
@ahd
a|idle|Ahd 記的是隊長。早上抬走的時候，他的手還會晃。|Ahd kept the captain's part. When they carried him off in the morning, his arm was still swinging.
@mizan
a|idle|Mizan 聽了商人，畫了一個圈。他倒下來，手勾住了頭巾。|Mizan drew a circle in the merchant's part. When he fell, his hand caught hold of the turban.
@vellamo
a|idle|Vellamo 聽了管家，記得一個聲音。打下去，有「呃」一聲。|With the steward, what Vellamo remembered was a sound. When he was hit, he went "uh".
@nadir
a|idle|Nadir 聽了醫生，寫了大問號。煙囪裡沒有風，繩子卻動了。|Nadir put a big question mark by the doctor. There's no wind in a chimney, but the rope moved.
@chandani
a|idle|Chandani 聽了女僕，記得那隻手是暖的。暖的，就是還在。|Chandani said, about the maid, that if it's warm, it's still there. And his hand was warm.
@shirin
a|idle|Shirin 聽了裁縫，問他還有沒有呼吸。沒有人看過。|Shirin asked, about the tailor, if they'd seen whether he was breathing. Nobody had looked.

# yours
@ahd
g|idle|我記的是隊長。抬走的時候，手還會晃。一整夜了，不應該那麼軟。|I had the captain. The arm was swinging. After a whole night, he shouldn't have been that limp.
@mizan
g|idle|我聽的是商人。他的手勾住了頭巾。被放著的東西，不會勾人。|Mine was the merchant. The man's hand caught the turban. Things that have been put there don't catch hold.
@vellamo
g|happy|我是管家！打下去的時候，他「呃」了一聲！|I had the steward! When he hit him, he went "uh"!
@nadir
g|happy|我是醫生那段！煙囪裡沒有風，可是繩子自己動了！|Mine was the doctor! There's no wind in a chimney, but the rope moved!
@chandani
g|happy|我是女僕！她碰到他的手，是暖的！|I had the maid! She touched his hand, and it was warm!
@shirin
g|nervous|我是裁縫！他們太害怕了，沒有看他還有沒有呼吸！|I had the tailor! They were too frightened to see if he was breathing!

# end truth
a|idle|手會晃，會勾住，會出聲，會動，是暖的。還有，沒有人檢查過。|It swung, it caught hold, it made a sound, it moved, and it was warm. And nobody ever checked.
q|到底是誰害了說笑話的人？|So who killed the jester?
o|裁縫|The tailor
a|happy|裁縫是第一個。可是你看看這些線索，再想一下喔。|The tailor was the first. But look at those clues again.
a|surprised|會晃，會動，還是暖的……這樣的人，說不定還活著呢。|He wobbled, and he moved, and he was warm… Perhaps somebody like that is still alive.
o|管家|The steward
a|happy|管家那一棍最重。可是你看看這些線索，再想一下喔。|The steward's blow was the hardest. But look at those clues again.
a|surprised|會晃，會動，還是暖的……這樣的人，說不定還活著呢。|He wobbled, and he moved, and he was warm… Perhaps somebody like that is still alive.
o|沒有人，他還活著|Nobody. He's alive
a|surprised|他還活著……你想到了！跟理髮師一樣！|He's alive… You've got it! Just like the barber!
q|end
r
s|palace-court
a|happy|理髮師笑著走出來。他說：「我能看看他嗎？」|The barber came out, still laughing. "May I have a look at him?" he said.
a|idle|他把耳朵貼在說笑話的人胸口，聽了一下。|He put his ear to the jester's chest, and listened.
a|surprised|理髮師說：「你們五個都不用死。因為他也還沒有死。」|"None of you need to die," said the barber. "Because he hasn't, either."
a|surprised|他拿出一把長長的小夾子，伸進喉嚨裡，夾出一根魚刺。|He took out a pair of long, thin tweezers, reached down the man's throat, and pulled out a fishbone.
a|happy|哈啾！說笑話的人坐了起來，揉揉眼睛，看看四周。|A-choo! The jester sat up, rubbed his eyes, and looked round.
a|happy|說笑話的人說：「這麼多人！是來聽笑話的嗎？」|"What a crowd!" he said. "Have you all come for the jokes?"
a|happy|國王先是哭，然後笑，笑到從椅子上滑下來。|The king cried, and then he laughed, till he slid right off his chair.
a|idle|笑完了，國王看著台子上的五個人。該怎麼判呢？|When he'd finished laughing, he looked at the five on the platform. What was he to do with them?
q|如果你是國王，你怎麼判？|If you were the king, what would you do?
o|全部放走|Let them all go
a|happy|全部放走。嗯。他們今天早上，已經自己罰過自己了。|Let them go. Mm. They'd already punished themselves, that morning.
o|罰他們照顧他|Make them look after him
a|happy|罰他們照顧他！裁縫做衣服，醫生換藥，管家送奶油。這個好。|Make them look after him! A coat from the tailor, bandages from the doctor, butter from the steward. I like it.
o|每個人說一個故事|Make them each tell a story
a|surprised|一人說一個故事！原本的書就是這樣寫的！國王聽了一整天。|A story each! That's just what happens in the old book! The king listened all day long.
q|end
r
s|home
@after
a|sad|大家都在找是誰害的。沒有人問過他，會不會痛。|Everybody was looking for who did it. Nobody asked him if it hurt.
a|sad|這一句是我自己加的：晚上，裁縫的太太煮了魚湯，先把刺挑掉了。|This line's my own: that evening, the tailor's wife made fish soup. She took out all the bones first.
@nadir
g|happy|繩子是他動的！！我就知道不是風！！|He moved the rope!! I knew it wasn't the wind!!
a|happy|你的問號，是第一個快要答對的。|Your question mark was the first to come close.
g|idle|可是我那時候沒有想到他還活著。我只覺得「奇怪」。|I never thought of him being alive, though. I only thought, "That's odd."
g|happy|原來一個人的「奇怪」沒有用。要六個人的「奇怪」放在一起！|So one person's "odd" isn't enough. You need six people's, all together!
a|surprised|……這句可以寫在最前面。|…I could put that right at the beginning.
g|idle|下次說給我聽的時候，我要先看大家的。|Next time, I want to see everybody else's first.
@ahd
g|headache|隊長差一點殺了五個人。|The captain nearly killed five people.
a|sad|嗯。他只相信他看到的。|Mm. He only believed what he'd seen.
g|idle|手會晃。我記住了，可是我也沒有想到。|The arm was swinging. I remembered that. But I didn't think of it, either.
a|idle|你那時候就說不能判了。|You did say that they couldn't sentence him.
g|idle|嗯。不知道的時候，先不要判。這樣就來得及。|Mm. If you don't know, don't judge yet. Then there's still time.
g|happy|他們自己站出來。五個都是。這個國家不錯。|They came forward by themselves. All five. That's not a bad city.
@vellamo
g|happy|哈哈哈哈！他坐起來第一句就是找觀眾！專業！！|Ha ha ha! He sits up, and the first thing he looks for is an audience! What a professional!!
a|happy|你也會這樣。|You'd do the same.
g|happy|當然！我倒在哪裡，都要先問客人坐滿了沒有！|Of course! Wherever I fell over, I'd ask if the seats were full!
g|idle|不過你這次好厲害。一個故事拆成六塊，害我們六個到處找人對答案。|You were clever this time, though. One story in six pieces, and all of us running round comparing notes.
a|nervous|……你們有對答案？|…You compared notes?
g|happy|Shirin 請我喝了三天茶，我只跟她說了一個「呃」！|Shirin bought me tea for three days, and all I gave her was "uh"!
g|happy|這個給一百二十分！一人二十！|A hundred and twenty for this one! Twenty each!
@mizan
g|happy|線走回來了。一個圓。|The line came back round. It's a circle.
a|idle|從哪裡回到哪裡？|From where to where?
g|idle|從笑開始，回到笑。中間大家都在黑的地方。|It starts with laughing, and it ends with laughing. In between, they're all in the dark.
a|sad|樓梯，煙囪，街上。真的都沒有燈。|The stairs, the chimney, the street. There really wasn't a light in any of them.
g|idle|每個人只摸到一點，就決定了整個形狀。|They each touched one little bit, and decided on the whole shape.
g|happy|六塊放在一起，才看到他是活的。|You had to put six pieces together to see that he was alive.
@chandani
g|surprised|活著！！！他活著！！！我就說是暖的！！！|He's alive!!! He's alive!!! I said he was warm!!!
a|happy|嗯。你那一段，是最重要的一塊。|Mm. Yours was the most important piece.
g|sad|可是女僕那時候就知道了耶……沒有人聽她說……|But the maid knew, all that time… And nobody listened…
a|sad|如果有人聽，那天晚上他就不用再滾一次了。|If they had, he'd have been spared the rest of that night.
g|happy|那以後有人小小聲說話，我都要停下來聽！|From now on, when somebody says something in a tiny voice, I'm going to stop and listen!
g|laughing|還有他打噴嚏！哈啾！哇嘎嘎！|And he sneezed! A-choo! Wakakaka!
@shirin
g|surprised|活著？！！那大家哭什麼啦！！我也哭了耶！！|He's alive?!! Then what was everybody crying for!! I was crying, too!!
a|happy|手帕給你。|Here's a handkerchief.
g|happy|魚湯把刺挑掉了！裁縫的太太好好！這個一定是我們喀什噶爾人！|She took out the bones! She's so nice! That's a Kashgar woman for you!
g|idle|你知道嗎，他們每個人都想，只要沒人看到就好了。結果每個人都睡不著。|You know, they all thought it'd be fine if nobody saw. And not one of them could sleep.
a|sad|嗯。所以聽到有人喊「是我」，後面的人就都忍不住了。|Mm. So when one of them shouted, "It was me," the rest couldn't hold it in.
g|happy|第一個喊的最難！管家！我要請他吃飯！沒有刺的！|The first one had it the hardest! The steward! I'm buying him dinner! With no bones in it!
`
});
