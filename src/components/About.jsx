import { crewRole } from '../data/resume'

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="section-header">
        <span className="section-tag">「 CH. 1 」</span>
        <h2 className="section-title">The Captain's Log</h2>
        <span className="section-divider" />
      </div>

      <div className="logbook">
        <div className="logbook-spine" />

        <header className="logbook-head">
          <div>
            <p className="logbook-label">POSITION ABOARD THE SHIP</p>
            <h3 className="logbook-title">{crewRole.title}</h3>
            <p className="logbook-crew">— {crewRole.crew}</p>
          </div>
          <div className="logbook-meta">
            <span className="island-pin">📍 {crewRole.island}</span>
            <span className="voyage-era">🧭 {crewRole.voyage}</span>
          </div>
        </header>

        <ul className="logbook-entries">
          {crewRole.log.map((entry, i) => (
            <li key={i} className="logbook-entry">
              <span className="entry-num">{String(i + 1).padStart(2, '0')}</span>
              <p>{entry}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
