"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarCheck, CheckCheck, UserCheck } from "lucide-react";

type Fala = { de: "cliente" | "agente" | "acao"; texto: string };

/** Conversa de exemplo (clínica fictícia). O agente real é treinado com os dados de cada empresa. */
const CONVERSA: Fala[] = [
  { de: "cliente", texto: "Oi! Vocês atendem no sábado? Queria marcar uma avaliação." },
  { de: "acao", texto: "Entendendo o pedido · consultando horários" },
  { de: "agente", texto: "Oi! Atendemos, sim: sábado, das 8h às 13h. Posso ver um horário para você. Qual é o seu nome?" },
  { de: "cliente", texto: "Sou a Marina." },
  { de: "acao", texto: "Registrando o contato · consultando a agenda" },
  { de: "agente", texto: "Prazer, Marina! Tenho sábado às 9h ou às 10h. A avaliação dura 40 minutos. Qual fica melhor?" },
  { de: "cliente", texto: "Às 10h, por favor." },
  { de: "acao", texto: "Agendando · enviando confirmação" },
  { de: "agente", texto: "Agendado: sábado, às 10h. Enviei a confirmação e mando um lembrete na sexta. Precisa de mais alguma coisa?" },
  { de: "cliente", texto: "Só isso, obrigada!" },
];

const CURTA: Fala[] = [
  { de: "cliente", texto: "Oi! Vocês atendem sábado?" },
  { de: "agente", texto: "Atendemos, sim! Das 8h às 13h. Quer que eu veja um horário?" },
  { de: "cliente", texto: "Quero, de manhã." },
  { de: "agente", texto: "Agendado: sábado, às 10h. Até lá!" },
];

type Estado = { prontas: number; parcial: string; digitando: number | null };

/**
 * Mostra a conversa fala a fala, com o agente "digitando", e recomeça em laço.
 * Só começa depois que a página termina de carregar e fica pausada enquanto
 * o balão está fora da tela, para não disputar o processador com o resto.
 */
function useConversa(falas: Fala[], velocidade = 16) {
  const caixa = useRef<HTMLDivElement>(null);
  const [estado, setEstado] = useState<Estado>({ prontas: falas.length, parcial: "", digitando: null });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const alvo = caixa.current;
    if (!alvo) return;
    let cancelado = false;
    let visivel = false;
    let acordar: (() => void) | null = null;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const pausa = (ms: number) => new Promise<void>((ok) => timers.push(setTimeout(ok, ms)));
    const quandoVisivel = () =>
      visivel || cancelado ? Promise.resolve() : new Promise<void>((ok) => (acordar = ok));
    const espera = async (ms: number) => {
      await pausa(ms);
      await quandoVisivel();
    };

    const io = new IntersectionObserver(([entrada]) => {
      visivel = entrada.isIntersecting;
      if (visivel && acordar) {
        acordar();
        acordar = null;
      }
    });
    io.observe(alvo);

    const carregou = () =>
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((ok) => window.addEventListener("load", () => ok(), { once: true }));

    async function rodar() {
      await carregou();
      await espera(1200);
      while (!cancelado) {
        setEstado({ prontas: 0, parcial: "", digitando: null });
        await espera(700);
        for (let i = 0; i < falas.length && !cancelado; i++) {
          const fala = falas[i];
          if (fala.de === "agente") {
            for (let c = 1; c <= fala.texto.length && !cancelado; c++) {
              setEstado({ prontas: i, parcial: fala.texto.slice(0, c), digitando: i });
              await espera(velocidade);
            }
            setEstado({ prontas: i + 1, parcial: "", digitando: null });
            await espera(950);
          } else {
            setEstado({ prontas: i + 1, parcial: "", digitando: null });
            await espera(fala.de === "acao" ? 900 : 750);
          }
        }
        await espera(3600);
      }
    }
    rodar();
    return () => {
      cancelado = true;
      io.disconnect();
      timers.forEach(clearTimeout);
      acordar?.();
    };
  }, [falas, velocidade]);

  return { estado, caixa };
}

