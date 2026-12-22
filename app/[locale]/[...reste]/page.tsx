import { notFound } from "next/navigation";

// Toute adresse inconnue arrive ici et affiche app/[locale]/not-found.tsx, au lieu d'une page blanche.
export default function Inconnue() {
  notFound();
}
