"use client";

import Link from "next/link";
import { ChevronUp, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { animatePyramid } from "./animate";
import styles from "./Pyramid.module.css";

type Level = { label: string; href: string };

export default function Pyramid({ levels }: { levels: Level[] }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const control = useRef<HTMLButtonElement>(null);
  const links = useRef<HTMLDivElement>(null);
  const selection = useRef<number | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (canvas.current) return animatePyramid(canvas.current, () => selection.current);
  }, []);

  function open() {
    selection.current = 0;
    setActive(true);
  }

  function reset() {
    selection.current = null;
    setActive(false);
    control.current?.focus({ preventScroll: true });
  }

  return (
    <nav
      id="objectifs"
      className={styles.pyramid}
      aria-label="Explorer les cours du collège"
      onKeyDown={event => {
        if (event.key === "Escape" && active) reset();
      }}
    >
      <div className={styles.menu} onPointerEnter={event => {
        if (event.pointerType === "mouse") open();
      }}>
        <button
          className={styles.caption}
          ref={control}
          type="button"
          aria-label="Collège"
          aria-expanded={active}
          aria-controls="parcours"
          onClick={event => {
            open();
            if (event.detail === 0) {
              requestAnimationFrame(() => links.current?.querySelector("a")?.focus({ preventScroll: true }));
            }
          }}
        >
          Collège · Choisis ta classe <ChevronUp size={15} aria-hidden="true" />
        </button>
        <div className={styles.controls}>
          {levels.map(({ href, label }) => (
            <Link key={href} href={href} aria-label={label}>{label[0]}<sup>e</sup></Link>
          ))}
        </div>
      </div>
      <div className={styles.stage} data-active={active}>
        <canvas ref={canvas} aria-hidden="true" />
        <div className={styles.poster} aria-hidden="true" />
        <div id="parcours" ref={links} aria-live="polite">
          {active && (
            <div className={styles.choices} data-count={levels.length} role="group" aria-label="Collège">
              {levels.map(({ href, label }) => (
                <Link key={href} href={href} aria-label={label}>
                  <span>{label[0]}<sup>e</sup></span>
                </Link>
              ))}
            </div>
          )}
        </div>
        {active && (
          <button type="button" className={styles.reset} onClick={reset} title="Vue d’ensemble" aria-label="Vue d’ensemble">
            <RotateCcw size={17} /> <span>Vue d’ensemble</span>
          </button>
        )}
      </div>
    </nav>
  );
}
