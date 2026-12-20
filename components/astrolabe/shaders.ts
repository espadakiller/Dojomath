export const vertex = `#version 300 es
layout(location = 0) in vec3 position;
layout(location = 1) in vec3 normal;

uniform vec2 view;
uniform vec3 orientation;
uniform vec3 offset;
uniform float size;
out vec3 local;
out vec3 point;
out vec3 direction;

mat2 rotation(float angle) {
  float c = cos(angle), s = sin(angle);
  return mat2(c, s, -s, c);
}

vec3 rotate(vec3 p) {
  p.xy = rotation(orientation.x) * p.xy;
  p.yz = rotation(orientation.y) * p.yz;
  p.xy = rotation(orientation.z) * p.xy;
  p.yz = rotation(view.x) * p.yz;
  p.xz = rotation(-view.y) * p.xz;
  return p;
}

void main() {
  local = position;
  point = rotate(position * size + offset);
  direction = rotate(normal);
  gl_Position = vec4(point.xy * 0.934, -point.z * 0.65, 1.0 - 0.18 * point.z);
}
`;

export const fragment = `#version 300 es
precision highp float;
in vec3 local;
in vec3 point;
in vec3 direction;
uniform int surface;
uniform float lightAngle;
out vec4 color;

float sat(float f) { return clamp(f, 0.0, 1.0); }
float sq(float f) { return f * f; }
float stripe(float v, float width, float feather) {
  return 1.0 - smoothstep(width, width + feather, abs(v));
}

// Studio lights, dark flags and a warm floor evaluated along the reflection ray.
vec3 studio(vec3 r) {
  float c = cos(lightAngle), s = sin(lightAngle);
  r.xz = mat2(c, s, -s, c) * r.xz;
  return r;
}

float reflection(vec3 r) {
  float h = r.y + r.x * 0.28;
  float room = 0.43 + 0.33 * h + 0.14 * r.z;
  room += stripe(h + 0.56, 0.06, 0.38) * 0.54;
  room -= stripe(h + 0.14, 0.06, 0.16) * 0.38;
  room -= stripe(h - 0.82, 0.02, 0.1) * 0.29;
  room += stripe(h - 0.47, 0.03, 0.08) * 0.57;
  room += stripe(r.x - 0.24 * r.y - 0.74, 0.035, 0.09) * 0.7;
  room += stripe(r.x + 0.78, 0.085, 0.05) * 0.44;
  room -= stripe(r.x + 0.48, 0.055, 0.1) * 0.28;
  return room;
}

vec3 champagne(float l) {
  vec3 base = mix(vec3(0.16, 0.065, 0.025), vec3(0.90, 0.67, 0.36), sat(l * 1.36));
  return mix(base, vec3(1., 0.995, 0.91), smoothstep(0.62, 1.16, l));
}

vec3 metal(vec3 n, vec3 r, float rim) {
  float light = reflection(r) + 0.12 * n.y + 0.16 * rim;
  float inward = sat(-dot(normalize(point), n));
  float shadow = sat(dot(normalize(point), vec3(0.68, -0.65, -0.31)));
  light -= (0.18 + 0.23 * shadow) * inward;
  return champagne(light);
}

vec3 lacquer(vec3 n, vec3 r, float rim) {
  float key = sat(dot(n, vec3(-0.49, 0.73, 0.48)));
  float bounce = sat(dot(n, vec3(0.64, -0.79, 0.18)));
  vec3 wine = vec3(0.096, 0.009, 0.028) + vec3(0.30, 0.016, 0.052) * key;
  wine += vec3(0.34, 0.032, 0.053) * sq(bounce);
  wine += vec3(0.145, 0.022, 0.031) * rim;
  float strip = stripe(r.x + r.y * 0.41 + 0.47, 0.09, 0.13) * smoothstep(0.28, 0.83, r.y);
  float glare = 0.70 * pow(sat(dot(r, normalize(vec3(-0.56, 0.82, -0.07)))), 90.);
  glare += 0.23 * strip;
  glare += stripe(r.x - r.y * 0.36 - 0.74, 0.008, 0.043) * sat(0.03 - r.z) * 0.56;
  glare += stripe(r.y + 0.72, 0.012, 0.089) * 0.26 * sat(0.28 - r.z);
  glare += rim * rim * max(reflection(r), 0.0) * 0.71;
  wine += vec3(1.0, 0.89, 0.76) * (glare + sat(reflection(r)) * 0.06);
  return wine;
}

// Signed distances to the two strokes of the DojoMath monogram. The distance
// gradient forms a bevel on the sphere, so the gold follows the same lighting.
float insignia(vec2 p) {
  float d = max(-p.x - 0.369, (p.x + abs(p.y) - 0.166) * 0.707);
  float hole = max(-p.x - 0.248, (p.x + abs(p.y) + 0.004) * 0.707);
  float stem = max(abs(p.x - 0.384) - 0.056, max(p.y + p.x - 0.924, 0.1 - p.x - p.y));
  float bar = max(abs(p.y + p.x - 0.18) - 0.08, max(0.218 - p.x + p.y, p.x - 0.44));
  float letters = min(max(d, -hole), min(stem, bar));
  vec2 q = abs(p);
  float lozenge = abs(q.x + q.y - 1.035) * 0.707 - 0.012;
  float dotMark = length(vec2(max(q.x, q.y) - 1.035, min(q.x, q.y))) - 0.047;
  return min(letters, min(lozenge, dotMark));
}

vec3 crest(vec3 n, vec3 eye, vec3 base) {
  float d = insignia(vec2(local.x, -local.y) * 1.30 + vec2(0., -0.028));
  vec2 grad = vec2(dFdx(d), dFdy(d));
  float px = max(length(grad), 0.001);
  float edge = smoothstep(-0.021, 0.003, d);
  vec3 bevel = normalize(n + vec3(grad / px, 0.) * edge * 0.94);
  vec3 ray = studio(reflect(-eye, bevel));
  float l = 0.50 + 0.25 * ray.y + 0.22 * reflection(ray) + 0.18 * stripe(ray.y + ray.x * 0.32 - 0.05, 0.08, 0.13);
  vec3 foil = champagne(mix(l + 0.19, reflection(ray) + 0.14, edge));
  vec3 enamel = base * (1.0 - 0.42 * stripe(d, 0.005, 0.019));
  return mix(enamel, foil, (1.0 - smoothstep(-px * 0.56, px * 0.56, d)) * step(0., local.z));
}

float ticks(float angle, float number, float width) {
  float distanceToLine = abs(fract(angle * number + 0.5) - 0.5);
  float aa = min(0.4, fwidth(angle) * number * 0.5);
  return 1.0 - smoothstep(width - aa, width + aa, distanceToLine);
}

void main() {
  vec3 n = normalize(direction);
  vec3 eye = normalize(vec3(0., 0., 5.55556) - point);
  vec3 r = studio(reflect(-eye, n));
  float rim = 1.0 - sat(dot(eye, n));
  vec3 result;
  if (surface == 1) {
    result = crest(n, eye, lacquer(n, r, rim));
  } else if (surface == 4) {
    result = lacquer(n, r, rim);
  } else {
    result = metal(n, r, rim);
    if (surface == 2) {
      float radius = length(local.xy);
      float a = atan(local.y, local.x) / 6.2831853;
      float face = stripe(radius - 0.854, 0.026, 0.003);
      float minute = ticks(a, 180., 0.061) * smoothstep(0.853, 0.857, radius);
      float hour = ticks(a, 36., 0.033) * smoothstep(0.831, 0.836, radius);
      float index = max(minute, hour);
      vec3 finish = mix(lacquer(n, r, rim) * 0.75, champagne(0.85 + r.y * 0.17), index);
      result = mix(result, finish, face);
      result *= 1.0 - 0.52 * stripe(abs(local.z) - 0.010, 0.001, 0.003);
    } else if (surface == 3) {
      float a = atan(local.y, local.x) / 6.2831853;
      float edge = stripe(local.z, 0.016, 0.002);
      result *= 1.0 - edge * (0.18 + ticks(a, 216., 0.16) * 0.36);
      result *= 1.0 - 0.38 * stripe(length(local.xy) - 0.71, 0.001, 0.003);
    }
  }
  color = vec4(result, 1.);
}
`;
