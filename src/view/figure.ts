import * as THREE from 'three';
import { clamp, damp } from '../sim/math';
import { inkMaterial } from './ink';
import { at, COUNT, IDLE } from './poses';
import { boulder, box, join, limb, paint } from './shapes';

/** A jointed person. Everything is one skinned mesh, so each costs one draw call. */

const BONES = [
  'root', 'hips', 'spine', 'head',
  'armR', 'foreR', 'handR', 'armL', 'foreL', 'handL',
  'thighR', 'shinR', 'footR', 'thighL', 'shinL', 'footL',
  'hair0', 'hair1', 'hair2', 'sash0', 'sash1', 'sash2',
] as const;
type Bone = (typeof BONES)[number];
const ID = Object.fromEntries(BONES.map((b, i) => [b, i])) as Record<Bone, number>;

const PARENT: Record<Bone, Bone | null> = {
  root: null, hips: 'root', spine: 'hips', head: 'spine',
  armR: 'spine', foreR: 'armR', handR: 'foreR', armL: 'spine', foreL: 'armL', handL: 'foreL',
  thighR: 'hips', shinR: 'thighR', footR: 'shinR', thighL: 'hips', shinL: 'thighL', footL: 'shinL',
  hair0: 'head', hair1: 'hair0', hair2: 'hair1', sash0: 'hips', sash1: 'sash0', sash2: 'sash1',
};
/** Rest positions in the model. She or he faces +z, so the right side is -x. */
const REST: Record<Bone, [number, number, number]> = {
  root: [0, 0, 0], hips: [0, 0.95, 0], spine: [0, 1.04, 0], head: [0, 1.5, 0.01],
  armR: [-0.2, 1.4, 0], foreR: [-0.22, 1.12, 0], handR: [-0.23, 0.86, 0],
  armL: [0.2, 1.4, 0], foreL: [0.22, 1.12, 0], handL: [0.23, 0.86, 0],
  thighR: [-0.1, 0.92, 0], shinR: [-0.1, 0.49, 0], footR: [-0.1, 0.07, -0.01],
  thighL: [0.1, 0.92, 0], shinL: [0.1, 0.49, 0], footL: [0.1, 0.07, -0.01],
  hair0: [0, 1.7, -0.13], hair1: [0, 1.5, -0.15], hair2: [0, 1.3, -0.15],
  sash0: [0.12, 0.97, -0.15], sash1: [0.13, 0.75, -0.17], sash2: [0.13, 0.53, -0.18],
};

export interface Outfit {
  robe: string;
  trim: string;
  sash: string;
  skin: string;
  hair: string;
  trousers?: string;
  /** Length of the robe skirt below the waist. */
  skirt?: number;
  hat?: 'straw' | 'hood' | 'none';
  hairStyle?: 'knot' | 'long' | 'bald' | 'short';
  beard?: string;
  weapon?: 'sabre' | 'bow' | 'staff' | 'brush' | 'none';
  /** No face at all. */
  blank?: boolean;
  legless?: boolean;
  stone?: boolean;
  bulk?: number;
}

type Weights = (x: number, y: number, z: number) => [Bone, number][];

function rig(g: THREE.BufferGeometry, bone: Bone | Weights) {
  const p = g.attributes.position;
  const index = new Uint16Array(p.count * 4);
  const weight = new Float32Array(p.count * 4);
  for (let i = 0; i < p.count; i++) {
    const w = typeof bone === 'string' ? ([[bone, 1]] as [Bone, number][]) : bone(p.getX(i), p.getY(i), p.getZ(i));
    w.slice(0, 4).forEach(([b, k], j) => {
      index[i * 4 + j] = ID[b];
      weight[i * 4 + j] = k;
    });
  }
  g.setAttribute('skinIndex', new THREE.BufferAttribute(index, 4));
  g.setAttribute('skinWeight', new THREE.BufferAttribute(weight, 4));
  return g;
}

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

