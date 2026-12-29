/* 〈蜘蛛買故事〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   主線用牙買加的版本。西非原版天神要四樣東西,這裡只寫三樣,第四樣刻意不說是什麼,請不要補上。
   每段一題猜答案。 */
TEA.stories.push({
  id: 'spider-stories',
  title: '蜘蛛買故事|How Spider Got the Stories',
  blurb: '世界上的故事本來都是老虎的。小小的蜘蛛想要，老虎說：先把蛇抓來。猜猜看他要怎麼抓。|All the stories in the world used to be Tiger\'s. Little Spider wants them. Catch Snake first, says Tiger. Can you guess how he does it?',
  region: 'africa', place: '西非與牙買加|West Africa and Jamaica',
  origin: '西非阿善提人的故事，主角叫阿南西，就是蜘蛛的意思。被抓去當奴隸的人，把他帶過大海，到了牙買加和加勒比海的其他島。現在那裡的人說故事，還是常常從他開始。|A tale of the Ashanti people of West Africa. Its hero is called Anansi, which means "spider". People who were captured and sold as slaves carried him across the ocean, to Jamaica and the other islands of the Caribbean. Storytellers there still often begin with him.',
  history: '在西非，故事本來是天神的，蜘蛛要拿好幾樣東西去換，還有太太阿索幫他出主意。到了牙買加，天神變成老虎，要抓的只剩下一條蛇。罐子的故事也是從西非來的，說的是蜘蛛想把智慧全部藏起來。在阿善提，不管故事裡有沒有蜘蛛，都可以叫作「蜘蛛的故事」。|In West Africa the stories belong to the sky god. Spider has to pay for them with several things, and his wife Aso tells him how to get them. By the time it reached Jamaica, the sky god had become Tiger, and there was only a snake to catch. The tale of the pot is West African, too. In that one Spider tries to hide away all the wisdom in the world. Among the Ashanti, any tale can be called a "spider story", even if there\'s no spider in it.',
  parts: ['老虎的故事', '果子', '香蕉', '小豬', '竹子'],
  endings: [
    { id: 'spider', title: '蜘蛛的故事|Spider Stories', hint: '牙買加的說法：老虎要說話算話。|As told in Jamaica: Tiger has to keep his word.', source: '牙買加的民間故事|a folk tale from Jamaica' },
    { id: 'sky-box', title: '天神的箱子|The Sky God\'s Box', hint: '西非的說法：阿南西家裡，還有一個更聰明的人。|As told in West Africa: there\'s somebody cleverer in Anansi\'s house.', source: '西非阿善提人的故事|a tale of the Ashanti of West Africa' },
    { id: 'pot', title: '打破的罐子|The Broken Pot', hint: '西非的另一個故事：這次，他什麼都要。|Another West African tale: this time he wants everything.', source: '西非阿善提人的另一個故事|another Ashanti tale' }
  ],
  script: `
# open
a|happy|今天說一隻蜘蛛。他叫阿南西，好瘦好小，可是主意好多。|Today it's about a spider. His name's Anansi. He's small and skinny, and he's full of ideas.
a|happy|他想要全世界的故事。每一段都要請你猜，他用什麼辦法。|He wants all the stories in the world. In every part, you get to guess how he goes about it.
@nadir
g|happy|全世界的故事！有幾個？！|All of them! How many is that?!
a|nervous|沒有人數過。|Nobody's ever counted.
g|happy|那他拿到以後要先數！我可以幫他做目錄！|Then he should count them first! I could make him a list!
@ahd
g|idle|他要那麼多做什麼？|What does he want so many for?
a|idle|他說完了，再告訴你。|I'll tell you when we get to the end.
g|idle|好。先看他怎麼拿。|All right. Let's see how he gets them.
@vellamo
g|surprised|全世界的故事？！那我們兩個都要去跟他批貨耶！|All the stories in the world?! Then you and I would have to buy wholesale from him!
a|nervous|他不知道算多少錢。|I don't know what he'd charge.
g|happy|我去殺價！|Leave the haggling to me!
@mizan
g|happy|蜘蛛。中間一個點，旁邊八條線。|A spider. A dot in the middle, and eight lines.
a|happy|今天還有一條很長的。|There's a very long line today, too.
g|surprised|多長？|How long?
@chandani
g|happy|蜘蛛很乖！會待在自己的網子上！|Spiders are good! They stay on their own webs!
a|happy|這一隻不會待著。|This one doesn't stay anywhere.
g|surprised|那他都去哪裡？|Where does he go, then?
@shirin
g|happy|買故事！要付什麼？金子？銀子？可以分期嗎？！|Buying stories! What does he pay with? Gold? Silver? Can he do it in instalments?!
a|idle|都不是。對方開的價錢，好奇怪。|None of those. It's a very odd price.
g|happy|我最喜歡奇怪的價錢了！|I love an odd price!

# recap
a|idle|前面你還記得吧。我說快一點。|You remember the first part, I think. I'll be quick.
s|bamboo-grove
a|idle|本來故事都叫「老虎的故事」。蜘蛛阿南西想改成他的名字。|All the stories used to be called Tiger stories. Anansi the spider wanted them to have his name.
a|idle|老虎說：「你把蛇活捉來，我就答應。」大家都笑他。|"Bring me Snake, alive," said Tiger, "and you can have them." Everybody laughed.
a|idle|他試過用果子，用香蕉，用小豬，全部都失敗了。|He tried berries, and bananas, and a little pig. Nothing worked.
a|happy|最後他騙蛇，有人覺得竹子比較長。|In the end he told Snake that people were saying the bamboo was longer.
a|idle|蛇氣得要他馬上量，還讓他用繩子綁好，就被他抓住了。|Snake was so cross that he let Anansi tie him to the pole to be measured. And so he was caught.
@nadir
g|happy|我量了一下我自己！躺著比站著長！|I measured myself! I'm longer lying down than standing up!
g|idle|所以蛇應該選早上量。說吧。|So Snake should have done it in the morning. Go on.
@ahd
g|idle|有人說我沒有誰高的時候，我現在都先看他手上有沒有繩子。|When people say I'm not as tall as somebody, I look to see if they've got a rope.
g|idle|說吧。|Go on.
@vellamo
g|happy|我拿他那招去賣布！「有人說你穿不了這個顏色」！|I used his trick to sell cloth! "People say you couldn't wear this colour"!
g|happy|一個早上賣了三匹！快說！|I sold three rolls in a morning! Go on!
@mizan
g|idle|我找了一根竹子回去，畫了一條蛇在上面。|I took a bamboo pole home, and drew a snake on it.
g|happy|剛好一樣長。說吧。|They're exactly the same length. Go on.
@chandani
g|happy|小豬後來有回家！我決定的！|The little pig got home safely! I've decided!
g|happy|所以你可以放心說了！|So you needn't worry! Go on!
@shirin
g|idle|現在有人說「大家都在說你」，我都會先問：「大家是誰？」|If anyone tells me "people are talking about you" now, I say, "Which people?"
g|happy|結果每次都只有他一個！快說！|And it's always just the one! Go on!

# 1
s|bamboo-grove
a|nervous|這是從很遠的島上來的。我沒有去過，先借一片竹林。|This comes from an island a very long way off. I've never been, so I've borrowed a bamboo grove.
a|sad|帶它過海的人，是被抓上船的。他們什麼都不能帶，就帶了故事。|The people who carried it had been captured, and put on ships. They couldn't bring anything but stories.
a|idle|以前森林裡，河是老虎的，路是老虎的，故事也叫「老虎的故事」。|In the forest, it used to be Tiger's river, and Tiger's path. Even the stories were Tiger stories.
a|idle|阿南西走到老虎面前。他只有老虎的一根腳趾頭那麼大。|Anansi went up to Tiger. He was about as big as one of Tiger's toes.
a|happy|他說：「以後那些故事，可不可以叫阿南西的故事？」|"There's something I'd like," he said. "Could they be called Anansi stories from now on?"
a|idle|動物都笑了。老虎也想笑，牠說：「可以。先幫我做一件事。」|All the animals laughed. Tiger felt like laughing, too. "Yes," he said. "If you do one thing for me first."
q|老虎要他做什麼？|What does Tiger want him to do?
o|幫牠抓背|Scratch his back
a|happy|他抓一下，老虎大概沒有感覺。不是這個。|I don't think Tiger would even feel it. It isn't that.
a|surprised|老虎想的是誰都做不到的事：把蛇活捉來。|Tiger wanted something that nobody could do: catch Snake alive.
o|講一百個笑話|Tell a hundred jokes
a|happy|這個阿南西一定會。所以老虎沒有選。|Anansi could do that easily. So Tiger didn't choose it.
a|surprised|老虎想的是誰都做不到的事：把蛇活捉來。|Tiger wanted something that nobody could do: catch Snake alive.
o|把蛇活捉來|Catch Snake alive
a|surprised|對了！大家都覺得這是不可能的。|That's right! Everyone thought it was impossible.
q|end
r
a|idle|老虎說：「把蛇活捉來，給你四天。」大家笑得更大聲了。|"Bring me Snake, alive," said Tiger. "You've got four days." And they laughed louder than ever.
@nadir
g|surprised|老虎的一根腳趾頭？！那蛇有他的好幾百倍長！|As big as one toe?! Then Snake must be hundreds of times as long as he is!
g|happy|這個題目我喜歡！力氣一定不夠，所以只能用想的！|I like this problem! He can't possibly be strong enough, so he'll have to think!
@ahd
g|angry|大家在笑他。|They're laughing at him.
g|idle|他還是問了。這種時候開口，不容易。|He asked anyway. That's not easy, with everyone watching.
@vellamo
g|happy|老闆不想賣，又不想說不，就開一個離譜的價錢！我看多了！|He doesn't want to sell, and he doesn't want to say no, so he asks a silly price! I see it all the time!
g|happy|最怕的就是客人說「好」！|And the thing they dread is when the customer says yes!
@mizan
g|idle|老虎的河，老虎的路。全部都用同一個名字。|Tiger's river, and Tiger's path. It's all the same name.
g|sad|那就分不出來了。跟沒有名字一樣。|Then you can't tell them apart. It's like having no name at all.
@chandani
g|nervous|只有腳趾頭那麼大……老虎打個噴嚏他就飛走了！|Only as big as a toe… If Tiger sneezed, he'd blow away!
g|happy|阿南西加油！我站你這邊！|Come on, Anansi! I'm on your side!
@shirin
g|sad|被抓上船的人，什麼都不能帶……就帶了故事……|They'd been put on ships, and they couldn't bring anything… So they brought stories…
g|idle|好。那我今天要認真聽。|Right. Then I'm going to listen properly today.

# 2
s|forest
a|sad|我總會想，那天笑他的動物裡，有沒有誰回家以後不好意思。|I always wonder if any of the animals who'd laughed felt bad about it at home.
a|idle|第一天，阿南西在蛇每天走的路上，掛了一個藤蔓做的圈。|On the first day Anansi hung a loop of vine across the path that Snake took every day.
a|idle|圈裡放了蛇最喜歡的果子。他自己拉著藤蔓的另一頭，躲在草叢裡。|He put some of Snake's favourite berries in it. Then he hid in the bushes, holding the other end.
a|idle|他想，蛇一伸頭去吃，他就拉緊。|When Snake put his head in, he'd pull it tight.
a|idle|蛇來了。牠看看果子，看看那個圈，慢慢趴了上去。|Along came Snake. He looked at the berries, and he looked at the loop. Slowly he settled himself on top.
a|surprised|阿南西用力拉！結果蛇吃完果子，搖搖尾巴走了。|Anansi pulled with all his might! And Snake finished the berries, waved his tail, and went off.
q|為什麼沒有抓到？|Why didn't it work?
o|蛇太重，壓住了藤蔓|Snake was too heavy
a|happy|蛇太重，對了！牠整條壓在藤蔓上，他一點都拉不動。|Too heavy is right! He was lying on the vine with all his weight, and Anansi couldn't budge it.
o|阿南西忘了拉|Anansi forgot to pull
a|happy|他有拉喔，而且拉到臉都紅了。是拉不動。|He didn't forget. He pulled till he was red in the face. It just wouldn't move.
a|idle|蛇整條壓在藤蔓上。牠太重了。|Snake was lying on the vine with all his weight. He was too heavy.
o|蛇其實不愛吃果子|Snake doesn't like berries
a|happy|蛇很愛吃，全部都吃光了。沒抓到，是因為牠太重。|He does like them. He ate every one. It was his weight that did it.
q|end
r
@nadir
g|happy|是力的問題！藤蔓被壓住了，拉的力氣過不去！|It's to do with forces! If the vine's pinned down, the pull can't get past!
g|idle|他應該把藤蔓繞過樹枝，從上面拉。|He should've run the vine over a branch, and pulled from above.
@ahd
g|idle|蛇先看了那個圈。牠早就知道了。|Snake looked at the loop first. He knew all along.
g|headache|知道了還吃。很有把握。|He knew, and he ate them anyway. He's very sure of himself.
@vellamo
g|happy|哈哈！吃完還搖尾巴！這條蛇有大牌的樣子！|Ha! He waves his tail when he goes! That snake's a star!
g|idle|阿南西白白送了一頓早餐。做生意第一天都是這樣。|So Anansi just gave away a free breakfast. The first day in business is always like that.
@mizan
g|happy|圓圈裡面，躺了一條線。|A line, lying across a circle.
g|idle|圓圈要空的才會動。放滿了，就不會了。|A circle can only move if it's empty. Fill it, and it stops.
@chandani
g|happy|蛇好乖，把果子都吃光光！|Good old Snake, he finished all his berries!
g|nervous|啊，不對，我是站阿南西那邊的！|Oh, no, wait, I'm on Anansi's side!
@shirin
g|happy|他躲在草叢裡，拉到整隻都翻過去了吧！|I bet he pulled so hard that he fell over backwards in those bushes!
g|happy|這種事，沒有人看到就不算！|It doesn't count if nobody saw!
@then
a|idle|阿南西坐在草叢裡，手都磨紅了。他說：「明天再來。」|Anansi sat in the bushes. His hands were sore. "I'll try again tomorrow," he said.

# 3
s|forest
a|idle|第二天，他挖了一個好深的坑。|On the second day he dug a very deep pit.
a|happy|坑底放了一串香蕉。坑的旁邊，他全部塗上了油。|He put a bunch of bananas at the bottom. Then he greased the sides all the way round.
a|idle|他想，蛇爬下去吃，就滑得上不來了。|Snake would climb down to eat, and it'd be too slippery to get out.
a|idle|蛇來了。牠看看香蕉，看看那些亮亮的油。|Along came Snake. He looked at the bananas, and he looked at the shiny grease.
a|idle|牠想了一下，轉過身去。|He thought for a moment, and turned himself round.
a|surprised|過了一會兒，坑裡的香蕉都不見了。蛇一滴油都沒有沾到。|A little later the bananas were all gone. And there wasn't a drop of grease on Snake.
q|蛇是怎麼吃到的？|How did Snake get them?
o|請別人下去拿|He sent somebody else down
a|happy|請別人拿的話，那個人就上不來了。蛇是自己吃到的。|Then they'd have been stuck down there. No, he did it by himself.
a|surprised|尾巴繞著樹，頭伸下去，吃完再縮回來。這樣就不會滑下去了。|He wound his tail round a tree, put his head down, and ate the lot. So he never slipped.
o|用尾巴勾住樹|He held on to a tree with his tail
a|surprised|用尾巴，對了！尾巴繞著樹，頭伸下去，吃完再縮回來。|With his tail, that's right! He wound it round a tree, put his head down, and ate the lot.
o|把坑填滿|He filled in the pit
a|happy|填滿了，香蕉就在最下面了啊。牠用的是自己的尾巴。|Then the bananas would be underneath. No, what he used was his own tail.
a|surprised|尾巴繞著樹，頭伸下去，吃完再縮回來。這樣就不會滑下去了。|He wound his tail round a tree, put his head down, and ate the lot. So he never slipped.
q|end
@nadir
g|surprised|轉過身去！線索是轉過身去！為什麼要轉？！|He turned round! That's the clue! Why did he turn round?!
g|happy|因為要用另外一頭！|Because he needed the other end!
@ahd
g|idle|繩子。我會先綁一條繩子再下去。|A rope. I'd tie one on before I went down.
g|surprised|……牠自己就是繩子。|…He is a rope.
@vellamo
g|idle|油跟香蕉都是要錢的耶。這樣他已經虧兩天了。|Grease and bananas cost money, you know. That's two days he's made a loss.
g|happy|換成我，第二天就會改賣油了！|If it were me, I'd have gone into the grease business by now!
@mizan
g|happy|長的東西可以同時在兩個地方。上面一點，下面一點。|A long thing can be in two places at once. A bit up here, and a bit down there.
g|idle|短的就不行。|A short one can't.
@chandani
g|nervous|塗油？！那別的小動物掉下去怎麼辦？！|Grease?! What if some other little animal falls in?!
g|happy|用完要填起來喔！阿南西！有沒有聽到！|You've got to fill it in afterwards! Anansi! Did you hear me?!
@shirin
g|happy|牠是不是假裝要走，其實偷偷伸長脖子？！|Did he pretend to leave, and then sneakily stretch his neck?!
a|happy|你好懂。|You know all the tricks.
g|happy|我每次經過甜點攤都是這樣！|That's how I walk past the sweet stall!
@then
r
a|idle|蛇走以前還說：「謝謝招待。明天吃什麼？」|"Thank you for having me," said Snake before he left. "What's for tomorrow?"

# 4
s|bamboo-grove-dusk
a|idle|第三天，阿南西用樹枝搭了一個小籠子，縫剛好可以讓蛇鑽進去。|On the third day Anansi built a little cage of sticks, with gaps just wide enough for Snake.
a|idle|他放了幾顆芒果，引來一隻小豬。小豬在裡面吃得好開心。|He put some mangoes in it, and along came a little pig. It went in, and ate very happily.
a|idle|他想，蛇鑽進去吃了小豬，肚子變大，就出不來了。|Snake would go in and eat the pig. Then he'd be too fat to get out.
a|nervous|他有一點對不起那隻小豬。我也是。|He felt a little sorry about the pig. So do I.
a|idle|蛇來了。牠把頭伸進籠子裡。|Along came Snake. He put his head into the cage.
a|sad|如果是我寫，會先寫小豬有沒有名字。|If I were writing it, I'd start with whether the pig had a name.
q|結果怎麼了？|What happened?
o|小豬跟蛇變成朋友|Pig and Snake made friends
a|happy|我也想要那樣。可是牠們只來得及互看一眼。|I'd have liked that. But they only had time for one look at each other.
a|happy|小豬嚇得撞壞籠子，一路叫著跑回家了。|The pig was so scared that it burst the cage, and ran squealing all the way home.
o|小豬撞壞籠子跑了|The pig smashed the cage and ran
a|happy|小豬跑掉了，對了！籠子整個散開，牠一路叫著跑回家。|The pig got away, that's right! The cage flew to bits, and it ran squealing all the way home.
o|蛇吃太飽睡著了|Snake ate too much and fell asleep
a|happy|牠一口都沒有吃到。你可以放心，小豬沒事。|He didn't get a single bite. Don't worry, the pig's all right.
a|happy|小豬嚇得撞壞籠子，一路叫著跑回家了。|The pig was so scared that it burst the cage, and ran squealing all the way home.
q|end
@nadir
g|nervous|這個計畫有一個地方沒有算到。小豬也會動。|There's one thing this plan leaves out. The pig can move, too.
g|idle|果子跟香蕉都不會動。他忘記換算法了。|Berries and bananas don't. He forgot to change his sums.
@ahd
g|angry|拿小豬當餌，不好。|He shouldn't use a pig as bait.
g|idle|要抓蛇是他自己的事。跟小豬沒有關係。|Catching Snake's his own business. It's got nothing to do with the pig.
@vellamo
g|nervous|我不要看！小豬快跑！|I can't look! Run, little pig!
g|idle|……這段的緊張感做得很好。我是用專業的角度在害怕。|…The tension's very well done. I'm being frightened in a professional way.
@mizan
g|idle|小豬是圓的。蛇是長的。籠子是方的。|The pig's round. Snake's long. The cage is square.
g|happy|三個都不一樣。放不在一起。|All three are different. They won't go together.
@chandani
g|angry|不可以！！不可以吃小豬！！阿南西我不站你那邊了！！|No!! He can't eat the pig!! Anansi, I'm not on your side any more!!
a|nervous|等、等一下，還沒有說完。|W-wait, it isn't over yet.
g|nervous|（抓住 Ariadne 的袖子）|(clutching Ariadne's sleeve)
@shirin
g|sad|小豬吃芒果吃得好開心……不要這樣……|It was so happy, eating its mangoes… Don't do this…
g|nervous|你先跟我說牠有沒有事！我再決定要不要聽！|Tell me it's all right first! Then I'll decide if I'm listening!
@then
r
a|idle|小豬平安回家了。阿南西看著一地的樹枝，坐了好久。|So the pig got home safely. Anansi sat looking at the scattered sticks for a long time.

# 5
s|bamboo-grove
a|idle|第四天是最後一天。阿南西什麼都沒有帶，坐在蛇的家門口嘆氣。|The fourth day was the last. Anansi brought nothing with him. He sat down at Snake's front door, and sighed.
a|idle|蛇探出頭來：「你抓了我三天，現在還敢來？」|Snake put his head out. "You've been trying to catch me for three days," he said, "and you dare come here?"
a|sad|阿南西說：「對啊。因為我想證明，大家都說錯了。」|"Yes," said Anansi. "I wanted to prove them all wrong."
a|idle|蛇說：「說錯什麼？」|"Wrong about what?" said Snake.
a|happy|阿南西看看蛇，又看看旁邊那根好長的竹子。他有辦法了。|Anansi looked at Snake, and then at a very long bamboo pole. And he had it.
a|idle|他說了一句話。蛇一聽，就自己躺到竹子旁邊去了。|He said one thing. And Snake went and lay down beside the bamboo of his own accord.
q|阿南西說了什麼？|What did Anansi say?
o|「躺下來，背就不痛了」|"Lie down. It's good for your back"
a|happy|蛇全身都是背耶，那要躺好久。他說的是跟長度有關的。|Snakes are all back, though. It'd take for ever. No, it was about how long he was.
a|surprised|他說：「大家都說，你沒有這根竹子長。」蛇最愛面子了。|"Everyone says that you're shorter than this bamboo," he said. And Snake's very proud.
o|「這根竹子送你」|"You can have this pole"
a|happy|送牠竹子，牠也沒有手可以拿。他說的是跟長度有關的。|He's got no hands to hold it with. No, it was about how long he was.
a|surprised|他說：「大家都說，你沒有這根竹子長。」蛇最愛面子了。|"Everyone says that you're shorter than this bamboo," he said. And Snake's very proud.
o|「大家說你沒有竹子長」|"They say the bamboo's longer"
a|surprised|就是這一句！你也好會騙蛇。|That's the one! You'd be good at tricking snakes.
q|end
@nadir
g|happy|竹子！是量尺！他要量東西！|The bamboo! It's a ruler! He's going to measure something!
g|idle|而且要量，就一定要拉直。拉直了就不會繞著樹了！|And if you want to measure him, he's got to be straight. If he's straight, he can't hold on to a tree!
@ahd
g|idle|前面三天，他都在想蛇要吃什麼。|For three days, he's been thinking about what Snake wants to eat.
g|idle|今天他在想，蛇在意什麼。|Today he's thinking about what Snake cares about.
@vellamo
g|happy|「大家都說錯了」！來了來了！這一句就是鉤子！|"I wanted to prove them all wrong"! Here it comes! That's the hook!
g|happy|誰聽到都會問「說錯什麼」！我也會問！|Anyone would say, "Wrong about what?" I would, too!
@mizan
g|happy|兩條長的，放在一起。|Two long things, side by side.
g|idle|彎的那一條，想跟直的那一條一樣。|The bendy one wants to be like the straight one.
@chandani
g|surprised|今天沒有陷阱！也沒有小豬！我又站他那邊了！|There's no trap today! And no pig! I'm back on his side!
g|idle|他看起來好累喔。蛇應該請他進去坐。|He looks so tired. Snake should ask him in.
@shirin
g|happy|「大家都在說你」！！這一招！！誰都擋不住！！|"People are saying things about you"!! That's the one!! Nobody can resist it!!
g|nervous|我明明知道是騙人的，我現在也好想知道大家說了什麼！|I know it's a trick, and I'm still dying to know what they said!
@then
r
a|idle|蛇氣壞了：「胡說！馬上量給他們看！」|Snake was furious. "Rubbish!" he said. "Measure me this minute, and show them!"
a|idle|阿南西說：「可是你會滑來滑去，會量錯。尾巴先綁一下好不好？」|"But you'll slip about," said Anansi, "and they'll say I got it wrong. Shall I just tie your tail?"
a|idle|綁好了尾巴，他說：「再伸長一點！」蛇閉上眼睛，用力伸到最直。|He tied it. "Now stretch!" he said. Snake shut his eyes, and stretched as straight as he could go.
a|surprised|阿南西把中間綁起來，把頭也綁起來。蛇張開眼睛，已經動不了了。|Anansi tied his middle, and he tied his head. When Snake opened his eyes, he couldn't move.

# fork
a|idle|蛇抓到了。本來在笑的動物，全部都安靜了。|He'd caught Snake. All the animals who'd been laughing went very quiet.
a|idle|故事的後面，要看你在海的哪一邊。|What happens next depends on which side of the sea you're on.
a|happy|三個我都喜歡。你想先聽哪一個？|I like all three. Which would you like first?

# end spider
s|bamboo-grove-dusk
a|idle|阿南西拖著竹子，走了好久，才走到老虎面前。|It took Anansi a long time to drag the bamboo all the way to Tiger.
a|idle|老虎看看蛇，又看看他，不笑了。|Tiger looked at Snake, and looked at him. He wasn't laughing now.
a|idle|老虎說：「我答應過的。從今天起，那些故事都是你的名字。」|"I gave my word," said Tiger. "From today, the stories have your name."
a|happy|所以那個島上的人說故事，都叫「阿南西的故事」。|That's why, on that island, they call them Anansi stories.
a|idle|就算故事裡沒有蜘蛛，也這樣叫。|Even when there isn't a spider in them.
a|sad|這一句是我自己加的：蛇問他：「所以我到底有沒有比較長？」|This line I added myself: "So am I longer, or aren't I?" asked Snake.
@after
a|sad|沒有人說蛇後來有沒有被放開。牠好像就一直綁在那裡。|Nobody says if Snake was ever let go. He might still be tied there.
a|sad|牠不貪吃，也不笨。前面三次，牠都看出來了。|He wasn't greedy, and he wasn't stupid. He'd seen through all the other three.
a|sad|第四次，牠只是想聽別人說一句，你好長喔。|The fourth time, he only wanted somebody to tell him how long he was.
@nadir
g|surprised|對耶！到底有沒有比較長？！量了沒有說結果！|Yes! Was he longer or not?! He measured, and never gave the result!
a|happy|你也想知道。|You want to know, too.
g|angry|當然！量東西一定要寫下來！不然就白量了！|Of course! If you measure something, you've got to write it down! Otherwise what's the point?!
g|idle|尾巴綁一個地方，頭綁一個地方，中間還有一段彎的沒有拉直……|His tail's tied here, and his head's tied there, and there's still a bend in the middle…
g|happy|我算了！蛇比較長！長兩個拳頭！|I've worked it out! Snake's longer! By two fists!
a|happy|……我要寫在頁邊。|…I'm putting that in the margin.
@ahd
g|happy|老虎說話算話。|Tiger kept his word.
a|idle|嗯。牠本來只是想笑一笑。|Mm. He'd only wanted a good laugh.
g|idle|答應的時候是玩笑，做的時候是真的。這樣可以。|It was a joke when he promised it, and he meant it when he did it. That'll do.
g|headache|蛇要放開。他贏了，可是蛇沒有答應要被抓。|Snake has to be let go. Anansi won, but Snake never agreed to be caught.
a|sad|我也這樣想。|I think so, too.
g|idle|去解開，跟牠說一聲「你比較長」。不用花錢。|Go and untie him, and tell him he's longer. It doesn't cost anything.
@vellamo
g|sad|「所以我到底有沒有比較長」……這句你怎麼可以自己加！|"So am I longer, or aren't I?" How could you go and add that!
a|nervous|不好嗎？|Isn't it any good?
g|angry|太好了才生氣！我本來笑得好好的！|It's too good, that's why I'm cross! I was having such a nice laugh!
g|idle|不過這四天，很像我們商會的新人。|Those four days are just like our new recruits, though.
g|happy|前三天一直送東西，第四天才學會聊天！|For three days they give things away. On the fourth, they learn to talk!
g|happy|九十三分！老虎那句「我答應過的」，加兩分！|Ninety-three! And two more for Tiger's "I gave my word"!
@mizan
g|idle|蛇很直。那不是牠的形狀。|Snake's straight. That isn't his shape.
a|sad|嗯。|Mm.
g|sad|有人說你應該要直的，你就會想變成直的。|If people say you ought to be straight, you start wanting to be.
g|idle|（把桌上的繩子，慢慢繞成一個彎彎的形狀）|(slowly laying a piece of string on the table in curves)
g|happy|這樣才是蛇。比竹子長好多，只是看不出來。|That's a snake. He's much longer than the bamboo. You just can't see it.
a|surprised|……牠應該會很想聽到這一句。|…I think he'd have liked to hear that.
@chandani
g|happy|阿南西贏了！大家都不笑他了！|Anansi won! They've stopped laughing at him!
g|sad|……可是現在換成笑蛇了嗎？|…But are they laughing at Snake now?
a|surprised|書上沒有寫。……可能會。|The book doesn't say. …Perhaps they are.
g|angry|不可以！被笑過的人，就不可以笑別人！|They mustn't! If you've been laughed at, you're not allowed to laugh at other people!
g|happy|叫阿南西去跟牠一起吃果子！這次不要放圈圈！|Anansi should go and have some berries with him! And no loops this time!
a|happy|他們現在最熟了。一起過了四天。|They know each other very well by now. They've spent four days together.
@shirin
g|happy|小小一隻，把全森林的故事都改成自己的名字！這個厲害！|He's so tiny, and he got every story in the forest named after him! That's something!
a|idle|用一句話。|With one sentence.
g|idle|而且那句話裡面，有一個字是最毒的。|And there's one word in it that's pure poison.
a|surprised|哪一個？|Which one?
g|idle|「大家」。沒有名字，沒有人數。你想去問都不知道要問誰。|"They." No names, and no numbers. You couldn't ask them if you wanted to.
g|happy|蛇應該先問：「哪一個大家？叫他出來！」我就都這樣問！|Snake should've said, "Which they? Bring them here!" That's what I do!

# end sky-box
s|sky
a|idle|海的這一邊，故事本來不是老虎的。是天神的，收在一個箱子裡。|On this side of the sea, the stories weren't Tiger's. They belonged to the sky god, who kept them in a box.
a|nervous|他要四樣東西來換。有一樣我會怕，跳過去好了。|He wanted four things for them. One of them frightens me, so I'll skip it.
s|private-courtyard
a|happy|剩下蟒蛇、豹，和看不見的小精靈。阿南西回家問太太阿索。|That leaves a python, a leopard, and a fairy nobody can see. Anansi went home and asked his wife, Aso.
a|idle|阿索說：「去跟蟒蛇比，看牠有沒有樹枝長。」蟒蛇就抓到了。|"Take a branch," said Aso, "and ask him if he's longer." And that was the python.
a|idle|她又說：「挖一個坑，早上再去看。」豹就掉進去了。|"Dig a pit," she said, "and go back in the morning." And that was the leopard.
q|看不見的小精靈，要怎麼抓？|How do you catch a fairy you can't see?
o|灑麵粉|Throw flour about
a|happy|灑了會看得到，可是抓不住。阿索的辦法更黏。|Then you'd see her, but you couldn't hold her. Aso's idea was stickier.
a|surprised|她叫阿南西做一個黏黏的娃娃。|She told Anansi to make a sticky doll.
o|做一個黏黏的娃娃|Make a sticky doll
a|surprised|你跟阿索想的一樣！|You think just like Aso!
o|叫她的名字|Call her name
a|happy|叫了她會應，可是還是看不見。阿索想的是，讓她自己黏上來。|She'd answer, but you still couldn't see her. Aso's idea was to make her stick to something.
a|surprised|她叫阿南西做一個黏黏的娃娃。|She told Anansi to make a sticky doll.
q|end
r
a|happy|娃娃是樹膠做的，旁邊放一碗山藥泥。小精靈吃完，說了謝謝。|The doll was made of gum, with a bowl of mashed yam beside it. The fairy ate it up, and said thank you.
a|surprised|娃娃不理她。她生氣拍了一下，手就黏住了。|The doll said nothing. She was offended, and gave it a slap. And her hand stuck fast.
a|happy|天神把大家都叫來，說：「從今天起，這些是蜘蛛的故事。」|The sky god called everyone together. "From today," he said, "these are spider stories."
@after
a|sad|三樣都是阿索想出來的。蜘蛛只是照著做。|Aso thought of all three. The spider just did as he was told.
a|sad|天神說「蜘蛛的故事」的時候，不知道她有沒有站在旁邊。|I wonder if she was standing there when the sky god said "spider stories".
a|sad|如果是我寫，箱子打開，第一個故事會先說給她聽。|If I were writing it, when the box was opened, the very first story would be told to her.
@nadir
g|surprised|三個都是太太想的？！那應該叫阿索的故事！|All three were hers?! Then they should be called Aso stories!
a|sad|嗯。|Mm.
g|angry|作業是別人幫你想的，要寫「謝謝誰」！我們都要寫！|If somebody helps you with your homework, you've got to say who! We all have to!
g|happy|娃娃那個最厲害！看不見的東西，就讓它碰一個黏的！|The doll's the best one! If you can't see a thing, get it to touch something sticky!
g|idle|姊，你跳過去的那一樣是什麼？|What was the one you skipped?
a|nervous|……我不要說。你也不要去查。|…I'm not saying. And don't you look it up.
@ahd
g|idle|他有回家問。|He went home and asked.
a|surprised|你覺得這樣很好？|You think that's good?
g|idle|想不出來，就去問想得出來的人。這樣很好。|If you can't think of something, ask someone who can. That's good.
g|headache|可是最後站在天神前面的時候，應該說一聲，是她想的。|But when he was standing in front of the sky god, he should have said that it was her idea.
g|angry|他沒有說，就不對。|He didn't say so, and that's wrong.
g|idle|你跳過去的那個，以後遇到了，叫我。|That thing you skipped. If you ever meet one, call me.
a|surprised|……嗯。好。|…Mm. I will.
@vellamo
g|happy|阿索才是主角！她連出門都不用！坐在家裡動動嘴巴！|Aso's the real hero! She never even leaves the house! She just sits there and tells him!
a|happy|你喜歡她。|You like her.
g|happy|喜歡！我要請她來商會當顧問！一天一個主意就好！|I love her! I want her at the guild, as an adviser! One idea a day, that's all I ask!
g|idle|阿南西也不壞。他會乖乖照做，這種人其實很少。|He isn't bad, either. He does as he's told. That's rarer than you'd think.
a|idle|幾分？|How many points?
g|happy|阿索一百！阿南西七十！天神三十，收在箱子裡不給人看，扣光光！|A hundred for Aso! Seventy for Anansi! Thirty for the sky god, for keeping them all shut in a box!
@mizan
g|happy|娃娃沒有說話。小精靈看不見。她們兩個很像。|The doll can't talk. The fairy can't be seen. They're rather alike.
a|surprised|哪裡像？|In what way?
g|idle|都是空的。一個沒有聲音，一個沒有樣子。|Something's missing. One hasn't got a voice, and one hasn't got a shape.
g|sad|她說謝謝，沒有人回答她。所以她才會生氣。|She said thank you, and nobody answered. That's why she was cross.
a|sad|……嗯。|…Mm.
g|happy|箱子打開的時候，應該會有好多形狀跑出來。我想畫那個。|When they opened the box, I think a lot of shapes came running out. I'd like to draw that.
@chandani
g|happy|小精靈有說謝謝！她好乖！|The fairy said thank you! She's so good!
g|sad|然後就被黏住了……說謝謝還被黏住……|And then she got stuck… She said thank you, and she got stuck…
a|nervous|故事後來沒有寫她怎麼了。|The story doesn't say what became of her.
g|happy|用油！抹油就掉了！小驢子黏到樹膠都是這樣弄的！|Oil! Put some oil on it, and it comes off! That's what I do when the donkeys get gum on them!
g|idle|你跳過去的那一樣，我也不問是什麼。|I won't ask what the one you skipped was.
a|surprised|你不好奇嗎？|Aren't you curious?
g|laughing|你怕就不要想它！哇嘎嘎！想小驢子！|If it scares you, don't think about it! Wakakaka! Think about donkeys!
@shirin
g|happy|太太在家裡出主意，先生出去跑腿，回來還會問下一步！|She thinks it up at home, and he runs the errands, and comes back to ask what's next!
g|lovestruck|這種夫妻最好了！感情一定很好！|That's the best sort of couple! I bet they're devoted!
a|happy|你不氣他沒有說是她想的嗎？|You aren't cross that he never said it was her idea?
g|angry|氣！回家要跪著道歉！|I am! He can go home and get down on his knees!
g|idle|不過我猜，全村的人早就都知道了。這種事瞞不住的。|But I expect the whole village knew. You can't keep that sort of thing quiet.
g|happy|市場上的太太們，都叫它阿索的故事！|I bet the women at the market all called them Aso stories!

# end pot
s|forest
a|idle|這是同一隻蜘蛛的另一個故事。拿到故事以後，他又想要別的。|This is another tale about the same spider. Now that he had the stories, he wanted something else.
a|idle|他走遍各地，把全世界的智慧都撿起來，裝進一個罐子裡。|He went all over the world, and collected every bit of wisdom there was. He put it all in a pot.
a|nervous|他怕別人偷走，要把罐子藏到最高的樹上。|He was afraid somebody would steal it. So he decided to hide it at the top of the tallest tree.
a|idle|他把罐子綁在肚子前面，往上爬。爬兩步，滑下來。又滑下來。|He tied the pot to his front, and climbed. Two steps up, and down he slid. And down he slid again.
q|為什麼一直滑下來？|Why does he keep sliding down?
o|罐子太重了|The pot's too heavy
a|happy|智慧好像沒有重量。是罐子擋在中間，他抱不到樹。|I don't think wisdom weighs anything. It's that the pot's in the way, and he can't get hold of the tree.
o|罐子擋在肚子前面|The pot's in the way
a|surprised|對了！你跟他的小兒子一樣聰明。|That's right! You're as clever as his little boy.
o|樹不想讓他爬|The tree won't let him
a|happy|樹可能也有意見。不過主要是，罐子擋在中間。|The tree may have had its own ideas. But mostly it's that the pot's in the way.
q|end
r
a|idle|小兒子在樹下看，他說：「爸爸，你把罐子綁在背後啊。」|His little boy was watching from below. "Dad," he said, "why don't you tie it on your back?"
a|surprised|阿南西愣住了。全世界的智慧都在罐子裡，為什麼這一點沒有？|Anansi stopped dead. He had all the wisdom in the world in that pot. So where had this bit come from?
a|angry|他一生氣，罐子掉下去，摔破了。|He was so cross that he let go. The pot fell, and it smashed.
a|happy|大雨把智慧沖進河裡，流到各地。所以每個人都有一點點。|Then the rain washed all the wisdom into the rivers, and away. That's why everybody's got a little.
@after
a|sad|那個小兒子說對了，可是沒有人跟他說「你好聰明」。|The little boy was right. And nobody told him how clever he was.
a|idle|他爸爸以為，智慧撿起來就是自己的了。|His father thought that once you'd picked it up, it was yours.
a|nervous|我抄了那麼多故事，有時候也會覺得那些都是我的。其實不是。|I've copied out so many stories that sometimes I feel they're all mine. They aren't.
@nadir
g|happy|所以蒐集的時候漏了一個！就在他自己家裡！|So he missed a bit! And it was in his own house!
a|happy|嗯。離他最近的那個。|Mm. The nearest bit of all.
g|idle|我們老師也是。什麼都知道，可是眼鏡戴在頭上，他一直找。|My teacher's like that. He knows everything, and he can't find his glasses, and they're on his head.
a|idle|誰告訴他的？|Who tells him?
g|happy|我！每次都是我！|Me! It's always me!
a|happy|Nadir，你好聰明。|Nadir, you're very clever.
g|surprised|……怎、怎麼忽然說這個！|…W-why are you saying that all of a sudden?!
@ahd
g|headache|他想把聰明都收起來，別人就都不聰明了。|He wanted to put it all away. Then nobody else would have had any.
a|sad|嗯。他大概沒有想到這個。|Mm. I don't think he'd thought of that.
g|idle|摔破很好。|It's a good thing it broke.
g|idle|你抄的故事，也是別人給你的。你又說給我聽。|Somebody gave you your stories, too. And then you tell them to me.
a|surprised|……嗯。|…Mm.
g|happy|你沒有綁在肚子前面。你都打開。|You don't tie them to your front. You always open them.
@vellamo
g|happy|哈哈哈！被自己兒子說破！那個表情我一定要看！|Ha ha ha! Shown up by his own little boy! I'd love to have seen his face!
g|idle|我帶學徒也是。我講解了半天，最小的那個說：「門沒有鎖。」|My apprentices do that to me. I'll be explaining away, and the littlest one says, "The door isn't locked."
a|happy|你生氣嗎？|Were you cross?
g|happy|氣啊！氣了三秒！然後請他吃糖！|Yes! For three seconds! And then I gave him a sweet!
g|happy|這個結局我給一百！罐子一定要破！破了才好看！|This ending gets a hundred! The pot has to break! It's no good if it doesn't!
a|happy|難得你沒有扣分。|You didn't take anything off, for once.
@mizan
g|happy|破掉的罐子，比完整的好看。|A broken pot's nicer than a whole one.
a|idle|為什麼？|Why's that?
g|idle|完整的只有一個形狀。破掉的有好多，每一個都不一樣。|A whole one's got just one shape. A broken one's got lots, and they're all different.
g|happy|每個人撿一片。拿出來拼，才知道別人有什麼。|Everybody picks up a piece. You've got to put them together to find out what the others have.
a|surprised|所以我們才要坐在一起喝茶。|So that's why we sit and have tea together.
g|happy|嗯。你那一片，剛好跟我的接起來。|Mm. Your piece fits next to mine. Just right.
@chandani
g|happy|小兒子好厲害！最小的都最厲害！|His little boy's so clever! It's always the littlest!
g|idle|我本來以為我沒有分到。原來下雨的時候，大家都有！|I thought I'd been missed out. But if it was the rain, then everybody got some!
a|happy|你當然有。你有好多。|Of course you did. You've got lots.
g|surprised|真的嗎？！在哪裡？！|Really?! Where?!
a|idle|你剛剛每一題，都先問有沒有小動物受傷。|With every single riddle, you asked if any of the animals got hurt.
g|happy|那個也算喔？！那我要跟小黑說！牠一定也有喝到那場雨！|Does that count?! I've got to tell Blackie! I bet he had some of that rain, too!
@shirin
g|happy|所以我們主管沒有分到，是因為那天他撐傘！|So my boss didn't get any, because he had his umbrella up!
a|happy|……不可以這樣說。|…You mustn't say that.
g|happy|你笑了！你有笑！|You laughed! I saw you!
g|idle|不過我喜歡是下雨。不用排隊，也不用付錢，誰都淋得到。|I like it that it was rain, though. There's no queue, and nothing to pay, and it falls on everyone.
a|idle|你覺得你分到的是什麼？|What do you think you got?
g|happy|看人！我一看就知道誰在難過！……你今天有一點點，對不對？|People! I only have to look to see who's sad! …You are today, a little bit, aren't you?
a|surprised|……現在沒有了。|…Not any more.
`
});
