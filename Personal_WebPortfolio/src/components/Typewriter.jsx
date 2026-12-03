import { useEffect, useState } from 'react'

// Types each phrase, holds it, erases it, then moves to the next — forever.
// Only erases back to the part the next phrase shares, so "Hardware Developer" →
// "Hardware & Software Developer" would keep "Hardware ". Screen readers get the full list once.
const TYPE_MS = 75
const ERASE_MS = 38
const HOLD_MS = 1700
const GAP_MS = 350

const shared = (a, b) => {
  let i = 0
  while (i < a.length && i < b.length && a[i] === b[i]) i++
  return i
}

export default function Typewriter({ phrases, className = '' }) {
  const list = phrases.filter(Boolean)
  const [text, setText] = useState(list[0] || '')
  const [still] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    if (still || list.length < 2) return
    let i = 0
    let shown = list[0]
    let timer
    const wait = (ms, fn) => (timer = setTimeout(fn, ms))

    const erase = () => {
      const next = list[(i + 1) % list.length]
      const keep = shared(shown, next)
      if (shown.length > keep) {
        shown = shown.slice(0, -1)
        setText(shown)
        wait(ERASE_MS, erase)
      } else {
        i = (i + 1) % list.length
        wait(GAP_MS, type)
      }
    }
    const type = () => {
      const target = list[i]
      if (shown.length < target.length) {
        shown = target.slice(0, shown.length + 1)
        setText(shown)
        wait(TYPE_MS + Math.random() * 45, type)
      } else {
        wait(HOLD_MS, erase)
      }
    }

    // Start from empty so the first phrase is typed in too.
    shown = ''
    setText('')
    wait(600, type)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [still, list.join('|')])

  return (
    <span className={`typewriter ${className}`}>
      <span className="sr-only">{list.join(', ')}</span>
      <span aria-hidden="true">
        {text}
        <span className="typewriter-caret" />
      </span>
    </span>
  )
}
