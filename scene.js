/* ============================================================
   Morphing particle universe — Three.js
   Each <section data-shape="n"> morphs the particles into a new form.
   ============================================================ */
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

const canvas = document.getElementById("scene");
const mobile = matchMedia("(max-width: 860px)").matches;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const N = mobile ? 6000 : 14000;
const TAU = Math.PI * 2;
const rand = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "high-performance" });
} catch (e) {
  window.__sceneReady = true;
  throw e;
}
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.setSize(innerWidth, innerHeight);
renderer.setClearColor(0x000000, 0);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 0, 9);

/* ---------------- shape generators ---------------- */
function make(fn) {
  const a = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const p = fn(i, i / N);
    a[i * 3] = p[0]; a[i * 3 + 1] = p[1]; a[i * 3 + 2] = p[2];
  }
  return a;
}

// 0 — luminous neural sphere
const sphere = make((i) => {
  const y = 1 - (i / (N - 1)) * 2, r0 = Math.sqrt(1 - y * y), th = i * 2.399963;
  let x = Math.cos(th) * r0, z = Math.sin(th) * r0;
  const inner = Math.random() < 0.18;
  const wob = 1 + 0.12 * Math.sin(5 * x + 3 * y) * Math.cos(4 * z - 2 * y);
  const R = inner ? rand(0.2, 1.7) : 2.25 * wob + gauss() * 0.05;
  return [x * R, y * R, z * R];
});

// 1 — torus knot
const knot = make(() => {
  const t = rand(TAU), p = 2, q = 3;
  const r = 1.55 + 0.6 * Math.cos(q * t);
  const c = [r * Math.cos(p * t), r * Math.sin(p * t), 0.6 * Math.sin(q * t)];
  const a = rand(TAU), w = 0.22 * Math.sqrt(Math.random());
  return [c[0] + Math.cos(a) * w, c[1] + Math.sin(a) * w, c[2] + Math.cos(a + 1.3) * w];
});

// 2 — data double helix
const helix = make((i) => {
  const k = Math.random();
  const y = rand(-3.4, 3.4), t = y * 1.6;
  if (k < 0.78) {
    const s = Math.random() < 0.5 ? 0 : Math.PI;
    return [Math.cos(t + s) * 1.25 + gauss() * 0.06, y, Math.sin(t + s) * 1.25 + gauss() * 0.06];
  }
  const yy = Math.round(y * 3) / 3, tt = yy * 1.6, u = rand(-1, 1);
  return [Math.cos(tt) * 1.25 * u, yy + gauss() * 0.02, Math.sin(tt) * 1.25 * u];
});

// 3 — product cubes (four app "boxes")
const cubes = make(() => {
  const c = [[-1.15, 1.15, 0], [1.15, 1.15, 0], [-1.15, -1.15, 0], [1.15, -1.15, 0]][Math.floor(rand(4))];
  const s = 0.82; let p;
  if (Math.random() < 0.55) {
    const axis = Math.floor(rand(3)), v = [rand(-s, s), rand(-s, s), rand(-s, s)];
    v[axis] = Math.random() < 0.5 ? -s : s;
    v[(axis + 1) % 3] = Math.random() < 0.5 ? -s : s;
    p = v;
  } else {
    const axis = Math.floor(rand(3)), v = [rand(-s, s), rand(-s, s), rand(-s, s)];
    v[axis] = Math.random() < 0.5 ? -s : s; p = v.map((x) => x * 0.999);
  }
  return [p[0] + c[0], p[1] + c[1], p[2] + c[2]];
});

// 4 — neural network (nodes + edges)
const layers = [5, 8, 8, 6, 3].map((n, li, arr) => {
  const x = (li - (arr.length - 1) / 2) * 1.35;
  return Array.from({ length: n }, (_, j) => [x, (j - (n - 1) / 2) * 0.62, rand(-0.35, 0.35)]);
});
const edges = [];
for (let l = 0; l < layers.length - 1; l++) for (const a of layers[l]) for (const b of layers[l + 1]) edges.push([a, b]);
const nodes = layers.flat();
const network = make(() => {
  if (Math.random() < 0.35) {
    const n = nodes[Math.floor(rand(nodes.length))], r = 0.12 * Math.cbrt(Math.random()), a = rand(TAU), b = Math.acos(rand(-1, 1));
    return [n[0] + r * Math.sin(b) * Math.cos(a), n[1] + r * Math.sin(b) * Math.sin(a), n[2] + r * Math.cos(b)];
  }
  const [a, b] = edges[Math.floor(rand(edges.length))], t = Math.random();
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
});

