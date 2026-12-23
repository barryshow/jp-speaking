import { useEffect, useRef, useState } from 'react'
import { ALL_TOPICS } from '../data/index.js'
import JapaneseText from './JapaneseText.jsx'
import { TAG_CLASS } from './TopicCard.jsx'

const PART1_TOPIC_COUNT = 3
const PREP_SECONDS = 60
const SPEAK_SECONDS = 120

const SOURCES = [
  {
    id: 'all',
    label: '全部题库',
    match: () => true,
  },
  {
    id: 'year2027',
    label: '2027 新题',
    match: (t) => t.sectionId === 'year2027' || t.sectionId === 'year2027-p2',
  },
  {
    id: 'japan',
    label: '日本文化',
    match: (t) => t.sectionId === 'japan' || t.sectionId === 'japan-p2',
  },
  {
    id: '2026',
    label: '2026 题库',
    match: (t) =>
      ['new', 'new-p2', 'retained', 'retained-p2', 'core', 'extra'].includes(t.sectionId),
  },
]

const STAGES = [
  { id: 'p1', label: 'Part 1', hint: '約4–5分' },
  { id: 'p2', label: 'Part 2', hint: '1分準備＋2分' },
  { id: 'p3', label: 'Part 3', hint: '約4–5分' },
]

function shuffle(list) {
  const arr = [...list]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

function drawPaper(sourceId) {
  const source = SOURCES.find((s) => s.id === sourceId) || SOURCES[0]
  const pool = ALL_TOPICS.filter(source.match)
  const p1 = shuffle(pool.filter((t) => t.part === 1)).slice(0, PART1_TOPIC_COUNT)
  const p2 = shuffle(pool.filter((t) => t.part === 2))[0] || null
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    p1,
    p2,
    p3: p2 ? p2.part3 : [],
  }
}

function formatTime(seconds) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

function SpeakingTimer() {
  const [mode, setMode] = useState('prep')
  const [secondsLeft, setSecondsLeft] = useState(PREP_SECONDS)
  const [running, setRunning] = useState(false)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    if (!running || finished) return
    const timer = setTimeout(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000)
    return () => clearTimeout(timer)
  }, [running, secondsLeft, finished])

  useEffect(() => {
    if (!running || secondsLeft > 0) return
    if (mode === 'prep') {
      setMode('speak')
      setSecondsLeft(SPEAK_SECONDS)
    } else {
      setFinished(true)
      setRunning(false)
    }
  }, [running, secondsLeft, mode])

  const reset = () => {
    setMode('prep')
    setSecondsLeft(PREP_SECONDS)
    setRunning(false)
    setFinished(false)
  }

  const startSpeaking = () => {
    setMode('speak')
    setSecondsLeft(SPEAK_SECONDS)
    setRunning(true)
    setFinished(false)
  }

  const total = mode === 'prep' ? PREP_SECONDS : SPEAK_SECONDS
  const progress = Math.min(100, ((total - secondsLeft) / total) * 100)
  const started = running || secondsLeft < total || finished

  return (
    <aside className={`exam-timer ${finished ? 'is-finished' : ''}`} aria-label="Part 2 タイマー">
      <div className="exam-timer-steps">
        <span className={mode === 'prep' && !finished ? 'on' : ''}>準備 1:00</span>
        <span className={mode === 'speak' || finished ? 'on' : ''}>スピーチ 2:00</span>
      </div>
      <div className="exam-timer-main">
        <strong>{formatTime(secondsLeft)}</strong>
        <div className="exam-timer-info">
          <p>
            {finished
              ? 'スピーチ終了！おつかれさまでした。'
              : mode === 'prep'
                ? running
                  ? 'メモの準備時間です（1分）'
                  : '準備時間 1 分：メモを取る時間です'
                : running
                  ? '話し続けましょう（2分）'
                  : 'スピーチを一時停止中'}
          </p>
          <div className="exam-timer-bar">
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
      <div className="exam-timer-actions">
        {finished ? (
          <button className="btn-primary" onClick={reset}>
            もう一度
          </button>
        ) : running ? (
          <>
            <button className="btn-ghost" onClick={() => setRunning(false)}>
              一時停止
            </button>
            {mode === 'prep' && (
              <button className="btn-primary" onClick={startSpeaking}>
                スピーチ開始
              </button>
            )}
          </>
        ) : (
          <>
            <button className="btn-primary" onClick={() => setRunning(true)}>
              {mode === 'prep' && secondsLeft === PREP_SECONDS ? '準備スタート' : '再開'}
            </button>
            {mode === 'prep' && secondsLeft > 0 && (
              <button className="btn-ghost" onClick={startSpeaking}>
                準備をスキップ
              </button>
            )}
          </>
        )}
        {!finished && started && (
          <button className="btn-text" onClick={reset}>
            リセット
          </button>
        )}
      </div>
    </aside>
  )
}

