/* 〈黑屋子裡的寶物〉 接力故事(relay):六位朋友自己走進黑屋子,各摸到一樣東西。
   寫法見 docs/故事寫作規範.md「接力故事」,寫完跑 node tools/check_story.js
   謎底:屋子是空的,他們摸到的是彼此。線索都照立繪:
     Vellamo→Shirin 的書,Nadir→Ahd 的辮子,Ahd→Chandani 的手杖,Shirin→Nadir 的斗篷,Chandani→Vellamo 的頭髮,Mizan 被 Chandani 的手碰到。
   第 1～4 段只講一個模糊的感覺,讓大家往大象想;第 5 段開始覺得不對;第 6 段是一隻手。
   細節(金屬邊、三股辮、鈴鐺、「自己走進去的」)留到第 5、6 段和 notes 才說,不要提前寫回前面。聽過結局以前,故事集只顯示 veil 的介紹。 */
TEA.stories.push({
  id: 'dark-house', relay: true,
  heading: '六個人摸到的（{a}／{b}）|What six people felt ({a} of {b})',
  title: '黑屋子裡的寶物|The Treasure in the Dark House',
  blurb: '國王說，黑屋子裡有六樣寶物。不可以點燈，不可以說話，只能用手摸。這次，聽故事的人要自己走進去。|The king says that there are six treasures in the dark house. No lamps, and no talking. You may only use your hands. And this time, whoever\'s listening has to go in.',
  region: 'southasia', place: '印度與波斯|India and Persia',
  veil: {
    origin: '印度和波斯都有的老故事，已經流傳兩千多年了。這一次 Ariadne 偷偷改過，原本的樣子，要等有人聽完結局，才會寫在這裡。|An old tale, told in India and in Persia for more than two thousand years. Ariadne has secretly changed something in it. What it used to be will be written here once somebody has heard the ending.',
    history: '在有些版本裡，走進去的人什麼都看不見。在波斯的版本裡，是屋子太黑了。每個人都只摸到一點點，就以為自己知道答案，最後吵了起來。|In some versions the people can\'t see at all. In the Persian one, it\'s the house that\'s dark. Everybody feels one little bit, thinks that he knows the answer, and begins to quarrel.'
  },
  origin: '原本屋子裡是一隻大象。最早寫在印度的佛經裡，國王請看不見的人來摸大象。有人摸到腿，說像柱子。有人摸到尾巴，說像掃把。後來波斯詩人薩納伊和魯米也寫過，改成在黑屋子裡摸。|In the real tale, it\'s an elephant. The oldest version is in a Buddhist scripture from India, where a king has blind men feel one. One touches a leg, and says it\'s like a pillar. One touches the tail, and says it\'s like a broom. The Persian poets Sanai and Rumi told it, too, and put the elephant in a dark house.',
  history: '佛教、耆那教、印度教和伊斯蘭的詩人都說過這個故事，大多是在講：每個人都只知道一部分。Ariadne 把大象換成了走進去的六個人。她說，她一直在想，那些人在黑暗裡摸來摸去，怎麼會沒有摸到旁邊的人。|Buddhists, Jains, Hindus and Muslim poets have all told it, mostly to say that each of us knows only a part. Ariadne took out the elephant, and left the six people. She\'d always wondered, she says, how they could feel about in the dark, and never once touch one another.',
  parts: ['硬板', '繩子', '彎的', '薄的', '長毛', '手'],
  chapters: [
    { guest: 'vellamo', title: '一塊硬板|Something Flat', clue: 'Vellamo 摸到一塊平平的，硬硬的東西。|Vellamo felt something flat and hard.' },
    { guest: 'nadir', title: '一條繩子|Something Like a Rope', clue: 'Nadir 摸到一條粗粗的，好像會動的東西。|Nadir felt something thick and hanging. He thinks it moved.' },
    { guest: 'ahd', title: '彎彎的東西|Something Curved', clue: 'Ahd 摸到一根彎彎的東西，又硬又滑。|Ahd felt something curved, hard and smooth.' },
    { guest: 'shirin', title: '一大片薄薄的|Something Thin', clue: 'Shirin 摸到一大片薄薄的東西，還有一點風。|Shirin felt something large and thin, and a little breeze.' },
    { guest: 'chandani', title: '好長的毛|Something Soft', clue: 'Chandani 摸到好長好軟的毛。她說，這個不太對。|Chandani felt long, soft hair. Something seems odd, she says.' },
    { guest: 'mizan', title: '一隻手|A Hand', clue: 'Mizan 還沒有伸手，就有東西碰到他了。|Before Mizan could reach out, something touched him.' }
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
a|idle|有一位國王，說他有六樣寶物，都放在一間黑屋子裡。|There was a king who said that he had six treasures, all in one dark house.
a|idle|國王說：「不可以點燈，也不可以說話。只能用手摸。」|"No lamps," said the king, "and no talking. You may only use your hands."
g|surprised|不能看，也不能問價錢？！這是什麼生意！|I can't look, and I can't ask the price?! What sort of business is this?!
a|idle|國王又說：「猜得到是什麼，我就請你吃飯。」|"Guess what they are," said the king, "and I'll give you dinner."
g|happy|那我一定要猜到！|Then I'm definitely going to guess!
a|idle|屋子有好幾個門。你走第一個。|The house had several doors. You took the first.
s|cave-dusk
a|nervous|門關上了，好黑，連自己的手都看不到。你往前走了三步，伸出手。|The door closed. It was so dark that you couldn't see your own hand. You took three steps, and reached out.
g|nervous|（真的把手伸出來）……然後呢？|(actually reaching out) …And then?
a|surprised|你摸到一塊平平的，硬硬的東西。|You felt something flat, and hard.
g|idle|平的。多大？|Flat. How big?
a|idle|太黑了，摸不到邊。不像木頭，也不像石頭。|It was too dark to find the edges. It didn't feel like wood, or like stone.
g|idle|（閉起眼睛，手在空中摸來摸去）|(eyes shut, feeling about in the air)
g|happy|……這個不便宜。|…This wasn't cheap.
a|surprised|你連是什麼都還不知道耶。|You don't even know what it is yet.
g|happy|做生意的手，先知道價錢，再知道是什麼！|A trader's hands know the price first, and find out what it is afterwards!
a|nervous|這時候，你好像聽到一個聲音。好小聲。|Just then, you thought that you heard something. It was very faint.
g|nervous|什麼聲音？|What sort of something?
a|nervous|不知道。說不定是你自己在呼吸。|I don't know. Perhaps it was only your own breathing.
g|surprised|你不要突然說這種話！！|Don't just say things like that!!
q|你覺得 Vellamo 摸到的是什麼？|What do you think Vellamo's touching?
o|一隻好大的動物|A very large animal
a|idle|一隻好大的動物，大到摸不到邊。嗯，有可能。我先記下來。|A very large animal, too big to find the edges. Mm. It could be. I'll write that down.
o|一扇門|A door
a|idle|一扇門。在屋子的正中間？嗯，國王的屋子，什麼都有可能。|A door. In the middle of a house? Mm. With kings, you never know. I'll write that down.
o|一個寶箱|A treasure chest
a|idle|寶箱！國王說有寶物，很合理。我先記下來。|A treasure chest! He did say treasure. That makes sense. I'll write that down.
q|end
r
g|idle|才摸了一下，我也說不準。這要再多一點線索。|I only had one feel of it. I can't be sure. We'll need more to go on.
s|home
a|happy|那你先記在心裡。不要跟別人說喔。|Then keep it to yourself. And don't tell the others.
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
a|idle|國王有六樣寶物，放在一間黑屋子裡。|A king has six treasures, in a dark house.
a|idle|不可以點燈，不可以說話。你走第二個門。|No lamps, and no talking. Yours is the second door.
s|cave-dusk
a|nervous|門關上了。什麼都看不到。你慢慢把手往前伸。|The door closes. You can't see a thing. Slowly, you put out your hand.
g|nervous|（拉緊袖子）我、我伸了……|(gripping the sleeve) I, I'm doing it…
a|surprised|你摸到一條長長的東西。|You feel something long.
g|surprised|長長的？掛著的，還是放在地上？|Long? Is it hanging, or on the floor?
a|idle|掛著的。粗粗的，有一點像繩子。|Hanging. It's thick. A bit like a rope.
g|happy|繩子我會！我拉一下，看上面綁著什麼！|I know about ropes! I'll give it a pull, and see what it's tied to!
a|nervous|等、等一下……你已經拉了。|W-wait… You've already pulled it.
g|nervous|……怎麼了？|…What happened?
a|surprised|它好像動了一下。|I think it moved.
g|surprised|我拉它，它當然會動啊？|I pulled it. Of course it moved?
a|nervous|不是。是你放手以後。|No. After you'd let go.
g|nervous|……（兩隻手都拉住袖子）|…(gripping the sleeve with both hands)
q|你覺得 Nadir 摸到的是什麼？|What do you think Nadir's touching?
o|一條尾巴|A tail
a|idle|一條尾巴。長長的，掛著，會動。Nadir 也往這邊想。|A tail. It's long, and it hangs down, and it moves. That's what Nadir's thinking, too.
o|一條蛇|A snake
a|nervous|蛇！那他剛才拉了蛇一下。……我們先不要告訴他。|A snake! Then he's just pulled a snake. …Let's not tell him yet.
o|真的是繩子|It really is a rope
a|idle|真的是繩子。那是誰在另一頭動呢？我先記下來。|It really is a rope. Then who's moving the other end? I'll write that down.
q|end
r
g|idle|會動，會掛著……我好像在書上看過。|It moves, and it hangs down… I think I've seen that in a book.
g|happy|可是只有一個資料，不能下結論！這是最基本的！|But you can't draw a conclusion from one piece of data! That's the first rule!
s|home
a|happy|對。先放在心裡。|That's right. Keep it to yourself for now.
g|nervous|姊，它如果是活的，我剛才有沒有拉痛它？|If it's alive, did I hurt it when I pulled?
a|happy|沒有。它應該只是嚇了一跳。|No. I expect that it was only surprised.
g|idle|那下次我先說對不起再拉。|Next time I'll say sorry first, and then pull.
a|happy|第三個門，換 Ahd 走。|Ahd gets the third door.

# 3
g|idle|Nadir 剛才在門口，對一條繩子說對不起。|Nadir was by the door just now, saying sorry to a rope.
a|surprised|……他好認真。|…He really meant it.
g|headache|我沒有問。|I didn't ask.
a|happy|等一下你就會懂一點點了。換你走進去。|You'll understand a little of it soon. It's your turn to go in.
s|palace-hall-dusk
a|idle|國王有六樣寶物，放在一間黑屋子裡。|A king has six treasures, in a dark house.
a|idle|國王不准人點燈，也不准人說話。只能用手摸。|The king allows no lamps, and no talking. You may only use your hands.
g|idle|刀可以帶嗎。|Can I take my sword?
a|happy|可以帶。可是不可以拔。|You can. But you mustn't draw it.
g|idle|好。|All right.
s|cave-dusk
a|idle|你走進第三個門。門關上了。|You go in by the third door. It closes behind you.
g|idle|先不動。等眼睛習慣，聽聲音。|I don't move. I let my eyes get used to it, and I listen.
a|surprised|……你好有經驗。|…You've done this before.
g|idle|半夜起來倒水，都是這樣。|I do it whenever I get up in the night for some water.
a|idle|等了好久，還是什麼都看不到。你伸出手。|You wait for a good while, and you still can't see a thing. You put out your hand.
a|idle|你摸到一根硬硬的東西。好滑。|You feel something hard. It's very smooth.
g|idle|直的嗎？|Is it straight?
a|idle|下面是直的。你往上摸，它慢慢彎過去了。|It is lower down. As you run your hand up, it slowly begins to curve.
g|idle|硬的，滑的，彎的。|Hard, smooth, and curved.
a|happy|這時候，旁邊有一個很小的聲音。叮。|And just then, close by, there's a tiny sound. Ting.
g|surprised|……嗯？|…Hm?
a|idle|你再聽，就沒有了。|You listen again, and it's gone.
q|你覺得 Ahd 摸到的是什麼？|What do you think Ahd's touching?
o|一根很長的牙|A very long tusk
a|idle|一根長長的牙。硬的，滑的，彎的，都對得上。我先記下來。|A long tusk. Hard, smooth, and curved. It all fits. I'll write that down.
o|一把彎刀|A curved sword
a|idle|彎刀！Ahd 說不是。是刀的話，她一碰就知道。|A curved sword! Ahd says no. She'd know a sword the moment she touched one.
o|掛燈的架子|A lamp stand
a|idle|掛燈的架子！那國王為什麼不讓人點燈呢？我先記下來。|A lamp stand! Then why wouldn't the king let anyone light it? I'll write that down.
q|end
r
g|idle|是武器的話，我會知道。這個不是拿來打的。|If it were a weapon, I'd know. This isn't for fighting.
a|surprised|那是拿來做什麼的？|Then what's it for?
g|idle|不知道。可是常常有人摸，才會那麼滑。|I don't know. But it only gets that smooth if somebody touches it a lot.
s|home
a|idle|你覺得是什麼？|What do you think it is?
g|idle|還不能說。只摸到一根，就說整個是什麼，會錯。|I can't say yet. If you feel one bit, and name the whole thing, you'll be wrong.
a|happy|……你這句話好好。我要寫下來。|…I like that. I'm going to write it down.
a|happy|第四個門，我要請 Shirin 走。|I'm going to ask Shirin to take the fourth door.

# 4
g|happy|大家都說不可以告訴我！好神秘！我好期待！|Nobody's allowed to tell me anything! It's so mysterious! I can't wait!
a|happy|那我們快點開始。你要走進一間黑屋子。|Let's begin, then. You're going to walk into a dark house.
g|nervous|……我現在沒有那麼期待了。|…I'm not looking forward to it quite so much now.
s|palace-hall-dusk
a|idle|裡面有國王的六樣寶物。不可以點燈，不可以說話。|The king's six treasures are inside. No lamps, and no talking.
g|surprised|不可以說話？！那我怎麼活！|No talking?! How am I to live!
a|happy|只有一下下。你走第四個門。|It's only for a minute. Yours is the fourth door.
s|cave-dusk
a|nervous|門關上了。好黑，好安靜。|The door closes. It's very dark, and very quiet.
g|nervous|（摀住自己的嘴巴，用力點頭）|(hands over her mouth, nodding hard)
a|idle|你伸出手。忽然，有一陣小小的風，吹在你臉上。|You put out your hand. And all at once, a little breeze blows on your face.
g|surprised|（瞪大眼睛）|(eyes very wide)
a|surprised|你摸到一大片薄薄的東西。它輕輕動了一下。|You feel something large and thin. It stirs a little.
g|nervous|我可以說話了嗎？！我要爆炸了！|May I talk now?! I'm going to burst!
a|happy|在這裡可以。在屋子裡不行。|You may out here. Not in there.
g|happy|薄薄的！好大一片！|It's thin! It's huge!
a|idle|摸起來滑滑的。你一碰，又有一陣風。|It's smooth. When you touch it, there's another breeze.
g|idle|風……是誰在搧扇子嗎？|A breeze… Is somebody using a fan?
a|surprised|扇子有這麼大嗎？|Do they make fans that big?
g|lovestruck|啊！我知道了！是一位王子！在黑暗中等我！|Oh! I know! It's a prince! Waiting for me in the dark!
a|surprised|薄薄的王子？|A thin prince?
g|happy|他餓了嘛！等我等太久了！|He's hungry! He's been waiting for me for so long!
a|happy|……你每一個故事都這樣猜。|…You guess that in every story.
q|你覺得 Shirin 摸到的是什麼？|What do you think Shirin's touching?
o|一隻大耳朵|A great big ear
a|idle|一隻大耳朵。薄薄的，會搧出風來。嗯，我先記下來。|A great big ear. It's thin, and it makes a breeze. Mm. I'll write that down.
o|一片窗簾|A curtain
a|idle|窗簾！可是門都關著，風是從哪裡來的呢？我先記下來。|A curtain! But the doors are all shut, so where's the breeze from? I'll write that down.
o|一位王子|A prince
a|happy|你跟 Shirin 站同一邊！好，我幫你們記下來。|You're on Shirin's side! All right, I'll write that down for you both.
q|end
r
g|happy|好啦，應該不是王子。我有聽客人說過一種動物，耳朵好大好大。|Oh, all right, it isn't a prince. A customer told me once about an animal with enormous ears.
g|idle|可是我碰到的時候，它往後縮了一下。好像有一點緊張。|It did shrink back when I touched it, though. As if it was a bit nervous.
s|home
a|happy|那麼黑，誰都會緊張的。|Anybody would be, in the dark.
g|nervous|對啊！我也緊張！而且我還不能說話！|I know! I was! And I couldn't even talk!
a|happy|第五個門，要請最懂動物的人走。|The fifth door's for somebody who really knows about animals.
g|happy|Chandani！牠遇到 Chandani 就不會緊張了！|Chandani! It won't be nervous with her!

# 5
g|happy|Shirin 說有一隻好大的動物在等我！真的嗎？！|Shirin says that there's a huge animal waiting for me! Is there?!
a|nervous|……她說了喔。|…She told you.
g|happy|她說牠好緊張！叫我去摸摸牠！|She says it's nervous! She told me to go and pat it!
a|happy|好。那你走第五個門。|All right. You take the fifth door.
s|palace-hall-dusk
a|idle|黑屋子裡有六樣寶物。國王說，它們都是自己走進去的。|There are six treasures in a dark house. The king says that they walked in by themselves.
g|happy|自己走進去的？！那就是動物了！|By themselves?! Then they are animals!
a|idle|不可以點燈，也不可以說話。|No lamps, and no talking.
g|nervous|不可以說話……那我用心裡說：「不要怕，不要怕。」|No talking… Then I'll say it in my head. "Don't be scared, don't be scared."
s|cave-dusk
a|idle|你走進去。門關上了。你慢慢的，慢慢的，把手伸出去。|You go in. The door closes. And slowly, very slowly, you put out your hand.
g|idle|手心要朝上，先給牠聞。|Palm up, so that it can smell me first.
a|surprised|你摸到了毛。|You feel hair.
g|happy|毛！！|Hair!!
a|idle|好長，好軟，一直垂下來。|It's long, and soft, and it hangs right down.
g|happy|好好摸喔！！比小黑還軟！！|It's so lovely!! It's even softer than Blackie!!
g|surprised|……咦？|…Oh?
a|nervous|怎麼了？|What is it?
g|idle|跟我們那邊的大象，不太一樣。|It isn't like the elephants at home.
a|surprised|！|!
g|idle|大象的毛短短的，刺刺的。沒有這麼長。|Their hair's short, and prickly. It isn't long like this.
g|idle|也不是馬，不是羊，不是駱駝。我都摸過。|It isn't a horse, or a sheep, or a camel. I've patted all of those.
a|happy|……你好厲害。|…You're amazing.
a|idle|你又輕輕摸了一下。黑暗裡，有一個好小的聲音。噗。|You stroke it again, very gently. And in the dark, there's a tiny sound. Pfft.
g|surprised|打噴嚏？你感冒了嗎？！|Was that a sneeze? Have you got a cold?!
q|你覺得 Chandani 摸到的是什麼？|What do you think Chandani's touching?
o|一隻沒有見過的動物|An animal nobody's ever seen
a|idle|沒有見過的動物，毛長長的，會打噴嚏。如果有，我也好想看。|One that nobody's seen, with long hair, and it sneezes. If there is one, I'd love to meet it.
o|還是大象，牠戴了假髮|It is an elephant, in a wig
a|happy|戴假髮的大象！……我要停一下。我一直在想那個樣子。|An elephant in a wig! …Give me a moment. I can't stop picturing it.
o|不是動物|It isn't an animal
a|surprised|不是動物……你為什麼會這樣想？你先不要說。|It isn't an animal… What makes you think so? No, don't say.
q|end
r
g|nervous|可是 Nadir 說他摸到尾巴……Shirin 說耳朵好大……|But Nadir said that he felt a tail… And Shirin says the ears are enormous…
a|surprised|……我不是說，不可以跟別人說嗎？|…Didn't I say not to tell the others?
g|idle|尾巴，耳朵，還有這個毛。合不起來。好像不是同一隻。|A tail, and ears, and this hair. They don't go together. It's as if they aren't the same animal.
a|surprised|……不是同一隻。|…Not the same one.
s|home
a|happy|還剩一個門。第六個。|There's one door left. The sixth.
g|idle|是 Mizan 對不對？|It's Mizan, isn't it?
a|nervous|嗯。|Mm.
g|nervous|可是 Mizan 不喜歡……啊。我不說了。|But Mizan doesn't like… Oh. I won't say it.

# 6
a|nervous|今天這個故事，你如果不想聽，可以先跟我說。|If you'd rather not hear today's story, you can tell me.
g|idle|為什麼？|Why?
a|nervous|因為裡面好黑。|It's very dark in it.
g|idle|黑沒有關係。黑的時候，東西的邊會比較清楚。|I don't mind the dark. You notice the edges of things more.
s|palace-hall-dusk
a|idle|黑屋子裡，有國王的六樣寶物。你走第六個門。|The king's six treasures are in the dark house. Yours is the sixth door.
g|idle|六樣寶物，六個門。|Six treasures, and six doors.
a|surprised|……對。剛好一樣多。|…Yes. The same number.
g|idle|嗯。好整齊。|Mm. It's very neat.
s|cave-dusk
a|idle|門關上了。你站在黑暗裡，沒有急著伸手。|The door closes. You stand there in the dark. You're in no hurry to put out your hand.
g|idle|我先想一下，屋子是什麼形狀。|I'd think about the shape of the room first.
a|idle|你聽到一些聲音。有布的，有鈴鐺的。都好小聲。|You hear some sounds. There's cloth, and there's a bell. They're all very faint.
g|idle|有高的，有矮的。不在同一個地方。|Some are high up, and some are low. They aren't all in one place.
a|surprised|……|…
a|nervous|你正要往前走。然後，忽然——|You're about to take a step. And then, suddenly—
a|surprised|有一隻手，碰到你的肩膀。|A hand touches your shoulder.
g|surprised|！！！|!!!
g|nervous|（整個人往後退，連椅子一起，退到牆邊）|(shoots backwards, chair and all, until he hits the wall)
a|nervous|對不起！對不起！是故事裡的！不是真的！|I'm sorry! I'm sorry! It's only in the story! It isn't real!
g|nervous|……是、是熱的嗎？|…W-was it warm?
a|nervous|嗯。是熱的。|Mm. It was warm.
g|nervous|我叫了嗎？|Did I yell?
a|surprised|你叫了一聲。然後那隻手也叫了。接著，整間屋子都叫起來了。|You did. And then the hand yelled, too. And then the whole house was yelling.
q|你覺得碰到 Mizan 的是什麼？|What do you think touched Mizan?
o|一隻猴子|A monkey
a|happy|猴子！有手，會叫。嗯……你是故意的吧。|A monkey! It's got hands, and it yells. Mm… You're doing that on purpose.
o|一個也走進來的人|Somebody else who'd come in
a|nervous|也走進來的人……我什麼都不能說。我的臉有沒有很紅？|Somebody else who'd come in… I can't say a thing. Has my face gone red?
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
g|idle|點燈的時候，再說。|I'll tell you when the lamp's lit.

# final
a|happy|六個門都有人走過了。現在，可以點燈了。|Somebody's been through all six doors now. We can light the lamp.
g|happy|（往前坐了一點）|(edging forward)
a|idle|點燈以前，我又去問了大家一次。有些小地方，他們後來才想起來。|Before we do, I went and asked everyone again. There were little things they'd only remembered later.

# notes
@vellamo
a|idle|Vellamo 摸到平平硬硬的。她後來想起來，是皮的，邊邊有金屬。|Vellamo felt something flat and hard. It was leather, she remembered later, with metal at the edge.
@nadir
a|idle|Nadir 摸到像繩子的。他後來想起來，是三股編在一起的。|Nadir felt something like a rope. It was three strands, he remembered later, plaited together.
@ahd
a|idle|Ahd 摸到滑滑彎彎的。她說，到最上面，彎成了一個鉤子。|Ahd felt something smooth and curved. At the very top, she said, it bent right over into a hook.
@shirin
a|idle|Shirin 摸到薄薄一大片。她說，邊邊垂到地上，還在發抖。|Shirin felt something large and thin. It hung down to the floor, she said, and it was shaking.
@chandani
a|idle|Chandani 摸到好長的毛。她後來想，那個「噗」，不像打噴嚏。|Chandani felt long hair. She's been thinking, and that "pfft" didn't sound like a sneeze.
@mizan
a|idle|Mizan 被一隻手碰到了。他叫了一聲，然後大家都叫了。|A hand touched Mizan. He yelled, and then everybody did.

# yours
@vellamo
g|happy|我是硬硬的那塊！是皮的！好皮！我就說不便宜！|I had the flat thing! It was leather! Good leather! I said that it wasn't cheap!
@nadir
g|happy|我是那條長長的！三股！一左一右，輪流壓過去！|I had the long thing! Three strands! Left over, right over, taking turns!
@ahd
g|idle|我是彎的那根。上面還套著環。旁邊有「叮」一聲。|Mine was curved. It had rings on it. And something close by went "ting".
@shirin
g|happy|我是薄薄的！一直在發抖！好像比我還緊張！|I had the thin one! It wouldn't stop shaking! I think it was more nervous than me!
@chandani
g|happy|我是長長的毛！香香的！|I had the long hair! It smelled nice!
@mizan
g|nervous|我是……被碰到的。|I was the one… who got touched.

# end lamp
a|idle|皮，三股的繩子，一個鉤子，薄薄的一大片，香香的毛。還有一隻手。|Leather. A three-strand rope. A hook. Something thin. Hair that smelled nice. And a hand.
q|黑屋子裡，到底是什麼？|So what was in the dark house?
o|一隻大象|An elephant
a|happy|大象！原本的故事，真的就是大象。可是這次，我把牠換掉了。|An elephant! In the real story, it is an elephant. But this time I've changed it.
a|idle|大象沒有三股的繩子，毛也不會香香的。更沒有手。|Elephants haven't got plaited ropes, and their hair doesn't smell nice. And they haven't got hands.
o|他們六個人|The six of them
a|surprised|他們六個人……你看出來了！什麼時候發現的？！|The six of them… You worked it out! When did you guess?!
o|六隻不一樣的動物|Six different animals
a|happy|六隻！數目對了，你好接近。可是動物不會把皮磨得那麼亮。|Six! You've got the number right. You're very close. But animals don't polish their leather.
q|end
r
s|palace-hall
a|idle|國王舉著燈，打開了六個門。|The king held up a lamp, and opened all six doors.
a|surprised|屋子裡沒有大象。屋子是空的。|There was no elephant. The house was empty.
a|happy|只有六個人，擠在正中間，瞪大眼睛，你看我，我看你。|There were only six people, squashed together in the middle, staring at one another.
a|surprised|那天國王請了六個人，六個門。他忘了跟大家說。|The king had sent for six people, and given each a door. He'd forgotten to mention it.
a|happy|Vellamo 按著 Shirin 懷裡的書。|Vellamo's hands were on the book that Shirin was hugging.
a|happy|Nadir 抓著 Ahd 的辮子。|Nadir had hold of Ahd's braid.
a|happy|Ahd 握著 Chandani 的手杖。|Ahd was gripping Chandani's crook.
a|happy|Shirin 抓著 Nadir 的斗篷，斗篷還在發抖。|Shirin had Nadir by the cloak, and the cloak was still shaking.
a|happy|Chandani 摸的是 Vellamo 的頭髮。那個「噗」，是她怕癢。|And it was Vellamo's hair that Chandani was stroking. She's ticklish. That was the "pfft".
a|nervous|Mizan 已經退到牆邊了。|Mizan was already flat against the wall.
a|idle|有人問：「那寶物呢？」|"But where's the treasure?" somebody said.
a|happy|國王說：「我說過了。六樣，都是自己走進來的。」|"I told you," said the king. "There are six of them. And they walked in by themselves."
q|對了。碰到 Mizan 的那隻手，是誰的？|By the way. Whose hand was it that touched Mizan?
o|Vellamo 的|Vellamo's
a|happy|Vellamo 說：「不是我！我兩隻手都在摸書！」|"It wasn't me!" said Vellamo. "I had both hands on the book!"
a|surprised|這時候，Chandani 的臉紅了。她把另一隻手藏到背後。|And just then, Chandani went red. She hid her other hand behind her back.
o|Chandani 的|Chandani's
a|surprised|Chandani 的臉紅了。她把另一隻手藏到背後，什麼都沒有說。|Chandani went red. She hid her other hand behind her back, and didn't say a word.
o|國王的|The king's
a|happy|國王說：「我在外面舉燈。」|"I was outside, with the lamp," said the king.
a|surprised|這時候，Chandani 的臉紅了。她把另一隻手藏到背後。|And just then, Chandani went red. She hid her other hand behind her back.
q|end
r
s|home
@after
a|sad|原本的故事裡，大家為了大象吵個不停。沒有說後來和好了沒有。|In the real story they quarrel over what an elephant's like. Nobody says if they ever made up.
a|happy|我每次都在想，那麼黑，怎麼會沒有人摸到旁邊的人呢？|And I always thought, it's so dark, and they're all reaching out. How could they not have touched each other?
@vellamo
g|surprised|是書？！！我摸到的是 Shirin 的書？！！|It was a book?!! I was feeling Shirin's book?!!
a|happy|嗯。你聽到的那個聲音，就是 Shirin 在呼吸。|Mm. And that sound you heard was Shirin, breathing.
g|happy|哈哈哈哈！難怪不便宜！她每天都在擦！|Ha ha ha! No wonder it wasn't cheap! She polishes it every day!
g|surprised|等一下，那 Chandani 摸到的香香的毛……是我？！|Wait. So that nice-smelling hair of Chandani's… was me?!
a|happy|她說比小黑還軟。|She said that you're softer than Blackie.
g|happy|一百分！！不對，兩百分！！這是我這輩子得到最好的評語！！|A hundred points!! No, two hundred!! That's the best review I've ever had!!
@nadir
g|surprised|尾、尾巴是 Ahd 的辮子？！我拉了耶！！|Th-the tail was Ahd's braid?! I pulled it!!
a|nervous|嗯。所以你放手以後，它才會動。|Mm. That's why it moved after you'd let go.
g|nervous|她有生氣嗎？！我後來還用比例，算那隻動物有多大！！|Was she angry?! And I worked out how big the animal must be!!
a|happy|算出來多大？|How big was she?
g|nervous|……跟房子一樣。不要跟她說。|…As big as a house. Don't tell her.
g|idle|不過，原來裡面不是只有我一個人。早知道，我就不會怕了。|I wasn't alone in there, though. If I'd known, I wouldn't have been scared.
a|happy|嗯。大家都在。|Mm. Everybody was there.
@ahd
g|headache|……是 Chandani 的手杖。|…It was Chandani's crook.
a|happy|你說那個不是拿來打的。|You said it wasn't for fighting.
g|idle|嗯。是牽驢子的。難怪磨得那麼滑。|Mm. It's for donkeys. No wonder it's so smooth.
g|idle|那聲「叮」，是她的耳環。我應該要想到的。|And that "ting" was her earring. I should've known.
a|surprised|你在裡面，都沒有拔刀。|You didn't draw your sword in there.
g|idle|嗯。後來我有聽到別人的呼吸。都不可怕。|Mm. After a while I could hear other people breathing. None of it sounded dangerous.
g|happy|……還有。有人拉我的頭髮。我知道是誰。|…And somebody pulled my hair. I know who.
@shirin
g|surprised|是 Nadir？！！我的王子是 Nadir？！！|It was Nadir?!! My prince was Nadir?!!
a|happy|你說他好緊張。說對了。|You said that he was nervous. You were right.
g|happy|對耶！我第一個發現的！而且真的是王子！我全對！！|I was! I noticed first! And it really was a prince! I got it all right!!
a|happy|他不是王子喔。|He isn't a prince, you know.
g|happy|Nadir 也可以當王子啊！怕黑的王子！好可愛！|Nadir could be a prince! A prince who's scared of the dark! How sweet!
g|idle|不過 Vellamo 摸我的書耶……她有沒有說皮很好？|But Vellamo was feeling my book… Did she say that it's good leather?
a|happy|她說，這個不便宜。|She said that it wasn't cheap.
g|sad|……只有她懂。|…At last. Somebody understands.
@chandani
g|surprised|是 Vellamo 的頭髮！！難怪香香的！！|It was Vellamo's hair!! No wonder it smelled so nice!!
a|happy|只有你，馬上就說跟大象不一樣。|You were the only one who said right away that it wasn't like an elephant.
g|happy|因為我真的摸過大象嘛！|Well, I've really patted one!
g|nervous|那個……我有一件事要說……|Um… There's something that I've got to tell you…
a|idle|什麼事？|What is it?
g|sad|碰到 Mizan 的，是我另一隻手……我想找還有沒有毛……|It was my other hand that touched Mizan… I was feeling about for more hair…
a|happy|他早就知道了。他說，那隻手也嚇到了。|He knows. He said that the hand was frightened, too.
g|happy|……那我明天帶胡蘿蔔餅去！放在兩步遠的地方！|…Then I'll take him some carrot cake tomorrow! And put it down two steps away!
@mizan
g|happy|六個叫聲。所以是六個人。|Six yells. So there were six people.
a|happy|你最早知道。|You were the first to know.
g|idle|六樣寶物，六個門。數目一樣的時候，常常是同一件事。|Six treasures, and six doors. When two numbers match, they're often the same thing.
a|nervous|對不起，還是嚇到你了。|I'm sorry. I did frighten you.
g|idle|沒有關係。我知道那隻手是誰的。有胡蘿蔔的味道。|It's all right. I know whose hand it was. It smelled of carrots.
a|surprised|你怎麼不說？|Why didn't you say?
g|happy|她在黑的地方伸手，是想找人。這樣就不可怕了。|She was reaching out in the dark to find somebody. When you think of it like that, it isn't frightening.
g|happy|燈亮的時候，那個形狀，我想畫下來。六個人，歪歪的一圈。|I'd like to draw the shape we made, when the lamp came on. Six people, in a crooked ring.
`
});
