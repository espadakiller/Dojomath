type Point = [number, number, number];
type Triangle = [Point, Point, Point];
const gold = 0, wine = 1, pearl = 2;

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
  function facet(tri: Triangle, finish: number, light: Point) {
    const n = normal(tri);
    tri.forEach((v, i) => vertices.push(...v, ...n, finish, light[i]));
  }

  function frame(a: Triangle, b: Triangle, outside: number, inside: number) {
    for (let i = 0; i < 3; i++) {
      const j = (i + 1) % 3;
      facet([a[i], a[j], b[j]], gold, [outside, outside, inside]);
      facet([b[j], b[i], a[i]], gold, [inside, inside, outside]);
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
    const width = leaf ? (well ? 0.073 : 0.16) : 0.037;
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
      const glass = well && level === 1;
      const tip = inset(1, glass ? 0.92 : 0.43)[0];
      for (let i = 0; i < 3; i++) {
        const panel: Triangle = [wall[i], wall[(i + 1) % 3], tip];
        if (glass) {
          const middle = mix(mix(panel[0], panel[1], 0.5), tip, 1 / 3);
          const pane = panel.map(p => mix(p, middle, 0.029)) as Triangle;
          frame(panel, pane, 0.72, 1.17);
          facet(pane, pearl, [0.65, 0.92, 1.16]);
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
  return new Float32Array(vertices);
}
