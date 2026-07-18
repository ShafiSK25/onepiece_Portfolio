import JollyRoger from './JollyRoger'
import { pirateProfile } from '../data/resume'

export default function WantedPoster() {
  return (
    <div className="wanted-poster">
      <div className="wanted-torn-top" />
      <div className="wanted-torn-bottom" />
      <div className="wanted-inner">
        <div className="wanted-header">
          <h2 className="wanted-title">WANTED</h2>
          <p className="wanted-sub">DEAD OR ALIVE</p>
        </div>

        <div className="wanted-portrait">
          <div className="portrait-frame">
            <div className="portrait-skull">
              <JollyRoger size={140} color="#1a0e08" accent="#d4a017" />
            </div>
            <div className="portrait-stamp">CAPTAIN</div>
          </div>
        </div>

        <div className="wanted-name-block">
          <h1 className="wanted-name">{pirateProfile.name}</h1>
          <p className="wanted-epithet">{pirateProfile.epithet}</p>
        </div>

        <div className="wanted-bounty">
          <span className="bounty-label">BOUNTY</span>
          <span className="bounty-amount">{pirateProfile.bounty}</span>
          <span className="bounty-berries">BERRRIES</span>
        </div>

        <div className="wanted-footer">
          <span>ISSUED BY THE WORLD GOVERNMENT</span>
          <span>· GRAND LINE FLEET ·</span>
        </div>
      </div>
    </div>
  )
}
