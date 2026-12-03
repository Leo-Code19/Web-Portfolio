import { useCallback, useEffect, useRef, useState } from 'react'
import { education, certifications } from '../data/portfolio.js'
import Icon from './Icon.jsx'
import Section from './Section.jsx'

// Placeholder for a certificate without an image: a halftone sheet with a seal.
function CertPlaceholder() {
  return (
    <div className="cert-placeholder" aria-hidden="true">
      <svg className="cert-seal" viewBox="0 0 64 64">
        <circle cx="32" cy="26" r="17" />
        <circle cx="32" cy="26" r="11.5" />
        <path d="M22 39 17 56l8-4 4 7 3-16M42 39l5 17-8-4-4 7-3-16" />
        <path d="m27 26 3.5 3.5L37.5 22" />
      </svg>
      <span className="cert-placeholder-lines">
        <i />
        <i />
        <i />
      </span>
    </div>
  )
}

function CertThumb({ cert, onView }) {
  if (!cert.image) {
    return (
      <div className="cert-thumb">
        <CertPlaceholder />
      </div>
    )
  }
  return (
    <button type="button" className="cert-thumb cert-thumb--btn" data-cursor="view" onClick={() => onView(cert)}>
      <img src={cert.image} alt={`${cert.title} certificate`} loading="lazy" />
      <span className="cert-zoom" aria-hidden="true">
        <Icon name="image" size={14} />
      </span>
    </button>
  )
}

function CertModal({ cert, onClose }) {
  const closeRef = useRef(null)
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

  return (
    <div className="modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal modal--wide" role="dialog" aria-modal="true" aria-labelledby="cert-title">
        <div className="modal-head">
          <span className="label">
            {cert.issuer} · {cert.year}
          </span>
          <button ref={closeRef} type="button" className="icon-btn icon-btn--sm" aria-label="Close" onClick={onClose}>
            <Icon name="close" size={16} />
          </button>
        </div>
        <h3 id="cert-title" className="modal-title">
          {cert.title}
        </h3>
        <img className="modal-image" src={cert.image} alt={`${cert.title} certificate`} />
        {cert.href && (
          <div className="modal-foot">
            <a className="link-arrow" href={cert.href} target="_blank" rel="noreferrer">
              Verify <Icon name="arrowUpRight" size={12} />
            </a>
          </div>
        )}
      </div>
    </div>
  )
}

export default function Education({ index }) {
  const [viewing, setViewing] = useState(null)
  const close = useCallback(() => setViewing(null), [])

  return (
    <Section id="education" index={index} title="education">
      <ul className="edu-list">
        {education.map((e) => (
          <li key={e.degree + e.school} className="card card--md edu-card" data-tilt="3">
            <div className="project-meta">
              <span className="label">{e.school}</span>
              <span className="label">{e.period}</span>
            </div>
            <h3 className="edu-degree">{e.degree}</h3>
            {e.note && <p className="edu-note">{e.note}</p>}
          </li>
        ))}
      </ul>

      {certifications.length > 0 && (
        <>
          <p className="label sub-label">Certifications</p>
          <ul className="cert-grid">
            {certifications.map((c, i) => (
              <li key={i} className="card card--md cert-card" data-tilt="8">
                <CertThumb cert={c} onView={setViewing} />
                <div className="cert-body">
                  <span className="label">
                    {c.issuer} · {c.year}
                  </span>
                  <h3 className="cert-title">
                    {c.href ? (
                      <a href={c.href} target="_blank" rel="noreferrer">
                        {c.title} <Icon name="arrowUpRight" size={12} />
                      </a>
                    ) : (
                      c.title
                    )}
                  </h3>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      {viewing && <CertModal cert={viewing} onClose={close} />}
    </Section>
  )
}
