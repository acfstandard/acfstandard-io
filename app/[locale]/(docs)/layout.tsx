import { Sidebar } from "@/components/Sidebar";
import { Topbar } from "@/components/Topbar";
import { TableOfContents } from "@/components/TableOfContents";
import { Footer } from "@/components/Footer";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Topbar />
      <div className="mx-auto flex max-w-page gap-10 px-[var(--marge)] xl:gap-14">
        <Sidebar />
        <main id="contenu" className="min-w-0 flex-1 pb-24 pt-10 lg:pt-12">
          {children}
        </main>
        <TableOfContents />
      </div>
      <Footer />
    </>
  );
}
