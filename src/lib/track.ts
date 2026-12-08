/** Eventos de conversão do GA4 (clique no WhatsApp e envio do formulário). */
type Gtag = (...args: unknown[]) => void;

export function track(event: string, params: Record<string, string | number> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  gtag?.("event", event, { page_path: window.location.pathname, ...params });
}
