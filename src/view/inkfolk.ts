import * as THREE from 'three';
import { clamp, damp, lerp, smooth } from '../sim/math';
import type { Enemy } from '../sim/types';
import { inkMaterial, type InkOptions } from './ink';
import { table, Tailor, tube, type Tie, type Vec } from './loft';

/** What lives around the Inkstone: figures of charcoal, and ink that gets up and walks. */

/** The washed material with a few more lines of shader, which see `n`, the normal, and `look`, the way to the eye. */
function reworked(o: InkOptions, key: string, vertex: string, head: string, fragment: string, uniforms: Record<string, THREE.IUniform>) {
  const m = inkMaterial(o);
  const wash = m.onBeforeCompile.bind(m);
  const washKey = m.customProgramCacheKey.bind(m);
  m.onBeforeCompile = (s, renderer) => {
    wash(s, renderer);
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vBind;')
      .replace('vec4 worldAt = vec4(transformed, 1.0);', `vBind = position;\n${vertex}\nvec4 worldAt = vec4(transformed, 1.0);`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vBind;\n${head}`)
      .replace('vec3 n = normalize(vWorldNormal);', `vec3 n = normalize(vWorldNormal);\nvec3 look = normalize(cameraPosition - vWorld);\n${fragment}`);
  };
  m.customProgramCacheKey = () => `${washKey()}|${key}`;
  return m;
}

/** Charcoal lines with nothing between them. At `solid` 1 the drawing is filled in. */
export function charcoalMaterial(solid: THREE.IUniform<number>) {
  return reworked({ vertexColors: true, side: THREE.DoubleSide, wash: 0.2 }, 'charcoal', '', 'uniform float uSolid;', /* glsl */ `
    float crumb = texture2D(uNoise, vBind.xy * 1.7 + vBind.z).b;
    float rim = 1.0 - abs(dot(n, look));
    float outline = smoothstep(0.5, 0.62, rim + (crumb - 0.5) * 0.4);
    // Quick slanting strokes, more of them low down.
    float slant = sin((vBind.x * 0.8 + vBind.y + vBind.z * 0.6) * 120.0 + texture2D(uNoise, vBind.xy * 0.7).r * 5.0);
    float hatch = smoothstep(0.86, 0.96, slant) * step(0.12, dot(n, vec3(0.6, -0.35, 0.3)) + (texture2D(uNoise, vBind.xy * 0.9 + 0.3).a - 0.5) * 0.5);
    float line = max(outline, hatch);
    float filled = step(texture2D(uNoise, vBind.xy * 0.8 + vBind.z * 0.4).g, uSolid * 1.5 - 0.25);
    if (line < 0.5 && filled < 0.5) discard;
    outgoingLight = mix(outgoingLight, totalEmissiveRadiance + vec3(0.012, 0.013, 0.02), line * (1.0 - uSolid * 0.85));`, { uSolid: solid });
}

const wetMaterial = () =>
  reworked({ vertexColors: true, side: THREE.DoubleSide, wash: 0.05 }, 'wet', /* glsl */ `
    transformed += objectNormal * (sin(uTime * 3.1 + position.y * 7.0 + position.x * 5.0) + sin(uTime * 4.7 + position.z * 8.0 - position.y * 4.0)) * 0.014;`, '', /* glsl */ `
    // The moon on it, in one hard spot and along one side.
    outgoingLight += vec3(0.5, 0.62, 0.85) * smoothstep(0.955, 0.975, dot(n, normalize(vec3(-0.45, 0.75, -0.1) + look * 0.8))) * smoothstep(0.3, 0.5, vBind.y);
    outgoingLight += vec3(0.05, 0.085, 0.17) * smoothstep(0.45, 0.9, 1.0 - abs(dot(n, look)));`, {});

const BONES = ['foot', 'low', 'mid', 'high', 'head', 'armR0', 'armR1', 'armL0', 'armL1'] as const;
type Bone = (typeof BONES)[number];
const ID = Object.fromEntries(BONES.map((b, i) => [b, i])) as Record<Bone, number>;
const PARENT: Record<Bone, Bone | null> = { foot: null, low: 'foot', mid: 'low', high: 'mid', head: 'high', armR0: 'high', armR1: 'armR0', armL0: 'high', armL1: 'armL0' };
const REST: Record<Bone, Vec> = {
  foot: [0, 0, 0], low: [0, 0.3, 0], mid: [0, 0.65, 0], high: [0, 1, 0], head: [0, 1.28, 0],
  armR0: [-0.3, 1.06, 0.05], armR1: [-0.5, 0.7, 0.1], armL0: [0.3, 1.06, 0.05], armL1: [0.5, 0.7, 0.1],
};
const COLUMN = ['foot', 'low', 'mid', 'high', 'head'] as const;

let skin: THREE.BufferGeometry | undefined;
function pour() {
  const t = new Tailor();
  const ink = '#0c0d13';
  const column = (y: number): Tie => {
    let i = 0;
    while (i < 3 && y > REST[COLUMN[i + 1]][1]) i++;
    const a = REST[COLUMN[i]][1];
    const k = smooth(0.25, 1, (y - a) / (REST[COLUMN[i + 1]][1] - a));
    return [[i, 1 - k], [i + 1, k]];
  };
  // A puddle that runs up into a neck and a heavy head.
  const outline = table([[0, 0.005, 0.86], [0.07, 0.045, 0.76], [0.17, 0.14, 0.5], [0.34, 0.45, 0.38], [0.52, 0.82, 0.35], [0.66, 1.06, 0.37], [0.8, 1.32, 0.35], [0.92, 1.53, 0.22], [1, 1.6, 0.001]]);
  t.sheet({
    rows: 26, cols: 40, closed: true, color: ink, tie: (_v, _u, p) => column(p[1]),
    point: (v, u) => {
      const [y, r] = outline(v);
      const a = -u * 6.283;
      const spill = 1 + smooth(0.2, 0, v) * (Math.sin(a * 5 + 1) * 0.13 + Math.sin(a * 8) * 0.07);
      const sag = 1 + Math.sin(a * 3 + v * 9) * 0.045;
      return [Math.sin(a) * r * spill * sag, y, Math.cos(a) * r * spill * sag];
    },
  });
  for (const s of [-1, 1]) {
    const [a, b]: [Bone, Bone] = s < 0 ? ['armR0', 'armR1'] : ['armL0', 'armL1'];
    t.sheet({
      rows: 14, cols: 9, closed: true, color: ink, tie: (v): Tie => { const k = smooth(0.4, 0.65, v); return [[ID[a], 1 - k], [ID[b], k]]; },
      point: tube([[0, s * 0.2, 1.08, 0, 0.13, 0.13], [0.3, s * 0.42, 0.92, 0.07, 0.085, 0.085], [0.6, s * 0.52, 0.64, 0.1, 0.06, 0.06], [0.85, s * 0.54, 0.42, 0.13, 0.1, 0.1], [0.96, s * 0.54, 0.32, 0.14, 0.06, 0.06], [1, s * 0.54, 0.29, 0.14, 0.002, 0.002]]),
    });
    // Two drops of bare paper to see with.
    t.solid(new THREE.SphereGeometry(0.058, 9, 7).scale(0.8, 1.25, 0.4).rotateZ(s * 0.3).rotateY(s * 0.4).translate(s * 0.13, 1.35, 0.315), '#dfe9f7', ID.head, () => 1.5);
  }
  return t.finish();
}

/** A blot of ink that rears up out of its own puddle. A droplet is the same, but smaller. */
export class Blot {
  readonly group = new THREE.Group();
  readonly material = wetMaterial();
  private readonly mesh: THREE.SkinnedMesh;
  private readonly bones = {} as Record<Bone, THREE.Bone>;
  private tall = 0.5;
  private wide = 1;
  private lean = 0;
  private swell = 1;
  private reach = 0;
  private age = 0;

  constructor(private readonly size: number) {
    skin ??= pour();
    this.mesh = new THREE.SkinnedMesh(skin, this.material);
    const list = BONES.map((name) => {
      const bone = (this.bones[name] = new THREE.Bone());
      const parent = PARENT[name];
      const from = parent ? REST[parent] : [0, 0, 0];
      bone.position.set(REST[name][0] - from[0], REST[name][1] - from[1], REST[name][2] - from[2]);
      (parent ? this.bones[parent] : this.mesh).add(bone);
      return bone;
    });
    this.mesh.updateMatrixWorld(true);
    this.mesh.bind(new THREE.Skeleton(list));
    this.mesh.castShadow = this.mesh.receiveShadow = true;
    this.mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.9, 0), 2);
    this.group.add(this.mesh);
  }

  act(e: Enemy, dt: number, time: number) {
    const name = e.attack?.name;
    const k = e.state === 'windup' ? clamp(e.t / e.windup, 0, 1) : e.state === 'recover' ? clamp(e.t / e.attack!.recover, 0, 1) : 0;
    const pace = clamp(Math.hypot(e.vx, e.vz) / 5, 0, 1);
    this.age += dt;
    // Low and flat until it has seen someone.
    let [tall, wide, lean, swell, reach, rate] = [e.alert ? 1 : 0.5, e.alert ? 1 : 1.15, 0.12 + pace * 0.4, 1, pace * 0.5, 9];
    let high = 0;
    if (e.state === 'windup' && name === 'leap') {
      const u = clamp((k - 0.45) / 0.55, 0, 1);
      if (u <= 0) [tall, wide, lean] = [0.42, 1.3, -0.1];
      else {
        high = Math.sin(u * Math.PI) * 2.3;
        [tall, wide, lean, reach, rate] = [lerp(1.45, 0.9, smooth(0.5, 1, u)), 0.72, lerp(-0.35, 0.6, u), 1, 20];
      }
    } else if (e.state === 'recover' && name === 'leap') {
      const up = smooth(0.2, 0.85, k);
      [tall, wide, lean, reach, rate] = [lerp(0.28, 1, up), lerp(1.75, 1, up), 0, 1 - up, 26];
    } else if (e.state === 'windup') {
      // The head fills, and leans back.
      [tall, lean, swell, reach] = [1.12, -0.55 * smooth(0, 0.6, k) + smooth(0.9, 1, k) * 0.6, 1 + smooth(0.1, 0.9, k) * 0.38 + Math.sin(time * 40) * 0.02 * k, 0.7];
    } else if (e.state === 'recover') {
      const go = 1 - smooth(0.25, 0.8, k);
      [tall, lean, swell, reach, rate] = [1 - go * 0.12, 0.8 * go, 1 - go * 0.2, -0.6 * go, 24];
    } else if (e.state === 'stagger') [tall, wide, lean, reach] = [0.68, 1.15, Math.sin(time * 15) * 0.5, Math.sin(time * 11)];
    else if (e.state === 'dead') [tall, wide, lean, rate] = [0.05, 1.7, 0, 7];
    this.tall = damp(this.tall, tall, rate, dt);
    this.wide = damp(this.wide, wide, rate, dt);
    this.lean = damp(this.lean, lean, rate, dt);
    this.swell = damp(this.swell, swell, 16, dt);
    this.reach = damp(this.reach, reach, rate, dt);

    const b = this.bones;
    const wave = (late: number) => Math.sin(time * 2.6 + e.id * 1.7 - late);
    COLUMN.forEach((bone, i) => {
      if (i) b[bone].rotation.set(this.lean * 0.36 + wave(i * 0.8) * 0.05, 0, Math.sin(time * 1.9 + e.id - i * 0.9) * 0.07);
    });
    b.head.scale.setScalar(this.swell);
    for (const [s, k2] of [['R', -1], ['L', 1]] as const) {
      b[`arm${s}0`].rotation.set(-this.reach * 0.7 + wave(k2) * 0.1, 0, k2 * (0.1 + Math.max(0, this.reach) * 0.55));
      b[`arm${s}1`].rotation.set(-this.reach * 0.4 + wave(k2 + 1) * 0.18, 0, k2 * wave(2) * 0.12);
    }
    const born = smooth(0, 0.4, this.age);
    const gone = e.state === 'dead' ? smooth(2.6, 1.1, e.t) : 1;
    const girth = this.size * this.wide * lerp(0.4, 1, born) * gone;
    this.group.scale.set(girth, Math.max(0.01, this.size * this.tall * born), girth);
    this.group.position.set(e.x, e.y + high * this.size, e.z);
    this.group.rotation.y = e.yaw;
  }

  dispose() {
    this.material.dispose();
    this.mesh.skeleton.dispose();
  }
}
