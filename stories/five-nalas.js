/* 〈五個那羅〉 寫法見 docs/故事寫作規範.md,寫完跑 node tools/check_story.js
   每段一題猜答案。四位神到現在還有人信,只用轉述的口吻,不嘲笑。第三個結尾是印度人自己寫的喜劇,一樣點到為止。 */
TEA.stories.push({
  id: 'five-nalas',
  title: '五個那羅|The Five Nalas',
  blurb: '公主要選丈夫，大廳裡卻坐著五個一模一樣的那羅。四個是神變的，只有一個是真的。你認得出來嗎？|A princess is to choose her husband. But there are five Nalas in the hall, all exactly alike. Four are gods in disguise, and only one is real. Can you tell which?',
  region: 'southasia', place: '印度|India',
  origin: '出自印度的長詩《摩訶婆羅多》，大約兩千年前寫成。詩裡有一位國王賭輸了國家，躲在森林裡，一位智者就說了那羅的故事來安慰他。|From the Mahabharata, the great Indian epic, put together about two thousand years ago. In it a king has gambled away his kingdom and is living in the forest. A wise man tells him the story of Nala to comfort him.',
  history: '在印度，那羅和達摩衍蒂是最有名的一對夫妻，後來被寫成詩、戲和歌。十二世紀的詩人室利訶奢，光是寫到兩人結婚，就寫了一整本長詩。一六八五年，古吉拉特的說書人普列馬南德寫了一個很好笑的版本，讓四位神在婚禮上吵了起來。|Nala and Damayanti are one of India\'s most famous couples, and there are poems, plays and songs about them. In the twelfth century Shriharsha wrote a whole long poem that only gets as far as the wedding. In 1685 Premanand, a storyteller from Gujarat, wrote a very funny version, in which the four gods fall out with one another at the wedding.',
  parts: ['金色的天鵝', '答應得太快', '不會說謊的人', '五個一模一樣', '真的那一個'],
  endings: [
    { id: 'garland', title: '會枯的花|Flowers That Fade', hint: '最早的說法：四位神輸了，心服口服。|The oldest telling: the four gods lose, and don\'t mind.', source: '印度長詩《摩訶婆羅多》|the Mahabharata, India' },
    { id: 'again', title: '再認一次|Knowing Him Again', hint: '同一首長詩的後半：這次，他一點都不像他。|Later in the same epic: this time, he doesn\'t look like himself at all.', source: '印度長詩《摩訶婆羅多》|the Mahabharata, India' },
    { id: 'wives', title: '誰來了|Look Who\'s Here', hint: '古吉拉特的說法：四位神吵了起來。|As told in Gujarat: the four gods start to quarrel.', source: '印度古吉拉特，普列馬南德《那羅傳》|Premanand\'s Nalakhyan, Gujarat, India' }
  ],
  script: `
# open
a|happy|今天說一個認人的故事。有五個人長得一模一樣，只有一個是真的。|It's about telling people apart. There are five men who look exactly the same, and only one's real.
a|happy|我會給你線索。最後要請你把他找出來。|I'll give you the clues. At the end, I want you to pick him out.
@nadir
g|happy|五選一！這個我可以！線索要給夠喔！|One out of five! I can do that! You've got to give me enough clues, though!
a|happy|都會說。要仔細聽。|You'll get them all. Listen carefully.
g|happy|我把紙準備好了！|I've got my paper ready!
@ahd
g|idle|五個一樣的。那要看走路。|Five the same. Then you look at how they walk.
a|surprised|他們都坐著。|They're all sitting down.
g|idle|……那要看眼睛。|…Then you look at their eyes.
@vellamo
g|happy|五個一模一樣的帥哥？！這是什麼好市場！|Five identical handsome men?! What sort of market is this?!
a|nervous|只有一個是真的。|Only one's genuine.
g|happy|辨別真假貨，正好是我的專業！|Spotting fakes happens to be what I do!
@mizan
g|happy|五個一樣的形狀。可是沒有兩個東西是真的一樣的。|Five shapes, all the same. But no two things are ever really the same.
a|happy|那你一定找得到。|Then I'm sure you'll find him.
g|idle|我看看是哪裡不一樣。|I'll look for the bit that's different.
@chandani
g|happy|我會認！我有三十三頭驢子，沒有認錯過！|I can do that! I've got thirty-three donkeys, and I've never mixed them up!
a|surprised|你都怎麼認？|How do you do it?
g|happy|叫名字！會回頭的就是！|I call their names! The one that looks round is the one!
@shirin
g|happy|公主選丈夫！！五個都帥！！天啊！！|A princess choosing a husband!! And all five are handsome!! Oh my goodness!!
a|nervous|你先吸一口氣。|Take a breath first.
g|lovestruck|吸了！快說！|I have! Go on!

# recap
a|idle|前面我說快一點。|I'll go quickly over the first part.
s|palace-hall
a|idle|達摩衍蒂公主聽了天鵝的話，喜歡上還沒見過面的那羅國王。|Princess Damayanti loved King Nala. They'd never met. A swan had told them about each other.
a|idle|四位神也想娶她，請那羅去說。公主對那羅說：「我選你。」|Four gods wanted to marry her, too. They sent Nala to ask for them, and he did. "I choose you," she said.
a|idle|選丈夫那天，四位神都變成那羅。大廳裡坐著五個一模一樣的人。|On the day she was to choose, all four gods turned into Nala. Five men sat there, exactly alike.
a|happy|她說了真心話，神讓她看見線索。花會枯的那一個，才是他。|She spoke from her heart, and the gods let her see the signs. The one whose flowers were fading was him.
@nadir
g|happy|我教同學玩這個！五個人裡面，誰沒有影子！|I taught my friends to play it! Which of the five hasn't got a shadow!
g|idle|結果太陽下山，大家都沒有。說吧。|Then the sun went down, and none of us had. Go on.
@ahd
g|idle|我記得。會流汗的是真的。|I remember. The real one sweats.
g|happy|這樣我每天都是真的。說吧。|Then I'm real every day. Go on.
@vellamo
g|happy|我現在驗貨，第一句就問：「會不會枯？」|When I check goods now, the first thing I ask is, "Does it fade?"
g|happy|不會枯的都是假花！快說！|If it doesn't, it's a fake flower! Go on!
@mizan
g|idle|五個那羅，我畫過了。四個很好畫，一個很難。|I've drawn the five Nalas. Four were easy, and one was hard.
g|happy|難的那個就是他。說吧。|The hard one was him. Go on.
@chandani
g|happy|天鵝！我記得天鵝！牠好會講話！|The swan! I remember the swan! It could talk so well!
g|happy|後面還有天鵝嗎？快說！|Is there any more of the swan? Go on!
@shirin
g|happy|我每天睡覺以前都想一次，她拿著花走過去！|Every night before I go to sleep, I think of her walking over with those flowers!
g|lovestruck|然後呢！再說一種！|And then! Tell me another one!

# 1
s|private-courtyard
a|idle|從前印度有個年輕國王叫那羅。他會騎馬，會做菜，不說謊。|Once in India there was a young king called Nala. He could ride, and he could cook, and he never told a lie.
a|happy|有一天，他在花園裡抓到一隻金色的天鵝。|One day in his garden, he caught a golden swan.
a|surprised|天鵝開口說話了：「放了我，我就幫你做一件事！」|And the swan spoke. "Let me go," it said, "and I'll do something for you!"
a|idle|那羅本來就捨不得關牠，馬上就放手了。|Nala had never wanted to keep it shut up. He let go at once.
a|idle|天鵝拍拍翅膀，往南邊飛。那裡有另外一個國家。|The swan flapped its wings, and flew south, to another kingdom.
q|天鵝要幫他做什麼？|What's the swan going to do for him?
o|帶一袋金子回來|Bring him a bag of gold
a|happy|金子？牠自己就是金色的。不過那羅不缺金子。|Gold? It's gold already. But Nala isn't short of that.
a|surprised|牠要去跟一位公主說他有多好。牠是一隻媒人天鵝。|It was going to tell a princess how nice he was. It's a matchmaking swan.
o|去跟一位公主說他有多好|Tell a princess how nice he is
a|surprised|跟公主說他好，對了！牠是一隻媒人天鵝。|Telling a princess is right! It's a matchmaking swan.
o|教他怎麼飛|Teach him to fly
a|happy|教他飛！我也想學。可是牠覺得，那羅缺的是別的東西。|Flying! I'd like to learn, too. But the swan thought that he needed something else.
a|surprised|牠要去跟一位公主說他有多好。牠是一隻媒人天鵝。|It was going to tell a princess how nice he was. It's a matchmaking swan.
q|end
r
a|happy|天鵝對達摩衍蒂公主說：「有個人叫那羅，抓到我又放了我。」|The swan said to Princess Damayanti, "There's a man called Nala. He caught me, and then he let me go."
a|happy|公主聽了一整個下午。天鵝又飛回去，把她的事說給那羅聽。|She listened all afternoon. Then the swan flew back, and told Nala all about her.
a|happy|從那天起，兩個人都睡不著了。|From that day on, neither of them could sleep.
@nadir
g|surprised|沒有見過面就喜歡？！只靠一隻天鵝？！|They like each other, and they've never even met?! Because of a swan?!
g|idle|那天鵝說的要很準才行。不然誤差會很大。|Then that swan had better be accurate. Otherwise the error could be huge.
@ahd
g|happy|抓到了，又放了。|He caught it, and let it go.
g|idle|天鵝說這一句就夠了。不用說別的。|The swan only needed to say that. Nothing else.
@vellamo
g|happy|這隻天鵝，口才一流！一個下午談成兩邊！|What a salesman that swan is! It closed both sides in a single afternoon!
g|surprised|而且沒有收錢？！我要挖牠來商會！|And it didn't charge?! I'm poaching it for the guild!
@mizan
g|idle|他們還不知道對方的樣子。只知道對方會做什麼。|They don't know what the other one looks like. They only know what he does.
g|happy|這個順序好。大部分的人都反過來。|That's a good order. Most people do it the other way round.
@chandani
g|happy|他放走天鵝！我喜歡他！|He let the swan go! I like him!
g|happy|天鵝也好棒！我要叫小黑去幫你說好話！|The swan's great, too! I'll send Blackie to say nice things about you!
@shirin
g|lovestruck|兩個人都睡不著！！天鵝大人！！|Neither of them could sleep!! Oh, that wonderful swan!!
g|nervous|有沒有牠的地址？我也想寫一封信請牠帶！|Have you got its address? I'd like to send a letter with it!

# 2
s|caravan-road
a|idle|公主的爸爸看她不吃也不睡，就說：「該讓她選丈夫了。」|The princess wouldn't eat, and she wouldn't sleep. "It's time she chose a husband," said her father.
a|happy|那時候公主自己選。她把花環掛在誰身上，就是誰。|Princesses chose for themselves in those days. She hung a garland on the man she wanted.
a|idle|好多國王都上路了，那羅也去了。我總會想，天鵝有沒有跟著。|Kings came from everywhere. Nala set out, too. I always wonder if the swan went along.
a|surprised|半路上，下來了四位神，管天空、火、水，還有死亡。|On the way, four gods came down to him. They were the gods of the heavens, of fire, of water, and of death.
a|idle|神說：「那羅，聽說你從來不說謊。你可以幫我們一個忙嗎？」|"Nala," they said, "we hear that you never tell a lie. Will you do something for us?"
a|happy|那羅說：「當然可以！」說完了，他才問：「是什麼忙？」|"Of course I will!" said Nala. And only then did he ask, "What is it?"
q|四位神要他幫什麼忙？|What did the four gods want?
o|幫他們向公主求婚|Ask the princess for them
a|surprised|向公主求婚……對了。他們也想娶她。|Ask the princess… That's right. They want to marry her, too.
o|幫他們做一頓飯|Cook them a dinner
a|happy|做飯的話，那羅會很高興。他菜做得好好。可惜不是。|He'd have loved that. He's a wonderful cook. It wasn't that, though.
a|surprised|四位神要他去幫他們求婚。他們也想娶那位公主。|They wanted him to propose for them. They all hoped to marry the princess, too.
o|幫他們看著馬車|Mind their chariot
a|happy|看馬車他也會。他最懂馬了。可惜沒有那麼簡單。|He could do that, too. Nobody knows horses like he does. But it wasn't that easy.
a|surprised|四位神要他去幫他們求婚。他們也想娶那位公主。|They wanted him to propose for them. They all hoped to marry the princess, too.
q|end
@nadir
g|nervous|他先答應才問！！順序錯了！！|He said yes before he asked!! That's the wrong way round!!
g|idle|我也常常這樣。講師問：「誰要幫忙？」我就舉手了。|I do that, too. The teacher says, "Who'll help?" and up goes my hand.
@ahd
g|headache|不會說謊的人，不可以亂答應。|If you never lie, you can't go round promising things.
g|idle|因為答應了，就一定要做。|Because once you've said it, you've got to do it.
@vellamo
g|nervous|啊啊啊不要先答應！先看條件！我說過幾次了！|Aaah, don't say yes first! Read the terms! How many times have I said it!
g|idle|稱讚你一句，再請你幫忙。這個順序就是套子。|First they pay you a compliment, and then they ask a favour. That's how the trap works.
@mizan
g|idle|四位很大的，跟一個很小的。大的來拜託小的。|Four very big ones, and one small one. And the big ones are asking him.
g|happy|好奇怪的形狀。是上下顛倒的。|What an odd shape. It's upside down.
@chandani
g|happy|他好乖！人家還沒說，他就要幫忙！|He's so good! He said he'd help before they even told him!
g|nervous|可是我有一次也這樣，結果要幫隔壁抓十二隻雞……|But I did that once, and I ended up catching twelve chickens for next door…
@shirin
g|nervous|不要不要不要，我有不好的預感！|No, no, no, I've got a bad feeling about this!
g|nervous|四個神在路上等他，一定跟公主有關啦！|Four gods, waiting for him on the road? It's got to be about the princess!
@then
r
a|sad|神說：「替我們去問公主，她要選我們哪一個。」那羅臉都白了。|"Go to the princess for us," they said, "and ask which of us she'll have." Nala went pale.

# 3
a|sad|那羅說：「請不要叫我去。我也是為了她來的。」|"Please don't ask me," said Nala. "I came for her, too."
a|idle|神說：「你已經答應了。」|"You've already promised," said the gods.
s|palace-hall-dusk
a|surprised|神讓他隱身，走進王宮。走到公主面前，他才現出樣子。|They made him invisible, so that he could walk right in. In front of the princess, he let himself be seen.
a|happy|這是他們第一次見面。兩個人都忘了要說話。|It was the first time they'd ever met. Both of them forgot to speak.
a|sad|如果是我寫，會讓天鵝躲在窗戶外面。牠一定最想看。|If I were writing it, the swan would be outside the window. Nobody wanted to see this more than it did.
a|sad|那羅說：「四位神想娶你。他們不會老，也不會死。」|"Four gods want to marry you," said Nala. "They never grow old, and they never die."
a|sad|他一個字都沒有漏掉。連神有多好，他都老實說了。|He didn't leave out a word. He even told her, quite honestly, how wonderful they were.
q|公主怎麼回答？|What did the princess say?
o|「那我選水神」|"I'll have the god of water"
a|happy|選水神的話，故事就到這裡了。她搖搖頭。|Then the story would stop right here. No, she shook her head.
a|surprised|她說：「我選你。」她喜歡的，是連這種話都老實說的那羅。|"I choose you," she said. What she loved was a man who'd be honest even about this.
o|「你走，我不要見你」|"Go away. I won't see you"
a|happy|她有一點生氣，可是沒有叫他走。她看得出來，他說得好難過。|She was a little cross, but she didn't send him away. She could see how hard it was for him.
a|surprised|她說：「我選你。」她喜歡的，是連這種話都老實說的那羅。|"I choose you," she said. What she loved was a man who'd be honest even about this.
o|「我選你」|"I choose you"
a|surprised|「我選你」，對了！她說得好直接。|"I choose you" is right! She came straight out with it.
q|end
r
a|happy|公主說：「你跟他們一起來。我自己選，就不是你的錯了。」|"Come to the hall with them," she said. "If I do the choosing, nobody can blame you."
a|idle|那羅回去，把每一句話都告訴了神。連「我選你」也說了。|Nala went back, and told the gods every word. Even "I choose you".
@nadir
g|surprised|連那句也說？！他真的一個字都不漏耶！|He told them that, too?! He really doesn't leave anything out!
g|happy|公主好聰明。她找到一個大家都沒有違反規則的方法！|She's so clever. She found a way where nobody breaks a promise!
@ahd
g|sad|他說得很好。明明不想說。|He said it well. And he didn't want to say it at all.
g|idle|公主聽得出來。所以她才選他。|She could hear that. That's why she chose him.
@vellamo
g|surprised|替競爭對手推銷，還推銷得那麼認真？！|He's selling for the competition, and he's giving it everything?!
g|idle|……這種人，我一輩子都會跟他做生意。|…I'd do business with a man like that for the rest of my life.
@mizan
g|idle|他把自己放在最後面，說完了別人。|He put himself last, and spoke for all the others.
g|happy|可是公主看的是說話的那個人，不是他說的那些。|But she was looking at the one who was talking, and not at what he talked about.
@chandani
g|sad|他好可憐喔……要幫別人去問自己喜歡的人……|Poor thing… He had to ask for somebody else, when he likes her himself…
g|happy|可是公主說我選你！！太好了！！|But she said, "I choose you"!! Hooray!!
@shirin
g|lovestruck|「我選你」！！第一次見面就說！！|"I choose you"!! The very first time they met!!
g|sad|他還說四位神多好多好……眼眶一定都紅了……|And he stood there, saying how wonderful they were… I bet his eyes were all red…

# 4
s|palace-court
a|idle|選丈夫的日子到了。大廳裡坐滿了國王，每個人都戴著花。|The day came. The hall was full of kings, all wearing flowers.
a|idle|公主拿著花環走進來。她一個一個看過去，然後停住了。|The princess came in, holding the garland. She looked at them one by one. And then she stood still.
a|surprised|最後一排坐著那羅。旁邊也是那羅。再旁邊，還是那羅。|There sat Nala, in the last row. Next to him sat Nala. And next to him was Nala, too.
a|surprised|一共五個。一樣的臉，一樣的衣服，一樣的花。|There were five of them. They had the same face, and the same clothes, and the same flowers.
a|nervous|四位神想，反正她分不出來，說不定就會選到我們。|If she can't tell, thought the four gods, then she might choose one of us.
a|idle|老人說過，神跟人有地方不一樣。可是她一個都看不到。|Old people had told her how gods are different from us. But she couldn't see any of it now.
q|如果是你，你會怎麼找？|How would you find him?
o|問只有他知道的事|Ask something only he knows
a|happy|問只有他知道的事，好聰明！可惜他們只見過一次，神也都聽到了。|Asking something only he knows is clever! But they'd only met once, and the gods had heard all of it.
a|surprised|線索都在神手上。所以她說了真心話，請神幫忙。|Only the gods could give her a clue. So she spoke from the heart, and asked them.
o|說真心話，請神幫忙|Speak from the heart, and ask the gods
a|surprised|說真心話，請神幫忙……公主就是這樣做的。|Speak from the heart, and ask the gods… That's just what she did.
o|隨便選一個，賭賭看|Choose one, and hope
a|nervous|用賭的，五次裡面會錯四次。她不想賭。|If you guess, you're wrong four times out of five. She didn't want to risk it.
a|surprised|線索都在神手上。所以她說了真心話，請神幫忙。|Only the gods could give her a clue. So she spoke from the heart, and asked them.
q|end
@nadir
g|idle|五個一樣，沒有線索。這題現在是無解的。|They're all the same, and there aren't any clues. It can't be solved like this.
g|nervous|要先有人給條件才行。可是條件在神手上！|Somebody's got to give her more to go on. But it's the gods who've got it!
@ahd
g|angry|四個神，騙一個人。不公平。|Four gods, to trick one person. It isn't fair.
g|idle|真的那個，為什麼不站起來說「是我」？|Why doesn't the real one stand up, and say, "It's me"?
a|surprised|……他站起來，另外四個也會站起來。|…If he did, so would the other four.
@vellamo
g|nervous|最難的就是這種！假貨跟真貨放在同一個攤子上！|This is the worst kind! Fakes and the real thing, all on one stall!
g|idle|沒有工具的時候，我會看賣的人的臉。|If I haven't got my tools, I watch the seller's face.
@mizan
g|surprised|四個照著一個畫的。那應該會太漂亮。|Four of them were copied from one. So they ought to be too beautiful.
g|idle|真的東西，會有一點歪。|Real things are always a little bit crooked.
@chandani
g|happy|叫名字！那羅！啊……五個都會回頭……|Call his name! Nala! Oh… All five would look round…
g|nervous|怎麼辦，我的方法不能用了！|What do I do? My way doesn't work!
@shirin
g|surprised|五個！五個都好看！可是只有一個是他！|Five of them! They're all gorgeous! But only one's him!
g|nervous|選錯了怎麼辦！花環掛上去就不能拿下來了！|What if she gets it wrong! She can't take it off again!
@then
r
a|idle|公主閉上眼睛。她說：「從天鵝來的那天，我就只喜歡那羅。」|She closed her eyes. "I've loved only Nala," she said, "since the day the swan came."
a|idle|公主又說：「請讓我認出他。」|"Please," she said, "let me know him."

# 5
s|palace-court
a|idle|大廳裡好安靜。四位神聽到了，互相看了一眼。|The hall was very quiet. The four gods heard her, and looked at one another.
a|idle|他們覺得有一點不好意思。所以他們沒有變回來，只是不再藏了。|They felt a little ashamed. They didn't change back. They only stopped hiding.
a|surprised|公主張開眼睛，又看了一次。五張臉還是一樣，可是有一點點不同。|She opened her eyes, and looked again. The five faces were still the same. But there were tiny differences.
a|idle|第一個，太陽照在他身上，地上沒有影子。|The first sat in the sun, and there was no shadow on the ground.
a|idle|第二個，眼睛一直張著，一次都沒有眨。|The second kept his eyes open, and never blinked.
a|idle|第三個，額頭上有一點汗，身上的花有一點枯了。|The third had a little sweat on his forehead, and his flowers had begun to fade.
a|idle|第四個，腳沒有碰到地。第五個，衣服上一點灰塵都沒有。|The fourth one's feet didn't touch the floor. And there wasn't a speck of dust on the fifth.
q|哪一個是真的那羅？|Which one's the real Nala?
o|沒有影子的|The one with no shadow
a|happy|沒有影子的，好特別。可是人站在太陽下，都會有影子。|No shadow is certainly special. But people do have shadows, in the sun.
a|surprised|要找會流汗、花會枯的那一個。只有人才會這樣。|The one to look for is the one who sweats, and whose flowers fade. Only people do that.
o|都不眨眼的|The one who never blinks
a|happy|都不眨眼的，好專心。可是人不眨眼，眼睛會好酸。|He's paying attention, isn't he? But if a person never blinked, his eyes would sting.
a|surprised|要找會流汗、花會枯的那一個。只有人才會這樣。|The one to look for is the one who sweats, and whose flowers fade. Only people do that.
o|流汗，花枯了的|The one with sweat and fading flowers
a|surprised|花枯了的，對了！會流汗，會枯，就是人。|Fading flowers is right! He sweats, and things fade on him. He's a person.
o|腳沒有碰到地的|The one whose feet don't touch the floor
a|happy|腳沒有碰到地的，好輕。可是人都要踩在地上。|He's very light. But people have to stand on the ground.
a|surprised|要找會流汗、花會枯的那一個。只有人才會這樣。|The one to look for is the one who sweats, and whose flowers fade. Only people do that.
q|end
@nadir
g|happy|用刪的！沒影子不行，不眨眼不行，飄著不行，沒灰塵不行！|Cross them out! No shadow, no blinking, floating, no dust!
g|happy|剩下那個就是！線索剛剛好夠！|And what's left is him! There are exactly enough clues!
@ahd
g|idle|我知道了。|I've got it.
g|happy|他走了好長的路來。只有一個人身上看得出來。|He'd come a long way to get here. Only one of them looks it.
@vellamo
g|happy|找到了！其他四個都太完美，就是太完美才有問題！|Got him! The other four are too perfect, and that's what's wrong with them!
g|happy|這招跟驗絲綢一樣！真的都有瑕疵！|It's just like testing silk! The real thing's always got a flaw!
@mizan
g|happy|歪的那一個。我找到了。|The crooked one. I've found him.
g|idle|他一直在變。其他四個，都停住了。|He keeps on changing. The other four have stopped.
@chandani
g|happy|流汗的！流汗的！我每天都流汗！|The sweaty one! The sweaty one! I sweat every day!
g|surprised|所以我也是真的！|So I'm real, too!
@shirin
g|surprised|他流汗，是因為他好緊張啦！！|He's sweating because he's so nervous!!
g|lovestruck|只有他會怕她選錯！所以就是他！！|He's the only one who's afraid that she'll get it wrong! So it's him!!
@then
r
a|happy|公主笑了。她拿著花環，走到花快要枯掉的那個人面前。|The princess smiled. She took the garland, and walked up to the man whose flowers were fading.

# fork
a|happy|她認出來了。這件事，三個說法都一樣。|She knew him. All three versions agree about that.
a|idle|不一樣的是，後來發生了什麼。|What they don't agree on is what happened afterwards.
a|idle|你想聽哪一個？|Which one would you like?

# end garland
s|palace-court
a|happy|公主有一點害羞，拉了一下他的衣角，把花環掛在他脖子上。|She was a little shy. She touched the edge of his robe, and hung the garland round his neck.
a|surprised|四位神站了起來，變回自己的樣子。大廳一下子變得好亮。|The four gods stood up, and became themselves again. The whole hall filled with light.
a|idle|大家都好怕他們生氣。可是他們笑了。|Everyone was afraid they'd be angry. But they were smiling.
a|happy|神說：「你替我們說話，一個字都沒有騙人。我們要送你禮物。」|"You spoke for us," they said to Nala, "and every word was true. We'd like to give you something."
a|happy|火神送他：要火就有火。水神送他：要水就有水。|The god of fire gave him fire whenever he wanted it. The god of water gave him water.
a|happy|死神想了一下，說：「你做的菜，會比誰做的都好吃。」|The god of death thought for a moment. "Your cooking," he said, "will taste better than anyone's."
a|happy|他們還送了一串花，永遠都不會枯。|And they gave him a string of flowers that would never fade.
@after
a|sad|別的國王都空手回家了。走了那麼遠，沒有人記得他們的名字。|All the other kings went home with nothing. They'd come such a long way, and nobody remembers their names.
a|idle|我每次都想，他掛著兩串花。一串會枯，一串不會。|I always think of him wearing both. One fades, and the other one doesn't.
a|happy|這一句是我自己加的：公主把會枯的那一串，夾在書裡。|This line's my own: the princess pressed the one that fades in a book.
@nadir
g|surprised|死神的禮物是做菜？！|The god of death gave him cooking?!
a|happy|我也好喜歡這個。|I love that bit, too.
g|idle|好奇怪。可是想一想又很合理。會死的人，才會餓。|It's so odd. But then it sort of makes sense. You only get hungry if you can die.
a|surprised|……Nadir。|…Nadir.
g|happy|怎麼了？我說錯了？|What? Is that wrong?
a|happy|沒有。我要記下來。|No. I'm writing it down.
g|happy|那火跟水就是拿來煮飯的！剛好一套！|Then the fire and the water are for cooking with! It's a set!
@ahd
g|idle|神輸了，沒有生氣。|The gods lost, and they weren't angry.
a|happy|嗯。還送禮物。|Mm. They even gave him presents.
g|idle|因為他沒有騙他們。輸給不騙人的人，不會不甘心。|He'd been honest with them. It doesn't hurt to lose to somebody like that.
a|idle|你也這樣覺得嗎？|Do you feel that way, too?
g|happy|嗯。我只輸過一次這種的。是你下棋的時候。|Mm. I've only ever lost like that once. It was to you, at chess.
a|surprised|……那次你讓我了吧。|…You let me win that time, didn't you?
g|headache|……我沒有。|…I didn't.
@vellamo
g|happy|神的禮物都好實用！火、水、廚藝！這是開餐館的套餐！|What practical presents! Fire, water, and cooking! That's a restaurant, that is!
a|happy|他是國王。|He's a king.
g|happy|國王也可以開餐館！我第一天就去排隊！|Kings can have restaurants! I'd be queuing on the very first day!
g|idle|不過那一串不會枯的花，我不要。|I wouldn't want the flowers that don't fade, though.
a|idle|為什麼？|Why not?
g|idle|不會枯，就不用照顧了。那樣好無聊。……九十四分！|If they don't fade, you don't have to look after them. How dull. …Ninety-four!
@mizan
g|idle|她選了會枯的。|She chose the one that fades.
a|idle|嗯。明明可以選不會老的。|Mm. She could've had one who never gets old.
g|happy|會變的東西，明天看，會跟今天不一樣。看不完。|Something that changes will look different tomorrow. You never finish looking at it.
a|surprised|不會變的呢？|And something that doesn't?
g|idle|看一次就看完了。|You look once, and you've seen it all.
g|happy|所以我每天都來喝茶。|That's why I keep coming here for tea.
@chandani
g|happy|好棒！神沒有生氣！還會做好吃的！|Hooray! They weren't angry! And now he can make nice food!
a|happy|你想吃什麼？|What would you ask him for?
g|happy|胡蘿蔔餅！要三十四份！|Carrot cakes! Thirty-four of them!
a|surprised|三十三頭驢子，加你一個。|Thirty-three donkeys, and you.
g|surprised|啊！忘記你了！三十五份！|Oh! I forgot you! Thirty-five!
a|happy|……謝謝你。|…Thank you.
@shirin
g|lovestruck|她拉了一下他的衣角！！拉衣角！！|She touched the edge of his robe!! The edge of his robe!!
a|happy|你只記得這個。|That's the bit you remember.
g|happy|這個最重要！神不神的都不重要！|It's the most important bit! Never mind the gods!
g|idle|不會老、不會死，聽起來好好。可是他不會為了你緊張到流汗耶。|Never getting old sounds nice. But a god wouldn't sweat because he was nervous about you.
a|surprised|……這個說得好好。|…That's really good.
g|happy|對吧！我明天就去看 Kamran 有沒有流汗！|Isn't it! Tomorrow I'm going to check if Kamran's sweating!

# end again
s|palace-hall-dusk
a|idle|他們結婚好多年，生了一對兒女。可是有個惡靈在等機會。|They had many happy years, and a son and a daughter. But an evil spirit was waiting for its chance.
a|sad|惡靈讓他迷上了賭骰子。他輸了錢，輸了馬，最後輸了整個國家。|It made him mad for dice. He lost his money, and his horses, and at last his whole kingdom.
s|forest-dusk|wind
a|sad|達摩衍蒂陪他走進森林。他好慚愧，趁她睡著，一個人走了。|Damayanti went with him into the forest. He was so ashamed that he left her there, while she was asleep.
a|idle|後來有一條大蛇，把他變成又矮又難看的樣子，讓惡靈認不出他。|Later a great serpent changed him. It made him short and ugly, so that the spirit wouldn't know him.
s|palace-court
a|idle|達摩衍蒂回到家，找了他好幾年。有一天，來了一個矮矮的馬車夫。|Damayanti got home, and searched for him for years. Then one day, a short little coachman came to the palace.
a|surprised|有人說：「這個人不用點火，就有火。鍋子空了，水自己會滿。」|"He doesn't light a fire," somebody told her. "It just comes. And when his pot's empty, it fills by itself."
q|達摩衍蒂想確定是不是他。她先要了什麼？|She wanted to be sure that it was him. What did she ask for first?
o|他的一根頭髮|One of his hairs
a|happy|頭髮也變了，看不出來。她要的是一口他煮的菜。|His hair had changed, too. No, what she asked for was a mouthful of his cooking.
a|surprised|臉會變，頭髮會變，煮出來的味道不會變。|A face can change, and so can hair. The way he cooks can't.
o|一口他煮的菜|A mouthful of his cooking
a|surprised|他煮的菜，對了！臉會變，味道不會。|His cooking is right! A face can change, but not that taste.
o|他寫的字|Something he'd written
a|happy|看字也是好辦法。她用的是更香的。她要了一口他煮的菜。|That's a good idea, too. Hers smelled nicer. She asked for a mouthful of his cooking.
a|surprised|臉會變，頭髮會變，煮出來的味道不會變。|A face can change, and so can hair. The way he cooks can't.
q|end
r
a|sad|她吃一口就哭了。她叫孩子過去，馬車夫抱著他們，也哭了。|She took one bite, and began to cry. She sent the children to him. The coachman held them, and he cried, too.
@after
a|sad|第一次有五個人像他，第二次沒有人像他。她都認出來了。|The first time, five men looked like him. The second time, nobody did. She knew him both times.
a|sad|我總會想到那天早上，她在森林裡醒來，旁邊沒有人。|I always think of that morning. She woke up in the forest, and there was nobody there.
a|idle|詩裡說，後來他變回原來的樣子，跟她說了對不起。|The poem says that he got his own shape back, and told her he was sorry.
@nadir
g|surprised|火跟水！是結婚那天神送的！|The fire and the water! They're from the wedding!
a|happy|嗯。還有做菜。|Mm. And the cooking.
g|happy|所以線索早就給了！前面給禮物，後面拿來認人！|So the clues were there all along! They were presents first, and then she used them to find him!
g|idle|第一次的線索是他跟神不一樣。第二次，剛好是神給他的。|The first time, the clue was how he wasn't like the gods. The second time, it was what they'd given him.
a|surprised|……我說了好多次，都沒有發現是反過來的。|…I've told it so many times, and I never saw that it was the other way round.
g|happy|畫表格就看得出來了！|You'd see it if you drew a table!
@ahd
g|angry|他不應該走。|He shouldn't have left.
a|sad|嗯。他覺得沒有他，她會過得比較好。|Mm. He thought that she'd be better off without him.
g|angry|他沒有問她。|He didn't ask her.
a|sad|……對。|…No.
g|idle|他幫神問話，問得那麼清楚。輪到自己，一句都不問。|He asked her so carefully on behalf of the gods. When it was for himself, he didn't ask a thing.
a|surprised|你說得好對。|You're so right.
g|headache|如果有一天我想走，你要叫我先問你。|If I ever want to go off like that, make me ask you first.
a|happy|好。我會說不可以。|I will. And I'll say no.
@vellamo
g|sad|賭骰子……我認識這種人。前一天還好好的。|Dice… I've known people like that. They're fine the day before.
a|sad|嗯。|Mm.
g|idle|而且最難的不是輸光。是輸光以後，還有沒有臉回來。|And losing it all isn't the hardest part. It's whether you can face coming back.
a|idle|他繞了好大一圈，才回來。|He took a very long way round.
g|happy|可是人家一口菜就認出來了！變成什麼樣子都沒有用！|And she knew him from one mouthful! It didn't matter what he looked like!
g|happy|這個給九十八！我差一點哭，扣兩分！|Ninety-eight for this one! I nearly cried, so I'm taking off two!
@mizan
g|happy|第一次，臉一樣，不是他。第二次，臉不一樣，是他。|The first time, they had his face, and they weren't him. The second time, it wasn't his face, and he was.
a|happy|嗯。你一句話就說完了。|Mm. You've said it all in one breath.
g|idle|所以臉不算。|So faces don't count.
a|idle|那算什麼？|What does?
g|idle|別人記得你的那個部分。味道，走路的聲音，倒茶的樣子。|The bits of you that people remember. A taste. How your footsteps sound. The way you pour tea.
a|surprised|我倒茶有什麼樣子嗎？|Is there a way I pour tea?
g|happy|有。最後會多一滴。|Yes. There's always one drop extra.
@chandani
g|angry|怎麼可以趁她睡覺走掉！！|How could he go while she was asleep!!
a|sad|他好慚愧，不敢看她。|He was too ashamed to look at her.
g|sad|那也要叫醒她啊……早上起來沒有人，好可怕……|He should've woken her… It's so scary, waking up with nobody there…
a|sad|嗯。|Mm.
g|happy|可是她去找他了！變醜也找得到！我也可以！|But she found him! Even when he was ugly! I could do that, too!
g|happy|你變成什麼我都認得！你會先踢到門！|I'd know you whatever you turned into! You'd trip over the doorstep first!
a|nervous|……怎麼大家都說我會踢到東西。|…Why does everyone say that I trip over things?
@shirin
g|sad|吃一口就哭了……嗚……|One bite, and she cried…
a|sad|手帕。|Handkerchief.
g|sad|好幾年耶……她一直記得那個味道……|All those years… And she still remembered the taste…
g|idle|來錢莊的人也有這樣的。太太什麼都賣了，就是不賣先生的鍋子。|We get people like that at the bank. There was a woman who sold everything, except her husband's cooking pot.
a|idle|後來呢？|What happened?
g|happy|先生回來了！瘦得她認不出來！他一煮湯，她就認得了！|He came home! He'd got so thin that she hardly knew him! Then he made soup, and she did!
a|surprised|……這個也可以寫成故事。|…That's a story, too.

# end wives
s|palace-court
a|happy|古吉拉特的說書人，喜歡把這一段說得好好笑。|The storytellers of Gujarat like to make this part funny.
a|idle|公主還沒有掛上花環，四位神自己就先吵起來了。|Before she could hang up the garland, the four gods began to quarrel.
a|angry|一個說：「你怎麼也變成他？」另一個說：「是我先想到的！」|"Why have you turned into him, too?" said one. "I thought of it first!" said another.
a|happy|那羅坐在中間，一句話都不敢說。|Nala sat in the middle, and didn't dare to say a word.
a|surprised|這時候，有人去天上，把四位神的太太都請來了。|And just then, somebody went up to heaven, and fetched the gods' wives.
q|四位太太走進大廳，看到五個那羅。然後呢？|The four wives walked in, and saw five Nalas. What happened?
o|她們也認不出來|They couldn't tell, either
a|happy|認不出來？太太怎麼可能認不出來。她們馬上就看著那四個人。|Not tell? Of course they could. They looked straight at the right four.
a|happy|每天都在看的人，不用找影子，也知道是哪一個。|When you see somebody every day, you don't need to look for a shadow.
o|她們馬上認出來了|They knew them at once
a|surprised|馬上認出來，對了。太太不用看影子。|At once is right. A wife doesn't need to look for a shadow.
o|她們也變成公主|They turned into the princess
a|happy|變成五個公主！那就更亂了！可惜沒有。她們馬上認出自己的先生。|Five princesses! That'd be a muddle! No, they knew their own husbands at once.
a|happy|每天都在看的人，不用找影子，也知道是哪一個。|When you see somebody every day, you don't need to look for a shadow.
q|end
r
a|nervous|四位神不吵了。大廳裡，忽然只剩一個那羅。|The quarrel stopped. And all at once, there was only one Nala in the hall.
a|happy|公主好有禮貌，叫他們四位「爸爸」，請他們來喝喜酒。|The princess was very polite. She called all four of them "Father", and invited them to the wedding.
a|happy|被叫爸爸，就不能娶她了。四位神只好笑一笑，送了禮物。|You can't marry someone who calls you Father. So the gods had to laugh, and give her their blessing.
@after
a|sad|四位太太走了好遠的路。沒有人說她們回去以後，有沒有說話。|The four wives had come a very long way. Nobody says whether they spoke to their husbands on the way home.
a|happy|這一句是我自己加的：公主請她們坐在最前面，菜先上給她們。|This line's my own: the princess sat them right at the front, and had them served first.
@nadir
g|happy|哈哈哈！神也會這樣！|Ha ha ha! Even gods do it!
a|happy|那裡的人覺得，跟神熟了，才敢這樣開玩笑。|People there say that you only joke like that about gods when you know them well.
g|idle|不過叫「爸爸」那招好厲害！一個詞就把規則改掉了！|Calling them "Father" was brilliant, though! One word, and it changes the rules!
a|idle|嗯。又沒有得罪人。|Mm. And nobody's offended.
g|happy|我下次對講師用！講師爸爸，這題可不可以不要做！|I'll try it on my teacher! Father, may I skip this question!
a|nervous|……應該會多一題。|…I think you'd get an extra one.
@ahd
g|happy|太太來了。|The wives came.
a|happy|你在笑。|You're smiling.
g|idle|……有一點。|…A bit.
g|idle|公主很好。她沒有讓誰丟臉。最後大家都有台階。|She did well, that princess. She didn't shame anyone. She left them all a way out.
a|idle|你覺得她應該生氣嗎？|Do you think she should have been angry?
g|idle|可以生氣。可是她要結婚，今天沒有空。|She could have been. But she was getting married. She was busy.
@vellamo
g|happy|哈哈哈哈！誰去叫太太的！！那個人是天才！！|Ha ha ha! Who fetched the wives!! That's genius!!
a|happy|是一個愛聊天的仙人。最早跟神說公主有多美的，也是他。|A wise man who likes to gossip. He's also the one who'd told the gods how lovely she was.
g|surprised|他兩邊都去說？！他根本是來看戲的吧！|He told both sides?! He just came for the show!
g|happy|我要跟他做朋友！不對，我不要，太危險了！|I want to be his friend! No, I don't, he's too dangerous!
a|happy|幾分？|How many points?
g|happy|九十六！笑到肚子痛！說給商會聽，要收票！|Ninety-six! My stomach hurts! I'm telling this at the guild, and I'm charging for it!
@mizan
g|happy|太太走進來，四個假的就不見了。|The wives walked in, and the four copies vanished.
a|happy|嗯。連影子都不用看。|Mm. They didn't even check for shadows.
g|idle|她們看過太多次了。變成什麼，還是那個形狀。|They'd looked at them so many times. Whatever they turned into, it was still that shape.
a|idle|你覺得是什麼形狀？|What shape's that, do you think?
g|happy|心虛的形狀。|Guilty.
a|surprised|……Mizan，你也會說笑話。|…Mizan, you can tell jokes, too.
g|nervous|我是說真的。|I meant it.
@chandani
g|laughing|哇嘎嘎！爸爸！她叫他們爸爸！|Wakakaka! Father! She called them Father!
a|happy|你喜歡這個。|You like this one.
g|happy|喜歡！大家都沒有哭！還有喜酒！|I do! Nobody cried! And there's a party!
g|idle|可是太太們不會難過嗎？先生想娶別人耶。|But weren't the wives sad? Their husbands wanted to marry someone else.
a|sad|……會吧。所以我請她們坐最前面。|…I think so. That's why I sat them at the front.
g|happy|那我要坐她們旁邊！說驢子的事給她們聽！|Then I'll sit with them! I'll tell them all about the donkeys!
@shirin
g|surprised|太太來了！！太太來了！！我的天啊！！|The wives!! The wives are here!! Oh my goodness!!
a|happy|你好像很開心。|You seem very pleased.
g|happy|市場上的大嬸最愛這種！我要一個字一個字背下來！|The ladies at the market adore this sort of thing! I'm learning it word for word!
g|idle|公主更厲害。沒有罵人，也沒有哭，叫一聲爸爸就全部解決。|The princess is even better. She didn't scold, and she didn't cry. One "Father", and it was all sorted out.
a|idle|你會這樣做嗎？|Would you do that?
g|happy|會！有客人一直約我吃飯，我就說：「叔叔，利息今天要付喔！」|I do! When a customer keeps asking me to dinner, I say, "Uncle, your interest's due today!"
`
});
