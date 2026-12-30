import Link from "next/link";
import { BookOpen, CalendarDays, Gamepad2 } from "lucide-react";
import { faces } from "@/lib/learning";
import Pyramid from "./pyramid/Pyramid";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} aria-label="Cours de mathématiques">
      <div className={styles.intro}>
        <h1 className={styles.title}>
          <span>Deviens</span>{" "}
          <span>ceinture noire</span>{" "}
          <em>en mathématiques.</em>
        </h1>
        <p>Sur DojoMath, tu peux suivre des cours de maths en ligne avec un professeur certifié, à la séance, au mois ou en stage pendant les vacances.</p>
      </div>
      <Pyramid faces={faces} />
      <nav className={styles.actions} aria-label="Accès rapides">
        <Link href="/reservation">
          <CalendarDays aria-hidden="true" />
          <span>Réserver un créneau</span>
        </Link>
        <Link href="/cours">
          <BookOpen aria-hidden="true" />
          <span>Réviser gratuitement</span>
        </Link>
        <button type="button" disabled title="Bientôt disponible">
          <Gamepad2 aria-hidden="true" />
          <span>Apprendre en jouant</span>
        </button>
      </nav>
    </section>
  );
}
