// Desenhos originais em SVG: portal verde e arma de cientista maluco.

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
        <clipPath id="portal-clip"><circle cx="100" cy="100" r="84" /></clipPath>
        <filter id="portal-wobble">
          <feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="16" />
        </filter>
      </defs>
      <g className="portal-breathe">
        {/* filtro só no disco estático: o navegador calcula uma vez e reaproveita */}
        <circle cx="100" cy="100" r="92" fill="url(#portal-fill)" filter="url(#portal-wobble)" />
        <g clipPath="url(#portal-clip)">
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

// arma de cientista maluco, desenho original: branca, tubo borbulhante, bobinas e faíscas
const bubbles = [[50, 0], [60, 0.6], [70, 1.1], [80, 0.3], [88, 0.9]];

export function MadScienceGun({ className = "" }) {
  return (
    <svg viewBox="0 0 170 100" className={className} aria-hidden>
      <g stroke="#1a1d22" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        {/* cabo de madeira e gatilho */}
        <path d="M44 56 L32 92 Q31 97 37 97 L52 97 L62 58 Z" fill="#d9dde3" />
        <path d="M40 66 l14 -3 M38 74 l14 -3 M36 82 l14 -3" fill="none" stroke="#9aa1ab" strokeWidth="1.5" />
        <path d="M66 58 Q64 70 72 72" fill="none" strokeWidth="3" />
        {/* corpo de cobre */}
        <rect x="26" y="34" width="76" height="28" rx="13" fill="#f7f8fa" />
        <path d="M34 40 h56" stroke="#ffffff" strokeOpacity=".9" strokeWidth="3" />
        {/* medidor com ponteiro */}
        <circle cx="30" cy="48" r="15" fill="#e6e9ee" />
        <circle cx="30" cy="48" r="10" fill="#f3ead2" />
        <line x1="30" y1="48" x2="30" y2="40" stroke="#c0392b" strokeWidth="2">
          <animateTransform attributeName="transform" type="rotate" values="-50 30 48;40 30 48;-20 30 48;60 30 48;-50 30 48" dur="3s" repeatCount="indefinite" />
        </line>
        <circle cx="30" cy="48" r="1.8" fill="#2a1708" />
        {/* tubo de vidro com líquido verde */}
        <rect x="44" y="12" width="52" height="20" rx="10" fill="#97ce4c" fillOpacity=".18" stroke="#d8f5ff" />
        <rect x="47" y="20" width="46" height="10" rx="5" fill="#7ee03a" stroke="none">
          <animate attributeName="y" values="20;18.5;20" dur="1.4s" repeatCount="indefinite" />
        </rect>
        <rect x="48" y="9" width="5" height="26" rx="2" fill="#c9ced6" />
        <rect x="87" y="9" width="5" height="26" rx="2" fill="#c9ced6" />
        {/* cano de latão com bobinas */}
        <rect x="100" y="40" width="40" height="14" rx="4" fill="#eef0f3" />
        {[108, 117, 126].map((x) => (
          <ellipse key={x} cx={x} cy="47" rx="3.5" ry="12" fill="none" stroke="#b8bec8" strokeWidth="3" />
        ))}
        {/* LEDs */}
        {[["#ff5a4e", 0], ["#97ce4c", 0.4], ["#ffc93c", 0.8]].map(([c, d], i) => (
          <circle key={c} cx={58 + i * 10} cy="54" r="2.6" fill={c} stroke="none">
            <animate attributeName="opacity" values="1;.2;1" dur="1.2s" begin={`${d}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </g>
      {/* bolhas subindo no tubo */}
      {bubbles.map(([x, d]) => (
        <circle key={x} cx={x} r="1.8" fill="#f4ffd6">
          <animate attributeName="cy" values="29;15" dur="1.5s" begin={`${d}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;1;0" dur="1.5s" begin={`${d}s`} repeatCount="indefinite" />
        </circle>
      ))}
      {/* ponta brilhando e faíscas elétricas */}
      <circle cx="146" cy="47" r="7" fill="#e9ffb8" className="animate-pulse" />
      <circle cx="146" cy="47" r="14" fill="#97ce4c" opacity=".3" className="animate-pulse" />
      {["M150 40 l6 -6 l-3 -1 l7 -7", "M152 50 l7 3 l-2 2 l8 3", "M148 36 l-2 -8 l3 1 l-1 -7"].map((d, i) => (
        <path key={d} d={d} fill="none" stroke="#e9ffb8" strokeWidth="1.6" strokeLinecap="round">
          <animate attributeName="opacity" values="0;1;0;0" dur="0.9s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
        </path>
      ))}
    </svg>
  );
}
