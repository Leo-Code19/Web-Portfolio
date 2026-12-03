import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/portfolio.js'
import Icon from './Icon.jsx'
import { Avatar, NavList, SocialList } from './Nav.jsx'
import ThemeToggle from './ThemeToggle.jsx'

// Sticky top bar + full-screen menu, shown below 1024px.
export default function MobileNav({ sections, active, theme, onTheme }) {
  const [open, setOpen] = useState(false)
  const menuBtn = useRef(null)
  const closeBtn = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    const btn = menuBtn.current
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      btn?.focus()
    }
  }, [open])

  return (
    <>
      <header className="topbar">
        <a href="#top" className="brand">
          <Avatar size={32} />
          <span className="brand-name">{profile.name}</span>
        </a>
        <button
          ref={menuBtn}
          type="button"
          className="icon-btn"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(true)}
        >
          <Icon name="menu" size={18} />
        </button>
      </header>

      {open && (
        <div id="mobile-menu" className="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mobile-menu-head">
            <span className="label">Menu</span>
            <button
              ref={closeBtn}
              type="button"
              className="icon-btn"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <Icon name="close" size={18} />
            </button>
          </div>
          <nav aria-label="Sections">
            <NavList sections={sections} active={active} onNavigate={() => setOpen(false)} large />
          </nav>
          <div className="mobile-menu-foot">
            <ThemeToggle theme={theme} onChange={onTheme} />
            <SocialList />
          </div>
        </div>
      )}
    </>
  )
}
