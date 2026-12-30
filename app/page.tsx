import { pageMetadata } from "@/lib/metadata";
import ClassGallery from "@/components/ClassGallery";
import styles from "./page.module.css";
import FAQ from "@/components/FAQ";
import RevisionShelf from "@/components/RevisionShelf";
import Hero from "@/components/Hero";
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
        </div>
      </section>

      <section className={styles.pricing}>
        <div className="mx-auto max-w-7xl">
          <SectionTitle label="Tarifs" title="Une heure ou un suivi régulier ?" />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {pricingPlans.map((plan) => (
              <PricingCard key={plan.id} title={plan.title} price={plan.price} description={plan.description} features={[...plan.features]} badge={plan.badge} highlighted={"highlighted" in plan ? plan.highlighted : false} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-10">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-[#b88a3b]/25 bg-[#fffaf3] p-5 shadow-xl shadow-[#6f1022]/8 md:p-10">
          <SectionTitle label="FAQ" title="Les réponses avant de réserver" />
          <FAQ />
        </div>
      </section>
    </main>
  );
}
