import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { clamp, dist2, fbm, lerp, makeRng, noise, smooth, type Rng } from '../sim/math';
import { riverAt, TOWN } from '../sim/farbank';
import { WAYHOUSE } from '../sim/inkstone';
import { ISLAND, LAKE, MESAS, PEAK, VILLAGE, type Building } from '../sim/level';
import { CELL, CELLS, type Land, type Terrain, WORLD_SIZE } from '../sim/terrain';
import type { World } from '../sim/world';
import { GATES as WORDS } from '../lore/names';
import { withBrush } from './brush';
import { Gorge } from './gorge';
import { GOLD, inkMaterial, MIST_GLSL, shared } from './ink';
import { Life } from './life';
import { glowTexture, glyph } from './marks';
import { MOODS, moodUniforms, type Mood } from './mood';
import { Meadow } from './meadow';
import { Mirror } from './mirror';
import { boulder, box, column, join, limb, paint } from './shapes';
import { Bows } from './bows';
import { doubleDoor, incenseBurner, lattice, LATTICES, lion, roofTrim } from './craft';
import { ginkgoGeometry, mapleGeometry, persimmonGeometry, plumGeometry } from './trees';
import { rangeTexture } from './scroll';
import { bossStage, type BossStage } from './stages';
import { villageProps } from './village';
import { Weather } from './weather';
import { Winter } from './winter';

const HALF = WORLD_SIZE / 2;
const CHUNK = 56;
/** Middle of the place where people live, in each region. */
const TOWNS = { valley: VILLAGE, farbank: TOWN, inkstone: WAYHOUSE };

/** Cuts an indexed grid into tiles that share its vertices, so that tiles out of view cost nothing. */
function tiles(g: THREE.BufferGeometry, material: THREE.Material, side: number) {
  const group = new THREE.Group();
  const p = g.attributes.position;
  const ix = g.index!;
  const cells = new Map<string, number[]>();
  for (let i = 0; i < ix.count; i += 3) {
    const a = ix.getX(i);
    const key = `${Math.floor(p.getX(a) / side)},${Math.floor(p.getZ(a) / side)}`;
    let list = cells.get(key);
    if (!list) cells.set(key, (list = []));
    list.push(a, ix.getX(i + 1), ix.getX(i + 2));
  }
  const v = new THREE.Vector3();
  for (const list of cells.values()) {
    const part = new THREE.BufferGeometry();
    for (const name of Object.keys(g.attributes)) part.setAttribute(name, g.attributes[name]);
    part.setIndex(list);
    const bounds = new THREE.Box3();
    for (const i of list) bounds.expandByPoint(v.fromBufferAttribute(p, i));
    part.boundingBox = bounds;
    part.boundingSphere = bounds.getBoundingSphere(new THREE.Sphere());
    group.add(new THREE.Mesh(part, material));
  }
  return group;
}

function terrainMesh(land: Land, mood: Mood) {
  const t = land.terrain;
  const town = TOWNS[land.region.id];
  const n = CELLS + 1;
  const pos = new Float32Array(n * n * 3);
  const col = new Float32Array(n * n * 3);
  const index: number[] = [];
  const grass = new THREE.Color(mood.grass);
  const moss = new THREE.Color(mood.moss);
  const dry = new THREE.Color(mood.dry);
  const rock = new THREE.Color(mood.rock);
  const earth = new THREE.Color(mood.earth);
  const sand = new THREE.Color(mood.sand);
  const c = new THREE.Color();
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const k = j * n + i;
      const x = i * CELL - HALF;
      const z = j * CELL - HALF;
      const y = t.heights[k];
      pos.set([x, y, z], k * 3);
      const [sx, sz] = t.slope(x, z);
      const steep = Math.hypot(sx, sz);
      c.copy(grass).lerp(moss, smooth(0.4, 0.7, fbm(x / 34, z / 34, 3))).lerp(dry, smooth(0.55, 0.78, fbm(x / 21 + 40, z / 21, 3)) * 0.7);
      c.lerp(sand, smooth(1.8, 0.4, y));
      const village = smooth(34, 20, dist2(x, z, town.x, town.z));
      const path = smooth(3.4, 1.3, land.pathDistance(x, z) + (noise(x / 3, z / 3) - 0.5) * 1.6);
      c.lerp(earth, Math.max(path * 0.9, village * 0.75));
      c.lerp(rock, smooth(0.7, 1.25, steep));
      if (y < -0.4) c.multiplyScalar(lerp(1, 0.45, smooth(-0.4, -5, y)));
      col.set([c.r, c.g, c.b], k * 3);
      if (i < CELLS && j < CELLS) index.push(k, k + n, k + 1, k + 1, k + n, k + n + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  const group = tiles(g, inkMaterial({ vertexColors: true, strokes: 0.5, wash: 0.36, dabs: true }), 80);
  for (const tile of group.children) tile.receiveShadow = true;
  return group;
}

/** Where the water goes on past the edge of the ground. */
const BEYOND = { valley: (_x: number, z: number) => z > 0, farbank: (x: number, z: number) => Math.abs(z - riverAt(x)) < 60, inkstone: (_x: number, z: number) => z > 0 };

function water({ terrain: t, region }: Land, mirror: Mirror | null) {
  const beyond = BEYOND[region.id];
  const size = WORLD_SIZE + 700;
  const cells = 150;
  const g = new THREE.PlaneGeometry(size, size, cells, cells).rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  const depth = new Float32Array(p.count);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const z = p.getZ(i);
    depth[i] = Math.abs(x) > HALF || Math.abs(z) > HALF ? (beyond(x, z) ? 8 : -5) : -t.height(x, z);
  }
  g.setAttribute('depth', new THREE.BufferAttribute(depth, 1));
  // Most of the sheet lies under dry land and would never be seen.
  const all = g.index!;
  const wet: number[] = [];
  for (let i = 0; i < all.count; i += 3) {
    const t3 = [all.getX(i), all.getX(i + 1), all.getX(i + 2)];
    if (t3.some((k) => depth[k] > -1.5)) wet.push(...t3);
  }
  g.setIndex(wet);
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: true, defines: mirror ? { MIRROR: 1 } : {}, uniforms: { ...shared, ...moodUniforms, ...mirror?.uniforms },
    vertexShader: /* glsl */ `
      attribute float depth; varying float vDepth; varying vec3 vWorld;
      void main() { vDepth = depth; vWorld = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `
      varying float vDepth; varying vec3 vWorld;
      uniform sampler2D uNoise; uniform float uTime, uRain; uniform vec3 uShallow, uDeep; ${MIST_GLSL}
      /** One drop lands in each square now and then, and its ring spreads. */
      float rings(vec2 p, float shift) {
        vec2 cell = floor(p), f = fract(p) - 0.5;
        float id = fract(sin(dot(cell, vec2(127.1, 311.7)) + shift) * 43758.5453);
        float t = fract(uTime * 1.1 + id * 7.0);
        float d = length(f - (vec2(fract(id * 17.0), fract(id * 53.0)) - 0.5) * 0.45);
        return smoothstep(0.035, 0.0, abs(d - t * 0.27)) * (1.0 - t) * step(fract(id * 91.0 + floor(uTime * 1.1 + id * 7.0) * 0.37), uRain);
      }
      #ifdef MIRROR
      uniform sampler2D tMirror; uniform mat4 uMirrorAt; uniform float uMirror;
      #endif
      void main() {
        if (vDepth < -4.5) discard;
        vec2 p = vWorld.xz;
        float a = texture2D(uNoise, p * vec2(0.012, 0.034) + vec2(uTime * 0.006, uTime * 0.004)).r;
        float b = texture2D(uNoise, p * vec2(0.031, 0.083) - vec2(uTime * 0.008, 0.0)).g;
        float line = smoothstep(0.035, 0.0, abs(a * 0.62 + b * 0.38 - 0.5));
        float broken = smoothstep(0.42, 0.62, texture2D(uNoise, p * 0.045 + 0.3).a);
        vec3 color = mix(uShallow, uDeep, smoothstep(0.0, 6.0, vDepth));
        color *= 0.9 + a * 0.25;
        float eye = distance(vWorld, cameraPosition);
        color = mix(color, vec3(0.05, 0.06, 0.075), line * broken * 0.7 * exp(-eye * 0.034));
        float lap = vDepth + (b - 0.5) * 0.9 + sin(uTime * 0.8 + p.x * 0.2) * 0.12;
        color = mix(color, uShallow * 0.4 + vec3(0.65, 0.6, 0.53) * dot(uShallow, vec3(0.61)), smoothstep(0.75, 0.35, lap) * 0.75);
        #ifdef MIRROR
          // The far bank stands in the water, pulled long by the brush.
          vec4 m = uMirrorAt * vec4(vWorld.x, 0.0, vWorld.z, 1.0);
          vec2 at = m.xy / m.w;
          float close = exp(-eye * 0.02);
          vec2 stir = vec2(texture2D(uNoise, p * 0.11 + uTime * 0.017).g - 0.5, texture2D(uNoise, p * vec2(0.05, 0.16) - uTime * 0.021).r - 0.5) * (0.018 + 0.026 * close);
          vec3 seen = vec3(0.0);
          for (int i = 0; i < 5; i++) seen += texture2D(tMirror, clamp(at + stir + vec2(0.0, (float(i) - 2.0) * 0.007), 0.002, 0.998)).rgb;
          float graze = 1.0 - normalize(cameraPosition - vWorld).y;
          color = mix(color, seen / 5.0 * 0.94, uMirror * (0.16 + 0.62 * graze * graze * graze) * smoothstep(0.2, 1.6, vDepth));
        #endif
        if (uRain > 0.01) color += (uShallow * 0.5 + 0.12) * (rings(p * 1.1, 0.0) + rings(p * 1.7 + 0.4, 3.0)) * exp(-eye * 0.045);
        gl_FragColor = vec4(mistOver(color, vWorld, cameraPosition), smoothstep(-0.05, 0.5, vDepth) * 0.94);
      }`,
  });
  const group = tiles(g, m, 210);
  for (const tile of group.children) tile.renderOrder = 1;
  return group;
}

function sky() {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(900, 32, 20),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, uniforms: { ...shared, ...moodUniforms },
      vertexShader: `varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `
        varying vec3 vDir; uniform sampler2D uNoise; uniform float uTime, uStorm, uSunSize, uPainted; uniform vec3 uMist, uSkyTop, uCloud, uSunInk, uSunGlow, uSunAt;
        void main() {
          vec3 d = normalize(vDir);
          float h = clamp(d.y, 0.0, 1.0);
          vec2 uv = d.xz / (h + 0.28);
          float c1 = texture2D(uNoise, uv * 0.13 + uTime * 0.0012).r;
          float c2 = texture2D(uNoise, uv * 0.31 - uTime * 0.0009).g;
          float cloud = smoothstep(0.46, 0.78, c1 * 0.68 + c2 * 0.32);
          vec3 color = mix(uMist, uSkyTop, smoothstep(0.02, 0.75, h));
          color = mix(color, uCloud, cloud * 0.55 * smoothstep(0.04, 0.3, h));
          // A low red sun, half soaked into the sheet.
          float sun = acos(clamp(dot(d, uSunAt), -1.0, 1.0));
          float disc = smoothstep(uSunSize + 0.002, uSunSize - 0.003, sun + (c2 - 0.5) * 0.006);
          color = mix(color, uSunInk, disc * (0.62 + c2 * 0.35) * (1.0 - cloud * 0.5));
          color += uSunGlow * exp(-sun * 6.0);
          // Sky nobody has painted is paper with a torn, inky rim.
          float soak = c1 * 0.7 + texture2D(uNoise, d.xz * 0.9 + 0.3).r * 0.3 + h * 0.12;
          float bare = smoothstep(0.0, 0.05, soak - (0.16 + uPainted * 0.86)) * smoothstep(0.03, 0.16, h);
          float torn = bare * (1.0 - bare) * 4.0;
          color = mix(color, vec3(0.80, 0.74, 0.62) * (0.92 + c2 * 0.12), bare);
          color = mix(color, vec3(0.1, 0.08, 0.1), torn * 0.5);
          vec3 dark = mix(vec3(0.16, 0.165, 0.19), vec3(0.035, 0.036, 0.05), cloud);
          color = mix(color, mix(uMist * vec3(0.42, 0.44, 0.5), dark, smoothstep(0.0, 0.25, h)), uStorm);
          gl_FragColor = vec4(color, 1.0);
        }`,
    }),
  );
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return mesh;
}

