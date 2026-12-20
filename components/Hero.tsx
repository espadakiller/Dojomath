"use client";

import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BadgeCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Notebook from "./Notebook";
import styles from "./Hero.module.css";

const courses = [
  { title: "Collège", level: "6ᵉ — 3ᵉ", text: "Reprendre les bases et réussir ses contrôles", href: "/cours-maths-college-en-ligne" },
  { title: "Lycée", level: "2ᵈᵉ — Terminale", text: "Des fonctions aux probabilités, spécialité comprise", href: "/cours-maths-lycee-en-ligne" },
  { title: "Brevet", level: "Préparation", text: "S’entraîner sur les annales et soigner sa rédaction", href: "/preparation-brevet-maths" },
  { title: "Bac", level: "Préparation", text: "Gagner en méthode et gérer son temps à l’écrit", href: "/preparation-bac-maths" },
];

export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(0);
  const course = courses[index];

  useEffect(() => {
    const root = section.current!;
    const stage = scene.current!;
    const links = Array.from(list.current!.querySelectorAll("a"));
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    let previous = -1;

    function update() {
      frame = 0;
      const bounds = root.getBoundingClientRect();
      if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
      const mobile = window.innerWidth < 900;
      const focus = window.innerHeight * (mobile ? 0.78 : 0.57);
      const positions = links.map(link => link.getBoundingClientRect());
      const progress = Math.max(0, Math.min(1, (focus - positions[0].top) /
        (positions[positions.length - 1].bottom - positions[0].top)));
      const step = positions.reduce((result, rect, i) => rect.top <= focus ? i : result, -1);
      // A manual selection stays in place until the next course crosses the focus line.
      if (previous !== step) {
        setIndex(Math.max(0, step));
        previous = step;
      }
      const entry = Math.min(1, Math.max(0, -bounds.top / (window.innerHeight * 0.6)));
      stage.style.setProperty("--turn", `${(entry * 25 + progress * 31).toFixed(2)}deg`);
      stage.style.setProperty("--orbit", `${(entry * 32 + progress * 124).toFixed(2)}deg`);
    }

    function requestUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function syncMotion() {
      if (motion.matches) {
        window.addEventListener("scroll", requestUpdate, { passive: true });
        window.addEventListener("resize", requestUpdate);
        requestUpdate();
      } else {
        stop();
      }
    }
    function stop() {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      cancelAnimationFrame(frame);
      frame = 0;
      stage.removeAttribute("style");
    }
    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => {
      motion.removeEventListener("change", syncMotion);
      stop();
    };
  }, []);

  function change(direction: number) {
    setIndex(value => (value + direction + courses.length) % courses.length);
  }

  return (
    <section ref={section} className={styles.hero} data-volume={index} aria-label="Cours de mathématiques">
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

      <div
        ref={scene}
        className={styles.scene}
        onTouchStart={event => {
          const touch = event.touches[0];
          swipe.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
        }}
        onTouchCancel={() => { swipe.current = null; }}
        onTouchEnd={event => {
          if (!swipe.current) return;
          const touch = event.changedTouches[0];
          const dx = touch.clientX - swipe.current.x;
          const dy = touch.clientY - swipe.current.y;
          swipe.current = null;
          if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.7)) change(dx < 0 ? 1 : -1);
        }}
        onPointerMove={event => {
          if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
          const el = event.currentTarget;
          const rect = el.getBoundingClientRect();
          el.style.setProperty("--yaw", `${((event.clientX - rect.left) / rect.width - 0.5) * 32}deg`);
          el.style.setProperty("--pitch", `${(0.5 - (event.clientY - rect.top) / rect.height) * 20}deg`);
        }}
        onPointerLeave={event => {
          event.currentTarget.style.removeProperty("--yaw");
          event.currentTarget.style.removeProperty("--pitch");
        }}
      >
        <div className={styles.art}>
          <Notebook title={course.title} level={course.level} volume={index} />
        </div>
        <div className={styles.controls}>
          <button type="button" aria-label="Cahier précédent" onClick={() => change(-1)}><ArrowLeft size={20} /></button>
          <Link href={course.href} aria-live="polite" aria-atomic="true">
            <span>0{index + 1} / 04</span>{course.title} <ArrowUpRight size={18} />
          </Link>
          <button type="button" aria-label="Cahier suivant" onClick={() => change(1)}><ArrowRight size={20} /></button>
        </div>
      </div>

      <div id="objectifs" className={styles.program}>
        <h2 className={styles.eyebrow}><ArrowDown size={18} /> Quel est votre objectif ?</h2>
        <div ref={list}>
          {courses.map(({ title, text, href }, i) => (
            <Link
              key={href}
              href={href}
              data-current={i === index}
              onPointerMove={event => { if (event.pointerType === "mouse") setIndex(i); }}
              onFocus={() => setIndex(i)}
            >
              <span>{title}<small>{text}</small></span><ArrowUpRight />
            </Link>
          ))}
        </div>
        <Link className={styles.extra} href="/remise-a-niveau-maths">Besoin d’une remise à niveau ? <ArrowRight size={17} /></Link>
      </div>
    </section>
  );
}
