import * as THREE from 'three';
import { clamp, lerp, smooth } from '../sim/math';
import { inkMaterial } from './ink';
import { Strand, worldTurn } from './limbs';
import { table, Tailor, tube, type Tie, type Vec } from './loft';
import type { Outfit } from './outfit';
import { from } from './poses';

/**
 * Proposals for what waits in Lantern Gorge. Nothing in the game uses these yet: they are looked at on pose
 * sheets, and have no attacks. All of them want one thing, which is lamps that stay dark.
 */

export const FOES: Record<string, { outfit: Outfit; scale: number; stand: Float32Array; ready: Float32Array }> = {
  /** Tall, slow and without a face. It reaches for lamps with a candle snuffer as long as a spear. */
  snuffer: {
    scale: 1.22,
    outfit: { robe: '#4b464f', trim: '#38343c', sash: '#6b6068', skin: '#17161a', hair: '#17161a', inner: '#25232a', hat: 'hood', hairStyle: 'short', blank: true, weapon: 'snuffer', skirt: 0.92, sleeve: 0.9, stain: '#c4b7a8', torn: true, trousers: '#38343c' },
    stand: from({ at: [0, -0.04, 0], chest: [0.26, 0, 0], head: [0.35, 0, 0.1], R: [-0.3, 1.18, 0.3], B: [0.02, 1, 0.05], L: [0.1, 0.98, 0.3], C: [0, 0.4, 1] }),
    ready: from({ at: [0, -0.14, 0], hip: [0, 0.3, 0], chest: [0.3, 0.2, 0], head: [0.1, 0, 0.1], R: [-0.24, 1.14, 0.3], B: [0.12, 0.28, 1], two: 1, grip: 0.42, fR: [-0.12, -0.26, 0.6], fL: [0.12, 0.24, 0.1] }),
  },
  /** The daughter who stopped lighting the tower. Half of her has been rubbed out, and she carries a cold lamp. */
  lastlamp: {
    scale: 1.3,
    outfit: { robe: '#23222b', trim: '#8f3a22', sash: '#c9541f', skin: '#e6d2bb', hair: '#141318', inner: '#8f3a22', hairStyle: 'long', ribbon: '#c9541f', weapon: 'coldlamp', skirt: 0.92, sleeve: 1, stain: '#efe7d6', torn: true, trousers: '#23222b' },
    stand: from({ hip: [0, 0.1, 0], chest: [0.02, 0, 0], head: [0.16, 0, 0.05], R: [-0.32, 1.16, 0.24], B: [0, 1, 0.02], L: [0.25, 0.9, 0.12], fR: [-0.07, 0.04, 0.15], fL: [0.08, -0.03, 0.2] }),
    ready: from({ at: [0, -0.1, 0], hip: [0, 0.4, 0], chest: [0.02, 0.3, 0], head: [0.05, 0, 0], R: [-0.4, 1.3, 0.22], B: [-0.12, 1, 0.24], L: [0.34, 1.34, 0.5], C: [0, 0.8, 0.5], fR: [-0.08, 0.26, 0.05], fL: [0.13, -0.28, 0.9] }),
  },
};

const rig = (names: readonly string[], parents: Record<string, string>, rest: Record<string, Vec>, geometry: THREE.BufferGeometry, material: THREE.Material, reach: number) => {
  const bones: Record<string, THREE.Bone> = {};
  const mesh = new THREE.SkinnedMesh(geometry, material);
  const list = names.map((name) => {
    const bone = (bones[name] = new THREE.Bone());
    const parent = parents[name];
    const [px, py, pz] = parent ? rest[parent] : [0, 0, 0];
    bone.position.set(rest[name][0] - px, rest[name][1] - py, rest[name][2] - pz);
    (parent ? bones[parent] : mesh).add(bone);
    return bone;
  });
  mesh.updateMatrixWorld(true);
  mesh.bind(new THREE.Skeleton(list));
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(), reach);
  return { mesh, bones };
};

const PAPER = new THREE.Color('#e6d8bb');
const INK = new THREE.Color('#1f1d24');
const EMBER = new THREE.Color('#e0662c');

const MOTH_BONES = ['body', 'tail', 'foreR', 'tipR', 'foreL', 'tipL', 'hindR', 'hindL'] as const;

