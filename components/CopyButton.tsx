"use client";

import { useState } from "react";
import { useLocale } from "next-intl";

export function CopyButton({ code }: { code: string }) {
  const fr = useLocale() === "fr";
  const [copie, setCopie] = useState<"" | "ok" | "non">("");

  const copier = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopie("ok");
    } catch {
      setCopie("non"); // presse-papiers refusé par le navigateur
    }
    setTimeout(() => setCopie(""), 1800);
  };

  const label = copie === "ok" ? (fr ? "Copié" : "Copied") : copie === "non" ? (fr ? "Copie refusée" : "Copy blocked") : fr ? "Copier" : "Copy";
  return (
    <button
      type="button"
      onClick={copier}
      className="flex min-h-[40px] shrink-0 items-center gap-2 rounded-md px-3 text-[14px] font-semibold text-gr-2 transition-colors hover:bg-white/[0.06] hover:text-white"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {copie === "ok" ? <path d="m5 12 5 5 9-10" /> : <><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h9" /></>}
      </svg>
      <span aria-live="polite">{label}</span>
    </button>
  );
}
