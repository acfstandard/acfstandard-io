"use client";

import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Topbar } from "@/components/Topbar";
import { Footer } from "@/components/Footer";

export default function PageIntrouvable() {
  const fr = useLocale() === "fr";
  return (
    <>
      <Topbar />
      <main id="contenu" className="mx-auto min-h-[60svh] max-w-page px-[var(--marge)] py-24">
        <h1 className="max-w-[14em] text-[clamp(38px,4.2vw,56px)] leading-[1.02] text-white">{fr ? "Cette page n’existe pas ou a changé d’adresse." : "This page does not exist or has moved."}</h1>
        <p className="mt-5 max-w-[38em] text-[19px] leading-relaxed text-gr-2">{fr ? "La documentation, elle, est à sa place." : "The documentation is right where it should be."}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/docs/introduction" className="btn btn-or">{fr ? "Lire l’introduction" : "Read the introduction"}</Link>
          <Link href="/tools" className="btn btn-nu">{fr ? "Voir les outils" : "See the tools"}</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
