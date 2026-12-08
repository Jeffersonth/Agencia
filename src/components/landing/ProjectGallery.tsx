"use client";

import { useState, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { projectFilters, projects, type ProjectKind } from "@/content/landing";

/** Galeria de projetos com filtro por tipo. Ao passar o mouse, a página rola dentro da moldura. */
export function ProjectGallery() {
  const [filtro, setFiltro] = useState<ProjectKind | "todos">("todos");
  const visiveis = projects.filter((p) => filtro === "todos" || p.kind === filtro);

  return (
    <div>
      <div role="tablist" aria-label="Filtrar projetos por tipo" className="flex flex-wrap gap-2">
        {projectFilters.map((f) => {
          const ativo = f.key === filtro;
          return (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={ativo}
              onClick={() => setFiltro(f.key)}
              className={`rounded-full border px-4 py-2 text-[0.9rem] font-medium transition-all ${
                ativo ? "border-transparent bg-[linear-gradient(120deg,#7c4dff,#4d7cff)] text-white shadow-[var(--shadow-glow)]" : "border-white/12 bg-white/[0.04] text-mute hover:border-white/30 hover:text-ink"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* No celular, a galeria vira uma faixa que desliza para o lado. */}
      <ul className="-mx-[18px] mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[18px] pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
        {visiveis.map((p) => {
          const corpo = (
            <>
              <div className="tela-hover relative h-60 overflow-hidden rounded-t-[calc(var(--radius-card)-1px)] bg-night-2" style={{ "--janela": "15rem" } as CSSProperties}>
                <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#0d0c26] px-3 py-2">
                  <span className="size-2 rounded-full bg-[#ff5f57]" />
                  <span className="size-2 rounded-full bg-[#febc2e]" />
                  <span className="size-2 rounded-full bg-[#28c840]" />
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/projetos/${p.slug}.webp`} alt={p.alt} loading="lazy" decoding="async" width={480} height={2550} className="block h-auto w-full" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-lilac">{p.kindLabel}</p>
                <h3 className="mt-2 flex items-center gap-1.5 text-[1.15rem] font-bold">
                  {p.name}
                  {p.url && <ArrowUpRight aria-hidden className="size-4 text-mute transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />}
                </h3>
                <p className="mt-0.5 text-[0.85rem] text-dim">{p.sector}</p>
                <p className="mt-3 text-[0.9rem] leading-relaxed">{p.text}</p>
                {p.url && <span className="mt-auto pt-4 text-[0.85rem] font-semibold text-sky">Ver o site no ar</span>}
              </div>
            </>
          );
          return (
            <li key={p.slug} className="anim-balao w-[80%] shrink-0 snap-start sm:w-auto">
              {p.url ? (
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="glass spot group flex h-full flex-col hover:-translate-y-1">
                  {corpo}
                </a>
              ) : (
                <div className="glass spot group flex h-full flex-col">{corpo}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
