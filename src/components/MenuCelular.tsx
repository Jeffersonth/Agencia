"use client";

import { useRef } from "react";
import { Menu } from "lucide-react";

/** Menu do celular: um <details> (abre sem JavaScript) que se fecha ao tocar em um link. */
export function MenuCelular({ itens }: { itens: { href: string; label: string }[] }) {
  const ref = useRef<HTMLDetailsElement>(null);
  return (
    <details ref={ref} className="group relative lg:hidden">
      <summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-ink [&::-webkit-details-marker]:hidden" aria-label="Abrir menu">
        <Menu aria-hidden className="size-5" />
      </summary>
      <nav aria-label="Menu" className="glass absolute right-0 top-[calc(100%+0.6rem)] w-64 !bg-[#0b0a24] p-2 shadow-[var(--shadow-float)]">
        <ul>
          {itens.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => ref.current?.removeAttribute("open")} className="block rounded-xl px-4 py-3 font-medium text-ink hover:bg-white/10">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
