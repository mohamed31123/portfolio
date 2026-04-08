import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import { EMAILJS_CONFIG } from '../emailjs.config'
import { profile } from '../data/profile'
import './Contact.css'

export default function Contact() {
  const formRef = useRef(null)
  const [formData, setFormData] = useState({
    name: '', email: '', subject: '', message: '',
  })
  const [status, setStatus] = useState(null)
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = e =>
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('sending')
    setErrorMsg('')
    try {
      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        {
          from_name:  formData.name,
          from_email: formData.email,
          subject:    formData.subject,
          message:    formData.message,
          to_email:   profile.email,
        },
        EMAILJS_CONFIG.PUBLIC_KEY
      )
      setStatus('sent')
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
      setErrorMsg(
        err?.text ||
        'Erreur envoi. Vérifie tes clés dans src/emailjs.config.js'
      )
    }
  }

  const contacts = [
    {
      label: 'Email', value: profile.email, href: `mailto:${profile.email}`,
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
    },
    {
      label: 'Téléphone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g,'')}`,
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.9 12c-.69-2.54-.9-5.18-.55-7.85A2 2 0 0 1 6.2 2h3a2 2 0 0 1 2 1.72c.26 1.9.76 3.74 1.48 5.47a2 2 0 0 1-.45 2.11L11 12a16 16 0 0 0 6 6l.72-.22a2 2 0 0 1 2.11-.45 13.1 13.1 0 0 0 5.47 1.48A2 2 0 0 1 22 16.92z"/></svg>,
    },
    {
      label: 'LinkedIn', value: 'mohamed-eddinari', href: profile.linkedin,
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7H10v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>,
    },
    {
      label: 'GitHub', value: 'mohamed31123', href: profile.github,
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>,
    },
  ]

  return (
    <section className="section contact-page">
      <div className="container">
        <div className="section-header">
          <span className="section-num">Contact</span>
          <h1 className="section-title">Travaillons ensemble</h1>
          <div className="section-line" />
        </div>

        <div className="contact-grid">
          {/* Left */}
          <div className="contact-info">
            <p className="contact-intro">
              Je suis à la recherche d'un <strong>stage PFE</strong> en développement
              web à partir du <strong>10 avril 2026</strong>. N'hésitez pas à me
              contacter pour toute opportunité.
            </p>

            <div className="contact-cards">
              {contacts.map(c => (
                <a key={c.label} href={c.href}
                   target={c.href.startsWith('http') ? '_blank' : undefined}
                   rel="noreferrer" className="card contact-card">
                  <div className="contact-card-icon">{c.icon}</div>
                  <div>
                    <p className="contact-card-label">{c.label}</p>
                    <p className="contact-card-value">{c.value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="avail-banner">
              <span className="pulse-dot-sm" />
              <div>
                <p className="avail-title">Disponible pour un stage PFE</p>
                <p className="avail-date">Dès le 10/04/2026 · Marrakech &amp; remote</p>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className="card contact-form-card">
            <h2 className="form-title">Envoyer un message</h2>

            {status === 'sent' ? (
              <div className="form-success">
                <div className="success-icon">✓</div>
                <p className="success-title">Message envoyé !</p>
                <p className="success-sub">
                  Merci ! Je vous répondrai dans les plus brefs délais.
                </p>
                <button className="btn-primary" onClick={() => setStatus(null)}>
                  Nouveau message
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="contact-form" noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="name">Nom complet</label>
                    <input id="name" name="name" type="text" required
                      className="form-input" placeholder="Votre nom"
                      value={formData.name} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Email</label>
                    <input id="email" name="email" type="email" required
                      className="form-input" placeholder="votre@email.com"
                      value={formData.email} onChange={handleChange} />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="subject">Sujet</label>
                  <input id="subject" name="subject" type="text" required
                    className="form-input" placeholder="Proposition de stage..."
                    value={formData.subject} onChange={handleChange} />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">Message</label>
                  <textarea id="message" name="message" required rows={5}
                    className="form-input form-textarea"
                    placeholder="Décrivez votre projet ou opportunité..."
                    value={formData.message} onChange={handleChange} />
                </div>

                {status === 'error' && (
                  <div className="form-error">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/>
                      <line x1="12" y1="8" x2="12" y2="12"/>
                      <line x1="12" y1="16" x2="12.01" y2="16"/>
                    </svg>
                    {errorMsg}
                  </div>
                )}

                <button type="submit" className="btn-primary form-submit"
                  disabled={status === 'sending'}>
                  {status === 'sending'
                    ? <><span className="spinner" /> Envoi en cours...</>
                    : 'Envoyer le message →'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
