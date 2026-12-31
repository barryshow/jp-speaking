// The learner replies to the partner in each turn. Do not include these in mock exams.
export const SCENE_GROUPS = {
  friends: '朋友闲聊',
  study: '校园交流',
  work: '职场沟通',
  daily: '在日生活',
}

export const REGISTERS = { casual: '朋友口吻', polite: '礼貌表达' }

export const SCENES = [
  {
    id: 'talk-rain-check',
    group: 'friends',
    register: 'casual',
    title: { ja: "今日はちょっと…", zh: "婉拒邀约，另约时间", en: "Taking a rain check" },
    setting: { ja: "友だちから急に食事のお誘い。今夜は先約があります。", zh: "朋友临时约你吃饭，今晚你已经有约了。", en: "A friend invites you out at the last minute. You already have plans tonight." },
    turns: [
      {
        goal: { ja: "誘ってくれたことにお礼を言って、別の日を提案しよう。", zh: "谢谢对方的邀请，再提一个你有空的日子。", en: "Thank them and suggest a day that works." },
        partner: { ja: "今日さ、帰りに駅前のラーメン屋、寄ってかない？", zh: "今天回去路上，要不要去车站前那家拉面店？", en: "Want to stop at the ramen place by the station on the way home?" },
        reply: { ja: "誘ってくれてありがとう！ 今日はちょっと予定があって。来週の水曜ならどう？", zh: "谢谢你约我！今天已经有安排了。下周三怎么样？", en: "Thanks for asking! I’ve got plans tonight. How about next Wednesday?" },
        tip: { ja: "「今日はちょっと…」で終わらず、「来週なら」と続けると、行きたい気持ちが伝わります。", zh: "「今日はちょっと…」后面接一句「来週なら」，对方就知道你是真想约下次。", en: "Following a soft no with “next week would work” shows you really do want to go." },
      },
      {
        goal: { ja: "時間と待ち合わせ場所を決めよう。", zh: "定下时间和碰头地点。", en: "Set a time and a meeting place." },
        partner: { ja: "水曜なら行けるよ。何時にする？", zh: "周三我可以。几点？", en: "Wednesday works. What time?" },
        reply: { ja: "七時くらいはどう？ お店の前で待ち合わせようよ。", zh: "七点左右怎么样？就在店门口见吧。", en: "How about seven? Let’s meet outside the restaurant." },
        tip: { ja: "「七時くらいはどう？」と聞くと、相手も都合を言いやすくなります。", zh: "「七時くらいはどう？」给了大致时间，对方也方便提出调整。", en: "Suggesting “around seven” leaves room for a change." },
      },
    ],
  },
  {
    id: 'talk-follow-up',
    group: 'friends',
    register: 'casual',
    title: { ja: "それで、どうだった？", zh: "听朋友说近况，顺势追问", en: "Keeping a story going" },
    setting: { ja: "友だちが初めて一人旅をしたそうです。", zh: "朋友刚结束第一次独自旅行。", en: "A friend has just taken their first solo trip." },
    turns: [
      {
        goal: { ja: "相手の言葉を一つ拾って、話の続きを聞こう。", zh: "抓住对方提到的一个细节，顺着往下问。", en: "Pick up one detail and invite them to say more." },
        partner: { ja: "先週、初めて一人で京都に行ってきたんだ。", zh: "我上周第一次一个人去了京都。", en: "I went to Kyoto on my own for the first time last week." },
        reply: { ja: "へえ、一人で？ 実際に行ってみてどうだった？", zh: "哇，一个人？真的去了之后感觉怎么样？", en: "Oh, on your own? How was it once you got there?" },
        tip: { ja: "「へえ」だけで止めずに、相手の「一人」を繰り返すと、何に興味を持ったかが伝わります。", zh: "说完「へえ」再重复对方的「一人」，比连问几个新问题更像在认真听。", en: "Echoing “by yourself” after an interjection tells them what caught your attention." },
      },
      {
        goal: { ja: "寂しかった気持ちに寄り添おう。", zh: "接住朋友说的那点孤单。", en: "Acknowledge the lonely part of the trip." },
        partner: { ja: "気楽だったよ。でも、晩ご飯だけはちょっと寂しくてさ。", zh: "挺自在的。就是吃晚饭的时候有点孤单。", en: "It was relaxing. Dinner was a little lonely, though." },
        reply: { ja: "ああ、分かる。おいしいもの食べると、誰かに言いたくなるよね。", zh: "啊，我懂。吃到好吃的就想找个人分享，对吧。", en: "I get that. When something tastes great, you want to tell someone, right?" },
        tip: { ja: "ここでは「分かる」のあとに、自分もそう感じる場面を一言添えています。", zh: "接一句「分かる」，再说自己什么时候也有同感，朋友就知道你听懂了。", en: "After “I get that”, name a moment when you feel the same way." },
      },
    ],
  },
  {
    id: 'talk-gaming',
    group: 'friends',
    register: 'casual',
    title: { ja: "いつものキャラ、使ってもいい？", zh: "和队友商量角色分工", en: "Picking roles in a game" },
    setting: { ja: "友だちとオンラインで遊びます。二人とも同じ役をやりたいようです。", zh: "和朋友组队玩游戏，你们好像都想选同一个位置。", en: "You and a friend seem to want the same role in a game." },
    turns: [
      {
        goal: { ja: "自分がやりたい役を伝えて、相手の希望も聞こう。", zh: "说出自己想玩的位置，也问问队友。", en: "Say which role you’d like and ask your teammate what they want." },
        partner: { ja: "今日、どのキャラ使う？ またサポートやる？", zh: "今天玩哪个角色？还是玩辅助吗？", en: "Who are you picking today? Playing support again?" },
        reply: { ja: "うん、サポートが一番慣れてるんだ。そっちもやりたい？", zh: "嗯，我还是最习惯辅助。你也想玩吗？", en: "Yeah, I’m most comfortable playing support. Did you want it too?" },
        tip: { ja: "「そっちもやりたい？」と聞いておくと、相手も希望を言いやすくなります。", zh: "「そっちもやりたい？」能让队友也说说想玩什么。", en: "“Do you want to play it too?” lets your teammate speak up." },
      },
      {
        goal: { ja: "今回は譲って、次の試合のことも相談しよう。", zh: "这局让给对方，再商量下一局。", en: "Offer this round and ask about the next one." },
        partner: { ja: "実はさ、新しいキャラをちょっと試したくて。", zh: "其实我有点想试个新角色。", en: "Actually, I wanted to try out a new character." },
        reply: { ja: "じゃあ、今回はお願い！ 次は私がやってもいい？", zh: "那这局交给你！下一局换我可以吗？", en: "You take it this round, then! Can I have it next game?" },
        tip: { ja: "「次は私がやるね」と決めずに、「やってもいい？」と聞いてみよう。", zh: "下一把想玩这个位置，用「やってもいい？」先问问队友的意见。", en: "Ask “Mind if I play it next?” to give your teammate a say." },
      },
    ],
  },
  {
    id: 'talk-late',
    group: 'friends',
    register: 'casual',
    title: { ja: "あとどれくらいで着く？", zh: "快迟到了，说明到达时间", en: "Running late to meet a friend" },
    setting: { ja: "電車が止まって、約束の時間に間に合いそうにありません。", zh: "电车停了，你可能赶不上约定的时间。", en: "Your train has stopped and you’re going to be late." },
    turns: [
      {
        goal: { ja: "先に謝り、どのくらい遅れるか、どこで待ってほしいか伝えよう。", zh: "先道歉，说清会迟到多久、请对方在哪里等。", en: "Apologise, say how late you’ll be and suggest where to wait." },
        partner: { ja: "もう駅に着いたよ。今どの辺？", zh: "我到车站了。你到哪儿了？", en: "I’m at the station. Where are you now?" },
        reply: { ja: "ごめん、電車が止まってて、十分くらい遅れそう。先にお店に入っててくれる？", zh: "抱歉，电车停了，我可能晚十分钟。你先进去等我好吗？", en: "Sorry, my train’s stopped. I’ll be about ten minutes late. Want to go in ahead of me?" },
        tip: { ja: "「遅れそう」だけだと、相手は待つ時間が分かりません。「あと十分くらい」と目安を添えます。", zh: "除了「遅れそう」，再说「あと十分くらい」，让对方知道得等多久。", en: "Add an estimate such as “about ten more minutes” so they can plan around the delay." },
      },
      {
        goal: { ja: "注文を頼んで、いつまた連絡するか伝えよう。", zh: "请对方帮忙点餐，说明什么时候再联系。", en: "Accept the offer and say when you’ll send an update." },
        partner: { ja: "分かった。先に注文しとこうか？", zh: "好。要不要先帮你点？", en: "Okay. Want me to order for you?" },
        reply: { ja: "助かる！ じゃあ、私の分も同じのでお願い。電車が動いたらまた連絡するね。", zh: "帮大忙了！那我也要一样的。电车开了我再联系你。", en: "That’d help a lot! I’ll have what you’re having. I’ll text when the train moves again." },
        tip: { ja: "「助かる！」でお礼を伝えてから、何を頼みたいか言うとスムーズです。", zh: "「助かる！」先表示“帮大忙了”，再说想点什么。", en: "“That helps a lot!” is a warm way to accept the offer before saying what to order." },
      },
    ],
  },
  {
    id: 'talk-cheer-up',
    group: 'friends',
    register: 'casual',
    title: { ja: "話、聞こうか？", zh: "朋友失落时先倾听", en: "Listening to a friend" },
    setting: { ja: "友だちから、面接がうまくいかなかったと連絡が来ました。", zh: "朋友发消息说面试不太顺利。", en: "A friend tells you an interview didn’t go well." },
    turns: [
      {
        goal: { ja: "すぐに助言せず、今は何をしてほしいか聞こう。", zh: "先别急着给建议，问问对方现在希望你怎么陪他。", en: "Hold off on advice and ask what would help right now." },
        partner: { ja: "今日の面接、全然うまく話せなかったんだよね。", zh: "今天面试我完全没说好。", en: "I couldn’t get my words out in the interview today." },
        reply: { ja: "そっか。それはへこむよね。よかったら、話聞こうか？", zh: "这样啊，那确实挺沮丧的。要不要跟我说说？", en: "Oh, that’s rough. Want to talk about it?" },
        tip: { ja: "「そっか」は受け止める相づちです。すぐに「大丈夫」と言い切らず、聞く余地を残します。", zh: "「そっか」表示你听到了对方的感受。先留出倾听的空间，不用马上保证“肯定没事”。", en: "A quiet “I see” acknowledges what they said and leaves space for more." },
      },
      {
        goal: { ja: "相手のペースで話せるようにしよう。", zh: "让朋友按自己的节奏慢慢讲。", en: "Let your friend tell the story at their own pace." },
        partner: { ja: "うん。今はちょっと聞いてほしいだけなんだけど。", zh: "嗯。我现在只是想找个人听我说说。", en: "Yeah. I really just need someone to listen right now." },
        reply: { ja: "もちろん。ゆっくりでいいよ。何があったの？", zh: "当然，慢慢说就好。发生什么了？", en: "Of course. Take your time. What happened?" },
        tip: { ja: "「ゆっくりでいいよ」と声をかけたら、相手が話し始めるまで少し待ちます。", zh: "说完「ゆっくりでいいよ」可以停一停，给对方开口的时间。", en: "After “Take your time”, pause and let your friend start." },
      },
    ],
  },
  {
    id: 'talk-leave',
    group: 'friends',
    register: 'casual',
    title: { ja: "そろそろ帰るね", zh: "自然结束聚会", en: "Wrapping up an evening" },
    setting: { ja: "友だちはもう一軒行くつもりですが、明日は朝が早いです。", zh: "朋友想再续一摊，但你明天得早起。", en: "Your friends want to go somewhere else, but you have an early start tomorrow." },
    turns: [
      {
        goal: { ja: "楽しかったと伝えて、先に帰ることを切り出そう。", zh: "表达今晚很愉快，再说自己得先走了。", en: "Say you had a good time and let them know you’re heading off." },
        partner: { ja: "このあと、もう一軒行かない？", zh: "接下来要不要再去一家？", en: "Shall we go to one more place?" },
        reply: { ja: "今日は楽しかった！ 明日早いから、そろそろ帰るね。", zh: "今天玩得很开心！明天得早起，我差不多该回了。", en: "I had a great time! I’m up early tomorrow, so I’m going to head home." },
        tip: { ja: "「そろそろ」で帰るタイミングをやわらかく示せます。「また誘ってね」は次も参加したいときに。", zh: "用「そろそろ」铺垫要离开了。想参加下次聚会再加一句「また誘ってね」。", en: "“Sorosoro” gently signals that it’s time to go. Ask to be invited again if you mean it." },
      },
      {
        goal: { ja: "送ってくれる気持ちにお礼を言い、一人で帰れると伝えよう。", zh: "谢谢朋友愿意送你，说明自己回去就行。", en: "Thank them for offering to walk with you and say you’ll be fine." },
        partner: { ja: "そっか、駅まで一緒に行こうか？", zh: "这样啊，要不我陪你走到车站？", en: "Oh, should I walk you to the station?" },
        reply: { ja: "ありがとう。でもすぐそこだし、一人で大丈夫。また誘ってね！", zh: "谢谢，不过就在附近，我自己走没问题。下次再叫我！", en: "Thanks, but it’s just there. I’ll be fine. Count me in next time!" },
        tip: { ja: "「すぐそこだし」と理由を添えると、「一人で大丈夫」もやわらかく聞こえます。", zh: "加一句「すぐそこだし」，说明路很近，谢绝陪同就更自然。", en: "Adding “It’s just over there” softens the refusal." },
      },
    ],
  },
  {
    id: 'talk-name',
    group: 'study',
    register: 'polite',
    title: { ja: "もう一度、お名前を…", zh: "初次见面，没听清名字", en: "Asking for a name again" },
    setting: { ja: "交流会で初めて会った人の名前が聞き取れませんでした。", zh: "交流会上，你没听清刚认识的人的名字。", en: "You missed the name of someone you met at a mixer." },
    turns: [
      {
        goal: { ja: "聞き取れなかった名前をもう一度聞いてみよう。", zh: "请对方再说一遍没听清的名字。", en: "Ask to hear the name again." },
        partner: { ja: "はじめまして。隣のゼミの長谷川です。", zh: "初次见面，我是隔壁研讨班的长谷川。", en: "Nice to meet you. I’m Hasegawa from the other seminar." },
        reply: { ja: "すみません、お名前、もう一度伺ってもいいですか？", zh: "不好意思，能再请问一下您的名字吗？", en: "Sorry, could I ask your name again?" },
        tip: { ja: "「お名前、もう一度いいですか」は会話向きです。「何てお呼びすればいいですか」なら呼び方も確かめられます。", zh: "「お名前、もう一度いいですか」用来请人再说一遍名字，问怎么称呼则用「何てお呼びすればいいですか」。", en: "Ask to hear the name again first, then ask what the person prefers to be called." },
      },
      {
        goal: { ja: "名前を繰り返してから、呼び方を相談しよう。", zh: "先复述名字，再确认怎么称呼对方。", en: "Repeat the name and check how to address them." },
        partner: { ja: "長谷川です。みんなには「ハセ」って呼ばれてます。", zh: "我叫长谷川，大家都叫我“ハセ”。", en: "Hasegawa. Everyone calls me Hase." },
        reply: { ja: "長谷川さんですね。私もハセさんってお呼びしていいですか？", zh: "是长谷川对吧？那我也可以叫您ハセ吗？", en: "Hasegawa, right? May I call you Hase too?" },
        tip: { ja: "「長谷川さんですね」と一度声に出すと、聞き違いがあってもすぐに直せます。", zh: "先说「長谷川さんですね」，万一听错了，对方能当场纠正。", en: "Repeating the name lets them correct a mishearing straight away." },
      },
    ],
  },
  {
    id: 'talk-school',
    group: 'study',
    register: 'polite',
    title: { ja: "うちの学校では…", zh: "没有相同经历也能接话", en: "When your school was different" },
    setting: { ja: "日本の学生と学校の思い出を話しています。自分の学校には文化祭がありませんでした。", zh: "日本同学聊起学校回忆，你的学校没有文化祭。", en: "A Japanese student mentions school memories. Your school didn’t have a cultural festival." },
    turns: [
      {
        goal: { ja: "文化祭の代わりに、自分の学校で盛り上がった行事を紹介しよう。", zh: "说说自己学校的情况，举个类似的活动。", en: "Explain what your school was like with a similar event." },
        partner: { ja: "高校の文化祭、クラスで何をやりましたか？", zh: "高中办文化祭时，你们班做了什么？", en: "What did your class do for your high school festival?" },
        reply: { ja: "うちの学校では文化祭はなかったんですけど、運動会は毎年盛り上がってましたよ。", zh: "我们学校没有文化祭，不过每年的运动会都很热闹。", en: "My school didn’t have one, but sports day was a big deal every year." },
        tip: { ja: "「うちの学校では」と範囲を絞ると、国全体のことを決めつけずに自分の経験を話せます。", zh: "用「うちの学校では」限定在自己学校的经历，不必概括整个国家。", en: "“At my school” keeps the comparison personal without generalising about a whole country." },
      },
      {
        goal: { ja: "自分の役割を伝えて、相手にも聞いてみよう。", zh: "说说自己当时做了什么，再把话题递回去。", en: "Describe your part and turn the question back to them." },
        partner: { ja: "そうなんですね。何か競技に出ましたか？", zh: "这样啊。你参加过什么项目吗？", en: "Oh, really? Did you compete in anything?" },
        reply: { ja: "私は応援するほうでした。そちらのクラスは、文化祭で何をやったんですか？", zh: "我主要给大家加油。那你们班在文化祭上做了什么呢？", en: "I mostly cheered the others on. What did your class do at the festival?" },
        tip: { ja: "「そちらのクラスは？」と聞き返すと、自分の学校にはない行事の話でも会話を続けられます。", zh: "用「そちらのクラスは？」把话题递回去。自己没参加过的活动，也能聊下去。", en: "“What about your class?” keeps the conversation going even if your school didn’t have the event." },
      },
    ],
  },
  {
    id: 'talk-repeat',
    group: 'study',
    register: 'polite',
    title: { ja: "最後のところ、もう一度", zh: "只请对方重复漏听的部分", en: "Asking about the part you missed" },
    setting: { ja: "授業の終わりに、課題の提出方法だけ聞き取れませんでした。", zh: "下课时你只漏听了作业的提交方式。", en: "At the end of class you missed how to turn in an assignment." },
    turns: [
      {
        goal: { ja: "分かった部分を先に言って、聞き取れなかったところだけ確かめよう。", zh: "先说听懂的部分，只确认漏掉的那一点。", en: "Say what you caught and ask about just the missing detail." },
        partner: { ja: "レポートは金曜までです。提出方法も、今お伝えしたとおりです。", zh: "报告周五前交，提交方式就是刚才说的那样。", en: "The report is due Friday. Please submit it as I just explained." },
        reply: { ja: "すみません、金曜までというのは分かったんですが、提出方法をもう一度教えていただけますか？", zh: "不好意思，我听清了周五是截止日期，提交方式能再说一遍吗？", en: "Sorry, I caught the Friday deadline. Could you go over how to submit it again?" },
        tip: { ja: "「金曜まで、というところまでは分かったんですが」と伝えると、相手は説明を絞れます。", zh: "说清楚「金曜まで」已经听懂了，对方就不用从头再讲。", en: "Telling them you caught the Friday deadline helps them repeat only what you missed." },
      },
      {
        goal: { ja: "分かった提出方法を自分の言葉で確かめよう。", zh: "用自己的话确认一遍提交方式。", en: "Confirm the instructions in your own words." },
        partner: { ja: "授業のページから、PDFで出してください。", zh: "请在课程页面提交 PDF。", en: "Upload a PDF on the course page." },
        reply: { ja: "授業のページにPDFをアップするんですね。ありがとうございます。", zh: "就是把 PDF 上传到课程页面，对吧。谢谢老师。", en: "So I upload a PDF to the course page. Thank you." },
        tip: { ja: "「〜するんですね」で、自分がこれからすることを短く言い直します。", zh: "用「〜するんですね」复述接下来要做的动作，方便老师确认。", en: "Use “so I should…” to check your next step." },
      },
    ],
  },
  {
    id: 'talk-language',
    group: 'study',
    register: 'casual',
    title: { ja: "今の言い方、自然？", zh: "请语伴纠正不自然的说法", en: "Asking for natural phrasing" },
    setting: { ja: "言語交換の相手に、自分の日本語を直してもらいたい場面です。", zh: "你希望语伴帮你改改日语表达。", en: "You want feedback from your language exchange partner." },
    turns: [
      {
        goal: { ja: "練習したいことを伝え、言い方が不自然なときは教えてもらおう。", zh: "说明练习重点，请对方指出不自然的表达。", en: "Explain what you’re practising and ask them to flag unnatural wording." },
        partner: { ja: "日本語、どんなところを練習したい？", zh: "日语你想练哪一块？", en: "Which part of your Japanese do you want to work on?" },
        reply: { ja: "友だちと話すときの言い方かな。不自然なところがあったら、教えてくれる？", zh: "想练跟朋友聊天的说法。有不自然的地方，你能告诉我吗？", en: "How I talk with friends, I think. Could you point out anything that sounds odd?" },
        tip: { ja: "「意味は通じる？」と聞くと、伝わるかどうかが分かります。言い方が気になったら、「自然に聞こえる？」と聞いてみよう。", zh: "「意味は通じる？」问对方能否理解，「自然に聞こえる？」问说法地不地道。", en: "“Does that make sense?” checks meaning. “Does that sound natural?” asks about phrasing." },
      },
      {
        goal: { ja: "直してほしいタイミングを伝えよう。", zh: "说明希望对方什么时候纠正你。", en: "Say when you want feedback." },
        partner: { ja: "その場で直したほうがいい？ それとも最後にまとめる？", zh: "当场改好，还是最后一起讲？", en: "Should I correct you on the spot or save it for the end?" },
        reply: { ja: "話し終わってからがいいな。普段ならどう言うかも教えてほしい。", zh: "等我说完再改吧。也想听听你平时会怎么说。", en: "After I’ve finished speaking, please. I’d also love to hear how you’d normally say it." },
        tip: { ja: "「普段ならどう言う？」と聞くと、会話で使える言い方を教えてもらえます。", zh: "「普段ならどう言う？」能问出对方平时真正会用的说法。", en: "Ask “How would you normally say it?” to learn an everyday alternative." },
      },
    ],
  },
  {
    id: 'talk-group',
    group: 'study',
    register: 'casual',
    title: { ja: "発表、どう分担する？", zh: "小组作业分工", en: "Sharing a group assignment" },
    setting: { ja: "ゼミの発表が来週に迫っています。編集は得意ですが、人前で話す練習もしたいです。", zh: "下周要做小组汇报。你擅长剪辑，也想练练上台发言。", en: "Your group presents next week. You’re good at editing but want some speaking practice too." },
    turns: [
      {
        goal: { ja: "得意なことを引き受けて、挑戦したい役も一つ伝えよう。", zh: "接下擅长的工作，同时争取一个想尝试的角色。", en: "Take on something you do well and ask to try another role." },
        partner: { ja: "来週の発表、動画の編集をお願いしてもいい？", zh: "下周汇报的视频能交给你剪吗？", en: "Could you edit the video for next week’s presentation?" },
        reply: { ja: "うん、編集は任せて。もしよければ、最初の説明も私がやってみたいんだけど、どうかな？", zh: "好，剪辑交给我。可以的话我也想试试开场介绍，怎么样？", en: "Sure, leave the editing to me. Could I do the introduction too?" },
        tip: { ja: "「もしよければ」で希望を出し、「どうかな？」で他の人の意見も聞けます。", zh: "用「もしよければ」提出意愿，再用「どうかな？」听听其他人的意见。", en: "Make a suggestion with “if that works” and invite a response with “what do you think?”." },
      },
      {
        goal: { ja: "いつ送れるか伝えて、みんなで見る日を決めよう。", zh: "说清何时能交初稿，再商量一起看的时间。", en: "Give a delivery time and suggest when to review it." },
        partner: { ja: "いいよ！ じゃあ、動画はいつごろ見られそう？", zh: "可以啊！那视频大概什么时候能看？", en: "Sure! When do you think we can see the video?" },
        reply: { ja: "木曜の夜に一度送るね。金曜にみんなで確認しない？", zh: "我周四晚上先发一版。周五大家一起过一遍好吗？", en: "I’ll send a cut on Thursday evening. Shall we review it together on Friday?" },
        tip: { ja: "「木曜の夜に送るね」と「金曜に確認しない？」で、約束と提案を言い分けます。", zh: "用「送るね」说自己答应做的事，用「確認しない？」邀请大家一起看。", en: "Use a statement for your own commitment and a question for the group plan." },
      },
    ],
  },
  {
    id: 'talk-lunch',
    group: 'study',
    register: 'polite',
    title: { ja: "ここ、空いてますか？", zh: "食堂拼桌，打开话题", en: "Sharing a table" },
    setting: { ja: "混んでいる学食で、同じ授業を取っている人を見かけました。", zh: "食堂很挤，你看到一位一起上课的同学。", en: "The campus cafeteria is busy. You recognise someone from class." },
    turns: [
      {
        goal: { ja: "荷物をどけてくれたことにお礼を言い、座ってもいいか聞こう。", zh: "谢谢对方挪开包，问问能不能坐。", en: "Thank them for moving their bag and ask if you can sit down." },
        partner: { ja: "あ、ここですか？ 荷物、どけますね。", zh: "啊，您想坐这儿吗？我挪一下包。", en: "Oh, this seat? Let me move my bag." },
        reply: { ja: "ありがとうございます。ここ、座ってもいいですか？", zh: "谢谢，我能坐这儿吗？", en: "Thank you. May I sit here?" },
        tip: { ja: "相手が荷物をどけてくれても、「ここ、いいですか？」とひと言聞いてから座ると自然です。", zh: "即使对方已经帮你挪包，坐下前也可以再问一句「ここ、いいですか？」。", en: "Even if they’ve moved their bag, a quick “Is this seat free?” works well before sitting down." },
      },
      {
        goal: { ja: "質問に答えてから、同じ授業かどうか聞こう。", zh: "先回答对方，再问是不是上同一门课。", en: "Answer first, then ask about the class you might share." },
        partner: { ja: "どうぞ。お昼はいつもこの時間ですか？", zh: "请坐。你平常都这个点吃午饭吗？", en: "Sure. Do you usually eat lunch around now?" },
        reply: { ja: "はい、授業が今終わって。もしかして、同じ映像の授業を取ってますか？", zh: "是啊，刚下课。你是不是也上那门影像课？", en: "Yes, my class just finished. Do you happen to be in the same film class?" },
        tip: { ja: "「もしかして」で始めると、見覚えがあっても自信がないときに自然に確認できます。", zh: "觉得眼熟但不确定时，用「もしかして」开头很自然。", en: "“もしかして” is a gentle way to check when someone looks familiar." },
      },
    ],
  },
  {
    id: 'talk-priority',
    group: 'work',
    register: 'polite',
    title: { ja: "どちらを先に進めますか？", zh: "同时接到两项任务，确认优先级", en: "Clarifying priorities" },
    setting: { ja: "先輩から新しい作業を頼まれました。別の資料も今日が締め切りです。", zh: "前辈临时安排了新任务，手头另一份资料今天也要交。", en: "A colleague asks for a new task while another document is due today." },
    turns: [
      {
        goal: { ja: "手元の作業を伝えて、順番と期限を確認しよう。", zh: "说明手头的工作，确认先做哪件、几点交。", en: "Explain what’s on your plate and confirm the order and deadline." },
        partner: { ja: "この動画、今日中に字幕をつけてもらえますか？", zh: "这个视频今天之内能加上字幕吗？", en: "Could you add subtitles to this video today?" },
        reply: { ja: "はい。今、今日締め切りの週報をまとめているんですが、どちらを優先しましょうか？", zh: "可以。我正在整理今天要交的周报，您看先做哪个？", en: "Yes. I’m working on the weekly report that’s also due today. Which should I prioritise?" },
        tip: { ja: "「どちらを優先しましょうか」なら、相手に判断してほしい点を具体的に伝えられます。", zh: "用「どちらを優先しましょうか」可以说清楚你需要对方帮忙决定的是先后顺序。", en: "Asking which to prioritise makes the decision you need clear." },
      },
      {
        goal: { ja: "二つの仕事の締め切りをそれぞれ確認しよう。", zh: "分别确认两件工作的截止时间。", en: "Confirm the deadline for each task." },
        partner: { ja: "じゃあ、字幕を先にお願いします。週報は明日の午前中で大丈夫です。", zh: "那先做字幕吧。周报明天上午给我就行。", en: "Subtitles first, please. Tomorrow morning is fine for the report." },
        reply: { ja: "分かりました。字幕は今日中に、週報は明日の午前中にお送りします。", zh: "明白了。字幕今天发给您，周报明天上午发。", en: "Got it. I’ll send the subtitles today and the report tomorrow morning." },
        tip: { ja: "「字幕は今日中に、週報は明日の午前中に」と並べると、取り違いを防げます。", zh: "用两个「は」分别带出任务和时间，避免把期限记反。", en: "Pair each task with its deadline so the two won’t get mixed up." },
      },
    ],
  },
  {
    id: 'talk-review',
    group: 'work',
    register: 'polite',
    title: { ja: "ここだけ見ていただけますか？", zh: "请前辈有针对性地给反馈", en: "Asking for focused feedback" },
    setting: { ja: "企画書の初稿ができました。先輩は次の会議まで五分しかありません。", zh: "策划案初稿完成了，前辈距离下场会议只有五分钟。", en: "Your draft is ready. A senior colleague has five minutes before a meeting." },
    turns: [
      {
        goal: { ja: "見てほしい箇所と気になっている点を絞って頼もう。", zh: "说清希望对方看哪一处，以及你拿不准什么。", en: "Point to one section and say what you’re unsure about." },
        partner: { ja: "次の打ち合わせまで、五分くらいならありますよ。", zh: "下一场会议前，我有五分钟左右。", en: "I’ve got about five minutes before my next meeting." },
        reply: { ja: "ありがとうございます。企画書の最初の一枚だけ見ていただけますか？ 誰向けの企画か伝わるか、気になっていて。", zh: "谢谢。能请您只看一下策划案第一页吗？我有点担心没讲清目标受众。", en: "Thank you. Could you look at just the first page? I’m not sure the target audience comes across." },
        tip: { ja: "「全体をお願いします」より、「冒頭だけ」「誰向けか伝わるか」と絞ると答えやすくなります。", zh: "用「冒頭だけ」限定范围，再问「誰向けか伝わるか」，对方更容易给出具体反馈。", en: "Limit the scope to the opening and ask whether the audience is clear." },
      },
      {
        goal: { ja: "もらった意見をどう生かすか伝えよう。", zh: "说清楚打算怎样采纳意见。", en: "Say how you’ll use the feedback." },
        partner: { ja: "確かに、学生向けだって最初に書いたほうがいいかもしれませんね。", zh: "确实，也许一开始就写明面向学生会比较好。", en: "It might help to say upfront that it’s for students." },
        reply: { ja: "なるほど。見出しに入れてみます。ありがとうございます。", zh: "明白了，我试着放进标题里，谢谢。", en: "I see. I’ll try putting it in the heading. Thanks." },
        tip: { ja: "「見出しに入れてみます」と具体的に返すと、何を直すかが伝わります。", zh: "回一句「見出しに入れてみます」，对方就知道你打算把信息加在标题里。", en: "“I’ll try putting it in the heading” shows exactly what you’ll change." },
      },
    ],
  },
  {
    id: 'talk-disagree',
    group: 'work',
    register: 'polite',
    title: { ja: "別の案もいいですか？", zh: "会议上提出不同意见", en: "Disagreeing in a meeting" },
    setting: { ja: "短い広告動画について、同僚が冒頭に長い説明を入れようと提案しました。", zh: "讨论广告短片时，同事建议在开头加一段较长的介绍。", en: "A colleague suggests a long introduction for a short ad." },
    turns: [
      {
        goal: { ja: "相手の狙いを受け止めてから、気になる点を伝えよう。", zh: "先认可对方的出发点，再说自己的顾虑。", en: "Acknowledge their aim before raising your concern." },
        partner: { ja: "最初の十秒で、商品の特徴を全部説明するのはどうですか？", zh: "开头十秒就把产品特点全部讲完，怎么样？", en: "How about explaining all the features in the first ten seconds?" },
        reply: { ja: "特徴はしっかり伝えたいですね。ただ、最初に情報が多いと、途中で見るのをやめる人もいそうです。", zh: "产品特点确实得讲清楚。不过开头信息太多，可能有人会中途划走。", en: "We do want the features to come across. I’m just concerned that too much upfront might put people off." },
        tip: { ja: "「特徴はしっかり伝えたいですね」と共通の目標を確認してから、「ただ」で気になる点を伝えます。", zh: "先说「特徴はしっかり伝えたいですね」认可共同目标，再用「ただ」引出顾虑。", en: "Agree on the goal of showing the features, then use “ただ” to introduce your concern." },
      },
      {
        goal: { ja: "代わりの案を、見せる順番に沿って話そう。", zh: "按观众看到的顺序说出替代方案。", en: "Walk them through the alternative in viewing order." },
        partner: { ja: "じゃあ、最初に何を見せましょうか？", zh: "那开头先给大家看什么？", en: "What should we show first, then?" },
        reply: { ja: "まず使っている場面を見せて、あとから字幕で補うというのはどうでしょう？", zh: "先展示使用场景，再用字幕补充说明，您觉得怎么样？", en: "What if we show it in use first and add the details in captions later?" },
        tip: { ja: "「まず」「あとから」を使うと、短い動画の流れが伝わりやすくなります。", zh: "用「まず」「あとから」讲清镜头先后，对方就能想象成片的样子。", en: "“First” and “then” help colleagues picture the sequence." },
      },
    ],
  },
  {
    id: 'talk-delay',
    group: 'work',
    register: 'polite',
    title: { ja: "締め切りの相談", zh: "交付可能延期，提前沟通", en: "Flagging a delay" },
    setting: { ja: "午後三時が締め切りですが、集計に予定より時間がかかっています。", zh: "下午三点要交数据，但汇总花的时间超出了预期。", en: "Your figures are due at three, but the tally is taking longer than expected." },
    turns: [
      {
        goal: { ja: "状況を伝えて、先に渡せるものと、全部そろう時間を提案しよう。", zh: "说明进度，提出能先交的部分和完整交付时间。", en: "Give a progress update and offer a partial delivery with a finish time." },
        partner: { ja: "今日の集計、三時の会議で使えそうですか？", zh: "今天的汇总，三点开会能用上吗？", en: "Will the figures be ready for the three o’clock meeting?" },
        reply: { ja: "すみません、全体の集計は四時ごろになりそうです。先に売り上げの数字だけお送りしてもいいですか？", zh: "抱歉，完整汇总可能四点左右才能好。我先把销售额发过去可以吗？", en: "Sorry, the full breakdown may take until four. Could I send the sales figures first?" },
        tip: { ja: "「間に合いません」だけで終えず、いつ何を渡せるか具体的に伝えます。", zh: "说完可能赶不上，再明确哪些内容几点能交，方便对方调整。", en: "Pair the delay with a concrete offer of what you can deliver and when." },
      },
      {
        goal: { ja: "締め切りを時刻で言い直し、残りの予定も伝えよう。", zh: "换算成具体几点，再说清剩下的什么时候交。", en: "Confirm the exact time and when the rest will follow." },
        partner: { ja: "それなら、会議の十分前までにもらえますか？", zh: "那可以在开会前十分钟发给我吗？", en: "Could I have those ten minutes before the meeting?" },
        reply: { ja: "はい、二時五十分までに共有します。残りは四時にお送りします。", zh: "好的，最迟两点五十发给您，其余部分四点发。", en: "Yes, I’ll share those by 2:50 and send the rest at four." },
        tip: { ja: "「会議の十分前」を「二時五十分までに」と言い直すと、お互いの考えている時間が同じか確認できます。", zh: "把「会議の十分前」复述成「二時五十分までに」，可以核对你们说的是不是同一时间。", en: "Turn “ten minutes before the meeting” into a clock time to check your understanding." },
      },
    ],
  },
  {
    id: 'talk-mistake',
    group: 'work',
    register: 'polite',
    title: { ja: "ファイルを送り直す", zh: "发错了文件，及时更正", en: "Correcting a file mix-up" },
    setting: { ja: "送った資料が一つ前の版だったと分かりました。", zh: "你发现刚才发的是上一版资料。", en: "You realise you sent an older draft." },
    turns: [
      {
        goal: { ja: "間違いを認めて、最新版を送り直すと伝えよう。", zh: "承认发错了，说明会重发最新版。", en: "Acknowledge the mistake and offer to resend the current version." },
        partner: { ja: "いただいた資料、昨日の数字のままみたいなんですが。", zh: "收到的资料好像还是昨天的数据。", en: "The file you sent seems to have yesterday’s figures." },
        reply: { ja: "申し訳ありません。一つ前の版を送ってしまいました。今すぐ最新版をお送りします。", zh: "非常抱歉，我发成了上一版。现在马上重发最新版。", en: "I’m sorry, I sent the previous version. I’ll send the latest one right away." },
        tip: { ja: "「今すぐお送りします」と伝えると、相手は次の連絡を待てばいいと分かります。", zh: "「今すぐお送りします」说清楚你会马上重发，让对方知道怎么处理。", en: "“I’ll send it right away” lets the recipient know to expect a replacement." },
      },
      {
        goal: { ja: "直した場所と、使ってほしいファイルを伝えよう。", zh: "指出哪里改了，要用哪个文件。", en: "Identify the change and the file to use." },
        partner: { ja: "どこが変わったかも教えてもらえますか？", zh: "能告诉我改了哪里吗？", en: "Could you also tell me what changed?" },
        reply: { ja: "三ページ目の表を更新しました。今お送りした「修正版」をお使いください。", zh: "更新了第三页的表格。请使用我刚发的“修订版”。", en: "I updated the table on page three. Please use the corrected version I just sent." },
        tip: { ja: "「三ページ目の表」と場所を言ってから、ファイル名を伝えると、相手が迷いません。", zh: "先指出「三ページ目の表」，再报文件名，方便对方直接核对。", en: "Give the page and table first, then identify the right file." },
      },
    ],
  },
  {
    id: 'talk-phone',
    group: 'work',
    register: 'polite',
    title: { ja: "お電話、少し遠いようです", zh: "电话里听不清，复述确认", en: "A poor phone connection" },
    setting: { ja: "取引先から電話がありましたが、声が途切れています。", zh: "客户打来电话，但通话断断续续。", en: "A client calls, but the audio keeps breaking up." },
    turns: [
      {
        goal: { ja: "電話で時間が聞き取れなかったことを伝えて、もう一度聞こう。", zh: "说明电话里没听清时间，请对方重复。", en: "Say you missed the time on the phone and ask to hear it again." },
        partner: { ja: "来週の打ち合わせですが、木曜の……に変更できますか？", zh: "下周的会议，可以改到周四的……吗？", en: "Could we move next week’s meeting to Thursday at…?" },
        reply: { ja: "恐れ入ります。お電話が少し遠いようで、時間をもう一度おっしゃっていただけますか？", zh: "不好意思，电话里有点听不清，能请您再说一下时间吗？", en: "Sorry, the line isn’t very clear. Could you repeat the time, please?" },
        tip: { ja: "「お電話が少し遠いようで」は聞こえにくいことを穏やかに伝える表現です。相手の話し方を責めずに済みます。", zh: "「お電話が少し遠いようで」委婉表示电话里听不清，避免让人觉得你在嫌他说话小声。", en: "This phrase gently flags poor audio without blaming the speaker." },
      },
      {
        goal: { ja: "曜日と時間を繰り返して、変更を引き受けよう。", zh: "复述星期几和时间，确认可以改。", en: "Repeat the day and time, then agree to the change." },
        partner: { ja: "木曜日の午後二時です。ご都合はいかがでしょうか？", zh: "周四下午两点。您方便吗？", en: "Thursday at two in the afternoon. Would that work?" },
        reply: { ja: "来週の木曜、午後二時ですね。はい、その時間でお願いいたします。", zh: "下周四下午两点，对吧？好的，就按这个时间。", en: "Next Thursday at 2 p.m., correct? Yes, that works for me." },
        tip: { ja: "「来週の木曜、午後二時ですね」と区切ると、電話でも聞き取りやすくなります。", zh: "「来週の木曜」和「午後二時」之间稍作停顿，电话那头会听得更清楚。", en: "Pause between the day and the time so each is easy to hear on the phone." },
      },
    ],
  },
  {
    id: 'talk-order',
    group: 'daily',
    register: 'polite',
    title: { ja: "お店で注文を確認する", zh: "餐厅上错菜，礼貌确认", en: "Checking a mix-up at a restaurant" },
    setting: { ja: "注文したのは温かいうどんですが、冷たいものが来ました。", zh: "你点了热乌冬面，送来的却是冷的。", en: "You ordered hot udon, but a cold bowl arrives." },
    turns: [
      {
        goal: { ja: "自分の注文を伝えて、確認をお願いしよう。", zh: "说明自己点了什么，请店员帮忙确认。", en: "Explain what you ordered and ask the staff to check." },
        partner: { ja: "お待たせしました。冷たいうどんです。", zh: "让您久等了，这是冷乌冬面。", en: "Thanks for waiting. Here’s your cold udon." },
        reply: { ja: "すみません、温かいほうをお願いしたと思うんですが、確認していただけますか？", zh: "不好意思，我记得我点的是热的，能帮忙确认一下吗？", en: "Excuse me, I think I ordered the hot one. Could you check, please?" },
        tip: { ja: "「〜をお願いしたと思うんですが」と言えば、相手に確認してもらう余地を残せます。", zh: "用「〜をお願いしたと思うんですが」说明自己的记忆，给对方留出核对的余地。", en: "“I think I ordered…” invites a check without jumping to blame." },
      },
      {
        goal: { ja: "待てると伝え、対応にお礼を言おう。", zh: "告诉店员可以等，谢谢对方帮忙。", en: "Say you can wait and thank the server." },
        partner: { ja: "失礼しました。すぐにお取り替えします。少々お待ちいただけますか？", zh: "实在抱歉，马上给您换。可以稍等一下吗？", en: "My apologies. I’ll replace it right away. Could you wait a moment?" },
        reply: { ja: "はい、大丈夫です。ありがとうございます。", zh: "好的，没问题。谢谢。", en: "Of course. Thank you." },
        tip: { ja: "ここでの「はい、大丈夫です」は「待てます」という意味です。「はい、待てます」でも伝わります。", zh: "这里的「はい、大丈夫です」表示可以等。想说得更明确也能答「はい、待てます」。", en: "Here “はい、大丈夫です” means you can wait. “はい、待てます” makes it explicit." },
      },
    ],
  },
  {
    id: 'talk-train',
    group: 'daily',
    register: 'polite',
    title: { ja: "この電車、停まりますか？", zh: "问路，确认快车停不停", en: "Checking a train stop" },
    setting: { ja: "急行に乗る前に、目的の駅に停まるか駅員さんに聞きます。", zh: "坐急行前，向站务员确认是否停靠目的站。", en: "You’re checking whether an express train calls at your stop." },
    turns: [
      {
        goal: { ja: "目的地を伝えて、この電車が停まるか聞こう。", zh: "说出目的地，问这班车停不停。", en: "Give your destination and ask whether this train stops there." },
        partner: { ja: "はい、どちらまでですか？", zh: "您好，请问您要到哪儿？", en: "Where are you headed?" },
        reply: { ja: "緑町まで行きたいんですが、この急行は停まりますか？", zh: "我想去绿町，请问这班急行停吗？", en: "I’d like to get to Midorimachi. Does this express stop there?" },
        tip: { ja: "「〜に行きたいんですが」と先に言うと、別の行き方も案内してもらいやすくなります。", zh: "先说「〜に行きたいんですが」，对方就能根据目的地提供其他走法。", en: "Leading with your destination lets the staff suggest a different route." },
      },
      {
        goal: { ja: "乗る電車を確かめて、乗り換えについて聞こう。", zh: "确认要坐哪班车，再问是否要换乘。", en: "Confirm which train to take and check for transfers." },
        partner: { ja: "緑町には停まりませんね。向かいのホームの各駅停車に乗ってください。", zh: "这班不停绿町。请坐对面站台的各站停车。", en: "It doesn’t. Please take the local train from the opposite platform." },
        reply: { ja: "向かいの各駅停車ですね。それなら乗り換えなしで行けますか？", zh: "是对面的各站停车，对吧？坐那班就不用换乘了吗？", en: "The local across the platform, right? Can I stay on that train all the way?" },
        tip: { ja: "「向かいの各駅停車ですね」と繰り返してから、次の質問をします。", zh: "先复述「向かいの各駅停車ですね」确认方向和车种，再问下一件事。", en: "Confirm the platform and train type before asking about transfers." },
      },
    ],
  },
  {
    id: 'talk-booking',
    group: 'daily',
    register: 'polite',
    title: { ja: "予約の時間をずらしたい", zh: "打电话改预约", en: "Changing a booking by phone" },
    setting: { ja: "今夜六時に二人で予約したお店に、少し遅れそうです。", zh: "你订了今晚六点的两人位，可能会晚到。", en: "You may be late for a table for two booked at six tonight." },
    turns: [
      {
        goal: { ja: "予約名と人数を伝えて、何時に変更できるか相談しよう。", zh: "报预约姓名、人数，商量能改到几点。", en: "Give the booking name and party size, then find a new time." },
        partner: { ja: "お電話ありがとうございます。和食処さくらです。", zh: "感谢致电，这里是樱花日料店。", en: "Thank you for calling Sakura Japanese Restaurant." },
        reply: { ja: "今夜六時に二名で予約しているリンです。六時半に変更していただくことはできますか？", zh: "我姓林，预约了今晚六点两位。能改到六点半吗？", en: "This is Lin. I booked for two at six tonight. Could we change that to six thirty?" },
        tip: { ja: "電話では日時・人数・名前を先に伝えると、予約を探してもらいやすくなります。", zh: "电话里先报日期、时间、人数和姓名，店员更容易查到预约。", en: "Start with the booking details so the restaurant can find it quickly." },
      },
      {
        goal: { ja: "席の希望を伝え、新しい時間と人数を確認しよう。", zh: "确认座位可以接受，再重复新时间和人数。", en: "Accept the seating and confirm the revised time and party size." },
        partner: { ja: "六時半ですと、カウンター席になりますが、よろしいですか？", zh: "六点半的话只有吧台座位，可以吗？", en: "At six thirty, we only have counter seats. Would that be okay?" },
        reply: { ja: "はい、カウンターで大丈夫です。では、六時半に二名でお願いします。", zh: "可以，吧台没问题。那麻烦帮我改为六点半两位。", en: "Counter seats are fine. Six thirty for two, please." },
        tip: { ja: "「では」で話をまとめると、予約の内容を自然に確認できます。", zh: "用「では」收尾，再报一次人数和时间，预约就交代清楚了。", en: "Use “では” to wrap up by confirming the booking details." },
      },
    ],
  },
  {
    id: 'talk-shop',
    group: 'daily',
    register: 'polite',
    title: { ja: "別のサイズを試したい", zh: "试穿、换尺码和暂不购买", en: "Trying another size" },
    setting: { ja: "服を試着しました。肩が少しきつくて、買うか迷っています。", zh: "试穿后发现肩膀有点紧，暂时拿不定主意。", en: "The shoulders feel tight and you’re not sure whether to buy." },
    turns: [
      {
        goal: { ja: "気になる箇所を伝え、別のサイズを頼んでみよう。", zh: "指出不合身的位置，问问能不能试大一号。", en: "Explain where it feels tight and ask for the next size up." },
        partner: { ja: "ご試着いかがでしたか？", zh: "请问试穿感觉怎么样？", en: "How did it fit?" },
        reply: { ja: "肩の辺りが少しきつくて。もう一つ上のサイズも試せますか？", zh: "肩膀这儿有点紧。能再试试大一号的吗？", en: "It’s a little tight around the shoulders. Could I try one size up?" },
        tip: { ja: "「肩の辺りが少しきつくて」と伝えると、店員さんも別のサイズをすすめやすくなります。", zh: "用「肩の辺りが少しきつくて」讲清哪里紧，方便店员推荐合适的尺码。", en: "Say where the fit feels tight so the staff can suggest another size." },
      },
      {
        goal: { ja: "今日は買わないことを伝えて、試着のお礼を言おう。", zh: "表达今天先不买，感谢对方帮忙试穿。", en: "Say you’ll pass today and thank them for helping." },
        partner: { ja: "申し訳ございません。上のサイズは黒しかないんです。", zh: "抱歉，大一号的只剩黑色了。", en: "I’m sorry, we only have the larger size in black." },
        reply: { ja: "そうですか。今日はちょっと考えます。ありがとうございました。", zh: "这样啊，那我再考虑一下。谢谢您。", en: "I see. I’ll give it some thought. Thank you." },
        tip: { ja: "色が合わなければ、「ほかの色がよかったので、またにします」と理由を添えても自然です。", zh: "也可以给个简单理由，比如「ほかの色がよかったので、またにします」，想要别的颜色，今天先不买了。", en: "You can also explain that you had another colour in mind and will pass for now." },
      },
    ],
  },
  {
    id: 'talk-lost',
    group: 'daily',
    register: 'polite',
    title: { ja: "電車に忘れ物をしたら", zh: "向车站询问遗失物品", en: "Reporting a lost item" },
    setting: { ja: "電車を降りてから、荷物を網棚に置き忘れたことに気づきました。", zh: "下车后你才发现把行李落在列车行李架上了。", en: "After getting off the train you realise you left a bag on the overhead rack." },
    turns: [
      {
        goal: { ja: "どの電車の、どこに、何を忘れたか伝えよう。", zh: "说清是哪趟车、放在哪里、忘了什么。", en: "Name the train, the location and the item you left behind." },
        partner: { ja: "お忘れ物ですか？ どちらに置かれましたか？", zh: "您是落了东西吗？放在什么位置了？", en: "Did you leave something behind? Where did you put it?" },
        reply: { ja: "十時ごろにここに着いた電車の網棚に、黒いリュックを忘れたんです。", zh: "我把黑色双肩包落在十点左右到这儿的电车行李架上了。", en: "I left a black backpack on the overhead rack of the train that arrived here around ten." },
        tip: { ja: "「十時ごろにここに着いた電車」のように、駅に着いた時間でも電車を絞れます。", zh: "想不起车次，也可以像「十時ごろにここに着いた電車」这样说明到站时间。", en: "If you don’t know the train number, give the time it arrived at the station." },
      },
      {
        goal: { ja: "外から見える目印と、中にあるものを伝えよう。", zh: "先说从外面能看到的特征，再补充包里的物品。", en: "Describe one visible detail and something inside." },
        partner: { ja: "何か目印になるものはありますか？", zh: "有什么容易辨认的特征吗？", en: "Does it have any distinguishing features?" },
        reply: { ja: "持ち手に青いバンダナを結んであります。前のポケットに折り畳み傘が入ってます。", zh: "提手上系着蓝色方巾，前面口袋里有一把折叠伞。", en: "There’s a blue bandana tied to the handle and a folding umbrella in the front pocket." },
        tip: { ja: "「持ち手に」「前のポケットに」と場所を添えると、どこを見ればいいか分かります。", zh: "用「持ち手に」「前のポケットに」指出具体位置，方便工作人员辨认。", en: "Mentioning the handle and front pocket tells staff where to look." },
      },
    ],
  },
  {
    id: 'talk-apartment',
    group: 'daily',
    register: 'polite',
    title: { ja: "部屋の不具合を伝える", zh: "向物业报修并约时间", en: "Arranging a repair" },
    setting: { ja: "借りている部屋のエアコンから、水が落ちてきます。管理会社に連絡しました。", zh: "出租屋的空调在滴水，你联系了物业。", en: "The air conditioner in your rented flat is dripping. You’ve called the property manager." },
    turns: [
      {
        goal: { ja: "いつから、何をすると水が落ちるのか説明し、点検を頼もう。", zh: "说清从何时起、什么情况下会滴水，请人来检查。", en: "Say when the leak started, what triggers it and ask for an inspection." },
        partner: { ja: "設備の件ですね。どのような状態でしょうか？", zh: "是屋内设施的问题对吗？具体是什么情况？", en: "It’s about a fixture in your flat, right? What’s happening?" },
        reply: { ja: "昨日の夜から、エアコンをつけると水がぽたぽた落ちてくるんです。見に来ていただけますか？", zh: "从昨晚起，一开空调就往下滴水。能请人上门看看吗？", en: "Since last night, it’s been dripping whenever I turn it on. Could someone come take a look?" },
        tip: { ja: "「昨日の夜から」「エアコンをつけると」のように、いつから、どんなときに起きるか伝えます。", zh: "用「昨日の夜から」说起始时间，用「エアコンをつけると」说什么情况下会滴水。", en: "Give both a starting time and a trigger, such as turning on the air conditioner." },
      },
      {
        goal: { ja: "都合が悪い時間を伝え、別の時間を提案しよう。", zh: "说明哪段时间不在家，另提一个方便的时间。", en: "Explain when you’ll be out and offer a time that works." },
        partner: { ja: "明日の午前中でしたら、担当者が伺えます。", zh: "明天上午可以安排工作人员上门。", en: "Someone can come by tomorrow morning." },
        reply: { ja: "午前中は家にいないんですが、午後二時以降なら在宅しています。いかがでしょうか？", zh: "上午我不在，下午两点之后在家。这个时间可以吗？", en: "I’ll be out in the morning but home after two. Would that work?" },
        tip: { ja: "「二時以降なら」は、二時からでも、もっと遅い時間でもいいという意味です。二時に決めたいなら「二時にお願いします」と伝えます。", zh: "「二時以降なら」表示两点起都能商量。要约在两点整，可以说「二時にお願いします」。", en: "“二時以降なら” leaves the time open from two onwards. To request two exactly, use “二時にお願いします”." },
      },
    ],
  },
]
