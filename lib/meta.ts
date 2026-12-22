import type { Metadata } from "next";

// Titre, description, adresse canonique et liens de langue d'une page : chaque page se déclare elle-même,
// pour que Google ne la confonde plus avec l'accueil (avant le 22/12, toutes pointaient vers « / »).
const court = (s: string) => (s.length <= 160 ? s : s.slice(0, s.lastIndexOf(" ", 156)) + "…");

export function metaPage(locale: string, chemin: string, titre: string, description: string): Metadata {
  const en = chemin;
  const fr = chemin === "/" ? "/fr" : `/fr${chemin}`;
  const ici = locale === "fr" ? fr : en;
  const desc = court(description);
  return {
    title: chemin === "/" ? { absolute: titre } : titre,
    description: desc,
    alternates: { canonical: ici, languages: { en, fr, "x-default": en } },
    openGraph: {
      title: titre,
      description: desc,
      url: ici,
      siteName: "acfstandard.io",
      locale: locale === "fr" ? "fr_FR" : "en_US",
      type: chemin === "/" ? "website" : "article",
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
  };
}
