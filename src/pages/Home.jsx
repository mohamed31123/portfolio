import { Link } from 'react-router-dom'
import { profile, skills, certifications, languages, qualities } from '../data/profile'
import './Home.css'

export default function Home() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-left">
            <div className="hero-badge">
              <span className="pulse-dot" />
              {profile.available}
            </div>

            <h1 className="hero-name">
              Bonjour, je suis<br />
              <span className="name-accent">{profile.name}</span>
            </h1>

            <p className="hero-role">{profile.role}</p>
            <p className="hero-school">{profile.school}</p>

            <p className="hero-about">{profile.about}</p>

            <div className="hero-actions">
              <Link to="/projects" className="btn-primary">
                Voir mes projets →
              </Link>
              <a href={`mailto:${profile.email}`} className="btn-outline">
                Me contacter
              </a>
            </div>

            <div className="hero-contacts">
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-link">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
                </svg>
                LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="contact-link">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                </svg>
                GitHub
              </a>
              <a href={`tel:${profile.phone.replace(/\s/g,'')}`} className="contact-link">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.9 12c-.69-2.54-.9-5.18-.55-7.85A2 2 0 0 1 6.2 2h3a2 2 0 0 1 2 1.72c.26 1.9.76 3.74 1.48 5.47a2 2 0 0 1-.45 2.11L11 12a16 16 0 0 0 6 6l.72-.22a2 2 0 0 1 2.11-.45 13.1 13.1 0 0 0 5.47 1.48A2 2 0 0 1 22 16.92z"/>
                </svg>
                {profile.phone}
              </a>
            </div>
          </div>

          <div className="hero-right">
            <div className="photo-container">
              <div className="photo-glow" />
              <img src={profile.photo} alt={profile.name} className="hero-photo" />
              <div className="photo-badge">Full Stack Dev</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section className="section skills-section">
        <div className="container">
          <div className="section-header">
            <span className="section-num">01</span>
            <h2 className="section-title">Compétences techniques</h2>
            <div className="section-line" />
          </div>

          <div className="skills-grid">
            {skills.map(s => (
              <div key={s.category} className="card skill-card">
                <h3 className="skill-cat">{s.category}</h3>
                <div className="skill-tags">
                  {s.items.map(item => (
                    <span key={item} className="tag blue">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CERTIFICATIONS ── */}
      <section className="section certs-section">
        <div className="container">
          <div className="section-header">
            <span className="section-num">02</span>
            <h2 className="section-title">Certifications</h2>
            <div className="section-line" />
          </div>

          <div className="certs-grid">
            {certifications.map(c => (
              <div key={c.title} className="card cert-card">
                <div className="cert-icon">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="8" r="6"/>
                    <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
                  </svg>
                </div>
                <div className="cert-body">
                  <h3 className="cert-title">{c.title}</h3>
                  <p className="cert-meta">{c.issuer} · {c.date}</p>
                  <div className="cert-skills">
                    {c.skills.map(s => (
                      <span key={s} className="tag">{s}</span>
                    ))}
                  </div>
                  {c.url && (
                    <a href={c.url} target="_blank" rel="noreferrer" className="cert-link">
                      Voir le certificat →
                    </a>
                  )}
                </div>
                <span className="tag gold">Vérifié {c.date}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LANGUAGES & QUALITIES ── */}
      <section className="section lang-section">
        <div className="container">
          <div className="section-header">
            <span className="section-num">03</span>
            <h2 className="section-title">Langues & qualités</h2>
            <div className="section-line" />
          </div>

          <div className="lang-grid">
            <div className="card lang-card">
              <h3 className="lang-card-title">Langues</h3>
              <div className="lang-list">
                {languages.map(l => (
                  <div key={l.name} className="lang-row">
                    <span className="lang-name">{l.name}</span>
                    <span className={`tag ${l.type === 'native' ? 'green' : ''}`}>{l.level}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card qualities-card">
              <h3 className="lang-card-title">Soft skills</h3>
              <div className="qualities-list">
                {qualities.map(q => (
                  <div key={q} className="quality-item">
                    <span className="quality-dot" />
                    {q}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-box">
            <h2 className="cta-title">Prêt à collaborer ?</h2>
            <p className="cta-sub">
              Je suis disponible pour un stage PFE dès le 10 avril 2026.
              N'hésitez pas à me contacter pour discuter de votre projet.
            </p>
            <div className="cta-actions">
              <a href={`mailto:${profile.email}`} className="btn-primary">
                Envoyer un email
              </a>
              <Link to="/projects" className="btn-outline">
                Voir mes projets
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
