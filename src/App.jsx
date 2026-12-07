import { useEffect, useState } from "react";
import Galaxy from "./components/Galaxy.jsx";
import Reveal from "./components/Reveal.jsx";
import Typewriter from "./components/Typewriter.jsx";
import Projects from "./components/Projects.jsx";
import { MadScienceGun, Portal } from "./components/Space.jsx";
import { experience, socials, techGroups } from "./data.js";

const nav = [
  ["Início", "#inicio"],
  ["Sobre", "#sobre"],
  ["Experiência", "#experiencia"],
  ["Tecnologias", "#tecnologias"],
  ["Projetos", "#projetos"],
  ["Contato", "#contato"],
];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(scrollY > 20);
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition duration-500 ${scrolled ? "border-b border-white/10 bg-black/85 md:bg-black/60 md:backdrop-blur-xl" : ""}`}>
      <div className="mx-auto flex max-w-[88rem] items-center justify-between px-5 md:px-10 py-4">
        <a href="#inicio" className="group flex items-center gap-2 font-mono text-white" aria-label="Início">
          <span className="grid size-9 place-items-center rounded-lg border border-white/20 transition group-hover:border-portal group-hover:text-portal">
            <i className="fa-solid fa-terminal text-sm" aria-hidden />
          </span>
          <span className="relative hidden items-center sm:flex">
            <Portal className="pointer-events-none absolute -left-3 size-9 scale-0 opacity-0 transition duration-300 group-hover:scale-100 group-hover:opacity-100" />
            <span className="relative inline-block origin-left group-hover:animate-[emerge_.7s_cubic-bezier(.2,.8,.2,1.2)]">
              lguimorais<span className="animate-blink text-portal">_</span>
            </span>
          </span>
        </a>
        <button className="text-xl text-white md:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          <i className={`fa-solid ${open ? "fa-xmark" : "fa-bars"}`} aria-hidden />
        </button>
        <nav className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-1 border-b border-white/10 bg-black/95 p-4 md:backdrop-blur-xl md:static md:flex md:flex-row md:border-0 md:bg-transparent md:p-0`}>
          {nav.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="relative rounded-full px-4 py-2 text-sm text-neutral-300 transition hover:bg-white/5 hover:text-white">
              {label}
            </a>
          ))}
          <span className="group/gun relative ml-2 hidden items-center md:flex" aria-hidden>
            {/* o espelhamento vem das keyframes gun-fire: não usar -scale-x-100 aqui (se anulam) */}
            <img src="images/portal-gun.png" alt="" className="w-7 invert animate-[gun-fire_6s_ease-in-out_infinite] group-hover/gun:animate-[gun-fire-now_.8s_ease-in-out]" />
            <span className="absolute left-full top-1/2 h-0.5 w-5 origin-left rounded-full bg-portal shadow-[0_0_8px_#97ce4c] animate-[gun-beam_6s_ease-in-out_infinite] group-hover/gun:animate-[gun-beam-now_.8s_ease-out_forwards]" />
            <Portal className="absolute -right-12 size-7 animate-[gun-portal_6s_ease-in-out_infinite] group-hover/gun:animate-[gun-portal-now_.8s_ease-in-out_forwards]" />
          </span>
        </nav>
      </div>
    </header>
  );
}

// selo do topo: troca de frase a cada 2,8s
const status = [
  "☕ Java + café = deploy",
  "💼 estagiário na Medsafe",
  "🐳 docker compose up",
  "🏆 4º lugar na Maratona SBC",
  "🧪 ciência maluca em andamento",
  "📍 Teresina, PI",
];

function Ticker() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % status.length), 2800);
    return () => clearInterval(id);
  }, []);
  return (
    <span key={i} className="inline-block animate-[ticker_2.8s_ease-in-out]" aria-live="off">
      {status[i]}
    </span>
  );
}

