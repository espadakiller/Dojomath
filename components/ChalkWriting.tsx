"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Measure the actual lines after the font loads so a chalk stroke follows
// the text across wraps without splitting words or changing the layout.
function strokes(block: HTMLElement) {
  const range = document.createRange();
  range.selectNodeContents(block);
  const box = block.getBoundingClientRect();
  const lines = [...range.getClientRects()].filter(rect => rect.width > 0);
  const frames: Keyframe[] = [];
  let distance = 0;
  for (const [i, line] of lines.entries()) {
    const top = i ? (lines[i - 1].bottom + line.top) / 2 - box.top : -6;
    const bottom = i + 1 < lines.length ? (line.bottom + lines[i + 1].top) / 2 - box.top : box.height + 6;
    for (const x of [-6, line.right - box.left + 8]) {
      if (x > 0) distance += line.width;
      frames.push({
        offset: distance,
        clipPath: `polygon(-6px -6px, 105% -6px, 105% ${top}px, ${x + 5}px ${top}px, ${x - 5}px ${bottom}px, -6px ${bottom}px)`,
        easing: "ease-in-out",
      });
    }
  }
  for (const frame of frames) frame.offset = Number(frame.offset) / distance;
  return { block, frames, distance };
}

export default function ChalkWriting({ children, className }: { children: ReactNode; className: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const text = ref.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!text || motion.matches || !window.IntersectionObserver) return;

    const animations: Animation[] = [];
    function finish() {
      animations.forEach(animation => animation.cancel());
      text?.removeAttribute("data-waiting");
      observer.disconnect();
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const parts = Array.from(text.querySelectorAll<HTMLElement>("h2 > span, p"), strokes);
      const total = parts.reduce((sum, part) => sum + part.distance, 0);
      let delay = 0;
      for (const { block, frames, distance } of parts) {
        const duration = 4400 * distance / total;
        animations.push(block.animate(frames, { delay, duration, fill: "backwards" }));
        delay += duration + 100;
      }
      text.removeAttribute("data-waiting");
    }, { rootMargin: "0px 0px -10% 0px" });

    text.dataset.waiting = "";
    let mounted = true;
    document.fonts.ready.then(() => {
      if (mounted && !motion.matches) observer.observe(text);
    });
    motion.addEventListener("change", finish);
    const size = new ResizeObserver(() => {
      if (animations.length) finish();
    });
    size.observe(text);
    return () => {
      mounted = false;
      finish();
      motion.removeEventListener("change", finish);
      size.disconnect();
    };
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}
