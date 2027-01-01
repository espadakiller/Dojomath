import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { Check, ShieldCheck, X } from "lucide-react";

import Breadcrumbs from "@/components/Breadcrumbs";
import PricingCard from "@/components/PricingCard";
import { comparisonRows, pricingPlans, type PlanId } from "@/lib/pricing";

export const metadata = pageMetadata("Tarifs des cours particuliers de maths en ligne dès 30 €", "1 h à 30 € sans engagement, 4 h par mois à 110 € ou 3 h de stage à 75 € pendant les vacances. Comparez les cours individuels au collège.", "/tarifs");

const planOrder: PlanId[] = ["liberte", "progression", "stage"];

export default function TarifsPage() {
  return (
    <main className="px-5 pb-24 pt-36">
      <div className="mx-auto max-w-7xl">
        <Breadcrumbs items={[{ label: "Cours particuliers", href: "/tarifs" }]} />
        <header className="mb-9 grid items-center gap-5 lg:grid-cols-[.9fr_1.1fr] lg:gap-12">
          <h1 className="text-4xl font-semibold leading-[1.06] tracking-[-.05em] sm:text-5xl lg:text-6xl">
            Comment se passe <em className="font-serif font-normal text-[#6f1022]">un cours&nbsp;?</em>
          </h1>
          <div className="max-w-2xl space-y-3 text-base leading-relaxed text-[#493831] md:text-lg">
            <p>Je donne des cours particuliers de maths en visio. Une séance dure une heure. On adapte le nombre d’heures et le rythme des cours à tes besoins.</p>
            <p>Je t’envoie un lien Google Meet. À l’heure du cours, tu cliques dessus et on se retrouve en ligne. Je partage mon écran pour que tu puisses suivre chaque étape du calcul ou de la construction, comme au tableau.</p>
          </div>
        </header>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {pricingPlans.map((plan) => (
            <div id={plan.id} key={plan.id} className="scroll-mt-32">
              <PricingCard title={plan.title} price={plan.price} description={plan.description} features={[...plan.features]} link={`/reservation?plan=${plan.id}`} badge={plan.badge} highlighted={"highlighted" in plan ? plan.highlighted : false} ctaLabel="Voir les créneaux" />
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-start gap-4 rounded-2xl border border-[#245447]/20 bg-[#f4fbf7] p-5 text-[#245447]">
          <ShieldCheck className="mt-0.5 shrink-0" size={22} />
          <p className="leading-7"><strong>Paiement sécurisé :</strong> Stripe traite la carte bancaire. DojoMath ne reçoit pas les données complètes de la carte. Aucun prélèvement récurrent n’est créé sans indication et validation explicites sur la page de paiement.</p>
        </div>

        <section className="mt-12 overflow-hidden rounded-[2rem] border border-[#b88a3b]/25 bg-[#fffaf3] shadow-xl shadow-[#6f1022]/8">
          <div className="border-b border-[#b88a3b]/20 bg-[#fffaf6] p-6 md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#6f1022]">Comparatif</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-[-0.05em] text-[#171313]">Ce qui est inclus</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead><tr className="border-b border-[#b88a3b]/20 text-sm text-[#645c58]"><th className="w-[28%] px-6 py-5 font-semibold text-[#171313]">Inclus</th>{pricingPlans.map((plan) => <th key={plan.id} className="px-6 py-5 font-semibold"><span className="block text-[#171313]">{plan.title}</span><span className="mt-1 block text-xs text-[#6f1022]">{plan.price}</span></th>)}</tr></thead>
              <tbody>{comparisonRows.map((row) => <tr key={row.label} className="border-b border-[#b88a3b]/15 text-[#171313] last:border-b-0"><td className="px-6 py-5 font-medium">{row.label}</td>{planOrder.map((planId) => <td key={planId} className="px-6 py-5">{row.included[planId] ? <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#6f1022] text-white" aria-label="Inclus"><Check size={17} /></span> : <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#b88a3b]/35 text-[#b88a3b]" aria-label="Non inclus"><X size={17} /></span>}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </section>

        <section className="mt-10 rounded-[2rem] border border-[#b88a3b]/25 bg-[#fffaf3] p-7 md:p-10">
          <h2 className="text-3xl font-semibold tracking-[-0.04em]">À lire avant de payer</h2>
          <div className="mt-5 grid gap-4 text-[#645c58] md:grid-cols-3">
            <p className="rounded-2xl bg-[#fffaf6] p-5"><strong className="block text-[#171313]">Déplacement</strong><span className="mt-2 block leading-7">Une demande faite plus de 24 h avant la séance peut être déplacée sans perte du crédit.</span></p>
            <p className="rounded-2xl bg-[#fffaf6] p-5"><strong className="block text-[#171313]">Paiement</strong><span className="mt-2 block leading-7">Le nombre d’heures créditées est indiqué avant la validation du paiement.</span></p>
            <p className="rounded-2xl bg-[#fffaf6] p-5"><strong className="block text-[#171313]">Questions</strong><span className="mt-2 block leading-7">En cas de doute sur une formule, utilisez d’abord le formulaire de contact.</span></p>
          </div>
          <p className="mt-6 text-sm">Consultez les <Link href="/conditions-generales-de-vente" className="font-semibold text-[#6f1022] underline">conditions générales de vente</Link> et la <Link href="/confidentialite" className="font-semibold text-[#6f1022] underline">politique de confidentialité</Link>.</p>
        </section>
      </div>
    </main>
  );
}