function Hero() {
  return (
    <section id="inicio" className="mx-auto flex min-h-svh max-w-[88rem] flex-col-reverse items-center justify-center gap-12 px-5 md:px-10 pt-24 md:flex-row md:justify-between">
      <div className="text-center md:text-left">
        <Reveal>
          <span className="inline-flex min-w-60 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-xs md:justify-start text-neutral-300">
            <span className="size-2 animate-pulse rounded-full bg-portal" /> <Ticker />
          </span>
        </Reveal>
        <div className="mt-6 min-h-[9rem] md:min-h-[11rem]">
          <Typewriter
            lines={["Olá, sou Luis Guilherme", "Dev Back-end Java · Estagiário na Medsafe"]}
            classNames={["text-4xl font-bold leading-tight text-white md:text-6xl xl:text-7xl", "mt-4 font-mono text-base text-neutral-400 md:text-lg"]}
          />
        </div>
        <Reveal delay={200} className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
          <a href="curriculo-guilherme.pdf" target="_blank" className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-medium text-black transition duration-300 hover:scale-105 hover:shadow-[0_0_40px_-6px] hover:shadow-white">
            <i className="fa-solid fa-file-arrow-down" aria-hidden /> Currículo
          </a>
          <a href="#projetos" className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-white transition duration-300 hover:border-portal hover:text-portal">
            Ver projetos <i className="fa-solid fa-arrow-down transition group-hover:translate-y-0.5" aria-hidden />
          </a>
        </Reveal>
        <Reveal delay={300} className="mt-8 flex justify-center gap-5 md:justify-start">
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className={`text-3xl text-neutral-400 transition duration-300 hover:-translate-y-1 ${s.hover}`}>
              <i className={s.icon} aria-hidden />
            </a>
          ))}
        </Reveal>
      </div>

      {/* Rick saindo do portal, com a arma de cientista maluco flutuando ao lado */}
      <Reveal delay={150} className="relative grid size-72 shrink-0 place-items-center md:size-96 xl:size-[28rem]">
        <div className="absolute inset-0 animate-pulse-glow rounded-full bg-portal/30 blur-3xl" />
        <Portal className="absolute inset-0 size-full md:drop-shadow-[0_0_40px_rgba(151,206,76,0.6)]" />
        <img src="images/icons8-rick-sanchez-hero.png" alt="Rick Sanchez" className="relative w-2/3 animate-float drop-shadow-[0_6px_24px_rgba(0,0,0,0.8)]" />
        <div className="absolute -bottom-6 -left-8 w-36 -rotate-[32deg] md:-left-14 md:w-48">
          <MadScienceGun className="w-full animate-float [animation-delay:-3s] md:drop-shadow-[0_0_14px_rgba(151,206,76,0.5)]" />
        </div>
      </Reveal>
    </section>
  );
}

function SectionTitle({ n, kicker, title }) {
  return (
    <Reveal>
      <p className="font-mono text-sm text-portal">{n} — {kicker}</p>
      <h2 className="mt-2 text-4xl font-bold text-white md:text-5xl">{title}</h2>
    </Reveal>
  );
}