/** Three painted ranges, one behind the other, dark along the crest and lost in mist below. Where `open` is small they sink. */
function ridges(open: (a: number) => number, dusk: boolean, fine: boolean) {
  const group = new THREE.Group();
  for (const [i, { r, ink }] of [{ r: 400, ink: 0.95 }, { r: 530, ink: 0.62 }, { r: 690, ink: 0.36 }].entries()) {
    const n = 180;
    const high = r * Math.PI * (768 / 4096);
    const pos: number[] = [];
    const uv: number[] = [];
    const index: number[] = [];
    for (let k = 0; k <= n; k++) {
      const a = (k / n) * Math.PI * 2;
      const foot = -26 - (1 - open(a)) * high * 0.75;
      for (const top of [0, 1]) {
        pos.push(Math.sin(a) * r, foot + top * high, Math.cos(a) * r);
        uv.push((k / n) * 2 + i * 0.37, top);
      }
      if (k < n) index.push(k * 2, k * 2 + 1, k * 2 + 2, k * 2 + 1, k * 2 + 3, k * 2 + 2);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(index);
    const m = new THREE.ShaderMaterial({
      side: THREE.DoubleSide, transparent: true, depthWrite: false,
      uniforms: { ...shared, tRange: { value: rangeTexture(i, fine) }, uInk: { value: ink }, uLit: { value: dusk ? 1 : 0 } },
      vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `
        varying vec2 vUv; uniform sampler2D tRange, uNoise; uniform vec3 uMist; uniform float uInk, uStorm, uLit, uTime;
        void main() {
          vec4 p = texture2D(tRange, vUv);
          // Mist goes up and down along the range.
          float bank = texture2D(uNoise, vec2(vUv.x * 1.5 + uTime * 0.0016, vUv.y * 0.5)).r;
          float veil = smoothstep(0.62, 0.05, vUv.y - (bank - 0.5) * 0.5);
          vec3 ink = mix(vec3(0.10, 0.13, 0.15), vec3(0.03), uStorm);
          vec3 mist = mix(uMist, uMist * vec3(0.42, 0.44, 0.5), uStorm);
          vec3 color = mix(mist, ink, p.r * uInk * (1.0 - veil * 0.6));
          color += vec3(1.0, 0.42, 0.12) * p.g * uLit * uInk * 1.5;
          gl_FragColor = vec4(color, p.a);
        }`,
    });
    const mesh = new THREE.Mesh(g, m);
    mesh.frustumCulled = false;
    mesh.renderOrder = -9 + (700 - r) / 1000;
    group.add(mesh);
  }
  return group;
}

/** Splits instances into chunks so that whole areas can be skipped. */
class Scatter {
  private readonly items: { m: THREE.Matrix4; c?: THREE.Color; x: number; z: number; n: number }[] = [];
  constructor(private readonly geometry: THREE.BufferGeometry, private readonly material: THREE.Material, private readonly far: number, private readonly shadow = false) {}

  /** Where each thing ended up, in the order in which they were added. */
  readonly placed: { mesh: THREE.InstancedMesh; i: number; m: THREE.Matrix4 }[] = [];

  add(x: number, y: number, z: number, yaw: number, sx: number, sy = sx, sz = sx, tilt = 0, color?: THREE.Color) {
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(tilt, yaw, 0, 'YXZ')), new THREE.Vector3(sx, sy, sz),
    );
    this.items.push({ m, c: color, x, z, n: this.items.length });
  }

  build(into: THREE.Object3D, chunks: Chunk[]) {
    const cells = new Map<string, typeof this.items>();
    for (const it of this.items) {
      const key = `${Math.floor(it.x / CHUNK)},${Math.floor(it.z / CHUNK)}`;
      let list = cells.get(key);
      if (!list) cells.set(key, (list = []));
      list.push(it);
    }
    for (const list of cells.values()) {
      const mesh = new THREE.InstancedMesh(this.geometry, this.material, list.length);
      let x = 0;
      let z = 0;
      list.forEach((it, i) => {
        mesh.setMatrixAt(i, it.m);
        this.placed[it.n] = { mesh, i, m: it.m };
        if (it.c) mesh.setColorAt(i, it.c);
        x += it.x / list.length;
        z += it.z / list.length;
      });
      mesh.castShadow = this.shadow;
      mesh.receiveShadow = this.shadow;
      mesh.computeBoundingSphere();
      into.add(mesh);
      chunks.push({ mesh, x, z, far: this.far });
    }
  }
}

