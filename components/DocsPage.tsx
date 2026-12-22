import type { ReactNode } from "react";
import { Breadcrumbs } from "./Breadcrumbs";
import { PrevNext } from "./PrevNext";
import { DonneesPage } from "./DonneesPage";
import { enJson, noeudQuestions } from "@/lib/donnees-structurees";

type Props = {
  title: string;
  description?: string;
  /** rubrique de la page ; affichée seulement dans le fil d'Ariane, jamais en surtitre */
  badge?: string;
  children: ReactNode;
};

export function DocsPage({ title, description, badge, children }: Props) {
  const questions = noeudQuestions(children);
  return (
    <article className="max-w-[800px]">
      <DonneesPage titre={title} description={description} />
      {questions.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: enJson(questions) }} />}
      <Breadcrumbs fallback={badge} />
      <header className="mb-12">
        <h1 className="text-[clamp(38px,4.2vw,56px)] leading-[1.02] text-white">{title}</h1>
        {description && <p className="mt-5 max-w-[38em] text-[19px] leading-relaxed text-gr-2 sm:text-[20px]">{description}</p>}
      </header>
      <div className="docs-content">{children}</div>
      <PrevNext />
    </article>
  );
}