export function swordGeometry(length = 1.02, blade = '#dfe3e2') {
  // Points along +z from the hand.
  return join([
    paint(new THREE.CylinderGeometry(0.016, 0.034, length, 4).scale(1, 1, 0.35).rotateX(Math.PI / 2).translate(0, 0, 0.12 + length / 2), blade),
    paint(box(0.13, 0.035, 0.05, 0, 0, 0.1), '#b08a3c'),
    paint(new THREE.CylinderGeometry(0.018, 0.018, 0.2, 5).rotateX(Math.PI / 2), '#2a2422'),
    paint(new THREE.SphereGeometry(0.03, 5, 4).translate(0, 0, -0.11), '#b08a3c'),
    paint(box(0.012, 0.22, 0.02, 0, -0.12, -0.12), '#c9341f'),
  ]);
}

function weapon(kind: Outfit['weapon']): [THREE.BufferGeometry, Bone][] {
  const h = REST.handR;
  switch (kind) {
    case 'sabre': {
      const g = new THREE.CylinderGeometry(0.02, 0.05, 0.85, 4).scale(0.3, 1, 1).rotateX(Math.PI / 2).translate(0, 0, 0.5);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + Math.pow(p.getZ(i), 2) * 0.16);
      return [[paint(g, '#c9ccca'), 'handR'], [paint(box(0.05, 0.05, 0.22, 0, 0, 0), '#3a2a22'), 'handR'], [paint(box(0.1, 0.14, 0.03, 0, 0, 0.1), '#5a5148'), 'handR']].map(([g, b]) => [(g as THREE.BufferGeometry).translate(...h), b as Bone]);
    }
    case 'bow': {
      const c = new THREE.TorusGeometry(0.62, 0.018, 4, 14, Math.PI * 0.85).rotateZ(Math.PI / 2 - Math.PI * 0.425 + Math.PI / 2).rotateY(Math.PI / 2);
      const l = REST.handL;
      // The bow stands across the fist when the arm is raised.
      const g = c.rotateX(Math.PI / 2).translate(0, 0.5, 0);
      return [[paint(g.translate(l[0], l[1] - 0.02, l[2]), '#4a3226'), 'handL']];
    }
    case 'staff':
      return [[paint(new THREE.CylinderGeometry(0.025, 0.03, 1.7, 5).rotateX(0).translate(h[0], h[1] - 0.05, h[2] + 0.02), '#5b4a3a'), 'handR']];
    case 'brush': {
      const parts: [THREE.BufferGeometry, Bone][] = [
        [paint(new THREE.CylinderGeometry(0.035, 0.035, 1.7, 7).rotateX(Math.PI / 2).translate(0, 0, 0.35), '#4a3226'), 'handR'],
        [paint(new THREE.CylinderGeometry(0.06, 0.05, 0.14, 8).rotateX(Math.PI / 2).translate(0, 0, 1.24), '#b08a3c'), 'handR'],
        [paint(new THREE.SphereGeometry(0.12, 9, 8).scale(1, 1, 1.5).translate(0, 0, 1.4), '#efe7d6'), 'handR'],
        [paint(new THREE.ConeGeometry(0.095, 0.4, 9).rotateX(Math.PI / 2).translate(0, 0, 1.66), '#17161a'), 'handR'],
      ];
      for (const [g] of parts) g.translate(...h);
      return parts;
    }
    default:
      return [];
  }
}

function skirtWeights(top: number, bottom: number): Weights {
  return (x, y) => {
    const v = clamp((top - y) / (top - bottom), 0, 1);
    const k = Math.pow(v, 0.8) * 0.86;
    const left = clamp(0.5 + x * 3.4, 0, 1);
    return [['hips', 1 - k], ['thighL', k * left], ['thighR', k * (1 - left)]];
  };
}

