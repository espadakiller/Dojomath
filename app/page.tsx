import Link from "next/link";
import localFont from "next/font/local";
import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import ClassGallery from "@/components/ClassGallery";
import ChalkWriting from "@/components/ChalkWriting";
import styles from "./page.module.css";
import FAQ from "@/components/FAQ";
import Hero from "@/components/Hero";
import { pricingPlans } from "@/lib/pricing";

const chalk = localFont({
  src: [
    { path: "./fonts/caveat-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/caveat-latin-600-normal.woff2", weight: "600" },
  ],
});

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
        <ChalkWriting className={`${styles.writing} ${chalk.className}`}>
          <h2><span>Un enseignant certifié,</span>{" "}<span>à vos côtés.</span></h2>
          <p>J’enseigne les maths au collège et je donne des cours particuliers depuis plus de cinq ans.</p>
          <p>En cours, on part de ton cahier. Tu me montres où tu as bloqué, on reprend ensemble, puis c’est toi qui m’expliques la suite.</p>
        </ChalkWriting>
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
