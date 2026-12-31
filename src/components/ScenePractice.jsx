import { useState } from 'react'
import { REGISTERS, SCENE_GROUPS } from '../data/scenes.js'
import JapaneseText from './JapaneseText.jsx'

function Phrase({ value, showZh, showEn }) {
  return (
    <div className="scene-phrase">
      <p className="q-ja"><JapaneseText>{value.ja}</JapaneseText></p>
      {showZh && <p className="q-zh" lang="zh">{value.zh}</p>}
      {showEn && <p className="q-en" lang="en">{value.en}</p>}
    </div>
  )
}

function Dialogue({ scene, languages, onNext }) {
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const turn = scene.turns[index]
  const last = index === scene.turns.length - 1

  function advance() {
    setRevealed(false)
    setIndex(last ? 0 : index + 1)
  }

  return (
    <div className="dialogue">
      <div className="scene-brief">
        <p className="scene-status">
          <span>{REGISTERS[scene.register]}</span>
          <span>第 {index + 1} / {scene.turns.length} 轮</span>
        </p>
        <h3><JapaneseText>{scene.title.ja}</JapaneseText></h3>
        <Phrase value={scene.setting} {...languages} />
        <div className="scene-goal">
          <b>练习目标</b>
          <Phrase value={turn.goal} {...languages} />
        </div>
      </div>
      <div className="scene-chat">
        <div aria-live="polite" aria-atomic="true">
          {index > 0 && (
            <div className="scene-recap">
              <b>上一轮参考回应</b>
              <Phrase value={scene.turns[index - 1].reply} {...languages} />
            </div>
          )}
          <div className="partner">
            <b>对方</b>
            <Phrase value={turn.partner} {...languages} />
          </div>
          {revealed ? (
            <>
              <div className="reply">
                <b>参考回应</b>
                <Phrase value={turn.reply} {...languages} />
              </div>
              <div className="scene-tip">
                <b>接话提示</b>
                <Phrase value={turn.tip} {...languages} />
              </div>
            </>
          ) : <p className="scene-prompt">轮到你了，先开口接一句。</p>}
        </div>
        <div className="scene-actions">
          <button className="chip" aria-expanded={revealed} onClick={() => setRevealed(v => !v)}>
            {revealed ? '收起参考' : '查看参考回应'}
          </button>
          <button className="chip" onClick={advance}>{last ? '再练一次' : '下一轮 →'}</button>
          {last && onNext && <button className="chip" onClick={onNext}>下个场景 →</button>}
        </div>
      </div>
    </div>
  )
}

export default function ScenePractice({ scenes, selectedId, onSelect, showZh, showEn }) {
  const scene = scenes.find(s => s.id === selectedId) || scenes[0]
  const groupScenes = scenes.filter(s => s.group === scene.group)
  const next = scenes[(scenes.indexOf(scene) + 1) % scenes.length]

  return (
    <section className="section conversations" id="sec-conversation">
      <h2 className="section-title">
        情境对话
        <span className="section-count">{scenes.length} 个场景</span>
      </h2>
      <div className="scene-picker">
        <div className="chips" role="group" aria-label="场景分类">
          {Object.entries(SCENE_GROUPS).map(([key, label]) => {
            const first = scenes.find(s => s.group === key)
            return first && (
              <button
                key={key}
                className="scene-group"
                aria-pressed={key === scene.group}
                onClick={() => { if (key !== scene.group) onSelect(first.id) }}
              >
                {label}
              </button>
            )
          })}
        </div>
        <select value={scene.id} aria-label="选择练习场景" onChange={e => onSelect(e.target.value)}>
          {groupScenes.map((s, i) => (
            <option key={s.id} value={s.id}>
              {i + 1}. {showZh ? s.title.zh : showEn ? s.title.en : s.title.ja}
            </option>
          ))}
        </select>
      </div>
      <Dialogue
        key={scene.id}
        scene={scene}
        languages={{ showZh, showEn }}
        onNext={scenes.length > 1 ? () => onSelect(next.id) : null}
      />
    </section>
  )
}
