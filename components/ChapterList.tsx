"use client";

import { useState } from "react";
import { ArrowUpRight, Bookmark, ChevronDown, Download, Search } from "lucide-react";
import type { Chapter } from "@/lib/chapters";
import LessonDiagram from "./LessonDiagram";
import styles from "./Lessons.module.css";

function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").trim();
}

export default function ChapterList({ chapters }: { chapters: Chapter[] }) {
  const [query, setQuery] = useState("");
  const term = normalize(query);
  const words = term.split(/\s+/);
  const items = chapters.map((chapter, index) => {
    const documents = !term ? chapter.documents : chapter.documents.filter(file => {
      const text = normalize(`${chapter.title} ${file.kind} ${file.title}`);
      return words.every(word => text.includes(word));
    });
    return { ...chapter, index, documents };
  }).filter(chapter => chapter.documents.length > 0);

  return (
    <section className={styles.library} aria-label="Sommaire des chapitres">
      <div className={styles.tools}>
        <h2>Les chapitres</h2>
        <label className={styles.search}>
          <Search size={18} aria-hidden="true" />
          <input type="search" aria-label="Rechercher un chapitre ou un PDF" placeholder="Recherche par mot-clé" value={query} onChange={event => setQuery(event.target.value)} />
        </label>
      </div>
      <p role="status" className="sr-only">{items.length} chapitre{items.length > 1 ? "s" : ""}</p>
      {!items.length && (
        <div className={styles.empty}>
          Aucun document trouvé. <button onClick={() => setQuery("")}>Afficher tous les chapitres</button>
        </div>
      )}
      {items.map(({ index, title, method, lesson, diagram, formula, example, caution, documents }) => (
        <details className={styles.chapter} key={title + term} open={!!term || index === 0}>
          <summary>
            <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
            <span>{title}</span>
            <small>{documents.length} PDF</small>
            <ChevronDown size={20} aria-hidden="true" />
          </summary>
          <div className={styles.body}>
            <div className={styles.note}>
              <p className={styles.kicker}><Bookmark size={15} aria-hidden="true" /> À retenir</p>
              <h3>{method}</h3>
              <p>{lesson}</p>
              <figure className={styles.example}>
                {diagram && <LessonDiagram diagram={diagram} />}
                <figcaption>{formula}</figcaption>
              </figure>
              <p>{example}</p>
              <p className={styles.caution}><strong>À surveiller</strong> {caution}</p>
            </div>
            <ul className={styles.files}>
              {documents.map(({ title, href, pages, kind }) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    <span>
                      <small>{kind} · PDF · {pages} page{pages > 1 ? "s" : ""}</small>
                      {title}
                    </span>
                    <ArrowUpRight size={18} aria-hidden="true" />
                    <span className="sr-only"> (nouvel onglet)</span>
                  </a>
                  <a href={href} download aria-label={`Télécharger le PDF – ${title}`} title="Télécharger le PDF">
                    <Download size={18} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </details>
      ))}
    </section>
  );
}
