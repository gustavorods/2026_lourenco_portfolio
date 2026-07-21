import Section from './Section'
import Reveal from './Reveal'
import { education, courses } from '../data'

export default function Education() {
  return (
    <Section id="formacao" eyebrow="Trajetória acadêmica" title="Formação & Cursos">
      <div className="timeline">
        {education.map((item, index) => (
          <Reveal as="div" className="timeline-item" key={item.title} delay={index * 90}>
            <div className={`timeline-dot ${item.current ? 'timeline-dot-current' : ''}`} />
            <div className="timeline-content">
              <h3>{item.title}</h3>
              <p className="timeline-institution">{item.institution}</p>
              <p className="timeline-period">{item.period}</p>
              {item.current && <span className="badge">Em andamento</span>}
            </div>
          </Reveal>
        ))}
      </div>

      <h3 className="subheading">Cursos complementares</h3>
      <div className="cards-grid">
        {courses.map((course, index) => (
          <Reveal as="div" className="card" key={course.name} delay={index * 90}>
            <h4>{course.name}</h4>
            <p className="card-meta">{course.institution}</p>
            <p className="card-meta">{course.period}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
