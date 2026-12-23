import * as THREE from 'three';
import { makeRng } from '../sim/math';
import type { Prop, PropKind } from '../sim/level';
import type { Terrain } from '../sim/terrain';
import { inkMaterial } from './ink';
import { boulder, box, join, limb, paint } from './shapes';

/** The things people leave lying about in the ferry village. */

const WOOD = '#6e5642';
const PALE = '#8a7558';
const DARK = '#4b3a2e';
type Parts = THREE.BufferGeometry[];
const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const bar = (a: THREE.Vector3, b: THREE.Vector3, r: number, color = WOOD, sides = 5) => paint(limb(a, b, r, r, sides), color);
const drum = (r0: number, r1: number, h: number, x: number, y: number, z: number, color: string, sides = 10) => paint(new THREE.CylinderGeometry(r1, r0, h, sides).translate(x, y + h / 2, z), color);
/** A cloth that hangs from a line and billows a little. */
function cloth(w: number, h: number, x: number, y: number, z: number, color: string) {
  const g = new THREE.PlaneGeometry(w, h, 4, 3).translate(0, -h / 2, 0);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 5 + x) * 0.07 * (-p.getY(i) / h));
  g.translate(x, y, z).computeVertexNormals();
  return paint(g, color, (_x, py) => 0.86 + (py - y + h) * 0.1);
}

