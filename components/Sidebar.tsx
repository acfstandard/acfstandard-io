"use client";

import { useEffect, useRef } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { docsNav } from "@/lib/docs-nav";

export function Sidebar() {
  const locale = useLocale() as "en" | "fr";
  const pathname = usePathname();
  const zone = useRef<HTMLElement>(null);

  // la page ouverte reste visible dans le menu, même tout en bas de la liste
  useEffect(() => {
    zone.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: "nearest" });
  }, [pathname]);

  return (
    <aside
      ref={zone}
      data-menu
      className="sticky top-[72px] hidden h-[calc(100vh-72px)] w-[264px] shrink-0 overflow-y-auto overscroll-contain py-10 pr-6 [scrollbar-width:thin] lg:block"
    >
      <nav aria-label={locale === "fr" ? "Sommaire de la documentation" : "Documentation contents"} className="space-y-8">
        {docsNav.map((group) => (
          <div key={group.title.en}>
            <p className="mb-2.5 text-[15px] font-semibold text-gold-light">{group.title[locale]}</p>
            <ul className="border-l border-white/15">
              {group.items.map((item) => {
                const ici = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={ici ? "page" : undefined}
                      className={`-ml-px block border-l-2 py-[7px] pl-4 text-[15px] leading-snug transition-colors ${
                        ici
                          ? "border-gold text-white"
                          : "border-transparent text-gr-2 hover:border-white/40 hover:text-white"
                      } ${item.title.en.startsWith("acf.") ? "font-mono text-[14px] [overflow-wrap:anywhere]" : ""}`}
                    >
                      {item.title[locale]}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