function person(o: Outfit) {
  const parts: THREE.BufferGeometry[] = [];
  const add = (g: THREE.BufferGeometry, color: string, bone: Bone | Weights, shade?: (x: number, y: number, z: number) => number) => {
    parts.push(rig(paint(g.index ? g.toNonIndexed() : g, color, shade), bone));
  };
  const b = o.bulk ?? 1;
  const cloth = (_x: number, y: number) => 0.86 + clamp(y, 0, 1.5) * 0.14;

  // Torso, collar and belt.
  const torso = new THREE.CylinderGeometry(0.225 * b, 0.165 * b, 0.46, 10, 3).scale(1, 1, 0.66).translate(0, 1.22, 0);
  add(torso, o.robe, (_x, y) => { const k = clamp((y - 0.98) / 0.14, 0, 1); return [['spine', k], ['hips', 1 - k]]; }, cloth);
  add(new THREE.SphereGeometry(0.215 * b, 9, 6).scale(1.08, 0.5, 0.68).translate(0, 1.43, 0), o.robe, 'spine');
  for (const s of [-1, 1]) add(limb(V(s * 0.12, 1.47, 0.09), V(-s * 0.05, 1.12, 0.128 * b), 0.028, 0.022, 4), o.trim, 'spine');
  add(new THREE.CylinderGeometry(0.183 * b, 0.183 * b, 0.12, 10).scale(1, 1, 0.72).translate(0, 1.02, 0), o.sash, 'hips');

  // Skirt of the robe, which follows the thighs.
  const len = o.skirt ?? 0.52;
  const skirt = new THREE.CylinderGeometry(0.17 * b, (0.24 + len * 0.18) * b, len, 14, 5, true).scale(1, 1, 0.8).translate(0, 1 - len / 2, 0);
  const sp = skirt.attributes.position;
  for (let i = 0; i < sp.count; i++) {
    const v = (1 - sp.getY(i)) / len;
    const a = Math.atan2(sp.getZ(i), sp.getX(i));
    const fold = 1 + Math.sin(a * 7) * 0.07 * v;
    sp.setX(i, sp.getX(i) * fold);
    sp.setZ(i, sp.getZ(i) * fold);
  }
  skirt.computeVertexNormals();
  add(skirt, o.robe, o.legless ? 'hips' : skirtWeights(1, 1 - len), (x, y, z) => (y < 1 - len + 0.06 ? 0.7 : 0.88 + Math.sin(Math.atan2(z, x) * 7) * 0.1));

  // Head.
  add(new THREE.CylinderGeometry(0.055, 0.065, 0.12, 7).translate(0, 1.5, 0), o.skin, 'spine');
  add(new THREE.SphereGeometry(0.125, 12, 9).scale(0.88, 1.12, 0.96).translate(0, 1.64, 0.015), o.skin, 'head');
  if (!o.blank) {
    for (const s of [-1, 1]) add(box(0.042, 0.013, 0.02, s * 0.045, 1.655, 0.126), '#211d1d', 'head');
    add(box(0.018, 0.045, 0.03, 0, 1.625, 0.13), o.skin, 'head', () => 0.85);
  }
  if (o.hairStyle !== 'bald') {
    add(new THREE.SphereGeometry(0.137, 11, 8, 0, 6.3, 0, 1.75).scale(0.94, 1.08, 1).rotateX(-0.5).translate(0, 1.66, -0.012), o.hair, 'head');
  }
  if (o.hairStyle === 'knot') {
    add(new THREE.SphereGeometry(0.06, 7, 6).translate(0, 1.815, -0.05), o.hair, 'head');
    add(new THREE.CylinderGeometry(0.036, 0.044, 0.045, 7).translate(0, 1.775, -0.045), o.sash, 'head');
  }
  if (o.hairStyle === 'knot' || o.hairStyle === 'long') {
    const wide = o.hairStyle === 'long' ? 0.095 : 0.05;
    (['hair0', 'hair1', 'hair2'] as const).forEach((bone, i) => {
      const y = REST[bone][1];
      add(new THREE.CylinderGeometry(wide * (1 - i * 0.18), wide * (0.82 - i * 0.25), 0.23, 6).scale(1, 1, 0.55).translate(0, y - 0.1, REST[bone][2]), o.hair, bone);
    });
  }
  if (o.beard) add(new THREE.ConeGeometry(0.075, 0.34, 7).scale(1, 1, 0.5).rotateX(Math.PI).translate(0, 1.42, 0.115), o.beard, 'head');
  if (o.hat === 'straw') {
    add(new THREE.ConeGeometry(0.36, 0.2, 14, 1, true).translate(0, 1.8, 0), '#b89b62', 'head', (_x, y) => 0.75 + (y - 1.7) * 1.5);
    add(new THREE.CircleGeometry(0.35, 14).rotateX(Math.PI / 2).translate(0, 1.705, 0), '#6b5836', 'head');
  }
  if (o.hat === 'hood') add(new THREE.SphereGeometry(0.17, 10, 8, 0, 6.3, 0, 2).rotateX(-0.75).translate(0, 1.645, -0.015), o.trim, 'head');

  // Arms with wide sleeves.
  for (const s of [-1, 1]) {
    const R = s < 0;
    const arm = R ? 'armR' : 'armL';
    const fore = R ? 'foreR' : 'foreL';
    const hand = R ? 'handR' : 'handL';
    const [ax, ay] = REST[arm];
    const [fx, fy] = REST[fore];
    const [hx, hy] = REST[hand];
    add(new THREE.SphereGeometry(0.088 * b, 7, 6).translate(ax, ay - 0.01, 0), o.robe, arm);
    add(limb(V(ax, ay, 0), V(fx, fy, 0), 0.075 * b, 0.066 * b, 8), o.robe, arm);
    add(new THREE.SphereGeometry(0.066 * b, 7, 5).translate(fx, fy, 0), o.robe, fore);
    add(limb(V(fx, fy, 0), V(hx, hy + 0.05, 0), 0.066 * b, 0.115 * b, 8), o.robe, fore, (_x, y) => (y < hy + 0.1 ? 0.7 : 0.95));
    add(limb(V(fx, fy - 0.12, 0), V(hx, hy + 0.02, 0), 0.04, 0.033, 6), o.skin, fore);
    add(new THREE.SphereGeometry(0.047 * b, 7, 5).scale(0.8, 1.15, 1).translate(hx, hy - 0.02, 0), o.skin, hand);
  }

  if (!o.legless) {
    const trousers = o.trousers ?? o.trim;
    for (const s of [-1, 1]) {
      const R = s < 0;
      const thigh = R ? 'thighR' : 'thighL';
      const shin = R ? 'shinR' : 'shinL';
      const foot = R ? 'footR' : 'footL';
      add(limb(V(s * 0.1, 0.94, 0), V(s * 0.1, 0.49, 0), 0.1 * b, 0.075 * b, 8), trousers, thigh);
      add(new THREE.SphereGeometry(0.075 * b, 7, 5).translate(s * 0.1, 0.49, 0), trousers, shin);
      add(limb(V(s * 0.1, 0.49, 0), V(s * 0.1, 0.22, 0), 0.075 * b, 0.07 * b, 8), trousers, shin);
      add(limb(V(s * 0.1, 0.26, 0), V(s * 0.1, 0.05, 0), 0.06 * b, 0.052 * b, 7), '#e2d9c4', shin);
      add(new THREE.SphereGeometry(0.066 * b, 7, 5).scale(0.82, 0.62, 1.75).translate(s * 0.1, 0.045, 0.045), '#2a2422', foot);
    }
  }
  // Loose ends of the sash.
  (['sash0', 'sash1', 'sash2'] as const).forEach((bone, i) => {
    const [x, y, z] = REST[bone];
    for (const d of [-0.03, 0.05]) add(box(0.065 - i * 0.006, 0.235, 0.014, x + d, y - 0.11, z - Math.abs(d) * 0.3), o.sash, bone, () => 1 - i * 0.05 - (d > 0 ? 0.12 : 0));
  });
  for (const [g, bone] of weapon(o.weapon)) parts.push(rig(g.index ? g.toNonIndexed() : g, bone));
  return join(parts);
}

