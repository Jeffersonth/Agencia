"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Camada de movimento: revela as partes de cada seção quando ela entra na tela,
 * conta os preços uma vez e mostra o botão flutuante depois da primeira dobra.
 * O conteúdo só fica escondido enquanto a classe "js" está no <html>; o script
 * do <head> a remove sozinho se este componente não assumir.
 */
export function Movimento() {
  const rota = usePathname();

  useEffect(() => {
    const raiz = document.documentElement;
    (window as unknown as { __movimento?: boolean }).__movimento = true;
    raiz.classList.add("js");

    const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const entradas = new IntersectionObserver(
      (lista) => {
        for (const item of lista) {
          if (!item.isIntersecting) continue;
          item.target.classList.add("is-in");
          entradas.unobserve(item.target);
          item.target.querySelectorAll<HTMLElement>("[data-conta]").forEach((el) => contar(el, semMovimento));
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );
    document.querySelectorAll("[data-in]").forEach((el) => entradas.observe(el));

    // O botão flutuante aparece quando a primeira dobra sai e some quando o fecho da página entra.
    const dobra = document.querySelector("[data-dobra]");
    const saiu = new IntersectionObserver(([item]) => raiz.toggleAttribute("data-rolou", !item.isIntersecting));
    if (dobra) saiu.observe(dobra);

    // O botão sai de cena perto de quem já tem a própria chamada (preços, quem faz, fecho):
    // vale a faixa de baixo da tela mais meia tela adiante, para ele nunca cobrir um texto grande.
    const perto = new Set<Element>();
    const chegou = new IntersectionObserver(
      (lista) => {
        for (const item of lista) {
          if (item.isIntersecting) perto.add(item.target);
          else perto.delete(item.target);
        }
        raiz.toggleAttribute("data-fim", perto.size > 0);
      },
      { rootMargin: "-78% 0px 50% 0px" },
    );
    document.querySelectorAll("[data-sem-flutuante]").forEach((el) => chegou.observe(el));

    return () => {
      entradas.disconnect();
      saiu.disconnect();
      chegou.disconnect();
      raiz.removeAttribute("data-rolou");
      raiz.removeAttribute("data-fim");
    };
  }, [rota]);

  return null;
}

/** Sobe o número de zero até o valor final, uma vez. */
function contar(el: HTMLElement, semMovimento: boolean) {
  const alvo = Number(el.dataset.conta);
  if (!alvo || semMovimento) return;
  const inicio = performance.now();
  const duracao = 1100;
  const passo = (agora: number) => {
    const t = Math.min(1, (agora - inicio) / duracao);
    const suave = 1 - Math.pow(1 - t, 4);
    el.textContent = Math.round(alvo * suave).toLocaleString("pt-BR");
    if (t < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}
