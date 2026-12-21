"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import Fuse from "fuse.js";
import { docsNav } from "@/lib/docs-nav";

type Item = { href: string; title: string; section: string };

// Pages hors du menu latéral, trouvables quand même
const AUTRES = [
  { href: "/whitepaper", fr: "Livre blanc", en: "Whitepaper" },
  { href: "/security", fr: "Sécurité", en: "Security" },
  { href: "/contributing", fr: "Contribuer", en: "Contributing" },
  { href: "/legal", fr: "Mentions légales", en: "Legal notice" },
];

const MOTS = {
  fr: {
    ouvrir: "Rechercher",
    titre: "Rechercher dans la documentation",
    aide: "Un outil, une page ou un sujet",
    exemple: "Par exemple acf.search, kill switch ou Cursor",
    vide: (q: string) => `Aucune page ne s’appelle « ${q} ». Essayez un nom d’outil ou un sujet plus court.`,
    fermer: "Fermer",
    autres: "Autres pages",
    touches: "Flèches pour choisir, Entrée pour ouvrir, Échap pour fermer",
  },
  en: {
    ouvrir: "Search",
    titre: "Search the documentation",
    aide: "A tool, a page or a topic",
    exemple: "For example acf.search, kill switch or Cursor",
    vide: (q: string) => `No page is called “${q}”. Try a tool name or a shorter topic.`,
    fermer: "Close",
    autres: "Other pages",
    touches: "Arrows to choose, Enter to open, Esc to close",
  },
};

export function SearchTrigger() {
  const locale = useLocale() as "en" | "fr";
  const m = MOTS[locale];
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [mac, setMac] = useState(false);
  const listId = useId();

  const items: Item[] = useMemo(
    () => [
      ...docsNav.flatMap((g) => g.items.map((i) => ({ href: i.href, title: i.title[locale], section: g.title[locale] }))),
      ...AUTRES.map((a) => ({ href: a.href, title: a[locale], section: m.autres })),
    ],
    [locale, m.autres],
  );
  const fuse = useMemo(
    () => new Fuse(items, { keys: [{ name: "title", weight: 2 }, { name: "section", weight: 1 }], threshold: 0.4 }),
    [items],
  );
  const results = useMemo(
    () => (query.trim() ? fuse.search(query).slice(0, 14).map((r) => r.item) : items.slice(0, 10)),
    [query, fuse, items],
  );

  const open = () => {
    setQuery("");
    setActive(0);
    dialog.current?.showModal();
    input.current?.focus();
  };
  const go = (href: string) => {
    dialog.current?.close();
    router.push(href);
  };

  useEffect(() => {
    setMac(/mac|iphone|ipad/i.test(navigator.userAgent));
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
      if (((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") || (e.key === "/" && !typing)) {
        e.preventDefault();
        if (!dialog.current?.open) open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => setActive(0), [query]);
  useEffect(() => {
    document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, listId]);

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      go(results[active].href);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label={m.titre}
        className="flex min-h-[44px] items-center gap-2.5 rounded-md px-3 text-[15px] text-gr-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)] transition-colors hover:text-white hover:shadow-[inset_0_0_0_1px_#c9a84c] sm:min-w-[190px]"
      >
        <Loupe />
        <span className="hidden sm:inline">{m.ouvrir}</span>
        <kbd className="ml-auto hidden rounded bg-white/[0.08] px-1.5 py-0.5 text-[12px] text-gr sm:inline">
          {mac ? "⌘ K" : "Ctrl K"}
        </kbd>
      </button>

      <dialog
        ref={dialog}
        className="cherche"
        aria-label={m.titre}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
      >
        <div className="flex items-center gap-3 border-b border-white/15 px-5 focus-within:border-gold">
          <Loupe />
          <label htmlFor={`${listId}-q`} className="sr-only">
            {m.aide}
          </label>
          <input
            ref={input}
            id={`${listId}-q`}
            type="text"
            enterKeyHint="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onInputKey}
            placeholder={m.exemple}
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={results[active] ? `${listId}-${active}` : undefined}
            autoComplete="off"
            spellCheck={false}
            maxLength={80}
            className="min-h-[60px] flex-1 bg-transparent text-[17px] text-white placeholder:text-gr focus:outline-none"
          />
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="min-h-[44px] px-1 text-[15px] font-semibold text-gr-2 hover:text-white"
          >
            {m.fermer}
          </button>
        </div>

        <div className="max-h-[min(60vh,520px)] overflow-y-auto p-3">
          {results.length === 0 ? (
            <p className="px-3 py-8 text-[16px] text-gr-2" role="status">
              {m.vide(query.trim())}
            </p>
          ) : (
            <ul id={listId} role="listbox" aria-label={m.titre}>
              {results.map((r, i) => (
                <li
                  key={r.href}
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={i === active}
                  onClick={() => go(r.href)}
                  onMouseMove={() => setActive(i)}
                  className={`flex cursor-pointer items-baseline justify-between gap-4 rounded-md px-3 py-2.5 ${
                    i === active ? "bg-white/[0.08]" : ""
                  }`}
                >
                  <span className={`truncate text-[16px] ${i === active ? "text-gold-light" : "text-white"}`}>{r.title}</span>
                  <span className="shrink-0 text-[14px] text-gr">{r.section}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <p className="hidden border-t border-white/15 px-5 py-3 text-[14px] text-gr sm:block">{m.touches}</p>
      </dialog>
    </>
  );
}

function Loupe() {
  return (
    <svg className="h-[18px] w-[18px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.6-3.6" />
    </svg>
  );
}
