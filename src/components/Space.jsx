// Desenhos originais em SVG: portal verde, arma de raios e astronauta.

export function Portal({ className = "" }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <defs>
        <radialGradient id="portal-fill">
          <stop offset="0" stopColor="#f4ffd6" />
          <stop offset=".3" stopColor="#c6f26b" />
          <stop offset=".65" stopColor="#6fbf2a" />
          <stop offset=".9" stopColor="#2f7a10" />
          <stop offset="1" stopColor="#1d4d08" stopOpacity="0" />
        </radialGradient>
        {/* borda "líquida" do portal */}
        <filter id="portal-wobble">
          <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3">
            <animate attributeName="baseFrequency" dur="8s" values=".035;.05;.035" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" scale="14" />
        </filter>
      </defs>
      <g filter="url(#portal-wobble)">
        <circle cx="100" cy="100" r="92" fill="url(#portal-fill)" />
        <g className="portal-swirl" fill="none" strokeLinecap="round">
          <circle cx="100" cy="100" r="78" stroke="#e9ffb8" strokeOpacity=".55" strokeWidth="4" strokeDasharray="70 40" />
          <circle cx="100" cy="100" r="58" stroke="#ffffff" strokeOpacity=".45" strokeWidth="3" strokeDasharray="50 30" />
          <circle cx="100" cy="100" r="38" stroke="#e9ffb8" strokeOpacity=".6" strokeWidth="3" strokeDasharray="30 22" />
          <circle cx="100" cy="100" r="18" stroke="#ffffff" strokeOpacity=".7" strokeWidth="2" strokeDasharray="14 10" />
        </g>
      </g>
    </svg>
  );
}

// arma de raios retrô, desenho original
export function RayGun({ className = "" }) {
  return (
    <svg viewBox="0 0 130 70" className={className} aria-hidden>
      <g stroke="#0b0b0b" strokeWidth="2" strokeLinejoin="round">
        <path d="M30 40 Q24 56 30 66 L44 66 Q40 54 46 40 Z" fill="#5b5f6b" />
        <ellipse cx="46" cy="28" rx="30" ry="16" fill="#c9ccd6" />
        <rect x="70" y="22" width="30" height="12" rx="3" fill="#9aa0ad" />
        <circle cx="78" cy="28" r="9" fill="none" stroke="#97ce4c" strokeWidth="3" />
        <circle cx="90" cy="28" r="7" fill="none" stroke="#97ce4c" strokeWidth="3" />
        <path d="M24 22 Q38 10 56 14" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="3" />
      </g>
      <circle cx="108" cy="28" r="7" fill="#c6f26b" className="animate-pulse" />
      <circle cx="108" cy="28" r="14" fill="#97ce4c" opacity=".25" className="animate-pulse" />
    </svg>
  );
}

// astronauta de bolso, personagem original
export function Astronaut({ className = "" }) {
  return (
    <svg viewBox="0 0 140 160" className={className} aria-hidden>
      <g stroke="#0b0b0b" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <rect x="38" y="70" width="64" height="44" rx="14" fill="#9aa0ad" />
        <path d="M42 96 Q18 92 12 72" fill="none" stroke="#e9ecf2" strokeWidth="14" />
        <path d="M98 100 Q120 106 128 90" fill="none" stroke="#e9ecf2" strokeWidth="14" />
        <path d="M58 120 L48 150" fill="none" stroke="#e9ecf2" strokeWidth="16" />
        <path d="M84 120 L96 148" fill="none" stroke="#e9ecf2" strokeWidth="16" />
        <rect x="44" y="82" width="52" height="46" rx="16" fill="#f4f6fa" />
        <rect x="58" y="94" width="24" height="12" rx="3" fill="#2a2f3a" />
        <circle cx="64" cy="100" r="2" fill="#97ce4c" stroke="none" />
        <circle cx="72" cy="100" r="2" fill="#ff5a4e" stroke="none" />
        <circle cx="70" cy="50" r="38" fill="#f4f6fa" />
        <path d="M70 12 V2" />
        <circle cx="70" cy="2" r="4" fill="#97ce4c" />
        <rect x="42" y="34" width="56" height="34" rx="17" fill="#141824" />
      </g>
      <path d="M50 44 Q58 36 72 38" fill="none" stroke="#97ce4c" strokeOpacity=".8" strokeWidth="4" strokeLinecap="round" />
      <circle cx="88" cy="56" r="3" fill="#ffffff" fillOpacity=".6" />
    </svg>
  );
}
