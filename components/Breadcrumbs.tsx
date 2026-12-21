"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { docsNav } from "@/lib/docs-nav";

// Le fil d'Ariane ; une page hors du menu latéral prend sa rubrique dans `fallback`
export function Breadcrumbs({ fallback }: { fallback?: string }) {
  const locale = useLocale() as "en" | "fr";
  const pathname = usePathname();
  const group = docsNav.find((g) => g.items.some((i) => i.href === pathname));
  const item = group?.items.find((i) => i.href === pathname);
  const section = group?.title[locale] ?? fallback;
  if (!section) return null;

  return (
    <nav aria-label={locale === "fr" ? "Fil d’Ariane" : "Breadcrumbs"} className="mb-5 text-[15px] text-gr">
      <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
        <li>
          <Link href="/" className="hover:text-white">
            {locale === "fr" ? "Accueil" : "Home"}
          </Link>
        </li>
        <li aria-hidden="true" className="text-white/30">/</li>
        <li className={item ? "" : "text-gr-2"}>{section}</li>
        {item && (
          <>
            <li aria-hidden="true" className="text-white/30">/</li>
            <li aria-current="page" className="text-gr-2">
              {item.title[locale]}
            </li>
          </>
        )}
      </ol>
    </nav>
  );
}
