"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export function Tabs({ tabs, defaultIndex = 0 }: { tabs: { label: string; content: ReactNode }[]; defaultIndex?: number }) {
  const [active, setActive] = useState(defaultIndex);
  const id = useId();
  const boutons = useRef<(HTMLButtonElement | null)[]>([]);

  // flèches gauche et droite d'un onglet à l'autre, comme le veut le motif ARIA
  const onKey = (e: KeyboardEvent) => {
    const pas = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!pas) return;
    const n = (active + pas + tabs.length) % tabs.length;
    setActive(n);
    boutons.current[n]?.focus();
  };

  return (
    <div className="my-7">
      <div role="tablist" className="flex gap-6 overflow-x-auto border-b border-white/15" onKeyDown={onKey}>
        {tabs.map((t, i) => (
          <button
            key={t.label}
            ref={(b) => { boutons.current[i] = b; }}
            type="button"
            role="tab"
            id={`${id}-t${i}`}
            aria-selected={active === i}
            aria-controls={`${id}-p${i}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            className={`-mb-px min-h-[44px] shrink-0 border-b-2 text-[15px] font-semibold transition-colors ${
              active === i ? "border-gold text-white" : "border-transparent text-gr-2 hover:text-white"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-p${active}`} aria-labelledby={`${id}-t${active}`} className="[&>figure]:mt-4">
        {tabs[active]?.content}
      </div>
    </div>
  );
}
