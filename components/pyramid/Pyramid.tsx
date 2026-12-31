"use client";

import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { faces as learningFaces } from "@/lib/learning";
import { animatePyramid } from "./animate";
import styles from "./Pyramid.module.css";

function subscribePalette(update: () => void) {
  window.addEventListener("hashchange", update);
  return () => window.removeEventListener("hashchange", update);
}

export default function Pyramid({ faces }: { faces: typeof learningFaces }) {
  const original = useSyncExternalStore(subscribePalette, () => window.location.hash === "#rouge-or", () => false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const controls = useRef<HTMLDivElement>(null);
  const links = useRef<HTMLDivElement>(null);
  const selection = useRef<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const face = selected === null ? null : faces[selected];

  useEffect(() => {
    if (canvas.current) return animatePyramid(canvas.current, () => selection.current, original);
  }, [original]);

  function select(index: number | null) {
    selection.current = index;
    setSelected(index);
  }

  function reset() {
    if (selected !== null) controls.current?.querySelectorAll("button")[selected]?.focus({ preventScroll: true });
    select(null);
  }

  return (
    <nav
      id="objectifs"
      data-palette={original ? "rouge-or" : "vert-argent"}
      className={styles.pyramid}
      aria-label="Explorer les cours et les annales"
      onKeyDown={event => {
        if (event.key === "Escape") reset();
      }}
    >
      <div className={styles.menu}>
        <p className={styles.caption}>Choisis ton parcours</p>
        <div className={styles.controls} ref={controls}>
          {faces.map(({ title }, index) => (
            <button
              key={title}
              type="button"
              aria-expanded={selected === index}
              aria-controls="parcours"
              onPointerEnter={event => {
                if (event.pointerType === "mouse") select(index);
              }}
              onClick={event => {
                select(index);
                if (event.detail === 0) {
                  requestAnimationFrame(() => links.current?.querySelector("a")?.focus({ preventScroll: true }));
                }
              }}
            >
              {title}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.stage} data-active={!!face} data-inlays={!!face && face.links.length < 4}>
        <canvas key={String(original)} ref={canvas} aria-hidden="true" />
        <div className={styles.poster} aria-hidden="true" />
        <div id="parcours" ref={links} aria-live="polite">
          {face && (
            <div className={styles.choices} key={face.title} data-count={face.links.length} role="group" aria-label={face.title}>
              {face.links.map(({ href, label }) => (
                <Link key={href} href={href} aria-label={label}>
                  {face.title === "Collège" ? <span>{label[0]}<sup>e</sup></span> : label}
                </Link>
              ))}
            </div>
          )}
        </div>
        {face && (
          <button type="button" className={styles.reset} onClick={reset} aria-label="Réinitialiser la pyramide">
            <RotateCcw size={17} />
          </button>
        )}
      </div>
    </nav>
  );
}