export default function MockExam({ showZh, showEn, onToggleZh, onToggleEn, onClose }) {
  const [sourceId, setSourceId] = useState('all')
  const [paper, setPaper] = useState(() => drawPaper('all'))
  const [stage, setStage] = useState('p1')
  const overlayRef = useRef(null)

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  useEffect(() => {
    overlayRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }, [stage, paper.id])

  const redraw = (nextSource = sourceId) => {
    setPaper(drawPaper(nextSource))
    setStage('p1')
  }

  const selectSource = (id) => {
    if (id === sourceId) return
    setSourceId(id)
    redraw(id)
  }

  const activeIndex = STAGES.findIndex((s) => s.id === stage)

  return (
    <div className="exam-overlay" role="dialog" aria-modal="true" aria-labelledby="exam-title" ref={overlayRef}>
      <div className="exam-shell">
        <header className="exam-header">
          <div className="exam-brand">
            <span className="exam-badge">Mock Test</span>
            <h2 id="exam-title">IELTS Speaking 模擬試験</h2>
          </div>
          <div className="exam-tools">
            <button
              className={`chip ${showZh ? 'on' : ''}`}
              onClick={onToggleZh}
              aria-pressed={showZh}
            >
              中文
            </button>
            <button
              className={`chip ${showEn ? 'on' : ''}`}
              onClick={onToggleEn}
              aria-pressed={showEn}
            >
              English
            </button>
            <button className="exam-close" onClick={onClose} aria-label="模擬試験を閉じる">
              ×
            </button>
          </div>
        </header>

        <div className="exam-body">
          <div className="exam-setup">
            <div className="exam-sources" role="group" aria-label="出題範囲">
              {SOURCES.map((s) => (
                <button
                  key={s.id}
                  className={`chip ${sourceId === s.id ? 'on' : ''}`}
                  onClick={() => selectSource(s.id)}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <button className="btn-redraw" onClick={() => redraw()}>
              🎲 抽選し直す
            </button>
          </div>

          <ol className="exam-steps" aria-label="試験パート">
            {STAGES.map((s, i) => {
              const done = stage === 'done' || (activeIndex >= 0 && i < activeIndex)
              const active = stage === s.id
              return (
                <li key={s.id}>
                  <button
                    className={`exam-step ${active ? 'is-active' : ''} ${done ? 'is-done' : ''}`}
                    onClick={() => setStage(s.id)}
                    aria-current={active ? 'step' : undefined}
                  >
                    <b>
                      {done ? '✓ ' : ''}
                      {s.label}
                    </b>
                    <span>{s.hint}</span>
                  </button>
                </li>
              )
            })}
          </ol>

          {stage === 'p1' && paper.p1.length > 0 && (
            <div className="exam-part">
              <div className="exam-part-head">
                <h3>
                  Part 1 <span>Short questions · 約4–5分</span>
                </h3>
                <p className="exam-part-desc">
                  身近な話題について、2〜3文で即答していきます。3つの話題からそれぞれ4問です。
                </p>
              </div>
              <div className="exam-p1-list">
                {paper.p1.map((t, ti) => (
                  <section className="exam-topic" key={t.id}>
                    <header className="exam-topic-head">
                      <span className="exam-topic-no">Topic {ti + 1}</span>
                      <h4>
                        <JapaneseText>{t.titleJa}</JapaneseText>
                      </h4>
                      <span className={`tag tag-${TAG_CLASS[t.tag] || 'new'}`}>{t.tag}</span>
                      {showZh && <span className="card-title-zh">{t.titleZh}</span>}
                    </header>
                    {showEn && <p className="card-title-en">{t.titleEn}</p>}
                    <ol className="qlist">
                      {t.questions.map((q, i) => (
                        <li key={i}>
                          <span className="q-no">{i + 1}</span>
                          <div className="q-body">
                            <p className="q-ja">
                              <JapaneseText>{q.ja}</JapaneseText>
                            </p>
                            {showZh && <p className="q-zh">{q.zh}</p>}
                            {showEn && <p className="q-en">{q.en}</p>}
                          </div>
                        </li>
                      ))}
                    </ol>
                  </section>
                ))}
              </div>
            </div>
          )}

          {stage === 'p2' && paper.p2 && (
            <div className="exam-part">
              <div className="exam-part-head">
                <h3>
                  Part 2 <span>Cue card · 1分準備＋2分スピーチ</span>
                </h3>
                <p className="exam-part-desc">
                  1分でメモを準備し、2分間ひとりで話し続けます。右のタイマーで本番の時間を再現できます。
                </p>
              </div>
              <div className="exam-p2-grid">
                <article className="exam-cue">
                  <header className="exam-topic-head">
                    <span className="exam-topic-no">Cue card</span>
                    <h4>
                      <JapaneseText>{paper.p2.titleJa}</JapaneseText>
                    </h4>
                    <span className={`tag tag-${TAG_CLASS[paper.p2.tag] || 'new'}`}>
                      {paper.p2.tag}
                    </span>
                    {showZh && <span className="card-title-zh">{paper.p2.titleZh}</span>}
                  </header>
                  {showEn && <p className="card-title-en">{paper.p2.titleEn}</p>}
                  <p className="q-ja cue-q">
                    <JapaneseText>{paper.p2.cue.ja}</JapaneseText>
                  </p>
                  {showZh && <p className="q-zh">{paper.p2.cue.zh}</p>}
                  {showEn && <p className="q-en">{paper.p2.cue.en}</p>}
                  <p className="cue-hint">– You should say:</p>
                  <ul className="bullets">
                    {paper.p2.bullets.map((b, i) => (
                      <li key={i}>
                        <span className="dot" aria-hidden="true" />
                        <div className="q-body">
                          <p className="q-ja">
                            <JapaneseText>{b.ja}</JapaneseText>
                          </p>
                          {showZh && <p className="q-zh">{b.zh}</p>}
                          {showEn && <p className="q-en">{b.en}</p>}
                        </div>
                      </li>
                    ))}
                  </ul>
                </article>
                <SpeakingTimer key={paper.id} />
              </div>
            </div>
          )}

          {stage === 'p3' && paper.p2 && (
            <div className="exam-part">
              <div className="exam-part-head">
                <h3>
                  Part 3 <span>Discussion · 約4–5分</span>
                </h3>
                <p className="exam-part-desc">
                  Part 2 のテーマについて、理由と具体例を交えて深く話します。
                </p>
              </div>
              <p className="exam-p3-theme">
                Part 2 のテーマ：<JapaneseText>{paper.p2.titleJa}</JapaneseText>
              </p>
              <ol className="qlist exam-p3-list">
                {paper.p3.map((q, i) => (
                  <li key={i}>
                    <span className="q-no">{i + 1}</span>
                    <div className="q-body">
                      <p className="q-ja">
                        <JapaneseText>{q.ja}</JapaneseText>
                      </p>
                      {showZh && <p className="q-zh">{q.zh}</p>}
                      {showEn && <p className="q-en">{q.en}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {stage === 'done' && paper.p2 && (
            <div className="exam-done">
              <p className="exam-done-kicker">Session complete</p>
              <h3>模擬試験、おつかれさまでした！</h3>
              <p className="exam-part-desc">
                今回の組み合わせを振り返っておきましょう。もう一度やる場合は新しいセットを抽選します。
              </p>
              <ul className="exam-summary">
                <li>
                  <span>Part 1</span>
                  <div>
                    {paper.p1.map((t) => (
                      <em key={t.id}>
                        <JapaneseText>{t.titleJa}</JapaneseText>
                      </em>
                    ))}
                  </div>
                </li>
                <li>
                  <span>Part 2</span>
                  <div>
                    <em>
                      <JapaneseText>{paper.p2.titleJa}</JapaneseText>
                    </em>
                  </div>
                </li>
                <li>
                  <span>Part 3</span>
                  <div>
                    <em>
                      <JapaneseText>{paper.p2.titleJa}</JapaneseText>
                    </em>
                    <span className="exam-summary-sub">について {paper.p3.length} 問</span>
                  </div>
                </li>
              </ul>
              <div className="exam-actions">
                <button className="btn-primary" onClick={() => redraw()}>
                  🎲 もう一度抽選する
                </button>
                <button className="btn-ghost" onClick={onClose}>
                  题库に戻る
                </button>
              </div>
            </div>
          )}

          {stage !== 'done' && (
            <div className="exam-nav">
              {activeIndex > 0 ? (
                <button className="btn-ghost" onClick={() => setStage(STAGES[activeIndex - 1].id)}>
                  ← {STAGES[activeIndex - 1].label}
                </button>
              ) : (
                <span />
              )}
              {activeIndex >= 0 && activeIndex < STAGES.length - 1 && (
                <button className="btn-primary" onClick={() => setStage(STAGES[activeIndex + 1].id)}>
                  Next: {STAGES[activeIndex + 1].label} →
                </button>
              )}
              {activeIndex === STAGES.length - 1 && (
                <button className="btn-primary" onClick={() => setStage('done')}>
                  模擬試験を終える ✓
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