// 5 — game world terrain
const terrain = make(() => {
  const x = rand(-4.2, 4.2), z = rand(-3, 3);
  const y = 0.55 * Math.sin(x * 1.3) * Math.cos(z * 1.1) + 0.3 * Math.sin(x * 2.7 + z * 1.9) + 0.12 * Math.cos(z * 4.1);
  return [x, y - 0.4, z];
});

// 6 — orbital atom (toolkit)
const atom = make(() => {
  const k = Math.random();
  if (k < 0.2) { const r = 0.55 * Math.cbrt(Math.random()), a = rand(TAU), b = Math.acos(rand(-1, 1)); return [r * Math.sin(b) * Math.cos(a), r * Math.sin(b) * Math.sin(a), r * Math.cos(b)]; }
  const ring = Math.floor(rand(4)), t = rand(TAU), R = 2.1 + gauss() * 0.05;
  let p = [Math.cos(t) * R, Math.sin(t) * R * 0.38, 0];
  const ang = ring * (Math.PI / 4);
  const c = Math.cos(ang), s = Math.sin(ang);
  p = [p[0] * c - p[2] * s, p[1], p[0] * s + p[2] * c];
  const tilt = ring * 0.6 - 0.9, ct = Math.cos(tilt), st = Math.sin(tilt);
  return [p[0], p[1] * ct - p[2] * st, p[1] * st + p[2] * ct];
});

// 7 — spiral galaxy (archive / history)
const galaxy = make(() => {
  const arms = 4, arm = Math.floor(rand(arms)), r = Math.pow(Math.random(), 0.7) * 3.6;
  const a = (arm / arms) * TAU + r * 1.05;
  const spread = 0.35 * (1 - r / 4.2);
  return [Math.cos(a) * r + gauss() * spread, gauss() * 0.14 * (1.2 - r / 3.6), Math.sin(a) * r + gauss() * spread];
});

// 8 — portal ring (contact)
const portal = make(() => {
  const t = rand(TAU), inner = Math.random() < 0.25;
  const R = inner ? rand(0, 2.3) : 2.6 + gauss() * 0.12, w = inner ? 0.02 : 0.25;
  return [Math.cos(t) * R, Math.sin(t) * R, gauss() * w];
});

const shapes = [sphere, knot, helix, cubes, network, terrain, atom, galaxy, portal];
const shapeTilt = [0, 0.3, 0.1, 0.25, 0.05, 0.42, 0.25, 0.55, 0];
const shapeAlpha = [1, 1, 1, 0.9, 0.9, 1, 1, 0.5, 0.6];
const palettes = [
  ["#37e8ff", "#8a5cff", "#ff6b8b"],
  ["#8a5cff", "#ff6b8b", "#37e8ff"],
  ["#37e8ff", "#4f7dff", "#b8ff5c"],
  ["#ff7a45", "#7c5cff", "#2f80ff"],
  ["#37e8ff", "#8a5cff", "#ffffff"],
  ["#ffb347", "#3fd17f", "#37e8ff"],
  ["#37e8ff", "#8a5cff", "#ff6b8b"],
  ["#8a5cff", "#ff6b8b", "#ffd36b"],
  ["#37e8ff", "#8a5cff", "#ff6b8b"],
].map((p) => p.map((c) => new THREE.Color(c)));

/* ---------------- particles ---------------- */
const base = new Float32Array(sphere.length);
// start scattered so the intro "assembles"
for (let i = 0; i < base.length; i++) base[i] = (Math.random() - 0.5) * 24;
const disp = new Float32Array(base.length);
const out = new Float32Array(base.length);
const seeds = new Float32Array(N);
const speeds = new Float32Array(N);
for (let i = 0; i < N; i++) { seeds[i] = Math.random(); speeds[i] = 0.018 + Math.random() * 0.045; }

const geo = new THREE.BufferGeometry();
geo.setAttribute("position", new THREE.BufferAttribute(out, 3).setUsage(THREE.DynamicDrawUsage));
geo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));

