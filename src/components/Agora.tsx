"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const ABRE = 9 * 60;
const FECHA = 18 * 60;
const PADRAO = 23 * 60 + 47;

const doisDigitos = (n: number) => String(n).padStart(2, "0");
const hora = (min: number) => `${doisDigitos(Math.floor(min / 60) % 24)}:${doisDigitos(min % 60)}`;
const faseDe = (min: number) => (min >= 6 * 60 && min < 18 * 60 ? "dia" : "noite");

function agoraEmMinutos() {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
}

function espera(min: number) {
  const total = min < ABRE ? ABRE - min : 24 * 60 - min + ABRE;
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (h === 0) return `${m} min`;
  return m === 0 ? `${h} h` : `${h} h ${m} min`;
}

/** Troca a fase da página (dia/noite). Onde o navegador permite, a fase nova abre em círculo. */
function aplicarFase(fase: string, origem?: { x: number; y: number }) {
  const raiz = document.documentElement;
  if (raiz.dataset.fase === fase) return;
  const trocar = () => {
    raiz.dataset.fase = fase;
  };
  const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || semMovimento) return trocar();
  if (origem) {
    raiz.style.setProperty("--vx", `${origem.x}px`);
    raiz.style.setProperty("--vy", `${origem.y}px`);
  }
  document.startViewTransition(trocar);
}

/**
 * O elemento vivo da página: o relógio do visitante. Mostra o que acontece com uma
 * mensagem enviada a esta hora e, ao arrastar, a página amanhece ou anoitece.
 */
export function Agora() {
  const [min, setMin] = useState(PADRAO);
  const [aoVivo, setAoVivo] = useState(true);
  const campo = useRef<HTMLInputElement>(null);

  // A hora real só existe no navegador: o HTML estático sai com 23:47.
  useEffect(() => {
    if (!aoVivo) return;
    const acertar = () => setMin(agoraEmMinutos());
    acertar();
    const id = setInterval(acertar, 20_000);
    return () => clearInterval(id);
  }, [aoVivo]);

  function posicaoDoRelogio() {
    const el = campo.current;
    if (!el) return undefined;
    const r = el.getBoundingClientRect();
    return { x: r.left + (r.width * Number(el.value)) / 1439, y: r.top + r.height / 2 };
  }

  function mudar(valor: number) {
    setAoVivo(false);
    setMin(valor);
    aplicarFase(faseDe(valor), posicaoDoRelogio());
  }

  function voltar() {
    const agora = agoraEmMinutos();
    setAoVivo(true);
    setMin(agora);
    aplicarFase(faseDe(agora), posicaoDoRelogio());
  }

  const aberto = min >= ABRE && min < FECHA;

  return (
    <section id="agora" className="agora wrap" data-in>
      <h2 className="poster in">
        Uma mensagem às <span className="tnum">{hora(min)}</span>
      </h2>

      <div className="relogio in" style={{ "--i": 1 } as CSSProperties} data-ui>
        <label htmlFor="relogio">
          <span>Arraste para mudar a hora</span>
          {!aoVivo && (
            <button type="button" className="voltar link" onClick={voltar}>
              Voltar para agora
            </button>
          )}
        </label>
        <input
          ref={campo}
          id="relogio"
          type="range"
          min={0}
          max={1439}
          step={1}
          value={min}
          aria-valuetext={hora(min)}
          onChange={(e) => mudar(Number(e.target.value))}
        />
        <div className="horas" aria-hidden>
          <span>0h</span>
          <span>6h</span>
          <span>12h</span>
          <span>18h</span>
          <span>24h</span>
        </div>
      </div>

      <div className="agora-par" aria-live="polite">
        <div className="sem in" style={{ "--i": 2 } as CSSProperties}>
          <p className="numeral">{aberto ? "Na fila" : espera(min)}</p>
          <p>
            {aberto
              ? "Sem a Soluna, ela espera a equipe ficar livre. Quem tem pressa chama o concorrente."
              : "Sem a Soluna, é a espera numa empresa que abre às 9h. Até lá, o cliente já chamou o concorrente."}
          </p>
        </div>
        <div className="com in" style={{ "--i": 3 } as CSSProperties}>
          <p className="numeral">Segundos</p>
          <p>Com o agente de IA da Soluna, a resposta sai na hora, às 14h ou às 3 da manhã.</p>
        </div>
      </div>

      <p className="nota in" style={{ "--i": 4 } as CSSProperties}>
        Conta feita para um horário comercial das 9h às 18h.
      </p>
    </section>
  );
}
