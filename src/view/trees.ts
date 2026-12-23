import * as THREE from 'three';
import { makeRng, type Rng } from '../sim/math';
import type { Mood } from './mood';
import { join, limb, paint } from './shapes';

/** The trees that carry blossom, fruit or autumn leaves. */

type Parts = THREE.BufferGeometry[];
type Tones = Mood['blossom'];
const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/** One small round touch of colour. It faces any way, but is lit from above, so that many make one cloud. */
function dab(parts: Parts, at: THREE.Vector3, r: number, [dark, middle, pale]: Tones, rng: Rng) {
  const g = new THREE.CircleGeometry(r, 5).rotateX(rng() * 3.1).rotateY(rng() * 6.28).toNonIndexed().translate(at.x, at.y, at.z);
  const up = new Float32Array(g.attributes.position.count * 3);
  for (let k = 1; k < up.length; k += 3) up[k] = 1;
  g.setAttribute('normal', new THREE.BufferAttribute(up, 3));
  const deep = rng();
  const k = 0.9 + rng() * 0.2;
  parts.push(paint(g, deep < 0.16 ? dark : deep < 0.5 ? middle : pale, () => k));
}

const around = (p: THREE.Vector3, spread: number, tall: number, rng: Rng) => v(p.x + (rng() - 0.5) * spread, p.y + (rng() - 0.4) * tall, p.z + (rng() - 0.5) * spread);

/** Forks again and again, and calls back at every tip. */
function fork(parts: Parts, bark: string, rng: Rng, p: THREE.Vector3, dir: THREE.Vector3, r: number, len: number, depth: number, wide: number, tip: (q: THREE.Vector3, depth: number) => void) {
  const q = p.clone().addScaledVector(dir, len);
  parts.push(paint(limb(p, q, r, r * 0.68, 5), bark));
  tip(q, depth);
  if (!depth) return;
  const n = depth > 2 ? 3 : 2;
  for (let i = 0; i < n; i++) fork(parts, bark, rng, q, dir.clone().add(v((rng() - 0.5) * wide, rng() * 0.45, (rng() - 0.5) * wide)).normalize(), r * 0.66, len * 0.76, depth - 1, wide, tip);
}

export function mapleGeometry(seed: number, tones: Tones, thick: number) {
  const rng = makeRng(seed);
  const parts: Parts = [];
  fork(parts, '#3c3230', rng, v(0, -0.3, 0), v(0.15, 1, 0.1).normalize(), 0.2, 1.35, 4, 1.7, (q, depth) => {
    if (depth <= 1) for (let i = 0; i < 12 * thick; i++) dab(parts, around(q, 0.95, 0.6, rng), (0.075 + rng() * 0.075) * Math.sqrt(thick), tones, rng);
  });
  return join(parts);
}

/**
 * A plum or a peach as painters like them: an old trunk that turns at every joint, bare elbows,
 * young shoots that go straight up, and few flowers, each one sitting on its twig.
 */
