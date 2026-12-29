import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { courses } from "@/lib/learning";
import { chapters } from "@/lib/chapters";
import styles from "./Lessons.module.css";

export default function LessonHeader({ level, resources = false }: { level?: string; resources?: boolean }) {
  const units = level ? chapters[level] : undefined;
  const count = units?.reduce((total, chapter) => total + chapter.documents.length, 0);
  return (
    <header className={styles.cover}>
      <div className={styles.ribbon}>Tout est gratuit</div>
      <p className={styles.kicker}><BookOpen size={17} /> Collège</p>
      <h1 className={level ? styles.gradeTitle : undefined}>
        {level ? <>Maths en <em>{level[0]}<sup>e</sup></em></>
          : resources ? <>Fiches <em>de maths</em></> : <>Choisis <em>ta classe</em></>}
      </h1>
      <p className={styles.description}>
        {units ? `${units.length} chapitres et ${count} PDF à lire ou à télécharger sans compte.`
          : level ? "Un exercice et sa correction à découvrir sans compte."
          : "Fiches de cours, exercices et corrigés en accès libre, sans inscription."}
      </p>
      <nav className={styles.levels} aria-label="Parcours par niveau">
        {courses.map(({ slug, label }) => (
          <Link href={`/cours/${slug}`} key={slug} aria-current={level === slug ? "page" : undefined}>
            <span>{label[0]}<sup>e</sup></span>
            {!level && <small>{chapters[slug] ? `${chapters[slug]?.length} chapitres` : "Exercice corrigé"}</small>}
            {!level && <ArrowUpRight size={20} aria-hidden="true" />}
          </Link>
        ))}
      </nav>
    </header>
  );
}
