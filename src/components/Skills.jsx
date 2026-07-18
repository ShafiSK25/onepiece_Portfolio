import { crewSkills } from '../data/resume'

const sections = [
  { key: 'combat', label: 'Languages of the Sea', icon: '⚔️', desc: 'Spoken across every island' },
  { key: 'df', label: 'Frontend Fruits', icon: '🍇', desc: 'What the crew can see' },
  { key: 'haki', label: 'Backend Haki', icon: '🔥', desc: 'Invisible but mighty' },
  { key: 'database', label: 'Treasure Vaults', icon: '🗺️', desc: 'Where the data is buried' },
  { key: 'nav', label: 'Navigation Tools', icon: '🧭', desc: 'How the ship is steered' },
  { key: 'doctrine', label: 'Pirate Doctrine', icon: '📜', desc: 'How we sail together' },
]

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="section-header">
        <span className="section-tag">「 CH. 2 」</span>
        <h2 className="section-title">Devil Fruits & Haki</h2>
        <span className="section-divider" />
      </div>

      <div className="skills-grid">
        {sections.map((s) => (
          <article key={s.key} className={`skill-card skill-${s.key}`}>
            <div className="skill-icon">{s.icon}</div>
            <h3 className="skill-title">{s.label}</h3>
            <p className="skill-desc">{s.desc}</p>
            <ul className="skill-list">
              {crewSkills[s.key].map((item, i) => (
                <li key={i}>
                  <span className="skill-bullet" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
