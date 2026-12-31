import { floatsPerVertex, height, pyramidMesh } from "./geometry";

const vertex = `#version 300 es
layout(location = 0) in vec3 position;
layout(location = 1) in vec3 normal;
layout(location = 2) in vec2 material;
layout(location = 3) in vec2 uv;
uniform vec2 angles;
uniform vec3 camera;
uniform float aperture;
out vec3 point;
out vec3 direction;
out vec2 surface;
out vec2 panel;

mat2 rotation(float a) {
  return mat2(cos(a), sin(a), -sin(a), cos(a));
}
vec3 rotate(vec3 p, float yaw) {
  p.xz = rotation(-yaw) * p.xz;
  p.yz = rotation(angles.y) * p.yz;
  return p;
}
void main() {
  vec3 p = position;
  float yaw = angles.x;
  surface = material;
  panel = uv;
  if (material.x >= 4.) {
    // Orient the pair of inlays with the face turning towards the reader.
    yaw -= round(yaw / 1.57079633) * 1.57079633;
    vec3 anchor = vec3(sign(p.x)*.49, .231, .86);
    p = mix(anchor, p, aperture);
    surface.x -= 4.;
  }
  point = rotate(p, yaw);
  direction = rotate(normal, yaw);
  gl_Position = vec4(point.x * camera.x, (point.y - camera.z) * camera.y, -point.z * 0.4, 1.);
}
`;

const fragment = `#version 300 es
precision highp float;
in vec3 point;
in vec3 direction;
in vec2 surface;
in vec2 panel;
uniform float time;
uniform vec3 gleam;
uniform bool original;
vec3 tone(vec3 green, vec3 red) { return original ? red : green; }
out vec4 color;

float sat(float v) { return clamp(v, 0., 1.); }
float beam(float x, float width) { return 1. - smoothstep(0., width, abs(x)); }

// Signed distances to the cedar rails and fine shoji lattice, in the
// coordinates of each wall. Filter the grain and bars as the face turns.
float slat(float p, float pitch) {
  return abs(fract(p / pitch + .5) - .5) * pitch;
}
vec3 dojo(float light, float grain) {
  vec2 p = vec2(abs(panel.x), panel.y);
  bool back = surface.x > 2.5;
  float post = back ? abs(p.x - .49) : slat(p.x, .44);
  float rail = back ? abs(p.y - .15) : abs(p.y - .055);
  float frame = min(min(post - .021, rail - .023), p.y - .032);
  float screen = back ? max(p.x - .49, .15 - p.y) : 1.;
  float vertical = slat(p.x - (back ? .49 : 0.), .11);
  float horizontal = slat(p.y - (back ? .15 : .055), .18);
  float grid = max(min(vertical, horizontal) - .009, -screen);
  float edge = min(frame, grid);
  float aa = clamp(.5 * max(fwidth(panel.x), fwidth(panel.y)), .002, .055);
  float joinery = 1. - smoothstep(-aa, aa, edge);
  float shadow = .17 * exp(-22. * max(frame, 0.)) + .065 * exp(-53. * max(grid, 0.));
  float glow = .22 * light + .12 * surface.y + .09 * grain;
  vec3 paper = mix(tone(vec3(.52,.67,.59), vec3(.86,.61,.32)), tone(vec3(.99,1.,.94), vec3(1.,.959,.795)),
    sat(.7 - .31 * p.x + glow + .14 * p.y));
  paper *= 1. - shadow - .23 * smoothstep(.78, 1., p.x + p.y);
  float bevel = 1. - smoothstep(0., .012 + aa, abs(edge + .004));
  vec3 cedar = mix(tone(vec3(.038,.084,.069), vec3(.16,.055,.025)), tone(vec3(.52,.62,.56), vec3(.71,.41,.19)),
    sat(.13 + glow + .43 * bevel + .095 * grain));
  return mix(paper, cedar, joinery);
}
void main() {
  vec3 n = normalize(direction);
  vec3 r = reflect(normalize(point - vec3(0., 0.4, 5.)), n);
  vec3 light = normalize(vec3(0.73, 1., 0.57));
  float incidence = dot(light, n);
  float reflection = r.x + 0.35 * r.y + point.y * 0.48 + 0.17 * sin(time * 0.8);
  float sweep = beam(point.x + 0.49 * point.y - 2.25 * sin(time * 0.57), 0.39);
  vec2 delta = point.xy - gleam.xy;
  float halo = gleam.z * exp(-5.4 * dot(delta, delta));
  sweep += halo * (.8 + 1.25 * beam(delta.x + .42 * delta.y, .16));
  float gloss = beam(reflection - 0.96, 0.4) + beam(reflection + 0.63, 0.24);
  float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711, 0.00584)))) - 0.5;
  float l = 0.34 + 0.37 * incidence + 0.12 * n.z + 0.085 * point.y;
  vec3 finish;
  if (surface.x < 0.5) {
    l += gloss * 0.21 + 0.23 * sweep + 0.062 * r.x - 0.17 * beam(reflection + 0.23, .21);
    l -= 0.19 * beam(0.55 * point.x + point.y + r.x - .3, .46);
    l = sat(l * surface.y + 0.036 * grain);
    finish = mix(tone(vec3(.074,.102,.107), vec3(.24,.105,.034)), tone(vec3(.715,.78,.79), vec3(.82,.655,.43)), sat(l * 1.44));
    finish = mix(finish, tone(vec3(.99,1.,1.), vec3(1.,.95,.80)), smoothstep(.57, 1., l));
  } else if (surface.x < 1.5) {
    float shine = pow(sat(dot(light, r)), 15.);
    finish = mix(tone(vec3(.007,.074,.050), vec3(.17,.028,.052)), tone(vec3(.022,.45,.273), vec3(.57,.194,.201)), sat(l)) * surface.y;
    finish += tone(vec3(.29,.57,.45), vec3(.5,.32,.19)) * (shine * .68 + .18 * gloss + .18 * sweep);
  } else {
    finish = dojo(l + .16 * sweep, grain);
  }
  color = vec4(finish + grain * 0.018, 1.);
}
`;

