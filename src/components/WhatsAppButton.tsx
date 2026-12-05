import { WhatsAppGlyph } from "@/components/Icon";
import { site, whatsappLink } from "@/lib/site";

/** Botão flutuante de WhatsApp, presente em todas as páginas de (site). */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(`Olá! Vim pelo site da ${site.name}.`)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#157a5a] px-5 py-3.5 font-semibold text-white shadow-[var(--shadow-glow)] transition-transform hover:scale-[1.03] hover:bg-[#116a4e]"
    >
      <WhatsAppGlyph aria-hidden className="size-5" /> Fale no WhatsApp
    </a>
  );
}
