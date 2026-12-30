import Link from "next/link";
import { ArrowRight } from "lucide-react";

import Breadcrumbs from "@/components/Breadcrumbs";
import RevisionShelf from "@/components/RevisionShelf";
import { pageMetadata } from "@/lib/metadata";

export const revalidate = 21600;

export const metadata = pageMetadata(
  "Exercices corrigés de maths au collège et fiches PDF",
  "Révisez les fractions, les équations et le théorème de Pythagore avec des exemples détaillés. Fiches et exercices de 6e et 4e en accès libre, sans compte.",
  "/ressources",
);

export default function ResourcesPage() {
  return (
    <main className="px-4 pb-24 pt-24 sm:px-6 md:pt-32">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs items={[{ label: "Ressources", href: "/ressources" }]} />
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Exercices corrigés</h1>
        <RevisionShelf />
        <Link href="/ressources/equations-premier-degre" className="mt-6 flex items-center justify-between gap-5 rounded-3xl border border-[#b88a3b]/30 bg-[#fffaf3] p-6 text-xl font-semibold text-[#6f1022]">
          Résoudre une équation du premier degré <ArrowRight size={20} className="shrink-0" />
        </Link>
      </div>
    </main>
  );
}
