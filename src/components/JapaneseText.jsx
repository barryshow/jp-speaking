import { splitJapanese } from '../data/readings.js'

export default function JapaneseText({ children }) {
  return (
    <span lang="ja" className="japanese-text">
      {splitJapanese(children).map((part, index) => typeof part === 'string' ? part : (
        <ruby key={index}>{part.kanji}<rt>{part.kana}</rt></ruby>
      ))}
    </span>
  )
}
