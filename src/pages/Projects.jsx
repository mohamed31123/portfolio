import { projects } from '../data/profile'
import './Projects.css'

export default function Projects() {
  return (
    <section className="section projects-page">
      <div className="container">
        <div className="section-header">
          <span className="section-num">Projets</span>
          <h1 className="section-title">Mes réalisations</h1>
          <div className="section-line" />
        </div>

        <p className="projects-intro">
          Projets académiques développés dans le cadre de ma Licence en Informatique
          à la FST Guéliz. Chaque projet reflète une approche structurée et des technologies maîtrisées.
        </p>

        <div className="projects-list">
          {projects.map((p, i) => (
            <article key={p.title} className="card project-card">
              <div className="project-num">
                {String(i + 1).padStart(2, '0')}
              </div>

              <div className="project-body">
                <div className="project-header">
                  <div>
                    <h2 className="project-title">{p.title}</h2>
                    <p className="project-tech">{p.tech}</p>
                  </div>
                  <span className="project-period">{p.period}</span>
                </div>

                <p className="project-desc">{p.description}</p>

                <ul className="project-bullets">
                  {p.bullets.map(b => (
                    <li key={b}>
                      <span className="bullet-arrow">›</span>
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="project-footer">
                  <div className="project-tags">
                    {p.tags.map(t => (
                      <span key={t} className="tag blue">{t}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noreferrer" className="project-link">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                        </svg>
                        Code source
                      </a>
                    )}
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noreferrer" className="project-link">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                          <polyline points="15 3 21 3 21 9"/>
                          <line x1="10" y1="14" x2="21" y2="3"/>
                        </svg>
                        Démo live
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
