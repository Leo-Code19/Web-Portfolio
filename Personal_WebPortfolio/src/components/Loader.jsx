import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/portfolio.js'
import DotField from './DotField.jsx'

// Intro: a short "boot sequence" that counts to 100 while the portrait and fonts load,
// then wipes upward to reveal the site. Shown once per browser session (index.html decides).
const LINES = [
  { at: 8, text: 'POST — power-on self test' },
  { at: 30, text: 'mounting /hardware' },
  { at: 55, text: 'compiling /software' },
  { at: 80, text: 'flashing portfolio' },
]
const MIN_MS = 1700
const MAX_MS = 4500
const EXIT_MS = 950

function whenReady() {
  const jobs = []
  if (profile.portrait) {
    const img = new Image()
    img.src = profile.portrait
    jobs.push(img.decode ? img.decode().catch(() => {}) : Promise.resolve())
  }
  if (document.fonts?.ready) jobs.push(document.fonts.ready)
  return Promise.all(jobs)
}

export default function Loader({ onReveal, onDone }) {
  const [pct, setPct] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const shown = useRef(0)
  const cb = useRef({ onReveal, onDone })
  cb.current = { onReveal, onDone }

  useEffect(() => {
    let ready = false
    let raf = 0
    let timers = []
    const t0 = performance.now()
    whenReady().then(() => (ready = true))

    const tick = (now) => {
      const elapsed = now - t0
      // Creep toward 90% on time alone; the last stretch waits for the assets (or the timeout).
      const timeTarget = Math.min(90, (elapsed / MIN_MS) * 90)
      const done = (ready && elapsed >= MIN_MS) || elapsed >= MAX_MS
      const target = done ? 100 : timeTarget
      shown.current += (target - shown.current) * (done ? 0.12 : 0.08)
      if (done && 100 - shown.current < 0.6) shown.current = 100
      setPct(Math.floor(shown.current))
      if (shown.current >= 100) {
        timers.push(
          setTimeout(() => {
            setLeaving(true)
            cb.current.onReveal?.()
            timers.push(
              setTimeout(() => {
                try {
                  sessionStorage.setItem('intro-seen', '1')
                } catch {
                  /* private mode — the intro will just play again next time */
                }
                cb.current.onDone?.()
              }, EXIT_MS)
            )
          }, 260)
        )
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      timers.forEach(clearTimeout)
    }
  }, [])

  return (
    <div className={`loader${leaving ? ' loader--out' : ''}`} role="status" aria-live="polite" aria-label="Loading">
      <DotField className="dotfield--loader" />
      <div className="loader-inner">
        <div className="loader-top">
          <span className="label">
            {profile.initials} / computer engineering
          </span>
          <span className="label">portfolio · v{new Date().getFullYear()}</span>
        </div>

        <div className="loader-mid">
          <p className="loader-name">{profile.name}</p>
          <ul className="loader-log">
            {LINES.map((l) =>
              pct >= l.at ? (
                <li key={l.text}>
                  <span className="loader-caret">&gt;</span> {l.text}
                  <span className="loader-leader" aria-hidden="true" />
                  <span className={pct >= l.at + 18 || pct === 100 ? 'loader-ok' : 'loader-wait'}>
                    {pct >= l.at + 18 || pct === 100 ? 'ok' : '··'}
                  </span>
                </li>
              ) : null
            )}
          </ul>
        </div>

        <div className="loader-bottom">
          <span className="loader-count" aria-hidden="true">
            {String(pct).padStart(3, '0')}
          </span>
          <div className="loader-bar" aria-hidden="true">
            <span style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>
    </div>
  )
}