const MAKERS: Record<PropKind, (lit: boolean, variant: number) => Parts> = {
  well() {
    const out: Parts = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      for (let j = 0; j < 2; j++) out.push(paint(box(0.5, 0.4, 0.3, 0, 0.2 + j * 0.4, 0.92).rotateY(a + j * 0.26), '#8e8a80', () => 0.85 + ((i * 7 + j * 3) % 5) * 0.07));
    }
    out.push(paint(new THREE.CircleGeometry(0.8, 12).rotateX(-Math.PI / 2).translate(0, 0.45, 0), '#22282c'));
    for (const s of [-1, 1]) out.push(bar(v(s * 0.95, 0, 0), v(s * 0.95, 2.3, 0), 0.07));
    out.push(bar(v(-1.15, 2.2, 0), v(1.15, 2.2, 0), 0.08), bar(v(0.1, 2.2, 0), v(0.1, 1.25, 0), 0.018, '#b5a27a', 3), drum(0.13, 0.17, 0.26, 0.1, 1, 0, PALE, 8));
    return out;
  },
  /** Its awning is dyed indigo, oiled against the rain, or thatched. */
  stall(_lit, variant) {
    const out: Parts = [paint(box(2.5, 0.1, 1, 0, 0.95, 0.35), PALE), paint(box(2.4, 0.8, 0.08, 0, 0.5, 0.8), WOOD, (x) => 0.85 + 0.2 * Math.abs(Math.sin(x * 9)))];
    for (const x of [-1.2, 1.2]) for (const z of [-0.8, 0.8]) out.push(bar(v(x, 0, z), v(x, z > 0 ? 2.15 : 2.55, z), 0.05));
    const color = ['#3f5570', '#b08d55', '#b39c66'][variant];
    const sheet = new THREE.PlaneGeometry(2.9, 2.2, 8, 5).rotateX(-Math.PI / 2 + 0.24).translate(0, 2.42, 0.05);
    if (variant < 2) {
      // Cloth sags between its poles, and its edge hangs over the counter.
      const p = sheet.attributes.position;
      for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) - 0.13 * Math.cos((p.getX(i) / 1.45) * 1.5) * Math.cos(((p.getZ(i) - 0.05) / 1.1) * 1.5));
      sheet.computeVertexNormals();
      out.push(paint(sheet, color, (x) => 0.92 + 0.1 * Math.sin(x * 4.4)));
      for (let i = 0; i < 6; i++) out.push(paint(new THREE.PlaneGeometry(0.46, 0.26).translate(-1.2 + i * 0.48, 2.04, 1.13), color, () => 0.82 + (i % 2) * 0.08));
    } else {
      out.push(paint(sheet, '#8d7747'));
      for (let row = 0; row < 4; row++) for (let i = 0; i < 12; i++) out.push(paint(box(0.25, 0.07, 0.66, -1.38 + i * 0.25, 0, 0).rotateX(0.3 + Math.sin(i * 5 + row) * 0.03).translate(0, 2.72 - row * 0.13, -0.82 + row * 0.54), color, () => 0.82 + ((i * 7 + row * 3) % 5) * 0.07));
    }
    for (let i = 0; i < 3; i++) {
      out.push(drum(0.2, 0.26, 0.14, -0.8 + i * 0.75, 1, 0.35, '#c7b48a', 9));
      for (let k = 0; k < 4; k++) out.push(paint(boulder(0, i * 5 + k, 0.2).scale(0.09, 0.09, 0.09).translate(-0.87 + i * 0.75 + (k % 2) * 0.14, 1.17, 0.28 + (k >> 1) * 0.14), ['#c4632f', '#8fa062', '#e0c27a'][i]));
    }
    return out;
  },
  crates() {
    const crate = (s: number, x: number, y: number, z: number, turn: number) => {
      const g: Parts = [paint(box(s, s, s, 0, s / 2, 0), PALE, (_x, py) => 0.86 + 0.16 * Math.abs(Math.sin(py * 14)))];
      for (const a of [-1, 1]) for (const b of [-1, 1]) g.push(paint(box(0.07, s + 0.03, 0.07, (a * s) / 2, s / 2, (b * s) / 2), DARK));
      for (const h of [0.03, s - 0.03]) for (const a of [-1, 1]) g.push(paint(box(s, 0.07, 0.05, 0, h, (a * s) / 2), DARK), paint(box(0.05, 0.07, s, (a * s) / 2, h, 0), DARK));
      return g.map((q) => q.rotateY(turn).translate(x, y, z));
    };
    return [...crate(0.7, -0.35, 0, 0, 0.1), ...crate(0.62, 0.4, 0, 0.15, 0.5), ...crate(0.5, -0.2, 0.7, 0.02, 0.6)];
  },
  barrels() {
    const out: Parts = [];
    for (const [x, z, s] of [[-0.4, 0, 1], [0.42, 0.12, 0.9], [0, -0.62, 0.95]]) {
      out.push(drum(0.3 * s, 0.38 * s, 0.45 * s, x, 0, z, WOOD), drum(0.38 * s, 0.3 * s, 0.45 * s, x, 0.45 * s, z, WOOD));
      for (const y of [0.16, 0.7]) out.push(drum(0.365 * s, 0.365 * s, 0.06, x, y * s, z, DARK));
      out.push(drum(0.27 * s, 0.27 * s, 0.02, x, 0.9 * s, z, PALE));
    }
    return out;
  },
  cart() {
    const out: Parts = [paint(box(1.3, 0.1, 2, 0, 0.75, 0), PALE, (x) => 0.85 + 0.2 * Math.abs(Math.sin(x * 12)))];
    for (const s of [-1, 1]) {
      out.push(paint(box(0.07, 0.35, 2, s * 0.65, 0.95, 0), WOOD), bar(v(s * 0.5, 0.75, 1), v(s * 0.36, 0.45, 2.5), 0.045));
      out.push(paint(new THREE.TorusGeometry(0.55, 0.06, 5, 16).rotateY(Math.PI / 2).translate(s * 0.82, 0.58, -0.2), DARK));
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI;
        out.push(bar(v(s * 0.82, 0.58 - Math.cos(a) * 0.53, -0.2 - Math.sin(a) * 0.53), v(s * 0.82, 0.58 + Math.cos(a) * 0.53, -0.2 + Math.sin(a) * 0.53), 0.03, WOOD, 4));
      }
    }
    for (let i = 0; i < 4; i++) out.push(paint(boulder(1, i * 3 + 40, 0.25).scale(0.36, 0.3, 0.46).translate((i % 2) * 0.56 - 0.28, 1.0 + (i > 2 ? 0.2 : 0), i * 0.42 - 0.65), '#c2b08a'));
    return out;
  },
  wood() {
    const out: Parts = [];
    for (let j = 0; j < 4; j++) for (let i = 0; i < 6 - j; i++) out.push(paint(new THREE.CylinderGeometry(0.14, 0.14, 1.1, 7).rotateX(Math.PI / 2).translate((i - (5 - j) / 2) * 0.3, 0.15 + j * 0.26, ((i * 3 + j) % 4) * 0.04), '#7a6048', (_x, _y, z) => (Math.abs(z) > 0.5 ? 1.35 : 0.85)));
    return out;
  },
  hay() {
    const g = new THREE.ConeGeometry(1.35, 2, 12, 4).translate(0, 0.95, 0);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i) / 2;
      const k = 1 + Math.sin(Math.min(1, Math.max(0, y)) * Math.PI) * 0.32 + Math.sin(i * 2.4) * 0.04;
      p.setX(i, p.getX(i) * k);
      p.setZ(i, p.getZ(i) * k);
    }
    g.computeVertexNormals();
    return [paint(g, '#c8ad6c', (x, y, z) => 0.8 + 0.12 * Math.sin(Math.atan2(z, x) * 17) + y * 0.08), bar(v(0, 1.8, 0), v(0.03, 2.35, 0), 0.04, PALE, 4)];
  },
  rack() {
    const out: Parts = [];
    for (const s of [-1, 1]) out.push(bar(v(s * 1.4, 0, -0.4), v(s * 1.4, 1.9, 0.05), 0.045), bar(v(s * 1.4, 0, 0.4), v(s * 1.4, 1.9, -0.05), 0.045));
    for (const y of [1.75, 1.15]) {
      out.push(bar(v(-1.6, y, 0), v(1.6, y, 0), 0.035));
      for (let i = 0; i < 8; i++) out.push(paint(new THREE.OctahedronGeometry(0.2, 0).scale(0.36, 1, 0.14).translate(-1.2 + i * 0.34, y - 0.24, 0), i % 3 ? '#9a9a8e' : '#a98a6a'));
    }
    return out;
  },
  pots() {
    const out: Parts = [];
    for (const [x, z, s, c] of [[-0.25, 0, 1, '#6d4a38'], [0.35, 0.12, 0.72, '#7f6350'], [0.05, 0.42, 0.55, '#59606a']] as const) out.push(paint(new THREE.LatheGeometry([[0.01, 0], [0.24, 0], [0.38, 0.35], [0.34, 0.62], [0.2, 0.76], [0.25, 0.84], [0.17, 0.8]].map(([a, b]) => new THREE.Vector2(a * s, b * s)), 10).translate(x, 0, z), c));
    return out;
  },
  lantern(lit) {
    return [
      bar(v(0, 0, 0), v(0, 3.3, 0), 0.06), bar(v(-0.1, 3.15, 0), v(0.8, 3.15, 0), 0.04), bar(v(0, 2.7, 0), v(0.4, 3.15, 0), 0.03),
      paint(new THREE.SphereGeometry(0.27, 9, 7).scale(1, 1.2, 1).translate(0.7, 2.68, 0), lit ? '#e0552c' : '#d8452b', () => (lit ? 2.2 : 1)),
      drum(0.13, 0.13, 0.07, 0.7, 2.97, 0, DARK, 8), drum(0.12, 0.12, 0.06, 0.7, 2.33, 0, DARK, 8), bar(v(0.7, 2.35, 0), v(0.7, 2.05, 0), 0.025, '#d8a441', 4),
    ];
  },
  garden() {
    const out: Parts = [];
    const rng = makeRng(17);
    for (let row = 0; row < 4; row++) {
      out.push(paint(new THREE.CylinderGeometry(0.42, 0.42, 6, 7).rotateZ(Math.PI / 2).scale(1, 0.4, 1).translate(0, 0, row * 1.25 - 1.9), '#7a6448', (x) => 0.85 + 0.15 * Math.sin(x * 6)));
      for (let i = 0; i < 9; i++) {
        const s = 0.2 + rng() * 0.12;
        for (let k = 0; k < 5; k++) out.push(paint(new THREE.OctahedronGeometry(1, 0).scale(s * 0.45, s * 0.75, s * 0.2).translate(0, s * 0.7, s * 0.6).rotateX(0.35).rotateY(k * 1.257 + i).translate(i * 0.66 - 2.64, 0.13, row * 1.25 - 1.9), row % 2 ? '#7d9a5a' : '#5f8460', () => 0.85 + (k % 3) * 0.12));
      }
    }
    return out;
  },
  fence() {
    const out: Parts = [];
    for (let i = 0; i < 13; i++) out.push(bar(v(i * 0.55 - 3.3, 0, 0), v(i * 0.55 - 3.3 + Math.sin(i * 9) * 0.06, 0.85 + Math.sin(i * 5) * 0.1, 0), 0.035, '#8f8258', 4));
    for (const y of [0.3, 0.65]) out.push(bar(v(-3.45, y, 0.04), v(3.45, y + 0.03, 0.04), 0.028, '#8f8258', 4));
    return out;
  },
  washing() {
    const out: Parts = [];
    for (const s of [-1, 1]) out.push(bar(v(s * 2.6, 0, 0), v(s * 2.6, 2.3, 0), 0.05));
    out.push(bar(v(-2.7, 2.2, 0), v(2.7, 2.2, 0), 0.025, '#b5a27a', 4));
    for (const [x, w, h, c] of [[-1.9, 0.9, 1.5, '#5d7391'], [-0.8, 1, 1.25, '#e6dcc6'], [0.4, 1.1, 1.6, '#48607f'], [1.65, 0.95, 1.35, '#c98a6a']] as const) out.push(cloth(w, h, x, 2.2, 0, c));
    return out;
  },
  nets() {
    const out: Parts = [];
    for (let i = 0; i < 7; i++) out.push(paint(new THREE.TorusGeometry(0.5 - i * 0.04, 0.07, 4, 12).rotateX(Math.PI / 2 + Math.sin(i * 4) * 0.1).translate(Math.sin(i * 3) * 0.12, 0.08 + i * 0.07, Math.cos(i * 5) * 0.12), '#7d8478', () => 0.8 + (i % 3) * 0.15));
    for (let i = 0; i < 3; i++) out.push(bar(v(1 + i * 0.12, 0, 0.3), v(1.3 + i * 0.1, 2.9 - i * 0.3, -0.5), 0.025, PALE, 4));
    return out;
  },
};

/** One mesh for everything, so that a whole village costs one draw call. */
export function villageProps(t: Terrain, props: Prop[], lit: boolean, snow = false) {
  const made = new Map<string, THREE.BufferGeometry>();
  const parts: Parts = [];
  let stalls = 0;
  for (const p of props) {
    const variant = p.kind === 'stall' ? stalls++ % 3 : 0;
    const key = p.kind + variant;
    let g = made.get(key);
    if (!g) made.set(key, (g = join(MAKERS[p.kind](lit, variant))));
    parts.push(g.clone().rotateY(p.yaw).translate(p.x, t.height(p.x, p.z) - 0.02, p.z));
  }
  const mesh = new THREE.Mesh(join(parts), inkMaterial({ vertexColors: true, side: THREE.DoubleSide, wash: 0.26, snow }));
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}