/** A moth folded from old paper, wider than a man is tall. It drinks lamplight. */
export class Moth {
  readonly group = new THREE.Group();
  readonly material = inkMaterial({ vertexColors: true, side: THREE.DoubleSide, wash: 0.16 });
  private readonly bones: Record<string, THREE.Bone>;
  private readonly mesh: THREE.SkinnedMesh;
  private beat = 0;
  private static skin: THREE.BufferGeometry | undefined;

  constructor() {
    const rest: Record<string, Vec> = { body: [0, 0, 0], tail: [0, 0, -0.14] };
    const parents: Record<string, string> = { tail: 'body' };
    for (const [s, k] of [['R', -1], ['L', 1]] as const) {
      rest[`fore${s}`] = [k * 0.05, 0.04, 0.05];
      rest[`tip${s}`] = [k * 0.6, 0.04, 0.12];
      rest[`hind${s}`] = [k * 0.05, 0.03, -0.06];
      parents[`fore${s}`] = parents[`hind${s}`] = 'body';
      parents[`tip${s}`] = `fore${s}`;
    }
    Moth.skin ??= this.sew();
    const { mesh, bones } = rig(MOTH_BONES, parents, rest, Moth.skin, this.material, 1.6);
    this.mesh = mesh;
    this.bones = bones;
    this.group.add(mesh);
  }

  private sew() {
    const id = Object.fromEntries(MOTH_BONES.map((b, i) => [b, i])) as Record<(typeof MOTH_BONES)[number], number>;
    const t = new Tailor();
    const mixed = new THREE.Color();
    t.sheet({ rows: 12, cols: 9, closed: true, color: '#3a343b', shade: (v, u) => 0.9 + Math.sin(v * 44) * 0.22 + Math.sin(u * 31) * 0.05,
      point: tube([[0, 0, 0.02, 0.24, 0.02, 0.02], [0.12, 0, 0.025, 0.2, 0.065, 0.06], [0.24, 0, 0.02, 0.12, 0.06, 0.06], [0.38, 0, 0.02, 0.02, 0.1, 0.095], [0.52, 0, 0.0, -0.1, 0.075, 0.075], [0.8, 0, -0.03, -0.32, 0.055, 0.055], [1, 0, -0.05, -0.48, 0.003, 0.003]]),
      tie: (v) => { const k = smooth(0.45, 0.65, v); return [[id.body, 1 - k], [id.tail, k]]; } });
    for (const s of [-1, 1]) {
      t.solid(new THREE.SphereGeometry(0.028, 7, 6).translate(s * 0.05, 0.04, 0.215), '#ff7a2a', id.body, () => 1.9);
      const feeler = tube([[0, s * 0.02, 0.07, 0.23, 0.006, 0.02], [0.5, s * 0.12, 0.16, 0.36, 0.004, 0.034], [1, s * 0.26, 0.17, 0.42, 0.001, 0.002]]);
      t.sheet({ rows: 8, cols: 4, closed: true, color: '#5a4d48', point: feeler, tie: id.body });
      for (let i = 0; i < 3; i++) t.solid(new THREE.CylinderGeometry(0.006, 0.003, 0.2, 3).rotateZ(s * 0.5).rotateX(0.3 - i * 0.3).translate(s * 0.07, -0.12, 0.08 - i * 0.06), '#2a262c', id.body);

      // Length and the two edges of each wing, from root to tip.
      const wing = (fore: boolean) => {
        const edge = fore
          ? table([[0, 0.14, -0.06], [0.25, 0.27, -0.13], [0.55, 0.42, -0.17], [0.8, 0.47, -0.1], [0.94, 0.42, 0.06], [1, 0.31, 0.24]])
          : table([[0, 0.05, -0.12], [0.3, 0.04, -0.42], [0.6, -0.04, -0.62], [0.85, -0.16, -0.7], [1, -0.4, -0.62]]);
        const long = fore ? 1.12 : 0.72;
        const spot = fore ? [0.62, 0.5, 0.17] : [0.58, 0.52, 0.2];
        t.sheet({
          rows: 16, cols: 14,
          color: (v, u) => {
            const d = Math.hypot((v - spot[0]) * 1.2, u - spot[1]) / spot[2];
            const vein = Math.pow(Math.abs(Math.sin(u * 15.7 + (1 - v) * 1.2)), 9);
            const border = Math.max(smooth(0.86, 1, u), smooth(0.86, 1, v), smooth(0.12, 0, u) * 0.8);
            mixed.copy(PAPER).lerp(INK, Math.max(border * 0.85, vein * 0.35, smooth(0.35, 0, v) * 0.6));
            if (d < 1) mixed.copy(d < 0.38 ? INK : d < 0.74 ? EMBER : INK);
            return mixed;
          },
          shade: (v, u) => 0.95 + Math.sin(v * 13 + u * 9) * 0.05,
          point: (v, u) => {
            const [front, rear] = edge(v);
            const rag = u > 0.93 ? Math.abs(Math.sin(v * 21 + (fore ? 0 : 2))) * 0.06 : 0;
            return [s * (0.045 + v * long), 0.035 - (fore ? 0 : 0.014) + Math.sin(u * 3.14) * 0.03 * v + v * v * 0.05, lerp(front, rear + rag, u)];
          },
          tie: (v): Tie => {
            const side = s < 0 ? 'R' : 'L';
            if (!fore) return [[id[`hind${side}`], 1]];
            const k = smooth(0.35, 0.68, v);
            return [[id[`fore${side}`], 1 - k], [id[`tip${side}`], k]];
          },
        });
      };
      wing(false);
      wing(true);
    }
    return t.finish();
  }

