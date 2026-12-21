"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { usePathname } from "@/i18n/navigation";

type Heading = { id: string; text: string; level: number };

// Le sommaire de la maquette (pages.css, .sommaire) : un trait, la partie lue en or
export function TableOfContents() {
  const locale = useLocale() as "en" | "fr";
  const pathname = usePathname();
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const found = Array.from(document.querySelectorAll<HTMLElement>("main h2[id], main h3[id]")).map((el) => ({
      id: el.id,
      text: el.textContent ?? "",
      level: Number(el.tagName.slice(1)),
    }));
    setHeadings(found);
    setActiveId(found[0]?.id ?? null);
    if (!found.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const vu = entries.find((e) => e.isIntersecting);
        if (vu) setActiveId(vu.target.id);
      },
      { rootMargin: "-80px 0% -70% 0%" },
    );
    found.forEach((h) => obs.observe(document.getElementById(h.id)!));
    return () => obs.disconnect();
  }, [pathname]);

  if (headings.length < 2) return <div className="hidden w-[224px] shrink-0 xl:block" />;

  return (
    <aside className="sticky top-[96px] hidden max-h-[calc(100vh-120px)] w-[224px] shrink-0 self-start overflow-y-auto pb-8 xl:block">
      <p className="text-[15px] font-semibold text-white">{locale === "fr" ? "Sur cette page" : "On this page"}</p>
      <ol className="mt-3 border-l border-white/15">
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              aria-current={activeId === h.id ? "true" : undefined}
              className={`-ml-px block border-l-2 py-[7px] text-[14px] leading-snug transition-colors ${h.level === 3 ? "pl-7" : "pl-4"} ${
                activeId === h.id ? "border-gold text-white" : "border-transparent text-gr-2 hover:text-gold-light"
              }`}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </aside>
  );
}