interface Chunk {
  mesh: THREE.InstancedMesh;
  x: number;
  z: number;
  far: number;
}

function tuftGeometry() {
  const parts: THREE.BufferGeometry[] = [];
  const rng = makeRng(4);
  for (let i = 0; i < 6; i++) {
    const a = rng() * 6.28;
    const r = rng() * 0.22;
    const h = 0.32 + rng() * 0.42;
    const lean = 0.1 + rng() * 0.22;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    const side = a + 1.57;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([
      x - Math.cos(side) * 0.035, 0, z - Math.sin(side) * 0.035, x + Math.cos(side) * 0.035, 0, z + Math.sin(side) * 0.035,
      x + Math.cos(a) * lean, h, z + Math.sin(a) * lean], 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
    parts.push(paint(g, '#ffffff', (_x, y) => 0.72 + y * 0.5));
  }
  return join(parts);
}

function leafSpray(count: number, spread: number, size: number, rng: Rng, y: number, color: string, droop = 0.5) {
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < count; i++) {
    const a = rng() * 6.28;
    const len = size * (0.7 + rng() * 0.6);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, len * 0.42, 0.04, len * 0.13, len, 0, 0, 0, 0, 0, len, 0, 0, len * 0.42, 0.04, -len * 0.13], 3));
    g.rotateZ(-droop * (0.3 + rng()));
    g.rotateY(a);
    const b = rng() * 6.28;
    const r = Math.sqrt(rng()) * spread;
    g.translate(Math.cos(b) * r, y + (rng() - 0.5) * spread * 1.1, Math.sin(b) * r);
    const flat = new Float32Array(18);
    for (let k = 0; k < 6; k++) flat[k * 3 + 1] = 1;
    g.setAttribute('normal', new THREE.BufferAttribute(flat, 3));
    const k = 0.75 + rng() * 0.45;
    parts.push(paint(g, color, () => k));
  }
  return parts;
}

function bambooGeometry(seed: number, full: boolean) {
  const rng = makeRng(seed);
  const parts: THREE.BufferGeometry[] = [];
  const h = 10;
  const joints = 8;
  const bendX = (rng() - 0.5) * 1.2;
  const at = (v: number) => new THREE.Vector3(bendX * v * v, v * h, 0);
  for (let i = 0; i < joints; i++) {
    const v0 = i / joints;
    const v1 = (i + 1) / joints;
    parts.push(paint(limb(at(v0), at(v1 - 0.006), 0.085 * (1 - v0 * 0.7), 0.075 * (1 - v0 * 0.7), full ? 5 : 3), '#75885c', (_x, y) => (y - v0 * h < 0.35 ? 0.62 : 1) + v0 * 0.15));
  }
  for (let i = 3; i <= joints; i++) {
    const p = at(i / joints);
    for (const g of leafSpray(full ? (i === joints ? 9 : 7) : 4, 0.75, full ? 1.05 : 1.35, rng, 0, '#70855c')) parts.push(g.translate(p.x, p.y, p.z));
  }
  return join(parts);
}

function pineGeometry(seed: number, full: boolean, needles: string) {
  const rng = makeRng(seed);
  const parts: THREE.BufferGeometry[] = [];
  let p = new THREE.Vector3(0, -0.4, 0);
  let dir = new THREE.Vector3((rng() - 0.5) * 0.7, 1, (rng() - 0.5) * 0.7).normalize();
  const pads: [THREE.Vector3, number][] = [];
  for (let i = 0; i < 6; i++) {
    const q = p.clone().addScaledVector(dir, 0.95);
    parts.push(paint(limb(p, q, 0.24 - i * 0.032, 0.21 - i * 0.032, 6), '#4b4038'));
    if (i > 1) {
      const a = rng() * 6.28;
      const tip = q.clone().add(new THREE.Vector3(Math.cos(a) * 1.35, 0.25, Math.sin(a) * 1.35));
      parts.push(paint(limb(q, tip, 0.09, 0.045, 5), '#4b4038'));
      pads.push([tip, 1.15 - i * 0.07]);
    }
    p = q;
    dir = new THREE.Vector3(dir.x + (rng() - 0.5) * 0.9, 1, dir.z + (rng() - 0.5) * 0.9).normalize();
  }
  pads.push([p, 0.95]);
  // Flat pads of needles, as pines are painted.
  for (const [c, r] of pads) {
    for (let i = 0; i < (full ? 4 : 2); i++) {
      const a = (i / 4) * 6.28 + rng();
      const k = i ? 0.62 : full ? 0.8 : 1;
      const x = c.x + (i ? Math.cos(a) * r * 0.6 : 0);
      const z = c.z + (i ? Math.sin(a) * r * 0.6 : 0);
      const y = c.y + 0.2 + rng() * 0.22;
      const g = boulder(full ? 1 : 0, rng() * 50, full ? 0.7 : 0.3).scale(r * k, r * k * 0.5, r * k).translate(x, y, z);
      parts.push(paint(g, needles, (_x, h) => 0.75 + (h - c.y) * 0.8));
    }
  }
  return join(parts);
}

function roofGeometry(w: number, d: number, eave: number, ridge: number, fine: boolean) {
  // Sags a little between ridge and eave, and lifts at the corners.
  const nx = 14;
  const nz = 12;
  const g = new THREE.PlaneGeometry(w, d, nx, nz).rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  const top = (x: number, z: number) => {
    const u = Math.abs(x) / (w / 2);
    const v = Math.abs(z) / (d / 2);
    return lerp(ridge, eave, v) - Math.sin(v * Math.PI) * 0.16 + Math.pow(u, 5) * Math.pow(v, 2) * 0.7 + Math.pow(v, 6) * 0.18;
  };
  for (let i = 0; i < p.count; i++) p.setY(i, top(p.getX(i), p.getZ(i)));
  g.computeVertexNormals();
  const under = g.clone();
  const up = under.attributes.position;
  for (let i = 0; i < up.count; i++) up.setY(i, up.getY(i) - 0.22);
  const ix = under.index!;
  for (let i = 0; i < ix.count; i += 3) {
    const a = ix.getX(i);
    ix.setX(i, ix.getX(i + 1));
    ix.setX(i + 1, a);
  }
  under.computeVertexNormals();
  const parts = [
    paint(g, '#4d5157', (x, _y, z) => (fine ? 0.8 : 0.86 + 0.24 * Math.abs(Math.sin(x * 4.2))) + (Math.abs(z) < 0.4 ? -0.15 : 0)),
    paint(under, '#4a3a30'),
    paint(box(w * 0.98, 0.32, 0.34, 0, ridge + 0.12, 0), '#33363b'),
  ];
  parts.push(...roofTrim(w, d, ridge, top, fine));
  // Gable ends.
  for (const s of [-1, 1]) {
    const x = s * (w / 2 - 0.75);
    const tri = new THREE.BufferGeometry();
    const zz = d / 2 - 0.8;
    const yy = lerp(ridge, eave, zz / (d / 2)) - 0.2;
    const v = [x, yy, -zz, x, yy, zz, x, ridge - 0.1, 0];
    tri.setAttribute('position', new THREE.Float32BufferAttribute(s > 0 ? [...v.slice(3, 6), ...v.slice(0, 3), ...v.slice(6)] : v, 3));
    tri.computeVertexNormals();
    parts.push(paint(tri, '#cfc3a8'));
  }
  return parts;
}

