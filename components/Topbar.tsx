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
  fr: { nav: "Navigation principale", docs: "Documentation", installer: "Installer acf-mcp", menu: "Menu", fermer: "Fermer", langue: "English version", autre: "EN", github: "acf-mcp sur GitHub" },
  en: { nav: "Main navigation", docs: "Documentation", installer: "Install acf-mcp", menu: "Menu", fermer: "Close", langue: "Version française", autre: "FR", github: "acf-mcp on GitHub" },
};

export function Marque({ docs }: { docs?: string }) {
  return (
    <Link href="/" className="marque">
      <img src="/acf-lettres.png" alt="ACF" width={94} height={35} />
      <span>
        Agentic Commerce
        <br />
        Framework
      </span>
      {docs && (
        <span className="ml-1 hidden border-l border-white/25 pl-4 text-[17px] font-semibold tracking-normal text-gr-2 [font-stretch:100%] sm:inline min-[1360px]:max-[1559px]:hidden">
          {docs}
        </span>
      )}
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
        <Marque docs={m.docs} />

        <nav aria-label={m.nav} className="ml-8 hidden items-center gap-6 min-[1360px]:flex">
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
          <a
            href="https://github.com/acfstandard/acf-mcp"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={m.github}
            className="hidden h-11 w-11 items-center justify-center rounded-md text-gr-2 transition-colors hover:text-gold-light md:flex"
          >
            <IconeGithub />
          </a>
          <Link
            href={pathname}
            locale={locale === "en" ? "fr" : "en"}
            lang={locale === "en" ? "fr" : "en"}
            aria-label={m.langue}
            className="flex h-11 min-w-[44px] items-center justify-center text-[15px] font-semibold text-gr-2 transition-colors hover:text-white"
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
            className="min-h-[44px] px-1 text-[16px] font-semibold text-white min-[1360px]:hidden"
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
        </div>
      </dialog>
    </header>
  );
}

export function IconeGithub() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}
