import { bountyBoard } from '../data/resume'

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="section-header">
        <span className="section-tag">「 CH. 3 」</span>
        <h2 className="section-title">The Bounty Board</h2>
        <span className="section-divider" />
      </div>

      <div className="bounty-board">
        {bountyBoard.map((p, idx) => (
          <article key={p.id} className={`bounty-poster bounty-${p.id}`} style={{ '--rot': `${(idx % 2 === 0 ? -1 : 1) * (1 + idx * 0.6)}deg` }}>
            <div className="bounty-pin" />
            <header className="bounty-head">
              <div className="bounty-rank">№ {(idx + 1).toString().padStart(2, '0')}</div>
              <div className="bounty-amount-block">
                <span className="bounty-amount-label">BOUNTY</span>
                <span className="bounty-amount-value">₿ {p.bounty}</span>
              </div>
            </header>

            <h3 className="bounty-name">{p.name}</h3>
            <p className="bounty-stack">{p.stack}</p>
            <p className="bounty-era">⚓ {p.era}</p>

            <ul className="bounty-points">
              {p.description.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
