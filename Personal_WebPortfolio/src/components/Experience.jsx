import { experience } from '../data/portfolio.js'
import Section from './Section.jsx'

export default function Experience({ index }) {
  return (
    <Section id="experience" index={index} title="experience">
      <ol className="timeline">
        {experience.map((job, i) => (
          <li key={i} className="timeline-item">
            <p className="label timeline-date">
              {job.start} — {job.end}
            </p>
            <div>
              <h3 className="timeline-role">{job.role}</h3>
              <p className="timeline-org">
                {job.org}
                {job.location && <span> · {job.location}</span>}
              </p>
              {job.points?.length > 0 && (
                <ul className="timeline-points">
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
