import { profile } from '../data'
import profilePhoto from '../assets/profile.png'

export default function Hero() {
  return (
    <section id="topo" className="hero">
      <div className="hero-inner">
        <img src={profilePhoto} alt={profile.name} className="avatar" />
        <p className="eyebrow">Portfólio Profissional</p>
        <h1>
          <span className="name-mask">
            <span className="name-text">{profile.name}</span>
          </span>
        </h1>
        <p className="role">{profile.role}</p>
        <p className="tagline">{profile.tagline}</p>

        <div className="hero-actions">
          <a className="btn btn-primary" href={`mailto:${profile.email}`}>
            Enviar e-mail
          </a>
          <a
            className="btn btn-secondary"
            href={`https://wa.me/55${profile.phone.replace(/\D/g, '')}`}
            target="_blank"
            rel="noreferrer"
          >
            Chamar no WhatsApp
          </a>
          <a
            className="btn btn-secondary"
            href="/curriculo-lourenco-costa.pdf"
            download
          >
            Baixar currículo
          </a>
        </div>

        <ul className="hero-meta">
          <li>📍 {profile.location}</li>
          <li>✉️ {profile.email}</li>
          <li>📞 {profile.phone}</li>
        </ul>
      </div>
    </section>
  )
}