function Baloes({ falas, estado, pequeno }: { falas: Fala[]; estado: Estado; pequeno?: boolean }) {
  const tamanho = pequeno ? "text-[0.78rem] leading-snug" : "text-[0.92rem]";
  return (
    <>
      {falas.map((fala, i) => {
        const digitando = estado.digitando === i;
        if (!(i < estado.prontas || digitando)) return null;
        const texto = digitando ? estado.parcial : fala.texto;
        if (fala.de === "acao") {
          return (
            <div key={i} className="anim-balao flex justify-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[0.72rem] text-mute">
                <span className="anim-ponto size-1.5 rounded-full bg-mint" />
                {texto}
              </span>
            </div>
          );
        }
        const cliente = fala.de === "cliente";
        return (
          <div key={i} className={`anim-balao flex ${cliente ? "justify-end" : "justify-start"}`}>
            <span
              className={`max-w-[84%] rounded-2xl px-3.5 py-2 ${tamanho} ${
                cliente ? "rounded-br-sm bg-[#1f7a52] text-white" : "rounded-bl-sm bg-white/[0.09] text-ink ring-1 ring-white/10"
              }`}
            >
              {texto}
              {digitando && <span className="anim-cursor ml-0.5 text-lilac">▍</span>}
              {cliente && <CheckCheck aria-hidden className="ml-1.5 inline size-3.5 translate-y-[-1px] text-[#9fe8c2]" />}
            </span>
          </div>
        );
      })}
    </>
  );
}

function Cabecalho({ pequeno }: { pequeno?: boolean }) {
  return (
    <div className={`flex items-center gap-2.5 ${pequeno ? "border-b border-white/10 px-3.5 py-2.5" : "px-5 py-4"}`}>
      <span className={`relative inline-flex shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#7c4dff,#4d7cff)] font-[family-name:var(--font-display)] font-bold text-white ${pequeno ? "size-8 text-xs" : "size-10 text-sm"}`}>
        IA
      </span>
      <div className="leading-tight">
        <p className={`font-semibold text-ink ${pequeno ? "text-[0.8rem]" : "text-[0.95rem]"}`}>Agente de IA</p>
        <p className="flex items-center gap-1.5 text-[0.7rem] text-mute">
          <span className="size-1.5 rounded-full bg-mint shadow-[0_0_8px_#8affd6]" /> online · responde em segundos
        </p>
      </div>
    </div>
  );
}

/** Celular do hero: conversa curta em laço. */
export function HeroChat() {
  const { estado, caixa } = useConversa(CURTA, 22);
  return (
    <div ref={caixa} className="overflow-hidden rounded-[1.7rem] border border-white/15 bg-[#0d0c26] shadow-[var(--shadow-float)]" aria-hidden>
      <Cabecalho pequeno />
      <div className="flex h-[13.5rem] flex-col justify-end gap-2 p-3">
        <Baloes falas={CURTA} estado={estado} pequeno />
      </div>
    </div>
  );
}

/** Demonstração completa da seção de agentes: conversa + o que o agente fez. */
export function ChatDemo() {
  const { estado, caixa } = useConversa(CONVERSA);
  const feitos = [
    { icon: UserCheck, texto: "Contato registrado", a_partir: 5 },
    { icon: CalendarCheck, texto: "Horário agendado", a_partir: 8 },
    { icon: CheckCheck, texto: "Confirmação enviada", a_partir: 9 },
  ];
  return (
    <div ref={caixa} className="aro">
      <div className="relative overflow-hidden rounded-[var(--radius-card)] bg-[#0d0c26]">
        <div className="flex items-center justify-between border-b border-white/10 pr-5">
          <Cabecalho />
          <span className="rounded-full bg-violet/25 px-2.5 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-lilac">demonstração</span>
        </div>
        <div className="flex h-[24rem] flex-col justify-end gap-2.5 overflow-hidden p-5" aria-label="Conversa de exemplo entre um cliente e o agente de IA">
          <Baloes falas={CONVERSA} estado={estado} />
        </div>
        <ul className="grid gap-2 border-t border-white/10 p-4 sm:grid-cols-3">
          {feitos.map(({ icon: I, texto, a_partir }) => {
            const feito = estado.prontas >= a_partir;
            return (
              <li
                key={texto}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-[0.8rem] transition-all duration-500 ${
                  feito ? "border-mint/40 bg-mint/10 text-mint" : "border-white/10 bg-white/[0.03] text-dim"
                }`}
              >
                <I aria-hidden className="size-4 shrink-0" />
                {texto}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
