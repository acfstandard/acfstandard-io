import { Children, isValidElement, type ReactNode } from "react";

// Données structurées (JSON-LD) lues par Google et par les assistants IA.
// Les identifiants sont ceux d'acfstandard.com : les 2 sites décrivent la même organisation et la même personne.
const IO = "https://acfstandard.io";
const COM = "https://www.acfstandard.com";
const ORG = { "@id": `${COM}/#organization` };
const AUTEUR = { "@id": `${COM}/#vincent-dorange` };

export const enJson = (noeuds: object[]) =>
  JSON.stringify({ "@context": "https://schema.org", "@graph": noeuds }).replace(/</g, "\\u003c");

export const adresse = (locale: string, chemin: string) =>
  `${IO}${locale === "fr" ? "/fr" : ""}${chemin === "/" ? "" : chemin}`;

export const noeudsSite = (fr: boolean) => [
  {
    "@type": "Organization",
    ...ORG,
    name: "ACF Standard",
    alternateName: ["Agentic Commerce Framework", "ACF"],
    url: COM,
    logo: `${IO}/icon.png`,
    description: fr
      ? "L'Agentic Commerce Framework (ACF) est un cadre de gouvernance qui permet de confier des décisions à des agents IA sans perdre le contrôle, la conformité ni la responsabilité."
      : "The Agentic Commerce Framework (ACF) is a governance framework for handing decisions to AI agents without losing control, compliance or accountability.",
    founder: AUTEUR,
    sameAs: [
      "https://www.wikidata.org/wiki/Q138763423",
      "https://www.linkedin.com/company/agentic-commerce-framework",
      "https://x.com/acfstandard",
      "https://bsky.app/profile/acfstandard.com",
      "https://github.com/acfstandard",
      "https://www.npmjs.com/package/acf-mcp",
    ],
  },
  { "@type": "Person", ...AUTEUR, name: "Vincent Dorange", url: `${COM}/${fr ? "fr" : "en"}/about`, sameAs: ["https://www.wikidata.org/wiki/Q138763790"] },
  {
    "@type": "WebSite",
    "@id": `${IO}/#website`,
    name: "acfstandard.io",
    url: IO,
    inLanguage: ["en", "fr"],
    description: fr ? "La documentation pour développeurs de l'Agentic Commerce Framework et de son serveur MCP, acf-mcp." : "Developer documentation for the Agentic Commerce Framework and its MCP server, acf-mcp.",
    publisher: ORG,
  },
];

export const noeudLogiciel = (fr: boolean) => ({
  "@type": "SoftwareApplication",
  "@id": `${IO}/#acf-mcp`,
  name: "acf-mcp",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Node.js 18+",
  softwareVersion: "2.0.2",
  description: fr
    ? "Le serveur MCP officiel de l'Agentic Commerce Framework : des outils déterministes pour classer un agent IA, évaluer son mandat et trouver les obligations qui s'appliquent, avec des réponses signées en Ed25519."
    : "The official MCP server of the Agentic Commerce Framework: deterministic tools to classify an AI agent, evaluate its mandate and find the obligations that apply, with Ed25519-signed answers.",
  url: adresse(fr ? "fr" : "en", "/"),
  downloadUrl: "https://www.npmjs.com/package/acf-mcp",
  license: "https://opensource.org/license/mit",
  isAccessibleForFree: true,
  author: AUTEUR,
  publisher: ORG,
});

export const noeudsPage = (locale: string, chemin: string, titre: string, description?: string) => {
  const url = adresse(locale, chemin);
  return [
    {
      "@type": "TechArticle",
      "@id": `${url}#article`,
      headline: titre,
      ...(description ? { description } : {}),
      url,
      mainEntityOfPage: url,
      inLanguage: locale,
      isPartOf: { "@id": `${IO}/#website` },
      about: chemin.startsWith("/doctrine") || chemin.startsWith("/mappings") ? ORG : { "@id": `${IO}/#acf-mcp` },
      author: AUTEUR,
      publisher: ORG,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: locale === "fr" ? "Accueil" : "Home", item: adresse(locale, "/") },
        { "@type": "ListItem", position: 2, name: titre, item: url },
      ],
    },
  ];
};

const texte = (n: ReactNode): string =>
  Children.toArray(n)
    .map((c) => (isValidElement<{ children?: ReactNode }>(c) ? texte(c.props.children) : String(c)))
    .join("")
    .replace(/\s+/g, " ");

// Les pages de questions écrivent <h3 id="q-…"> puis des <p> : les questions et les réponses viennent du texte affiché, jamais d'une copie.
export function noeudQuestions(children: ReactNode) {
  const qr: { q: string; r: string }[] = [];
  let ouverte = false;
  for (const c of Children.toArray(children)) {
    if (!isValidElement<{ id?: string; children?: ReactNode }>(c)) continue;
    if (c.type === "h3" && c.props.id?.startsWith("q-")) { qr.push({ q: texte(c.props.children).trim(), r: "" }); ouverte = true; }
    else if (c.type === "h2" || c.type === "h3") ouverte = false;
    else if (ouverte) qr[qr.length - 1].r = `${qr[qr.length - 1].r} ${texte(c)}`.trim();
  }
  const pleines = qr.filter((x) => x.r);
  return pleines.length ? [{ "@type": "FAQPage", mainEntity: pleines.map(({ q, r }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: r } })) }] : [];
}
