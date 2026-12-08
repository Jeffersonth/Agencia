"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { BotaoWhatsApp } from "@/components/Marca";
import { site, whatsappLink } from "@/lib/site";
import { track } from "@/lib/track";

type Status = "idle" | "sending" | "ok" | "error";

const interesses = ["Site institucional", "Loja virtual", "Site dinâmico", "Agente de IA", "Site + agente de IA"];

/** Formulário de contato: entrega em /api/lead e, se algo falhar, oferece o WhatsApp com a mensagem pronta. */
export function LeadForm({ origin }: { origin: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [summary, setSummary] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setSummary(`Olá! Sou ${data.nome} e quero um orçamento (${data.interesse}). ${data.mensagem}`);
    setStatus("sending");
    try {
      const res = await fetch("/api/lead/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, origem: origin }),
      });
      if (!res.ok) throw new Error(String(res.status));
      track("generate_lead", { origem: origin });
      form.reset();
      setStatus("ok");
    } catch {
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <div role="status" className="formulario-ok">
        <h3>Recebemos sua mensagem.</h3>
        <p>A resposta chega no WhatsApp informado em até 24 horas. Se preferir adiantar, continue a conversa por lá.</p>
        <p>
          <a className="link" href={whatsappLink(summary)} target="_blank" rel="noopener noreferrer">
            Continuar no WhatsApp
          </a>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="formulario in">
      <div className="dupla">
        <label>
          Nome
          <input name="nome" required autoComplete="name" placeholder="Seu nome" />
        </label>
        <label>
          WhatsApp
          <input
            name="whatsapp"
            required
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            pattern="[\d\s\(\)\+\-]{10,20}"
            placeholder="(11) 99999-9999"
          />
        </label>
      </div>
      <label>
        O que você precisa
        <select name="interesse" defaultValue={interesses[0]}>
          {interesses.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label>
        Mensagem
        <textarea name="mensagem" required rows={4} placeholder="Ex.: tenho uma clínica e quero um site com agendamento pelo WhatsApp." />
      </label>
      {/* Campo-isca contra robôs: pessoas não o veem nem o preenchem. */}
      <input type="text" name="site" tabIndex={-1} autoComplete="off" hidden aria-hidden />
      <label className="consente">
        <input type="checkbox" name="consentimento" value="sim" required />
        <span>
          Concordo em ser contatado(a) pela {site.name} sobre este pedido, conforme a{" "}
          <Link href="/privacidade/" className="link">
            Política de Privacidade
          </Link>
          .
        </span>
      </label>
      <button type="submit" className="btn" disabled={status === "sending"}>
        {status === "sending" ? "Enviando…" : "Enviar mensagem"}
      </button>
      {status === "error" && (
        <div role="alert" className="erro">
          <p>Não conseguimos enviar agora. Mande a mesma mensagem pelo WhatsApp e respondemos por lá.</p>
          <BotaoWhatsApp href={whatsappLink(summary)}>Enviar pelo WhatsApp</BotaoWhatsApp>
        </div>
      )}
    </form>
  );
}
