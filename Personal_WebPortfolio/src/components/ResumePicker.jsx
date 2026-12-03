import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { profile } from '../data/portfolio.js'
import Icon from './Icon.jsx'

// Résumé picker: choose a version (software / embedded / electronics), preview it,
// open it in a new tab or download it. Versions come from profile.resumes in portfolio.js.

// Is the PDF actually there? (Dev servers answer unknown paths with index.html, so check the type.)
const available = new Map()
function checkPdf(url) {
  if (!available.has(url)) {
    available.set(
      url,
      fetch(url, { method: 'HEAD' })
        .then((r) => r.ok && (r.headers.get('content-type') || '').includes('pdf'))
        .catch(() => false)
    )
  }
  return available.get(url)
}

const fileName = (r) => `${profile.name.replace(/\s+/g, '-')}-Resume-${r.label.replace(/\s+/g, '-')}.pdf`

export function ResumeModal({ onClose }) {
  const list = profile.resumes || []
  const [active, setActive] = useState(list[0]?.id)
  const [status, setStatus] = useState({}) // id → true | false
  const closeRef = useRef(null)
  const current = list.find((r) => r.id === active) || list[0]

  useEffect(() => {
    const previous = document.activeElement
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      previous?.focus?.()
    }
  }, [onClose])

  useEffect(() => {
    let alive = true
    list.forEach((r) =>
      checkPdf(r.file).then((ok) => alive && setStatus((s) => ({ ...s, [r.id]: ok })))
    )
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const ready = current && status[current.id] === true
  const missing = current && status[current.id] === false

  return (
    <div className="modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal resume-modal" role="dialog" aria-modal="true" aria-labelledby="resume-title">
        <div className="modal-head">
          <span className="label">Résumé · {list.length} versions</span>
          <button ref={closeRef} type="button" className="icon-btn icon-btn--sm" aria-label="Close" onClick={onClose}>
            <Icon name="close" size={16} />
          </button>
        </div>
        <h3 id="resume-title" className="modal-title">
          Pick the résumé that fits the role
        </h3>

        <div className="resume-layout">
          <div className="resume-side">
            <ul className="resume-options" aria-label="Résumé versions">
              {list.map((r, i) => (
                <li key={r.id}>
                  <button
                    type="button"
                    className="resume-option"
                    aria-pressed={r.id === current.id}
                    onClick={() => setActive(r.id)}
                  >
                    <span className="icon-box">
                      <Icon name={r.icon || 'code'} size={16} />
                    </span>
                    <span className="resume-option-text">
                      <span className="resume-option-label">
                        <span className="resume-option-num">{String(i + 1).padStart(2, '0')}</span> {r.label}
                      </span>
                      <span className="resume-option-focus">{r.focus}</span>
                    </span>
                    {status[r.id] === false && <span className="tag">soon</span>}
                  </button>
                </li>
              ))}
            </ul>

            <div className="resume-actions">
              {ready ? (
                <>
                  <a className="btn" href={current.file} download={fileName(current)}>
                    <Icon name="download" size={14} />
                    Download {current.label}
                  </a>
                  <a className="link-arrow" href={current.file} target="_blank" rel="noreferrer">
                    View <Icon name="arrowUpRight" size={14} />
                  </a>
                </>
              ) : (
                <p className="resume-note">
                  {missing ? `The ${current.label.toLowerCase()} version isn’t uploaded yet.` : 'Checking…'}
                </p>
              )}
            </div>
          </div>

          {/* Live preview (hidden on phones, where browsers don't render PDFs inline well) */}
          <div className="resume-preview">
            {ready ? (
              <iframe key={current.id} title={`${current.label} résumé preview`} src={`${current.file}#view=FitH&navpanes=0`} />
            ) : (
              <div className="resume-empty">
                <Icon name="download" size={22} strokeWidth={1.25} />
                <span className="label">{missing ? 'Not uploaded yet' : 'Loading preview'}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// The hero button: opens the picker, or links straight to a single résumé.
export default function ResumeButton() {
  const [open, setOpen] = useState(false)
  const close = useRef(() => setOpen(false)).current

  if (profile.resumes?.length) {
    return (
      <>
        <button type="button" className="btn" onClick={() => setOpen(true)} aria-haspopup="dialog">
          <Icon name="download" size={14} />
          Résumé
        </button>
        {/* Portal to <body> so no transformed ancestor can trap the fixed overlay */}
        {open && createPortal(<ResumeModal onClose={close} />, document.body)}
      </>
    )
  }
  if (!profile.resume) return null
  return (
    <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">
      <Icon name="download" size={14} />
      Résumé
    </a>
  )
}