/** The same skeleton dressed as piled boulders. */
function stoneman() {
  const parts: THREE.BufferGeometry[] = [];
  let seed = 1;
  const rock = (x: number, y: number, z: number, sx: number, sy: number, sz: number, bone: Bone, color = '#85847d') => {
    const g = boulder(1, seed++ * 5.3, 0.42).scale(sx, sy * 1.25, sz).translate(x, y, z);
    g.computeVertexNormals();
    const f = g.index ? g.toNonIndexed() : g;
    f.computeVertexNormals();
    parts.push(rig(paint(f, color, (_x, h) => 0.82 + h * 0.16), bone));
  };
  rock(0, 0.98, 0, 0.25, 0.19, 0.21, 'hips');
  rock(0, 1.28, -0.02, 0.37, 0.28, 0.27, 'spine');
  rock(0.15, 1.45, -0.09, 0.19, 0.15, 0.17, 'spine', '#73806a');
  rock(0, 1.6, 0.07, 0.15, 0.13, 0.15, 'head');
  for (const s of [-1, 1]) {
    const R = s < 0;
    rock(s * 0.31, 1.38, 0, 0.17, 0.17, 0.18, R ? 'armR' : 'armL');
    rock(s * 0.27, 1.21, 0, 0.115, 0.17, 0.125, R ? 'armR' : 'armL');
    rock(s * 0.27, 0.98, 0, 0.145, 0.19, 0.15, R ? 'foreR' : 'foreL');
    rock(s * 0.27, 0.8, 0.01, 0.17, 0.15, 0.17, R ? 'handR' : 'handL');
    rock(s * 0.14, 0.72, 0, 0.145, 0.2, 0.155, R ? 'thighR' : 'thighL');
    rock(s * 0.14, 0.31, 0, 0.145, 0.22, 0.155, R ? 'shinR' : 'shinL');
    rock(s * 0.14, 0.07, 0.05, 0.155, 0.075, 0.22, R ? 'footR' : 'footL');
  }
  for (const s of [-1, 1]) parts.push(rig(paint(new THREE.OctahedronGeometry(0.03).translate(s * 0.055, 1.62, 0.21).toNonIndexed(), '#ff5a2a'), 'head'));
  // A seal on the chest that the player learns to aim for.
  parts.push(rig(paint(new THREE.CircleGeometry(0.1, 12).toNonIndexed().translate(0, 1.32, 0.285), '#c9341f'), 'spine'));
  return join(parts);
}

