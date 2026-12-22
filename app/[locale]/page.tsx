import type { ReactNode } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Topbar } from "@/components/Topbar";
import { Footer } from "@/components/Footer";
import { Ciel } from "@/components/Ciel";
import { CodeBlock, highlight } from "@/components/CodeBlock";
import { metaPage } from "@/lib/meta";
import { enJson, noeudLogiciel } from "@/lib/donnees-structurees";

type Params = { locale: string };

const CONFIG = `{
  "mcpServers": {
    "acf": {
      "command": "npx",
      "args": ["-y", "acf-mcp"]
    }
  }
}`;

// Extraits de l'exemple documenté sur /tools/acf.classify-agent : l'appel, puis 4 champs de la réponse
const APPEL = `acf.classify-agent({
  "name": "B2B lead-qualification agent",
  "human_approval_required": "sometimes",
  "external_actions": "limited_write"
})`;
const REPONSE = `{
  "autonomy_level": { "level": "supervised_autonomous" },
  "criticality": { "score": "medium" },
  "requires_human_review": true,
  "doctrine_signature": "ed25519:…"
}`;

const OUTILS: [string, string][] = [
  ["acf.advisor", "advisor"],
  ["acf.classify-agent", "classifyAgent"],
  ["acf.assess-autonomy", "assessAutonomy"],
  ["acf.identify-governance-gaps", "identifyGovernanceGaps"],
  ["acf.map-ai-act-obligations", "mapAiActObligations"],
  ["acf.assign-ddao-controls", "assignDdaoControls"],
  ["acf.evaluate-agent-mandate", "evaluateAgentMandate"],
  ["acf.map-to-standards", "mapToStandards"],
];

const CLIENTS = [
  ["/integrations/claude-desktop", "Claude Desktop"],
  ["/integrations/cursor", "Cursor"],
  ["/integrations/windsurf", "Windsurf"],
  ["/integrations/continue", "Continue"],
  ["/integrations/zed", "Zed"],
] as const;

