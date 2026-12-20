import { fragment, vertex } from "./shaders";

const tau = Math.PI * 2;
const coreRadius = 0.435;

type Point = [radius: number, height: number, normalR: number, normalZ: number];
type Vec3 = [number, number, number];

// A surface of revolution. A rounded section catches a moving line of light
// along each edge, even when the broad face of a ring is nearly invisible.
function band(radius: number, width: number, depth: number, bevel: number) {
  const section: Point[] = [];
  for (let corner = 0; corner < 4; corner++) {
    const r = radius + (corner === 0 || corner === 3 ? 1 : -1) * (width / 2 - bevel);
    const z = (corner < 2 ? 1 : -1) * (depth / 2 - bevel);
    for (let i = 0; i <= 4; i++) {
      const t = (corner + i / 4) * tau / 4;
      const x = Math.cos(t);
      const y = Math.sin(t);
      section.push([r + x * bevel, z + y * bevel, x, y]);
    }
  }
  section.push(section[0]);
  return section;
}

function sphere(steps: number) {
  return Array.from({ length: steps + 1 }, (_, i): Point => {
    const a = (i / steps - 0.5) * Math.PI;
    const r = Math.cos(a);
    const z = Math.sin(a);
    return [r, z, r, z];
  });
}

function createMesh(gl: WebGL2RenderingContext, profile: Point[], segments: number) {
  const vertices: number[] = [];
  const indices: number[] = [];
  const n = profile.length;
  for (let i = 0; i < segments; i++) {
    const x = Math.cos(i * tau / segments);
    const y = Math.sin(i * tau / segments);
    profile.forEach(([r, z, nr, nz], j) => {
      vertices.push(x * r, y * r, z, x * nr, y * nr, nz);
      if (j === n - 1) return;
      const a = i * n + j;
      const b = (i + 1) % segments * n + j;
      indices.push(a, b, b + 1, a, b + 1, a + 1);
    });
  }

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const buffer = gl.createBuffer();
  const elements = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, elements);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);
  for (const i of [0, 1]) {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 24, i * 12);
  }
  gl.bindVertexArray(null);

  return {
    draw() {
      gl.bindVertexArray(vao);
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
    },
    dispose() {
      gl.deleteVertexArray(vao);
      gl.deleteBuffer(buffer);
      gl.deleteBuffer(elements);
    },
  };
}

function createProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return null;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    if (process.env.NODE_ENV === "development") {
      console.warn(gl.getProgramInfoLog(program), gl.getAttachedShaders(program)?.map(s => gl.getShaderInfoLog(s)));
    }
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

export function createAstrolabe(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" });
  if (!context) return null;
  const gl = context;
  const program = createProgram(gl);
  if (!program) return null;
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  const view = gl.getUniformLocation(program, "view");
  const orientation = gl.getUniformLocation(program, "orientation");
  const offset = gl.getUniformLocation(program, "offset");
  const size = gl.getUniformLocation(program, "size");
  const surface = gl.getUniformLocation(program, "surface");
  const light = gl.getUniformLocation(program, "lightAngle");

  const meshes = {
    core: createMesh(gl, sphere(80), 144),
    bead: createMesh(gl, sphere(22), 36),
    bezel: createMesh(gl, band(0.527, 0.027, 0.034, 0.006), 192),
    hoop: createMesh(gl, band(0.71, 0.038, 0.068, 0.008), 224),
    dial: createMesh(gl, band(0.854, 0.085, 0.049, 0.007), 256),
    wire: createMesh(gl, band(0.964, 0.011, 0.011, 0.005), 256),
  };
  const brass = 0, enamel = 1, dial = 2, fluted = 3, ruby = 4;
  function draw(name: keyof typeof meshes, material: number, angle: Vec3, scale = 1, x = 0, y = 0, z = 0) {
    gl.uniform3fv(orientation, angle);
    gl.uniform3f(offset, x, y, z);
    gl.uniform1f(size, scale);
    gl.uniform1i(surface, material);
    meshes[name].draw();
  }

  return {
    render(time: number, x: number, y: number, scroll: number) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(view, 0.08 * Math.sin(time * 0.43) - y * 0.28 + scroll * 0.55,
        0.13 * Math.sin(time * 0.32) + x * 0.36 - scroll * 0.76);
      gl.uniform1f(light, 0.24 * Math.sin(time * 0.75) + 0.28 * x + scroll * 1.4);

      const outer: Vec3 = [0.26 + time * 0.078, 0.76 + 0.16 * Math.sin(time * 0.33), 0.64 + 0.19 * Math.sin(time * 0.26) + scroll];
      const middle: Vec3 = [1.32 - time * 0.15, -1.05 + 0.14 * Math.sin(time * 0.47), -0.75 - 0.23 * Math.sin(time * 0.36) - scroll];
      const inner: Vec3 = [-0.64 + time * 0.19, 0.36 + 0.26 * Math.cos(time * 0.51), -0.24 + time * 0.22];
      const orbit: Vec3 = [2.78 - time * 0.21, 1.19 + 0.06 * Math.sin(time * 0.34), 0.26 + 0.22 * Math.sin(time * 0.4) + scroll * 1.2];

      draw("core", enamel, [0, 0.065 * Math.cos(time * 0.46), 0.055 * Math.sin(time * 0.39) - 0.24 * scroll], coreRadius);
      draw("bezel", brass, inner);
      draw("hoop", fluted, middle);
      draw("dial", dial, outer);
      draw("wire", brass, orbit);
      for (const sign of [-1, 1]) {
        draw("bead", brass, outer, 0.047, 0.854 * sign, 0, 0.016);
        draw("bead", ruby, outer, 0.034, 0.854 * sign, 0, 0.039);
        draw("bead", brass, inner, 0.029, 0.527 * sign);
        draw("bead", brass, middle, 0.045, 0, 0.71 * sign);
      }
      draw("bead", brass, orbit, 0.062, 0.964);
      draw("bead", brass, orbit, 0.021, 0.958, -0.108);
      draw("bead", ruby, orbit, 0.042, -0.964);
    },
    dispose() {
      Object.values(meshes).forEach(mesh => mesh.dispose());
      gl.deleteProgram(program);
    },
  };
}
