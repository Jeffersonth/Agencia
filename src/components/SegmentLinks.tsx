import { ArrowRight } from "lucide-react";
import { segments } from "@/content/segmentos";
import { cx } from "@/components/ui";

/** Links para a página de cada segmento (subdomínios próprios). */
export function SegmentLinks({ className }: { className?: string }) {
  return (
    <ul className={cx("grid gap-x-8 gap-y-1 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {segments.map((s) => (
        <li key={s.url}>
          <a href={s.url} className="group flex min-h-12 items-center justify-between gap-3 py-2 text-[0.98rem] font-medium text-ink transition-colors hover:text-sky">
            {s.link}
            <ArrowRight aria-hidden className="size-4 shrink-0 text-lilac transition-transform group-hover:translate-x-1" />
          </a>
        </li>
      ))}
    </ul>
  );
}
