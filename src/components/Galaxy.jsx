import { useEffect, useRef } from "react";

// Fundo de galáxia: estrelas piscando em 3 camadas com parallax do mouse/scroll + estrelas cadentes.
// [ícone, duração (s), atraso (s), altura de entrada, altura de saída]
const floaters = [
  ["morty", 60, 0, "75vh", "55vh"],
  ["summer", 75, -30, "20vh", "80vh"],
  ["beth", 90, -60, "50vh", "10vh"],
  ["jerry", 70, -15, "90vh", "35vh"],
];

export default function Galaxy() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tints = ["255,255,255", "255,255,255", "200,220,255", "255,235,210", "190,255,170"];
    let w, h, stars = [], shooting = [], raf, mx = 0, my = 0;

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: Math.round((w * h) / 2600) }, () => {
        const z = Math.random() ** 2; // maioria distante e pequena
        return {
          x: Math.random() * w, y: Math.random() * h, z,
          r: 0.3 + z * 1.6,
          phase: Math.random() * Math.PI * 2,
          speed: 0.5 + Math.random() * 2,
          tint: tints[(Math.random() * tints.length) | 0],
        };
      });
      if (still) draw(0);
    };

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      const sy = scrollY * 0.15;
      for (const s of stars) {
        const px = (s.x + mx * s.z * 30) % w;
        const py = (((s.y - sy * s.z) % h) + h) % h + my * s.z * 30;
        const a = 0.35 + 0.65 * Math.abs(Math.sin(s.phase + (t / 1000) * s.speed));
        ctx.fillStyle = `rgba(${s.tint},${a})`;
        ctx.beginPath(); ctx.arc(px, py, s.r, 0, Math.PI * 2); ctx.fill();
        if (s.r > 1.4) { // halo nas mais brilhantes
          ctx.fillStyle = `rgba(${s.tint},${a * 0.12})`;
          ctx.beginPath(); ctx.arc(px, py, s.r * 4, 0, Math.PI * 2); ctx.fill();
        }
      }
      if (Math.random() < 0.006 && shooting.length < 2) {
        shooting.push({ x: Math.random() * w, y: Math.random() * h * 0.5, vx: 9 + Math.random() * 6, vy: 4 + Math.random() * 3, life: 1 });
      }
      shooting = shooting.filter((m) => (m.life -= 0.015) > 0);
      for (const m of shooting) {
        m.x += m.vx; m.y += m.vy;
        const g = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 10, m.y - m.vy * 10);
        g.addColorStop(0, `rgba(255,255,255,${m.life})`); g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.strokeStyle = g; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x - m.vx * 10, m.y - m.vy * 10); ctx.stroke();
      }
    };

    const loop = (t) => { draw(t); raf = requestAnimationFrame(loop); };
    const onMove = (e) => { mx = e.clientX / w - 0.5; my = e.clientY / h - 0.5; };

    resize();
    addEventListener("resize", resize);
    if (!still) { addEventListener("pointermove", onMove); raf = requestAnimationFrame(loop); }
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div aria-hidden className="fixed inset-0 -z-10 bg-black">
      {/* nebulosas suaves */}
      <div className="absolute -top-40 -left-40 size-[42rem] rounded-full bg-indigo-900/20 blur-[120px]" />
      <div className="absolute top-1/3 -right-52 size-[36rem] rounded-full bg-portal/10 blur-[140px]" />
      <div className="absolute -bottom-40 left-1/4 size-[30rem] rounded-full bg-fuchsia-900/15 blur-[130px]" />
      <canvas ref={ref} className="absolute inset-0 size-full" />
      {/* família perdida no espaço: cada um com rota, velocidade e atraso próprios */}
      {floaters.map(([name, dur, delay, y0, y1]) => (
        <img
          key={name}
          src={`images/icons8-${name}-smith.png`}
          alt=""
          style={{ animationDuration: `${dur}s`, animationDelay: `${delay}s`, "--y0": y0, "--y1": y1 }}
          className="absolute left-0 top-0 w-16 animate-[drift_60s_linear_infinite] invert drop-shadow-[0_0_16px_rgba(151,206,76,0.8)] md:w-24"
        />
      ))}
    </div>
  );
}
