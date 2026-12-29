import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { courses, faces } from "@/lib/learning";
import { chapters } from "@/lib/chapters";
import styles from "./Lessons.module.css";

export default function LessonHeader({ level }: { level?: string }) {
  const units = level ? chapters[level] : undefined;
  const count = units?.reduce((total, chapter) => total + chapter.documents.length, 0);
  return (
    <>
      <header className={styles.cover}>
        <div className={styles.ribbon}>Tout est gratuit</div>
        <p className={styles.kicker}><BookOpen size={17} /> Collège</p>
        <h1 className={level ? styles.gradeTitle : undefined}>
          {level ? <>Maths en <em>{level[0]}<sup>e</sup></em></>
            : <>Choisis <em>ta classe</em></>}
        </h1>
        <p className={styles.description}>
          {units ? `${units.length} chapitres et ${count} PDF à lire ou à télécharger sans compte.`
            : "Fiches de cours, exercices et corrigés en accès libre, sans inscription."}
        </p>
        <nav className={styles.levels} aria-label="Parcours par niveau">
          {courses.map(({ slug, label }) => (
            <Link href={`/cours/${slug}`} key={slug} aria-current={level === slug ? "page" : undefined}>
              <span>{label[0]}<sup>e</sup></span>
              {!level && <small>{chapters[slug] ? `${chapters[slug]?.length} chapitres` : "Bientôt disponible"}</small>}
              {!level && <ArrowUpRight size={20} aria-hidden="true" />}
            </Link>
          ))}
        </nav>
      </header>
      {level && (
        <nav className={styles.focus} aria-label="Fiches méthode">
          <Link href={level === "4e" ? "/ressources/theoreme-pythagore-4e" : "/ressources/fractions-6e"}>
            {level === "4e" ? "Pythagore en 4e" : "Les fractions en 6e"} · Exercices corrigés <ArrowUpRight size={16} />
          </Link>
          <Link href="/ressources/calcul-fractions">Additionner des fractions <ArrowUpRight size={16} /></Link>
        </nav>
      )}
      {!level && (
        <nav className={styles.pathways} aria-label="Autres parcours">
          {faces.filter(face => face.title !== "Collège").map(({ title, links }) => (
            <section key={title} id={title === "Annales" ? "annales" : undefined}>
              <h2>{title}</h2>
              <p>Bientôt disponible</p>
              {links.map(({ label, href }) => (
                <Link key={href} href={href}>{label} <ArrowUpRight size={17} aria-hidden="true" /></Link>
              ))}
            </section>
          ))}
        </nav>
      )}
    </>
  );
}