function houseGeometry(b: Building, lit: boolean, fine: boolean) {
  const parts: THREE.BufferGeometry[] = [];
  const w = b.w - 1.5;
  const d = b.d - 1.6;
  const wall = '#ddd2b8';
  const wood = '#5b4233';
  parts.push(paint(box(b.w - 0.6, 0.9, b.d - 0.6, 0, 0, 0), '#8e8a80'));
  parts.push(paint(box(w, b.eave, d, 0, b.eave / 2, 0), wall, (_x, y) => (y < 1.2 ? 0.8 : 1)));
  const posts = Math.max(3, Math.round(w / 2.6));
  for (let i = 0; i <= posts; i++) {
    for (const s of [-1, 1]) parts.push(paint(box(0.26, b.eave + 0.15, 0.26, -w / 2 + (i / posts) * w, b.eave / 2, s * (d / 2 + 0.06)), wood));
  }
  const floors = b.kind === 'inn' ? 2 : 1;
  const pattern = b.kind === 'inn' ? LATTICES.ice : noise(b.x, b.z) > 0.5 ? LATTICES.lamp : LATTICES.steps;
  const high = b.eave / floors;
  for (let f = 0; f < floors; f++) {
    for (const s of [-1, 1]) {
      parts.push(paint(box(w + 0.3, 0.2, 0.3, 0, (f + 1) * high - 0.2, s * (d / 2 + 0.08)), wood));
      for (let i = 0; i < posts; i++) {
        const x = -w / 2 + ((i + 0.5) / posts) * w;
        const door = f === 0 && s === 1 && i === Math.floor(posts / 2);
        if (door) parts.push(...doubleDoor(x, 0.3, d / 2 + 0.05, 1.3, 2.2, fine));
        else {
          const y = f * high + high * 0.56;
          const glowing = lit && noise(b.x + i * 3.1 + f * 7, b.z + s * 5) > 0.42;
          parts.push(paint(box(1.56, 1.26, 0.1, x, y, s * (d / 2 + 0.03)), wood));
          parts.push(paint(box(1.42, 1.12, 0.1, x, y, s * (d / 2 + 0.045)), glowing ? '#f0a04a' : '#c3b28e', () => (glowing ? 2.1 : 1)));
          parts.push(lattice(pattern, x, y, s * (d / 2 + 0.11), 1.42, 1.12, s, wood));
        }
      }
    }
  }
  if (b.kind === 'inn') {
    // The gallery roof between floors stays inside the solid footprint.
    for (const s of [-1, 1]) parts.push(paint(new THREE.BoxGeometry(b.w - 0.4, 0.16, 1.1).rotateX(s * 0.35).translate(0, 3.1, s * (d / 2 + 0.42)), '#4d5157'));
  }
  for (const s of [-1, 1]) {
    parts.push(paint(new THREE.SphereGeometry(0.27, 8, 6).scale(1, 1.15, 1).translate(s * 1.25 , 2.35, d / 2 + 0.45), lit ? '#e0552c' : '#c9341f', () => (lit ? 2.2 : 1)));
    parts.push(paint(box(0.04, 0.5, 0.04, s * 1.25, 2.8, d / 2 + 0.45), '#2a2422'));
  }
  parts.push(...roofGeometry(b.w, b.d, b.eave, b.ridge, fine));
  return join(parts);
}

/** What is written on one face of a gate: the board, read from right to left, and a line down each pillar, right one first. */
interface Writing { board: string; right?: string; left?: string }

const written = (g: { board: string; couplet: string[]; back: string }) => ({ front: { board: g.board, right: g.couplet[0], left: g.couplet[1] }, back: { board: g.back } });

/** The gates of the valley. `front` is the side the gate turns to with its yaw. */
export const GATES: { x: number; z: number; yaw: number; front: Writing; back: Writing }[] = [
  { x: -13, z: 131, yaw: 0.35, ...written(WORDS.village) },
  { x: -88, z: 62, yaw: 0.1, ...written(WORDS.bamboo) },
];

/** The writing of one gate: all its characters on one texture, and the planks of the couplets. */
function gateWriting(front: Writing, back: Writing) {
  const signs: { c: string; size: number; x: number; y: number; z: number }[] = [];
  const planks: THREE.BufferGeometry[] = [];
  for (const [side, { board, right, left }] of [[1, front], [-1, back]] as const) {
    const letters = [...board];
    const step = Math.min(0.84, 2.6 / letters.length);
    letters.forEach((c, i) => signs.push({ c, size: step * 0.96, x: side * ((letters.length - 1) / 2 - i) * step, y: 4.98, z: side * 0.215 }));
    for (const [line, x] of [[right, side * 3.4], [left, side * -3.4]] as const) {
      if (!line) continue;
      planks.push(paint(box(0.46, 2.1, 0.1, x, 2.95, side * 0.34), '#1d2430'));
      [...line].forEach((c, i) => signs.push({ c, size: 0.4, x, y: 3.75 - i * 0.4, z: side * 0.405 }));
    }
  }
  const canvas = document.createElement('canvas');
  canvas.width = signs.length * 128;
  canvas.height = 128;
  const g = canvas.getContext('2d')!;
  const letters: HTMLCanvasElement[] = [];
  const parts = signs.map(({ c, size, x, y, z }, i) => {
    letters.push(glyph(c, '#d9ab55').image as HTMLCanvasElement);
    const plane = new THREE.PlaneGeometry(size, size);
    const uv = plane.attributes.uv;
    for (let k = 0; k < uv.count; k++) uv.setX(k, (i + uv.getX(k)) / signs.length);
    if (z < 0) plane.rotateY(Math.PI);
    return plane.translate(x, y, z);
  });
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  withBrush(() => {
    g.clearRect(0, 0, canvas.width, canvas.height);
    letters.forEach((image, i) => g.drawImage(image, i * 128, 0));
    map.needsUpdate = true;
  });
  const text = new THREE.Mesh(mergeGeometries(parts)!, new THREE.MeshBasicMaterial({ map, transparent: true, polygonOffset: true, polygonOffsetFactor: -2 }));
  return { text, planks };
}

/**
 * A paifang: two pillars held between drum stones, painted beams, brackets that step outwards, and three roofs.
 * The middle of the way through stays as wide as ever.
 */
function gateGeometry(fine: boolean) {
  const parts: THREE.BufferGeometry[] = [];
  const red = '#8c3324';
  const stone = '#a39e92';
  const green = '#3f7263';
  const blue = '#3b5f83';
  const gold = '#c99b45';
  for (const s of [-1, 1]) {
    parts.push(paint(new THREE.CylinderGeometry(0.27, 0.3, 6.2, 12).translate(s * 3.4, 3.1, 0), red));
    parts.push(paint(box(1, 0.55, 1.9, s * 3.4, 0.2, 0), stone));
    parts.push(paint(new THREE.CylinderGeometry(0.42, 0.5, 0.3, 12).translate(s * 3.4, 0.6, 0), stone));
    // Drum stones brace the pillar before and behind.
    for (const f of [-1, 1]) {
      parts.push(paint(new THREE.CylinderGeometry(0.46, 0.46, 0.3, 18).rotateZ(Math.PI / 2).translate(s * 3.4, 0.92, f * 0.62), stone));
      parts.push(paint(new THREE.CylinderGeometry(0.2, 0.2, 0.36, 12).rotateZ(Math.PI / 2).translate(s * 3.4, 0.92, f * 0.62), '#7f7b71'));
      parts.push(paint(box(0.24, 0.9, 0.2, s * 3.4, 1.45, f * 0.34), stone));
    }
    parts.push(paint(box(0.32, 0.42, 0.32, s * 3.4, 4.05, 0), gold));
    // Carved wings under the beam.
    for (let i = 0; i < 4; i++) parts.push(paint(box(0.3, 0.42 - i * 0.09, 0.16, s * (3 - i * 0.3), 3.98 + i * 0.045, 0), i % 2 ? green : gold));
  }
  /** A beam in the painted manner: ends of green and gold, a blue heart. */
  const beam = (w: number, h: number, y: number, d: number) => {
    parts.push(paint(box(w, h, d, 0, y, 0), red));
    for (const [from, to, tone] of [[0, 0.2, blue], [0.22, 0.27, gold], [0.29, 0.4, green], [0.42, 0.45, gold]] as const) {
      const x = ((from + to) / 2) * w;
      for (const s of from ? [-1, 1] : [0]) parts.push(paint(box((to - from) * w * (from ? 1 : 2), h * 0.66, d + 0.06, s * x, y, 0), tone));
    }
  };
  beam(7.4, 0.42, 4.35, 0.36);
  beam(7.8, 0.5, 5.6, 0.42);
  for (const x of [-2.75, -2, 2, 2.75]) parts.push(paint(box(0.12, 0.78, 0.16, x, 4.95, 0), red));
  parts.push(paint(box(6.6, 0.74, 0.08, 0, 4.95, 0), '#4b2a20'));
  // The board for the name.
  parts.push(paint(box(2.9, 1.1, 0.34, 0, 4.98, 0), gold), paint(box(2.66, 0.88, 0.4, 0, 4.98, 0), '#1d2430'));
  /** Brackets carry a roof: each row reaches further out than the one below. */
  const brackets = (w: number, y: number, n: number, x0 = 0) => {
    for (let i = 0; i < n; i++) {
      const x = x0 + (n > 1 ? (i / (n - 1) - 0.5) * w : 0);
      for (let k = 0; k < 3; k++) {
        parts.push(paint(box(0.16, 0.12, 0.5 + k * 0.42, x, y + k * 0.17, 0), k % 2 ? green : blue));
        parts.push(paint(box(0.3 + k * 0.12, 0.1, 0.16, x, y + 0.08 + k * 0.17, 0), k % 2 ? blue : green));
      }
    }
  };
  brackets(6.6, 5.95, 9);
  const roof = (w: number, d: number, eave: number, ridge: number, x: number) => {
    for (const g of roofGeometry(w, d, eave, ridge, fine)) parts.push(g.index ? g.toNonIndexed().translate(x, 0, 0) : g.translate(x, 0, 0));
  };
  for (const s of [-1, 1]) roof(3.9, 2.3, 6.42, 7.1, s * 3.15);
  parts.push(paint(box(3.1, 0.75, 0.3, 0, 6.85, 0), red));
  beam(3.2, 0.3, 7.15, 0.36);
  brackets(2.5, 7.35, 4);
  roof(5.4, 2.7, 7.85, 8.75, 0);
  return join(parts);
}

