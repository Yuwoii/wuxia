import * as THREE from 'three';
import { clamp, damp, lerp, smooth } from '../sim/math';
import type { Enemy } from '../sim/types';
import { inkMaterial } from './ink';
import { bend, goal, lowerQ, pole, start, Strand, upperQ, worldTurn } from './limbs';
import { table, Tailor, tube, type Tie, type Vec } from './loft';

/** A wolf drawn in one stroke: a single skin over a spine, four reaching legs and a tail like a brush. */

const BONES = [
  'root', 'chest', 'rump', 'neck', 'head', 'jaw', 'tail0', 'tail1', 'tail2',
  'foreR0', 'foreR1', 'foreR2', 'foreL0', 'foreL1', 'foreL2', 'hindR0', 'hindR1', 'hindR2', 'hindL0', 'hindL1', 'hindL2',
] as const;
type Bone = (typeof BONES)[number];
const ID = Object.fromEntries(BONES.map((b, i) => [b, i])) as Record<Bone, number>;
const LEGS = ['foreR', 'foreL', 'hindR', 'hindL'] as const;

const PARENT: Record<Bone, Bone | null> = {
  root: null, chest: 'root', rump: 'root', neck: 'chest', head: 'neck', jaw: 'head', tail0: 'rump', tail1: 'tail0', tail2: 'tail1',
  foreR0: 'chest', foreR1: 'foreR0', foreR2: 'foreR1', foreL0: 'chest', foreL1: 'foreL0', foreL2: 'foreL1',
  hindR0: 'rump', hindR1: 'hindR0', hindR2: 'hindR1', hindL0: 'rump', hindL1: 'hindL0', hindL2: 'hindL1',
};
/** Upper bone, lower bone, and the height of the wrist or hock over the ground. */
const FORE = { x: 0.095, y: 0.64, z: 0.3, a: 0.29, b: 0.3, wrist: 0.08 };
const HIND = { x: 0.09, y: 0.66, z: -0.34, a: 0.27, b: 0.27, wrist: 0.21 };
const REST = {
  root: [0, 0.67, 0], chest: [0, 0.68, 0.05], rump: [0, 0.68, -0.05], neck: [0, 0.76, 0.42], head: [0, 0.9, 0.6], jaw: [0, 0.865, 0.7],
  tail0: [0, 0.74, -0.46], tail1: [0, 0.66, -0.66], tail2: [0, 0.54, -0.84],
} as Record<Bone, Vec>;
for (const leg of LEGS) {
  const d = leg.startsWith('fore') ? FORE : HIND;
  const x = leg.endsWith('R') ? -d.x : d.x;
  REST[`${leg}0`] = [x, d.y, d.z];
  REST[`${leg}1`] = [x, d.y - d.a, d.z];
  REST[`${leg}2`] = [x, d.y - d.a - d.b, d.z];
}

const FUR = '#2b2a31';
const PALE = new THREE.Color('#6d6a70');
const DARK = new THREE.Color(FUR);

