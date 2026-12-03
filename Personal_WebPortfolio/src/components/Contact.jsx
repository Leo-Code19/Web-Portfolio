import { profile } from '../data/portfolio.js'
import DotField from './DotField.jsx'
import Icon from './Icon.jsx'
import Section from './Section.jsx'

export default function Contact({ index }) {
  return (
    <Section id="contact" index={index} title="contact">
      <div className="card contact-card" data-tilt="3">
        <DotField className="dotfield--contact" />
        <div className="contact-inner">
          <p className="contact-title">let’s build something.</p>
          <p className="contact-text">
            Software, firmware or a board that needs bringing up — I’m happy to talk about roles, projects and
            collaborations.
          </p>
          <div className="actions">
            <a className="btn" href={`mailto:${profile.email}`}>
              <Icon name="mail" size={14} />
              {profile.email}
            </a>
            {profile.socials.map((s) => (
              <a key={s.label} className="link-arrow" href={s.href} target="_blank" rel="noreferrer">
                {s.label} <Icon name="arrowUpRight" size={14} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
