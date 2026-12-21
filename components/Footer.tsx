import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { IconeGithub } from "./Topbar";

type L = "en" | "fr";
type Lien = { href: string; fr: string; en: string; ext?: boolean };

// acfstandard.com garde ses adresses dans la refonte (plan du 20/12/2026) : on y renvoie, langue comprise
const COM = (l: L, chemin: string) => `https://acfstandard.com/${l}${chemin}`;

const COLONNES: { fr: string; en: string; liens: (l: L) => Lien[] }[] = [
  {
    fr: "Démarrer",
    en: "Get started",
    liens: () => [
      { href: "/docs/introduction", fr: "Introduction", en: "Introduction" },
      { href: "/docs/quickstart", fr: "Démarrage rapide", en: "Quickstart" },
      { href: "/docs/configuration", fr: "Configuration", en: "Configuration" },
      { href: "/integrations/claude-desktop", fr: "Intégrations", en: "Integrations" },
      { href: "/docs/faq", fr: "FAQ", en: "FAQ" },
    ],
  },
  {
    fr: "Référence",
    en: "Reference",
    liens: () => [
      { href: "/tools", fr: "Outils MCP", en: "MCP tools" },
      { href: "/doctrine/principles", fr: "Doctrine", en: "Doctrine" },
      { href: "/mappings", fr: "Correspondances", en: "Mappings" },
      { href: "/signatures", fr: "Signatures", en: "Signatures" },
      { href: "/resources", fr: "Ressources MCP", en: "MCP resources" },
    ],
  },
  {
    fr: "Projet",
    en: "Project",
    liens: () => [
      { href: "/whitepaper", fr: "Livre blanc", en: "Whitepaper" },
      { href: "https://github.com/acfstandard/acf-mcp", fr: "Code source", en: "Source code", ext: true },
      { href: "https://www.npmjs.com/package/acf-mcp", fr: "Paquet npm", en: "npm package", ext: true },
      { href: "/contributing", fr: "Contribuer", en: "Contributing" },
      { href: "/security", fr: "Sécurité", en: "Security" },
    ],
  },
  {
    fr: "L’ACF",
    en: "About ACF",
    liens: (l) => [
      { href: COM(l, "/standard"), fr: "La méthode", en: "The method", ext: true },
      { href: COM(l, "/acf-control"), fr: "ACF Control", en: "ACF Control", ext: true },
      { href: COM(l, "/acf-compliance"), fr: "ACF Compliance", en: "ACF Compliance", ext: true },
      { href: `https://www.acf-score.com/${l}`, fr: "ACF Score", en: "ACF Score", ext: true },
      { href: COM(l, "/faq"), fr: "Questions fréquentes", en: "Frequently asked questions", ext: true },
      { href: "/legal", fr: "Mentions légales", en: "Legal notice" },
    ],
  },
];

const RESEAUX = [
  { nom: "LinkedIn", href: "https://www.linkedin.com/company/agentic-commerce-framework", d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
  { nom: "X", href: "https://x.com/acfstandard", d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
  { nom: "Bluesky", href: "https://bsky.app/profile/acfstandard.com", d: "M5.202 2.857C7.954 4.922 10.913 9.11 12 11.358c1.087-2.247 4.046-6.436 6.798-8.501C20.783 1.366 24 .213 24 3.883c0 .733-.42 6.156-.667 7.037-.856 3.061-3.978 3.842-6.755 3.37 4.854.826 6.089 3.562 3.422 6.299-5.065 5.196-7.28-1.304-7.847-2.97-.104-.305-.152-.448-.153-.327 0-.121-.05.022-.153.327-.568 1.666-2.782 8.166-7.847 2.97-2.667-2.737-1.432-5.473 3.422-6.3-2.777.473-5.899-.308-6.755-3.369C.42 10.04 0 4.616 0 3.883c0-3.67 3.217-2.517 5.202-1.026" },
];

export function Footer() {
  const l = useLocale() as L;
  const classe = "inline-flex min-h-[44px] items-center text-[16px] text-gr-2 transition-colors hover:text-white hover:underline hover:underline-offset-[5px]";
  return (
    <footer className="relative z-[1] border-t border-white/10 bg-navy-900 py-14 text-gr-2">
      <div className="mx-auto grid max-w-page gap-x-6 gap-y-10 px-[var(--marge)] sm:grid-cols-2 lg:grid-cols-[minmax(0,4fr)_repeat(4,minmax(0,3fr))]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link href="/" className="marque">
            <img src="/acf-shield.svg" alt="ACF" width={42} height={42} />
            <span>
              Agentic Commerce
              <br />
              Framework
            </span>
          </Link>
          <p className="mt-4 text-[16px]">{l === "fr" ? "Gouverner. Mesurer. Prouver." : "Govern. Measure. Prove."}</p>
          <ul className="mt-5 flex gap-2.5">
            {RESEAUX.map((r) => (
              <li key={r.nom}>
                <a
                  href={r.href}
                  target="_blank"
                  rel="me noopener noreferrer"
                  aria-label={l === "fr" ? `ACF sur ${r.nom}` : `ACF on ${r.nom}`}
                  className="flex h-11 w-11 items-center justify-center rounded-lg text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.24)] transition-colors hover:text-gold-light hover:shadow-[inset_0_0_0_1px_#e8c96a]"
                >
                  <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="currentColor" aria-hidden="true">
                    <path d={r.d} />
                  </svg>
                </a>
              </li>
            ))}
            <li>
              <a
                href="https://github.com/acfstandard"
                target="_blank"
                rel="me noopener noreferrer"
                aria-label={l === "fr" ? "ACF sur GitHub" : "ACF on GitHub"}
                className="flex h-11 w-11 items-center justify-center rounded-lg text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.24)] transition-colors hover:text-gold-light hover:shadow-[inset_0_0_0_1px_#e8c96a]"
              >
                <IconeGithub />
              </a>
            </li>
          </ul>
        </div>
        {COLONNES.map((c) => (
          <div key={c.en}>
            <h2 className="mb-2 text-[20px] tracking-[-0.01em] text-white">{c[l]}</h2>
            <ul>
              {c.liens(l).map((x) =>
                x.ext ? (
                  <li key={x.href}>
                    <a href={x.href} className={classe} {...(x.href.startsWith("https://acfstandard.com") ? {} : { target: "_blank", rel: "noopener noreferrer" })}>
                      {x[l]}
                    </a>
                  </li>
                ) : (
                  <li key={x.href}>
                    <Link href={x.href} className={classe}>
                      {x[l]}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-12 max-w-page px-[var(--marge)] text-[15px] text-gr">
        {l === "fr"
          ? "© 2026 Vincent Dorange. Le code d’acf-mcp est sous licence MIT, la doctrine sous licence Creative Commons BY-NC-SA."
          : "© 2026 Vincent Dorange. The acf-mcp code is MIT-licensed, the doctrine is Creative Commons BY-NC-SA."}
      </p>
    </footer>
  );
}
