import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { guides, revisionSeason } from "@/lib/revisions";
import RevisionFigure from "./RevisionFigure";
import styles from "./Revisions.module.css";

export default function RevisionShelf() {
  return (
    <section className={styles.shelf} id="revisions" aria-labelledby="titre-revisions">
      <p className={styles.eyebrow}><Clock3 size={17} /> {revisionSeason(new Date())}</p>
      <h2 id="titre-revisions">15 minutes pour <em>réviser.</em></h2>
      <div className={styles.grid}>
        {guides.map(guide => (
          <Link className={styles.tile} href={`/ressources/${guide.slug}`} key={guide.slug}>
            <span className={styles.tag}>{guide.grade} · {guide.topic}<ArrowUpRight size={20} /></span>
            <RevisionFigure slug={guide.slug} />
            <h3>{guide.teaser}</h3>
            <span className={styles.count}>{guide.exercises.length} exercices corrigés · Gratuit</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
