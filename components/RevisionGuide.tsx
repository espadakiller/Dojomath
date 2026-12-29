import Link from "next/link";
import { ArrowRight, BookOpen, FileDown } from "lucide-react";
import Breadcrumbs from "./Breadcrumbs";
import RevisionFigure from "./RevisionFigure";
import ShareLesson from "./ShareLesson";
import { chapters } from "@/lib/chapters";
import { guides, type Guide } from "@/lib/revisions";
import { absoluteUrl } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import styles from "./Revisions.module.css";

export function guideMetadata(guide: Guide) {
  return pageMetadata(
    `${guide.title} · ${guide.exercises.length} exercices corrigés`,
    guide.description,
    `/ressources/${guide.slug}`,
    `/partage/${guide.slug}.png`,
  );
}

export default function RevisionGuide({ guide }: { guide: Guide }) {
  const { grade, slug, title, intro, question, explanation, steps, warning, exercises, documents, parentTip } = guide;
  const href = `/ressources/${slug}`;
  const files = chapters[grade]?.flatMap(c => c.documents) ?? [];
  const library = documents.map(id => files.find(file => file.href === `/fiches/${grade}/${id}.pdf`));
  const others = guides.filter(other => other.slug !== slug);
  const lesson = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: title,
    description: guide.description,
    url: absoluteUrl(href),
    image: absoluteUrl(`/partage/${slug}.png`),
    inLanguage: "fr-FR",
    educationalLevel: grade,
    isAccessibleForFree: true,
    learningResourceType: "Fiche de révision",
    teaches: guide.topic,
    publisher: { "@id": absoluteUrl("/#organization") },
  };

  return (
    <main className={styles.guide}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(lesson).replace(/</g, "\\u003c") }} />
      <Breadcrumbs items={[{ label: "Ressources", href: "/ressources" }, { label: guide.topic, href }]} />
      <article>
        <header className={styles.top}>
          <div>
            <p className={styles.eyebrow}><BookOpen size={17} /> Maths · {grade} · Gratuit</p>
            <h1>{title}</h1>
            <p>{intro}</p>
          </div>
          <RevisionFigure slug={slug} />
        </header>
        <ShareLesson url={absoluteUrl(href)} />
        <section className={styles.paper}>
          <h2>{question}</h2>
          <p>{explanation}</p>
          <ol>{steps.map(step => <li key={step}>{step}</li>)}</ol>
          <p className={styles.tip}><strong>À retenir</strong> {warning}</p>
        </section>
        <section className={styles.paper}>
          <h2>{exercises.length} exercices corrigés</h2>
          <p>Résous chaque exercice sur papier avant de déplier sa correction.</p>
          {exercises.map(([exercise, solution], i) => (
            <details key={exercise}>
              <summary><span>{i + 1}</span> {exercise}</summary>
              <p>{solution}</p>
            </details>
          ))}
        </section>
        {library.length > 0 && (
          <section className={styles.paper}>
            <h2>Fiches PDF à télécharger</h2>
            {library.map(file => file && (
              <a className={styles.download} key={file.href} href={file.href} download>
                <FileDown size={19} /> {file.title} · {file.pages} p.
              </a>
            ))}
            <Link href={`/cours/${grade}`} className={styles.inline}>Tous les chapitres de maths en {grade} <ArrowRight size={16} /></Link>
          </section>
        )}
        <aside className={styles.parents}>
          <h2>Pour les parents</h2>
          <p>{parentTip}</p>
          <p>Si cette étape reste difficile, je peux la reprendre avec votre enfant en visio. Une séance individuelle coûte 30 € pour une heure.</p>
          <div className={styles.more}>
            <Link href={grade === "Collège" ? "/reservation" : `/reservation?niveau=${grade}`}>Voir les créneaux <ArrowRight size={16} /></Link>
            <Link href="/tarifs">Comparer les tarifs</Link>
          </div>
        </aside>
      </article>
      <nav className={styles.more} aria-label="Autres fiches gratuites">
        {others.map(item => <Link key={item.slug} href={`/ressources/${item.slug}`}>{item.title} <ArrowRight size={16} /></Link>)}
        <Link href="/ressources/equations-premier-degre">Résoudre une équation <ArrowRight size={16} /></Link>
      </nav>
    </main>
  );
}
