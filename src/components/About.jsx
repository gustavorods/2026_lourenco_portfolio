import Section from './Section'
import Reveal from './Reveal'
import { objective, languages } from '../data'

export default function About() {
  return (
    <Section id="sobre" eyebrow="Sobre mim" title="Objetivo">
      <div className="about-grid">
        <Reveal as="p" className="objective-text">
          {objective}
        </Reveal>
        <Reveal className="languages-card" delay={100}>
          <h3>Idiomas</h3>
          <ul>
            {languages.map((lang) => (
              <li key={lang.name}>
                <span>{lang.name}</span>
                <strong>{lang.level}</strong>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
