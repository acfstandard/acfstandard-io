import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { AgentAcf } from "@/components/AgentAcf";
import { enJson, noeudsSite } from "@/lib/donnees-structurees";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  // Valeurs par défaut : chaque page déclare son titre, sa description et son adresse canonique (lib/meta.ts).
  return {
    title: { default: t("title"), template: "%s | acfstandard.io" },
    description: t("description"),
    metadataBase: new URL("https://acfstandard.io"),
    openGraph: {
      title: t("title"),
      description: t("description"),
      siteName: "acfstandard.io",
      locale: locale === "fr" ? "fr_FR" : "en_US",
      type: "website",
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/InstrumentSans.woff2" as="font" type="font/woff2" crossOrigin="" />
        <meta name="theme-color" content="#050c1a" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: enJson(noeudsSite(locale === "fr")) }} />
      </head>
      <body>
        <NextIntlClientProvider messages={messages}>{children}<AgentAcf /></NextIntlClientProvider>
      </body>
    </html>
  );
}
