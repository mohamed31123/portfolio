import { education, skills, profile } from '../data/profile'
import './About.css'

export default function About() {
  return (
    <div className="about-page">

      {/* ── INTRO ── */}
      <section className="section about-intro-section">
        <div className="container">
          <div className="section-header">
            <span className="section-num">Parcours</span>
            <h1 className="section-title">À propos de moi</h1>
            <div className="section-line" />
          </div>

          <div className="about-grid">
            <div className="about-text-block">
              <p className="about-paragraph">{profile.about}</p>
              <p className="about-paragraph">
                Passionné par les nouvelles technologies, je consacre mon temps libre
                à l'auto-formation — que ce soit sur des certifications techniques,
                des projets personnels ou de la veille technologique. Mon objectif
                est de devenir un développeur full stack polyvalent et rigoureux.
              </p>
              <div className="about-meta">
                <div className="meta-item">
                  <span className="meta-label">Localisation</span>
                  <span className="meta-value">{profile.location}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Disponibilité</span>
                  <span className="meta-value" style={{ color: '#4ade80' }}>Dès le 10/04/2026</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Type de stage</span>
                  <span className="meta-value">PFE — Frontend / Backend / Full Stack</span>
                </div>
              </div>
            </div>

            <div className="about-photo-col">
              <div className="about-photo-wrap">
                <img src={profile.photo} alt={profile.name} className="about-photo" />
              </div>
              <div className="about-stat-cards">
                <div className="stat-card">
                  <span className="stat-num">3+</span>
                  <span className="stat-label">Projets réalisés</span>
                </div>
                <div className="stat-card">
                  <span className="stat-num">10+</span>
                  <span className="stat-label">Technologies</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── EDUCATION ── */}
      <section className="section edu-section">
        <div className="container">
          <div className="section-header">
            <span className="section-num">01</span>
            <h2 className="section-title">Formation</h2>
            <div className="section-line" />
          </div>

          <div className="timeline">
            {education.map((e, i) => (
              <div key={i} className={`timeline-item ${e.status === 'current' ? 'current' : ''}`}>
                <div className="timeline-dot" />
                <div className="card timeline-card">
                  <div className="timeline-header">
                    <div>
                      <h3 className="edu-degree">{e.degree}</h3>
                      <p className="edu-field">{e.field}</p>
                      <p className="edu-school">{e.school} · {e.location}</p>
                    </div>
                    <span className={`tag ${e.status === 'current' ? 'blue' : ''}`}>
                      {e.period}
                    </span>
                  </div>

                  {e.courses.length > 0 && (
                    <div className="edu-courses">
                      <p className="courses-label">Matières clés</p>
                      <div className="courses-tags">
                        {e.courses.map(c => (
                          <span key={c} className="tag">{c}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ALL SKILLS DETAIL ── */}
      <section className="section skills-detail-section">
        <div className="container">
          <div className="section-header">
            <span className="section-num">02</span>
            <h2 className="section-title">Compétences détaillées</h2>
            <div className="section-line" />
          </div>

          <div className="skills-detail-grid">
            {skills.map(s => (
              <div key={s.category} className="card skills-detail-card">
                <div className="skills-detail-icon">
                  {s.category === 'Langages' && '{ }'}
                  {s.category === 'Frameworks & Libs' && '⚙'}
                  {s.category === 'Bases de données' && '🗄'}
                  {s.category === 'Outils & DevOps' && '🔧'}
                  {s.category === 'Méthodes' && '📐'}
                </div>
                <h3 className="skills-detail-cat">{s.category}</h3>
                <div className="skills-detail-items">
                  {s.items.map(item => (
                    <div key={item} className="skill-item-row">
                      <span className="skill-item-dot" />
                      <span className="skill-item-name">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}