const uniforms = {
  uTime: { value: 0 },
  uSize: { value: mobile ? 34 : 30 },
  uPR: { value: renderer.getPixelRatio() },
  uA: { value: palettes[0][0].clone() },
  uB: { value: palettes[0][1].clone() },
  uC: { value: palettes[0][2].clone() },
  uOpacity: { value: mobile ? 0.55 : 0.95 },
  uScatter: { value: 0 },
};

const mat = new THREE.ShaderMaterial({
  uniforms,
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  vertexShader: /* glsl */ `
    attribute float aSeed;
    uniform float uTime, uSize, uPR, uScatter;
    varying float vSeed; varying float vDepth; varying float vH;
    void main() {
      vec3 p = position;
      float t = uTime * 0.6 + aSeed * 40.0;
      p += 0.035 * vec3(sin(t), cos(t * 0.9), sin(t * 1.1));
      p += normalize(p + 0.0001) * uScatter * (0.4 + aSeed) * 1.4;
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      gl_Position = projectionMatrix * mv;
      float tw = 0.75 + 0.25 * sin(uTime * 2.0 + aSeed * 60.0);
      gl_PointSize = uSize * uPR * (0.35 + aSeed * aSeed) * tw / -mv.z;
      vSeed = aSeed; vDepth = -mv.z; vH = p.y;
    }`,
  fragmentShader: /* glsl */ `
    uniform vec3 uA, uB, uC; uniform float uOpacity;
    varying float vSeed; varying float vDepth; varying float vH;
    void main() {
      float d = length(gl_PointCoord - 0.5);
      if (d > 0.5) discard;
      float a = pow(1.0 - d * 2.0, 1.8);
      vec3 col = mix(uA, uB, clamp(vH * 0.22 + 0.5 + (vSeed - 0.5) * 0.5, 0.0, 1.0));
      if (vSeed > 0.94) col = uC;
      float fog = smoothstep(16.0, 5.0, vDepth);
      gl_FragColor = vec4(col, a * fog * uOpacity);
    }`,
});

const points = new THREE.Points(geo, mat);
const group = new THREE.Group();
group.add(points);
scene.add(group);

/* ---------------- background stars + rings ---------------- */
{
  const M = mobile ? 900 : 2200, sp = new Float32Array(M * 3);
  for (let i = 0; i < M; i++) {
    const r = rand(18, 40), a = rand(TAU), b = Math.acos(rand(-1, 1));
    sp[i * 3] = r * Math.sin(b) * Math.cos(a); sp[i * 3 + 1] = r * Math.sin(b) * Math.sin(a); sp[i * 3 + 2] = r * Math.cos(b) - 10;
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(sp, 3));
  const stars = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.06, color: 0x9aa6ff, transparent: true, opacity: 0.5, depthWrite: false }));
  scene.add(stars);
  scene.userData.stars = stars;
}
const ringMat = new THREE.LineBasicMaterial({ color: 0x8a5cff, transparent: true, opacity: 0.16 });
const rings = new THREE.Group();
[3.2, 3.9, 4.7].forEach((r, i) => {
  const c = new THREE.EllipseCurve(0, 0, r, r, 0, TAU).getPoints(180);
  const l = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(c), ringMat.clone());
  l.material.opacity = 0.14 - i * 0.035;
  l.rotation.x = 1.2 + i * 0.18; l.rotation.y = i * 0.5;
  rings.add(l);
});
group.add(rings);

/* ---------------- post-processing ---------------- */
let composer = null;
try {
  composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), mobile ? 0.6 : 0.85, 0.55, 0.05));
  composer.addPass(new OutputPass());
} catch (e) { composer = null; }

/* ---------------- section tracking ---------------- */
const sects = [...document.querySelectorAll("[data-shape]")];
let shapeIdx = 0, sideX = mobile ? 0 : 2.4, targetSide = sideX;
function pickSection() {
  const mid = innerHeight * 0.5;
  let best = sects[0], bd = Infinity;
  for (const s of sects) {
    const r = s.getBoundingClientRect();
    const d = r.top <= mid && r.bottom >= mid ? 0 : Math.min(Math.abs(r.top - mid), Math.abs(r.bottom - mid));
    if (d < bd) { bd = d; best = s; }
  }
  const idx = +best.dataset.shape;
  if (idx !== shapeIdx) { shapeIdx = idx; uniforms.uScatter.value = reduce ? 0 : 0.55; }
  const side = best.dataset.side;
  targetSide = mobile ? 0 : side === "right" ? 2.7 : side === "left" ? -2.6 : 0;
}
addEventListener("scroll", pickSection, { passive: true });

