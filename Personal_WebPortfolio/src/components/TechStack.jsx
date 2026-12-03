import { stack, stackSymbols, stackLogos } from '../data/portfolio.js'
import Section from './Section.jsx'

// Each tool is drawn as a little DIP chip: pin-1 dot, a reference designator (U01, U02 …),
// a short symbol and its name. Every group is a row that scrolls like a conveyor —
// alternate rows run the other way, and hovering a row stops it so you can read it.
const CHIP_W = 128 // chip width + gap, px (keep in sync with .chip in global.css)
const MIN_CHIPS = 9 // repeat short groups so one pass is wider than the row
const SPEED = 34 // px per second

const symbolFor = (name) => {
  if (stackSymbols[name]) return stackSymbols[name]
  if (name.length <= 3) return name
  const caps = name.match(/[A-Z]/g) || []
  if (caps.length >= 2) return caps.slice(0, 2).join('')
  const w = name.replace(/[^A-Za-z0-9]/g, '')
  return w.charAt(0).toUpperCase() + w.charAt(1).toLowerCase()
}

function Chip({ name, n }) {
  const logo = stackLogos[name]
  return (
    <li className="chip">
      <span className="chip-top">
        <i className="chip-pin1" />
        <span className="chip-ref">U{String(n).padStart(2, '0')}</span>
      </span>
      {logo ? (
        <span className="chip-logo" style={{ '--logo': `url("${logo}")` }} />
      ) : (
        <span className="chip-sym">{symbolFor(name)}</span>
      )}
      <span className="chip-name">{name}</span>
    </li>
  )
}

export default function TechStack({ index }) {
  let n = 0
  const numbered = stack.map((g) => ({ ...g, items: g.items.map((name) => ({ name, n: ++n })) }))

  return (
    <Section id="stack" index={index} title="stack">
      <dl className="stack stack--chips">
        {numbered.map((g, row) => {
          const repeat = Math.max(1, Math.ceil(MIN_CHIPS / g.items.length))
          const pass = Array.from({ length: repeat }, () => g.items).flat()
          const duration = (pass.length * CHIP_W) / SPEED

          return (
            <div key={g.group} className="stack-row">
              <dt className="label">
                {g.group}
                <span className="stack-count">{String(g.items.length).padStart(2, '0')}</span>
              </dt>
              <dd className="marquee" data-dir={row % 2 ? 'rev' : undefined} style={{ '--dur': `${duration}s` }}>
                {/* Plain list for screen readers; the moving chips below are decoration */}
                <ul className="sr-only">
                  {g.items.map((it) => (
                    <li key={it.name}>{it.name}</li>
                  ))}
                </ul>
                <div className="marquee-track" aria-hidden="true">
                  {[0, 1].map((copy) => (
                    <ul key={copy} className={`chips${copy ? ' chips--clone' : ''}`}>
                      {pass.map((it, i) => (
                        <Chip key={i} name={it.name} n={it.n} />
                      ))}
                    </ul>
                  ))}
                </div>
                {/* Reduced motion: a still, wrapped set of chips instead */}
                <ul className="chips chips--static" aria-hidden="true">
                  {g.items.map((it) => (
                    <Chip key={it.name} name={it.name} n={it.n} />
                  ))}
                </ul>
              </dd>
            </div>
          )
        })}
      </dl>
    </Section>
  )
}
