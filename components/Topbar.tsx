"use client";

import { useEffect, useRef } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { docsNav } from "@/lib/docs-nav";
import { SearchTrigger } from "./SearchModal";

type L = "en" | "fr";

const LIENS = [
  { href: "/docs/introduction", actif: "/docs", fr: "Docs", en: "Docs" },
  { href: "/tools", actif: "/tools", fr: "Outils", en: "Tools" },
  { href: "/doctrine/principles", actif: "/doctrine", fr: "Doctrine", en: "Doctrine" },
  { href: "/mappings", actif: "/mappings", fr: "Correspondances", en: "Mappings" },
  { href: "/whitepaper", actif: "/whitepaper", fr: "Livre blanc", en: "Whitepaper" },
] as const;

const MOTS = {
  fr: { nav: "Navigation principale", installer: "Installer acf-mcp", menu: "Menu", fermer: "Fermer", langue: "English version", autre: "EN" },
  en: { nav: "Main navigation", installer: "Install acf-mcp", menu: "Menu", fermer: "Close", langue: "Version française", autre: "FR" },
};

export function Marque() {
  return (
    <Link href="/" className="marque">
      <img src="/acf-logo-barre.png" alt="ACF, Agentic Commerce Framework" width={280} height={38} />
      <span className="marque-r" aria-hidden="true">®</span>
    </Link>
  );
}

export function Topbar() {
  const locale = useLocale() as L;
  const pathname = usePathname();
  const m = MOTS[locale];
  const tiroir = useRef<HTMLDialogElement>(null);

  // une page ouverte depuis le tiroir le referme
  useEffect(() => tiroir.current?.close(), [pathname]);

  return (
    <header data-barre className="sticky top-0 z-40 border-b border-white/10 bg-navy-900">
      <a href="#contenu" className="saut">
        {locale === "fr" ? "Aller au contenu" : "Skip to content"}
      </a>
      <div className="mx-auto flex h-[72px] max-w-page items-center gap-3 px-[var(--marge)]">
        <Marque />

        <nav aria-label={m.nav} className="ml-8 hidden items-center gap-6 min-[1400px]:flex">
          {LIENS.map((l) => {
            const ici = pathname.startsWith(l.actif);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={ici ? "page" : undefined}
                className={`whitespace-nowrap py-3 text-[16px] underline-offset-[6px] transition-colors hover:text-white hover:underline ${
                  ici ? "text-white underline decoration-gold decoration-2" : "text-gr-2"
                }`}
              >
                {l[locale]}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <SearchTrigger />
          <Link
            href={pathname}
            locale={locale === "en" ? "fr" : "en"}
            lang={locale === "en" ? "fr" : "en"}
            aria-label={m.langue}
            className="flex h-11 min-w-[44px] items-center justify-center text-[15px] max-[479px]:hidden font-semibold text-gr-2 transition-colors hover:text-white"
          >
            {m.autre}
          </Link>
          <Link href="/docs/quickstart" className="btn btn-or hidden !min-h-[44px] !px-5 lg:inline-flex">
            {m.installer}
          </Link>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => tiroir.current?.showModal()}
            className="min-h-[44px] px-1 text-[16px] font-semibold text-white min-[1400px]:hidden"
          >
            {m.menu}
          </button>
        </div>
      </div>

      <dialog ref={tiroir} className="tiroir" aria-label={m.menu}>
        <div className="px-[var(--marge)] pb-10">
          <div className="flex h-[72px] items-center justify-between">
            <Marque />
            <button type="button" onClick={() => tiroir.current?.close()} className="min-h-[44px] text-[17px] font-semibold text-white">
              {m.fermer}
            </button>
          </div>
          <nav aria-label={m.nav}>
            <ul>
              {LIENS.map((l) => (
                <li key={l.href} className="border-b border-white/15">
                  <Link href={l.href} className="flex min-h-[60px] items-center text-[28px] font-bold leading-none tracking-[-0.015em] [font-stretch:75%]">
                    {l[locale]}
                  </Link>
                </li>
              ))}
            </ul>
            {docsNav.map((g) => (
              <details key={g.title.en} className="group border-b border-white/15" open={g.items.some((i) => i.href === pathname)}>
                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between text-[18px] font-semibold text-gold-light [&::-webkit-details-marker]:hidden">
                  {g.title[locale]}
                  <span aria-hidden="true" className="mr-1.5 h-2 w-2 -translate-y-0.5 rotate-45 border-b-2 border-r-2 border-current transition-transform group-open:translate-y-0.5 group-open:rotate-[225deg]" />
                </summary>
                <ul className="pb-3">
                  {g.items.map((i) => (
                    <li key={i.href}>
                      <Link
                        href={i.href}
                        aria-current={i.href === pathname ? "page" : undefined}
                        className={`flex min-h-[44px] items-center text-[16px] ${i.href === pathname ? "text-white underline decoration-gold decoration-2 underline-offset-[6px]" : "text-gr-2"}`}
                      >
                        {i.title[locale]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </nav>
          <Link href="/docs/quickstart" className="btn btn-or mt-8 w-full">
            {m.installer}
          </Link>
          <Link
            href={pathname}
            locale={locale === "en" ? "fr" : "en"}
            lang={locale === "en" ? "fr" : "en"}
            className="mt-3 flex min-h-[44px] items-center justify-center text-[17px] font-semibold text-gr-2 min-[480px]:hidden"
          >
            {m.langue}
          </Link>
        </div>
      </dialog>
    </header>
  );
}
