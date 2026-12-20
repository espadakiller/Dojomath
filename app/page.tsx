import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import styles from "./page.module.css";
import FAQ from "@/components/FAQ";
import Hero from "@/components/Hero";
import PremiumButton from "@/components/PremiumButton";
import PricingCard from "@/components/PricingCard";
import SectionTitle from "@/components/SectionTitle";
import { pricingPlans } from "@/lib/pricing";

export const metadata = pageMetadata(
  "Cours particuliers de maths en ligne",
  "Cours individuels de mathématiques en visio, du collège au supérieur, avec un enseignant certifié. Une séance de 1 h à 30 € sans engagement.",
  "/",
);

export default function HomePage() {
  return (
    <main className={styles.home}>
      <Hero />

      <section className={styles.sample}>
        <div className={styles.lesson}>
          <div>
            <p className={styles.label}>Extrait de cours · 4e</p>
            <h2>Pourquoi le 5 <em>change-t-il de signe ?</em></h2>
            <p className="mt-5 text-lg leading-8">C’est souvent là que l’élève hésite. En cours, on écrit chaque opération des deux côtés de l’égalité. Puis on essaie avec d’autres nombres, sans aide.</p>
            <Link className="mt-5 inline-block font-semibold text-[#ffe0ac] underline underline-offset-4" href="/ressources/equations-premier-degre">Continuer avec les exercices corrigés</Link>
          </div>
          <div className={styles.board}>
            <p className={styles.equation}>3x <span>+ 5</span> = 20</p>
            <p className="mt-6 text-lg">Quelle opération permet d’isoler 3x ?</p>
            {[
              ["Soustraire 5 des deux côtés", "Exact ! On obtient 3x + 5 − 5 = 20 − 5, donc 3x = 15. On divise les deux côtés par 3 et on trouve x = 5."],
              ["Ajouter 5 des deux côtés", "L’égalité reste vraie, mais on obtient 3x + 10 = 25. Pour faire disparaître le + 5, essaie l’opération inverse."],
            ].map(([choice, explanation]) => (
              <details key={choice} name="equation" className="mt-3 rounded-xl border border-white/35 px-4 open:bg-white/10">
                <summary className="cursor-pointer py-4 font-medium">{choice}</summary>
                <p className="pb-4 leading-7 text-[#fff1ce]">{explanation}</p>
              </details>
            ))}
          </div>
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
          <p className="mt-6 text-center text-sm text-[#645c58]">Avant tout paiement, consultez les <Link className="font-semibold text-[#6f1022] underline" href="/conditions-generales-de-vente">conditions générales de vente</Link>.</p>
        </div>
      </section>

      <section className={styles.teacher}>
        <div className={styles.photo}>
          <Image src="/hero-rail/rail-02.png" width={960} height={820} sizes="(max-width: 760px) 95vw, 40vw" alt="Un élève travaille sur son cahier pendant une séance en visio" />
        </div>
        <div>
          <p className={styles.label}>Votre professeur</p>
          <h2>Un enseignant certifié, <em>à vos côtés.</em></h2>
          <p>J’enseigne au collège et je donne des cours particuliers depuis plus de cinq ans. J’ai obtenu une licence de mathématiques à Strasbourg et un master enseignement à Dijon, après un DUT en génie civil.</p>
          <p>En début de séance, je demande à l’élève de me montrer où il s’est arrêté. On reprend cette étape ensemble, puis je lui propose un autre exercice pour qu’il puisse refaire le raisonnement seul.</p>
          <Link href="/contact">Me poser une question <ArrowUpRight size={19} /></Link>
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
