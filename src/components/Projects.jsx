import Section from './Section'
import Reveal from './Reveal'
import { projects } from '../data'

export default function Projects() {
  return (
    <Section id="projetos" eyebrow="Projetos & Certificados" title="Destaques" className="section-alt">
      <div className="projects-list">
        {projects.map((project, index) => (
          <Reveal as="div" className="project-card" key={project.title} delay={index * 100}>
            <h3>{project.title}</h3>
            <p className="project-subtitle">{project.subtitle}</p>
            <p className="project-desc">{project.description}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
