"use client";

import { useEffect, useRef } from "react";
import { createAstrolabe } from "./astrolabe/renderer";
import styles from "./Astrolabe.module.css";

export default function Astrolabe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let model: ReturnType<typeof createAstrolabe> | undefined;
    let frame = 0;
    let last = 0;
    let time = 0;
    let x = 0, y = 0, scroll = 0;
    let targetX = 0, targetY = 0;

    function resize() {
      if (!model || reduced.matches) return;
      const ratio = Math.min(2, Math.max(1.35, window.devicePixelRatio));
      const size = Math.min(1080, Math.round(canvas.clientWidth * ratio));
      if (canvas.width !== size) canvas.width = canvas.height = size;
    }

    function animate(now: number) {
      if (!model) return;
      const dt = last ? Math.min((now - last) / 1000, 0.075) : 0;
      last = now;
      time += dt;
      const ease = 1 - Math.exp(-7 * dt);
      x += (targetX - x) * ease;
      y += (targetY - y) * ease;
      scroll += (Math.min(1, Math.max(0, window.scrollY / window.innerHeight)) - scroll) * ease;
      model.render(time, x, y, scroll);
      if (!canvas.dataset.ready) canvas.dataset.ready = "true";
      frame = requestAnimationFrame(animate);
    }

    function stop() {
      cancelAnimationFrame(frame);
      frame = last = 0;
    }

    function sync() {
      // Recheck the stage itself after a resize or a user preference change.
      // The canvas floats independently and can briefly leave the viewport.
      const { top, bottom } = canvas.parentElement!.getBoundingClientRect();
      if (bottom < 70 || top > window.innerHeight || reduced.matches || document.hidden) {
        stop();
        if (reduced.matches && canvas.dataset.ready) {
          // Remove the last GPU frame before showing the still beneath it.
          canvas.width = canvas.height = 1;
          delete canvas.dataset.ready;
        }
        return;
      }
      if (frame) return;
      if (model === undefined) model = createAstrolabe(canvas);
      if (!model) return;
      resize();
      frame = requestAnimationFrame(animate);
    }

    function lost(event: Event) {
      event.preventDefault();
      stop();
      model = null;
      delete canvas.dataset.ready;
    }
    function restored() {
      model = undefined;
      sync();
    }
    function move(event: PointerEvent) {
      const rect = canvas.getBoundingClientRect();
      targetX = (event.clientX - rect.left) / rect.width - 0.5;
      targetY = (event.clientY - rect.top) / rect.height - 0.5;
    }
    function reset() { targetX = targetY = 0; }

    const dimensions = new ResizeObserver(() => {
      resize();
      sync();
    });
    dimensions.observe(canvas.parentElement!);
    window.addEventListener("scroll", sync, { passive: true });
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restored);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", reset);
    canvas.addEventListener("pointercancel", reset);

    return () => {
      stop();
      dimensions.disconnect();
      window.removeEventListener("scroll", sync);
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", reset);
      canvas.removeEventListener("pointercancel", reset);
      model?.dispose();
    };
  }, []);

  return (
    <div className={styles.stage} aria-hidden="true">
      <canvas className={styles.instrument} ref={ref} width="800" height="800" />
    </div>
  );
}
