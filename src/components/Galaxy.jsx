import { useEffect, useRef } from "react";

// Fundo de galáxia: estrelas piscando em 3 camadas com parallax do mouse/scroll + estrelas cadentes.
// ícones (Icons8) que flutuam e colidem entre si: 2 de cada da família + o Rick sorrindo
const floaters = [
  "morty-smith", "morty-smith", "summer-smith", "summer-smith",
  "beth-smith", "beth-smith", "jerry-smith", "jerry-smith", "rick-sanchez-comic",
];

// shortcut: a quantidade é decidida no carregamento; girar o celular para paisagem não muda, recarregar resolve
// no celular fica 1 de cada da família (4 ícones) para não travar
const items = innerWidth < 768 ? floaters.filter((_, i) => i % 2 === 0 && i < 8) : floaters;

export default function Galaxy() {
  const ref = useRef(null);
  const imgs = useRef([]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tints = ["255,255,255", "255,255,255", "200,220,255", "255,235,210", "190,255,170"];
    let w, h, stars = [], shooting = [], raf, mx = 0, my = 0;

    // cada ícone é um círculo com velocidade e giro; quica nos outros e atravessa as bordas
    const size = () => (innerWidth < 768 ? 56 : 80);
    const bodies = items.map(() => {
      const ang = Math.random() * Math.PI * 2, sp = 0.35 + Math.random() * 0.45;
      return { x: Math.random() * innerWidth, y: Math.random() * innerHeight, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, a: Math.random() * 360, va: (Math.random() - 0.5) * 0.6 };
    });

    const step = () => {
      const d = size(), r = d * 0.42;
      for (const b of bodies) {
        b.x += b.vx; b.y += b.vy; b.a += b.va;
        if (b.x < -d) b.x = w + d; else if (b.x > w + d) b.x = -d;
        if (b.y < -d) b.y = h + d; else if (b.y > h + d) b.y = -d;
      }
      for (let i = 0; i < bodies.length; i++)
        for (let j = i + 1; j < bodies.length; j++) {
          const p = bodies[i], q = bodies[j];
          const dx = q.x - p.x, dy = q.y - p.y, dist = Math.hypot(dx, dy) || 1;
          if (dist >= 2 * r) continue;
          const nx = dx / dist, ny = dy / dist;
          const rel = (p.vx - q.vx) * nx + (p.vy - q.vy) * ny;
          if (rel > 0) { // se aproximando: choque elástico (massas iguais) + um tranco no giro
            p.vx -= rel * nx; p.vy -= rel * ny; q.vx += rel * nx; q.vy += rel * ny;
            p.va = -p.va + (Math.random() - 0.5); q.va = -q.va + (Math.random() - 0.5);
          }
          const push = (2 * r - dist) / 2; // separa para não grudarem
          p.x -= nx * push; p.y -= ny * push; q.x += nx * push; q.y += ny * push;
        }
      bodies.forEach((b, i) => {
        const el = imgs.current[i];
        if (el) el.style.transform = `translate(${b.x - d / 2}px, ${b.y - d / 2}px) rotate(${b.a}deg)`;
      });
    };

    const resize = () => {
      w = innerWidth; h = innerHeight;
      const mobile = w < 768;
      const dpr = Math.min(devicePixelRatio || 1, mobile ? 1 : 2);
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: Math.round((w * h) / (mobile ? 4500 : 2600)) }, () => {
        const z = Math.random() ** 2; // maioria distante e pequena
        return {
          x: Math.random() * w, y: Math.random() * h, z,
          r: 0.3 + z * 1.6,
          phase: Math.random() * Math.PI * 2,
          speed: 0.5 + Math.random() * 2,
          tint: tints[(Math.random() * tints.length) | 0],
        };
      });
      if (still) { draw(0); step(); }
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
        if (s.r > 1.4 && w >= 768) { // halo nas mais brilhantes (só desktop)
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

    const loop = (t) => { draw(t); step(); raf = requestAnimationFrame(loop); };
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
      {/* família perdida no espaço, posicionada pelo loop de física acima */}
      {items.map((name, i) => (
        <img
          key={i}
          ref={(el) => (imgs.current[i] = el)}
          src={`images/icons8-${name}.png`}
          alt=""
          className="absolute left-0 top-0 w-14 invert will-change-transform md:w-20 md:drop-shadow-[0_0_16px_rgba(151,206,76,0.8)]"
        />
      ))}
    </div>
  );
}
