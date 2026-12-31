import { memo, useEffect, useMemo, useState } from 'react'
import { SECTIONS, GROUPS, STATS } from './data/index.js'
import { SCENES, SCENE_GROUPS, REGISTERS } from './data/scenes.js'
import ScenePractice from './components/ScenePractice.jsx'
import TopicCard from './components/TopicCard.jsx'
import MockExam from './components/MockExam.jsx'

const PART_FILTERS = [
  { id: 'all', label: '全部' },
  { id: 'talk', label: '情境对话' },
  { id: '1', label: '短问答' },
  { id: '2', label: '长题与追问' },
]

function haystack(t) {
  const parts = [t.titleJa, t.titleZh, t.titleEn]
  if (t.cue) parts.push(t.cue.ja, t.cue.zh, t.cue.en)
  for (const list of [t.questions, t.bullets, t.part3]) {
    if (list) for (const x of list) parts.push(x.ja, x.zh, x.en)
  }
  return parts.join(' ').toLowerCase()
}

const sceneText = new Map(SCENES.map((scene) => {
  const { title, setting, turns, group, register } = scene
  const phrases = [title, setting, ...turns.flatMap(t => [t.goal, t.partner, t.reply, t.tip])]
  return [scene.id, [SCENE_GROUPS[group], REGISTERS[register],
    ...phrases.flatMap(p => [p.ja, p.zh, p.en])].join(' ').toLowerCase()]
}))

