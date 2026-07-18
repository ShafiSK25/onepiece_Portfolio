import { useEffect, useRef, useState } from 'react'

// Auto-playing AMV section.
// The video loops on its own with a slow Ken Burns zoom + drifting
// overlay for an ambient, cinematic feel. No scroll coupling — the
// section is a normal 100vh block. Logbook panels cycle in and out
// on a timer so the section still feels alive even when the viewer
// isn't scrolling.
const checkpoints = [
  { title: 'Setting Sail', body: 'A single breath. The tide answers. The Grand Line opens its gates.' },
  { title: 'Beyond the Red Line', body: 'Every frame forged in fire, every cut driven by a dream that refuses to sink.' },
  { title: 'Royalty', body: 'A crew of one, a bounty that grows with every voyage. The drumbeat never fades.' },
]

const CYCLE_MS = 5200 // how long each panel stays on screen

export default function Voyage() {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const [ready, setReady] = useState(false)
  const [activePanel, setActivePanel] = useState(0)
  // Ambient drift: a slow 0→1 loop that drives the CSS zoom + overlay shift.
  // 60s period — long enough to feel unhurried, short enough to notice.
  const [drift, setDrift] = useState(0)

  // Auto-cycle the floating logbook panels.
  useEffect(() => {
    const id = setInterval(() => {
      setActivePanel((p) => (p + 1) % checkpoints.length)
    }, CYCLE_MS)
    return () => clearInterval(id)
  }, [])

  // Slow ambient loop for the Ken Burns zoom + overlay drift.
  useEffect(() => {
    let raf = 0
    let start = 0
    const PERIOD = 60_000 // ms
    const tick = (t) => {
      if (!start) start = t
      const p = ((t - start) % PERIOD) / PERIOD // 0 → 1, looping
      setDrift(p)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  // Make sure the video actually plays (some browsers ignore autoplay
  // until first interaction; the muted + playsInline attributes let us
  // autoplay on modern browsers, but we still call play() defensively).
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const tryPlay = () => {
      v.play().catch(() => {
        // Silently fall back to first-interaction autoplay.
        const resume = () => {
          v.play().catch(() => {})
          window.removeEventListener('pointerdown', resume)
          window.removeEventListener('keydown', resume)
          window.removeEventListener('scroll', resume)
        }
        window.addEventListener('pointerdown', resume, { once: true })
        window.addEventListener('keydown', resume, { once: true })
        window.addEventListener('scroll', resume, { once: true })
      })
    }
    if (ready) tryPlay()
  }, [ready])

  return (
    <section
      id="voyage"
      ref={sectionRef}
      className={`voyage ${ready ? 'has-video' : ''}`}
      style={{ '--p': drift }}
    >
      <div className="voyage-stage">
        <video
          ref={videoRef}
          className="voyage-video"
          src="/videos/one-piece-amv.mp4"
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          onLoadedMetadata={() => setReady(true)}
        />

        {/* Cinematic overlays: vignette + side gradient + grain */}
        <div className="voyage-overlay voyage-vignette" />
        <div className="voyage-overlay voyage-sidefade" />
        <div className="voyage-overlay voyage-grain" />

        {/* Foreground text — small corner badge, top-right, so it
         * doesn't compete with the AMV text in the middle of frame. */}
        <div className="voyage-fore">
          <p className="voyage-eyebrow">「 CH. 0 」</p>
          <h2 className="voyage-title">The Voyage</h2>
        </div>

        {/* Floating logbook panel — one visible at a time, crossfades */}
        {checkpoints.map((cp, i) => {
          const isActive = i === activePanel
          return (
            <div
              key={i}
              className={`voyage-panel voyage-panel-${i} ${isActive ? 'is-active' : ''}`}
            >
              <span className="voyage-panel-tag">Logbook</span>
              <h3>{cp.title}</h3>
              <p>{cp.body}</p>
            </div>
          )
        })}

        {/* Loop heartbeat — a thin gold bar that slides across
         * the bottom of the stage to signal the AMV is looping. */}
        <div className="voyage-loop" aria-hidden="true">
          <div className="voyage-loop-fill" />
        </div>
      </div>
    </section>
  )
}
