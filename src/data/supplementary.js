export default [
  {
    id: 'p1-feeling-bored',
    section: 'extra',
    part: 1,
    group: 'part1',
    tag: '补充报告',
    titleJa: 'ちょっと暇なとき',
    titleZh: '有点无聊的时候',
    titleEn: 'Time to spare',
    questions: [
      { ja: '最近、暇だなあって思ったのはいつですか？', zh: '最近一次觉得无聊是什么时候？', en: 'When did you last find yourself at a loose end?' },
      { ja: 'どんなときに退屈しますか？', zh: '什么样的情境会让你觉得无聊？', en: 'What kinds of situations make you bored?' },
      { ja: '子どものころ、何をしてると退屈でしたか？', zh: '你小时候觉得什么很无聊？', en: 'What did you find boring when you were a child?' },
      { ja: '待ち合わせまであと十五分あったら、何をしますか？', zh: '离约定时间还有十五分钟，你会做什么？', en: 'How would you spend fifteen minutes before meeting someone?' },
    ],
  },
  // 人物
  {
    id: 'p2-difficulties-succeeded',
    section: 'extra',
    part: 2,
    group: 'people',
    tag: '补充报告',
    titleJa: '失敗から立ち直った人',
    titleZh: '从挫折中重新出发的人',
    titleEn: 'Someone who bounced back',
    cue: {
      ja: '一度はうまくいかなかったことに、もう一度挑戦した人の話を聞かせてください。',
      zh: '说说一个第一次没成功、又重新挑战的人。',
      en: 'Tell me about someone who tried again after a setback.',
    },
    bullets: [
      { ja: '最初にうまくいかなかったこと', zh: '第一次哪里没做好', en: 'what went wrong the first time' },
      { ja: '再挑戦を決めた理由', zh: '为什么决定再试一次', en: 'why they decided to try again' },
      { ja: '二度目に変えたやり方', zh: '第二次改变了什么方法', en: 'what they did differently' },
      { ja: 'どんな結果になったか', zh: '最后结果如何', en: 'how things turned out' },
    ],
    part3: [
      { ja: '落ち込んでいるとき、励ましよりもありがたいことはありますか？', zh: '失落时，什么比鼓励的话更有帮助？', en: 'What can help more than encouragement when you’re feeling down?' },
      { ja: 'もう一度やってみようと思えるまで、どんな支えが必要ですか？', zh: '再鼓起勇气之前，你需要什么支持？', en: 'What support helps you feel ready to try again?' },
      { ja: '同じ目標を追うか、別の道に進むか、どう見極めますか？', zh: '怎么判断是继续追同一个目标，还是换条路？', en: 'How do you decide whether to keep going or switch paths?' },
    ],
  },
  // 出来事
  {
    id: 'p2-device-problem',
    section: 'extra',
    part: 2,
    group: 'event',
    tag: '补充报告',
    titleJa: 'お店で故障の相談をする',
    titleZh: '到店说明设备故障',
    titleEn: 'Explaining a fault at a shop',
    cue: {
      ja: 'スマホや家電の調子が悪くなったときのことを、修理の受付で説明するつもりで話してください。',
      zh: '假设你在维修柜台，讲清楚一次手机或家电出了问题的情况。',
      en: 'Explain a phone or appliance problem as if you were at a repair counter.',
    },
    bullets: [
      { ja: '機種と購入時期', zh: '型号和购买时间', en: 'the model and when you bought it' },
      { ja: 'いつからどんな症状があるか', zh: '从什么时候开始，出现什么故障', en: 'what’s happening and when it started' },
      { ja: 'すでに試したこと', zh: '已经试过的办法', en: 'what you’ve already tried' },
      { ja: 'お店にお願いしたいこと', zh: '希望店里怎样处理', en: 'what you’d like the shop to do' },
    ],
    part3: [
      { ja: '店頭で症状が出なかったら、どうやって状況を説明しますか？', zh: '如果到店后故障没出现，你会怎么说明情况？', en: 'How would you explain an intermittent fault that didn’t show up in the shop?' },
      { ja: '修理を頼む前に、費用や日数について何を聞きますか？', zh: '决定送修之前，你会怎么问费用和时间？', en: 'What would you ask about cost and turnaround before agreeing to a repair?' },
      { ja: '修理より買い替えをすすめられたら、何を基準に判断しますか？', zh: '店员建议换新而不是维修时，你会根据什么做决定？', en: 'How would you assess a recommendation to replace the device?' },
    ],
  },
]
