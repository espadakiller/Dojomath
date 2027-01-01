import { useEffect, useRef } from "react";
import { drawRunner } from "./runner";
import styles from "./Race.module.css";

type Scene = {
  animal: number;
  selected: number | null;
  paused: boolean;
  crossing: boolean;
  success: boolean;
};

const stripes = ["#ae351f", "#175e96", "#754598"];

export default function Track(props: Scene) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef(props);
  useEffect(() => { scene.current = props; }, [props]);

  useEffect(() => {
    const el = canvas.current!;
    const c = el.getContext("2d");
    if (!c) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let w = 0, h = 0, id = 0, last = 0, clock = 0, distance = 0, x = 0, crossing = 0;
    let base: HTMLCanvasElement;
    const poly = (color: string, ...points: number[]) => {
      c.beginPath();
      for (let i = 0; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]);
      c.closePath();
      c.fillStyle = color;
      c.fill();
    };
    const oval = (cx: number, cy: number, a: number, b: number, color: string) => {
      c.beginPath(); c.ellipse(cx, cy, a, b, 0, 0, 2 * Math.PI);
      c.fillStyle = color; c.fill();
    };
    const u = (z: number) => w * (.021 + z * .56);
    const y = (z: number) => h * (.352 + z * .648);
    const point = (lane: number, z: number) => w / 2 + lane * u(z);

    function resize() {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      w = el.clientWidth; h = el.clientHeight;
      if (!w || !h) return;
      el.width = Math.round(w * ratio); el.height = Math.round(h * ratio);
      c!.scale(ratio, ratio);
      base = document.createElement("canvas");
      base.width = el.width; base.height = el.height;
      const paint = base.getContext("2d")!;
      const band = (a: number, b: number, hue: string | CanvasGradient) => {
        paint.fillStyle = hue;
        paint.beginPath(); paint.moveTo(point(a, 0), y(0)); paint.lineTo(point(b, 0), y(0));
        paint.lineTo(point(b, 1), h); paint.lineTo(point(a, 1), h); paint.closePath(); paint.fill();
      };
      paint.scale(ratio, ratio);
      const grass = paint.createLinearGradient(0, .625 * h, 0, h);
      grass.addColorStop(0, "#cdec5800"); grass.addColorStop(.04, "#b2d642"); grass.addColorStop(1, "#86af34");
      paint.fillStyle = grass; paint.fillRect(0, .62 * h, w, .38 * h);
      const clay = paint.createLinearGradient(0, y(0), 0, h);
      clay.addColorStop(0, "#f8bc72"); clay.addColorStop(.46, "#df8053"); clay.addColorStop(1, "#c65840");
      band(-1.04, 1.04, "#985231"); band(-1.03, 1.03, "#fff2cd"); band(-1, 1, clay);
      band(-1 / 3, 1 / 3, "#ffdfa518");
      // Fine dry-pencil grain, drawn only when the viewport changes.
      for (let i = 0; i < Math.min(70000, w * h / 9); i++) {
        const z = Math.random(), px = Math.random() * w;
        paint.fillStyle = i % 2 ? "#7623181c" : "#fffbca32";
        paint.fillRect(px, y(z), Math.random() * 5 + .3, z * 1.25 + .25);
      }
      for (const side of [-1, 1]) band(side / 3 - .007, side / 3 + .007, "#fff5d8");
    }

    function draw(now: number) {
      id = requestAnimationFrame(draw);
      const { animal, selected, paused, crossing: checking, success } = scene.current;
      const dt = Math.min(.05, (now - last) / 1000);
      last = now;
      if (!base || !w || !h || paused) return;
      clock += dt;
      crossing = checking ? Math.min(1, crossing + dt * 1.18) : 0;
      const target = (selected ?? 1) - 1;
      const moving = !reduce.matches;
      const speed = checking ? 1.65 : 1;
      distance += moving ? dt * speed : 0;
      x += (target - x) * (moving ? 1 - Math.exp(-dt * 13) : 1);
      c!.clearRect(0, 0, w, h);
      c!.drawImage(base, 0, 0, w, h);
      if (selected !== null) {
        const left = (selected * 2 - 3) / 3, right = left + 2 / 3;
        poly(stripes[selected] + "42", point(left, 0), y(0), point(right, 0), y(0), point(right, 1), h, point(left, 1), h);
      }
      // Perspective projection: the repeated markers accelerate towards the viewer.
      for (let j = 11; j >= 0; j--) {
        const depth = j + 1 - (distance * 2.35 % 1);
        const z = 1.25 / (depth + 1) - .095;
        if (z < 0 || z > 1) continue;
        for (const side of [-1, 1]) {
          const px = point(side * 1.1, z), py = y(z);
          const size = (.08 + z) * Math.min(105, w * .118, h * .15);
          const offset = side * size * .48;
          oval(px + size * .14, py, size * .39, size * .064, "#45613570");
          c!.fillStyle = "#6a4328"; c!.fillRect(px - size * .025, py - size * 1.32, size * .055, size * 1.32);
          oval(px, py - size * 1.33, size * .065, size * .065, "#ffcf42");
          poly("#ac3528", px, py - size * 1.28, px + offset, py - size * 1.21, px + offset, py - size * .53, px, py - size * .59);
          oval(px + offset * .52, py - size * .92, size * .127, size * .127, "#ffefcc");
          for (const a of [1, 1 / 3]) {
            const start = point(side * a, z);
            poly("#fff3d4d9", start, py, point(side * (a - .095), z), py, point(side * (a - .095), z + z * .014), y(z + z * .014), point(side * a, z + z * .014), y(z + z * .014));
          }
        }
      }
      if (checking && moving) {
        const r = .1 + 1.12 * crossing;
        for (let row = 0; row < 2; row++) for (let i = 0; i < 24; i++) {
          const a = i / 12 - 1, b = a + 1 / 12, front = r + row * .05, back = front + .05;
          poly((i + row) % 2 ? "#fff6db" : "#51372d", point(a, front), y(front), point(b, front), y(front), point(b, back), y(back), point(a, back), y(back));
        }
      }
      const z = .777;
      const s = Math.min(h * (h < 550 ? .247 : .29), w * .36);
      const px = point(x * 2 / 3, z), py = y(z);
      oval(px, py + 1, s * .29, s * .052, "#692c2460");
      if (moving) {
        for (let i = 0; i < 9; i++) {
          const t = (distance * 2.6 + i * .117) % 1;
          c!.globalAlpha = .6 * (1 - t);
          oval(px + (i % 2 ? 1 : -1) * s * (.12 + t * .28), py + s * (t * .18 - .05), s * (.02 + .042 * t), s * (.016 + .014 * t), "#ffe8b7");
        }
        c!.globalAlpha = 1;
      }
      c!.save();
      c!.translate(px, py - (success && moving ? s * .10 * Math.sin(crossing * Math.PI) : 0));
      c!.scale(s / 100, s / 100);
      c!.rotate((x - target) * .13);
      drawRunner(c!, animal, moving ? distance * 10.36 : 1);
      c!.restore();
      if (moving && success && crossing < 1) {
        const colors = ["#ffda38", "#ffffff", "#3ca987", "#ff90bd", "#54b3fa"];
        c!.globalAlpha = 1 - crossing ** 3;
        for (let i = 0; i < 32; i++) {
          const sign = i % 2 ? 1 : -1;
          const x0 = px + sign * s * (.21 + crossing * (.25 + (i * 19 % 13) / 13));
          const y0 = py - s * (.23 + crossing * (1.9 + (i * 7 % 11) / 8) - 2.5 * crossing ** 2);
          c!.save();
          c!.translate(x0, y0);
          c!.rotate(sign * crossing * 8 + i * 7);
          c!.fillStyle = colors[i % colors.length];
          c!.fillRect(-s * .018, -s * .01, s * .052, s * .024);
          c!.restore();
        }
        c!.globalAlpha = 1;
      }
      // Petals drift past in the margins, away from the problem and answers.
      if (moving) for (let i = 0; i < 21; i++) {
        const t = (clock * .11 + i * .131) % 1;
        const edge = (i * 17 % 19) / 75 + Math.sin(7 * t + i) * .047;
        c!.save(); c!.translate(w * (i % 2 ? edge : 1 - edge), h * t); c!.rotate(i + clock * 2);
        oval(0, 0, 3 + i % 5, 1.5 + i % 3, "#ffb8ceeb"); c!.restore();
      }
    }
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();
    id = requestAnimationFrame(draw);
    return () => { observer.disconnect(); cancelAnimationFrame(id); };
  }, []);
  return <canvas aria-hidden="true" ref={canvas} className={styles.track} />;
}
