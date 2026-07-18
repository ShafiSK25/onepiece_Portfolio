import { useState } from 'react'
import { pirateProfile } from '../data/resume'

export default function Contact() {
  const [copied, setCopied] = useState(null)

  const items = [
    { key: 'phone', icon: '📞', label: 'Den Den Mushi', value: pirateProfile.contact.phone, href: `tel:${pirateProfile.contact.phone}` },
    { key: 'email', icon: '✉️', label: 'Message in a Bottle', value: pirateProfile.contact.email, href: `mailto:${pirateProfile.contact.email}` },
    { key: 'linkedin', icon: '🔗', label: 'Marine Network', value: pirateProfile.contact.linkedin, href: `https://${pirateProfile.contact.linkedin}` },
  ]

  const copy = (item) => {
    navigator.clipboard?.writeText(item.value)
    setCopied(item.key)
    setTimeout(() => setCopied(null), 1800)
  }

  return (
    <section id="contact" className="section contact">
      <div className="section-header">
        <span className="section-tag">「 CH. 5 」</span>
        <h2 className="section-title">Send a Signal Flare</h2>
        <span className="section-divider" />
      </div>

      <div className="contact-card">
        <p className="contact-lead">
          Got a voyage in mind? Whether it's building crewmates, ship systems, or hunting a Devil Fruit of an idea —
          send a flare and we'll set sail.
        </p>

        <div className="contact-grid">
          {items.map((item) => (
            <div key={item.key} className="contact-item">
              <span className="contact-icon">{item.icon}</span>
              <p className="contact-label">{item.label}</p>
              <a className="contact-value" href={item.href} target="_blank" rel="noreferrer">
                {item.value}
              </a>
              <button className="contact-copy" onClick={() => copy(item)}>
                {copied === item.key ? '✓ Copied!' : 'Copy'}
              </button>
            </div>
          ))}
        </div>

        <a className="btn btn-primary btn-large" href={`mailto:${pirateProfile.contact.email}`}>
          ⚓ Begin the Voyage Together
        </a>
      </div>
    </section>
  )
}
