import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, BadgeCheck } from "lucide-react";
import Astrolabe from "./Astrolabe";
import ClassGallery from "./ClassGallery";
import styles from "./Hero.module.css";

const courses = [
  { title: "Collège", text: "Reprendre les bases et réussir ses contrôles", href: "/cours-maths-college-en-ligne" },
  { title: "Lycée", text: "Des fonctions aux probabilités, spécialité comprise", href: "/cours-maths-lycee-en-ligne" },
  { title: "Brevet", text: "S’entraîner sur les annales et soigner sa rédaction", href: "/preparation-brevet-maths" },
  { title: "Bac", text: "Gagner en méthode et gérer son temps à l’écrit", href: "/preparation-bac-maths" },
];

export default function Hero() {
  return (
    <>
      <section className={styles.hero} aria-label="Cours de mathématiques">
        <div className={styles.intro}>
          <p className={styles.eyebrow}><BadgeCheck size={20} /> Professeur certifié · Cours en visio</p>
          <h1 className={styles.title}>
            <span><b>Les maths,</b></span>{" "}
            <span><em>enfin claires.</em></span>
          </h1>
          <p className={styles.lead}>
            Du collège au supérieur, je reprends ce qui bloque avec votre enfant. Puis il résout un exercice seul pour vérifier qu’il a compris.
          </p>
          <div className={styles.actions}>
            <Link href="/reservation?plan=liberte">Voir les créneaux <ArrowRight size={20} /></Link>
            <Link href="/contact">Poser une question</Link>
          </div>
          <p className={styles.price}><strong>30 € pour 1 h</strong> · En individuel, sans engagement</p>
          <Link href="#objectifs" className={styles.explore}><ArrowDown size={16} /> Découvrir les cours</Link>
        </div>
        <Astrolabe />
      </section>

      <section id="objectifs" className={styles.courses} aria-labelledby="course-title">
        <ClassGallery />
        <div className={styles.program}>
          <h2 id="course-title" className={styles.eyebrow}>Quel est votre objectif ?</h2>
          <div>
            {courses.map(({ title, text, href }) => (
              <Link key={href} href={href}>
                <span>{title}<small>{text}</small></span><ArrowUpRight />
              </Link>
            ))}
          </div>
          <Link className={styles.extra} href="/remise-a-niveau-maths">Besoin d’une remise à niveau ? <ArrowRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}