const cache = new Map<string, THREE.BufferGeometry>();

/** A hanging strip of cloth or hair that lags behind its owner. */
class Trail {
  private readonly points: THREE.Vector3[] = [];
  private readonly last: THREE.Vector3[] = [];
  private readonly a = new THREE.Vector3();
  private readonly q = new THREE.Quaternion();
  private readonly q2 = new THREE.Quaternion();
  constructor(private readonly bones: THREE.Bone[], private readonly length: number, private readonly stiff: number) {}

  update(dt: number, time: number, back: THREE.Vector3, scale: number) {
    const len = this.length * scale;
    const anchor = this.bones[0].getWorldPosition(this.a);
    if (!this.points.length || this.points[0].distanceTo(anchor) > 4) {
      this.points.length = this.last.length = 0;
      for (let i = 0; i <= this.bones.length; i++) {
        this.points.push(anchor.clone().setY(anchor.y - i * len));
        this.last.push(this.points[i].clone());
      }
    }
    this.points[0].copy(anchor);
    const drag = Math.exp(-3.2 * dt);
    const pull = 1 - Math.exp(-this.stiff * dt);
    for (let i = 1; i < this.points.length; i++) {
      const p = this.points[i];
      const l = this.last[i];
      const vx = (p.x - l.x) * drag;
      const vy = (p.y - l.y) * drag;
      const vz = (p.z - l.z) * drag;
      l.copy(p);
      const gust = Math.sin(time * 2.3 + p.x * 0.6 + i) * 0.9 * dt * dt * scale;
      p.x += vx + gust;
      p.y += vy - 11 * dt * dt * scale;
      p.z += vz + gust * 0.6;
      // Drawn gently to hang just behind the body, so that it never cuts through.
      const h = this.points[i - 1];
      p.x += (h.x + back.x * len * 0.35 - p.x) * pull;
      p.z += (h.z + back.z * len * 0.35 - p.z) * pull;
      const d = p.distanceTo(h) || 1;
      p.sub(h).multiplyScalar(len / d).add(h);
    }
    const down = V(0, -1, 0);
    for (let i = 0; i < this.bones.length; i++) {
      const bone = this.bones[i];
      const dir = this.points[i + 1].clone().sub(this.points[i]).normalize();
      bone.parent!.getWorldQuaternion(this.q).invert();
      this.q2.setFromUnitVectors(down, dir);
      bone.quaternion.copy(this.q.multiply(this.q2));
      bone.updateMatrixWorld(true);
    }
  }
}

