import Section from './Section'
import Reveal from './Reveal'
import { skills } from '../data'

export default function Skills() {
  return (
    <Section id="competencias" eyebrow="O que sei fazer" title="Competências" className="section-alt">
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <Reveal as="div" className="skill-pill" key={skill} delay={index * 60}>
            {skill}
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
