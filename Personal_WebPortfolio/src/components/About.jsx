import { about } from '../data/portfolio.js'
import Icon from './Icon.jsx'
import Section from './Section.jsx'

export default function About({ index }) {
  return (
    <Section id="about" index={index} title="about">
      <div className="prose">
        {about.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <ul className="focus-grid">
        {about.focus.map((f) => (
          <li key={f.title} className="card card--md focus-card" data-tilt="9">
            <span className="icon-box">
              <Icon name={f.icon} size={16} />
            </span>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
