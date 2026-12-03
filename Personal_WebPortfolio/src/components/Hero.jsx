import { profile, softwareProjects, hardwareProjects, stack } from '../data/portfolio.js'
import { useEffect, useRef } from 'react'
import { trackPointer } from '../lib/depth.js'
import { createLanyard } from '../lib/lanyard.js'
import DotField from './DotField.jsx'
import Icon from './Icon.jsx'
import ResumeButton from './ResumePicker.jsx'

// Delay for the staggered entrance: 50ms, +70ms each, capped at 330ms.
const d = (i) => ({ '--d': `${Math.min(50 + i * 70, 330)}ms` })

// Decorative barcode, derived from the name so it's stable between visits.
function Barcode({ seed }) {
  const bars = []
  let x = 0
  let h = 0
  for (const ch of seed.repeat(3)) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  for (let i = 0; i < 42; i++) {
    h = (h * 1103515245 + 12345) >>> 0
    const bw = 1 + ((h >>> 8) % 3)
    bars.push(<rect key={i} x={x} y="0" width={bw} height="22" />)
    x += bw + 1 + ((h >>> 4) % 2)
  }
  return (
    <svg className="id-barcode" viewBox={`0 0 ${x} 22`} preserveAspectRatio="none" aria-hidden="true">
      {bars}
    </svg>
  )
}

function Portrait({ booted }) {
  const id = profile.idCard
  const photo = booted && (
    <morning-shades src={profile.portrait} alt={`Portrait of ${profile.name}`}></morning-shades>
  )

  // Plain framed portrait (idCard: null in portfolio.js)
  if (!id) {
    return (
      <div className="portrait-3d" data-tilt="12">
        <div className="portrait-frame portrait-frame--solo">
          {photo}
          <span className="portrait-glare" aria-hidden="true" />
        </div>
      </div>
    )
  }

  return <Badge id={id} photo={photo} booted={booted} />
}

function Badge({ id, photo, booted }) {
  const ref = useRef(null)
  const lanyard = useRef(null)

  useEffect(() => {
    const l = createLanyard(ref.current)
    lanyard.current = l
    return () => l.destroy()
  }, [])
  useEffect(() => {
    if (booted) lanyard.current?.drop()
  }, [booted])

  const print = `${id.lanyard || id.org}  ·  `.repeat(40)
  const year = new Date().getFullYear()

  return (
    <div className="badge" ref={ref}>
      {/* The lanyard: two straps from above the page meeting at the clip (drawn by lanyard.js) */}
      <svg className="lanyard" aria-hidden="true">
        {[-1, 1].map((side) => (
          <g key={side}>
            <path id={`lanyard-${side < 0 ? 'l' : 'r'}`} className="lanyard-strap" data-side={side} />
            <path className="lanyard-strap lanyard-strap--inner" data-side={side} />
            <text className="lanyard-text" dominantBaseline="central">
              <textPath href={`#lanyard-${side < 0 ? 'l' : 'r'}`} startOffset={side < 0 ? 0 : 22}>
                {print}
              </textPath>
            </text>
          </g>
        ))}
      </svg>

      <div className="badge-swing" data-cursor="drag">
        <div className="portrait-3d" data-tilt="8">
          <article className="id-card" aria-label={`${id.org} ID — ${profile.name}`}>
            <span className="id-slot" aria-hidden="true" />
            <header className="id-head">
              <span className="id-org">{id.org}</span>
              <span className="id-type">{id.type}</span>
            </header>
            {id.orgFull && <p className="id-org-full">{id.orgFull}</p>}
            <div className="portrait-frame">
              {photo}
              <span className="portrait-glare" aria-hidden="true" />
            </div>
            <p className="id-name">{profile.name}</p>
            <p className="id-role">{profile.title}</p>
            <dl className="id-meta">
              {id.school && (
                <div>
                  <dt>School</dt>
                  <dd>{id.school}</dd>
                </div>
              )}
              {id.batch && (
                <div>
                  <dt>Batch</dt>
                  <dd>{id.batch}</dd>
                </div>
              )}
            </dl>
            <footer className="id-foot">
              <Barcode seed={profile.name} />
              <span className="id-serial">
                {profile.initials} · {year}
              </span>
            </footer>
          </article>
        </div>
        <span className="badge-clip" aria-hidden="true">
          <i className="badge-ring" />
          <i className="badge-tongue" />
        </span>
      </div>
    </div>
  )
}

export default function Hero({ booted = true }) {
  const toolCount = stack.reduce((n, g) => n + g.items.length, 0)
  const stats = [
    { value: softwareProjects.length, label: 'Software projects' },
    { value: hardwareProjects.length, label: 'Hardware builds' },
    { value: toolCount, label: 'Tools & technologies' },
  ]

  const heroRef = useRef(null)
  useEffect(() => trackPointer(heroRef.current), [])

  return (
    <header className="hero" ref={heroRef}>
      <div className="hero-grid">
        <div className="hero-inner">
          {profile.status && (
            <p className="status-chip reveal" style={d(0)}>
              <span className="status-dot" aria-hidden="true" />
              {profile.status}
            </p>
          )}
          <p className="label reveal" style={d(1)}>
            {profile.role} · {profile.location}
          </p>
          <h1 className="page-title page-title--3d reveal" style={d(2)}>
            {profile.name}
          </h1>
          <p className="hero-role reveal" style={d(3)}>
            {profile.title}
          </p>
          <p className="lede reveal" style={d(4)}>
            {profile.headline}
          </p>
          <div className="actions reveal" style={d(5)}>
            <ResumeButton />
            <a className="link-arrow" href="#software">
              See my work <Icon name="arrowUpRight" size={14} />
            </a>
            <a className="link-arrow" href={`mailto:${profile.email}`}>
              Email me <Icon name="arrowUpRight" size={14} />
            </a>
          </div>
        </div>

        {profile.portrait && (
          <div className="portrait reveal" style={d(2)}>
            {/* The 3D dot wave sits behind the badge, centred on it */}
            <DotField className="dotfield--hero" horizon={0.3} />
            {/* The portrait is an ID badge hanging from a lanyard (drag it!). Physics in
                src/lib/lanyard.js, 3D tilt in src/lib/depth.js. <morning-shades> comes from
                src/lib/morning-shades.js: sunglasses on in light mode, off in dark mode.
                It mounts once the intro loader finishes so the sunglasses drop is visible. */}
            <Portrait booted={booted} />
          </div>
        )}
      </div>

      <dl className="stats reveal" style={d(5)}>
        {stats.map((s) => (
          <div key={s.label} className="stat" data-tilt="10">
            <dt className="label">{s.label}</dt>
            <dd className="stat-value">{String(s.value).padStart(2, '0')}</dd>
          </div>
        ))}
      </dl>
    </header>
  )
}