function About() {
  const facts = [
    ["fa-solid fa-briefcase", "Medsafe Brasil", "Estagiário de Desenvolvimento · desde jul. 2026"],
    ["fa-solid fa-graduation-cap", "Engenharia de Software", "iCEV · 2024 — 2028"],
    ["fa-solid fa-trophy", "4º lugar — Maratona SBC", "Sede iCEV, 2025"],
    ["fa-solid fa-users", "LAESA", "Liga Acadêmica de Eng. de Software Aplicada"],
  ];
  return (
    <section id="sobre" className="mx-auto max-w-[88rem] px-5 md:px-10 py-28">
      <SectionTitle n="01" kicker="sobre" title="Quem sou eu" />
      <div className="mt-10 grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <Reveal delay={100} className="space-y-4 text-lg leading-relaxed text-neutral-300">
          <p>
            Sou estudante de Engenharia de Software no <strong className="text-white">iCEV</strong> e estagiário de desenvolvimento back-end na <strong className="text-white">Medsafe Brasil</strong>, em Teresina - PI. No dia a dia desenvolvo e mantenho APIs em <strong className="text-white">Java</strong>, corrijo bugs em projetos existentes e uso <strong className="text-white">Docker</strong> e Git no ciclo de entrega do time.
          </p>
          <p>
            Trabalho com bancos <strong className="text-white">PostgreSQL, MySQL e MongoDB</strong>, crio e testo APIs REST com Postman, Newman e Swagger e monto pipelines de CI no GitHub Actions. Automatizei os testes de 16 endpoints REST no projeto <em>petstore-automation</em>.
          </p>
          <p>
            Fiquei em <strong className="text-white">4º lugar na Maratona de Programação SBC</strong> (sede iCEV, 2025) e participo da LAESA. Quero evoluir em <strong className="text-white">Spring Boot e microsserviços</strong>.
          </p>
        </Reveal>
        <ul className="space-y-4">
          {facts.map(([icon, title, sub], i) => (
            <Reveal as="li" key={title} delay={150 + i * 100} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-neutral-950/85 p-5 transition duration-300 hover:border-white/25">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-portal/10 text-xl text-portal">
                <i className={icon} aria-hidden />
              </span>
              <div>
                <p className="font-bold text-white">{title}</p>
                <p className="text-sm text-neutral-400">{sub}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experiencia" className="mx-auto max-w-[88rem] px-5 md:px-10 py-28">
      <SectionTitle n="02" kicker="experiência" title="Por onde passei" />
      <ol className="relative mt-12 space-y-10 border-l border-white/10 pl-8 md:ml-4">
        {experience.map((e, i) => (
          <Reveal as="li" key={e.role + e.org} delay={i * 100} className="relative">
            <span className={`absolute -left-[2.4rem] top-1.5 size-4 rounded-full border-2 ${e.current ? "border-portal bg-portal shadow-[0_0_16px] shadow-portal" : "border-white/30 bg-black"}`} />
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
              {e.period}
              {e.current && <span className="ml-2 rounded-full bg-portal/15 px-2 py-0.5 text-portal">agora</span>}
            </p>
            <h3 className="mt-2 text-xl font-bold text-white">{e.role}</h3>
            <p className="text-portal/90">{e.org}</p>
            <ul className="mt-3 max-w-3xl space-y-1.5 text-neutral-400">
              {e.points.map((t) => (
                <li key={t} className="flex gap-2"><span className="text-portal">▹</span>{t}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

function Techs() {
  return (
    <section id="tecnologias" className="mx-auto max-w-[88rem] px-5 md:px-10 py-28">
      <SectionTitle n="03" kicker="tecnologias" title="Minha stack" />
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {techGroups.map((g, gi) => (
          <Reveal key={g.title} delay={gi * 100} className="rounded-2xl border border-white/10 bg-neutral-950/85 p-6">
            <h3 className="font-mono text-sm uppercase tracking-widest text-neutral-500">{g.title}</h3>
            <ul className="mt-5 flex flex-wrap gap-3">
              {g.items.map(([name, icon]) => (
                <li key={name} className="group flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-3 py-2 transition duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/5">
                  <i className={`${icon} text-2xl transition duration-300 group-hover:scale-110 ${icon.includes("colored") ? "" : "text-white"}`} aria-hidden />
                  <span className="text-sm text-neutral-300 group-hover:text-white">{name}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer id="contato" className="mx-auto max-w-[88rem] px-5 md:px-10 pb-12 pt-28">
      <Reveal className="relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-950/85 p-10 pt-40 text-center md:p-16 md:pt-16">
        {/* Rick espiando de dentro de um portal */}
        <div className="group absolute top-2 left-1/2 size-36 -translate-x-1/2 md:size-48 md:left-auto md:right-10 md:top-1/2 md:-translate-y-1/2 md:translate-x-0">
          <Portal className="absolute inset-0 size-full md:drop-shadow-[0_0_30px_rgba(151,206,76,0.6)]" />
          <img src="images/icons8-rick-sanchez-comic.png" alt="" className="relative mx-auto mt-5 w-24 invert drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)] transition duration-500 md:mt-6 md:w-32 group-hover:-translate-y-2 group-hover:rotate-6" />
        </div>
        <p className="font-mono text-sm text-portal">05 — contato</p>
        <h2 className="mt-3 text-4xl font-bold text-white md:text-5xl">Bora construir algo?</h2>
        <p className="mx-auto mt-4 max-w-md text-neutral-400">Me chama em qualquer uma das redes abaixo.</p>
        <div className="mt-8 flex justify-center gap-4">
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className={`flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-neutral-300 transition duration-300 hover:-translate-y-1 hover:border-white/40 ${s.hover}`}>
              <i className={s.icon} aria-hidden /> <span className="hidden sm:inline">{s.label}</span>
              <span className="sr-only sm:hidden">{s.label}</span>
            </a>
          ))}
        </div>
      </Reveal>
      {/* Créditos: ícones do Rick, da família e da arma por Icons8 — https://icons8.com */}
      <p className="mt-10 text-center font-mono text-xs text-neutral-600">
        © {new Date().getFullYear()} Luis Guilherme · feito com React + Tailwind
      </p>
      {/* easter egg discreto: passar o mouse na arma abre um mini portal ao lado */}
      <div className="group mx-auto mt-4 flex w-fit items-center gap-2">
        <img src="images/portal-gun.png" alt="" className="w-6 -scale-x-100 opacity-30 invert transition duration-500 group-hover:-rotate-12 group-hover:opacity-100 group-hover:drop-shadow-[0_0_8px_#97ce4c]" />
        <span className="h-px w-0 bg-portal shadow-[0_0_6px_#97ce4c] transition-all duration-300 group-hover:w-5" />
        <Portal className="size-8 scale-0 opacity-0 transition duration-500 [transition-delay:150ms] group-hover:scale-100 group-hover:opacity-100" />
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Galaxy />
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Techs />
        <Projects />
      </main>
      <Contact />
    </>
  );
}