function skin() {
  const t = new Tailor();
  // From rump to nose: height, half width, and reach above and below.
  const hide = table([
    [-0.5, 0.7, 0.012, 0.02, 0.02], [-0.45, 0.69, 0.085, 0.09, 0.11], [-0.32, 0.68, 0.125, 0.12, 0.17], [-0.1, 0.68, 0.1, 0.115, 0.115], [0.1, 0.675, 0.125, 0.13, 0.17],
    [0.27, 0.68, 0.145, 0.165, 0.22], [0.42, 0.75, 0.115, 0.165, 0.19], [0.53, 0.84, 0.085, 0.125, 0.14], [0.63, 0.905, 0.082, 0.09, 0.09], [0.72, 0.905, 0.072, 0.07, 0.055],
    [0.78, 0.885, 0.047, 0.045, 0.032], [0.92, 0.868, 0.032, 0.03, 0.022], [0.965, 0.862, 0.006, 0.008, 0.006],
  ]);
  const spine = (z: number): Tie => {
    if (z < 0.36) { const k = smooth(-0.16, 0.16, z); return [[ID.rump, 1 - k], [ID.chest, k]]; }
    const n = smooth(0.36, 0.5, z);
    const h = smooth(0.54, 0.64, z);
    return [[ID.chest, 1 - n], [ID.neck, n * (1 - h)], [ID.head, h]];
  };
  const mixed = new THREE.Color();
  t.sheet({
    rows: 26, cols: 14, closed: true,
    // The brush ran dry along the belly.
    color: (v, u) => mixed.copy(DARK).lerp(PALE, smooth(-0.55, -1, Math.cos(u * 6.283)) * 0.75 * smooth(1, 0.75, v)),
    point: (v, u) => {
      const z = -0.5 + v * 1.465;
      const [y, w, up, down] = hide(z);
      const c = Math.cos(u * 6.283);
      return [Math.sin(u * 6.283) * w, y + c * (c > 0 ? up : down), z];
    },
    shade: (v, u) => 0.94 + Math.sin(v * 60 + u * 40) * 0.1,
    tie: (_v, _u, p) => spine(p[2]),
  });
  const jaw = table([[0, 0.036, 0.024], [0.6, 0.028, 0.016], [1, 0.004, 0.004]]);
  t.sheet({ rows: 4, cols: 7, closed: true, color: FUR, tie: ID.jaw,
    point: (v, u) => { const [w, h] = jaw(v); return [Math.sin(u * 6.283) * w, 0.838 + Math.cos(u * 6.283) * h + v * 0.008, 0.68 + v * 0.235]; } });
  for (const s of [-1, 1]) {
    t.solid(new THREE.ConeGeometry(0.036, 0.14, 4).scale(1, 1, 0.55).rotateZ(-s * 0.2).rotateX(-0.25).translate(s * 0.055, 1.02, 0.61), '#1c1b20', ID.head);
    t.solid(new THREE.OctahedronGeometry(0.017).scale(0.7, 0.6, 1.6).rotateX(0.3).translate(s * 0.057, 0.922, 0.735), '#ff5a2a', ID.head);
    t.solid(new THREE.ConeGeometry(0.007, 0.035, 4).rotateX(Math.PI).translate(s * 0.022, 0.84, 0.905), '#e9e2d2', ID.head);
    t.solid(new THREE.ConeGeometry(0.007, 0.03, 4).translate(s * 0.018, 0.862, 0.88), '#e9e2d2', ID.jaw);
  }
  t.solid(new THREE.SphereGeometry(0.016, 6, 5).translate(0, 0.875, 0.96), '#101014', ID.head);

  // Hackles, each one flick of the brush. They lie back along the spine and stand off the neck.
  let seed = 1;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 34; i++) {
    const z = lerp(-0.3, 0.6, Math.pow(i / 33, 0.75));
    const [y, w, up, down] = hide(z);
    const thick = smooth(0.0, 0.4, z);
    const a = (rand() - 0.5) * lerp(0.7, 3.6, thick);
    const c = Math.cos(a);
    const long = lerp(0.12, 0.23, thick) * (0.7 + rand() * 0.6);
    const g = new THREE.ConeGeometry(0.026, long, 3).translate(0, long * 0.4, 0).scale(1, 1, 0.4).rotateX(-lerp(1.25, 0.95, rand())).rotateZ(-a);
    const at: Vec = [Math.sin(a) * w * 0.85, y + c * (c > 0 ? up : down) * 0.88, z];
    t.solid(g.translate(...at), i % 3 ? '#1c1b20' : '#3a3840', z > 0.42 ? ID.neck : z > 0 ? ID.chest : ID.rump);
  }

  const brush = tube([[0, 0, 0.75, -0.43, 0.03, 0.035], [0.2, 0, 0.7, -0.56, 0.05, 0.055], [0.55, 0, 0.58, -0.78, 0.068, 0.075], [0.85, 0, 0.44, -0.97, 0.035, 0.038], [1, 0, 0.36, -1.08, 0.001, 0.001]]);
  t.sheet({
    rows: 12, cols: 9, closed: true, color: (v) => mixed.copy(DARK).lerp(PALE, smooth(0.55, 1, v) * 0.7),
    point: (v, u) => { const p = brush(v, u); p[1] += Math.sin(u * 44 + v * 9) * 0.01 * smooth(0.2, 0.6, v); return p; },
    tie: (v) => { const k = v * 3; const i = Math.min(2, Math.floor(k)); const f = i < 2 ? smooth(0.5, 1, k - i) : 0; return [[ID[`tail${i}` as 'tail0'], 1 - f], [ID[`tail${Math.min(2, i + 1)}` as 'tail0'], f]]; },
  });

  for (const leg of LEGS) {
    const fore = leg.startsWith('fore');
    const d = fore ? FORE : HIND;
    const x = REST[`${leg}0`][0];
    const knee = d.y - d.a;
    const hock = knee - d.b;
    const rows = fore
      ? [[0, x * 0.85, d.y + 0.07, d.z, 0.05, 0.095], [0.25, x, d.y - 0.08, d.z, 0.056, 0.082], [0.48, x, knee, d.z, 0.04, 0.05], [0.8, x, hock + 0.06, d.z, 0.027, 0.03], [1, x, hock - d.wrist + 0.02, d.z, 0.028, 0.03]]
      : [[0, x * 0.85, d.y + 0.07, d.z, 0.05, 0.1], [0.2, x, d.y - 0.07, d.z, 0.068, 0.11], [0.4, x, knee, d.z, 0.046, 0.062], [0.68, x, hock + 0.03, d.z, 0.026, 0.034], [1, x, hock - d.wrist + 0.02, d.z, 0.027, 0.028]];
    const at = tube(rows);
    t.sheet({
      rows: 12, cols: 8, closed: true, color: (v) => mixed.copy(DARK).lerp(PALE, smooth(0.6, 1, v) * 0.35), point: at,
      tie: (_v, _u, p) => {
        const low = smooth(knee + 0.05, knee - 0.05, p[1]);
        const foot = smooth(hock + 0.035, hock - 0.025, p[1]);
        const top = smooth(d.y - 0.02, d.y + 0.08, p[1]);
        const body = fore ? ID.chest : ID.rump;
        return top > 0 ? [[body, top], [ID[`${leg}0`], 1 - top]] : [[ID[`${leg}0`], 1 - low], [ID[`${leg}1`], low * (1 - foot)], [ID[`${leg}2`], foot]];
      },
    });
    t.solid(new THREE.SphereGeometry(0.038, 7, 5).scale(0.95, 0.62, 1.5).translate(x, hock - d.wrist + 0.022, d.z + 0.022), '#1c1b20', ID[`${leg}2`]);
  }
  return t.finish();
}
let shared: THREE.BufferGeometry | undefined;

