type Point = [number, number, number];
type Triangle = [Point, Point, Point];
type UV = [number, number];
const gold = 0, wine = 1, screen = 2, backWall = 3, inlay = 4;
export const floatsPerVertex = 10;

function mix(a: Point, b: Point, t: number): Point {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

function normal([a, b, c]: Triangle): Point {
  const x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2];
  const u = c[0] - a[0], v = c[1] - a[1], w = c[2] - a[2];
  const nx = y * w - v * z, ny = z * u - x * w, nz = x * v - y * u;
  const length = Math.hypot(nx, ny, nz);
  return [nx / length, ny / length, nz / length];
}

export const height = 1.52;

// Each face is subdivided into three smaller triangles around a recessed
// central triangle. Rim, bevel, and enamel are separate facets of the mesh.
export function pyramidMesh() {
  const vertices: number[] = [];
  function facet(tri: Triangle, finish: number, light: Point, uv?: [UV, UV, UV]) {
    const n = normal(tri);
    tri.forEach((v, i) => vertices.push(...v, ...n, finish, light[i], uv?.[i][0] ?? 0, uv?.[i][1] ?? 0));
  }

  function frame(a: Point[], b: Point[], outside: number, inside: number, finish = gold) {
    for (let i = 0; i < a.length; i++) {
      const j = (i + 1) % a.length;
      facet([a[i], a[j], b[j]], finish, [outside, outside, inside]);
      facet([b[j], b[i], a[i]], finish, [inside, inside, outside]);
    }
  }

  function tile(tri: Triangle, level: number, well = false) {
    const [a, b, c] = tri;
    const center = mix(mix(a, b, 0.5), c, 1 / 3);
    const n = normal(tri);
    const size = 2 ** -level;
    function inset(t: number, depth: number): Triangle {
      return tri.map(vertex => {
        const p = mix(vertex, center, t);
        return p.map((val, i) => val - n[i] * depth * size) as Point;
      }) as Triangle;
    }

    const leaf = well || level === 5;
    const width = leaf ? (well ? 0.084 : 0.19) : 0.045;
    const rim = inset(width * 0.18, -width * 0.08);
    const edge = inset(width * 0.81, -width * 0.08);
    const inner = inset(width, 0);
    if (level >= 4) {
      frame(tri, inner, 1.07, 0.76);
    } else {
      frame(tri, rim, 0.66, 1.16);
      frame(rim, edge, 1.02, 0.96);
      frame(edge, inner, 1.16, 0.56);
    }

    if (leaf) {
      const wall = level >= 4 ? inner : inset(width + 0.019, 0.053);
      if (level < 4) frame(inner, wall, 0.78, 0.42);
      const dojo = well && level === 1;
      const tip = inset(1, dojo ? 0.74 : 0.43)[0];
      for (let i = 0; i < 3; i++) {
        const panel: Triangle = [wall[i], wall[(i + 1) % 3], tip];
        if (dojo) {
          const middle = mix(mix(panel[0], panel[1], 0.5), tip, 1 / 3);
          const pane = panel.map(p => mix(p, middle, 0.029)) as Triangle;
          frame(panel, pane, 0.72, 1.17);
          // Both side screens run from the interior corner outwards. The
          // upper panel spans the full width of the recess behind the label.
          if (i === 2) {
            facet(pane, backWall, [0.9, 0.84, 1.03], [[1, 0], [-1, 0], [0, 1]]);
          } else {
            facet(pane, screen, [0.82, 0.92, 1], i === 0
              ? [[1, 0], [0, 1], [0, 0]]
              : [[0, 1], [1, 0], [0, 0]]);
          }
        } else {
          facet(panel, wine, [0.68, 0.98, 0.48]);
        }
      }
      return;
    }

    const [top, left, right] = inner;
    const ab = mix(top, left, 0.5), bc = mix(left, right, 0.5), ca = mix(right, top, 0.5);
    tile([top, ab, ca], level + 1);
    tile([ab, left, bc], level + 1);
    tile([ca, bc, right], level + 1);
    tile([ab, bc, ca], level + 1, true);
  }

  const base: Point[] = [[-1, 0, 1], [1, 0, 1], [1, 0, -1], [-1, 0, -1]];
  base.forEach((p, i) => tile([[0, height, 0], p, base[(i + 1) % 4]], 0));

  // The longer inscriptions sit inside the two lower triangles. The enamel
  // follows exactly the slope of the square pyramid, including its gold bevel.
  for (const x of [-0.49, 0.49]) {
    function panel(inset: number, lift: number): Point[] {
      function edge(y: number, side: number): Point {
        const half = 0.46 - y / height - inset;
        return [x + side * half, y, 1 - y / height + lift];
      }
      const high = 0.37 - inset, low = 0.092 + inset;
      return [edge(high, -1), edge(low, -1), edge(low, 1), edge(high, 1)];
    }
    const edge = panel(0, 0.008), rim = panel(0.013, 0.021), inner = panel(0.024, 0.013);
    frame(edge, rim, 0.56, 1.2, inlay);
    frame(rim, inner, 1.12, 0.45, inlay);
    const center: Point = [x, 0.231, 1 - 0.231 / height + 0.006];
    for (let i = 0; i < inner.length; i++) {
      facet([inner[i], inner[(i + 1) % inner.length], center], inlay + wine, [0.61, 0.78, 0.94]);
    }
  }
  return new Float32Array(vertices);
}