  /** `haste` is 0 when it hangs in the air and 1 in full flight. */
  update(dt: number, _time: number, haste: number) {
    this.beat += dt * lerp(8, 13, haste);
    const b = this.bones;
    // The tips follow late, and the hind wings later still.
    const wave = (late: number) => Math.sin(this.beat - late) * lerp(0.75, 0.6, haste) + 0.18;
    for (const [s, k] of [['R', -1], ['L', 1]] as const) {
      b[`fore${s}`].rotation.set(0.12 * Math.cos(this.beat), k * haste * 0.28, k * wave(0));
      b[`tip${s}`].rotation.z = k * (wave(1.1) - wave(0)) * 0.75;
      b[`hind${s}`].rotation.z = k * wave(0.7) * 0.85;
    }
    b.body.position.y = -Math.sin(this.beat) * 0.055;
    b.body.rotation.x = lerp(-0.5, 0.05, haste) + Math.cos(this.beat) * 0.05;
    b.tail.rotation.x = lerp(0.35, 0.05, haste) + Math.sin(this.beat - 1.4) * 0.12;
  }

  dispose() {
    this.material.dispose();
    this.mesh.skeleton.dispose();
  }
}

const CORDS = 6;
const HUSK_BONES = ['shell', ...Array.from({ length: CORDS }, (_, i) => [`cord${i}a`, `cord${i}b`, `cord${i}c`]).flat()];

/** A lamp that went out and did not stay down. It drifts on its own cords, and something still smoulders inside. */
export class Husk {
  readonly group = new THREE.Group();
  readonly material = inkMaterial({ vertexColors: true, side: THREE.DoubleSide, wash: 0.2 });
  private readonly bones: Record<string, THREE.Bone>;
  private readonly mesh: THREE.SkinnedMesh;
  private readonly cords: Strand[] = [];
  private static skin: THREE.BufferGeometry | undefined;

  constructor() {
    const rest: Record<string, Vec> = { shell: [0, 0, 0] };
    const parents: Record<string, string> = {};
    const place = (i: number, y: number): Vec => { const a = ((i + 0.5) / CORDS) * 6.283; const r = 0.13 + (-0.36 - y) * 0.1; return [Math.sin(a) * r, y, Math.cos(a) * r]; };
    for (let i = 0; i < CORDS; i++) {
      (['a', 'b', 'c'] as const).forEach((k, j) => {
        rest[`cord${i}${k}`] = place(i, -0.36 - j * 0.24);
        parents[`cord${i}${k}`] = j ? `cord${i}${j === 1 ? 'a' : 'b'}` : 'shell';
      });
    }
    Husk.skin ??= this.fold(place);
    const { mesh, bones } = rig(HUSK_BONES, parents, rest, Husk.skin, this.material, 1.6);
    this.mesh = mesh;
    this.bones = bones;
    for (let i = 0; i < CORDS; i++) {
      this.cords.push(new Strand([bones[`cord${i}a`], bones[`cord${i}b`], bones[`cord${i}c`]], [0, 1, 2, 3].map((j) => new THREE.Vector3(...place(i, -0.36 - j * 0.24))), 2.4, 1.6, 6, 5));
    }
    this.group.add(mesh);
  }

