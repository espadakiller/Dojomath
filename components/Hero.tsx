import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck } from "lucide-react";
import { faces } from "@/lib/learning";
import Pyramid from "./pyramid/Pyramid";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} aria-label="Cours de mathématiques">
      <div className={styles.intro}>
        <p className={styles.eyebrow}><BadgeCheck size={20} /> Professeur certifié · Cours en visio</p>
        <h1 className={styles.title}>
          <span><b>Les maths,</b></span>{" "}
          <span><em>enfin claires.</em></span>
        </h1>
        <p className={styles.lead}>
          De la 6e à la 3e, je reprends avec votre enfant une difficulté précise en cours individuel. Il apprend à expliquer sa démarche et à refaire le calcul seul.
        </p>
        <div className={styles.actions}>
          <Link href="/reservation?plan=liberte">Voir les créneaux <ArrowRight size={20} /></Link>
          <Link href="#revisions">Réviser gratuitement</Link>
        </div>
        <p className={styles.price}><strong>30 € pour 1 h</strong> · Sans engagement · <Link href="/tarifs" className="underline underline-offset-4">Tarifs</Link></p>
        <Link href="/contact" className={styles.explore}>Poser une question <ArrowUpRight size={16} /></Link>
      </div>
      <Pyramid faces={faces} />
    </section>
  );
}
