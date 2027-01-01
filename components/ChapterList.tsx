"use client";

import { useState } from "react";
import { ArrowUpRight, Bookmark, BookOpen, ChevronDown, Download, PencilLine, Search } from "lucide-react";
import type { Chapter, LessonFile } from "@/lib/chapters";
import LessonDiagram from "./LessonDiagram";
import styles from "./Lessons.module.css";

function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").trim();
}

function isLesson(file: LessonFile) {
  return file.kind === "Cours" || file.kind === "Fiche";
}

function Files({ files }: { files: LessonFile[] }) {
  if (!files.length) return null;
  return (
    <ul className={styles.files}>
      {files.map(({ title, href, pages, kind }) => (
        <li key={href}>
          <a href={href} target="_blank" rel="noopener noreferrer">
            <span>
              <small>{kind} · PDF · {pages} page{pages > 1 ? "s" : ""}</small>
              {title}
            </span>
            <ArrowUpRight size={17} aria-hidden="true" />
            <span className="sr-only"> (nouvel onglet)</span>
          </a>
          <a href={href} download aria-label={`Télécharger le PDF – ${title}`} title="Télécharger le PDF">
            <Download size={18} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

function ChapterContent({ chapter }: { chapter: Chapter }) {
  const { note, reading, documents } = chapter;
  const lessons = documents.filter(isLesson);
  const exercises = documents.filter(file => !isLesson(file));
  return (
    <div className={styles.body}>
      {note && (
        <section className={styles.note}>
          <h3><Bookmark size={19} aria-hidden="true" /> À retenir</h3>
          <h4>{note.method}</h4>
          <p>{note.lesson}</p>
          <figure className={styles.example}>
            {note.diagram && <LessonDiagram diagram={note.diagram} />}
            <figcaption>{note.formula}</figcaption>
          </figure>
          <p>{note.example}</p>
          <p className={styles.caution}><strong>À surveiller</strong> {note.caution}</p>
        </section>
      )}
      <section className={styles.column}>
        <h3><BookOpen size={20} aria-hidden="true" /> Leçon</h3>
        {reading && <p className={styles.reading}>{reading}</p>}
        <Files files={lessons} />
        {!reading && !lessons.length && <p className={styles.reading}>Leçon à venir.</p>}
      </section>
      <section className={styles.column}>
        <h3><PencilLine size={19} aria-hidden="true" /> Exercices</h3>
        <Files files={exercises} />
        {!exercises.length && <p className={styles.reading}>Exercices à venir.</p>}
      </section>
    </div>
  );
}

export default function ChapterList({ chapters }: { chapters: Chapter[] }) {
  const [query, setQuery] = useState("");
  const term = normalize(query);
  const words = term.split(/\s+/);
  // Keep the corresponding lesson visible even when the search matches a single exercise.
  const items = chapters.filter(chapter => {
    if (!term) return true;
    const files = chapter.documents.map(file => `${isLesson(file) ? "leçon" : "exercices"} ${file.kind} ${file.title}`);
    const text = normalize([chapter.title, chapter.note?.method, chapter.reading, ...files].join(" "));
    return words.every(word => text.includes(word));
  });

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
      {items.map(chapter => (
        <details className={styles.chapter} key={chapter.number + "-" + term} open={!!term}>
          <summary>
            <span className={styles.number}>{String(chapter.number).padStart(2, "0")}</span>
            <span>{chapter.title}</span>
            <small>{chapter.documents.length} PDF</small>
            <ChevronDown size={20} aria-hidden="true" />
          </summary>
          <ChapterContent chapter={chapter} />
        </details>
      ))}
    </section>
  );
}
