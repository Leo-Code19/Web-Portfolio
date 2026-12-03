import { useEffect, useRef } from 'react'
import Icon from './Icon.jsx'
import Section from './Section.jsx'

function Thumb({ project, kind }) {
  return (
    <div className="thumb">
      {project.image ? (
        <img src={project.image} alt="" loading="lazy" />
      ) : (
        <div className="thumb-placeholder" aria-hidden="true">
          <Icon name={kind === 'hardware' ? 'cpu' : 'code'} size={28} strokeWidth={1.25} />
        </div>
      )}
    </div>
  )
}

function Specs({ specs }) {
  if (!specs?.length) return null
  return (
    <dl className="specs">
      {specs.map((s) => (
        <div key={s.k} className="spec">
          <dt>{s.k}</dt>
          <dd>{s.v}</dd>
        </div>
      ))}
    </dl>
  )
}

function Links({ links }) {
  if (!links?.length) return null
  return (
    <div className="project-links">
      {links.map((l) => (
        <a key={l.label} className="link-arrow" href={l.href} target="_blank" rel="noreferrer">
          {l.label} <Icon name="arrowUpRight" size={12} />
        </a>
      ))}
    </div>
  )
}

function ProjectCard({ project, kind, onOpen }) {
  return (
    <li className="card project-card" data-tilt="6" data-cursor="open">
      <Thumb project={project} kind={kind} />
      <div className="project-body">
        <div className="project-meta">
          <span className="label">{project.category}</span>
          <span className="label">{project.year}</span>
        </div>
        <h3 className="project-title">
          {/* The button covers the whole card (see .project-open::after) */}
          <button type="button" className="project-open" data-cursor="open" onClick={() => onOpen(project, kind)}>
            {project.title}
          </button>
        </h3>
        <p className="project-desc">{project.summary}</p>
        {kind === 'hardware' && <Specs specs={project.specs} />}
        <ul className="tags">
          {project.featured && <li className="tag tag--featured">Featured</li>}
          {project.tags.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>
        <div className="project-foot">
          <Links links={project.links} />
          <span className="project-more label" aria-hidden="true">
            Details <Icon name="arrowRight" size={12} />
          </span>
        </div>
      </div>
    </li>
  )
}

export default function Projects({ id, index, title, intro, kind, projects, onOpen }) {
  return (
    <Section id={id} index={index} title={title} intro={intro}>
      <ul className="project-grid">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} kind={kind} onOpen={onOpen} />
        ))}
      </ul>
    </Section>
  )
}

export function ProjectModal({ project, kind, onClose }) {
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
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-head">
          <span className="label">
            {kind === 'hardware' ? 'Hardware' : 'Software'} · {project.category} · {project.year}
          </span>
          <button ref={closeRef} type="button" className="icon-btn icon-btn--sm" aria-label="Close" onClick={onClose}>
            <Icon name="close" size={16} />
          </button>
        </div>
        <h3 id="modal-title" className="modal-title">
          {project.title}
        </h3>
        {project.image && <img className="modal-image" src={project.image} alt="" />}
        <p className="modal-text">{project.description}</p>
        {project.highlights?.length > 0 && (
          <>
            <p className="label modal-label">Highlights</p>
            <ul className="modal-list">
              {project.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </>
        )}
        {project.specs?.length > 0 && (
          <>
            <p className="label modal-label">Specs</p>
            <Specs specs={project.specs} />
          </>
        )}
        <p className="label modal-label">Built with</p>
        <ul className="tags">
          {project.tags.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>
        <div className="modal-foot">
          <Links links={project.links} />
        </div>
      </div>
    </div>
  )
}
