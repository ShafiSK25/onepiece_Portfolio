import { useEffect, useState } from 'react'
import { pirateProfile } from '../data/resume'
import JollyRoger from './JollyRoger'

export default function Hero() {
  const [sailPos, setSailPos] = useState(0)

  useEffect(() => {
    const onScroll = () => setSailPos(window.scrollY * 0.3)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section id="top" className="hero">
      <div className="ocean">
        <div className="wave wave-1" style={{ transform: `translateX(${sailPos * 0.4}px)` }} />
        <div className="wave wave-2" style={{ transform: `translateX(${-sailPos * 0.5}px)` }} />
        <div className="wave wave-3" style={{ transform: `translateX(${sailPos * 0.25}px)` }} />
      </div>

      <div className="hero-content">
        <div className="hero-flag">
          <JollyRoger size={120} color="#f5e6c8" accent="#d4a017" />
        </div>

        <p className="hero-pre">「 SAIL TO THE GRAND LINE 」</p>
        <h1 className="hero-title">
          <span className="hero-name">{pirateProfile.name}</span>
        </h1>
        <p className="hero-epithet">{pirateProfile.epithet}</p>

        <div className="hero-roles">
          <span className="role-pill">⚓ Full Stack Developer</span>
          <span className="role-pill">🏴‍☠️ MERN Captain</span>
          <span className="role-pill">🌊 Codewright</span>
        </div>

        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">⚔️ View Bounty Board</a>
          <a href="#contact" className="btn btn-ghost">📜 Send a Den Den Mushi</a>
        </div>

        <div className="hero-contact-strip">
          <span>📍 {pirateProfile.origin}</span>
          <span>✉️ {pirateProfile.contact.email}</span>
          <span>📞 {pirateProfile.contact.phone}</span>
        </div>
      </div>

      <div className="compass" aria-hidden="true">
        <div className="compass-rose" />
      </div>
    </section>
  )
}