export default function App() {
  const [query, setQuery] = useState('')
  const [part, setPart] = useState('all')
  const [showZh, setShowZh] = useState(true)
  const [showEn, setShowEn] = useState(false)
  const [navOpen, setNavOpen] = useState(false)
  const [examOpen, setExamOpen] = useState(false)
  const [activeId, setActiveId] = useState('conversation')
  const [showKana, setShowKana] = useState(true)
  const [sceneId, setSceneId] = useState(SCENES[0].id)

  useEffect(() => {
    function openAnchor() {
      const id = window.location.hash.slice(1)
      if (!id) return
      const isScene = sceneText.has(id)
      if (isScene) setSceneId(id)
      setPart('all')
      setQuery('')
      requestAnimationFrame(() => {
        document.getElementById(isScene ? 'sec-conversation' : id)?.scrollIntoView({ behavior: 'instant' })
      })
    }
    openAnchor()
    window.addEventListener('hashchange', openAnchor)
    return () => window.removeEventListener('hashchange', openAnchor)
  }, [])

  const q = query.trim().toLowerCase()

  const filtered = useMemo(
    () =>
      SECTIONS.map((s) => ({
        ...s,
        topics: s.topics.filter((t) => {
          if (part !== 'all' && String(t.part) !== part) return false
          if (q && !haystack(t).includes(q)) return false
          return true
        }),
      })).filter((s) => s.topics.length > 0),
    [q, part],
  )

  const matches = useMemo(() => part === 'all' || part === 'talk'
    ? SCENES.filter(s => !q || sceneText.get(s.id).includes(q)) : [], [q, part])
  const visible = useMemo(() => matches.length
    ? [{ id: 'conversation', navLabel: '情境对话', topics: matches }, ...filtered]
    : filtered, [matches, filtered])
  const shownCount = visible.reduce((n, s) => n + s.topics.length, 0)

  // 滚动到当前分区，高亮侧栏
  useEffect(() => {
    const targets = visible
      .map((s) => document.getElementById(`sec-${s.id}`))
      .filter(Boolean)
    if (!targets.length) return
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActiveId(visible[0].target.id.replace('sec-', ''))
      },
      { rootMargin: '-120px 0px -70% 0px', threshold: 0 },
    )
    targets.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [visible])

  const goTo = (id) => {
    setNavOpen(false)
    document.getElementById(`sec-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className={showKana ? 'app' : 'app no-ruby'}>
      <header className="hero">
        <div className="hero-inner">
          <p className="kicker">日本語スピーキング練習帳</p>
          <h1>日语口语练习</h1>
          <p className="lede">
            <strong>{SCENES.length}</strong> 个情境对话 · <strong>{STATS.part1}</strong> 组短问答 · <strong>{STATS.part2}</strong> 张长题卡
          </p>
          <button className="exam-launch" onClick={() => setExamOpen(true)}>
            模拟考试 <small>Part 1 → 2 → 3</small>
          </button>
        </div>
      </header>

      <div className="shell">
        <nav className={`sidebar ${navOpen ? 'is-open' : ''}`} aria-label="目录">
          <button className="nav-close" onClick={() => setNavOpen(false)} aria-label="关闭目录">
            ×
          </button>
          <p className="nav-title">目次</p>
          <ul className="nav-list">
            {visible.map((s) => {
              const count = s.topics.length
              return (
                <li key={s.id}>
                  <button
                    className={activeId === s.id ? 'active' : ''}
                    onClick={() => goTo(s.id)}
                  >
                    <span>{s.navLabel || s.labelZh}</span>
                    <em>{count}</em>
                  </button>
                </li>
              )
            })}
          </ul>
          <div className="nav-legend">
            <p>Part 1 — 4 問の短い質疑</p>
            <p>Part 2 — 1 分準備・2 分スピーチ</p>
            <p>Part 3 — 3 問の深掘り</p>
          </div>
        </nav>

        <main className="main">
          <div className="toolbar">
            <button className="nav-open" onClick={() => setNavOpen(true)}>
              目次
            </button>
            <label className="search">
              <span className="search-icon" aria-hidden="true">
                ⌕
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索日中英 · 邀约、面接、travel…"
                aria-label="搜索话题"
              />
            </label>
            <div className="chips" role="group" aria-label="筛选题目类型">
              {PART_FILTERS.map((f) => (
                <button
                  key={f.id}
                  className={`chip ${part === f.id ? 'on' : ''}`}
                  aria-pressed={part === f.id}
                  onClick={() => setPart(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <div className="chips" role="group" aria-label="显示语言">
              <button
                className={`chip ${showKana ? 'on' : ''}`}
                aria-pressed={showKana}
                onClick={() => setShowKana(v => !v)}
              >
                假名
              </button>
              <button
                className={`chip ${showZh ? 'on' : ''}`}
                aria-pressed={showZh}
                onClick={() => setShowZh((v) => !v)}
              >
                中文
              </button>
              <button
                className={`chip ${showEn ? 'on' : ''}`}
                aria-pressed={showEn}
                onClick={() => setShowEn((v) => !v)}
              >
                English
              </button>
            </div>
            <button className="chip exam-chip" onClick={() => setExamOpen(true)}>
              模拟考试
            </button>
          </div>

          {shownCount === 0 && (
            <p className="empty">
              「{query}」に一致する話題はありません。
              <button onClick={() => { setQuery(''); setPart('all') }}>条件をリセット</button>
            </p>
          )}

          {matches.length > 0 && (
            <ScenePractice
              scenes={matches}
              selectedId={sceneId}
              onSelect={setSceneId}
              showZh={showZh}
              showEn={showEn}
            />
          )}

          {filtered.map((section) => (
            <SectionBlock
              key={section.id}
              section={section}
              showZh={showZh}
              showEn={showEn}
            />
          ))}

          <footer className="foot">
            <p>
              题卡取材于雅思口语话题、换题季预测和日本日常生活，已按日语会话重新编写。年份标签仅标注话题来源。
            </p>
            <p>
              練習のコツ：Part 1 は 2〜3 文で即答、Part 2 は「いつ・どこ・誰・何・どう感じた」の順で組み立て、Part 3
              は理由と具体例を一つ添える。
            </p>
          </footer>
        </main>
      </div>

      {examOpen && (
        <MockExam
          showZh={showZh}
          showEn={showEn}
          onToggleZh={() => setShowZh((v) => !v)}
          onToggleEn={() => setShowEn((v) => !v)}
          onClose={() => setExamOpen(false)}
        />
      )}
    </div>
  )
}

const SectionBlock = memo(function SectionBlock({ section, showZh, showEn }) {
  // 按 group 分组，保持原页「人物类 / 地点类 / 事物类 / 事件类」的顺序
  const groups = useMemo(() => {
    const order = ['part1', 'people', 'place', 'thing', 'event']
    const map = new Map()
    for (const t of section.topics) {
      if (!map.has(t.group)) map.set(t.group, [])
      map.get(t.group).push(t)
    }
    return order.filter((g) => map.has(g)).map((g) => ({ id: g, topics: map.get(g) }))
  }, [section])

  return (
    <section id={`sec-${section.id}`} className="section">
      <h2 className="section-title">
        {section.labelZh}
        {section.note && <span className="section-note">{section.note}</span>}
        <span className="section-count">{section.topics.length}</span>
      </h2>
      {groups.map((g) => (
        <div key={g.id} className="group">
          <h3 className="group-title">
            {GROUPS[g.id].label}
            {showEn && g.id !== 'part1' && <span>{GROUPS[g.id].en}</span>}
          </h3>
          <div className="cards">
            {g.topics.map((t) => (
              <TopicCard key={t.id} topic={t} showZh={showZh} showEn={showEn} />
            ))}
          </div>
        </div>
      ))}
    </section>
  )
})
