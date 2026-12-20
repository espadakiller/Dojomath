import { createPyramid } from "./renderer";

const overview = -Math.PI / 4;
const duration = 720;

// Keep the four destinations attached to the same physical faces. Shortest
// turns also let a new hover interrupt a rotation without jumping.
export function animatePyramid(canvas: HTMLCanvasElement, selection: () => number | null) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let model: ReturnType<typeof createPyramid> | undefined;
  let frame = 0;
  let last = 0;
  let time = 0;
  let selected: number | null = null;
  let yaw = overview;
  let zoom = 0;
  let startYaw = yaw;
  let startZoom = zoom;
  let turn = 0;
  let elapsed = duration;

  function draw(now: number) {
    if (!model) return;
    const dt = last ? Math.min(100, now - last) : 0;
    last = now;
    time += dt / 1000;
    const face = selection();
    if (face !== selected) {
      selected = face;
      startYaw = yaw;
      startZoom = zoom;
      const target = face === null ? overview : -face * Math.PI / 2;
      turn = Math.atan2(Math.sin(target - yaw), Math.cos(target - yaw));
      elapsed = 0;
    }
    elapsed = Math.min(duration, elapsed + dt);
    const t = elapsed / duration;
    const ease = t * t * (3 - 2 * t);
    const drift = face === null ? 0.075 * Math.sin(time * 0.52) : 0;
    yaw = startYaw + (turn + drift) * ease;
    const pullBack = face !== null ? startZoom * Math.sin(ease * Math.PI) * 0.75 : 0;
    zoom = Math.max(0, startZoom + ((face === null ? 0 : 1) - startZoom) * ease - pullBack);
    const tilt = 0.16 + (1 - zoom) * (0.18 + 0.024 * Math.sin(time * 0.63));
    model.render(yaw, tilt, zoom, time);
    if (!canvas.dataset.live) canvas.dataset.live = "true";
    frame = requestAnimationFrame(draw);
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = last = 0;
  }

  function sync() {
    const rect = canvas.getBoundingClientRect();
    if (reduced.matches || document.hidden || rect.bottom < 70 || rect.top > innerHeight) {
      stop();
      if (reduced.matches) delete canvas.dataset.live;
      return;
    }
    if (model === undefined) model = createPyramid(canvas);
    if (!model) return;
    const width = Math.min(1320, Math.round(canvas.clientWidth * Math.max(1.6, devicePixelRatio)));
    if (width !== canvas.width) {
      canvas.width = width;
      canvas.height = Math.round(width * 522 / 660);
    }
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function lost(event: Event) {
    event.preventDefault();
    stop();
    model = null;
    delete canvas.dataset.live;
  }

  function restored() {
    model = undefined;
    sync();
  }

  const size = new ResizeObserver(sync);
  size.observe(canvas);
  window.addEventListener("scroll", sync, { passive: true });
  reduced.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", restored);

  return () => {
    stop();
    size.disconnect();
    window.removeEventListener("scroll", sync);
    document.removeEventListener("visibilitychange", sync);
    reduced.removeEventListener("change", sync);
    canvas.removeEventListener("webglcontextlost", lost);
    canvas.removeEventListener("webglcontextrestored", restored);
    model?.dispose();
  };
}
