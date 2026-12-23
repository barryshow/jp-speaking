import year2027Part1 from './year2027Part1.js'
import year2027Part2People from './year2027Part2People.js'
import year2027Part2Places from './year2027Part2Places.js'
import year2027Part2Things from './year2027Part2Things.js'
import year2027Part2Events from './year2027Part2Events.js'
import japanCulturePart1 from './japanCulturePart1.js'
import japanCulturePart2a from './japanCulturePart2a.js'
import japanCulturePart2b from './japanCulturePart2b.js'
import newPart1 from './newPart1.js'
import newPart2 from './newPart2.js'
import retainedPart1 from './retainedPart1.js'
import retainedPart2 from './retainedPart2.js'
import corePart1 from './corePart1.js'
import supplementary from './supplementary.js'

const year2027Part2 = [
  ...year2027Part2People,
  ...year2027Part2Places,
  ...year2027Part2Things,
  ...year2027Part2Events,
]

const japanPart2 = [...japanCulturePart2a, ...japanCulturePart2b]

/** 分组（对应原页的「人物类 / 地点类 / 事物类 / 事件类」） */
export const GROUPS = {
  part1: { label: 'Part 1', ja: 'Part 1', en: 'Part 1' },
  people: { label: '人物类', ja: '人物', en: 'People' },
  place: { label: '地点类', ja: '場所', en: 'Places' },
  thing: { label: '事物类', ja: 'モノ・コト', en: 'Things' },
  event: { label: '事件类', ja: '出来事', en: 'Events' },
}

/** 大分区：2027 换题季与日本文化原创题在前，2026 年 9–12 月题库作往季参考 */
export const SECTIONS = [
  {
    id: 'year2027',
    label: '一、2027年1–4月 新題',
    labelZh: '一、2027年1–4月 新题',
    navLabel: '一、2027 新题',
    en: 'Jan–Apr 2027 new topics',
    note: '🔥 2027换题季',
    topics: year2027Part1,
  },
  {
    id: 'year2027-p2',
    label: '一、2027年1–4月 新題（Part 2 & 3）',
    labelZh: '一、2027年1–4月 新题（Part 2 & 3）',
    navLabel: '一、2027 新题（Part 2 & 3）',
    en: 'Jan–Apr 2027 new topics — Part 2 & 3',
    note: null,
    topics: year2027Part2,
  },
  {
    id: 'japan',
    label: '二、日本文化・日常話題',
    labelZh: '二、日本文化・日常话题',
    navLabel: '二、日本文化・日常',
    en: 'Japanese culture & everyday topics',
    note: '🇯🇵 原创',
    topics: japanCulturePart1,
  },
  {
    id: 'japan-p2',
    label: '二、日本文化・日常話題（Part 2 & 3）',
    labelZh: '二、日本文化・日常话题（Part 2 & 3）',
    navLabel: '二、日本文化（Part 2 & 3）',
    en: 'Japanese culture & everyday topics — Part 2 & 3',
    note: null,
    topics: japanPart2,
  },
  {
    id: 'new',
    label: '三、新題',
    labelZh: '三、2026年9–12月 新题',
    navLabel: '三、2026年9–12月 新题',
    en: 'Sep–Dec 2026 new topics',
    note: '9月新题',
    topics: newPart1,
  },
  {
    id: 'new-p2',
    label: '三、新題（Part 2 & 3）',
    labelZh: '三、2026年9–12月 新题（Part 2 & 3）',
    navLabel: '三、2026年9–12月（Part 2 & 3）',
    en: 'Sep–Dec 2026 new topics — Part 2 & 3',
    note: null,
    topics: newPart2,
  },
  {
    id: 'retained',
    label: '四、保留題',
    labelZh: '四、2026年9–12月 保留题',
    navLabel: '四、2026年9–12月 保留题',
    en: 'Sep–Dec 2026 retained topics',
    note: null,
    topics: retainedPart1,
  },
  {
    id: 'retained-p2',
    label: '四、保留題（Part 2 & 3）',
    labelZh: '四、2026年9–12月 保留题（Part 2 & 3）',
    navLabel: '四、2026年9–12月（Part 2 & 3）',
    en: 'Sep–Dec 2026 retained topics — Part 2 & 3',
    note: null,
    topics: retainedPart2,
  },
  {
    id: 'core',
    label: '五、必須題',
    labelZh: '五、必考题',
    navLabel: '五、必考题',
    en: 'Core topics',
    note: '高頻核心',
    topics: corePart1,
  },
  {
    id: 'extra',
    label: '六、追加報告題',
    labelZh: '六、补充报告题',
    navLabel: '六、补充报告题',
    en: 'Supplementary',
    note: '補足',
    topics: supplementary,
  },
]

export const ALL_TOPICS = SECTIONS.flatMap((s) =>
  s.topics.map((t) => ({ ...t, sectionId: s.id, sectionLabel: s.labelZh })),
)

export const STATS = {
  total: ALL_TOPICS.length,
  part1: ALL_TOPICS.filter((t) => t.part === 1).length,
  part2: ALL_TOPICS.filter((t) => t.part === 2).length,
  questions: ALL_TOPICS.reduce(
    (n, t) => n + (t.part === 1 ? t.questions.length : t.bullets.length + t.part3.length + 1),
    0,
  ),
  year2027: ALL_TOPICS.filter((t) => t.sectionId === 'year2027' || t.sectionId === 'year2027-p2').length,
  japan: ALL_TOPICS.filter((t) => t.sectionId === 'japan' || t.sectionId === 'japan-p2').length,
}