export default async function Home({ params }: { params: Promise<Params> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const fr = locale === "fr";
  const t = await getTranslations("home");
  const tt = await getTranslations("tools");

  const rich = {
    code: (c: ReactNode) => <code className="rounded bg-white/[0.08] px-1.5 py-0.5 font-mono text-[0.86em] text-gold-light">{c}</code>,
    strong: (c: ReactNode) => <strong className="font-semibold text-white">{c}</strong>,
    lien: (c: ReactNode) => (
      <a href={`https://acfstandard.com/${locale}`} className="lien !p-0">
        {c}
      </a>
    ),
  };
  const [appel, reponse] = await Promise.all([highlight(APPEL, "typescript", 0), highlight(REPONSE, "json", 6)]);

  const plus = [
    { href: "/doctrine/principles", k: "doctrine" },
    { href: "/mappings", k: "corr" },
    { href: "/whitepaper", k: "lb" },
    { href: "/sovereignty-score", k: "score" },
    { href: "/docs/faq", k: "faq" },
    { href: "/why-acf", k: "why" },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: enJson([noeudLogiciel(locale === "fr")]) }} />
      <Topbar />
      <main id="contenu" className="relative z-[1]">
        {/* Premier écran : la promesse à gauche, l'appel d'outil à droite, le ciel derrière */}
        <section className="flex min-h-[min(calc(100svh-72px),880px)] flex-col">
          <div className="mx-auto grid w-full max-w-page flex-1 items-center gap-x-14 gap-y-12 px-[var(--marge)] py-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
            <div>
              <h1 className="text-[clamp(44px,5.6vw,84px)] leading-[0.98] tracking-[-0.022em] text-white">
                <span className="block">{t("h1a")}</span> <span className="block">{t("h1b")}</span>
              </h1>
              <p className="mt-8 max-w-[24em] text-[21px] font-semibold leading-snug text-white">{t("quoi")}</p>
              <p className="mt-3 max-w-[30em] text-[18px] leading-relaxed text-navy-50">{t("pitch")}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/docs/quickstart" className="btn btn-or w-full sm:w-auto">
                  {t("cta_primary")}
                </Link>
                <Link href="/docs/introduction" className="btn btn-nu w-full sm:w-auto">
                  {t("cta_secondary")}
                </Link>
              </div>
            </div>

            <figure className="code overflow-hidden rounded-xl [&_pre]:pt-3 [&_pre]:text-[13.5px] bg-navy-700/90 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14),0_30px_70px_-24px_rgba(0,0,0,0.7)]">
              <figcaption className="flex min-h-[48px] items-center justify-between gap-4 border-b border-white/10 px-5 text-[15px]">
                <span className="font-semibold text-white">{t("ecran")}</span>
                <span className="font-mono text-[13px] text-gr">stdio</span>
              </figcaption>
              <p className="px-5 pt-4 text-[14px] font-semibold text-gold-light">{t("ecran_appel")}</p>
              <div dangerouslySetInnerHTML={{ __html: appel }} />
              <p className="border-t border-white/10 px-5 pt-4 text-[14px] font-semibold text-[#7debbd]">{t("ecran_reponse")}</p>
              <div dangerouslySetInnerHTML={{ __html: reponse }} />
            </figure>
          </div>

          <div className="border-t border-white/15">
            <div className="mx-auto flex max-w-page flex-wrap items-center gap-x-8 gap-y-1 px-[var(--marge)] py-2 text-[15px] text-gr-2">
              <p>{t.rich("version", rich)}</p>
              <div className="ml-auto">
                <Ciel pause={t("pause")} reprise={t("reprise")} />
              </div>
            </div>
          </div>
        </section>

        {/* Installer */}
        <section id="installer" className="border-t border-white/10 bg-navy-700/80 py-[clamp(72px,9vw,128px)]">
          <div className="mx-auto grid max-w-page items-start gap-x-16 gap-y-10 px-[var(--marge)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
            <div>
              <h2 className="text-[clamp(34px,4vw,56px)] leading-[1.02] text-white">{t("install_titre")}</h2>
              <p className="mt-5 max-w-[34em] text-[18px] leading-relaxed text-gr-2">{t.rich("install_texte", rich)}</p>
              <p className="mt-9 text-[16px] font-semibold text-gold-light">{t("install_clients")}</p>
              <ul className="mt-2 flex flex-wrap gap-x-6">
                {CLIENTS.map(([href, nom]) => (
                  <li key={href}>
                    <Link href={href} className="lien">
                      {nom}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/docs/quickstart" className="btn btn-nu mt-8">
                {t("install_suite")}
              </Link>
            </div>
            <CodeBlock code={CONFIG} language="json" filename="claude_desktop_config.json" />
          </div>
        </section>

        {/* Les outils */}
        <section className="border-t border-white/10 bg-navy-800/80 py-[clamp(72px,9vw,128px)]">
          <div className="mx-auto max-w-page px-[var(--marge)]">
            <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
              <h2 className="text-[clamp(34px,4vw,56px)] leading-[1.02] text-white">{t("outils_titre")}</h2>
              <p className="text-[18px] leading-relaxed text-gr-2">{t.rich("outils_texte", rich)}</p>
            </div>
            <ul className="mt-14 grid border-t border-white/15 md:grid-cols-2 md:gap-x-14">
              {OUTILS.map(([nom, cle]) => (
                <li key={nom} className="border-b border-white/15">
                  <Link href={`/tools/${nom}`} className="group block py-5">
                    <code className="font-mono text-[16px] font-semibold text-gold-light group-hover:underline group-hover:underline-offset-4">{nom}</code>
                    <span className="mt-1 block text-[16px] text-navy-50">{tt(cle)}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/tools" className="lien mt-8">
              {t("outils_tous")}
            </Link>
          </div>
        </section>

        {/* Les signatures */}
        <section className="border-t border-white/10 bg-navy-700/80 py-[clamp(72px,9vw,128px)]">
          <div className="mx-auto grid max-w-page items-center gap-x-16 gap-y-10 px-[var(--marge)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
            <div>
              <h2 className="text-[clamp(34px,4vw,56px)] leading-[1.02] text-white">{t("sig_titre")}</h2>
              <p className="mt-5 max-w-[34em] text-[18px] leading-relaxed text-gr-2">{t.rich("sig_texte", rich)}</p>
              <ul className="mt-6 flex flex-wrap gap-x-6">
                <li><Link href="/signatures/verify-node" className="lien">{fr ? "Vérifier en Node.js" : "Verify in Node.js"}</Link></li>
                <li><Link href="/signatures/verify-python" className="lien">{fr ? "Vérifier en Python" : "Verify in Python"}</Link></li>
                <li><Link href="/signatures/verify-go" className="lien">{fr ? "Vérifier en Go" : "Verify in Go"}</Link></li>
              </ul>
            </div>
            <div className="rounded-[10px] bg-[var(--papier)] p-[clamp(24px,3vw,40px)] text-[var(--encre)] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.7)]">
              <p className="text-[16px] font-semibold">{t("sig_cle")}</p>
              <p className="mt-4 break-all font-mono text-[clamp(15px,1.5vw,19px)] leading-relaxed">MCowBQYDK2VwAyEAojtKfh20SGGV63LMETjZBXRWo2tY0viAYziG/y3/L0s=</p>
              <p className="mt-5 border-t border-[#ded6c2] pt-4 text-[16px] leading-relaxed text-[#46566f] [&_code]:font-mono [&_code]:text-[0.9em] [&_code]:text-[var(--encre)]">
                {t.rich("sig_note", { ...rich, code: (c: ReactNode) => <code>{c}</code> })}
              </p>
            </div>
          </div>
        </section>

        {/* Pour aller plus loin : les liens « autres » de la maquette */}
        <section className="border-t border-white/10 bg-navy-800/80 py-[clamp(72px,9vw,128px)]">
          <div className="mx-auto max-w-page px-[var(--marge)]">
            <h2 className="text-[clamp(34px,4vw,56px)] leading-[1.02] text-white">{t("plus_titre")}</h2>
            <p className="mt-4 text-[18px] text-gr-2">{t.rich("plus_intro", rich)}</p>
            <ul className="mt-12 grid border-t border-white/15 md:grid-cols-3">
              {plus.map((p, i) => {
                const contenu = (
                  <>
                    <span className="block text-[28px] font-bold leading-tight tracking-[-0.015em] text-white transition-colors [font-stretch:75%] group-hover:text-gold-light">{t(`${p.k}_t`)}</span>
                    <span className="mt-2 block text-[17px] text-gr-2">{t(`${p.k}_d`)}</span>
                    <span className="mt-4 inline-block font-semibold underline decoration-gold decoration-2 underline-offset-[6px] group-hover:decoration-[3px]">{t(`${p.k}_a`)}</span>
                  </>
                );
                const cls = `group block h-full py-7 md:px-7 ${i % 3 === 0 ? "md:pl-0" : "md:border-l md:border-white/15"} border-b border-white/15`;
                return (
                  <li key={p.k}>
                    <Link href={p.href} className={cls}>{contenu}</Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  return metaPage(locale, "/", t("title"), t("description"));
}
