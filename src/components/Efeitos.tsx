"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Camada de efeitos da página, em um único componente:
 * - revela os blocos marcados com data-reveal quando entram na tela;
 * - conta os números marcados com data-conta;
 * - faz a luz dos cards (.spot) seguir o cursor;
 * - avisa o <html> quando a página rolou (cabeçalho de vidro e WhatsApp flutuante).
 */
export function Efeitos() {
  const rota = usePathname();

  useEffect(() => {
    const raiz = document.documentElement;
    (window as unknown as { __efeitos?: boolean }).__efeitos = true;
    raiz.classList.add("js");

    const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const entradas = new IntersectionObserver(
      (lista) => {
        for (const item of lista) {
          if (!item.isIntersecting) continue;
          const el = item.target as HTMLElement;
          el.classList.add("is-in");
          entradas.unobserve(el);
          if (el.dataset.conta) contar(el, semMovimento);
          el.querySelectorAll<HTMLElement>("[data-conta]").forEach((n) => contar(n, semMovimento));
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => entradas.observe(el));

    const aoRolar = () => raiz.toggleAttribute("data-rolou", window.scrollY > 24);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });

    const aoMover = (e: PointerEvent) => {
      const card = (e.target as HTMLElement).closest?.<HTMLElement>(".spot");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", aoMover, { passive: true });

    return () => {
      entradas.disconnect();
      window.removeEventListener("scroll", aoRolar);
      document.removeEventListener("pointermove", aoMover);
    };
  }, [rota]);

  return null;
}

/** Sobe o número de zero até o valor final, uma vez. */
function contar(el: HTMLElement, semMovimento: boolean) {
  const alvo = Number(el.dataset.conta);
  if (!alvo || semMovimento || el.dataset.contou) return;
  el.dataset.contou = "1";
  const inicio = performance.now();
  const duracao = 1400;
  const passo = (agora: number) => {
    const t = Math.min(1, (agora - inicio) / duracao);
    const suave = 1 - Math.pow(1 - t, 4);
    el.textContent = Math.round(alvo * suave).toLocaleString("pt-BR");
    if (t < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}