export function plumGeometry(seed: number, tones: Tones, full: boolean) {
  const rng = makeRng(seed);
  const parts: Parts = [];
  const bark = '#352c2b';
  const flowers = (a: THREE.Vector3, b: THREE.Vector3, n: number) => {
    for (let i = 0; i < n; i++) {
      const at = a.clone().lerp(b, 0.25 + rng() * 0.75);
      const size = full ? 0.055 + rng() * 0.055 : 0.085 + rng() * 0.05;
      for (let k = 0; k < (full ? 3 : 1); k++) dab(parts, around(at, 0.13, 0.13, rng), size, tones, rng);
    }
  };
  const shoot = (p: THREE.Vector3, len: number) => {
    const q = p.clone().add(v((rng() - 0.5) * 0.35, 1, (rng() - 0.5) * 0.35).setLength(len));
    parts.push(paint(limb(p, q, 0.022, 0.008, 3), '#4a3a34'));
    flowers(p, q, full ? 5 : 4);
  };
  const branch = (start: THREE.Vector3, turn: number, r: number, len: number, depth: number) => {
    let p = start;
    let up = 0.35 + rng() * 0.3;
    for (let i = 0; i < 4; i++) {
      // Each elbow turns back against the one before.
      turn += (i % 2 ? 1 : -1) * (0.55 + rng() * 0.45);
      up = i % 2 ? 0.05 + rng() * 0.15 : 0.55 + rng() * 0.5;
      const q = p.clone().add(v(Math.cos(turn), up, Math.sin(turn)).setLength(len * (1 - i * 0.13)));
      parts.push(paint(limb(p, q, r * (1 - i * 0.2), r * (0.84 - i * 0.2), full ? 5 : 4), bark));
      if (i) {
        shoot(q, 0.5 + rng() * 0.6);
        flowers(p, q, full ? 4 : 2);
      }
      if (depth && i === 1) branch(q, turn + (rng() < 0.5 ? 1.3 : -1.3), r * 0.55, len * 0.7, depth - 1);
      p = q;
    }
  };
  let p = v(0, -0.3, 0);
  let r = 0.25;
  const lean = rng() * 6.28;
  for (let i = 0; i < 4; i++) {
    const side = i % 2 ? -1 : 1;
    const q = p.clone().add(v(Math.cos(lean) * side * 0.42, 0.72, Math.sin(lean) * side * 0.42 + (rng() - 0.5) * 0.3));
    parts.push(paint(limb(p, q, r, r * 0.8, full ? 7 : 5), bark));
    // A knot where an old branch has gone.
    if (full) parts.push(paint(new THREE.IcosahedronGeometry(r * 0.95, 0).translate(q.x, q.y, q.z), bark));
    r *= 0.8;
    if (i) for (let k = 0; k < (i === 3 ? 3 : 1); k++) branch(q, lean + (side > 0 ? 0 : Math.PI) + (k ? k * 2.1 : 0) + (rng() - 0.5), r * 0.62, 0.72, 1);
    p = q;
  }
  return join(parts);
}

/** Tall and upright, all one yellow. */
export function ginkgoGeometry(seed: number, full: boolean) {
  const rng = makeRng(seed);
  const parts: Parts = [];
  const tones: Tones = ['#b97a16', '#dda424', '#f0c94a'];
  const top = 7.2;
  parts.push(paint(limb(v(0, -0.4, 0), v(0.1, top, 0), 0.3, 0.06, 7), '#5d5147'));
  const n = full ? 15 : 10;
  for (let i = 0; i < n; i++) {
    const h = 1.9 + (i / n) * (top - 2);
    const a = i * 2.4 + rng() * 0.5;
    const len = 2.1 * (1 - (i / n) * 0.72);
    const from = v(0.05, h, 0);
    const to = v(Math.cos(a) * len, h + len * 0.62, Math.sin(a) * len);
    parts.push(paint(limb(from, to, 0.075, 0.03, 4), '#5d5147'));
    for (let k = 0; k < (full ? 44 : 18); k++) dab(parts, around(from.clone().lerp(to, 0.35 + rng() * 0.7), 0.95, 0.75, rng), (full ? 0.11 : 0.18) + rng() * 0.1, tones, rng);
  }
  return join(parts);
}

/** The leaves are gone and the fruit still hangs. */
export function persimmonGeometry(seed: number, full: boolean) {
  const rng = makeRng(seed);
  const parts: Parts = [];
  fork(parts, '#362e2c', rng, v(0, -0.3, 0), v(-0.1, 1, 0.12).normalize(), 0.19, 1.3, 4, 1.8, (q, depth) => {
    if (depth > 1) return;
    if (rng() < 0.8) parts.push(paint(new THREE.SphereGeometry(0.12, full ? 7 : 5, full ? 5 : 3).scale(1, 0.82, 1).translate(q.x, q.y - 0.14, q.z), rng() < 0.7 ? '#e2611c' : '#c9431a', () => 1.12));
    if (rng() < 0.4) dab(parts, around(q, 0.3, 0.2, rng), 0.12, ['#7a2f1c', '#a8481f', '#b9702c'], rng);
  });
  return join(parts);
}
