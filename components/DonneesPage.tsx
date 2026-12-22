"use client";

import { useLocale } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { enJson, noeudsPage } from "@/lib/donnees-structurees";

// Composant client pour connaître l'adresse de la page ; le script est bien présent dans le HTML envoyé par le serveur.
export function DonneesPage({ titre, description }: { titre: string; description?: string }) {
  const locale = useLocale();
  const chemin = usePathname();
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: enJson(noeudsPage(locale, chemin, titre, description)) }} />;
}
