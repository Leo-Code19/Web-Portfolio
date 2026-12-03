// Numbered section header: "01 — about" with a hairline rule.
export default function Section({ id, index, title, intro, children }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="section-head">
        <span className="section-num">{String(index).padStart(2, '0')}</span>
        <span aria-hidden="true">—</span>
        <span>{title}</span>
      </h2>
      {intro && <p className="section-intro">{intro}</p>}
      {children}
    </section>
  )
}
