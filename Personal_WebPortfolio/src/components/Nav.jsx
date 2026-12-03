import { profile } from '../data/portfolio.js'

export function Avatar({ size = 40 }) {
  return (
    <span className="avatar" style={{ width: size, height: size }} aria-hidden="true">
      {profile.avatar ? <img src={profile.avatar} alt="" /> : profile.initials}
    </span>
  )
}

export function NavList({ sections, active, onNavigate, large = false }) {
  return (
    <ul className={`nav-list${large ? ' nav-list--large' : ''}`}>
      {sections.map((s, i) => (
        <li key={s.id}>
          <a
            href={`#${s.id}`}
            className={`nav-link${active === s.id ? ' active' : ''}`}
            aria-current={active === s.id ? 'location' : undefined}
            onClick={onNavigate}
          >
            <span className="nav-arrow" aria-hidden="true">→</span>
            <span className="nav-num">{String(i + 1).padStart(2, '0')}</span>
            <span>{s.label}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export function SocialList() {
  return (
    <ul className="social-list">
      {profile.socials.map((s) => (
        <li key={s.label}>
          <a href={s.href} target="_blank" rel="noreferrer" className="social-link">
            {s.label} <span aria-hidden="true">↗</span>
          </a>
        </li>
      ))}
      <li>
        <a href={`mailto:${profile.email}`} className="social-link">
          Email
        </a>
      </li>
    </ul>
  )
}
