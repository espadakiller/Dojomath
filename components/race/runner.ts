// The faces in public/race/amis.png set the palette and the order of the runners.
// All geometry is in runner coordinates, with the ground at y = 0.
const coats = [
  ["#ffda67", "#ec9221", "#c84c14", "#fd6818"],
  ["#e6dbdb", "#a695a3", "#64525a", "#ffc20e"],
  ["#fffaf1", "#cec0b7", "#392e32", "#65a334"],
  ["#ffe678", "#ed9e31", "#9d5026", "#ffc20e"],
  ["#e9c9db", "#ad85a6", "#8c617c", "#e32d32"],
  ["#ffdb68", "#e69726", "#623a20", "#295ed0"],
];

const ink = "#45291f";
const paper = "#fffaf0";
const shade = "#d6c5bf";
const sides = [-1, 1];
const paths = new Map<string, Path2D>();

// Only fixed outlines are cached. Poses are transforms, never new SVG strings.
function outline(d: string) {
  let path = paths.get(d);
  if (!path) {
    path = new Path2D(d);
    paths.set(d, path);
  }
  return path;
}

export function drawRunner(c: CanvasRenderingContext2D, animal: number, phase: number): void {
  const [light, dark, markings, belt] = coats[animal] ?? coats[0];
  const lion = animal === 0;
  const elephant = animal === 1;
  const zebra = animal === 2;
  const giraffe = animal === 3;
  const hippo = animal === 4;
  const cat = lion || animal === 5;
  const hoof = giraffe || zebra;
  const heavy = hippo || elephant;
  const swing = Math.sin(phase);
  const tilt = Math.cos(phase);
  // Lowest in mid-stance, highest during the brief flight between footfalls.
  const rise = Math.max(0, 3.8 * swing * swing - 0.6);
  const hipY = -21 - rise;
  const hipX = -1.35 * tilt;
  const twist = 0.045 * swing;

  c.save();
  c.lineCap = "round";
  c.lineJoin = "round";
  function paint(path: Path2D, fill: string | CanvasGradient, stroke = ink, width = 1.45) {
    if (fill) {
      c.fillStyle = fill;
      c.fill(path);
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = width;
      c.stroke(path);
    }
  }
  function shape(d: string, fill: string | CanvasGradient, stroke = ink, width = 1.45) {
    paint(outline(d), fill, stroke, width);
  }
  function line(d: string, stroke = ink, width = 1) {
    shape(d, "", stroke, width);
  }
  function oval(x: number, y: number, w: number, h: number, fill: string | CanvasGradient, stroke = ink, width = 1.35) {
    const path = new Path2D();
    path.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
    paint(path, fill, stroke, width);
  }
  function wash(top: number, bottom: number, from: string, to: string) {
    const gradient = c.createLinearGradient(-3, top, 4, bottom);
    gradient.addColorStop(0, from);
    gradient.addColorStop(0.52, from);
    gradient.addColorStop(1, to);
    return gradient;
  }

  function leg(side: number) {
    const reach = side * swing;
    // The leg coming towards the camera bends at the knee, exposing the sole.
    const heel = Math.max(0, reach);
    const lift = heel * heel;
    const footY = -3.65 - rise - lift * 6.7 - Math.max(0, -reach - 0.35) * 2.4;
    const height = footY - hipY;
    c.save();
    c.translate(hipX + side * 7, hipY - 2);
    c.scale(side * (1 + reach * 0.13), 1);
    c.rotate(-0.12 + 0.18 * reach);
    c.save();
    c.scale(1, (height + 2.5) / 18);
    shape("M-6 0 L6 -1 Q10 6 8 10 L9 14 Q1 17 -7 15 L-6 10 Q-8 5 -6 0Z",
      wash(0, 15, paper, shade));
    line("M-5 10 L0 8 M8 10 L3 11 M-6 13 Q0 14 8 12", "#aa9081", 0.8);
    c.restore();
    c.translate(1, height + 1.8);
    c.rotate(-0.18 * heel);
    if (hoof) {
      oval(0, -1.1, 5.2, 3.6, light);
      shape("M-6 -1 Q0 -3 6 -1 L7 2 Q4 3.7 -5 3 L-6 2Z", zebra ? "#493939" : "#96512f");
      line("M-4 0 L1 -0.5", "#ffedcc75");
    } else {
      oval(0, -1, 6.7, 4.1, dark);
      line("M4 -2 Q3 0 4 2 M1 -2 Q0.5 0 1 2", "#734533a6", 0.9);
    }
    if (heel > 0.12) {
      c.save();
      c.scale(1, heel);
      oval(0, -1, 6.5, 7.5, hoof ? "#5d4137" : light, ink, 1.25);
      if (cat) {
        oval(0, 0.8, 3.3, 2.65, "#af5641", "");
        for (const x of [-3, 0, 3]) oval(x, x ? -3.65 : -4.7, 1.14, 1.4, "#af5641", "");
      } else {
        oval(0, -0.7, 4.8, 5.4, hoof ? "#342326" : dark, "");
        if (!hoof) {
          for (const x of [-3, 0, 3]) oval(x, x ? -5.3 : -6.1, 1.2, 1.3, "#fff0cd", "#846057", 0.55);
        }
      }
      c.restore();
    }
    c.restore();
  }

  function arm(side: number) {
    const behind = -side * swing;
    c.save();
    c.translate(side * 11, -20 + 1.5 * behind);
    c.scale(side * (1 + behind * 0.13), 1 + behind * 0.12);
    c.rotate(-0.35 + 0.48 * behind);
    shape("M2 -3 Q12 -2 14 7 Q15 14 9 15 Q2 16 -2 10 L-3 2Z", wash(-2, 15, paper, shade));
    line("M3 1 Q8 3 8 7 M2 10 L5 9", "#ac9384", 0.85);
    oval(11, 6.5, 5.3, 5.6, "#e5d4cb", "#765347", 1.1);
    oval(13, 4, 4.7, 5.3, wash(0, 9, light, dark));
    line("M12 1 Q16 0 16 4 M10 4 Q12 2 13 5", "#693e307d", 0.85);
    if (animal === 5) oval(15, 5.7, 1, 1.15, markings, "");
    if (zebra) line("M9 5 Q12 9 16 7", markings, 2);
    c.restore();
  }

  function jacket() {
    c.save();
    if (heavy) c.scale(1.09, 1);
    shape("M-15 -19 Q-11 -26 0 -25 Q13 -26 15 -18 L12 -8 L17 2 Q5 6 -17 2 L-12 -8Z",
      wash(-25, 4, paper, shade));
    shape("M-12 -20 Q-3 -14 12 -20 L9 -24 L-8 -24Z", shade, "#877364", 0.8);
    line("M-12 -16 L-8 -11 M12 -15 L8 -11 M-10 -3 L-12 1 M11 -3 L13 1 M0 -5 L0 3", "#b79987", 0.85);
    // Small embroidered monogram on the back of the gi.
    line("M-3.6 -11.2 L-3.6 -17 L0 -13.6 L-3.6 -10.3 M0.9 -14.6 L3.6 -17 L3.6 -10.3", "#771828", 1.45);
    shape("M-13 -10 Q-1 -7 13 -10 L14 -5 Q0 -2 -14 -5Z", belt, ink, 1.25);
    line("M-11 -8.7 Q-2 -6.5 11 -8.6", "#fff4d792", 0.95);
    line("M-12 -5.8 Q0 -3.5 12 -5.8", "#30150d40", 1.25);
    c.restore();
  }

  function tail() {
    const wiggle = Math.sin(phase - 0.85);
    c.save();
    c.translate(0, 1);
    c.scale(animal === 5 || zebra ? 1 : -1, 1);
    c.rotate(0.145 - 0.105 * wiggle);
    if (hippo) {
      shape("M-2 -1 Q-2 5 5 6 Q11 5 8 2 Q6 4 2 -1", dark, ink, 1);
    } else {
      const curve = "M0 0 C10 8 21 10 30 6 Q38 3 36 -6";
      const breadth = animal === 5 ? 7 : elephant ? 2 : 3.7;
      line(curve, ink, breadth + 2.3);
      line(curve, light, breadth);
      if (animal === 5) {
        line("M7 5 L8 3 M14 6 L15 9 M22 8 L21 6 M30 5 L30 8 M34 4 L36 3 M35 -1 L38 -2", markings, 2.5);
        oval(36, -6.5, 3.6, 3.1, markings, "");
      } else {
        if (zebra) line("M7 3 L6 5 M15 6 L15 9 M23 6 L24 9 M31 4 L33 7 M35 -1 L38 0", markings, 2.2);
        c.translate(36, -6);
        c.rotate(-0.35 + 0.42 * wiggle);
        shape("M0 1 Q-6 -1 -4 -6 L-2 -4 Q-4 -9 1 -12 Q1 -9 4 -6 Q7 -1 0 1Z", markings);
        line("M0 -1 Q-2 -3 0 -7", "#ffe4a980", 0.9);
      }
    }
    c.restore();
  }

  function ear(side: number) {
    c.save();
    c.translate(side * (elephant ? 20 : hippo ? 18 : 17), elephant ? 0 : giraffe ? -5 : -12);
    c.scale(elephant ? 0.82 * side : side, 1);
    c.rotate(0.10 * Math.sin(2 * phase - 0.6) + 0.07 * side * swing);
    if (elephant) {
      shape("M-9 10 C-14 -14 3 -30 16 -15 Q28 -2 17 9 Q15 23 2 17 L-4 14Z",
        wash(-14, 17, light, dark));
      shape("M4 -11 C13 -18 23 -4 15 6 Q10 15 6 11 Q13 4 12 -4 Q11 -10 4 -11Z", "#f7afa1", "#965b5b", 0.8);
      line("M-3 -13 Q2 -19 9 -16 M4 14 Q9 16 11 13", "#fff7e7a3");
    } else if (zebra || giraffe) {
      if (giraffe) c.rotate(0.62);
      shape("M-4 0 Q-6 -12 7 -16 C14 -9 12 -1 2 4Z", wash(-13, 1, light, dark));
      shape("M1 0 Q8 -5 7 -13 Q13 -3 1 0", "#ee9580", "");
      line("M-1 -5 Q-1 -9 4 -12", "#fff6cf", 1.4);
    } else {
      const size = hippo ? 6.4 : 7.6;
      oval(0, 0, size, size, lion ? "#fcb538" : hippo ? light : markings);
      oval(0.2, 0.6, size - 2.4, size - 2.5, lion ? "#f3812b" : hippo ? "#ed9f9e" : "#ffd76a", "");
      line("M-3 -3 Q-1 -6 3 -4", "#fff9dead", 1.1);
    }
    c.restore();
  }

  function mane() {
    c.save();
    c.rotate(0.04 * Math.sin(2 * phase + 1));
    shape("M0 -21 Q7 -29 17 -24 L13 -22 Q24 -23 28 -14 L24 -15 Q33 -10 33 -3 L29 -5 Q35 5 31 12 L28 9 Q28 19 19 21 L20 17 Q14 24 6 22 L8 20 Q0 25 -9 22 L-7 20 Q-18 25 -23 15 L-21 16 Q-30 14 -31 5 L-28 7 Q-36 0 -29 -9 L-29 -5 Q-29 -17 -19 -19 L-20 -17 Q-13 -26 -4 -24 L-7 -26 Q-3 -26 0 -21Z",
      wash(-20, 20, "#ff9c26", "#aa3b14"));
    line("M-30 -7 Q-20 -14 -12 -10 M-26 13 Q-22 5 -10 6 M-20 15 Q-10 14 -6 9 M-2 21 Q0 15 0 10 M12 20 Q7 17 8 10 M26 13 Q21 6 13 6 M30 4 Q22 -4 15 -3 M26 -13 Q16 -13 10 -7", "#883c1aa6", 1.5);
    line("M-30 0 Q-24 -6 -20 -6 M-29 5 L-24 0 M-19 -15 Q-11 -22 -7 -21 M-3 -21 Q0 -19 0 -15 M6 -21 Q8 -23 12 -23 M21 -11 Q26 -10 29 -6 M22 3 Q27 5 28 8", "#ffe185", 1.7);
    c.restore();
  }

  function head() {
    c.save();
    c.translate(0.5 * swing, giraffe ? -46 : heavy ? -42 : lion ? -43.5 : zebra ? -43 : -45.5);
    c.rotate(-twist + 0.045 * tilt);
    c.translate(-1.1 * swing, 0.65 * Math.cos(phase * 2 - 0.8));
    if (lion) mane();
    if (giraffe) {
      shape("M-6 7 L-6 22 Q0 25 6 22 L6 6Z", light);
      oval(-3, 17, 2.8, 3.2, markings, "");
      oval(3.2, 21, 2.6, 2, markings, "");
      line("M1 13 L0 21", "#713a20", 2);
      for (const side of sides) {
        c.save();
        c.scale(side, 1);
        line("M7 -12 L9 -22", ink, 5.3);
        line("M7 -12 L9 -22", light, 3);
        oval(9, -22, 3.8, 3.8, markings);
        line("M7 -23 L9 -24", "#ffcb79", 1);
        c.restore();
      }
    }
    for (const side of sides) ear(side);
    const dome = hippo
      ? "M-24 -1 C-21 -23 20 -25 24 -1 C38 21 5 22 -5 21 Q-34 20 -24 -1Z"
      : "M-22 2 C-22 -25 20 -27 22 1 Q24 18 2 19 Q-23 20 -22 2Z";
    c.save();
    if (giraffe) c.scale(0.96, 0.8);
    if (lion) c.scale(0.92, 0.84);
    if (elephant) c.scale(1.05, 1.04);
    shape(dome, wash(-15, 20, lion ? "#ffae25" : light, lion ? "#d7590b" : dark),
      lion ? "#a74613" : ink, lion ? 1 : 1.55);
    c.clip(outline(dome));
    if (zebra) {
      for (const side of sides) {
        c.save();
        c.scale(side, 1);
        shape("M22 -11 Q12 -10 4 -2 Q12 -6 24 -5Z M23 -1 Q15 -2 6 6 Q19 2 24 5Z M24 8 Q15 6 7 11 Q20 10 23 15Z M20 19 Q13 13 5 15 L13 21Z", markings, "");
        c.restore();
      }
    }
    if (giraffe || animal === 5) {
      const points = [
        [-16,-12],[-7,-14],[4,-16],[13,-11],[20,-6],[-1,-7],[-10,-4],
        [9,-3],[-19,1],[18,4],[-3,3],[6,7],[-12,6],[-19,12],[0,14],[14,14],[-9,16],
      ];
      for (const [x, y] of points) {
        c.save();
        c.translate(x, y);
        c.rotate(x * 0.7);
        if (giraffe) shape("M-4 -1 L-1 -4 Q4 -4 4 0 L2 4 L-3 3Z", markings, "");
        else {
          oval(0, 0, 2.5, 2.9, markings, "");
          if (y % 3 === 0) oval(0, 0, 1.1, 1.4, dark, "");
        }
        c.restore();
      }
    }
    if (lion) {
      line("M0 -2 Q-6 -14 -16 -12 M0 -5 Q-1 -16 -8 -19 M2 -4 Q6 -13 15 -13 M-6 1 Q-16 0 -20 6 M6 2 Q15 -1 20 9 M-9 7 Q-17 10 -17 15 M-3 8 Q-5 15 -11 17 M4 7 Q7 17 13 17", "#b7471299", 1.45);
      line("M-16 2 Q-13 -1 -9 -1 M-3 -5 Q-7 -11 -10 -11 M5 -9 Q7 -11 11 -12 M5 10 L9 14", "#ffd571", 1.6);
    }
    // Pencil marks and rim light clipped to the silhouette.
    line("M-19 -3 Q-15 -16 -2 -16 M-20 2 L-20 4 M3 -16 Q11 -15 13 -12", "#fffbe869", 2.1);
    line("M-18 11 L-15 6 M-16 13 L-13 9 M-14 14 L-11 10 M-10 16 L-7 12 M-4 17 L-1 14 M3 17 L6 14 M8 16 L12 11 M13 15 L16 10 M16 12 L19 7 M19 7 L22 4", "#5b2c2338", 1.1);
    c.restore();
    if (zebra) {
      shape("M-4 17 Q-6 7 -4 0 L-7 2 L-5 -14 L-9 -22 L-5 -21 L-4 -28 L0 -23 L5 -29 L5 -23 L10 -25 L6 -15 Q3 -12 6 -1 L4 -3 L4 14 L1 12 L0 19Z", markings);
      line("M-3 -20 L-1 -11 M3 -22 L1 -16 M-2 -6 L-2 4 M2 4 L2 8", "#f7e9d55c", 1.1);
    }
    if (heavy) {
      line("M-2 -18 Q-3 -23 -7 -22 M0 -18 Q2 -24 7 -23 M1 -18 Q7 -21 9 -18", "#684953", 1.3);
      line("M-16 8 L-15 7 M-13 10 L-12 9 M-12 6 L-11 5", "#68495377", 1.8);
    }
    if (animal === 5) {
      for (const side of sides) {
        c.save();
        c.scale(side, 1);
        line("M20 6 L25 5 M20 8 L25 9 M19 10 L23 12", ink, 0.85);
        c.restore();
      }
    }
    c.restore();
  }

  leg(swing > 0 ? -1 : 1);
  leg(swing > 0 ? 1 : -1);
  c.translate(hipX, hipY);
  c.rotate(twist);
  for (const side of sides) arm(side);
  jacket();
  tail();
  head();
  c.restore();
}
