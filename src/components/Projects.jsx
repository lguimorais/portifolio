import { useEffect, useState } from "react";
import Reveal from "./Reveal.jsx";
import { GITHUB_USER, categories, categoryByLanguage, hiddenRepos, languageColor, projectInfo } from "../data.js";

const prettify = (name) => name.replace(/[-_]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase());
const date = (iso) => new Intl.DateTimeFormat("pt-BR", { month: "short", year: "numeric" }).format(new Date(iso));

export default function Projects() {
  const [repos, setRepos] = useState(null);
  const [error, setError] = useState(false);
  const [filter, setFilter] = useState("Todos");

  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data) =>
        setRepos(
          data
            .filter((r) => !r.fork && !hiddenRepos.includes(r.name))
            .map((r) => ({
              ...r,
              title: prettify(r.name),
              desc: r.description ?? "",
              stack: r.language ? [r.language] : [],
              category: categoryByLanguage[r.language] ?? "Outros",
              ...projectInfo[r.name],
            }))
            .sort((a, b) => !!b.featured - !!a.featured) // sort estável: mantém "mais recentes" dentro de cada grupo
        )
      )
      .catch(() => setError(true));
  }, []);

  const count = (c) => (c === "Todos" ? repos?.length : repos?.filter((r) => r.category === c).length) ?? 0;
  const shown = repos?.filter((r) => filter === "Todos" || r.category === filter);

  const onMove = (e) => {
    const b = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - b.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - b.top}px`);
  };

  return (
    <section id="projetos" className="mx-auto max-w-[88rem] px-5 md:px-10 py-28">
      <Reveal>
        <p className="font-mono text-sm text-portal">04 — projetos</p>
        <h2 className="mt-2 text-4xl font-bold text-white md:text-5xl">Coisas que eu construí</h2>
        <p className="mt-3 max-w-xl text-neutral-400">Destaques primeiro, depois o resto do meu GitHub, do mais recente ao mais antigo.</p>
      </Reveal>

      <Reveal delay={100} className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Filtrar projetos">
        {categories.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={filter === c}
            onClick={() => setFilter(c)}
            className={`rounded-full border px-4 py-2 text-sm transition duration-300 ${
              filter === c
                ? "border-portal bg-portal text-black shadow-[0_0_24px_-4px] shadow-portal"
                : "border-white/15 text-neutral-300 hover:border-white/40 hover:text-white"
            }`}
          >
            {c} <span className="ml-1 font-mono text-xs opacity-60">{count(c)}</span>
          </button>
        ))}
      </Reveal>

      {error && (
        <p className="mt-10 text-neutral-400">
          Não consegui carregar os projetos agora.{" "}
          <a className="text-portal underline" href={`https://github.com/${GITHUB_USER}?tab=repositories`} target="_blank" rel="noreferrer">
            Veja no GitHub
          </a>
          .
        </p>
      )}

      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {!repos && !error &&
          Array.from({ length: 6 }, (_, i) => <li key={i} className="h-44 animate-pulse rounded-2xl border border-white/10 bg-white/[0.03]" />)}

        {shown?.map((r, i) => (
          <Reveal as="li" key={`${filter}-${r.id}`} delay={(i % 4) * 80}>
            <a
              href={r.html_url}
              target="_blank"
              rel="noreferrer"
              onMouseMove={onMove}
              className="spotlight group flex h-full flex-col rounded-2xl border border-white/10 bg-neutral-950/60 p-6 backdrop-blur-sm transition duration-500 hover:-translate-y-1.5 hover:border-portal/50 hover:shadow-[0_20px_60px_-20px] hover:shadow-portal/40"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex items-center gap-3">
                  <i className="fa-regular fa-folder-open text-2xl text-portal" aria-hidden />
                  {r.featured && <span className="rounded-full border border-portal/40 bg-portal/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-portal">destaque</span>}
                </span>
                <i className="fa-solid fa-arrow-up-right-from-square text-neutral-500 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" aria-hidden />
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">{r.title}</h3>
              <p className="mt-2 line-clamp-3 flex-1 text-sm text-neutral-400">{r.desc}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {r.stack.map((t) => (
                  <li key={t} className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[11px] text-neutral-300">{t}</li>
                ))}
              </ul>
              <div className="mt-5 flex items-center justify-between font-mono text-xs text-neutral-500">
                <span className="flex items-center gap-2">
                  {r.language && <span className="size-2.5 rounded-full" style={{ background: languageColor[r.language] ?? "#888" }} />}
                  {r.language ?? "—"}
                </span>
                <span>{date(r.pushed_at)}</span>
              </div>
            </a>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
