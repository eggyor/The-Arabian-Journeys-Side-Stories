/* 〈小紅帽〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js */
TEA.stories.push({
  id: 'red-cap',
  title: '小紅帽|Little Red Cap',
  blurb: '女孩穿過森林，去看生病的奶奶。路上有人很客氣地問她，你要去哪裡？|A girl walks through the forest to see her grandmother, who is ill. On the way, someone asks very politely where she\'s going.',
  region: 'europe', place: '法國與德國|France and Germany',
  origin: '本來是法國、義大利北部一帶鄉下的口傳故事。一六九七年，法國作家佩羅第一次把它印成書。更早還有一首十一世紀的拉丁文詩，寫一個穿紅衣的女孩被狼帶走，又平安脫身，有學者認為它是這個故事的遠親。|It began as a tale told aloud in rural France and northern Italy. The French writer Charles Perrault first put it in print in 1697. There\'s also an eleventh-century Latin poem about a girl in red who is carried off by a wolf and escapes, which some scholars count as a distant relative.',
  history: '鄉下的口傳版本裡沒有紅帽子，女孩靠自己逃走。佩羅給她戴上紅帽子，也讓她被狼吃掉，故事就停在那裡。一八一二年格林兄弟的版本裡，獵人把她和奶奶救了出來。東亞也有很像的故事，例如〈虎姑婆〉，假扮長輩的換成了老虎。|The country tellings had no red hood, and the girl got away by herself. Perrault gave her the hood, and let the wolf eat her, and stopped there. In the Brothers Grimm\'s version of 1812, a huntsman gets her and her grandmother out. East Asia has very similar tales, such as Grandaunt Tiger, where the one dressed up as family is a tiger.',
  parts: ['紅帽子', '兩條路', '門上的繩子', '好大的耳朵', '桌上的紅線'],
  endings: [
    { id: 'thread', title: '李子樹上的紅線|The Red Thread on the Plum Tree', hint: '鄉下爐火邊的說法：她說想出去一下。|As told by country firesides: she asked to go outside.', source: '法國鄉間口傳的〈外婆的故事〉|"The Story of Grandmother", from the French countryside' },
    { id: 'scissors', title: '剪刀與石頭|Scissors and Stones', hint: '北方森林的說法：有個獵人經過門口。|As told in the northern woods: a huntsman was passing.', source: '格林兄弟《兒童與家庭童話集》|the Brothers Grimm, Children\'s and Household Tales' },
    { id: 'stop', title: '停在那裡的故事|Where the Story Stops', hint: '最早印成書的說法：那天沒有人經過。|As first put in a book: no one was passing that day.', source: '佩羅一六九七年的故事集|Charles Perrault\'s collection of 1697' }
  ],
  script: `
# open
a|idle|今天說一個女孩，和一頂紅色的帽子。|Today, a girl and a red cap.
a|idle|她要去看奶奶。路不遠，中間隔著一片森林。|She's off to see her grandmother. It isn't far. There's only a forest in between.
@nadir
g|idle|森林裡很容易走錯。樹都長得很像。|It's easy to go wrong in a forest. All the trees look alike.
a|idle|她認得路。這次的麻煩不在路上……也算在路上。|She knew the way. The road wasn't the trouble… well, it was, in a sense.
@ahd
g|idle|多大的女孩？|How old is she?
a|idle|沒有人說。大概剛好可以自己出門。|Nobody says. Just about old enough to go out by herself.
g|idle|剛好可以，就是還不太行。|Just about old enough means not quite.
@vellamo
g|happy|紅帽子！主角一出場就看得到，造型過關！|A red cap! You'd spot her the moment she walked on. Full marks for costume!
a|happy|後來連森林裡的人都看得到她。|The trouble is, so could everyone in the forest.
g|nervous|……喔。這句聽起來不太妙。|…Oh. I don't like the sound of that.
@mizan
g|idle|紅色放在綠色裡，會自己跳出來。|Put red in the middle of green and it jumps out by itself.
a|idle|嗯。這個故事裡，有人就是這樣看見她的。|Mm. That's just how somebody notices her.
@chandani
g|happy|去看奶奶！有沒有帶好吃的？|Going to see Grandma! Did she take something nice?
a|happy|有。蛋糕，還有一小罐奶油。|She did. A cake, and a little pot of butter.
g|happy|那我現在也要吃蛋糕！|Then I'm having cake now, too!
@shirin
g|happy|紅帽子很挑人的。她戴起來好看嗎？|Not everyone can wear a red cap. Does it suit her?
a|happy|好看。所以她每天都戴。|It does. So she wears it every day.
g|lovestruck|懂。我也有一條頭巾是這樣。|Oh, I understand. I've a headscarf just like that.

# recap
a|idle|前面你聽過了。我說快一點。|You've heard the first part. I'll be quick.
s|forest
a|idle|小紅帽帶著蛋糕，穿過森林去看生病的奶奶。|Little Red Cap took a cake through the forest to her grandmother, who was ill.
a|idle|路上有隻狼很客氣地問她要去哪裡。她全都說了。|A wolf asked her very politely where she was going, and she told him everything.
s|inn-room-dusk
a|idle|狼先跑到奶奶家，學她的聲音，把奶奶吞了下去。|He got there first, copied her voice, and swallowed the grandmother.
a|idle|他戴上奶奶的睡帽，躺在床上等。小紅帽來了。|He put on the grandmother's nightcap and lay in bed to wait. Little Red Cap came.
a|idle|耳朵好大，眼睛好大。那隻手，也沒有奶奶縫衣服磨出來的繭。|Such big ears, such big eyes. And that hand had none of her grandmother's sewing calluses.
a|idle|桌上放著奶奶的剪刀和一團紅線。小紅帽正要再問一句。|On the table lay her grandmother's scissors and a ball of red thread. She was about to ask one more thing.
@nadir
g|idle|我回去試過學別人的聲音。只騙到我自己。|I went home and tried copying people's voices. I only fooled myself.
g|nervous|……你說吧。我坐這裡。|…Go on. I'll sit here.
@ahd
g|idle|她把奶奶住哪裡都說了。沒有人教過她。|She told him where her grandmother lived. No one had ever taught her not to.
g|idle|今天是哪一種？|Which one is it today?
@vellamo
g|idle|我後來每次有人問我要去哪裡，都先看他的耳朵。|Ever since, when someone asks me where I'm off to, I check their ears first.
g|happy|好，停在最緊張的地方。繼續！|Right, we stopped at the tensest bit. Go on!
@mizan
g|idle|睡帽下面，露出兩個尖角。我畫過了。|Two points sticking out from under the nightcap. I've drawn it.
g|happy|剩下的那半張，我留著。|I left the other half of the page blank.
@chandani
g|nervous|我、我這次有把鈴鐺帶來。|I-I've brought my bell this time.
g|angry|他一動我就搖！|If he moves, I'll ring it!
@shirin
g|angry|隨便拉一下就開的門！我到現在還在生氣！|A door anyone can pull open! I'm still cross about it!
g|idle|好。我坐好了，你說。|All right. I'm sitting down. Go on.

# 1
s|farmland
a|idle|森林旁邊有個村子，住著一個女孩和她的媽媽。|At the edge of a forest there was a village, where a girl lived with her mother.
a|idle|奶奶住在森林的另一頭，很會縫東西。她給女孩縫了一頂紅帽子。|Her grandmother lived on the far side of the forest, and sewed beautifully. She made the girl a red cap.
a|idle|那裡的人戴帽子是因為冷。我一開始還以為是遮太陽。|People there wear caps against the cold. At first I thought it was to keep the sun off.
a|idle|她天天戴著，大家就叫她小紅帽。本來的名字，沒有人記得了。|She wore it every day, so everyone called her Little Red Cap. Nobody remembers her real name.
a|idle|有一天，奶奶病了。媽媽烤了蛋糕，又裝了一小罐奶油，叫她送去。|One day the grandmother fell ill. Her mother baked a cake, packed a little pot of butter, and sent her off.
a|idle|媽媽說：「一直走，不要停下來玩。」|"Go straight there," said her mother. "No stopping to play."
a|sad|這一句是我自己加的：媽媽站在門口，一直看到那點紅色不見。|I added this line myself: her mother stood at the door until that bit of red was out of sight.
@nadir
g|idle|生病的人，應該先喝湯。奶油太難消化了。|If she's ill, she should have soup first. Butter's too hard to digest.
a|idle|也許那是家裡最好的東西了。|Perhaps it was the best thing they had.
g|nervous|……那還是帶奶油好了。|…Then take the butter.
@ahd
g|idle|「不要停下來玩」。她沒有說為什麼。|"No stopping to play." She didn't say why.
a|idle|你覺得應該說？|You think she should have?
g|idle|森林裡有什麼，應該說清楚。孩子聽得懂。|She should have told her what's in the forest. Children can understand that.
@vellamo
g|happy|奶奶親手做的！這種東西戴再久都不會膩。|Her grandmother made it! You never get tired of something like that.
g|sad|我有一條圍巾也是。縫線都鬆了，我還是每次出門都帶。|I've got a shawl like that. The stitches are going, and I still pack it every time.
@mizan
g|idle|沒有人記得她的名字，只記得帽子。|Nobody remembers her name. Only the cap.
a|sad|嗯。她自己應該記得。|Mm. I expect she did.
g|happy|帽子是圓的。圓的東西，比較容易記。|Caps are round. Round things are easier to remember.
@chandani
g|happy|我去看生病的驢子，也會帶蘿蔔！|When I visit a sick donkey, I bring radishes!
g|nervous|可是我走到一半，通常會先聞一下……|Only, halfway there, I usually have a little sniff…
a|happy|只有聞？|Just a sniff?
g|laughing|一小口！哇嘎嘎！|One tiny bite! Wakakaka!
@shirin
g|happy|自己會烤蛋糕，還分給婆婆。這個媽媽很會做人！|She bakes, and she sends some to Grandma. That mother knows how to treat people!
g|surprised|不過她自己怎麼不去？|But why doesn't she go herself?
a|idle|故事沒有說。大概家裡走不開。|It doesn't say. She probably couldn't get away.
g|sad|唉。每家都有一個走不開的人。|Ah. There's one of those in every house.

# 2
s|forest
a|idle|小紅帽走進森林，遇到一隻狼。她沒有見過狼，所以不怕。|Little Red Cap went into the forest and met a wolf. She'd never seen one, so she wasn't afraid.
a|idle|狼看見她，很想吃她。可是附近有人在砍柴，他不敢。|The wolf wanted to eat her. But there were men cutting wood nearby, and he didn't dare.
a|idle|他就很客氣地說：「早安，小紅帽。你要去哪裡？」|So he said, very politely, "Good morning, Little Red Cap. Where are you going?"
a|idle|她說：「去看奶奶。她病了，一個人住在三棵大橡樹下面。」|"To see my grandmother," she said. "She's ill. She lives alone, in the house under the three big oaks."
a|idle|狼說：「我們來比賽。一條路叫縫衣針，一條叫別針，你走哪條？」|"Let's race," said the wolf. "There's the path of needles and the path of pins. Which will you take?"
a|idle|路為什麼叫這種名字，沒有人知道。我問過好多人。|No one knows why the paths have names like that. I've asked a lot of people.
a|idle|她選了縫衣針。路邊開滿了花，她想：「摘一把給奶奶吧。」|She chose needles. There were flowers all along it. "I'll pick some for Grandmother," she thought.
a|idle|狼走另一條。他一步都沒有停。|The wolf took the other. He didn't stop once.
@nadir
g|idle|松樹的葉子就叫松針。那條路上應該都是松樹。|Pine leaves are called needles. That path must have been all pines.
a|surprised|那別針呢？|And the pins?
g|happy|……也是松樹。比較短的那種。|…Also pines. A shorter sort.
@ahd
g|idle|他先看過附近有沒有人，才決定客氣。|He checked who was nearby first. Then he decided to be polite.
g|angry|那種客氣，沒人看著的時候就會收起來。|That kind of politeness goes away when nobody's watching.
a|idle|她看不出來。|She couldn't tell.
g|idle|她不用看出來。砍柴的人應該抬頭。|She shouldn't have to. The men cutting wood should have looked up.
@vellamo
g|angry|地址、家裡有幾個人、身體好不好，一口氣全說了！|The address, who lives there, how well she is, all in one breath!
a|idle|因為他問得很有禮貌。|Well, he asked so nicely.
g|nervous|我懂……我在市集也是這樣。人家一笑，我連住哪間旅店都講了。|I know… I do that at markets. One smile, and I've told them which inn I'm staying at.
@mizan
g|idle|針有一個洞，別針沒有。|A needle has a hole in it. A pin doesn't.
a|idle|所以呢？|And?
g|idle|針會帶著線走。別針只會停在一個地方。|A needle takes the thread along with it. A pin just stays put.
g|happy|她選了比較好的那條。|She chose the better one.
@chandani
g|nervous|那隻狼，是不是好幾天沒有吃東西了？|That wolf. Do you think he hadn't eaten for days?
a|surprised|故事沒有提過。|The story never mentions it.
g|idle|他可以跟她要蛋糕啊。她一定會分他。|He could've asked for some cake. She'd have shared it.
a|sad|嗯。她一定會。|Mm. She would.
@shirin
g|happy|早安耶，還陪她聊天、陪她玩！|He says good morning, he chats, he wants to play!
g|idle|……這種我遇過。第一句問好，第三句就問你家在哪裡。|…I've met that sort. Hello first, and by the third sentence, where do you live?
a|surprised|你怎麼回他？|What did you say?
g|angry|我說：「我家有七個哥哥！」|I said, "With my seven brothers!"

# 3
s|inn-room
a|idle|狼先到了。奶奶的房間，我想大概像一間小旅店。|The wolf got there first. I picture the grandmother's room as something like a little inn.
a|idle|他敲敲門。奶奶躺在床上問：「是誰呀？」|He knocked. "Who is it?" called the grandmother from her bed.
a|idle|狼把聲音擠得細細的，說：「是我，小紅帽，我帶蛋糕來了。」|The wolf made his voice very thin. "It's me, Little Red Cap," he said. "I've brought you a cake."
a|idle|門上有一條繩子，從外面一拉，門閂就開了。|There was a cord on the door. Pull it from outside, and the latch came up.
a|idle|奶奶起不了床，就說：「你拉一下繩子吧。」|The grandmother couldn't get up, so she said, "Just pull the cord, dear."
a|idle|門開了。狼跳上床，把奶奶整個吞了下去。|The door opened. The wolf leapt onto the bed and swallowed her whole.
a|idle|然後他戴上她的睡帽，拉好被子，躺下來等。|Then he put on her nightcap, pulled up the covers, and lay down to wait.
a|sad|我每次說到這裡，都會想到那條繩子。她是為了孫女才裝的。|Whenever I get to this part I think about that cord. She'd put it there for her granddaughter.
@nadir
g|surprised|整個吞下去？狼的喉嚨沒有那麼寬！|Whole? A wolf's throat isn't that wide!
a|idle|故事裡的狼，比較寬。|It is in stories.
g|idle|蛇就可以。蛇的下巴會分開。|A snake could do it. Their jaws come apart.
g|nervous|……我不應該想這個的。|…I shouldn't have thought of that.
@ahd
g|sad|她聽到是孫女，就開門了。這沒有錯。|She heard it was her granddaughter, so she let her in. There's nothing wrong in that.
a|idle|可是她開錯了。|But it was the wrong one.
g|idle|她沒有。是他拿別人的聲音來用。這筆記在他頭上。|She did no wrong. He used a voice that wasn't his. That goes on his account.
@vellamo
g|surprised|等一下，他是戴著睡帽等？蓋著被子？|Wait. He put on the nightcap to wait? And pulled up the covers?
a|idle|嗯。還拉到下巴。|Mm. Right up to his chin.
g|angry|他把這個當成演戲！人家剛剛才……我真的生氣了。|He's treating it like a play! When he's only just… No, I'm properly angry now.
@mizan
g|sad|一條繩子，裡面和外面都拉得到。|One cord, and it can be pulled from inside or out.
g|idle|所以門一直都是開的。只是看起來關著。|So the door was open all along. It only looked shut.
a|sad|嗯。她就是想讓它開著。|Mm. She wanted it to be.
@chandani
g|sad|奶奶還在生病耶……她連站都站不起來。|But she was ill… She couldn't even stand up.
g|angry|最壞了！欺負生病的人最壞了！|That's the worst! Picking on someone who's ill is the worst!
g|nervous|小、小紅帽先不要去！花再多摘一點！|L-Little Red Cap, don't go yet! Pick more flowers!
@shirin
g|angry|他說是誰就是誰？我們錢莊領兩個銅錢，都要對印章！|He says a name, and that's that? At my bank, you can't take out two coppers without your seal!
a|idle|奶奶家沒有印章。|She didn't have a seal.
g|idle|那就約一個暗號。蛋糕裡放什麼，只有自己家的人知道。|Then agree on a password. What goes in the cake. Only the family would know that.

# 4
s|forest-dusk
a|idle|小紅帽摘了滿滿一把花，才想起奶奶還在等。|Little Red Cap had her arms full of flowers before she remembered her grandmother was waiting.
s|inn-room-dusk
a|idle|她到的時候，門沒有關好。房間裡好暗。|When she got there, the door wasn't quite shut. It was dark inside.
a|idle|奶奶躺在床上，睡帽壓得低低的，樣子有點奇怪。|Her grandmother was in bed, with the nightcap pulled down low, and she looked a little strange.
a|idle|她說：「奶奶，你的耳朵好大。」狼說：「這樣才聽得清楚呀。」|"Grandmother, what big ears you have," she said. "All the better to hear you, dear," said the wolf.
a|idle|她說：「奶奶，你的眼睛好大。」狼說：「這樣才看得清楚呀。」|"Grandmother, what big eyes you have," she said. "All the better to see you," said the wolf.
a|idle|她說：「奶奶，你的手好大。」狼說：「這樣才抱得緊你呀。」|"Grandmother, what big hands you have," she said. "All the better to hold you tight," said the wolf.
a|sad|她問了三次。我覺得，她是在給奶奶三次機會。|She asked three times. I think she was giving her grandmother three chances.
@nadir
g|nervous|（把椅子往這邊挪了一點）|(Shifting the chair a little closer)
a|idle|會冷嗎？|Are you cold?
g|nervous|……不會。這裡聽得比較清楚。|…No. I can hear better from here.
@ahd
g|surprised|狼的耳朵，塞在睡帽裡？|A wolf's ears, stuffed into a nightcap?
a|idle|嗯。大概還有花邊。|Mm. With lace, I should think.
g|happy|……呵。抱歉。我知道現在不該笑。|…Hah. Sorry. I know I shouldn't laugh here.
a|happy|我第一次寫到這裡，也笑了。|I laughed, too, the first time I wrote it down.
@vellamo
g|idle|同一個句型，問三次。每問一次，房間就小一點。|The same question, three times. And each time, the room gets smaller.
g|nervous|這個寫法太厲害了。我手心都是汗。|That's so well done. My palms are sweating.
@mizan
g|idle|耳朵、眼睛、手。她一塊一塊看。|Ears, eyes, hands. She looks at one piece at a time.
g|idle|每一塊都有理由。拼起來，就不像奶奶了。|Every piece has a reason. Put them together, and it isn't her grandmother.
a|sad|她正在拼。|She's putting them together now.
@chandani
g|nervous|快看尾巴！看一下被子下面有沒有尾巴！|Look for a tail! Check under the covers for a tail!
a|idle|她還沒有想到。|She hasn't thought of that yet.
g|angry|小紅帽——！尾巴——！|Little Red Cap! The tail!
a|happy|……她應該聽到了。|…I should think she heard you.
@shirin
g|nervous|我懂。你明明覺得怪，他又都有解釋。|I know this one. You can tell something's off, but he's got an answer for everything.
g|nervous|解釋到後來，你就會覺得是自己太多心。|And after enough answers, you start to think it's just you.
a|sad|嗯。就是那樣。|Mm. That's exactly it.

# 5
a|idle|狼說：「蛋糕放桌上吧。過來，坐在我旁邊。」|"Put the cake on the table," said the wolf. "Come and sit by me."
a|idle|小紅帽走到桌邊。上面有奶奶的剪刀，還有一團紅線。|She went to the table. Her grandmother's scissors were there, and a ball of red thread.
a|idle|就是縫她那頂帽子的線。針還插著，縫到一半。|It was the thread her cap was sewn with. The needle was still in it, halfway through a seam.
a|idle|奶奶每天縫東西，手指上有一塊硬硬的繭。她牽過那隻手，她知道。|Her grandmother sewed every day, and had a hard callus on one finger. She'd held that hand. She knew it.
b|wind
a|idle|她回頭看床上那隻手。風把門吹開了一點，又關上。|She looked back at the hand on the bed. The wind pushed the door open a little, then shut it.
a|idle|她還有一句話沒有問：「奶奶，你的牙齒……」|There was one thing she hadn't asked. "Grandmother, your teeth…"
a|sad|那塊繭是我自己加的。別人說這個故事，都不提奶奶的手。|I added the callus myself. When other people tell this, they never mention her grandmother's hands.
@nadir
g|surprised|繭！那是證據！別人假裝不來！|The callus! That's evidence! No one could fake it!
a|idle|你也有。拿筆的那隻手。|You've got one, too. On your writing hand.
g|nervous|（看了看自己的手指）……那你要記得在哪一根。|(Looking at his own fingers) …Then you'd better remember which finger.
@ahd
g|idle|應該先走到門邊，再問。|She should get to the door first, and ask after.
g|sad|可是床上的人，她叫了一輩子奶奶。要先懷疑，很難。|But she's called that person Grandmother all her life. It's hard to be the first to doubt it.
@vellamo
g|nervous|剪刀、線、門。東西全都擺在桌上了。|Scissors, thread, door. It's all laid out in front of us.
g|nervous|……這次我不猜。我怕我猜對。|…I'm not guessing this time. I'm afraid I'd be right.
@mizan
g|idle|線還連著針。縫到一半的東西，會一直等人回來。|The thread's still on the needle. Something half-sewn just goes on waiting for someone.
g|sad|……好安靜。|…It's so quiet.
@chandani
g|idle|聽我說。第一，不要坐下。第二，把蛋糕丟到床上。|Listen. One, don't sit down. Two, throw the cake on the bed.
g|idle|第三，他去聞蛋糕的時候，就跑。驢子搶食，我都這樣脫身的。|Three, while he's sniffing it, run. That's how I get away when the donkeys mob me.
a|surprised|……這個辦法，比故事裡的好。|…That's better than what's in the story.
g|sad|可是蛋糕是媽媽烤的……|But her mother baked that cake…
@shirin
g|sad|那頂帽子，原來也是用這團線縫的。|So her cap was sewn from that very thread.
a|sad|嗯。奶奶大概正要替她補什麼。|Mm. I expect she was mending something for her.
g|sad|生病了還在補。奶奶都這樣，叫她躺著也不聽。|Ill in bed, and still mending. They're all like that. You can't make them lie down.

# fork
a|idle|那一句話問出去以後，每個地方說的就不一樣了。|Once she asks that question, it goes differently in every place.
a|idle|有三種。今天說哪一種呢？|There are three. Which shall it be today?

# end thread
s|inn-room-dusk
a|idle|這是鄉下的人圍著爐火說的。牙齒的事，她沒有問出口。|This is how they tell it round the fire in the country. She never did ask about the teeth.
a|idle|她說：「奶奶，我想上廁所。」狼怕她跑掉，把紅線綁在她腳上。|"Grandmother, I need the privy," she said. In case she ran, the wolf tied the red thread round her foot.
a|idle|她走到院子裡，把線解下來，綁在李子樹上。然後拚命跑。|Out in the yard she untied it, and tied it to the plum tree. Then she ran for all she was worth.
a|idle|狼拉一拉線，線是緊的。拉到第三次，他才發現那一頭是棵樹。|The wolf tugged the thread. It was tight. Only on the third tug did he find there was a tree on the end.
s|shoreline-dusk
a|idle|前面是一條大河。我沒見過那條河，先借一片海岸。|Ahead of her was a wide river. I've never seen it, so I'm borrowing a seashore.
a|idle|幾個洗衣婦正在洗床單。最小的那個喊：「快，踩上來！」|Some washerwomen were doing the sheets. The youngest of them shouted, "Quick, step on!"
a|idle|她們把床單拉緊，鋪在水面上。小紅帽踩著床單，跑到了對岸。|They pulled a sheet tight across the water, and Little Red Cap ran over it to the other side.
a|idle|狼也要過去。她們說：「好啊。」等他走到中間，一起鬆了手。|The wolf wanted to cross, too. "Of course," they said. And when he was halfway over, they all let go.
@after
a|sad|床單被河水沖走了。那是客人的東西，最小的洗衣婦要賠。|The sheet was washed away. It was a customer's, so the youngest washerwoman had to pay for it.
a|sad|大家只記得小紅帽跑得快。沒有人記得是誰先喊的。|People remember how fast Little Red Cap ran. No one remembers who shouted first.
a|idle|如果是我寫，小紅帽會帶著那團紅線去找她，一起縫一條新的。|If it were mine, Little Red Cap would go back next day with the red thread, and they'd sew a new one together.
@nadir
g|happy|床單拉緊了，真的撐得住！力氣會分到四個角！|If the sheet's pulled tight, it really could hold her! The weight's shared between the corners!
g|idle|她比較輕，又跑得快，所以沒有沉。|She's light, and she was running, so it didn't sink.
a|idle|你要試嗎？|Would you like to try it?
g|nervous|……用桌布就好。放在地毯上。|…With a tablecloth. On the carpet.
g|happy|姊，小時候你把毯子鋪在地上，說旁邊都是河。我跑得很認真。|Sis, when we were little you put a blanket down and said the rest was river. I ran in earnest.
a|happy|你還掉下去過。喊得好大聲。|You fell in once. You made such a noise.
g|happy|因為是真的河啊。那時候。|Well, it was a real river. Back then.
@ahd
g|happy|她先把線綁好，才跑。沒有慌。|She tied the thread first, then ran. She kept her head.
a|idle|你欣賞她。|You admire her.
g|idle|嗯。也欣賞那個先喊的人。她不認識小紅帽，還是喊了。|Mm. And the one who shouted. She didn't know the girl, and shouted anyway.
g|headache|可是鬆手那裡……她們答應要幫他的。答應了又放手。|But letting go, though… They told him they'd help. They said yes, and then let go.
a|idle|對狼說的話，也算數嗎？|Does a promise count, if it's to a wolf?
g|idle|……不知道。換成我，會直接說不幫。然後站在那裡，不讓他過。|…I don't know. I'd just have told him no. And stood there, so he couldn't pass.
g|idle|床單的錢，應該大家一起出。一人一份，就不多了。|They should all chip in for the sheet. Split between them, it isn't much.
@vellamo
g|happy|太好看了！沒有英雄，沒有寶劍，一條線、一條床單，搞定！|That was brilliant! No hero, no sword. One thread, one bedsheet, done!
g|happy|而且理由是上廁所！哪有人敢這樣寫！|And her excuse is the privy! Who'd dare write that?
a|happy|說故事的人，大概都帶過小孩。|I expect the people telling it had all looked after children.
g|idle|不過有一件事。奶奶沒有回來，對吧？|There's one thing, though. The grandmother doesn't come back, does she?
a|sad|這一種裡，沒有。|Not in this one.
g|sad|……那我不打分數。她帶著那團線就好。|…Then I won't give it a score. I'm just glad she's got that thread.
@mizan
g|happy|線從她的腳，換到樹上。長度一樣，拉起來也一樣。|The thread went from her foot to the tree. Same length, same pull.
g|idle|狼那一頭，什麼都沒有變。所以他不知道。|Nothing changed at the wolf's end. So he didn't know.
a|surprised|你把整件事畫成一條線了。|You've drawn the whole thing as one line.
g|idle|李子樹比較倒楣。它本來只是站在那裡。|It's hard luck on the plum tree. It was only standing there.
g|happy|狼拉它三次，問它在做什麼。它說：「結果。」|The wolf tugged it three times and asked how it was. It said, "Plum tired."
a|happy|……Mizan，剛剛那是笑話嗎？|…Mizan, was that a joke?
g|happy|嗯。我想了一會兒。|Mm. It took me a while.
@chandani
g|happy|過去了！她過去了！洗衣服的姊姊好厲害！|She's across! She made it! The washing ladies are amazing!
g|nervous|那……奶奶呢？|And… what about Grandma?
a|sad|這一種說法裡，奶奶沒有回來。|In this telling, she doesn't come back.
g|sad|……那她那天晚上，自己睡嗎？|…So that night, does she sleep all alone?
a|idle|媽媽會陪她。|Her mother's with her.
g|idle|洗衣服的姊姊也可以來。人多一點，會比較好睡。|The washing ladies can come, too. It's easier to sleep with lots of people.
g|sad|睡不著的話，就一起縫床單。|And if they can't sleep, they can sew the sheet.
@shirin
g|happy|上廁所！全天下最好用的理由！老闆都不敢攔！|The privy! The best excuse in the world! Not even my boss dares argue!
a|happy|你常用？|Do you use it often?
g|nervous|……月底對賬的時候，一天用五次。|…At the end of the month, when we do the books, five times a day.
g|lovestruck|不過那個喊「快踩上來」的，我好喜歡她！又年輕，又有義氣！|But the one who shouted "quick, step on", I adore her! So young, and so loyal!
g|sad|結果她要賠床單。做好事還要自己貼錢。|And then she has to pay for the sheet. You do something good and end up out of pocket.
a|idle|小紅帽會去幫她縫。|Little Red Cap will help her sew one.
g|happy|好！那兩個人就是好朋友了！我替她們高興！|Good! Then they're friends for life! I'm so happy for them!

# end scissors
s|inn-room-dusk
a|idle|這是北方森林的說法。她說出口了：「奶奶，你的牙齒好大。」|This is how they tell it in the northern woods. She did say it. "Grandmother, what big teeth you have."
a|idle|狼從床上跳起來，把她也吞了下去。然後他躺回去，睡著了。|The wolf sprang out of bed and swallowed her, too. Then he lay back down and fell asleep.
a|idle|他打呼打得好大聲。有個獵人剛好從門口經過。|He snored terribly loudly. A huntsman happened to be passing the door.
a|idle|獵人想：「老太太怎麼會打這種呼？我進去看看她。」|"That's a strange snore for an old lady," thought the huntsman. "I'd better look in on her."
a|idle|他舉起弓，又放下了。說不定人還在裡面。他拿起了桌上的剪刀。|He raised his bow, and lowered it. They might still be in there. He picked up the scissors from the table.
s|inn-room
a|idle|他剪開狼的肚子，先看到一點紅色。小紅帽跳出來，然後是奶奶。|He cut the wolf's belly open and saw a bit of red. Out jumped Little Red Cap, and then her grandmother.
a|idle|小紅帽搬來大石頭，塞進狼的肚子。狼醒來想跑，才站起來就倒了。|Little Red Cap filled his belly with big stones. The wolf woke, tried to run, and fell down dead.
a|idle|三個人坐下來，把蛋糕吃完了。|And the three of them sat down and finished the cake.
@after
a|sad|奶奶先進去的。她在那裡面，比小紅帽多待了好幾個時辰。|Her grandmother went in first. She was in there hours longer than Little Red Cap.
a|sad|裡面好黑。她應該聽得到孫女進門，聽到她一句一句地問。|It was very dark. She must have heard her granddaughter come in, and ask her questions, one by one.
a|idle|如果是我寫，小紅帽掉下來，會有一隻手接住她。手指上有繭。|If it were mine, when Little Red Cap fell in, a hand would catch her. It would have a callus on one finger.
@nadir
g|surprised|獵人是從打呼聲發現的！他聽出頻率不對！|The huntsman noticed the snoring! He could hear it was the wrong pitch!
g|idle|體型越大，聲音越低。老太太的呼聲應該比較高。|The bigger the body, the lower the sound. An old lady's ought to be higher.
a|idle|你的打呼聲呢？|And what does yours sound like?
g|surprised|我沒有打呼。……有嗎？|I don't snore. …Do I?
a|happy|小小聲。像一隻貓在想事情。|Very softly. Like a cat thinking something over.
g|nervous|……那如果有一天聲音不對，你就進來看。|…Then if it ever sounds wrong, come in and check.
a|sad|好。我會進去。|All right. I will.
@ahd
g|idle|他經過，覺得不對，就進去看。應該這樣做。|He was passing, something seemed wrong, and he went in. That's what one should do.
g|idle|弓也是。他先想裡面有沒有人，才決定。|The bow, too. He thought about who might be inside before he decided.
a|idle|很多人說這個故事，都說他很勇敢。|Most people who tell this say how brave he was.
g|happy|我覺得他很細心。這比較難。|I'd say he was careful. That's harder.
g|sad|……你剛剛說那隻手先接住她。|…What you said, about the hand catching her.
a|idle|嗯？|Mm?
g|idle|那一段，再說一次。慢一點也可以。|Say that part again. You can take your time.
@vellamo
g|surprised|剪刀！我就知道桌上那把剪刀有用！|The scissors! I knew those scissors on the table were there for a reason!
g|idle|不過獵人出現得太剛好了。前面完全沒有提過他。扣一分。|But the huntsman's a bit convenient. Not one mention of him before. I'm taking off a point.
a|idle|剛好經過的人，本來就沒有人會先提。|Nobody mentions a person who just happens to be passing.
g|sad|……也對。我在路上發燒那次，也是一個剛好經過的賣茶人。|…That's true. When I came down with a fever on the road, it was a tea-seller who happened to be passing.
g|sad|我連他的名字都沒有問到。|I never even got his name.
a|idle|那一分呢？|And the point?
g|happy|還他！連同賣茶的那份，加兩分！|He can have it back! Two, with one for the tea-seller!
@mizan
g|idle|帽子在裡面，剪刀在外面。中間隔著一個肚子。|The cap inside, the scissors outside. One belly in between.
g|happy|打開來，第一個看到的是紅色。很好看。|You open it, and the first thing you see is red. That's lovely.
a|idle|石頭呢？|And the stones?
g|idle|拿出兩個人，就放兩個人那麼重的石頭。剛好。|Take two people out, put two people's weight of stone in. Just right.
a|surprised|你在幫他保持平衡。|You're keeping him balanced.
g|idle|嗯。可是他站起來就倒了。所以平衡的不只是重量。|Mm. But he fell when he stood up. So it isn't only weight that balances you.
@chandani
g|happy|奶奶出來了！小紅帽也出來了！|Grandma's out! Little Red Cap's out!
g|sad|奶奶在裡面好勇敢。那麼黑，她又在生病。|Grandma was so brave in there. It was so dark, and she was already ill.
a|sad|嗯。很少有人記得她。|Mm. Hardly anyone remembers her.
g|happy|那我要抱奶奶第一個！再抱小紅帽！再抱獵人！|Then I'm hugging Grandma first! Then Little Red Cap! Then the huntsman!
a|idle|然後呢？|And then?
g|happy|然後吃蛋糕！蛋糕一定要四塊，我也在！|Then cake! It has to be four slices, because I'm there, too!
a|happy|好。我改成四個人。|All right. I'll change it to four.
@shirin
g|nervous|剪、剪開？！等一下，我先把點心放下……|C-cut open?! Wait, let me put this pastry down…
g|happy|出來了！都活著！好，我拿回來了！|They're out! They're alive! Good, I'm picking it up again!
g|lovestruck|那個獵人，聽到打呼就會進去看老人家……這種男人在哪裡！|That huntsman heard a snore and went to check on an old lady… Where do you find a man like that?
a|happy|在森林裡。|In the forest.
g|sad|好遠。我們那條街的，奶奶喊三聲都裝沒聽到。|That's miles off. On my street, an old lady can call three times and they all pretend they're deaf.
a|idle|你會去看嗎？|Do you go?
g|happy|當然啊！隔壁奶奶每次都塞糖給我。我是去看她，不是去看糖！|Of course! The one next door always slips me sweets. I go for her, mind you, sweets or no sweets!

# end stop
s|inn-room-dusk|wind
a|idle|這是最早寫進書裡的說法。它最短。|This is how it went when it was first put in a book. It's the shortest.
a|idle|她說：「奶奶，你的牙齒好大。」狼說：「這樣才好吃掉你。」|"Grandmother, what big teeth you have," she said. "All the better to eat you," said the wolf.
a|idle|故事就停在這裡。那天沒有人經過，門也沒有再打開。|And that's where it stops. No one was passing that day, and the door didn't open again.
b|off
a|idle|寫書的人在後面留了幾句話。他說：「狼有好多種。」|The man who wrote it left a few words at the end. "There are many kinds of wolf," he said.
a|idle|他又說：「有的不凶，會笑著陪你走一段路。那一種最要小心。」|"Some aren't fierce at all," he went on. "They smile, and walk along beside you. Watch for those."
s|farmland-dusk
a|idle|接下來是我自己加的：天黑了，媽媽走到村口，往森林那邊看。|I added the rest myself: at dark, her mother walked to the edge of the village and looked towards the forest.
a|idle|她提了一盞燈，掛在樹枝上。這樣，走夜路的人就看得到。|She'd brought a lamp, and she hung it from a branch, so that anyone walking in the dark could see it.
@after
a|sad|在書裡，媽媽只出現在早上。她把蛋糕遞過去，就沒有再寫到她了。|In the book, the mother's only there in the morning. She hands over the cake, and we never hear of her again.
a|sad|她說過：「不要停下來玩。」這句話，她大概會想一輩子。|"No stopping to play," she'd said. I think she'd turn those words over for the rest of her life.
a|idle|如果是我寫，會有鄰居一個一個走出來，在她旁邊也掛一盞。|If it were mine, the neighbours would come out one by one, and each hang a lamp beside hers.
@nadir
g|sad|……沒有了？|…That's it?
a|idle|沒有了。|That's it.
g|angry|這樣不對。她問了三個問題，每一個都問對了。|That isn't right. She asked three questions, and every one was the right question.
g|angry|會問問題的人，不應該得到這種結果。|Someone who asks questions shouldn't end up like that.
a|surprised|你很少這麼生氣。|You don't often get this angry.
g|nervous|……我回去要走有燈的那條路。姊，你也不要太晚睡。|…I'm going home by the road with lamps. And don't stay up late, Sis.
@ahd
g|angry|他寫的那幾句，是說給女孩聽的。|Those last words of his. He meant them for girls.
a|idle|嗯。要她們小心。|Mm. Telling them to be careful.
g|angry|應該也寫幾句給狼聽。還有砍柴的人。|He should have written some for the wolves, too. And for the men cutting wood.
a|surprised|……從來沒有人這樣說過。|…No one's ever put it like that.
g|idle|小心的事，不能全部交給年紀最小的人。|You can't leave all the being careful to the youngest one there.
a|sad|那你會寫什麼？|What would you write?
g|idle|看見孩子跟陌生人說話，就走過去。問一句就好。|If you see a child talking to a stranger, walk over. One question is enough.
@vellamo
g|sad|（把茶杯放下，沒有說話）|(Putting down the cup without a word)
a|idle|……Vellamo？|…Vellamo?
g|sad|我在等下一句。我以為還有。|I was waiting for the next line. I thought there was more.
a|sad|第一次讀的時候，我也翻到下一頁去找。|The first time I read it, I turned the page to look for it.
g|idle|這種寫法很狠。他故意不給你，你才會記得。|It's a cruel way to write. He holds it back on purpose, so you'll remember.
g|nervous|可是你不要學。你那個燈，留著。|But don't you start doing it. Keep your lamp.
@mizan
g|idle|一條線走到這裡，就斷了。|A line comes this far, and then it breaks.
g|idle|我本來想幫它畫完。可是筆停住了。|I meant to finish it for him. But my pen stopped.
a|sad|縫到一半的東西，會一直等人。|Something half-sewn goes on waiting.
g|sad|嗯。那團紅線還在桌上。|Mm. That red thread's still on the table.
g|sad|（用手背擦了擦眼角）……進沙子了。你家裡有沙子嗎。|(Rubbing an eye with the back of a hand) …I've got sand in it. Is there sand in your house?
a|idle|有一點。我等一下掃。|A little. I'll sweep it up later.
@chandani
g|sad|……|…
a|sad|對不起。這個太難過了。|I'm sorry. This one's very sad.
g|sad|（把自己那塊蛋糕切成兩半，推過來）|(Cutting a slice of cake in two and pushing half across the table)
a|surprised|這是你的。|That's yours.
g|idle|媽媽本來要跟她一起吃的吧。現在沒有人陪媽媽吃了。|Her mother was going to eat with her when she got back. Now she's got nobody to eat with.
g|nervous|所以你陪我吃。我們替她吃一口。|So you eat with me. We'll have a bite for her.
a|sad|好。一人一半。|All right. Half each.
@shirin
g|sad|就這樣？連一個來敲門的都沒有？|That's all? Nobody even knocked?
a|sad|沒有。|Nobody.
g|idle|……那幾句話倒是真的。壞客人從來不拍桌子，都是笑著來的。|…What he wrote is true, though. The really bad customers never bang the counter. They come in smiling.
g|idle|我教新人，也是這樣教。他越客氣，你越要叫人來一起看。|That's what I tell the new clerks. The nicer they are, the sooner you call somebody over.
a|idle|你教得很好。|You teach them well.
g|idle|你也一樣。一個人在家，有人一直問東問西，就來叫我。|The same goes for you. If you're home alone and someone keeps asking questions, come and get me.
g|happy|我帶七個哥哥來！|I'll bring all seven brothers!
a|happy|你沒有哥哥。|You haven't got any brothers.
g|happy|他又不知道！|He doesn't know that!
`
});