export class Figure {
  readonly group = new THREE.Group();
  readonly bones = {} as Record<Bone, THREE.Bone>;
  readonly target = IDLE.slice();
  readonly pose = IDLE.slice();
  readonly mesh: THREE.SkinnedMesh;
  readonly material: THREE.MeshToonMaterial;
  /** Extra turn of the whole body, for flips. */
  flip = 0;
  private readonly trails: Trail[];
  private readonly back = new THREE.Vector3();
  private readonly foot = new THREE.Vector3();
  private lift = 0;

  constructor(key: string, outfit: Outfit, readonly scale = 1) {
    let g = cache.get(key);
    if (!g) cache.set(key, (g = outfit.stone ? stoneman() : person(outfit)));
    this.material = inkMaterial({ vertexColors: true, side: THREE.DoubleSide, wash: 0.14 });
    this.mesh = new THREE.SkinnedMesh(g, this.material);
    const list = BONES.map((name) => {
      const bone = new THREE.Bone();
      this.bones[name] = bone;
      const parent = PARENT[name];
      const [x, y, z] = REST[name];
      if (parent) {
        const [px, py, pz] = REST[parent];
        bone.position.set(x - px, y - py, z - pz);
        this.bones[parent].add(bone);
      }
      return bone;
    });
    this.mesh.add(this.bones.root);
    this.mesh.updateMatrixWorld(true);
    this.mesh.bind(new THREE.Skeleton(list));
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    // The bind pose sphere is too small for lunges and leaps.
    this.mesh.frustumCulled = false;
    this.group.scale.setScalar(scale);
    this.group.add(this.mesh);
    const b = this.bones;
    this.trails = [new Trail([b.hair0, b.hair1, b.hair2], 0.2, 1.6), new Trail([b.sash0, b.sash1, b.sash2], 0.22, 2.2)];
  }

