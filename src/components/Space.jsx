// Desenhos originais em SVG: portal verde e arma de raios.

// braço de espiral arquimediana em volta do centro (100,100)
const spiral = (turn, offset) =>
  Array.from({ length: 60 }, (_, i) => {
    const t = i / 59, a = offset + t * turn * Math.PI * 2, r = 8 + t * 80;
    return `${i ? "L" : "M"}${(100 + r * Math.cos(a)).toFixed(1)} ${(100 + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

// faíscas em posições fixas (determinístico para não mudar a cada render)
const sparks = Array.from({ length: 14 }, (_, i) => {
  const a = i * 2.39, r = 30 + ((i * 37) % 55);
  return [100 + r * Math.cos(a), 100 + r * Math.sin(a), 1 + (i % 3), (i % 5) * 0.4];
});

export function Portal({ className = "" }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <defs>
        <radialGradient id="portal-fill">
          <stop offset="0" stopColor="#f4ffd6" />
          <stop offset=".3" stopColor="#c6f26b" />
          <stop offset=".65" stopColor="#4fae1c" />
          <stop offset=".88" stopColor="#2f7a10" />
          <stop offset="1" stopColor="#1d4d08" stopOpacity="0" />
        </radialGradient>
        {/* borda "líquida" do portal */}
        <filter id="portal-wobble">
          <feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="3">
            <animate attributeName="baseFrequency" dur="6s" values=".03;.055;.03" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" scale="16" />
        </filter>
      </defs>
      <g className="portal-breathe">
        <g filter="url(#portal-wobble)">
          <circle cx="100" cy="100" r="92" fill="url(#portal-fill)" />
          <g className="portal-swirl" fill="none" strokeLinecap="round">
            {[0, 2.1, 4.2].map((o) => (
              <path key={o} d={spiral(1.6, o)} stroke="#1f6b0c" strokeOpacity=".55" strokeWidth="9" />
            ))}
          </g>
          <g className="portal-swirl-rev" fill="none" strokeLinecap="round">
            {[1, 3.1, 5.2].map((o) => (
              <path key={o} d={spiral(1.2, o)} stroke="#eaffc2" strokeOpacity=".6" strokeWidth="3" />
            ))}
          </g>
        </g>
        {sparks.map(([x, y, r, d], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill="#fff">
            <animate attributeName="opacity" values="0;1;0" dur="1.6s" begin={`${d}s`} repeatCount="indefinite" />
          </circle>
        ))}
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
