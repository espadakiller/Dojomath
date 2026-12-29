import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck } from "lucide-react";
import { courses } from "@/lib/learning";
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
          De la 6e à la 3e, je reprends ce qui bloque avec votre enfant. Puis il résout un exercice seul pour vérifier qu’il a compris.
        </p>
        <div className={styles.actions}>
          <Link href="/reservation?plan=liberte">Voir les créneaux <ArrowRight size={20} /></Link>
          <Link href="/contact">Poser une question</Link>
        </div>
        <p className={styles.price}><strong>30 € pour 1 h</strong> · En individuel, sans engagement</p>
        <Link href="/cours" className={styles.explore}>Tous les cours <ArrowUpRight size={16} /></Link>
      </div>
      <Pyramid levels={courses.map(({ label, slug }) => ({ label, href: `/cours/${slug}` }))} />
    </section>
  );
}
