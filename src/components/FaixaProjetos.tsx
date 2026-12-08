import { projects, type Project } from "@/content/landing";

/** Todas as capturas têm ~2550 px de altura; a largura declarada só reserva o espaço. */
export const tela = { width: 480, height: 2550 };

function Tela({ p, oculto }: { p: Project; oculto?: boolean }) {
  const janela = (
    <span className="janela">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/projetos/${p.slug}.webp`} alt={oculto ? "" : p.alt} loading="lazy" decoding="async" {...tela} />
    </span>
  );
  return (
    <li>
      <figure>
        {p.url ? (
          <a href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={oculto ? -1 : undefined}>
            {janela}
          </a>
        ) : (
          janela
        )}
        <figcaption>
          <span>{p.name}</span>
          <span>
            {p.kind} · {p.sector}
          </span>
        </figcaption>
      </figure>
    </li>
  );
}

/**
 * Faixa de projetos em movimento contínuo. A lista é repetida uma vez (escondida de
 * leitores de tela) para o laço não ter emenda; passar o mouse pausa a faixa e rola
 * a captura dentro da moldura.
 */
export function FaixaProjetos() {
  return (
    <div className="faixa marquee">
      <div className="faixa-trilho">
        <ul>
          {projects.map((p) => (
            <Tela key={p.slug} p={p} />
          ))}
        </ul>
        <ul aria-hidden>
          {projects.map((p) => (
            <Tela key={p.slug} p={p} oculto />
          ))}
        </ul>
      </div>
    </div>
  );
}