function steleGeometry(fine: boolean) {
  const parts = [
    paint(new THREE.CylinderGeometry(3.4, 3.7, 0.35, 20).translate(0, 0.02, 0), '#a09b8e'),
    paint(new THREE.CylinderGeometry(2.5, 2.7, 0.25, 20).translate(0, 0.24, 0), '#b2ac9d'),
  ];
  // Rough stones at the back and the sides. The front is open.
  for (let i = 1; i < 5; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.52;
    const g = boulder(1, i * 7, 0.3).scale(0.34, 1.1 + (i % 3) * 0.3, 0.34).translate(Math.sin(a) * 5, 0.6, Math.cos(a) * 5);
    parts.push(paint(g, '#8b877d'));
  }
  // Lions either side of the stone and a burner before it, well short of where people sit.
  for (const s of [-1, 1]) for (const g of lion(s > 0, fine)) parts.push(g.rotateY(-s * 0.12).translate(s * 1.95, 0.34, -0.75));
  for (const g of incenseBurner(fine)) parts.push(g.translate(0, 0.36, 0.2));
  return join(parts);
}

function steleStone() {
  const g = boulder(3, 12, 0.22);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setXYZ(i, clamp(p.getX(i), -0.8, 0.8) * 1.15, p.getY(i) * 2.3, clamp(p.getZ(i), -0.5, 0.42) * 0.8);
  g.computeVertexNormals();
  return g.translate(0, 1.7, 0);
}


const FALL_ROCK = MESAS.find((m) => Math.round(m.x) === 183 && Math.round(m.z) === 33);
/** Where the waterfall meets the lake, behind the island as seen from the shore. */
export const FALL = FALL_ROCK && { x: FALL_ROCK.x - FALL_ROCK.r - 3.4, z: FALL_ROCK.z, top: FALL_ROCK.top, width: 6 };