const v = new THREE.Vector3();
const q = new THREE.Quaternion();
const bodyQ = new THREE.Quaternion();
const euler = new THREE.Euler();

export class Wolf {
  readonly group = new THREE.Group();
  readonly material = inkMaterial({ vertexColors: true, wash: 0.3 });
  private readonly bones = {} as Record<Bone, THREE.Bone>;
  private readonly mesh: THREE.SkinnedMesh;
  private readonly tail: Strand;
  private phase = Math.random();
  private crouch = 0;
  private leap = 0;
  private run = 0;
  private fall = 0;
  private hurt = 0;

  constructor() {
    shared ??= skin();
    this.mesh = new THREE.SkinnedMesh(shared, this.material);
    const list = BONES.map((name) => {
      const bone = new THREE.Bone();
      this.bones[name] = bone;
      const parent = PARENT[name];
      const from = parent ? REST[parent] : [0, 0, 0];
      bone.position.set(REST[name][0] - from[0], REST[name][1] - from[1], REST[name][2] - from[2]);
      if (parent) this.bones[parent].add(bone);
      return bone;
    });
    this.mesh.add(this.bones.root);
    this.mesh.updateMatrixWorld(true);
    this.mesh.bind(new THREE.Skeleton(list));
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    this.mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.7, 0), 1.9);
    this.group.add(this.mesh);
    this.group.scale.setScalar(1.2);
    const b = this.bones;
    const points = [...(['tail0', 'tail1', 'tail2'] as const).map((n) => new THREE.Vector3(...REST[n])), new THREE.Vector3(0, 0.36, -1.08)];
    this.tail = new Strand([b.tail0, b.tail1, b.tail2], points, 9, 3, 2, 3);
  }

  update(e: Enemy, dt: number, time: number) {
    const b = this.bones;
    const speed = Math.hypot(e.vx, e.vz) / this.group.scale.x;
    const dead = e.state === 'dead';
    const moving = smooth(0.2, 1, speed);
    const leaping = e.state === 'recover' && e.dash > 0;
    this.crouch = damp(this.crouch, e.state === 'windup' ? smooth(0, 0.7, e.t / e.windup) : 0, leaping ? 30 : 12, dt);
    this.leap = damp(this.leap, leaping ? 1 : 0, leaping ? 26 : 11, dt);
    this.run = damp(this.run, smooth(2.6, 5, speed), 8, dt);
    this.hurt = damp(this.hurt, e.state === 'stagger' ? 1 : 0, 14, dt);
    this.fall = damp(this.fall, dead ? 1 : 0, 9, dt);
    const { crouch, leap, run, hurt, fall } = this;
    const still = 1 - Math.max(leap, fall);
    const length = lerp(0.62 + speed * 0.22, 1.1 + speed * 0.24, run);
    this.phase = (this.phase + (dt * speed) / length) % 1;
    const wave = Math.sin(this.phase * Math.PI * 2) * moving * still;
    const breath = Math.sin(time * 2.4 + e.id) * (1 - moving);

    // A gallop bends the back, a trot hardly moves it.
    b.root.position.set(0, REST.root[1] - 0.015 - crouch * 0.15 + leap * 0.22 - hurt * 0.1 - fall * 0.55 + (Math.sin(this.phase * Math.PI * 4) * 0.012 * (1 - run) + wave * 0.045 * run) * still, crouch * -0.12);
    b.root.rotation.set(crouch * 0.12 - leap * 0.22 + wave * run * 0.1, 0, fall * 1.5 + hurt * 0.25, 'YXZ');
    b.chest.rotation.x = crouch * 0.16 - wave * run * 0.13 - leap * 0.12 + breath * 0.008;
    b.rump.rotation.x = wave * run * 0.2 + leap * 0.22 - crouch * 0.1;
    b.neck.rotation.set(0.24 * run + (e.alert ? 0.22 : 0) * (1 - run) + crouch * 0.42 - leap * 0.2 - hurt * 0.5 - wave * run * 0.1, e.alert ? 0 : Math.sin(time * 0.7 + e.id) * 0.3, 0);
    b.head.rotation.set(-0.15 * run - crouch * 0.5 + leap * 0.1 - hurt * 0.2 - (e.alert ? 0.12 : 0), e.alert ? 0 : Math.sin(time * 0.7 + e.id) * 0.25, 0);
    b.jaw.rotation.x = crouch * 0.22 + leap * 0.62 + run * 0.12 + hurt * 0.4 + (e.alert ? 0.08 : 0);

    b.root.updateMatrix();
    bodyQ.copy(b.root.quaternion);
    for (const leg of LEGS) {
      const fore = leg.startsWith('fore');
      const right = leg.endsWith('R');
      const d = fore ? FORE : HIND;
      const side = right ? -1 : 1;
      const parent = fore ? b.chest : b.rump;
      parent.updateMatrix();
      // Diagonal pairs at a trot, front and hind pairs at a gallop.
      const trot = fore === right ? 0 : 0.5;
      const gallop = (fore ? 0 : 0.5) + (right ? 0 : 0.13);
      let k = this.phase + trot + (gallop - trot) * run;
      k -= Math.floor(k);
      const duty = lerp(0.55, 0.3, run);
      const reach = length * duty * 0.5;
      let step: number;
      let lift = 0;
      if (k < duty) step = 1 - (2 * k) / duty;
      else {
        const g = (k - duty) / (1 - duty);
        step = 2 * g * g * (3 - 2 * g) - 1;
        lift = Math.sin(g * Math.PI) * lerp(0.09, 0.2, run);
      }
      goal.set(side * d.x * (1 + crouch * 0.35), lift * moving, d.z + (fore ? 0.02 : -0.03) + step * reach * moving);
      goal.z += crouch * (fore ? 0.14 : -0.02);
      // Stretched out in the air, reaching with the forelegs.
      v.set(side * d.x, fore ? 0.72 : 0.42, fore ? 0.82 : -0.92);
      goal.lerp(v, leap);
      // On its side the legs lie slack, away from the body.
      v.set(side * d.x * 0.6 - 0.42, 0.12 + (right ? 0.02 : 0.08), d.z + (fore ? 0.2 : -0.08) * (right ? 1 : 0.5));
      goal.lerp(v, fall);
      const slope = fore ? leap * 1.2 : lerp(lerp(0.32, 0.7, clamp(lift * 6, 0, 1)), 1.7, leap);
      goal.y += Math.cos(slope) * d.wrist;
      goal.z -= Math.sin(slope) * d.wrist * (fore ? -0.4 : 1);

      start.set(side * d.x, d.y - REST[fore ? 'chest' : 'rump'][1], d.z - REST[fore ? 'chest' : 'rump'][2]).applyMatrix4(parent.matrix).applyMatrix4(b.root.matrix);
      pole.set(0, 0, fore ? -1 : 1).applyQuaternion(bodyQ);
      bend(d.a, d.b, fore ? 1 : -1);
      // The limb is solved beside the body, then hung from it.
      q.copy(bodyQ).multiply(parent.quaternion).invert();
      b[`${leg}0`].quaternion.copy(q).multiply(upperQ);
      b[`${leg}1`].quaternion.copy(upperQ).invert().multiply(lowerQ);
      const foot = b[`${leg}2`];
      foot.quaternion.copy(lowerQ).invert().multiply(q.setFromEuler(euler.set(fore ? -slope * 0.4 : slope, 0, fall * 1.2)));
    }
    this.group.updateMatrixWorld(true);

    worldTurn(b.rump, q);
    const steps = clamp(Math.round(dt * 60), 1, 3);
    const h = Math.min(dt, 0.05) / steps;
    const wag = Math.sin(time * 2.2 + e.id) * 0.18;
    const raise = crouch * 0.75 + run * 0.35 + leap * 0.4 - hurt * 0.4;
    for (let n = 0; n < steps; n++) this.tail.step(h, time, this.group.scale.x, (i, out) => out.set(wag, -0.55 + raise + i * 0.12 * (raise > 0.3 ? 1 : -1), -0.85).applyQuaternion(q));
    this.tail.apply();
  }

  dispose() {
    this.material.dispose();
    this.mesh.skeleton.dispose();
  }
}
