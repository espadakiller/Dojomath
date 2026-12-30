import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import ClassGallery from "@/components/ClassGallery";
import styles from "./page.module.css";
import FAQ from "@/components/FAQ";
import Hero from "@/components/Hero";
import { pricingPlans } from "@/lib/pricing";

export const metadata = pageMetadata(
  "Cours de maths en ligne au collège avec un prof certifié",
  "De la 6e à la 3e, travaillez un chapitre en visio avec un professeur certifié. 30 € pour 1 h sans engagement. Fiches et exercices corrigés gratuits.",
  "/",
);

export default function HomePage() {
  return (
    <main className={styles.home}>
      <Hero />

      <section className={styles.teacher}>
        <ClassGallery />
        <div>
          <p className={styles.label}>Votre professeur</p>
          <h2>Un enseignant certifié, <em>à vos côtés.</em></h2>
          <p>J’enseigne au collège et je donne des cours particuliers depuis plus de cinq ans. Après un DUT en génie civil, j’ai fait une licence de maths à Strasbourg puis un master en enseignement à Dijon.</p>
          <p>Pour commencer, je demande à l’élève de me montrer où il s’est arrêté. On reprend cette étape ensemble. Ensuite, je lui propose un autre exercice pour voir s’il arrive à le faire seul.</p>
        </div>
      </section>

      <div className={styles.practical}>
        <section>
          <div className={styles.pricing}>
            <h2>Tarifs</h2>
            <Link href="/tarifs" aria-label="Voir plus sur les tarifs">Voir plus <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <dl className={styles.plans}>
            {pricingPlans.map(plan => (
              <div key={plan.id}>
                <dt>{plan.title}<span>{plan.duration}</span></dt>
                <dd>{plan.price}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section>
          <h2>Quelques questions avant de réserver&nbsp;?</h2>
          <FAQ />
        </section>
      </div>
    </main>
  );
}