  /** Moves the joints towards the target pose. With `plant`, the lower foot meets the ground. */
  update(dt: number, time: number, rate: number, plant: boolean) {
    const p = this.pose;
    const k = 1 - Math.exp(-rate * dt);
    for (let i = 0; i < COUNT; i++) p[i] += (this.target[i] - p[i]) * k;
    const b = this.bones;
    const g = (c: keyof typeof at) => p[at[c]];
    b.root.rotation.set(g('pitch'), g('turn'), g('roll'), 'YXZ');
    b.hips.position.y = REST.hips[1] + g('y') + this.lift;
    b.hips.rotation.set(g('hipX') + this.flip, g('hipY'), g('hipZ'), 'YXZ');
    b.spine.rotation.set(g('spineX'), g('spineY'), g('spineZ'), 'YXZ');
    b.head.rotation.set(g('headX'), g('headY'), g('headZ'), 'YXZ');
    b.armR.rotation.set(-g('rA'), g('rT'), -g('rO'));
    b.armL.rotation.set(-g('lA'), g('lT'), g('lO'));
    b.foreR.rotation.set(-g('rE'), 0, 0);
    b.foreL.rotation.set(-g('lE'), 0, 0);
    b.handR.rotation.set(g('rW'), 0, 0);
    b.handL.rotation.set(g('lW'), 0, 0);
    b.thighR.rotation.set(-g('rL'), g('rLT'), -g('rLO'));
    b.thighL.rotation.set(-g('lL'), g('lLT'), g('lLO'));
    b.shinR.rotation.set(g('rK'), 0, 0);
    b.shinL.rotation.set(g('lK'), 0, 0);
    b.footR.rotation.set(-g('rF'), 0, 0);
    b.footL.rotation.set(-g('lF'), 0, 0);
    this.group.updateMatrixWorld(true);
    if (plant) {
      const base = this.group.position.y;
      const low = Math.min(b.footR.getWorldPosition(this.foot).y, b.footL.getWorldPosition(this.foot).y) - base;
      this.lift = damp(this.lift, this.lift + REST.footR[1] - low / this.scale, 30, dt);
      this.lift = clamp(this.lift, -0.75, 0.3);
    } else this.lift = damp(this.lift, 0, 10, dt);
    this.back.set(0, 0, -1).applyQuaternion(this.group.quaternion);
    for (const t of this.trails) t.update(Math.min(dt, 1 / 30), time, this.back, this.scale);
  }

  dispose() {
    this.material.dispose();
    this.mesh.skeleton.dispose();
  }
}

export const OUTFITS: Record<string, Outfit> = {
  player: { robe: '#39455a', trim: '#e6dcc6', sash: '#c9341f', skin: '#d9b48f', hair: '#1f1c20', trousers: '#4a4a50', hairStyle: 'knot', skirt: 0.56 },
  bandit: { robe: '#7d5f45', trim: '#3d3029', sash: '#4a3a2c', skin: '#b98d68', hair: '#2a2220', trousers: '#51463c', hat: 'straw', hairStyle: 'short', weapon: 'sabre', skirt: 0.34, bulk: 1.12 },
  archer: { robe: '#69704d', trim: '#4b5138', sash: '#3d3029', skin: '#b98d68', hair: '#2a2220', trousers: '#4d463a', hat: 'hood', hairStyle: 'short', weapon: 'bow', skirt: 0.36 },
  wraith: { robe: '#a9bcc2', trim: '#7e969e', sash: '#5f7a84', skin: '#cfd8d6', hair: '#17171c', hairStyle: 'long', legless: true, skirt: 0.95, blank: true },
  shade: { robe: '#efe9da', trim: '#d5cdb9', sash: '#b9b09b', skin: '#f2eddf', hair: '#cfc7b4', hairStyle: 'short', weapon: 'sabre', skirt: 0.5, blank: true },
  abbot: { robe: '#f0eadb', trim: '#b8ae97', sash: '#1f1d22', skin: '#f3eee1', hair: '#ffffff', hairStyle: 'bald', weapon: 'brush', skirt: 0.88, blank: true, trousers: '#d5cdb9' },
  guardian: { robe: '', trim: '', sash: '', skin: '', hair: '', stone: true },
  elder: { robe: '#6d6f6a', trim: '#e6dcc6', sash: '#3f4a55', skin: '#cda67f', hair: '#d9d6cc', hairStyle: 'knot', beard: '#e3e0d6', weapon: 'staff', skirt: 0.84 },
  ferryman: { robe: '#5f6b70', trim: '#8c8571', sash: '#8a7558', skin: '#b98d68', hair: '#6d6862', hat: 'straw', hairStyle: 'short', trousers: '#7d7564', skirt: 0.3 },
  healer: { robe: '#8fa88f', trim: '#efe7d6', sash: '#d9a07f', skin: '#d9b48f', hair: '#1f1c20', hairStyle: 'long', skirt: 0.88 },
};
