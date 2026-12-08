"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { CircleCheck, LoaderCircle } from "lucide-react";
import { WhatsAppCTA } from "@/components/ui";
import { site } from "@/lib/site";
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
      <div role="status" className="rounded-2xl border border-mint/30 bg-mint/10 p-7 text-center">
        <CircleCheck aria-hidden className="mx-auto size-11 text-mint" />
        <h3 className="mt-4 text-[1.35rem] font-bold">Recebemos sua mensagem.</h3>
        <p className="mt-2 text-[0.98rem]">A resposta chega no WhatsApp informado em até 24 horas. Se preferir adiantar, continue a conversa por lá.</p>
        <WhatsAppCTA message={summary} variant="wa" className="mt-6">
          Continuar no WhatsApp
        </WhatsAppCTA>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-[0.9rem] font-semibold text-ink">
          Nome
          <input name="nome" required autoComplete="name" className="campo" placeholder="Seu nome" />
        </label>
        <label className="block text-[0.9rem] font-semibold text-ink">
          WhatsApp
          <input name="whatsapp" required type="tel" inputMode="tel" autoComplete="tel" pattern="[\d\s\(\)\+\-]{10,20}" className="campo" placeholder="(11) 99999-9999" />
        </label>
      </div>
      <label className="block text-[0.9rem] font-semibold text-ink">
        O que você precisa
        <select name="interesse" defaultValue={interesses[0]} className="campo">
          {interesses.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label className="block text-[0.9rem] font-semibold text-ink">
        Mensagem
        <textarea name="mensagem" required rows={4} className="campo" placeholder="Ex.: tenho uma clínica e quero um site com agendamento pelo WhatsApp." />
      </label>
      {/* Campo-isca contra robôs: pessoas não o veem nem o preenchem. */}
      <input type="text" name="site" tabIndex={-1} autoComplete="off" hidden aria-hidden />
      <label className="flex items-start gap-3 text-[0.88rem]">
        <input type="checkbox" name="consentimento" value="sim" required className="mt-1 size-4 shrink-0 accent-violet" />
        <span>
          Concordo em ser contatado(a) pela {site.name} sobre este pedido, conforme a{" "}
          <Link href="/privacidade/" className="font-medium text-lilac underline underline-offset-2">
            Política de Privacidade
          </Link>
          .
        </span>
      </label>
      <button type="submit" disabled={status === "sending"} className="btn btn-primary btn-lg w-full">
        {status === "sending" && <LoaderCircle aria-hidden className="relative z-10 size-4 animate-spin" />}
        <span className="relative z-10">{status === "sending" ? "Enviando…" : "Enviar mensagem"}</span>
      </button>
      {status === "error" && (
        <div role="alert" className="rounded-2xl border border-sun/40 bg-sun/10 p-5 text-[0.94rem] text-ink">
          <p>Não conseguimos enviar agora. Mande a mesma mensagem pelo WhatsApp e respondemos por lá.</p>
          <WhatsAppCTA message={summary} variant="wa" className="mt-4">
            Enviar pelo WhatsApp
          </WhatsAppCTA>
        </div>
      )}
    </form>
  );
}
