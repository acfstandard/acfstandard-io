import type { ReactNode } from "react";

// Les étapes de la maquette (pages.css, .etapes), en colonne : un trait, des pastilles or numérotées
export function Steps({ children }: { children: ReactNode }) {
  return <ol className="relative my-10 [counter-reset:etape] before:absolute before:bottom-2 before:left-[13px] before:top-2 before:w-0.5 before:bg-white/15">{children}</ol>;
}

export function Step({ title, children }: { title: string; children: ReactNode }) {
  return (
    <li className="relative pb-9 pl-[52px] last:pb-0 [counter-increment:etape] before:absolute before:left-0 before:top-0 before:grid before:h-7 before:w-7 before:place-items-center before:rounded-full before:bg-gold before:text-[15px] before:font-bold before:text-navy-900 before:content-[counter(etape)]">
      <h3 className="mb-2 text-[22px] leading-tight text-white">{title}</h3>
      <div className="text-[16px] leading-relaxed text-navy-50">{children}</div>
    </li>
  );
}
