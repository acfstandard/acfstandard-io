import { codeToHtml, createCssVariablesTheme } from "shiki";
import { CopyButton } from "./CopyButton";

// Couleurs en variables CSS (--shiki-*, app/globals.css) : le code suit la palette de la maquette
const theme = createCssVariablesTheme({ name: "acf-nuit", variablePrefix: "--shiki-" });
const LANGUES: Record<string, string> = { ts: "typescript", sh: "bash", shell: "bash", text: "text" };

const echappe = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Le HTML coloré d'un extrait ; `depart` pose --i (depart + n) sur chaque ligne, pour l'animation de l'accueil */
export async function highlight(code: string, language = "text", depart?: number) {
  const lang = LANGUES[language] ?? language;
  try {
    return await codeToHtml(code, {
      lang,
      theme,
      transformers: depart === undefined ? [] : [{ line(node, n) { node.properties.style = `--i:${depart + n}`; node.properties.class = "line ligne"; } }],
    });
  } catch {
    // langue inconnue de Shiki : le code reste lisible, sans couleur
    return `<pre><code>${echappe(code)}</code></pre>`;
  }
}

export async function CodeBlock({ code, language, filename }: { code: string; language?: string; filename?: string }) {
  // shiki échappe le code ; les extraits sont écrits dans le dépôt, jamais saisis par un visiteur
  const html = await highlight(code, language);
  return (
    <figure className="code my-7 overflow-hidden rounded-[10px] bg-[var(--code-fond)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)]">
      <figcaption className="flex min-h-[44px] items-center justify-between gap-4 border-b border-white/10 pl-5 pr-2">
        <span className="truncate font-mono text-[13px] text-gr">{filename ?? language ?? ""}</span>
        <CopyButton code={code} />
      </figcaption>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </figure>
  );
}
