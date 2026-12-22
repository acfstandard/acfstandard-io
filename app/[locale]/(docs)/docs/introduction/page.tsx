import { setRequestLocale } from "next-intl/server";
import { DocsPage } from "@/components/DocsPage";
import { metaPage } from "@/lib/meta";

export default async function IntroductionPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const fr = locale === "fr";

  return (
    <DocsPage
      title={fr ? "Introduction" : "Introduction"}
      description={
        fr
          ? "ACF (Agentic Commerce Framework) est le standard ouvert de gouvernance des systèmes agentiques en production. acf-mcp est l’implémentation officielle de référence, exposée comme serveur Model Context Protocol."
          : "ACF (Agentic Commerce Framework) is the open standard for governing agentic systems in production. acf-mcp is the official reference implementation, exposed as a Model Context Protocol server."
      }
      badge={fr ? "Démarrer" : "Get started"}
    >
      <h2 id="what-is-acf-mcp">{fr ? "Qu’est-ce qu’acf-mcp" : "What is acf-mcp"}</h2>
      <p>
        {fr ? (
          <>
            <code>acf-mcp</code> est un serveur <strong>Model Context Protocol</strong> qui
            expose la doctrine ACF (4 principes fondateurs, 4 niveaux d’autonomie
            déléguée, le rôle DDAO et les fiches du toolkit) comme ressources et
            outils natifs consommables par n’importe quel client MCP (Claude Desktop,
            Cursor, Windsurf, Continue, Zed, ou un client custom).
          </>
        ) : (
          <>
            <code>acf-mcp</code> is a <strong>Model Context Protocol</strong> server that
            exposes the ACF doctrine (4 founding principles, 4 delegated autonomy levels,
            the DDAO role and the toolkit cards) as resources and tools that
            any MCP client (Claude Desktop, Cursor, Windsurf, Continue, Zed, or a custom
            client) can consume natively.
          </>
        )}
      </p>
      <h2 id="why-it-matters">{fr ? "Pourquoi ça compte" : "Why it matters"}</h2>
      <p>
        {fr
          ? "À partir du 2 décembre 2027, les obligations haut-risque de l’EU AI Act entrent en application. Les organisations qui exploitent des agents IA en production sans cadre de gouvernance opérationnel devront produire, sur demande d’un auditeur, la trace cryptographique complète de chaque décision agentique. acf-mcp donne à votre agent l’accès direct au standard qui organise cette trace."
          : "From December 2, 2027, the high-risk obligations of the EU AI Act enter into force. Organisations operating AI agents in production without an operational governance framework will have to produce, on request from an auditor, the complete cryptographic trace of every agentic decision. acf-mcp gives your agent direct access to a standard that makes this trace defensible."}
      </p>
      <h2 id="what-you-get">{fr ? "Ce que vous obtenez" : "What you get"}</h2>
      <ul>
        <li>
          {fr
            ? "8 outils REASON déterministes (classification, gap analysis, mapping AI Act, etc.), sans appel LLM interne, output entièrement signé Ed25519"
            : "8 deterministic REASON tools (classification, gap analysis, AI Act mapping, etc.), no internal LLM call, every output is Ed25519-signed"}
        </li>
        <li>
          {fr
            ? "5 outils READ : acf.search, acf.fiche.lookup, acf.regulation.article, acf.glossary.define, acf.cite"
            : "5 READ tools: acf.search, acf.fiche.lookup, acf.regulation.article, acf.glossary.define, acf.cite"}
        </li>
        <li>
          {fr
            ? "Les ressources MCP (livre blanc, fiches du toolkit, guides réglementaires, manuel, deck, glossaire), issues d’une doctrine signée Ed25519"
            : "The MCP resources (white paper, toolkit cards, regulatory guides, manual, deck, glossary), from an Ed25519-signed doctrine"}
        </li>
        <li>
          {fr
            ? "6 prompts MCP problem-first prêts à l’emploi pour démarrer un audit ou une qualification d’agent"
            : "6 problem-first MCP prompts ready to start an audit or agent qualification"}
        </li>
      </ul>
      <h2 id="next-steps">{fr ? "Étapes suivantes" : "Next steps"}</h2>
      <p>
        {fr ? (
          <>
            Continuez avec le <a href="/fr/docs/quickstart">démarrage rapide</a> pour
            installer <code>acf-mcp</code> dans votre client en 30 secondes, ou lisez la
            page <a href="/fr/docs/architecture">architecture</a> pour comprendre comment
            chaque outil produit une sortie déterministe et signée sans jamais appeler de
            LLM interne.
          </>
        ) : (
          <>
            Continue with the <a href="/docs/quickstart">quickstart</a> to install{" "}
            <code>acf-mcp</code> in your client in 30 seconds, or read the{" "}
            <a href="/docs/architecture">architecture</a> page to understand how each
            tool produces deterministic, signed output without ever calling an internal
            LLM.
          </>
        )}
      </p>
    </DocsPage>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const fr = locale === "fr";
  return metaPage(locale, "/docs/introduction", fr ? "Introduction à acf-mcp" : "Introduction to acf-mcp", fr
          ? "ACF (Agentic Commerce Framework) est le standard ouvert de gouvernance des systèmes agentiques en production. acf-mcp est l’implémentation officielle de référence, exposée comme serveur Model Context Protocol."
          : "ACF (Agentic Commerce Framework) is the open standard for governing agentic systems in production. acf-mcp is the official reference implementation, exposed as a Model Context Protocol server.");
}
