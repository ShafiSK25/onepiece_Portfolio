// SVG Jolly Roger — Straw Hat crew style
export default function JollyRoger({ size = 80, color = '#0a0a0a', accent = '#d4a017' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <radialGradient id="bg" cx="50%" cy="50%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.1" />
          <stop offset="100%" stopColor={color} stopOpacity="0.05" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="95" fill="url(#bg)" />
      <circle cx="100" cy="100" r="90" fill="none" stroke={accent} strokeWidth="3" />
      <circle cx="100" cy="100" r="85" fill="none" stroke={color} strokeWidth="1" strokeDasharray="2 4" />
      {/* Crossbones */}
      <line x1="35" y1="35" x2="165" y2="165" stroke={color} strokeWidth="10" strokeLinecap="round" />
      <line x1="165" y1="35" x2="35" y2="165" stroke={color} strokeWidth="10" strokeLinecap="round" />
      {/* Bone ends */}
      <circle cx="32" cy="32" r="9" fill={color} />
      <circle cx="45" cy="22" r="9" fill={color} />
      <circle cx="22" cy="45" r="9" fill={color} />
      <circle cx="168" cy="32" r="9" fill={color} />
      <circle cx="155" cy="22" r="9" fill={color} />
      <circle cx="178" cy="45" r="9" fill={color} />
      <circle cx="32" cy="168" r="9" fill={color} />
      <circle cx="45" cy="178" r="9" fill={color} />
      <circle cx="22" cy="155" r="9" fill={color} />
      <circle cx="168" cy="168" r="9" fill={color} />
      <circle cx="155" cy="178" r="9" fill={color} />
      <circle cx="178" cy="155" r="9" fill={color} />
      {/* Skull */}
      <ellipse cx="100" cy="95" rx="48" ry="52" fill="#f5e6c8" stroke={color} strokeWidth="3" />
      {/* Eye sockets */}
      <ellipse cx="82" cy="95" rx="11" ry="13" fill={color} />
      <ellipse cx="118" cy="95" rx="11" ry="13" fill={color} />
      {/* Eye glow */}
      <circle cx="82" cy="92" r="3" fill={accent} />
      <circle cx="118" cy="92" r="3" fill={accent} />
      {/* Nose */}
      <path d="M95 110 L100 122 L105 110 Z" fill={color} />
      {/* Teeth grin */}
      <path d="M72 125 Q100 145 128 125" fill="none" stroke={color} strokeWidth="3" />
      <line x1="80" y1="128" x2="80" y2="138" stroke={color} strokeWidth="2" />
      <line x1="88" y1="132" x2="88" y2="142" stroke={color} strokeWidth="2" />
      <line x1="96" y1="134" x2="96" y2="143" stroke={color} strokeWidth="2" />
      <line x1="104" y1="134" x2="104" y2="143" stroke={color} strokeWidth="2" />
      <line x1="112" y1="132" x2="112" y2="142" stroke={color} strokeWidth="2" />
      <line x1="120" y1="128" x2="120" y2="138" stroke={color} strokeWidth="2" />
      {/* Straw hat band */}
      <ellipse cx="100" cy="50" rx="55" ry="10" fill="#c9a86b" stroke={color} strokeWidth="2" />
      <ellipse cx="100" cy="48" rx="42" ry="18" fill="#d4a017" stroke={color} strokeWidth="2" />
      <rect x="58" y="46" width="84" height="6" fill="#8b0000" />
    </svg>
  )
}
