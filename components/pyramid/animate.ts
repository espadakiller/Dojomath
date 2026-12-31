import { createPyramid } from "./renderer";

const overview = -Math.PI / 4;
const duration = 720;

// Keep the four destinations attached to the same physical faces. Shortest
// turns also let a new hover interrupt a rotation without jumping.
export function animatePyramid(canvas: HTMLCanvasElement, selection: () => number | null, original: boolean) {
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
  let targetX = 0, targetY = 0, intensity = 0;
  let x = 0, y = 0, glow = 0;
  let lean = 0, pitch = 0;
  const stage = canvas.parentElement!;

  function move(event: PointerEvent) {
    if (event.pointerType !== "mouse" || reduced.matches) return;
    const rect = canvas.getBoundingClientRect();
    targetX = 2 * (event.clientX - rect.left) / rect.width - 1;
    targetY = 2 * (event.clientY - rect.top) / rect.height - 1;
    // The light follows the pointer inside the silhouette. Only the menu
    // controls the selected face and camera distance.
    const edge = Math.abs(targetX);
    intensity = targetY > -0.83 + edge * 1.32 && targetY < .86 - edge * .41 ? 1 : 0;
  }

  function leave() {
    intensity = 0;
  }

  function draw(now: number) {
    if (!model) return;
    const dt = last ? Math.min(100, now - last) : 0;
    last = now;
    time += dt / 1000;
    const face = selection();
    if (face !== selected) {
      selected = face;
      leave();
      startYaw = yaw;
      startZoom = zoom;
      const target = face === null ? overview : -face * Math.PI / 2;
      turn = Math.atan2(Math.sin(target - yaw), Math.cos(target - yaw));
      elapsed = 0;
    }
    elapsed = Math.min(duration, elapsed + dt);
    const t = elapsed / duration;
    const ease = t * t * (3 - 2 * t);
    const lightEase = 1 - Math.exp(-dt / 90);
    x += (targetX - x) * lightEase;
    y += (targetY - y) * lightEase;
    glow += (intensity - glow) * lightEase;
    const follow = face === null ? intensity : 0;
    const inertia = 1 - Math.exp(-dt / 170);
    lean += (x * .86 * follow - lean) * inertia;
    pitch += (y * .24 * follow - pitch) * inertia;
    const drift = face === null ? .145 * Math.sin(time * .57) * (1 - glow) : 0;
    yaw = startYaw + (turn + drift) * ease;
    const pullBack = face !== null ? startZoom * Math.sin(ease * Math.PI) * 0.75 : 0;
    zoom = Math.max(0, startZoom + ((face === null ? 0 : 1) - startZoom) * ease - pullBack);
    const tilt = 0.16 + (1 - zoom) * (0.18 + 0.024 * Math.sin(time * 0.63));
    model.render(yaw + lean, tilt + pitch, zoom, time, x, y, glow);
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
    if (model === undefined) model = createPyramid(canvas, original);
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
  stage.addEventListener("pointermove", move);
  stage.addEventListener("pointerleave", leave);
  window.addEventListener("scroll", sync, { passive: true });
  reduced.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", restored);

  return () => {
    stop();
    size.disconnect();
    stage.removeEventListener("pointermove", move);
    stage.removeEventListener("pointerleave", leave);
    window.removeEventListener("scroll", sync);
    document.removeEventListener("visibilitychange", sync);
    reduced.removeEventListener("change", sync);
    canvas.removeEventListener("webglcontextlost", lost);
    canvas.removeEventListener("webglcontextrestored", restored);
    model?.dispose();
  };
}
