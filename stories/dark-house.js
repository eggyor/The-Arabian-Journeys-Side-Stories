/* 〈黑屋子裡的寶物〉 接力故事(relay):六位朋友自己走進黑屋子,各摸到一樣東西。
   寫法見 docs/故事寫作規範.md「接力故事」,寫完跑 node tools/check_story.js
   謎底:屋子是空的,他們摸到的是彼此。線索都照立繪:
     Vellamo→Shirin 的書,Nadir→Ahd 的辮子,Ahd→Chandani 的手杖,Shirin→Nadir 的斗篷,Chandani→Vellamo 的頭髮,Mizan 被 Chandani 的手碰到。
   第 1～4 段要越來越像大象,不可以有人說像誰的東西。聽過結局以前,故事集只顯示 veil 的介紹。 */
TEA.stories.push({
  id: 'dark-house', relay: true,
  heading: '六個人摸到的（{a}／{b}）|What six people felt ({a} of {b})',
  title: '黑屋子裡的寶物|The Treasure in the Dark House',
  blurb: '國王說，黑屋子裡有六樣寶物。不可以點燈，不可以說話，只能用手摸。這次，走進去的不是別人，是坐在你對面的朋友。|The king says that there are six treasures in the dark house. No lamps, and no talking. You may only use your hands. And this time, it\'s your own friends who go in.',
  region: 'southasia', place: '印度與波斯|India and Persia',
  veil: {
    origin: '印度和波斯都有的老故事，已經流傳兩千多年了。這一次 Ariadne 偷偷改過，原本的樣子，要等有人聽完結局，才會寫在這裡。|An old tale, told in India and in Persia for more than two thousand years. Ariadne has secretly changed something in it. What it used to be will be written here once somebody has heard the ending.',
    history: '在有些版本裡，走進去的人什麼都看不見。在波斯的版本裡，是屋子太黑了。每個人都只摸到一點點，就以為自己知道答案，最後吵了起來。這裡的線索很公平，細心的人在聽故事以前，就已經看過了。|In some versions the people can\'t see at all. In the Persian one, it\'s the house that\'s dark. Everybody feels one little bit, thinks that he knows the answer, and begins to quarrel. The clues here are quite fair. If you\'re observant, you\'ve seen them all already.'
  },
  origin: '原本屋子裡是一隻大象。最早寫在印度的佛經裡，國王請看不見的人來摸大象。有人摸到腿，說像柱子。有人摸到尾巴，說像掃把。後來波斯詩人薩納伊和魯米也寫過，改成在黑屋子裡摸。|In the real tale, it\'s an elephant. The oldest version is in a Buddhist scripture from India, where a king has blind men feel one. One touches a leg, and says it\'s like a pillar. One touches the tail, and says it\'s like a broom. The Persian poets Sanai and Rumi told it, too, and put the elephant in a dark house.',
  history: '佛教、耆那教、印度教和伊斯蘭的詩人都說過這個故事，大多是在講：每個人都只知道一部分。Ariadne 把大象換成了走進去的六個人。她說，她一直在想，那些人在黑暗裡摸來摸去，怎麼會沒有摸到旁邊的人。|Buddhists, Jains, Hindus and Muslim poets have all told it, mostly to say that each of us knows only a part. Ariadne took out the elephant, and left the six people. She\'d always wondered, she says, how they could feel about in the dark, and never once touch one another.',
  parts: ['硬板', '繩子', '彎的', '薄的', '長毛', '手'],
  chapters: [
    { guest: 'vellamo', title: '一塊硬板|Something Flat', clue: 'Vellamo 摸到一大塊平平的硬板，是皮的，有花紋，還有一點溫溫的。|Vellamo felt something flat and hard. It was leather, with a pattern on it, and it was slightly warm.' },
    { guest: 'nadir', title: '一條繩子|Something Like a Rope', clue: 'Nadir 摸到一條粗粗的繩子，三股編的，尾巴有穗子。拉一下，它會縮回去。|Nadir felt a thick rope, made of three strands, with a tassel at the end. When he pulled it, it pulled back.' },
    { guest: 'ahd', title: '彎彎的東西|Something Curved', clue: 'Ahd 摸到一根彎彎的東西，又硬又滑，套著金屬環，旁邊有鈴聲。|Ahd felt something curved, hard and smooth, with metal rings on it. There was a bell close by.' },
    { guest: 'shirin', title: '一大片薄薄的|Something Thin', clue: 'Shirin 摸到一大片薄薄的東西，會搧來搧去，還有風。|Shirin felt something large and thin that flapped, and made a breeze.' },
    { guest: 'chandani', title: '好長的毛|Something Soft', clue: 'Chandani 摸到好長好軟的毛，香香的。黑暗裡有人偷笑。|Chandani felt long, soft hair that smelled nice. And somebody giggled in the dark.' },
    { guest: 'mizan', title: '一隻手|A Hand', clue: 'Mizan 還沒有伸手，就有一隻手碰到他。他叫了一聲，黑暗裡也有好多人叫。|Before Mizan could reach out, a hand touched him. He yelped. And so did a good many others, in the dark.' }
  ],
  endings: [
    { id: 'lamp', title: '點燈|The Lamp', hint: '六個人都出來了。|All six have had their turn.', source: '印度與波斯的老故事，謎底是 Ariadne 換的|an old tale from India and Persia, with a new answer by Ariadne' }
  ],
  script: `
# 1
a|happy|今天的故事，要請你自己走進去。|Today, I'd like you to walk into the story yourself.
g|surprised|我？！我要演誰？！|Me?! What part have I got?!
a|happy|演你自己。|Yourself.
g|happy|這個我練了十八年了！開始吧！|I've been rehearsing that one for eighteen years! Let's go!
s|palace-hall-dusk
a|idle|有一位國王，請了六個人來。你是其中一個。|There was a king who sent for six people. You were one of them.
a|idle|國王說：「那間黑屋子裡，有六樣寶物。它們都是自己走進去的。」|"There are six treasures in that dark house," said the king. "They walked in by themselves."
g|surprised|自己走進去？有腳的寶物？|By themselves? Treasures with feet?
a|idle|國王說：「不可以點燈，也不可以說話。只能用手摸。」|"No lamps," said the king, "and no talking. You may only use your hands."
a|idle|屋子有六個門。他叫每個人走不一樣的門。你走第一個。|The house had six doors. He sent each of you to a different one. Yours was the first.
s|cave-dusk
a|nervous|門關上了，好黑，連自己的手都看不到。你往前走了三步，伸出手。|The door closed. It was so dark that you couldn't see your own hand. You took three steps, and reached out.
g|nervous|（真的把手伸出來）……然後呢？|(actually reaching out) …And then?
a|surprised|你摸到一塊平平的，硬硬的東西。跟你的胸口差不多高。|You felt something flat, and hard. It was about as high as your chest.
g|idle|平的。多大？|Flat. How big?
a|idle|兩隻手張開，剛好按得滿。摸起來不是木頭，也不是石頭。|You could just cover it with both hands. It wasn't wood, and it wasn't stone.
g|happy|讓我摸仔細一點！有沒有接縫？軟的還是硬的？有沒有紋路？|Let me feel it properly! Any seams? Does it give? Is there a grain?
a|happy|有紋路，一圈一圈的，好像有人刻上去的。邊邊有一點金屬。|There's a pattern, in curls, as if somebody had pressed it in. And there's a bit of metal at the edge.
g|idle|……是皮。好皮，有人在保養。|…It's leather. Good leather. Somebody looks after it.
a|surprised|你真的摸得出來？|You can really tell?
g|idle|皮會有一點溫溫的。不是它自己熱，是有東西在後面。|Leather feels a little warm. It isn't warm by itself. There's something behind it.
a|nervous|……對。後面，好像有什麼在慢慢呼吸。|…Yes. Behind it, something seemed to be breathing, very slowly.
g|surprised|呼吸？！|Breathing?!
q|你覺得 Vellamo 摸到的是什麼？|What do you think Vellamo's touching?
o|一隻好大的動物|A very large animal
a|idle|一隻好大的動物。會自己走進去，有皮，會呼吸。嗯，很有可能。|A very large animal. It walked in by itself, it's got a hide, and it's breathing. Mm. It could be.
o|一扇門|A door
a|idle|一扇門。那門後面是誰在呼吸呢？|A door. Then who's breathing behind it?
o|一個寶箱|A treasure chest
a|idle|寶箱！國王說有寶物，合理。只是寶箱要怎麼自己走進去？|A treasure chest! Well, he did say treasure. But how does a chest walk in by itself?
q|end
r
g|idle|會自己走，有皮，還穿金戴銀的。國王養的，而且是大傢伙。|It walks, it's got a hide, and it's wearing metal. It belongs to the king, and it's big.
g|happy|我去過的地方，只有一種東西是這樣！我先不說！|I've only ever met one thing like that! I'm not saying yet!
s|home
a|happy|你先記在心裡。不要跟別人說喔。|Keep it to yourself. And don't tell the others.
g|happy|好！那下一個是誰走進去？|All right! Who goes in next?
a|idle|第二個門，我想請 Nadir 走。|I thought I'd give the second door to Nadir.
g|nervous|Nadir？那裡面好黑耶……你要牽著他說喔。|Nadir? But it's so dark in there… You'd better hold his hand while you tell it.

# 2
a|happy|今天有一個實驗。你要用摸的，猜出是什麼東西。|I've got an experiment for you today. You have to work out what something is, just by touch.
g|happy|好！我不會偷看！|All right! I won't peek!
a|nervous|也看不到。故事裡面，好黑。|You couldn't. It's very dark in this story.
g|nervous|……多黑？|…How dark?
a|happy|我在旁邊。你可以拉著我的袖子。|I'm right here. You can hold on to my sleeve.
s|palace-hall-dusk
a|idle|國王說，黑屋子裡有六樣寶物，都是自己走進去的。|The king says that there are six treasures in a dark house. They walked in by themselves.
a|idle|不可以點燈，不可以說話。你走第二個門。|No lamps, and no talking. Yours is the second door.
s|cave-dusk
a|nervous|門關上了。什麼都看不到。你慢慢把手往前伸。|The door closes. You can't see a thing. Slowly, you put out your hand.
g|nervous|（拉緊袖子）我、我伸了……|(gripping the sleeve) I, I'm doing it…
a|surprised|你摸到一條繩子。|You feel a rope.
g|surprised|繩子？掛著的，還是放在地上？|A rope? Is it hanging, or on the floor?
a|idle|掛著的。好粗，跟你的手腕差不多。|Hanging. It's thick. About as thick as your wrist.
g|happy|繩子我會！我數一下有幾股！……三股。一左一右，輪流壓過去。|I know about ropes! I'll count the strands! …Three. Left over, right over, taking turns.
a|idle|你往下摸。每隔一段，就有一顆小小圓圓的東西。|You feel your way down. Every so often, there's something small and round on it.
g|idle|間隔一樣嗎？|Are they evenly spaced?
a|happy|差不多一樣。最下面，是一束細細的穗子。|Just about. And at the very end, there's a little tassel.
g|idle|粗的，往下越來越細，尾巴有一撮毛……我好像在書上看過。|Thick at the top, thinner at the bottom, with a tuft at the end… I think I've seen that in a book.
a|nervous|你輕輕拉了一下。|You give it a little pull.
g|nervous|……怎麼了？|…And?
a|surprised|它縮回去了。|It pulls back.
g|surprised|活的？！！|It's alive?!!
q|你覺得 Nadir 摸到的是什麼？|What do you think Nadir's touching?
o|一條尾巴|A tail
a|idle|一條尾巴。粗的，會動，最後有一撮毛。Nadir 也往這邊想。|A tail. It's thick, it moves, and there's a tuft at the end. That's what Nadir's thinking, too.
o|一條蛇|A snake
a|nervous|蛇！可是蛇的身上，不會有一顆一顆的裝飾。……應該不會吧。|A snake! But snakes don't wear little beads. …I don't think they do.
o|拉鈴鐺的繩子|A bell rope
a|idle|拉鈴鐺的繩子！那應該會響才對。它只是縮回去了。|A bell rope! Then it ought to have rung. It only pulled back.
q|end
r
g|idle|會動，有毛，尾巴有人幫牠綁裝飾。那就是國王養的動物。|It moves, and it's got hair, and somebody's decorated its tail. So it's the king's animal.
g|happy|這麼粗的尾巴，身體一定好大！我用比例算一下！|If the tail's that thick, the rest must be enormous! Let me work out the proportions!
s|home
g|happy|我知道了！可是要六個線索才能確定，對不對！|I know what it is! But you need all six clues to be sure, don't you!
a|happy|對。先不要說出來。|I do. Don't say it yet.
g|idle|姊，屋子裡只有我一個人嗎？|Was I the only one in there?
a|nervous|……國王沒有說。|…The king didn't say.
g|nervous|你這樣回答，好可怕喔。|That's a scary way to answer.
a|happy|第三個門，換 Ahd 走。|Ahd gets the third door.

# 3
g|idle|Nadir 剛才看到我，一直看我後面。|I just met Nadir. He kept looking behind me.
a|surprised|後面？|Behind you?
g|headache|我問他看什麼。他說他在想尾巴。|I asked him what he was looking at. He said he was thinking about tails.
a|nervous|……他今天聽了一個跟尾巴有關的故事。現在換你了。|…He's just heard a story with a tail in it. It's your turn now.
s|palace-hall-dusk
a|idle|黑屋子裡有六樣寶物，是自己走進去的。|There are six treasures in a dark house, and they walked in by themselves.
a|idle|國王不准人點燈，也不准人說話。只能用手摸。|The king allows no lamps, and no talking. You may only use your hands.
g|idle|刀可以帶嗎。|Can I take my sword?
a|happy|可以帶。可是不可以拔。|You can. But you mustn't draw it.
g|idle|好。|All right.
s|cave-dusk
a|idle|你走進第三個門。門關上了。|You go in by the third door. It closes behind you.
g|idle|先不動。等眼睛習慣，聽聲音。|I don't move. I let my eyes get used to it, and I listen.
a|surprised|……你好有經驗。|…You've done this before.
g|idle|有呼吸聲。不只一個地方。|I can hear breathing. In more than one place.
a|nervous|你、你先不要聽那麼仔細。你伸手看看。|D-don't listen quite so hard. Put out your hand.
g|idle|嗯。|Mm.
a|idle|你摸到一根硬硬的東西，斜斜的，比你還高。你順著往上摸。|You feel something hard. It's leaning, and it's taller than you are. You run your hand up it.
a|surprised|到了最上面，它彎過來了，彎成一個鉤子。|At the very top it bends over, and makes a hook.
g|idle|滑嗎？|Is it smooth?
a|idle|好滑。磨得很好。中間還套著幾個金屬環。|Very smooth. It's been well polished. And there are metal rings round it.
g|idle|硬的，彎的，磨過，套金環。……有人花很多心思在上面。|Hard, curved, polished, and ringed with gold. …Somebody's taken a lot of trouble over it.
a|happy|這時候，旁邊有一個聲音。叮。|And just then, close by, there's a sound. Ting.
g|surprised|鈴鐺。|A bell.
q|你覺得 Ahd 摸到的是什麼？|What do you think Ahd's touching?
o|一根很長的牙|A very long tusk
a|idle|一根長長的牙，套著金環，還有鈴鐺。國王養的，很可能喔。|A long tusk, with gold rings, and a bell beside it. If it's the king's, it might well be dressed up like that.
o|一把彎刀|A curved sword
a|idle|彎刀！Ahd 說不是。刀不會彎成鉤子，也沒有這麼高。|A curved sword! Ahd says no. They don't bend right over, and they aren't that tall.
o|掛燈的架子|A lamp stand
a|idle|掛燈的架子！那國王為什麼不讓人點燈呢？|A lamp stand! Then why wouldn't the king let anyone light it?
q|end
r
g|idle|是武器的話，我會知道。這個不是拿來打的。|If it were a weapon, I'd know. This isn't for fighting.
g|headache|比我高的牙。那這隻東西很大。我旁邊應該要站不下。|A tusk that's taller than me. Then it's a very big animal. There oughtn't to be room for us both.
a|surprised|……你覺得哪裡怪怪的嗎？|…Does something seem wrong to you?
s|home
g|idle|那個鈴鐺。很小，很高的音。|That bell. It was a small one, with a high note.
g|idle|大的動物，不會用那麼小的。|You wouldn't put one that small on a big animal.
a|nervous|你、你先幫我記住這個。|C-could you remember that for me?
g|happy|嗯。我不說。|Mm. I won't say anything.
a|happy|第四個門，我要請 Shirin 走。|I'm going to ask Shirin to take the fourth door.

# 4
g|happy|大家都說不可以告訴我！好神秘！我好期待！|Nobody's allowed to tell me anything! It's so mysterious! I can't wait!
a|happy|那我們快點開始。你要走進一間黑屋子。|Let's begin, then. You're going to walk into a dark house.
g|nervous|……我現在沒有那麼期待了。|…I'm not looking forward to it quite so much now.
s|palace-hall-dusk
a|idle|裡面有六樣寶物，自己走進去的。不可以點燈，不可以說話。|There are six treasures inside. They walked in by themselves. No lamps, and no talking.
g|surprised|不可以說話？！那我怎麼活！|No talking?! How am I to live!
a|happy|只有一下下。你走第四個門。|It's only for a minute. Yours is the fourth door.
s|cave-dusk
a|nervous|門關上了。好黑，好安靜。|The door closes. It's very dark, and very quiet.
g|nervous|（摀住自己的嘴巴，用力點頭）|(hands over her mouth, nodding hard)
a|idle|你伸出手。忽然，有一陣小小的風，吹在你臉上。|You put out your hand. And all at once, a little breeze blows on your face.
g|surprised|（瞪大眼睛）|(eyes very wide)
a|surprised|你摸到一大片薄薄的東西。它一直在動，搧過來，搧過去。|You feel something large and thin. It keeps moving, this way and that.
g|nervous|我可以說話了嗎？！我要爆炸了！|May I talk now?! I'm going to burst!
a|happy|在這裡可以。在屋子裡不行。|You may out here. Not in there.
g|happy|薄薄的！好大一片！邊邊是一折一折的！|It's thin! It's huge! And the edge is all in folds!
a|idle|摸起來滑滑的。上面有一點一點，小小的，凸起來。|It's smooth. And there are lots of tiny bumps on it.
g|idle|它在搧……是不是在緊張？我緊張的時候也會搧扇子。|It's flapping… Is it nervous? I flap my fan when I'm nervous.
a|nervous|……你怎麼會想到緊張？|…What makes you think that?
g|idle|搧得好快嘛。而且，一碰就往後縮。|Well, it's so fast. And it shrinks back when I touch it.
g|lovestruck|啊！我知道了！是一位穿斗篷的王子！在黑暗中等我！|Oh! I know! It's a prince in a cloak! Waiting for me in the dark!
a|happy|……你每一個故事都這樣猜。|…You guess that in every story.
q|你覺得 Shirin 摸到的是什麼？|What do you think Shirin's touching?
o|一隻大耳朵|A great big ear
a|idle|一隻大耳朵。薄薄的，會搧風。前面三個人聽到，應該都會點頭。|A great big ear. It's thin, and it flaps. The other three would nod at that.
o|一片窗簾|A curtain
a|idle|窗簾！可是屋子的門都關著，沒有風。風是它自己搧出來的。|A curtain! But all the doors are shut, and there isn't any wind. It's making its own.
o|穿斗篷的王子|A prince in a cloak
a|happy|你跟 Shirin 站同一邊！好，我幫你們記下來。|You're on Shirin's side! All right, I'll write that down for you both.
q|end
r
g|happy|好啦，大概是一隻很大很大的動物，耳朵好大。我有聽客人說過。|Oh, all right. It's probably some enormous animal, with enormous ears. A customer told me about them once.
g|idle|可是我還是覺得，牠好緊張喔。這麼大一隻，在怕什麼？|I still think that it was nervous, though. It's so big. What's it got to be afraid of?
s|home
a|surprised|……你這個問題好好。|…That's a very good question.
g|happy|有嗎？那我可以加分嗎？|Is it? Do I get extra points?
a|happy|第五個門，要請最懂動物的人走。|The fifth door's for somebody who really knows about animals.
g|happy|Chandani！牠遇到 Chandani 就不會緊張了！|Chandani! It won't be nervous with her!

# 5
g|happy|Shirin 說有一隻好大的動物在等我！真的嗎？！|Shirin says that there's a huge animal waiting for me! Is there?!
a|nervous|……她說了喔。|…She told you.
g|happy|她說牠好緊張！叫我去摸摸牠！|She says it's nervous! She told me to go and pat it!
a|happy|好。那你走第五個門。|All right. You take the fifth door.
s|palace-hall-dusk
a|idle|國王說，裡面有六樣寶物，都是自己走進去的。|The king says that there are six treasures in there, and that they walked in by themselves.
a|idle|不可以點燈，也不可以說話。|No lamps, and no talking.
g|nervous|不可以說話……那我用心裡說：「不要怕，不要怕。」|No talking… Then I'll say it in my head. "Don't be scared, don't be scared."
s|cave-dusk
a|idle|你走進去。門關上了。你慢慢的，慢慢的，把手伸出去。|You go in. The door closes. And slowly, very slowly, you put out your hand.
g|idle|手心要朝上，先給牠聞。|Palm up, so that it can smell me first.
a|surprised|你摸到了毛。|You feel hair.
g|happy|毛！！|Hair!!
a|idle|好長，好軟，彎彎的，一直垂下來。還有一點香香的。|It's long, and soft, and wavy, and it hangs right down. It smells rather nice.
g|happy|好好摸喔！！比小黑還軟！！|It's so lovely!! It's even softer than Blackie!!
g|surprised|……咦？|…Oh?
a|nervous|怎麼了？|What is it?
g|idle|不是大象。|It isn't an elephant.
a|surprised|！|!
g|idle|我們那邊有大象。大象的毛短短的，刺刺的。|We've got elephants at home. Their hair's short, and prickly.
g|idle|沒有這麼長，也不會香香的。|It isn't long like this. And it doesn't smell nice.
g|idle|也不是馬，不是羊，不是駱駝。我都摸過。|It isn't a horse, or a sheep, or a camel. I've patted all of those.
a|happy|……你好厲害。|…You're amazing.
a|idle|你又輕輕摸了一下。黑暗裡，忽然有人笑了。噗。|You stroke it again, very gently. And in the dark, somebody giggles. Pfft.
g|surprised|笑了？！動物不會這樣笑！！|It giggled?! Animals don't do that!!
q|你覺得 Chandani 摸到的是什麼？|What do you think Chandani's touching?
o|一隻沒有見過的動物|An animal nobody's ever seen
a|idle|沒有見過的動物，毛長長的，怕癢。如果有，我也好想看。|One that nobody's seen, with long hair, and it's ticklish. If there is one, I'd love to meet it.
o|還是大象，牠戴了假髮|It is an elephant, in a wig
a|happy|戴假髮的大象！……我要停一下。我一直在想那個樣子。|An elephant in a wig! …Give me a moment. I can't stop picturing it.
o|不是動物|It isn't an animal
a|surprised|不是動物……你為什麼會這樣想？你先不要說。|It isn't an animal… What makes you think so? No, don't say.
q|end
r
g|nervous|那前面的皮，還有尾巴，還有牙，都是誰的？|Then whose was the leather, and the tail, and the tusk?
a|surprised|他們有跟你說？|They told you?
g|nervous|沒有啦……Nadir 說夢話的時候，我聽到「尾巴」……|N-no… Nadir was mumbling about a tail…
s|home
a|happy|還剩一個門。第六個。|There's one door left. The sixth.
g|idle|是 Mizan 對不對？|It's Mizan, isn't it?
a|nervous|嗯。|Mm.
g|nervous|可是 Mizan 不喜歡……啊。我不說了。|But Mizan doesn't like… Oh. I won't say it.

# 6
a|nervous|今天這個故事，你如果不想聽，可以先跟我說。|If you'd rather not hear today's story, you can tell me.
g|idle|為什麼？|Why?
a|nervous|因為裡面好黑。要用手摸東西。|It's very dark in it. And you have to feel about with your hands.
g|happy|摸東西沒有關係。我喜歡摸東西的邊。|I don't mind that. I like feeling the edges of things.
s|palace-hall-dusk
a|idle|黑屋子裡有六樣寶物，都是自己走進去的。你走第六個門。|There are six treasures in the dark house. They walked in by themselves. Yours is the sixth door.
g|idle|六個門，圍成一圈嗎？|Six doors. Are they in a ring?
a|surprised|……對。剛好一圈。|…Yes. In a ring.
g|happy|那大家都會往中間走。|Then everybody walks towards the middle.
s|cave-dusk
a|idle|門關上了。你站在黑暗裡，沒有急著伸手。|The door closes. You stand there in the dark. You're in no hurry to put out your hand.
g|idle|我先想一下，屋子是什麼形狀。|I'd think about the shape of the room first.
a|idle|你聽到布的聲音，鈴鐺的聲音，還有呼吸。有一點亂。|You hear cloth, and a bell, and breathing. It's rather muddled.
g|idle|不是一個大的東西。是好多小的，靠得很近。|It isn't one big thing. It's a lot of small ones, close together.
a|surprised|……|…
a|nervous|你正要往前走。然後，忽然——|You're about to take a step. And then, suddenly—
a|surprised|有一隻手，碰到你的肩膀。|A hand touches your shoulder.
g|surprised|！！！|!!!
g|nervous|（整個人往後退，連椅子一起，退到牆邊）|(shoots backwards, chair and all, until he hits the wall)
a|nervous|對不起！對不起！是故事裡的！不是真的！|I'm sorry! I'm sorry! It's only in the story! It isn't real!
g|nervous|……是、是熱的嗎？|…W-was it warm?
a|nervous|嗯。是熱的。五根手指頭。|Mm. It was warm. It had five fingers.
g|nervous|我叫了嗎？|Did I yell?
a|surprised|你叫了一聲。然後那隻手也叫了。接著，整間屋子都叫起來了。|You did. And then the hand yelled, too. And then the whole house was yelling.
q|你覺得碰到 Mizan 的是什麼？|What do you think touched Mizan?
o|一隻猴子|A monkey
a|happy|猴子！有五根手指頭，會叫。嗯……你是故意的吧。|A monkey! It's got five fingers, and it yells. Mm… You're doing that on purpose.
o|一個也走進來的人|Somebody else who'd come in
a|happy|也走進來的人……嗯。國王是說，請了六個人。|Somebody else who'd come in… Mm. The king did say that he'd sent for six.
o|國王|The king
a|surprised|國王！他偷偷跟進去了？這個我沒有想過，好像也不錯。|The king! He sneaked in after them? I'd never thought of that. I rather like it.
q|end
r
g|idle|（慢慢把椅子搬回來，隔了兩步）那隻手，也嚇到了。|(slowly bringing his chair back, two steps farther off) That hand was frightened, too.
a|sad|嗯。|Mm.
g|idle|它不知道我在那裡。它以為裡面只有它一個。|It didn't know that I was there. It thought it was all alone.
a|surprised|……Mizan，你知道了，對不對？|…Mizan. You know, don't you?
s|home
g|happy|嗯。可是我先不說。|Mm. But I won't say.
g|idle|叫聲有幾個，我有數。|I counted how many yells there were.
a|happy|幾個？|How many?
g|happy|連我，六個。|Six. With mine.

# final
a|happy|六個門都有人走過了。現在，可以點燈了。|Somebody's been through all six doors now. We can light the lamp.
g|happy|（往前坐了一點）|(edging forward)
a|idle|點燈以前，先把大家摸到的，排成一排。|Before we do, let's put everything that you all felt in a row.

# notes
@vellamo
a|idle|Vellamo 摸到一塊平平的皮，後面有東西在呼吸。|Vellamo felt something flat and hard. It was leather, and something was breathing behind it.
@nadir
a|idle|Nadir 摸到三股編的繩子，有穗子，拉了會縮回去。|Nadir felt a rope, with three strands, and a tassel. When he pulled it, it pulled back.
@ahd
a|idle|Ahd 摸到一根彎彎的，磨得好滑，旁邊有小小的鈴鐺聲。|Ahd felt something curved, and very smooth. There was the sound of a little bell.
@shirin
a|idle|Shirin 摸到一大片薄薄的，搧來搧去。她說，牠好緊張。|Shirin felt something large and thin that flapped. She said that it was nervous.
@chandani
a|idle|Chandani 摸到好長的毛，不是大象。然後有人笑了。|Chandani felt long, soft hair. It wasn't an elephant, she said. And then somebody giggled.
@mizan
a|idle|Mizan 沒有摸到東西。是有一隻手，碰到了他。|Mizan didn't feel anything. A hand touched him.

# yours
@vellamo
g|happy|我是硬硬的那塊！好皮！後面還在呼吸！|I had the flat thing! Good leather! And it was breathing!
@nadir
g|happy|我是繩子！三股！拉了會縮回去！|I had the rope! Three strands! And it pulled back!
@ahd
g|idle|我是彎的那根。旁邊有鈴鐺，很小。|Mine was curved. There was a bell by it. A little one.
@shirin
g|happy|我是薄薄的！一直搧！我說牠好緊張！|I had the thin one! It wouldn't stop flapping! I said that it was nervous!
@chandani
g|happy|我是長長的毛！香香的！會笑！|I had the long hair! It smelled nice! And it giggled!
@mizan
g|nervous|我是……被碰到的。|I was the one… who got touched.

# end lamp
a|idle|皮，繩子，彎彎的，薄薄的，長長的毛。還有一隻手。|Leather, and a rope. Something curved, and something thin. Long hair. And a hand.
q|黑屋子裡，到底是什麼？|So what was in the dark house?
o|一隻大象|An elephant
a|happy|大象！原本的故事，真的就是大象。可是這次，我把牠換掉了。|An elephant! In the real story, it is an elephant. But this time I've changed it.
o|他們六個人|The six of them
a|surprised|他們六個人……你看出來了！什麼時候發現的？！|The six of them… You worked it out! When did you guess?!
o|六隻不一樣的動物|Six different animals
a|happy|六隻動物！會擠在一起，還會一起叫。你好接近了。|Six animals! All squashed together, and all yelling. You're very close.
q|end
r
s|palace-hall
a|idle|國王舉著燈，打開了六個門。|The king held up a lamp, and opened all six doors.
a|surprised|屋子裡沒有大象。屋子是空的。|There was no elephant. The house was empty.
a|happy|只有六個人，擠在正中間，瞪大眼睛，你看我，我看你。|There were only six people, squashed together in the middle, staring at one another.
a|happy|Vellamo 按著 Shirin 懷裡的書。|Vellamo's hands were on the book that Shirin was hugging.
a|happy|Nadir 抓著 Ahd 的辮子。|Nadir had hold of Ahd's braid.
a|happy|Ahd 握著 Chandani 的手杖。|Ahd was gripping Chandani's crook.
a|happy|Shirin 抓著 Nadir 的斗篷，斗篷還在發抖。|Shirin had Nadir by the cloak, and the cloak was still shaking.
a|happy|Chandani 摸的是 Vellamo 的頭髮。偷笑的就是她。|And it was Vellamo's hair that Chandani was stroking. She's ticklish. That was the giggle.
a|nervous|Mizan 已經退到牆邊了。|Mizan was already flat against the wall.
a|idle|有人問：「那寶物呢？」|"But where's the treasure?" somebody said.
a|happy|國王說：「我說過了。六樣，都是自己走進來的。」|"I told you," said the king. "There are six of them. And they walked in by themselves."
q|對了。碰到 Mizan 的那隻手，是誰的？|By the way. Whose hand was it that touched Mizan?
o|Vellamo 的|Vellamo's
a|happy|Vellamo 說：「不是我！我兩隻手都在摸書！」|"It wasn't me!" said Vellamo. "I had both hands on the book!"
o|Chandani 的|Chandani's
a|surprised|Chandani 的臉紅了。她什麼都沒有說。|Chandani went red. She didn't say a word.
o|國王的|The king's
a|happy|國王說：「我在外面舉燈。」可是，他的耳朵有一點紅。|"I was outside, with the lamp," said the king. But his ears were rather pink.
q|end
r
s|home
@after
a|sad|原本的故事裡，大家為了大象吵個不停。沒有說後來和好了沒有。|In the real story they quarrel over what an elephant's like. Nobody says if they ever made up.
a|happy|我每次都在想，那麼黑，怎麼會沒有人摸到旁邊的人呢？|And I always thought, it's so dark, and they're all reaching out. How could they not have touched each other?
@vellamo
g|surprised|是書？！！我摸到的是 Shirin 的書？！！|It was a book?!! I was feeling Shirin's book?!!
a|happy|嗯。後面在呼吸的，就是 Shirin。|Mm. And what was breathing behind it was Shirin.
g|happy|哈哈哈哈！我還說「有人在保養」！對啦，她每天都在擦！|Ha ha ha! I said, "Somebody looks after it"! Well, she does! She polishes it every day!
g|surprised|等一下，那 Chandani 摸到的香香的毛……是我？！|Wait. So that nice-smelling hair of Chandani's… was me?!
a|happy|她說比小黑還軟。|She said that you're softer than Blackie.
g|happy|一百分！！不對，兩百分！！這是我這輩子得到最好的評語！！|A hundred points!! No, two hundred!! That's the best review I've ever had!!
@nadir
g|surprised|尾、尾巴是 Ahd 的辮子？！我拉了耶！！|Th-the tail was Ahd's braid?! I pulled it!!
a|nervous|嗯。它縮回去了。|Mm. And it pulled back.
g|nervous|她有生氣嗎？！我還用比例算她的身體有多大！！|Was she angry?! I even worked out how enormous she must be!!
a|happy|算出來多大？|How big was she?
g|nervous|……跟房子一樣。不要跟她說。|…As big as a house. Don't tell her.
g|idle|不過，原來裡面不是只有我一個人。早知道，我就不會怕了。|I wasn't alone in there, though. If I'd known, I wouldn't have been scared.
a|happy|嗯。大家都在。|Mm. Everybody was there.
@ahd
g|headache|……是 Chandani 的手杖。|…It was Chandani's crook.
a|happy|你說那個不是拿來打的。|You said it wasn't for fighting.
g|idle|嗯。是牽驢子的。難怪磨得那麼滑。|Mm. It's for donkeys. No wonder it's so smooth.
g|idle|我有發現鈴鐺。是她的耳環。我應該要想到的。|I noticed the bell. It was her earring. I should've known.
a|idle|你還說，你聽到不只一個呼吸。|You said that you could hear more than one of them breathing.
g|idle|嗯。所以我沒有拔刀。那些呼吸，都不可怕。|Mm. That's why I didn't draw. None of it sounded dangerous.
g|happy|……還有。有人拉我的頭髮。我知道是誰。|…And somebody pulled my hair. I know who.
@shirin
g|surprised|是 Nadir？！！我的王子是 Nadir？！！|It was Nadir?!! My prince was Nadir?!!
a|happy|你說他好緊張。說對了。|You said that he was nervous. You were right.
g|happy|對耶！我第一個發現的！還有，我說是穿斗篷的！我全對！！|I was! I noticed first! And I said that he was in a cloak! I got it all right!!
a|happy|只有王子那兩個字，不太對。|All but the word "prince".
g|happy|Nadir 也可以當王子啊！怕黑的王子！好可愛！|Nadir could be a prince! A prince who's scared of the dark! How sweet!
g|idle|不過 Vellamo 摸我的書耶……她有沒有說皮很好？|But Vellamo was feeling my book… Did she say that it's good leather?
a|happy|她說，有人在保養。|She said that somebody looks after it.
g|sad|……只有她懂。|…At last. Somebody understands.
@chandani
g|surprised|是 Vellamo 的頭髮！！難怪香香的！！|It was Vellamo's hair!! No wonder it smelled so nice!!
a|happy|只有你，馬上就說不是大象。|You were the only one who knew right away that it wasn't an elephant.
g|happy|因為我真的摸過大象嘛！|Well, I've really patted one!
g|nervous|那個……我有一件事要說……|Um… There's something that I've got to tell you…
a|idle|什麼事？|What is it?
g|sad|碰到 Mizan 的，是我另一隻手……我想找還有沒有毛……|It was my other hand that touched Mizan… I was feeling about for more hair…
a|happy|他早就知道了。他說，那隻手也嚇到了。|He knows. He said that the hand was frightened, too.
g|happy|……那我明天帶胡蘿蔔餅去！放在兩步遠的地方！|…Then I'll take him some carrot cake tomorrow! And put it down two steps away!
@mizan
g|happy|六個叫聲。所以是六個人。|Six yells. So there were six people.
a|happy|你最早知道。|You were the first to know.
g|idle|六個門圍成一圈，大家都往中間走。走到最後，一定會碰到。|Six doors in a ring, and everyone walks to the middle. In the end, you're bound to touch.
a|nervous|對不起，還是嚇到你了。|I'm sorry. I did frighten you.
g|idle|沒有關係。我知道那隻手是誰的。有胡蘿蔔的味道。|It's all right. I know whose hand it was. It smelled of carrots.
a|surprised|你怎麼不說？|Why didn't you say?
g|happy|她在黑的地方伸手，是想找人。這樣就不可怕了。|She was reaching out in the dark to find somebody. When you think of it like that, it isn't frightening.
g|happy|燈亮的時候，那個形狀，我想畫下來。六個人，歪歪的一圈。|I'd like to draw the shape we made, when the lamp came on. Six people, in a crooked ring.
`
});
