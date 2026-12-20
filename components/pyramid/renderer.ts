import { height, pyramidMesh } from "./geometry";

const vertex = `#version 300 es
layout(location = 0) in vec3 position;
layout(location = 1) in vec3 normal;
layout(location = 2) in vec2 material;
uniform vec2 angles;
uniform vec3 camera;
uniform float aperture;
out vec3 point;
out vec3 direction;
out vec2 surface;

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
  if (material.x >= 3.) {
    // Orient the pair of inlays with the face turning towards the reader.
    yaw -= round(yaw / 1.57079633) * 1.57079633;
    vec3 anchor = vec3(sign(p.x)*.49, .231, .86);
    p = mix(anchor, p, aperture);
    surface.x -= 3.;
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
uniform float time;
uniform vec3 gleam;
out vec4 color;

float sat(float v) { return clamp(v, 0., 1.); }
float beam(float x, float width) { return 1. - smoothstep(0., width, abs(x)); }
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
    finish = mix(vec3(.24,.105,.034), vec3(.82,.655,.43), sat(l * 1.44));
    finish = mix(finish, vec3(1.,.95,.80), smoothstep(.57, 1., l));
  } else if (surface.x < 1.5) {
    float shine = pow(sat(dot(light, r)), 15.);
    finish = mix(vec3(.17,.028,.052), vec3(.57,.194,.201), sat(l)) * surface.y;
    finish += vec3(.5,.32,.19) * (shine * .68 + .18 * gloss + .18 * sweep);
  } else {
    float mirrored = beam(reflection - .6 * r.z, .49) + .5 * beam(reflection - .4, .14);
    finish = mix(vec3(.55,.38,.22), vec3(1.,.963,.877), sat(l + .095 + .21 * gloss + .46 * mirrored + halo)) * surface.y;
  }
  color = vec4(finish + grain * 0.018, 1.);
}
`;

export function createPyramid(canvas: HTMLCanvasElement) {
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
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  const buffer = gl.createBuffer();
  const mesh = pyramidMesh();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, mesh, gl.STATIC_DRAW);
  for (const [i, length, offset] of [[0, 3, 0], [1, 3, 12], [2, 2, 24]]) {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, length, gl.FLOAT, false, 32, offset);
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
      gl.drawArrays(gl.TRIANGLES, 0, mesh.length / 8);
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}
