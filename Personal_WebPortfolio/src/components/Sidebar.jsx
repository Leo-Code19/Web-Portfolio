import { profile } from '../data/portfolio.js'
import { Avatar, NavList, SocialList } from './Nav.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import Typewriter from './Typewriter.jsx'

// Fixed left sidebar, shown at ≥1024px.
export default function Sidebar({ sections, active, theme, onTheme }) {
  return (
    <aside className="sidebar">
      <a href="#top" className="brand reveal" style={{ '--d': '50ms' }}>
        <Avatar />
        <span className="brand-text">
          <span className="brand-name">{profile.name}</span>
          <Typewriter className="label" phrases={profile.roles?.length ? profile.roles : [profile.role]} />
        </span>
      </a>

      <nav className="sidebar-group reveal" style={{ '--d': '120ms' }} aria-label="Sections">
        <NavList sections={sections} active={active} />
      </nav>

      <div className="sidebar-group reveal" style={{ '--d': '190ms' }}>
        <p className="label sidebar-label">Theme</p>
        <ThemeToggle theme={theme} onChange={onTheme} />
      </div>

      <div className="sidebar-group reveal" style={{ '--d': '260ms' }}>
        <p className="label sidebar-label">Elsewhere</p>
        <SocialList />
      </div>

      {profile.location && (
        <p className="sidebar-foot label">
          {profile.location}
        </p>
      )}
    </aside>
  )
}
