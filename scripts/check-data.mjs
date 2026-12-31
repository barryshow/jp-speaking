// Run with node scripts/check-data.mjs before publishing.
import { strict as assert } from 'node:assert'
import { GROUPS, SECTIONS, STATS } from '../src/data/index.js'
import { SCENES, SCENE_GROUPS, REGISTERS } from '../src/data/scenes.js'
import { splitJapanese } from '../src/data/readings.js'

const seenIds = new Set()
const seenPrompts = new Map()
const errors = []
let checked = 0

function checkId(id, where) {
  if (!id || !/^[a-z0-9-]+$/.test(id)) errors.push(`${where} 缺少有效的 id`)
  if (seenIds.has(id)) errors.push(`${where} 重复的 id`)
  seenIds.add(id)
}

function checkPhrase(value, where, { sentence = false, unique = false } = {}) {
  for (const key of ['ja', 'zh', 'en']) {
    if (typeof value?.[key] !== 'string' || !value[key].trim()) {
      errors.push(`${where} 缺少 ${key}`)
      return
    }
  }
  const { ja, zh, en } = value
  if (!/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u.test(ja) ||
      /[们这说时个么对给过还让从]/u.test(ja)) errors.push(`${where} 日语字段存疑 ${ja}`)
  if (!/\p{Script=Han}/u.test(zh)) errors.push(`${where} 请检查中文翻译 ${zh}`)
  if (!/[a-z]/i.test(en)) errors.push(`${where} 请检查英文翻译 ${en}`)
  if (sentence && !/[。？！]$/u.test(ja)) errors.push(`${where} 缺少句末标点 ${ja}`)
  if (unique) {
    const key = ja.normalize('NFKC').replace(/[\s\p{P}]/gu, '')
    if (seenPrompts.has(key)) errors.push(`${where} 题干和 ${seenPrompts.get(key)} 重复 ${ja}`)
    seenPrompts.set(key, where)
  }
  const parts = splitJapanese(ja)
  if (parts.map(p => p.kanji ?? p).join('') !== ja) errors.push(`${where} 注音改变了原文 ${ja}`)
  if (parts.some(p => typeof p === 'string' && /[\p{Script=Han}々]/u.test(p))) {
    errors.push(`${where} 有未注音的汉字 ${ja}`)
  }
  checked++
}

function checkList(list, length, where, sentence = true) {
  if (!Array.isArray(list) || list.length !== length) {
    errors.push(`${where} 应有 ${length} 条`)
    return
  }
  list.forEach((q, i) => checkPhrase(q, `${where}[${i}]`, { sentence, unique: sentence }))
  if (new Set(list.map(q => q?.ja)).size !== length) errors.push(`${where} 有重复内容`)
}

for (const section of SECTIONS) {
  for (const t of section.topics) {
    const where = `${section.id}/${t.id}`
    checkId(t.id, where)
    if (t.section !== section.id.replace(/-p2$/, '') || (section.id.endsWith('-p2') && t.part !== 2)) {
      errors.push(`${where} 分区和题型不匹配`)
    }
    if (!Object.hasOwn(GROUPS, t.group) || (t.group === 'part1') !== (t.part === 1) || !t.tag?.trim()) {
      errors.push(`${where} 分组或标签不正确`)
    }
    checkPhrase({ ja: t.titleJa, zh: t.titleZh, en: t.titleEn }, where + '/title')
    if (t.part === 1) {
      checkList(t.questions, 4, where + '/questions')
    } else if (t.part === 2) {
      checkPhrase(t.cue, where + '/cue', { sentence: true, unique: true })
      checkList(t.bullets, 4, where + '/bullets', false)
      checkList(t.part3, 3, where + '/part3')
    } else {
      errors.push(`${where} part 取值异常`)
    }
  }
}

for (const scene of SCENES) {
  const { id, group, register, turns } = scene
  checkId(id, id)
  if (!Object.hasOwn(SCENE_GROUPS, group) || !Object.hasOwn(REGISTERS, register)) {
    errors.push(`${id} 场景分类或语体无效`)
  }
  for (const key of ['title', 'setting']) checkPhrase(scene[key], id + '/' + key)
  if (!Array.isArray(turns) || turns.length !== 2) {
    errors.push(`${id} 每个场景需要两轮对话`)
    continue
  }
  for (const key of ['goal', 'tip']) {
    if (turns[0][key]?.ja === turns[1][key]?.ja) errors.push(`${id} 两轮的 ${key} 不应重复`)
  }
  turns.forEach((turn, i) => {
    checkPhrase(turn.goal, `${id}/${i}/goal`, { sentence: true })
    checkPhrase(turn.tip, `${id}/${i}/tip`, { sentence: true })
    checkPhrase(turn.partner, `${id}/${i}/partner`, { sentence: true, unique: true })
    checkPhrase(turn.reply, `${id}/${i}/reply`, { sentence: true })
  })
}
for (const group of Object.keys(SCENE_GROUPS)) {
  if (!SCENES.some(s => s.group === group)) errors.push(`${group} 没有练习场景`)
}

for (const [phrase, reading] of [
  ['話を聞く', 'はなしをきく'], ['話す', 'はなす'], ['省エネ', 'しょうエネ'],
  ['十分くらい', 'じゅっぷんくらい'], ['動画で十分', 'どうがでじゅうぶん'],
  ['二時五十分', 'にじごじゅっぷん'], ['今日中', 'きょうじゅう'],
  ['恐れ入ります', 'おそれいります'], ['店に入ります', 'みせにはいります'],
  ['駅に着く', 'えきにつく'], ['服を着る', 'ふくをきる'],
  ['来週', 'らいしゅう'], ['来る', 'くる'], ['来ない', 'こない'],
]) {
  assert.equal(splitJapanese(phrase).map(p => p.kana ?? p).join(''), reading, phrase)
}

console.log(`${STATS.total} 个话题，${STATS.questions} 条题干和提示，${STATS.part2 * 3} 个深入追问`)
console.log(`${SCENES.length} 个情境，${SCENES.reduce((n, s) => n + (s.turns?.length ?? 0), 0)} 轮对话`)
if (errors.length > 0) {
  errors.forEach(error => console.error(error))
  process.exit(1)
}
console.log(`✓ ${checked} 组三语内容、题目结构、重复题干和注音检查通过`)
