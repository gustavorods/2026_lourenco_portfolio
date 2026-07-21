import Section from './Section'
import Reveal from './Reveal'
import { experiences } from '../data'

export default function Experience() {
  return (
    <Section id="experiencia" eyebrow="Onde já atuei" title="Experiência Profissional">
      <div className="experience-list">
        {experiences.map((exp, index) => (
          <Reveal as="div" className="experience-item" key={exp.role} delay={index * 100}>
            <h3>{exp.role}</h3>
            <p className="experience-place">{exp.place}</p>
            <p className="experience-desc">{exp.description}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
