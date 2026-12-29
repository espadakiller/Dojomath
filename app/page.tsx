import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ClassGallery from "@/components/ClassGallery";
import styles from "./page.module.css";
import FAQ from "@/components/FAQ";
import RevisionShelf from "@/components/RevisionShelf";
import Hero from "@/components/Hero";
import PremiumButton from "@/components/PremiumButton";
import PricingCard from "@/components/PricingCard";
import SectionTitle from "@/components/SectionTitle";
import { pricingPlans } from "@/lib/pricing";

export const revalidate = 21600;

export const metadata = pageMetadata(
  "Cours de maths en ligne au collège avec un prof certifié",
  "De la 6e à la 3e, travaillez un chapitre en visio avec un professeur certifié. 30 € pour 1 h sans engagement. Fiches et exercices corrigés gratuits.",
  "/",
);

export default function HomePage() {
  return (
    <main className={styles.home}>
      <Hero />
      <RevisionShelf />

      <section className={styles.teacher}>
        <ClassGallery />
        <div>
          <p className={styles.label}>Votre professeur</p>
          <h2>Un enseignant certifié, <em>à vos côtés.</em></h2>
          <p>J’enseigne au collège et je donne des cours particuliers depuis plus de cinq ans. J’ai obtenu une licence de mathématiques à Strasbourg et un master enseignement à Dijon, après un DUT en génie civil.</p>
          <p>En début de séance, je demande à l’élève de me montrer où il s’est arrêté. On reprend cette étape ensemble, puis je lui propose un autre exercice pour qu’il puisse refaire le raisonnement seul.</p>
          <Link href="/contact">Me poser une question <ArrowUpRight size={19} /></Link>
        </div>
      </section>

      <section className={styles.pricing}>
        <div className="mx-auto max-w-7xl">
          <SectionTitle label="Tarifs" title="Une heure ou un suivi régulier ?" description="Pour un premier cours, choisissez Liberté. Si vous prévoyez quatre heures dans le mois, la formule Progression vous fait économiser 10 €." />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {pricingPlans.map((plan) => (
              <PricingCard key={plan.id} title={plan.title} price={plan.price} description={plan.description} features={[...plan.features]} ctaLabel="Voir les créneaux" link={`/reservation?plan=${plan.id}`} badge={plan.badge} highlighted={"highlighted" in plan ? plan.highlighted : false} />
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-[#645c58]"><Link href="/tarifs" className="font-semibold text-[#6f1022] underline">Comparer les tarifs des cours</Link> · Consultez les <Link className="font-semibold text-[#6f1022] underline" href="/conditions-generales-de-vente">conditions générales de vente</Link>.</p>
        </div>
      </section>

      <section className="px-5 py-10">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-[#b88a3b]/25 bg-[#fffaf3] p-5 shadow-xl shadow-[#6f1022]/8 md:p-10">
          <SectionTitle label="FAQ" title="Les réponses avant de réserver" />
          <FAQ />
        </div>
      </section>

      <section className={styles.closing}>

          <div className="glass mx-auto max-w-4xl rounded-[2rem] p-10 text-center shadow-xl shadow-[#6f1022]/8">
            <h2 className="text-4xl font-semibold tracking-[-0.05em] text-[#171313] md:text-5xl">Quel chapitre vous pose problème ?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-[#645c58]">Choisissez un créneau et décrivez le chapitre ou le contrôle. Si vous hésitez sur la formule, posez d’abord votre question.</p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <PremiumButton href="/reservation">Voir les créneaux</PremiumButton>
              <PremiumButton href="/contact" variant="secondary">Poser une question</PremiumButton>
            </div>
          </div>

      </section>
    </main>
  );
}