/* ---------------- pointer ---------------- */
const mouse = new THREE.Vector2(9, 9), smooth = new THREE.Vector2();
const ray = new THREE.Raycaster(), plane = new THREE.Plane(), hit = new THREE.Vector3(), local = new THREE.Vector3(9, 9, 9);
let hasMouse = false;
addEventListener("pointermove", (e) => {
  mouse.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  hasMouse = true;
}, { passive: true });
document.addEventListener("pointerleave", () => { hasMouse = false; });

/* ---------------- resize ---------------- */
addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  composer && composer.setSize(innerWidth, innerHeight);
});

/* ---------------- loop ---------------- */
const clock = new THREE.Clock();
let introT = 0;
function frame() {
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;
  uniforms.uTime.value = t;
  uniforms.uScatter.value *= 0.94;

  // palette
  const pal = palettes[shapeIdx];
  const alphaTarget = (mobile ? 0.55 : 0.95) * shapeAlpha[shapeIdx];
  uniforms.uOpacity.value += (alphaTarget - uniforms.uOpacity.value) * 0.05;
  uniforms.uA.value.lerp(pal[0], 0.03); uniforms.uB.value.lerp(pal[1], 0.03); uniforms.uC.value.lerp(pal[2], 0.03);

  // group motion
  sideX += (targetSide - sideX) * 0.04;
  group.position.x = sideX;
  smooth.lerp(hasMouse ? mouse : new THREE.Vector2(0, 0), 0.05);
  group.rotation.y += (reduce ? 0.0005 : 0.0022);
  const tx = shapeTilt[shapeIdx] - smooth.y * 0.25;
  group.rotation.x += (tx - group.rotation.x) * 0.04;
  group.rotation.z += (smooth.x * -0.12 - group.rotation.z) * 0.04;
  rings.rotation.z = t * 0.05;
  const scrollK = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
  camera.position.y = -scrollK * 0.8;
  if (scene.userData.stars) scene.userData.stars.rotation.y = t * 0.01 + scrollK * 0.6;

  // mouse in group space
  if (hasMouse) {
    ray.setFromCamera(mouse, camera);
    plane.setFromNormalAndCoplanarPoint(camera.getWorldDirection(new THREE.Vector3()).negate(), group.getWorldPosition(new THREE.Vector3()));
    if (ray.ray.intersectPlane(plane, hit)) { local.copy(hit); group.worldToLocal(local); }
  } else local.set(99, 99, 99);

  // morph
  introT = Math.min(1, introT + dt * 0.5);
  const tgt = shapes[shapeIdx];
  const R = 1.1, R2 = R * R, lx = local.x, ly = local.y, lz = local.z;
  for (let i = 0; i < N; i++) {
    const k = i * 3, sp = speeds[i] * (0.6 + introT * 0.8);
    const bx = (base[k] += (tgt[k] - base[k]) * sp);
    const by = (base[k + 1] += (tgt[k + 1] - base[k + 1]) * sp);
    const bz = (base[k + 2] += (tgt[k + 2] - base[k + 2]) * sp);
    let fx = 0, fy = 0, fz = 0;
    const dx = bx - lx, dy = by - ly, dz = bz - lz, d2 = dx * dx + dy * dy + dz * dz;
    if (d2 < R2) { const d = Math.sqrt(d2) + 1e-4, f = ((R - d) / R) * 0.9; fx = (dx / d) * f; fy = (dy / d) * f; fz = (dz / d) * f; }
    disp[k] += (fx - disp[k]) * 0.12; disp[k + 1] += (fy - disp[k + 1]) * 0.12; disp[k + 2] += (fz - disp[k + 2]) * 0.12;
    out[k] = bx + disp[k]; out[k + 1] = by + disp[k + 1]; out[k + 2] = bz + disp[k + 2];
  }
  geo.attributes.position.needsUpdate = true;

  composer ? composer.render() : renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
pickSection();
frame();
window.__sceneReady = true;
