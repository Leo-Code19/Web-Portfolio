import { useCallback, useEffect, useState } from 'react'
import { softwareProjects, hardwareProjects } from './data/portfolio.js'
import { useTheme } from './hooks/useTheme.js'
import { useActiveSection } from './hooks/useActiveSection.js'
import { initTilt, initScrollReveal } from './lib/depth.js'
import { initCursor } from './lib/cursor.js'
import Loader from './components/Loader.jsx'
import Sidebar from './components/Sidebar.jsx'
import MobileNav from './components/MobileNav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import TechStack from './components/TechStack.jsx'
import Projects, { ProjectModal } from './components/Projects.jsx'
import Experience from './components/Experience.jsx'
import Education from './components/Education.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

// Order here = order in the sidebar and the section numbers (01, 02 …).
const SECTIONS = [
  { id: 'about', label: 'about' },
  { id: 'stack', label: 'stack' },
  { id: 'software', label: 'software' },
  { id: 'hardware', label: 'hardware' },
  { id: 'experience', label: 'experience' },
  { id: 'education', label: 'education' },
  { id: 'contact', label: 'contact' },
]
const IDS = SECTIONS.map((s) => s.id)
const num = (id) => IDS.indexOf(id) + 1

export default function App() {
  const [theme, setTheme] = useTheme()
  const active = useActiveSection(IDS)
  const [open, setOpen] = useState(null) // { project, kind }

  // Intro loader: index.html adds <html class="is-loading"> on the first visit of a session.
  // `booted` flips when the loader starts wiping away — that releases the hero animations
  // and drops the ID badge onto its lanyard.
  const [loading, setLoading] = useState(() => document.documentElement.classList.contains('is-loading'))
  const [booted, setBooted] = useState(() => !loading)
  const reveal = useCallback(() => {
    document.documentElement.classList.remove('is-loading')
    window.scrollTo(0, 0)
    setBooted(true)
  }, [])
  const finish = useCallback(() => setLoading(false), [])

  // 3D layer: pointer tilt on every [data-tilt] element, and cards/rows that swing up on scroll.
  useEffect(() => initTilt(), [])
  useEffect(() => initCursor(), [])
  useEffect(
    () => initScrollReveal('.section-head, .section .card, .stack-row, .timeline-item'),
    []
  )

  const openProject = useCallback((project, kind) => setOpen({ project, kind }), [])
  const closeProject = useCallback(() => setOpen(null), [])

  return (
    <>
      {loading && <Loader onReveal={reveal} onDone={finish} />}
      <a href="#content" className="skip-link">
        Skip to content
      </a>
      <Sidebar sections={SECTIONS} active={active} theme={theme} onTheme={setTheme} />
      <MobileNav sections={SECTIONS} active={active} theme={theme} onTheme={setTheme} />

      <main id="content" className="main">
        <div id="top" className="container">
          <Hero booted={booted} />
          <About index={num('about')} />
          <TechStack index={num('stack')} />
          <Projects
            id="software"
            index={num('software')}
            title="software"
            kind="software"
            intro="Apps, tools and services — the code side of what I build."
            projects={softwareProjects}
            onOpen={openProject}
          />
          <Projects
            id="hardware"
            index={num('hardware')}
            title="hardware & electronics"
            kind="hardware"
            intro="Boards, circuits and embedded builds — designed, soldered and debugged on the bench."
            projects={hardwareProjects}
            onOpen={openProject}
          />
          <Experience index={num('experience')} />
          <Education index={num('education')} />
          <Contact index={num('contact')} />
          <Footer />
        </div>
      </main>

      {open && <ProjectModal project={open.project} kind={open.kind} onClose={closeProject} />}
    </>
  )
}
