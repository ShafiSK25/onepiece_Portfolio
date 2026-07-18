import { education } from '../data/resume'

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="section-header">
        <span className="section-tag">「 CH. 4 」</span>
        <h2 className="section-title">The Marina</h2>
        <span className="section-divider" />
      </div>

      <div className="marina-card">
        <div className="marina-stamp">
          <div className="marina-stamp-inner">MARINE HQ</div>
        </div>

        <div className="marina-content">
          <p className="marina-era">{education.era} · {education.sea}</p>
          <h3 className="marina-school">{education.school}</h3>
          <p className="marina-degree">{education.degree}</p>

          <div className="marina-rank">
            <span className="rank-badge">{education.rank}</span>
          </div>

          <div className="marina-coursework">
            <h4>📚 Coursework</h4>
            <div className="coursework-list">
              {education.coursework.split(', ').map((c) => (
                <span key={c} className="coursework-chip">{c}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
