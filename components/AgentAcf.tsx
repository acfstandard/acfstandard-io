"use client";

// L'agent ACF des développeurs, DSI et équipes conformité. Il répond avec des textes écrits d'avance, tirés de la
// documentation du site : aucun modèle, aucune requête réseau, ce que l'on tape reste dans le navigateur.
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const MAIL = "mailto:contact@acfstandard.com";
const LIENS = {
  faille: ["/security"],
  installer: ["/docs/quickstart"],
  clients: ["/integrations/claude-desktop", "/integrations/cursor"],
  signature: ["/signatures"],
  llm: ["/docs/architecture"],
  donnees: ["/docs/architecture"],
  juridique: ["/mappings/ai-act"],
  control: [MAIL],
  mcp: ["/docs/introduction"],
  humain: [MAIL],
} as const;
type Cle = keyof typeof LIENS;
const CODE: Partial<Record<Cle, string>> = { installer: "npx -y acf-mcp" };

// Mots cherchés dans la question tapée, sans accents ni majuscules ; le premier sujet trouvé l'emporte
const CLES: [Cle, string[]][] = [ // dans l'ordre : « données clients » doit tomber sur donnees avant clients
  ["faille", ["faille", "vulnerab", "securite", "security", "cve", "exploit"]],
  ["installer", ["install", "npx", "npm", "node", "lancer", "demarr", "setup", "config", "windows", "linux", "mac"]],
  ["donnees", ["donnee", "data", "reseau", "network", "heberg", "host", "cloud", "local", "telemetr", "confidential", "privacy"]],
  ["clients", ["client", "cursor", "windsurf", "zed", "continue", "claude desktop", "claude code", "vscode", "vs code", "jetbrains"]],
  ["signature", ["signat", "ed25519", "verif", "cle publique", "public key", "hash", "sha-256", "sha256"]],
  ["llm", ["llm", "modele", "model", "gpt", "determin", "hallucin"]],
  ["juridique", ["juridique", "legal", "avocat", "lawyer", "ai act", "rgpd", "gdpr", "conformite", "compliance"]],
  ["control", ["control", "production", "prod", "kill", "arret", "derive", "drift", "devis", "prix", "tarif", "price", "cost", "cout", "demo", "entreprise", "enterprise"]],
  ["mcp", ["mcp", "acf", "quoi", "what is", "c'est", "outil", "tool"]],
];
const PROPOSEES: Cle[] = ["mcp", "installer", "clients", "llm", "signature", "control"];
const sans = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const trouver = (q: string): Cle => { const s = sans(q); return CLES.find(([, mots]) => mots.some((m) => s.includes(m)))?.[0] ?? "humain"; };

type Ligne = { id: number; vous: string; cle: Cle };

export function AgentAcf() {
  const t = useTranslations("agent");
  const [ouvert, setOuvert] = useState(false);
  const [fil, setFil] = useState<Ligne[]>([]);
  const [choixOuverts, setChoixOuverts] = useState(true);
  const bouton = useRef<HTMLButtonElement>(null), champ = useRef<HTMLInputElement>(null), filRef = useRef<HTMLDivElement>(null);
  const derniere = useRef<HTMLParagraphElement>(null), premierRendu = useRef(true), autres = useRef<HTMLButtonElement>(null), versAutres = useRef(false);

  useEffect(() => {
    if (premierRendu.current) { premierRendu.current = false; return; }
    if (ouvert) champ.current?.focus(); else bouton.current?.focus();
  }, [ouvert]);
  // la question reste en haut du fil, pour lire la réponse depuis son début
  useEffect(() => {
    if (derniere.current && filRef.current) filRef.current.scrollTop = derniere.current.offsetTop - 12;
    if (versAutres.current) { versAutres.current = false; autres.current?.focus({ preventScroll: true }); } // la question cliquée disparaît : le focus passe à « Autres questions »
  }, [fil]);

  const demander = (vous: string, cle: Cle) => {
    versAutres.current = !!document.activeElement?.closest(".agent-choix");
    setFil((f) => [...f, { id: f.length, vous, cle }]); setChoixOuverts(false); };
  const envoyer = (e: React.FormEvent) => {
    e.preventDefault();
    const q = (champ.current?.value ?? "").trim().slice(0, 300);
    if (!q) return;
    champ.current!.value = "";
    demander(q, trouver(q));
  };

  return (
    <aside className="agent" aria-label={t("nom")} onKeyDown={(e) => { if (e.key === "Escape" && ouvert) setOuvert(false); }}>
      {ouvert && (
        <div className="agent-panneau" id="agent-panneau">
          <div className="agent-tete">
            <img src="/acf-avatar.png" alt="" width={34} height={34} />
            <div><b>{t("nom")}</b><span>{t("mandat")}</span></div>
            <button className="agent-fermer" type="button" aria-label={t("fermer")} onClick={() => setOuvert(false)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
          <div className="agent-fil" role="log" aria-live="polite" ref={filRef}>
            <p className="lui">{t("bonjour")}</p>
            {fil.map((l, i) => (
              <div key={l.id} className="agent-tour">
                <p className="vous" ref={i === fil.length - 1 ? derniere : undefined}>{l.vous}</p>
                <div className="lui">
                  <p>{t(`r.${l.cle}`)}</p>
                  {CODE[l.cle] && <code className="agent-code">{CODE[l.cle]}</code>}
                  {LIENS[l.cle].map((href, k) => {
                    const mot = (t.raw(`l.${l.cle}`) as string[])[k];
                    return href.startsWith("mailto:") ? <a key={href} href={href}>{mot}</a> : <Link key={href} href={href}>{mot}</Link>;
                  })}
                </div>
              </div>
            ))}
          </div>
          {fil.length > 0 && (
            <button ref={autres} className="agent-autres" type="button" aria-expanded={choixOuverts} aria-controls="agent-choix" onClick={() => setChoixOuverts((o) => !o)}>{t("autres")}</button>
          )}
          <div className={"agent-choix" + (choixOuverts ? "" : " replie")} id="agent-choix">
            {PROPOSEES.map((c) => <button key={c} type="button" onClick={() => demander(t(`q.${c}`), c)}>{t(`q.${c}`)}</button>)}
          </div>
          <form className="agent-saisie" onSubmit={envoyer}>
            <label htmlFor="agent-q" className="agent-cache">{t("label")}</label>
            <input id="agent-q" ref={champ} maxLength={300} autoComplete="off" />
            <button type="submit" aria-label={t("envoyer")}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" /></svg>
            </button>
          </form>
        </div>
      )}
      <button ref={bouton} className="agent-ouvrir" type="button" aria-expanded={ouvert} aria-controls="agent-panneau" onClick={() => setOuvert((o) => !o)}>
        <img src="/acf-avatar.png" alt="" width={30} height={30} />
        <span>{t("bouton")}</span>
      </button>
    </aside>
  );
}
