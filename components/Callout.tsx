import type { ReactNode } from "react";

type Variant = "info" | "warning" | "danger" | "tip";

// Un panneau à bord plein, teinté par son sens : or pour l'attention, rouge pour le danger, vert pour l'astuce
const STYLES: Record<Variant, { cadre: string; titre: string; icone: ReactNode }> = {
  info: {
    cadre: "shadow-[inset_0_0_0_1px_rgba(255,255,255,0.18)]",
    titre: "text-white",
    icone: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>,
  },
  warning: {
    cadre: "shadow-[inset_0_0_0_1px_rgba(201,168,76,0.55)]",
    titre: "text-gold-light",
    icone: <><path d="M12 4 2.8 19.5h18.4Z" /><path d="M12 10v4M12 17h.01" /></>,
  },
  danger: {
    cadre: "shadow-[inset_0_0_0_1px_rgba(255,107,100,0.55)]",
    titre: "text-[#ff8a84]",
    icone: <><circle cx="12" cy="12" r="9" /><path d="m9 9 6 6M15 9l-6 6" /></>,
  },
  tip: {
    cadre: "shadow-[inset_0_0_0_1px_rgba(75,224,160,0.45)]",
    titre: "text-[#7debbd]",
    icone: <path d="m5 12.5 4.5 4.5L19 7" />,
  },
};

const TITRES: Record<Variant, { en: string; fr: string }> = {
  info: { en: "Note", fr: "À savoir" },
  warning: { en: "Warning", fr: "Attention" },
  danger: { en: "Danger", fr: "Danger" },
  tip: { en: "Tip", fr: "Astuce" },
};

export function Callout({
  variant = "info",
  title,
  locale = "en",
  children,
}: {
  variant?: Variant;
  title?: string;
  locale?: "en" | "fr";
  children: ReactNode;
}) {
  const s = STYLES[variant];
  return (
    <aside className={`my-8 rounded-[10px] bg-navy-700/60 px-6 py-5 ${s.cadre}`}>
      <p className={`flex items-center gap-2.5 text-[16px] font-semibold ${s.titre}`}>
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {s.icone}
        </svg>
        {title ?? TITRES[variant][locale]}
      </p>
      <div className="callout-body mt-2 text-[16px] leading-relaxed text-navy-50">{children}</div>
    </aside>
  );
}