function waterfall(f: NonNullable<typeof FALL>) {
  const rows = 26;
  const cols = 8;
  const g = new THREE.PlaneGeometry(1, 1, cols, rows);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const across = p.getX(i);
    const down = 0.5 - p.getY(i);
    // Runs flat over the crown for a moment, then drops away from the wall.
    const over = smooth(0, 0.12, down);
    const width = f.width * (0.62 + down * 0.5);
    const x = lerp(5.6, 0, Math.pow(over, 0.7)) - Math.sin(across * Math.PI + 1.57) * 0.7;
    p.setXYZ(i, x, down < 0.05 ? f.top + 0.12 : lerp(f.top + 0.12, -0.3, (down - 0.05) / 0.95), across * width);
  }
  const m = new THREE.ShaderMaterial({
    transparent: true, side: THREE.DoubleSide, uniforms: { ...shared },
    vertexShader: `varying vec2 vUv; varying vec3 vWorld; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: /* glsl */ `
      varying vec2 vUv; varying vec3 vWorld; uniform sampler2D uNoise; uniform float uTime; ${MIST_GLSL}
      void main() {
        float down = 1.0 - vUv.y;
        float fall = uTime * 0.42 - sqrt(down) * 0.9;
        float a = texture2D(uNoise, vec2(vUv.x * 0.55, fall * 0.35)).g;
        float b = texture2D(uNoise, vec2(vUv.x * 1.7 + 0.3, fall * 0.6)).b;
        float strand = a * 0.6 + b * 0.4;
        vec3 color = mix(vec3(0.30, 0.38, 0.41), vec3(0.93, 0.91, 0.85), smoothstep(0.36, 0.56, strand));
        float rim = min(vUv.x, 1.0 - vUv.x) * 2.0;
        float edge = smoothstep(0.0, 0.32, rim + (a - 0.5) * 0.5);
        float torn = smoothstep(0.2, 0.42, strand + (1.0 - down) * 0.35 + 0.12);
        gl_FragColor = vec4(mistOver(color, vWorld, cameraPosition), edge * torn * 0.96);
        if (gl_FragColor.a < 0.03) discard;
      }`,
  });
  const mesh = new THREE.Mesh(g, m);
  mesh.position.set(f.x, 0, f.z);
  mesh.renderOrder = 2;
  return mesh;
}

export class Scenery {
  readonly group = new THREE.Group();
  private readonly life: { group: THREE.Object3D; update(time: number): void };
  private readonly mood: Mood;
  private readonly chunks: Chunk[] = [];
  private readonly lotuses = new Map<number, THREE.Object3D>();
  private readonly herbs = new Map<number, THREE.Object3D>();
  private readonly halos: THREE.Mesh[] = [];
  private readonly skyGroup = new THREE.Group();
  /** Only in the fine picture. */
  readonly mirror: Mirror | null;
  readonly meadow: Meadow | null = null;
  readonly water: THREE.Group;
  private readonly peakUniforms = { ...shared, uFloor: { value: PEAK.r + 6 }, uDone: { value: 0 } };

  private readonly fine: boolean;
  private readonly stage: BossStage | null;
  private readonly weather: Weather;
  private last = 0;
  private bows: Bows | null = null;

  constructor(private readonly w: World, detail: number) {
    this.fine = detail >= 1;
    const t = w.terrain;
    const valley = w.region.id === 'valley';
    this.mood = MOODS[w.region.id];
    moodUniforms.uPainted.value = w.region.beacons ? w.litBeacons.size / w.region.beacons.length : 1;
    // The river leaves the picture to the south of the valley, and at both ends of the gorge.
    this.skyGroup.add(sky(), ridges(w.region.id !== 'farbank' ? (a) => 1 - 0.72 * smooth(0.45, 0.9, Math.cos(a)) : (a) => 1 - 0.8 * smooth(0.9, 0.99, Math.abs(Math.sin(a))), this.mood.dusk, detail >= 1));
    this.mirror = detail >= 1 ? new Mirror() : null;
    this.water = water(w.land, this.mirror);
    const ground = terrainMesh(w.land, this.mood);
    this.group.add(this.skyGroup, ground, this.water);
    if (detail >= 1 && w.region.id !== 'inkstone') {
      this.meadow = new Meadow(w.land, TOWNS[w.region.id], (ground.children[0] as THREE.Mesh).geometry.attributes.color as THREE.BufferAttribute, this.mood);
      this.group.add(this.meadow.mesh);
    }
    this.addColumns();
    const lamps = this.addTown(t);
    if (valley) this.addLanding(t);
    else this.addBoats();
    this.addPlants(t, detail);
    this.addShrines(t);
    this.addPickups(t);
    if (valley) {
      this.addPeak();
      if (FALL) this.group.add(waterfall(FALL));
    }
    this.life = valley ? new Life(w) : w.region.id === 'farbank' ? new Gorge(w, lamps, detail) : new Winter(w, lamps, detail);
    this.stage = bossStage(w, this.fine);
    this.weather = new Weather(w.region, detail, TOWNS[w.region.id], this.mood.blossom);
    this.group.add(this.life.group, this.weather.group);
    if (this.stage) this.group.add(this.stage.group);
  }

  private addColumns() {
    const rock = inkMaterial({ color: '#8f9391', vertexColors: true, strokes: 0.95, wash: 0.5, snow: this.w.region.id === 'inkstone' });
    this.w.region.mesas.forEach((m, i) => {
      const from = m.bottom !== undefined ? m.bottom - 4 : Math.min(-6, this.w.terrain.height(m.x, m.z) - 6);
      const c = column(i * 3.7 + 1, m.r, m.top - from, m.bottom !== undefined);
      const wall = new THREE.Mesh(m === PEAK ? c.wall : join([c.wall, paint(c.cap, this.mood.cap)]), rock);
      wall.castShadow = wall.receiveShadow = true;
      wall.position.set(m.x, from, m.z);
      this.group.add(wall);
    });
  }

  /** Houses and clutter. Returns where lamps hang. */
  private addTown(t: Terrain) {
    const { buildings, props } = this.w.region;
    const lit = this.mood.dusk;
    const snow = this.w.region.id === 'inkstone';
    const m = inkMaterial({ vertexColors: true, wash: 0.26, snow });
    const houses = new THREE.Mesh(join(buildings.map((b) => houseGeometry(b, lit, this.fine).rotateY(b.yaw).translate(b.x, b.base, b.z))), m);
    houses.castShadow = houses.receiveShadow = true;
    this.group.add(houses, villageProps(t, props, lit, snow));
    const lamps: THREE.Vector3[] = [];
    const up = new THREE.Vector3(0, 1, 0);
    for (const p of props) if (p.kind === 'lantern') lamps.push(new THREE.Vector3(0.7, 2.68, 0).applyAxisAngle(up, p.yaw).add(new THREE.Vector3(p.x, t.height(p.x, p.z), p.z)));
    for (const b of buildings) for (const s of [-1, 1]) lamps.push(new THREE.Vector3(s * 1.25, 2.35, (b.d - 1.6) / 2 + 0.45).applyAxisAngle(up, b.yaw).add(new THREE.Vector3(b.x, b.base, b.z)));
    return lamps;
  }

  private iceBoat?: THREE.Mesh;

  private addLanding(t: Terrain) {
    const m = inkMaterial({ vertexColors: true, wash: 0.26 });
    const gate = gateGeometry(this.fine);
    for (const { x, z, yaw, front, back } of GATES) {
      const { text, planks } = gateWriting(front, back);
      const mesh = new THREE.Mesh(join([gate, ...planks]), m);
      mesh.add(text);
      mesh.position.set(x, t.height(x, z) - 0.2, z);
      mesh.rotation.y = yaw;
      mesh.castShadow = true;
      this.group.add(mesh);
    }
    // The jetty and the idle ferry.
    const jetty: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 14; i++) jetty.push(paint(box(2.6, 0.14, 0.82, 0, 0.7, i * 0.9), '#8a7558', () => 0.85 + (i % 3) * 0.1));
    for (let i = 0; i < 5; i++) for (const s of [-1, 1]) jetty.push(paint(box(0.2, 5, 0.2, s * 1.25, -1.2, i * 2.9), '#5b4a3a'));
    const boat = [
      paint(new THREE.CylinderGeometry(1, 0.62, 0.8, 14, 1, true).scale(1, 1, 3.2).translate(5, 0.35, 9), '#6e5642'),
      paint(new THREE.CircleGeometry(0.75, 14).rotateX(-Math.PI / 2).scale(1, 1, 3.2).translate(5, 0.12, 9), '#8a7558'),
      paint(new THREE.CylinderGeometry(0.95, 0.95, 2.2, 10, 1, true, 0, Math.PI).rotateX(Math.PI / 2).rotateZ(Math.PI / 2).translate(5, 0.7, 9.3), '#a3895f'),
    ];
    const dock = new THREE.Mesh(join([...jetty, ...boat]), inkMaterial({ vertexColors: true, side: THREE.DoubleSide }));
    const [dx, dz] = [-8, 205];
    dock.position.set(dx, 0, dz);
    dock.castShadow = true;
    this.group.add(dock);
  }

  /** The boats of the later regions, pulled up at the shore. */
  private addBoats() {
    const { region } = this.w;
    const m = inkMaterial({ vertexColors: true, side: THREE.DoubleSide, wash: 0.26, snow: region.id === 'inkstone' });
    for (const at of [region.ferry, region.onward]) {
      if (!at) continue;
      const ice = at === region.onward || region.id === 'inkstone';
      const parts = [
        paint(new THREE.CylinderGeometry(1, 0.62, 0.8, 14, 1, true).scale(1, 1, 3.2).translate(0, 0.35, 0), ice ? '#4d4a52' : '#6e5642'),
        paint(new THREE.CircleGeometry(0.75, 14).rotateX(-Math.PI / 2).scale(1, 1, 3.2).translate(0, 0.12, 0), '#8a7558'),
        paint(new THREE.CylinderGeometry(0.95, 0.95, 2.2, 10, 1, true, 0, Math.PI).rotateX(Math.PI / 2).rotateZ(Math.PI / 2).translate(0, 0.7, 0.3), ice ? '#b9b6ae' : '#a3895f'),
      ];
      if (ice) {
        // Runners, a mast and a battened sail.
        for (const s of [-1, 1]) parts.push(paint(box(0.12, 0.3, 6.4, s * 0.8, -0.22, 0), '#c9ccd2'));
        parts.push(paint(box(0.14, 5.4, 0.14, 0, 2.8, 1.6), '#3b3034'));
        for (let i = 0; i < 5; i++) {
          parts.push(paint(box(2.7 - i * 0.22, 0.78, 0.04, 0.5, 1.75 + i * 0.84, 1.72), i % 2 ? '#a93a2c' : '#983225'));
          parts.push(paint(box(2.8 - i * 0.22, 0.07, 0.09, 0.5, 2.16 + i * 0.84, 1.74), '#3b3034'));
        }
      }
      const boat = new THREE.Mesh(join(parts), m);
      // Out from the shore, where the river begins.
      let z = at.z;
      while (this.w.terrain.height(at.x, z) > -0.5 && z < at.z + 20) z += 0.5;
      boat.position.set(at.x, 0.1, z + 1);
      boat.rotation.y = Math.PI / 2 - 0.25;
      boat.castShadow = true;
      this.group.add(boat);
      if (at === region.onward) this.iceBoat = boat;
    }
  }

  private addPlants(t: Terrain, detail: number) {
    const { w, mood } = this;
    const { land, region } = w;
    const valley = region.id === 'valley';
    const winter = region.id === 'inkstone';
    const town = TOWNS[region.id];
    const rng = makeRng(9);
    const full = detail >= 1;
    const leaf = inkMaterial({ vertexColors: true, wind: 0.42, side: THREE.DoubleSide, wash: 0.3, parts: true });
    const wood = inkMaterial({ vertexColors: true, wind: 0.16, wash: 0.3, snow: winter, parts: true });
    const stone = inkMaterial({ color: '#928f86', strokes: 0.5, wash: 0.4, snow: winter, parts: true });
    const blade = inkMaterial({ vertexColors: true, wind: 14, side: THREE.DoubleSide, bare: full });
    const tufts = new Scatter(tuftGeometry(), blade, 78);
    const pines = [21, 22, 23].map((s) => new Scatter(pineGeometry(s, full, mood.needles), wood, 330, true));
    const petal = inkMaterial({ vertexColors: true, wind: 0.16, wash: 0.2, side: THREE.DoubleSide, parts: true });
    const plums = [31, 32].map((s) => new Scatter(valley || winter ? plumGeometry(s, mood.blossom, full) : mapleGeometry(s, mood.blossom, full ? 2.2 : 1.3), petal, 200, true));
    // Among the maples of the gorge stand a few yellow ginkgos, and by the houses persimmons.
    const others = valley || winter ? [] : [ginkgoGeometry(51, full), persimmonGeometry(52, full)].map((g) => new Scatter(g, petal, 200, true));
    const rocks = [1, 2].map((s) => new Scatter(boulder(full ? 2 : 1, s * 11), stone, 200, true));
    const stems = [41, 42, 43].map((s) => bambooGeometry(s, full));
    const bamboo = stems.map((g) => new Scatter(g, leaf, 190, full));
    const clear = (x: number, z: number, r: number) =>
      region.shrines.every((s) => dist2(x, z, s.x, s.z) > 13) && !(region.sketch && dist2(x, z, region.sketch[0].ax, region.sketch[0].az) < 15) && land.solids.every((s) => dist2(x, z, s.x, s.z) > Math.min(s.reach, 26) + r) && land.pathDistance(x, z) > 2.2 + r;

    for (const [i, p] of this.w.bamboo.entries()) bamboo[i % 3].add(p.x, p.y - 0.2, p.z, p.turn, 1, p.scale, 1);

    const tint = new THREE.Color();
    // Where the meadow grows, a few tall tufts are enough.
    for (let i = 0; i < 26000 * (this.meadow ? 0.1 : detail); i++) {
      const x = (rng() - 0.5) * 460;
      const z = -215 + rng() * 420;
      const y = t.height(x, z);
      if (winter && i % 5 || y < 1.4 || land.pathDistance(x, z) < 2.4 || fbm(x / 17, z / 17, 2) < 0.42 || dist2(x, z, town.x, town.z) < 24) continue;
      const [sx, sz] = t.slope(x, z);
      if (Math.hypot(sx, sz) > 0.8) continue;
      const s = 0.55 + rng() * 0.6;
      tint.set(mood.tufts[rng() < 0.7 ? 0 : 1]).multiplyScalar(0.85 + rng() * 0.3);
      tufts.add(x, y - 0.04, z, rng() * 6.28, s, s, s, 0, tint);
    }
    for (let i = 0; i < 900; i++) {
      const x = (rng() - 0.5) * 520;
      const z = -250 + rng() * 450;
      const y = t.height(x, z);
      if (y < 1.6 || !clear(x, z, 2.5) || dist2(x, z, town.x, town.z) < 40) continue;
      const forest = this.w.forest(x, z);
      if (rng() < 0.36) rocks[i % 2].add(x, y, z, rng() * 6.28, 0.4 + rng() * rng() * 2.2, 0.4 + rng() * 1.1, 0.5 + rng() * 1.2);
      else if (forest < 0.15 && rng() < 0.55) {
        const s = 0.9 + rng() * 0.9;
        // Autumn: most of the wood is maple.
        if (!valley && rng() < (winter ? 0.12 : 0.72)) (others.length && i % 6 === 1 ? others[0] : others.length && i % 13 === 2 ? others[1] : plums[i % 2]).add(x, y, z, rng() * 6.28, s * 1.25);
        else pines[i % 3].add(x, y, z, rng() * 6.28, s);
      }
    }
    for (const m of region.mesas) {
      if (m === PEAK) continue;
      const stair = region.stairs.includes(m);
      const n = stair ? 2 : 2 + Math.floor(rng() * 4);
      for (let i = 0; i < n; i++) {
        const a = rng() * 6.28;
        const r = m.r * (stair ? 0.82 : 0.35 + rng() * 0.5);
        const s = 0.55 + rng() * (stair ? 0.4 : 0.75);
        const turn = rng() * 6.28;
        const x = m.x + Math.cos(a) * r;
        const z = m.z + Math.sin(a) * r;
        // Leave room to land, and to see the next lamp or rock.
        const { arena } = region;
        if (arena && dist2(x, z, arena.x, arena.z) < arena.r + 2 || region.piers?.includes(m) || region.lamps?.some((l) => dist2(x, z, l.x, l.z) < (l.way ? 9 : 5))) continue;
        pines[i % 3].add(x, m.top, z, turn, s);
      }
    }
    const plumAt: [number, number][] = winter ? [[-8, 158], [-28, 120], [-2, 172], [-30, -160], [2, -164], [-52, -160]] : !valley ? [[-37, TOWN.z + 4], [-21, TOWN.z - 14], [-66, TOWN.z + 8], [2, TOWN.z + 6], [17, 113], [14, 98]] : [[-6, 176], [9, 160], [-22, 188], [26, 190], [-80, 40], [-98, 44], [-80, 58], [ISLAND.x - 9, ISLAND.z - 6], [ISLAND.x + 6, ISLAND.z + 10], [-36, 128]];
    plumAt.forEach(([x, z], i) => (others.length && i !== 3 ? others[i === 1 ? 0 : 1] : plums[i % 2]).add(x, t.height(x, z), z, i * 1.9, 1 + (i % 3) * 0.18));
    if (valley) plums[0].add(-31, 50.5, -121, 1, 1.1);
    // Tall reeds in the shallows, and grass on the cliff tops.
    const reeds = makeRng(12);
    if (valley) for (let i = 0; i < 9000 * detail; i++) {
      const a = reeds() * 6.283;
      const r = LAKE.r - 18 + reeds() * 26;
      const x = LAKE.x + Math.cos(a) * r;
      const z = LAKE.z + Math.sin(a) * r;
      if (Math.abs(x) > 255 || fbm(x / 11 + 7, z / 11, 2) < 0.5) continue;
      const y = t.height(x, z);
      if (y < -0.7 || y > 0.9 || land.pathDistance(x, z) < 6) continue;
      const s = 1 + reeds() * 0.5;
      tint.set(reeds() < 0.6 ? '#8d9468' : '#c2ab72').multiplyScalar(0.85 + reeds() * 0.25);
      tufts.add(x, y - 0.05, z, reeds() * 6.28, s, 2 + reeds() * 1.1, s, 0, tint);
    }
    for (const m of region.mesas) {
      if (m === PEAK) continue;
      for (let i = 0; i < m.r * m.r * (winter ? 0.05 : 0.5) * detail; i++) {
        const a = reeds() * 6.283;
        const r = Math.sqrt(reeds()) * m.r * 0.92;
        const s = 0.5 + reeds() * 0.55;
        tint.set(mood.tufts[reeds() < 0.75 ? 0 : 1]).multiplyScalar(0.85 + reeds() * 0.3);
        if (region.arena && dist2(m.x + Math.cos(a) * r, m.z + Math.sin(a) * r, region.arena.x, region.arena.z) < region.arena.r + 1.5) continue;
        tufts.add(m.x + Math.cos(a) * r, m.top - 0.04, m.z + Math.sin(a) * r, reeds() * 6.28, s, s, s, 0, tint);
      }
    }
    // Reeds of rock along the lake shore.
    if (valley) for (let i = 0; i < 70; i++) {
      const a = rng() * 6.28;
      const r = LAKE.r - 12 + rng() * 14;
      const x = LAKE.x + Math.cos(a) * r;
      const z = LAKE.z + Math.sin(a) * r;
      if (Math.abs(x) > 250) continue;
      rocks[i % 2].add(x, Math.min(t.height(x, z), 0.2), z, rng() * 6.28, 0.5 + rng() * 1.4, 0.4 + rng() * 0.8, 0.5 + rng());
    }
    for (const s of [tufts, ...pines, ...plums, ...others, ...rocks, ...bamboo]) s.build(this.group, this.chunks);
    if (this.w.bamboo.length) this.group.add((this.bows = new Bows(this.w, stems, leaf, (k) => bamboo[k % 3].placed[Math.floor(k / 3)])).group);
  }

  private addShrines(t: Terrain) {
    const base = steleGeometry(this.fine);
    const stone = steleStone();
    const m = inkMaterial({ vertexColors: true });
    const sm = inkMaterial({ color: '#7f7c75', strokes: 0.4 });
    // Smoke from the incense, as one thin wandering line of thinned ink.
    const wisp = mergeGeometries([0, Math.PI / 2].map((a) => new THREE.PlaneGeometry(1.5, 3.4, 1, 1).translate(0, 1.7, 0).rotateY(a + 0.4)))!;
    const smokeMaterial = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...shared },
      vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `varying vec2 vUv; uniform sampler2D uNoise; uniform float uTime;
        void main() { float h = vUv.y;
        float bend = (texture2D(uNoise, vec2(0.13, h * 0.22 - uTime * 0.035)).r - 0.5) * h * 1.1 + sin(h * 9.0 - uTime * 1.3) * 0.05 * h;
        float d = abs(vUv.x - 0.5 - bend * 0.6), wide = 0.008 + h * 0.07;
        float a = smoothstep(wide, 0.0, d) * (1.0 - h) * smoothstep(0.0, 0.04, h) * (0.45 / (1.0 + h * 2.0));
        gl_FragColor = vec4(vec3(0.62, 0.61, 0.6), a); }`,
    });
    this.w.region.shrines.forEach((s) => {
      const smoke = new THREE.Mesh(wisp, smokeMaterial);
      smoke.position.set(0, 1.66, 0.2);
      const y = s.top ?? t.height(s.x, s.z);
      const g = new THREE.Group();
      g.position.set(s.x, y, s.z);
      const a = new THREE.Mesh(base, m);
      const b = new THREE.Mesh(stone, sm);
      b.position.set(0, 0.2, -1.6);
      a.receiveShadow = b.receiveShadow = a.castShadow = b.castShadow = true;
      const mark = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 1.35), new THREE.MeshBasicMaterial({ map: glyph(s.seal, '#d63a22'), transparent: true, polygonOffset: true, polygonOffsetFactor: -2 }));
      mark.position.set(0, 2.5, -1.18);
      const halo = new THREE.Mesh(
        new THREE.CylinderGeometry(2.6, 2.6, 34, 24, 1, true).translate(0, 17, 0),
        new THREE.ShaderMaterial({
          transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
          uniforms: { ...shared, uPower: { value: 0 } },
          vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
          fragmentShader: `varying vec2 vUv; uniform sampler2D uNoise; uniform float uTime, uPower;
            void main() { float n = texture2D(uNoise, vec2(vUv.x * 2.0, vUv.y * 0.7 - uTime * 0.09)).g;
            gl_FragColor = vec4(vec3(0.95, 0.42, 0.12), smoothstep(0.42, 0.75, n) * pow(max(1.0 - vUv.y, 0.0), 1.7) * uPower * 0.55); }`,
        }),
      );
      halo.visible = false;
      if (this.fine) g.add(smoke);
      this.halos.push(halo);
      g.add(a, b, mark, halo);
      this.group.add(g);
    });
  }

  private addPickups(t: Terrain) {
    const petals: THREE.BufferGeometry[] = [];
    for (let ring = 0; ring < 3; ring++) {
      for (let i = 0; i < 8; i++) {
        const g = new THREE.SphereGeometry(0.34, 5, 4).scale(0.42, 0.16, 1).translate(0, 0, 0.3).rotateX(-0.25 - ring * 0.45).rotateY((i / 8) * 6.283 + ring * 0.4).translate(0, 0.35 + ring * 0.05, 0);
        petals.push(paint(g, ring === 2 ? '#fff3d8' : '#f7f1e6'));
      }
    }
    petals.push(paint(new THREE.SphereGeometry(0.13, 6, 5).translate(0, 0.5, 0), '#e2a83c'));
    const lotus = join(petals);
    const lm = inkMaterial({ vertexColors: true, emissive: '#6b5330', wash: 0.1 });
    for (const l of this.w.region.lotuses) {
      const mesh = new THREE.Mesh(lotus, lm);
      mesh.position.set(l.x, l.y ?? t.height(l.x, l.z), l.z);
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: GOLD, transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending }));
      glow.scale.setScalar(3.4);
      glow.position.y = 0.6;
      mesh.add(glow);
      this.lotuses.set(l.id, mesh);
      this.group.add(mesh);
    }
    const rng = makeRng(8);
    const herb = join([
      ...leafSpray(9, 0.16, 0.62, rng, 0.25, '#4f9a58', -0.9),
      paint(new THREE.OctahedronGeometry(0.09).translate(0, 0.72, 0), '#c9341f'),
      paint(new THREE.OctahedronGeometry(0.07).translate(0.13, 0.62, 0.05), '#c9341f'),
      paint(new THREE.CylinderGeometry(0.02, 0.03, 0.7, 4).translate(0, 0.35, 0), '#4f7a48'),
    ]);
    const hm = inkMaterial({ vertexColors: true, side: THREE.DoubleSide, wash: 0.1, emissive: '#10240f' });
    for (const h of this.w.region.herbs) {
      const mesh = new THREE.Mesh(herb, hm);
      mesh.position.set(h.x, t.height(h.x, h.z), h.z);
      mesh.scale.setScalar(1.35);
      this.herbs.set(h.id, mesh);
      this.group.add(mesh);
    }
  }

  private addPeak() {
    // Bare paper with the first few strokes of a picture on it.
    const m = new THREE.ShaderMaterial({
      uniforms: this.peakUniforms,
      vertexShader: `varying vec3 vWorld; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: /* glsl */ `
        varying vec3 vWorld; uniform sampler2D uNoise; uniform float uTime, uFloor, uDone; ${MIST_GLSL}
        void main() {
          vec2 p = vWorld.xz - vec2(${PEAK.x.toFixed(1)}, ${PEAK.z.toFixed(1)});
          float r = length(p), a = atan(p.y, p.x);
          float n = texture2D(uNoise, p * 0.05).r, f = texture2D(uNoise, p * 0.21).g;
          vec3 paper = vec3(0.9, 0.86, 0.77);
          vec3 wash = mix(vec3(0.60, 0.60, 0.55), vec3(0.42, 0.44, 0.42), smoothstep(0.35, 0.7, n)) * (0.85 + f * 0.3);
          // One great open brush circle.
          float ring = smoothstep(1.7, 0.5, abs(r - 17.0 + (n - 0.5) * 2.0)) * smoothstep(0.3, 0.62, texture2D(uNoise, vec2(a * 0.32, r * 0.06)).g + 0.12);
          ring *= smoothstep(-3.1, -2.4, a);
          vec3 color = mix(mix(paper, wash, 0.5 + 0.5 * uDone), vec3(0.07, 0.07, 0.085), ring * 0.82);
          float gone = smoothstep(uFloor - 1.2, uFloor + 0.4, r + (f - 0.5) * 3.0);
          color = mix(color, vec3(0.97, 0.95, 0.9), gone);
          float rim = smoothstep(1.1, 0.0, abs(r + (f - 0.5) * 3.0 - uFloor)) * step(uFloor, ${(PEAK.r - 0.5).toFixed(1)});
          color = mix(color, vec3(0.62, 0.07, 0.03), rim * 0.8);
          gl_FragColor = vec4(mistOver(color, vWorld, cameraPosition), 1.0);
        }`,
    });
    const disc = new THREE.Mesh(new THREE.CircleGeometry(PEAK.r, 64).rotateX(-Math.PI / 2), m);
    disc.position.set(PEAK.x, PEAK.top + 0.02, PEAK.z);
    this.group.add(disc);
  }

  /** `effort` falls below 1 when the frames run late. */
  update(eye: THREE.Vector3, time: number, reach: number, effort = 1) {
    this.meadow?.update(eye, effort);
    this.skyGroup.position.set(eye.x * 0.92, 0, eye.z * 0.92);
    this.life.update(time);
    const dt = Math.min(0.1, Math.max(0, time - this.last));
    this.last = time;
    this.bows?.update(dt);
    if (this.stage) {
      const { arena } = this.w.region;
      this.stage.group.visible = dist2(eye.x, eye.z, arena!.x, arena!.z) < 210;
      this.stage.update(dt, time);
    }
    shared.uRain.value = this.weather.update(time, shared.uStorm.value, moodUniforms.uPainted.value);
    const { beacons } = this.w.region;
    const painted = beacons ? this.w.litBeacons.size / beacons.length : 1;
    moodUniforms.uPainted.value += (painted - moodUniforms.uPainted.value) * 0.012;
    for (const c of this.chunks) c.mesh.visible = dist2(eye.x, eye.z, c.x, c.z) < c.far * reach + CHUNK * 0.7;
    for (const [id, o] of this.lotuses) {
      o.visible = !this.w.takenLotuses.has(id);
      o.rotation.y = time * 0.4 + id;
    }
    for (const [id, o] of this.herbs) o.visible = !this.w.takenHerbs.has(id);
    this.halos.forEach((h, i) => {
      const goal = this.w.goalShrine === i;
      const u = (h.material as THREE.ShaderMaterial).uniforms.uPower;
      const want = this.w.tribulation ? 0 : goal ? (this.w.canBreakThrough ? 1.6 : 0.5) : 0;
      u.value += (want - u.value) * 0.03;
      h.visible = u.value > 0.02;
    });
    this.peakUniforms.uFloor.value = this.w.boss ? this.w.boss.floor : PEAK.r + 6;
    if (this.iceBoat) this.iceBoat.visible = this.w.fallen.has(this.w.region.id);
    this.peakUniforms.uDone.value += ((this.w.bossDown ? 1 : 0) - this.peakUniforms.uDone.value) * 0.01;
  }
}
