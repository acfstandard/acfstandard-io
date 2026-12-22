import { redirect } from "@/i18n/navigation";

// Former URL of the card list.
export default async function LegacyFichesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  redirect({ href: "/doctrine/fiches", locale });
}
