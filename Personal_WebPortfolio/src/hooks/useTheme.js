import { useCallback, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'

// Theme: 'light' | 'dark' | 'system' (default). Persisted in localStorage.
const KEY = 'theme'
const darkQuery = () => window.matchMedia('(prefers-color-scheme: dark)')

function readStored() {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'light' || v === 'dark' || v === 'system' ? v : 'system'
  } catch {
    return 'system'
  }
}

function applyTheme(mode) {
  const dark = mode === 'dark' || (mode === 'system' && darkQuery().matches)
  const root = document.documentElement
  root.classList.toggle('dark', dark)
  // State the theme explicitly (not just "no dark class") so components that fall back to the
  // device setting — like <morning-shades> — follow the site's choice instead.
  root.dataset.theme = dark ? 'dark' : 'light'
}

export function useTheme() {
  const [mode, setMode] = useState(() => (typeof window === 'undefined' ? 'system' : readStored()))

  useEffect(() => {
    applyTheme(mode)
    try {
      localStorage.setItem(KEY, mode)
    } catch {
      /* storage unavailable — theme just won't persist */
    }
    if (mode !== 'system') return
    const q = darkQuery()
    const onChange = () => applyTheme('system')
    q.addEventListener('change', onChange)
    return () => q.removeEventListener('change', onChange)
  }, [mode])

  // Circular reveal from the click point when the browser supports View Transitions.
  const changeTheme = useCallback((next, event) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || reduce || !event || !event.clientX) {
      setMode(next)
      return
    }
    const x = event.clientX
    const y = event.clientY
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    const transition = document.startViewTransition(() => {
      flushSync(() => setMode(next))
      applyTheme(next)
    })
    transition.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 540, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', pseudoElement: '::view-transition-new(root)' }
        )
      })
      .catch(() => {})
  }, [])

  return [mode, changeTheme]
}