  private fold(place: (i: number, y: number) => Vec) {
    const t = new Tailor();
    const mixed = new THREE.Color();
    const round = (y: number) => 0.12 + Math.sqrt(Math.max(0, 1 - Math.pow(y / 0.37, 2))) * 0.29;
    // A crooked tear across the front, wide in the middle like a mouth.
    const tear = (a: number) => ({ y: -0.05 + Math.sin(a * 4) * 0.035, half: 0.105 * Math.sqrt(Math.max(0, 1 - Math.pow(a / 0.95, 2))) * (0.75 + Math.abs(Math.sin(a * 17)) * 0.4) });
    for (const upper of [true, false]) {
      t.sheet({
        rows: 9, cols: 36, closed: true,
        color: (v, u) => {
          const a = u > 0.5 ? (u - 1) * 6.283 : u * 6.283;
          const burnt = smooth(0.35, 0, v) * smooth(1.25, 0.85, Math.abs(a));
          return mixed.copy(PAPER).lerp(INK, Math.max(burnt * 0.9, smooth(0.8, 1, v) * 0.55, Math.max(0, Math.sin(u * 25 + v * 3)) * 0.12));
        },
        point: (v, u) => {
          const a = u > 0.5 ? (u - 1) * 6.283 : u * 6.283;
          const { y, half } = tear(a);
          const at = lerp(y + (upper ? half : -half), upper ? 0.35 : -0.35, v);
          const r = round(at) * (1 + Math.cos(at * 92) * 0.018) - (half > 0 ? (1 - v) * 0.012 : 0);
          return [Math.sin(a) * r, at, Math.cos(a) * r];
        },
        shade: (v) => 0.95 + Math.sin(v * 40) * 0.05, tie: 0,
      });
    }
    // The dark inside, and one coal in it.
    t.solid(new THREE.SphereGeometry(0.3, 14, 10).scale(1, 0.95, 1), '#151318', 0);
    t.solid(new THREE.SphereGeometry(0.072, 8, 7).translate(0.03, -0.045, 0.3), '#ff6a22', 0, () => 2.4);
    for (const s of [-1, 1]) t.solid(new THREE.CylinderGeometry(0.15, 0.165, 0.055, 14).rotateX(s > 0 ? 0 : Math.PI).translate(0, s * 0.365, 0), '#2a2422', 0);
    t.solid(new THREE.TorusGeometry(0.07, 0.012, 5, 10, Math.PI).translate(0.02, 0.39, 0), '#2a2422', 0);
    for (let i = 0; i < CORDS; i++) {
      const path = table([0, 1, 2, 3].map((j) => [j / 3, ...place(i, -0.36 - j * 0.24)]));
      t.sheet({
        rows: 14, cols: 5, closed: true, color: (v) => mixed.copy(EMBER).multiplyScalar(0.62).lerp(INK, smooth(0.35, 0.9, v)),
        point: (v, u) => {
          const [x, y, z] = path(v);
          const r = (v > 0.6 ? 0.028 : 0.011) * (v > 0.95 ? 0.25 : 1) + (Math.abs(v - 0.58) < 0.04 ? 0.022 : 0);
          return [x + Math.sin(u * 6.283) * r, y, z + Math.cos(u * 6.283) * r];
        },
        tie: (v): Tie => { const k = v * 3; const j = Math.min(2, Math.floor(k)); const f = j < 2 ? smooth(0.6, 1, k - j) : 0; return [[1 + i * 3 + j, 1 - f], [1 + i * 3 + Math.min(2, j + 1), f]]; },
      });
    }
    return t.finish();
  }

  update(dt: number, time: number, haste: number) {
    const { shell } = this.bones;
    shell.position.y = Math.sin(time * 1.7) * 0.06;
    shell.rotation.set(haste * 0.45 + Math.sin(time * 1.1) * 0.06, Math.sin(time * 0.8) * 0.12, Math.sin(time * 1.3) * 0.09);
    this.group.updateMatrixWorld(true);
    const turn = worldTurn(shell, new THREE.Quaternion());
    const steps = clamp(Math.round(dt * 60), 1, 3);
    const h = Math.min(dt, 0.05) / steps;
    this.cords.forEach((cord, i) => {
      const a = ((i + 0.5) / CORDS) * 6.283;
      for (let n = 0; n < steps; n++) {
        cord.step(h, time, this.group.scale.x, (j, out) => {
          const curl = Math.sin(time * 2.1 + i * 1.9 - j * 0.9) * 0.3 + 0.2;
          out.set(Math.sin(a) * curl, -1, Math.cos(a) * curl - haste * 0.6).applyQuaternion(turn);
        });
      }
      cord.apply();
    });
  }

  dispose() {
    this.material.dispose();
    this.mesh.skeleton.dispose();
  }
}