export function createPyramid(canvas: HTMLCanvasElement, original: boolean) {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" });
  if (!gl) return null;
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
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  gl.uniform1i(gl.getUniformLocation(program, "original"), original ? 1 : 0);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  const buffer = gl.createBuffer();
  const mesh = pyramidMesh();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, mesh, gl.STATIC_DRAW);
  for (const [i, length, offset] of [[0, 3, 0], [1, 3, 12], [2, 2, 24], [3, 2, 32]]) {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, length, gl.FLOAT, false, floatsPerVertex * Float32Array.BYTES_PER_ELEMENT, offset);
  }

  const camera = gl.getUniformLocation(program, "camera");
  const angles = gl.getUniformLocation(program, "angles");
  const clock = gl.getUniformLocation(program, "time");
  const gleam = gl.getUniformLocation(program, "gleam");
  const aperture = gl.getUniformLocation(program, "aperture");

  return {
    render(yaw: number, tilt: number, zoom: number, time: number, x = 0, y = 0, intensity = 0) {
      // Fit intermediate rotations, when the diagonal of the base faces us.
      const diagonal = Math.abs(Math.cos(yaw)) + Math.abs(Math.sin(yaw));
      const top = height * Math.cos(tilt);
      const bottom = -diagonal * Math.sin(tilt);
      const aspect = canvas.width / canvas.height;
      const scale = Math.min(0.635 + 0.225 * zoom, 0.97 / diagonal, 1.84 / (aspect * (top - bottom)));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(angles, yaw, tilt);
      const mid = (top + bottom) / 2;
      gl.uniform3f(camera, scale, scale * aspect, mid);
      gl.uniform3f(gleam, x / scale, mid - y / (scale * aspect), intensity);
      gl.uniform1f(aperture, Math.cos(yaw) > .5 ? 0 : Math.max(0, (zoom - .78) / .22));
      gl.uniform1f(clock, time);
      gl.drawArrays(gl.TRIANGLES, 0, mesh.length / floatsPerVertex);
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}
