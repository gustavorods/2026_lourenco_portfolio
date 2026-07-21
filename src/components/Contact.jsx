import { profile } from '../data'
import Reveal from './Reveal'

export default function Contact() {
  return (
    <section id="contato" className="contact">
      <Reveal as="div" className="contact-inner">
        <h2>Vamos conversar?</h2>
        <p>
          Estou disponível para oportunidades de estágio e emprego. Entre em
          contato pelos canais abaixo.
        </p>
        <div className="contact-links">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={`https://wa.me/55${profile.phone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer">
            {profile.phone}
          </a>
          <span>{profile.location}</span>
        </div>
      </Reveal>
      <footer className="footer">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </section>
  )
}
