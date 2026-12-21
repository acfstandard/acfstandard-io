"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { findAdjacent } from "@/lib/docs-nav";

// Précédent et suivant, à la manière des liens « autres » de la maquette
export function PrevNext() {
  const locale = useLocale() as "en" | "fr";
  const { prev, next } = findAdjacent(usePathname());
  if (!prev && !next) return null;
  const mots = locale === "fr" ? { prev: "Page précédente", next: "Page suivante", nav: "Pages voisines" } : { prev: "Previous page", next: "Next page", nav: "Adjacent pages" };

  const carte = (href: string, label: string, titre: string, droite: boolean) => (
    <Link href={href} className={`group block py-6 ${droite ? "sm:pl-7 sm:text-right" : "sm:pr-7"}`}>
      <span className="block text-[15px] text-gr-2">{label}</span>
      <span className="mt-1.5 block text-[24px] font-bold leading-tight tracking-[-0.015em] text-white transition-colors [font-stretch:75%] group-hover:text-gold-light">
        {titre}
      </span>
    </Link>
  );

  return (
    <nav aria-label={mots.nav} className="mt-20 grid border-t border-white/15 sm:grid-cols-2 sm:divide-x sm:divide-white/15">
      {prev ? carte(prev.href, mots.prev, prev.title[locale], false) : <span />}
      {next ? carte(next.href, mots.next, next.title[locale], true) : <span />}
    </nav>
  );
}
