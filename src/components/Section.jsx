import Reveal from './Reveal'

export default function Section({ id, eyebrow, title, children, className = '' }) {
  return (
    <section id={id} className={`section ${className}`}>
      <div className="section-inner">
        <Reveal className="section-head">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2>{title}</h2>
        </Reveal>
        {children}
      </div>
    </section>
  )
}
