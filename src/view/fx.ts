import * as THREE from 'three';
import { PaintedBridges } from './painted';
import { clamp, makeRng, smooth } from '../sim/math';
import { COMBO } from '../sim/tuning';
import type { Shot, Strike } from '../sim/types';
import type { World } from '../sim/world';
import { swordGeometry } from './figure';
import { GOLD, INK, inkMaterial, PAPER, shared, VERMILION } from './ink';
import { glowTexture } from './marks';
import { FALL } from './scenery';
import { Spectacle } from './spectacle';
import { limb, paint } from './shapes';

const rand = makeRng(99);
const spread = (n: number) => (rand() - 0.5) * 2 * n;

interface Drop {
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  size: number; grow: number;
  life: number; max: number;
  fall: number; drag: number;
  turn: number; spin: number;
  color: THREE.Color; alpha: number;
  /** 0 ink blot, 1 soft mist, 2 leaf. */
  kind: number;
}

const MAX = 700;

/** Blots, mist and petals: one instanced quad each. */
class Drops {
  readonly mesh: THREE.Mesh;
  private readonly list: Drop[] = [];
  private readonly at = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4);
  private readonly tint = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4);
  private readonly extra = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4);
  private readonly way = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 3), 3);
  private readonly geometry = new THREE.InstancedBufferGeometry();

  constructor() {
    const quad = new THREE.PlaneGeometry(1, 1);
    this.geometry.index = quad.index;
    this.geometry.setAttribute('position', quad.attributes.position);
    this.geometry.setAttribute('uv', quad.attributes.uv);
    for (const a of [this.at, this.tint, this.extra, this.way]) a.setUsage(THREE.DynamicDrawUsage);
    this.geometry.setAttribute('at', this.at);
    this.geometry.setAttribute('tint', this.tint);
    this.geometry.setAttribute('extra', this.extra);
    this.geometry.setAttribute('way', this.way);
    this.mesh = new THREE.Mesh(this.geometry, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { ...shared },
      vertexShader: /* glsl */ `
        attribute vec4 at, tint, extra; attribute vec3 way; varying vec2 vUv; varying vec4 vTint, vExtra;
        void main() {
          vUv = uv; vTint = tint; vExtra = extra;
          vec4 mv = viewMatrix * vec4(at.xyz, 1.0);
          float c = cos(extra.x), s = sin(extra.x);
          vec2 p = position.xy * at.w;
          if (extra.y > 1.5) p.y *= 0.35 + 0.4 * abs(sin(extra.x * 2.3));
          if (extra.y < 0.5) {
            // Ink in flight is drawn out along its path, and rounds off as it slows.
            vec2 along = (viewMatrix * vec4(way, 0.0)).xy;
            float fast = length(along);
            float pull = smoothstep(0.6, 6.0, fast) * 1.9;
            vec2 d = normalize(mix(vec2(c, s), along / max(fast, 0.001), smoothstep(0.3, 1.2, fast)) + 0.0001);
            p *= vec2(1.0 + pull, 1.0 / (1.0 + pull * 0.55));
            c = d.x; s = d.y;
          }
          mv.xy += vec2(p.x * c - p.y * s, p.x * s + p.y * c);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        uniform sampler2D uNoise; uniform vec3 uMist; varying vec2 vUv; varying vec4 vTint, vExtra;
        void main() {
          vec2 p = vUv - 0.5;
          float r = length(p) * 2.0;
          vec2 q = p * 0.28 + vec2(vExtra.z, vExtra.z * 1.7);
          float n = texture2D(uNoise, q).g, n2 = texture2D(uNoise, q * 2.7).r;
          float a;
          vec3 color = vTint.rgb;
          if (vExtra.y < 0.5) {
            // A wet heart, a thin wash that runs out from it, and a grain that breaks up as it dries.
            float edge = r - 0.2 - n * 0.62 * (0.5 + n2 * 0.7) + (1.0 - vExtra.w) * 0.4;
            float heart = smoothstep(0.1, -0.22, edge), wash = smoothstep(0.42, 0.0, edge) * smoothstep(1.0, 0.75, r);
            a = max(heart * (0.72 + n2 * 0.28), wash * 0.34) * smoothstep(0.0, 0.2, vExtra.w);
          }
          else if (vExtra.y < 1.5) {
            a = smoothstep(1.0, 0.1, r) * (0.35 + n * 0.75);
            // Pale dust takes the light of the hour.
            color = mix(color, uMist, smoothstep(0.5, 0.9, color.g) * 0.75);
          }
          else a = smoothstep(1.0, 0.85, r);
          if (a < 0.02) discard;
          gl_FragColor = vec4(color, vTint.a * a);
        }`,
    }));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 5;
  }

  add(d: Partial<Drop> & { x: number; y: number; z: number }) {
    if (this.list.length >= MAX) this.list.shift();
    const life = d.life ?? 0.6;
    this.list.push({
      vx: 0, vy: 0, vz: 0, size: 0.3, grow: 0, life, max: life, fall: 0, drag: 2, turn: rand() * 6.28, spin: spread(2), color: INK, alpha: 0.85, kind: 0, ...d,
    });
  }

  update(dt: number) {
    let n = 0;
    for (let i = this.list.length - 1; i >= 0; i--) {
      const d = this.list[i];
      d.life -= dt;
      if (d.life <= 0) {
        this.list.splice(i, 1);
        continue;
      }
      const k = Math.exp(-d.drag * dt);
      d.vx *= k;
      d.vy = d.vy * k - d.fall * dt;
      d.vz *= k;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.z += d.vz * dt;
      d.size += d.grow * dt;
      d.turn += d.spin * dt;
      const fade = smooth(0, 0.35, d.life / d.max) * (d.kind === 1 ? smooth(1, 0.8, d.life / d.max) : 1);
      this.at.setXYZW(n, d.x, d.y, d.z, d.size);
      this.tint.setXYZW(n, d.color.r, d.color.g, d.color.b, d.alpha * (d.kind ? fade : 1));
      this.extra.setXYZW(n, d.turn, d.kind, (d.max * 13.7) % 1, d.life / d.max);
      this.way.setXYZ(n, d.vx, d.vy, d.vz);
      n++;
    }
    this.geometry.instanceCount = n;
    this.at.needsUpdate = this.tint.needsUpdate = this.extra.needsUpdate = this.way.needsUpdate = true;
  }
}

/** A sweep of the brush through the air. */
class Sweep {
  readonly mesh: THREE.Mesh;
  private readonly u = { ...shared, uAge: { value: 1 }, uColor: { value: new THREE.Color() }, uSeed: { value: 0 }, uTurn: { value: 1 } };
  private life = 0;
  private max = 1;

  constructor(geometry: THREE.BufferGeometry) {
    this.mesh = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: this.u,
      vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `
        varying vec2 vUv; uniform sampler2D uNoise; uniform float uAge, uSeed, uTurn; uniform vec3 uColor;
        void main() {
          float along = uTurn > 0.0 ? vUv.x : 1.0 - vUv.x;
          float head = smoothstep(0.0, 0.42, uAge) * 1.08;
          if (along > head) discard;
          float across = vUv.y;
          float bristle = texture2D(uNoise, vec2(along * 0.16 + uSeed, across * 0.85 + uSeed)).b * 0.55 + texture2D(uNoise, vec2(along * 0.5 + uSeed, across * 1.9)).g * 0.45;
          float dry = mix(0.25, 0.72, smoothstep(0.1, 1.0, 1.0 - along) * 0.5 + uAge * 0.75);
          float body = smoothstep(0.0, 0.16, across) * smoothstep(1.0, 0.72, across) * smoothstep(0.0, 0.1, along);
          float a = smoothstep(dry - 0.1, dry + 0.12, bristle + body * 0.28) * body;
          a *= 1.0 - smoothstep(0.62, 1.0, uAge);
          gl_FragColor = vec4(uColor, a * 0.92);
        }`,
    }));
    this.mesh.visible = false;
    this.mesh.renderOrder = 6;
  }

  get busy() {
    return this.life > 0;
  }

  /** After `wait` seconds the stroke is drawn, in this many. */
  start(seconds: number, color: THREE.Color, turn = 1, wait = 0) {
    this.max = seconds;
    this.life = seconds + wait;
    this.u.uColor.value.copy(color);
    this.u.uSeed.value = rand();
    this.u.uTurn.value = turn;
    this.u.uAge.value = 0;
    this.mesh.visible = true;
  }

  update(dt: number) {
    if (this.life <= 0) return;
    this.life -= dt;
    this.u.uAge.value = Math.max(0, 1 - this.life / this.max);
    if (this.life <= 0) this.mesh.visible = false;
  }
}

/** A flat arc of the given angle, facing +z, with uv along and across the stroke. */
function arcGeometry(angle: number, inner: number, outer: number) {
  const n = 28;
  const pos: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= n; i++) {
    const v = i / n;
    const a = (v - 0.5) * angle;
    // Thin at the tips and full in the middle, like a crescent.
    const swell = Math.pow(Math.sin(v * Math.PI), 0.6);
    const r0 = outer - (outer - inner) * (0.12 + swell * 0.88);
    pos.push(Math.sin(a) * r0, 0, Math.cos(a) * r0, Math.sin(a) * outer, 0, Math.cos(a) * outer);
    uv.push(v, 0, v, 1);
    if (i < n) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  return g;
}

const COLS = 30;
const ROWS = 5;

/** A warning on the ground that fills with red ink until the blow lands. */
class Mark {
  readonly mesh: THREE.Mesh;
  strike: Strike | null = null;
  private readonly u = { ...shared, uFill: { value: 0 }, uLine: { value: 0 }, uHeavy: { value: 0 }, uShape: { value: 0 }, uPlayerAt: { value: new THREE.Vector2() } };
  private readonly pos = new THREE.Float32BufferAttribute(new Float32Array((COLS + 1) * (ROWS + 1) * 3), 3);

  constructor() {
    const g = new THREE.BufferGeometry();
    const uv: number[] = [];
    const index: number[] = [];
    for (let i = 0; i <= COLS; i++) {
      for (let j = 0; j <= ROWS; j++) {
        uv.push(i / COLS, j / ROWS);
        const a = i * (ROWS + 1) + j;
        if (i < COLS && j < ROWS) index.push(a, a + 1, a + ROWS + 1, a + 1, a + ROWS + 2, a + ROWS + 1);
      }
    }
    g.setAttribute('position', this.pos);
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(index);
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: this.u, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8,
      vertexShader: `varying vec2 vUv; varying vec3 vWorld; void main() { vUv = uv; vWorld = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `
        varying vec2 vUv; varying vec3 vWorld; uniform sampler2D uNoise; uniform float uFill, uHeavy, uShape;
        void main() {
          float n = texture2D(uNoise, vWorld.xz * 0.16).g, f = texture2D(uNoise, vWorld.xz * 0.5).r;
          float out_ = uShape > 1.5 ? vUv.x : vUv.y;
          float side = uShape > 1.5 ? min(vUv.y, 1.0 - vUv.y) * 2.0 : uShape > 0.5 ? 1.0 : min(vUv.x, 1.0 - vUv.x) * 7.0;
          float rim = max(smoothstep(0.90, 0.955, out_ + (n - 0.5) * 0.05), smoothstep(0.24, 0.1, side + (n - 0.5) * 0.12));
          float fill = smoothstep(0.03, -0.05, out_ - uFill * 1.02 + (n - 0.5) * 0.16);
          vec3 color = mix(vec3(0.62, 0.05, 0.02), vec3(0.09, 0.01, 0.03), uHeavy * 0.8);
          float a = max(rim * (0.5 + 0.4 * uFill), fill * (0.34 + 0.42 * f) );
          a *= smoothstep(0.0, 0.12, uFill);
          gl_FragColor = vec4(color, clamp(a, 0.0, 0.85));
        }`,
    }));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 3;
    this.mesh.visible = false;
  }

  set(s: Strike, w: World, place: boolean) {
    this.strike = s;
    this.mesh.visible = true;
    this.u.uFill.value = clamp(s.t / s.warn, 0, 1);
    this.u.uHeavy.value = s.heavy ? 1 : 0;
    this.u.uShape.value = s.shape === 'line' ? 2 : s.shape === 'circle' ? 1 : 0;
    if (!place) return;
    const p = this.pos;
    const sin = Math.sin(s.yaw);
    const cos = Math.cos(s.yaw);
    let k = 0;
    for (let i = 0; i <= COLS; i++) {
      for (let j = 0; j <= ROWS; j++) {
        const u = i / COLS;
        const v = j / ROWS;
        let x: number;
        let z: number;
        if (s.shape === 'line') {
          const side = (v - 0.5) * s.spread;
          x = s.x + sin * u * s.size + cos * side;
          z = s.z + cos * u * s.size - sin * side;
        } else {
          const a = s.shape === 'circle' ? u * Math.PI * 2 : s.yaw + (u - 0.5) * s.spread;
          x = s.x + Math.sin(a) * v * s.size;
          z = s.z + Math.cos(a) * v * s.size;
        }
        const ground = Math.max(0, w.floor(x, z, s.y + 1));
        p.setXYZ(k++, x, Math.abs(ground - s.y) > 3 ? s.y : ground + 0.07, z);
      }
    }
    p.needsUpdate = true;
  }

  clear() {
    this.strike = null;
    this.mesh.visible = false;
  }
}

class Bolt {
  readonly mesh = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: '#fff6e2', side: THREE.DoubleSide, transparent: true, depthWrite: false }));
  life = 0;
  start(x: number, y: number, z: number, eye: THREE.Vector3) {
    const pos: number[] = [];
    const side = new THREE.Vector3(z - eye.z, 0, -(x - eye.x)).normalize();
    const strand = (sx: number, sy: number, sz: number, len: number, width: number, drift: number) => {
      let px = sx;
      let pz = sz;
      let py = sy;
      const steps = Math.ceil(len / 2.4);
      for (let i = 0; i < steps; i++) {
        const nx = px + spread(1.25) + drift;
        const nz = pz + spread(1.25);
        const ny = py + len / steps;
        const w0 = width * (1 - (i / steps) * 0.3);
        pos.push(px - side.x * w0, py, pz - side.z * w0, px + side.x * w0, py, pz + side.z * w0, nx, ny, nz);
        pos.push(nx - side.x * w0, ny, nz - side.z * w0, nx + side.x * w0, ny, nz + side.z * w0, px, py, pz);
        if (width > 0.1 && rand() < 0.28) strand(px, py, pz, 7 + rand() * 6, width * 0.4, spread(1.4));
        [px, py, pz] = [nx, ny, nz];
      }
    };
    strand(x, y, z, 48, 0.24, 0);
    this.mesh.geometry.dispose();
    this.mesh.geometry = new THREE.BufferGeometry();
    this.mesh.geometry.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    this.mesh.frustumCulled = false;
    this.mesh.visible = true;
    this.life = 0.26;
  }
  update(dt: number) {
    if (this.life <= 0) return;
    this.life -= dt;
    this.mesh.visible = this.life > 0 && !(this.life > 0.12 && this.life < 0.16);
    (this.mesh.material as THREE.MeshBasicMaterial).opacity = clamp(this.life / 0.16, 0, 1);
  }
}

const SNOW = new THREE.Color('#c9d6ea');
const FROST = new THREE.Color('#a4c3cd');
const BRONZE = new THREE.Color('#b98a2f');
const SEAL = new THREE.Color('#c9341f');

/** Turns simulation events into ink. */
export class Effects {
  readonly group = new THREE.Group();
  readonly drops = new Drops();
  private readonly painted: PaintedBridges;
  readonly great: Spectacle;
  /** 1 when a Last Stroke has just cut the picture in two. */
  slash = 0;
  shake = 0;
  flash = 0;
  private readonly cuts: Sweep[] = [];
  private readonly thrusts: Sweep[] = [];
  private readonly rings: Sweep[] = [];
  private readonly foeCuts: Sweep[] = [];
  private readonly marks: Mark[] = [];
  private readonly bolts: Bolt[] = [];
  private readonly shots = new Map<number, THREE.Object3D>();
  private readonly models: Record<Shot['kind'], () => THREE.Object3D>;
  private leafWait = 0;

  constructor(private readonly w: World, body: () => THREE.SkinnedMesh) {
    this.painted = new PaintedBridges(w);
    this.great = new Spectacle(w, body);
    this.group.add(this.drops.mesh, this.painted.group, this.great.group);
    const pool = (list: Sweep[], n: number, g: THREE.BufferGeometry) => {
      for (let i = 0; i < n; i++) {
        const s = new Sweep(g);
        list.push(s);
        this.group.add(s.mesh);
      }
    };
    pool(this.cuts, 5, arcGeometry(3.3, 1.15, 2.9));
    // One long stroke straight ahead.
    pool(this.thrusts, 2, new THREE.PlaneGeometry(6, 0.55).rotateX(-Math.PI / 2).rotateY(-Math.PI / 2).translate(0, 0, 2.6));
    pool(this.foeCuts, 6, arcGeometry(1, 0.35, 1));
    pool(this.rings, 5, arcGeometry(6.28, 0.62, 1));
    for (let i = 0; i < 26; i++) {
      const m = new Mark();
      this.marks.push(m);
      this.group.add(m.mesh);
    }
    for (let i = 0; i < 6; i++) {
      const b = new Bolt();
      b.mesh.visible = false;
      this.bolts.push(b);
      this.group.add(b.mesh);
    }
    const arrow = paint(limb({ x: 0, y: 0, z: -0.45 }, { x: 0, y: 0, z: 0.45 }, 0.018, 0.018, 4), '#2a2422');
    const solid = inkMaterial({ vertexColors: true });
    const sword = swordGeometry(1.5, '#f3e7c8');
    const bright = inkMaterial({ vertexColors: true, emissive: '#5a4520' });
    const crescent = arcGeometry(2.5, 0.75, 1.5);
    this.models = {
      arrow: () => new THREE.Mesh(arrow, solid),
      orb: () => {
        const g = new THREE.Group();
        g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.3, 2), new THREE.MeshBasicMaterial({ color: '#17212a' })));
        const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: '#8fc3d0', transparent: true, depthWrite: false }));
        s.scale.setScalar(1.7);
        g.add(s);
        return g;
      },
      crescent: () => new THREE.Mesh(crescent, new THREE.MeshBasicMaterial({ color: '#17161a', side: THREE.DoubleSide, transparent: true, opacity: 0.9, depthWrite: false })),
      sword: () => new THREE.Mesh(sword, bright),
    };
  }

  private free(list: Sweep[]) {
    return list.find((s) => !s.busy) ?? list[0];
  }

  /** Seconds until the next footprint on a wall. */
  private step = 0;

  splat(x: number, y: number, z: number, n: number, color: THREE.Color, speed = 4, size = 0.32, push = 0) {
    const p = this.w.player;
    const far = Math.hypot(x - p.x, z - p.z) || 1;
    const [ax, az] = [((x - p.x) / far) * push, ((z - p.z) / far) * push];
    for (let i = 0; i < n; i++) {
      this.drops.add({ x, y, z, vx: ax + spread(speed), vy: spread(speed * 0.8) + speed * 0.35, vz: az + spread(speed), size: size * (0.4 + rand()), grow: 0.25, fall: 9, drag: 2.6, life: 0.35 + rand() * 0.4, color, alpha: 0.9 });
    }
  }

  mist(x: number, y: number, z: number, n: number, color = PAPER, size = 0.9, speed = 1.6) {
    for (let i = 0; i < n; i++) {
      this.drops.add({ x: x + spread(0.4), y: y + rand() * 0.2, z: z + spread(0.4), vx: spread(speed), vy: rand() * 0.6, vz: spread(speed), size: size * (0.5 + rand() * 0.6), grow: 1.3, life: 0.5 + rand() * 0.5, drag: 2.4, color, alpha: 0.42, kind: 1, spin: spread(0.6) });
    }
  }

  ring(x: number, y: number, z: number, radius: number, seconds: number, color: THREE.Color) {
    const s = this.free(this.rings);
    s.mesh.position.set(x, y + 0.15, z);
    s.mesh.rotation.set(0, rand() * 6.28, 0);
    s.mesh.scale.setScalar(radius);
    s.start(seconds, color);
  }

  handleEvents(eye: THREE.Vector3) {
    const w = this.w;
    const p = w.player;
    for (const e of w.events) {
      switch (e.type) {
        case 'swing': {
          if (e.combo === 4) {
            // A flat stroke and an upright one, along the blade, from where the thrust ends.
            const on = 1.7;
            this.thrusts.forEach((s, i) => {
              s.mesh.position.set(p.x + Math.sin(p.yaw) * on, p.y + 1.1, p.z + Math.cos(p.yaw) * on);
              s.mesh.rotation.set(0, p.yaw, (i * Math.PI) / 2, 'YXZ');
              s.start(0.42, INK, 1, COMBO[e.combo].hit - 0.05);
            });
            break;
          }
          if (e.combo === 3) {
            // Two half rings, one after the other, make the whole turn.
            for (const half of [0, 1]) {
              const s = this.free(this.cuts);
              s.mesh.position.set(p.x + Math.sin(p.yaw), p.y + 1.35, p.z + Math.cos(p.yaw));
              s.mesh.rotation.set(0.06, p.yaw + Math.PI * half + 0.4, half ? 0.12 : -0.12, 'YXZ');
              s.mesh.scale.setScalar(1.15);
              s.start(0.4, INK, 1, 0.12 + half * 0.09);
            }
            break;
          }
          const s = this.free(this.cuts);
          const tilt = [[-0.42, 0.12], [-0.3, -0.1], [0.05, 0]][e.combo];
          s.mesh.position.set(p.x, p.y + [1.15, 1.2, 1][e.combo], p.z);
          s.mesh.rotation.set(tilt[1], p.yaw, tilt[0], 'YXZ');
          s.mesh.scale.setScalar(e.combo === 2 ? 1.22 : 1);
          // The brush follows the hand: right to left, back again, then round.
          s.start(e.combo === 2 ? 0.52 : 0.36, INK, e.combo === 1 ? -1 : 1);
          break;
        }
        case 'hit': {
          this.splat(e.x, e.y, e.z, e.killed ? 26 : e.heavy ? 14 : 8, INK, e.killed ? 5 : 3.6, e.killed ? 0.5 : 0.36, e.killed ? 5 : 3.4);
          this.splat(e.x, e.y, e.z, e.heavy ? 6 : 3, VERMILION, 3, 0.26, 4);
          if (e.killed) this.mist(e.x, e.y - 0.4, e.z, 7, INK, 1.4, 2);
          this.shake = Math.max(this.shake, e.killed ? 0.32 : e.heavy ? 0.26 : 0.1);
          break;
        }
        case 'shadow':
          this.great.leave(e.x, e.z);
          this.ring(e.x, e.y + 0.9, e.z, 2.6, 0.5, INK);
          this.mist(e.x, e.y + 0.6, e.z, 8, INK, 0.9, 1.6);
          break;
        case 'flash': {
          const [dx, dz] = [e.toX - e.x, e.toZ - e.z];
          const n = Math.round(Math.hypot(dx, dz) * 5);
          for (let i = 0; i < n; i++) {
            const k = i / n;
            this.drops.add({ x: e.x + dx * k + spread(0.12), y: e.y + 1.05 + spread(0.3), z: e.z + dz * k + spread(0.12), vx: dx * 0.25, vz: dz * 0.25, size: 0.16 + rand() * 0.4, life: 0.25 + k * 0.35, color: i % 4 ? INK : VERMILION, alpha: 0.9, drag: 1.5 });
          }
          const s = this.free(this.cuts);
          s.mesh.position.set(e.toX - Math.sin(p.yaw), e.y + 1.1, e.toZ - Math.cos(p.yaw));
          s.mesh.rotation.set(0.1, p.yaw + Math.PI, -0.5, 'YXZ');
          s.mesh.scale.setScalar(1.5);
          s.start(0.45, INK, 1, 0.1);
          break;
        }
        case 'rise': {
          const s = this.free(this.cuts);
          s.mesh.position.set(p.x + Math.sin(p.yaw) * 0.3, p.y + 1.9, p.z + Math.cos(p.yaw) * 0.3);
          // Upright: the brush goes from the ground to the sky.
          s.mesh.rotation.set(0, p.yaw, Math.PI / 2, 'YXZ');
          s.mesh.scale.setScalar(1.35);
          s.start(0.5, INK, 1, 0.08);
          this.ring(p.x, p.y, p.z, 2.6, 0.4, INK);
          this.mist(p.x, p.y, p.z, 8, PAPER, 0.9, 2.4);
          break;
        }
        case 'air': {
          const s = this.free(this.cuts);
          s.mesh.position.set(p.x, p.y + 1.1, p.z);
          s.mesh.rotation.set([0.5, -0.4, 0.2][e.combo], p.yaw, [0.9, -0.8, 0][e.combo], 'YXZ');
          s.mesh.scale.setScalar(e.combo === 2 ? 1.4 : 1.15);
          s.start(0.34, INK, e.combo === 1 ? -1 : 1, 0.04);
          break;
        }
        case 'tread': this.ring(p.x, p.y, p.z, 1.7, 0.4, PAPER); this.mist(p.x, p.y, p.z, 8, PAPER, 0.7, 2.2); this.shake = Math.max(this.shake, 0.14); break;
        case 'finished':
          this.slash = 1;
          this.shake = Math.max(this.shake, 0.55);
          this.splat(e.x, e.y, e.z, 30, INK, 9, 0.6);
          this.splat(e.x, e.y, e.z, 18, VERMILION, 7, 0.36);
          for (let i = 0; i < 26; i++) this.drops.add({ x: e.x + spread(1.2), y: e.y + rand() * 1.6, z: e.z + spread(1.2), vx: spread(3), vy: 1 + rand() * 3, vz: spread(3), size: 0.17, life: 1.6, fall: 1.4, color: VERMILION, drag: 1.4, kind: 2 });
          break;
        case 'intentFull':
          this.ring(p.x, p.y, p.z, 2.2, 0.7, GOLD);
          for (let i = 0; i < 24; i++) this.drops.add({ x: p.x + Math.sin(i) * 0.8, y: p.y + rand() * 0.4, z: p.z + Math.cos(i) * 0.8, vy: 2 + rand() * 2.5, size: 0.14, life: 1, color: GOLD, drag: 1 });
          break;
        case 'art': this.great.start(); this.ring(p.x, p.y, p.z, 7, 0.9, GOLD); this.mist(p.x, p.y, p.z, 14, INK, 1.4, 5); break;
        case 'artWave': this.shake = Math.max(this.shake, 0.3); this.flash = Math.max(this.flash, 0.08); break;
        case 'artEnd': {
          const m = this.great.middle;
          const y = p.y;
          this.flash = 0.7;
          this.shake = 1;
          for (let i = 0; i < 4; i++) this.ring(m.x, y + i * 0.25, m.z, 6 + i * 5, 0.7 + i * 0.2, i % 2 ? GOLD : INK);
          this.mist(m.x, y, m.z, 26, PAPER, 3, 12);
          this.splat(m.x, y + 0.5, m.z, 50, INK, 13, 0.8);
          for (let i = 0; i < 50; i++) this.drops.add({ x: m.x + spread(3), y: y + rand() * 5, z: m.z + spread(3), vx: spread(8), vy: 3 + rand() * 9, vz: spread(8), size: 0.2, life: 1.8, fall: 3, color: rand() < 0.7 ? GOLD : VERMILION, drag: 1 });
          break;
        }
        case 'launch': this.mist(p.x, p.y, p.z, 9, SNOW, 0.6, 3 + e.speed * 0.08); break;
        case 'stem':
        case 'fling': {
          const s = w.bamboo[e.stem];
          for (let i = 0; i < (e.type === 'fling' ? 16 : 7); i++) this.drops.add({ x: s.x + spread(1.6), y: s.y + 5 + rand() * 4 * s.scale, z: s.z + spread(1.6), vx: spread(2), vy: -0.6 - rand(), vz: spread(2), size: 0.16, life: 1.8, alpha: 0.8, drag: 1.4 });
          if (e.type === 'fling') this.mist(p.x, p.y, p.z, 6, PAPER, 0.8, 1.2);
          break;
        }
        case 'pass': {
          const foe = w.enemies.find((x) => x.id === e.enemy);
          if (foe) this.mist(foe.x, foe.y + 1.1, foe.z, 4, PAPER, 0.6, 1.2);
          break;
        }
        case 'hurt':
          this.splat(p.x, p.y + 1.1, p.z, 10, VERMILION, 5, 0.34);
          this.shake = Math.max(this.shake, 0.5);
          break;
        case 'block': this.splat(p.x + Math.sin(p.yaw) * 0.6, p.y + 1.2, p.z + Math.cos(p.yaw) * 0.6, 6, INK, 3, 0.2); this.shake = Math.max(this.shake, 0.15); break;
        case 'deflect':
          this.splat(e.x, e.y, e.z, 16, GOLD, 8, 0.24);
          this.ring(e.x, e.y - 0.15, e.z, 1.7, 0.35, GOLD);
          this.shake = Math.max(this.shake, 0.3);
          this.flash = Math.max(this.flash, 0.16);
          break;
        case 'jump': this.mist(p.x, p.y, p.z, e.second ? 10 : 5); if (e.second) this.ring(p.x, p.y, p.z, 1.5, 0.4, PAPER); break;
        case 'land': this.mist(p.x, p.y, p.z, Math.min(12, Math.round(e.speed / 2)), PAPER, 1); if (e.speed > 22) this.shake = Math.max(this.shake, 0.2); break;
        case 'dodge': this.mist(p.x, p.y + 0.5, p.z, 6, INK, 0.8, 1); break;
        case 'splash':
          this.ring(e.x, 0, e.z, 0.95, 0.7, PAPER);
          for (let i = 0; i < 5; i++) this.drops.add({ x: e.x, y: 0.1, z: e.z, vx: spread(1.6), vy: 1.5 + rand() * 1.8, vz: spread(1.6), size: 0.13, fall: 9, life: 0.45, color: PAPER });
          break;
        case 'sink': this.ring(p.x, 0, p.z, 2, 1, PAPER); this.mist(p.x, 0.2, p.z, 10, PAPER, 1.2); break;
        case 'ripple':
          this.ring(e.x, e.y, e.z, 7.5, 0.6, INK);
          this.ring(e.x, e.y + 0.3, e.z, 5, 0.75, new THREE.Color('#4d7f8c'));
          this.mist(e.x, e.y, e.z, 16, PAPER, 1.8, 6);
          this.shake = Math.max(this.shake, 0.35);
          break;
        case 'frost':
          this.ring(e.x, e.y + 0.3, e.z, e.r + 0.6, 0.55, FROST);
          this.splat(e.x, e.y + 0.8, e.z, e.great ? 46 : 20, FROST, e.great ? 10 : 6, 0.7, 4);
          this.mist(e.x, e.y + 0.3, e.z, e.great ? 22 : 10, PAPER, 1.6, e.r);
          if (e.great) this.shake = Math.max(this.shake, 0.3);
          break;
        case 'frozen':
          this.ring(e.x, e.y + 0.2, e.z, 1.8, 0.4, FROST);
          this.splat(e.x, e.y + 1, e.z, 26, FROST, 4, 0.8, 6);
          this.mist(e.x, e.y + 0.6, e.z, 8, PAPER, 1.4, 1.5);
          break;
        case 'chime':
          for (let i = 0; i < e.notes; i++) this.ring(e.x, e.y + 0.35 + i * 0.25, e.z, 3 + i * 1.2, 0.4 + i * 0.09, i % 2 ? BRONZE : INK);
          this.splat(e.x, e.y + 1.1, e.z, e.notes * 7, BRONZE, 8, 0.5, 5);
          this.shake = Math.max(this.shake, 0.05 * e.notes);
          break;
        case 'yong':
          this.ring(e.x, e.y + 0.3, e.z, 8, 0.7, INK);
          this.ring(e.x, e.y + 0.5, e.z, 5.5, 0.85, SEAL);
          this.splat(e.x, e.y + 1, e.z, 60, INK, 11, 0.8, 6);
          this.shake = Math.max(this.shake, 0.4);
          break;
        case 'inkburst':
          this.ring(e.x, e.y + 0.4, e.z, 3.5, 0.45, INK);
          this.splat(e.x, e.y + 0.9, e.z, 34, INK, 8, 0.6, 5);
          this.mist(e.x, e.y + 0.5, e.z, 10, INK, 1.3, 3);
          this.shake = Math.max(this.shake, 0.25);
          break;
        case 'sweep': {
          this.ring(p.x, p.y + 0.9, p.z, 4.8, 0.45, INK);
          this.ring(p.x, p.y + 1, p.z, 3.4, 0.35, VERMILION);
          this.shake = Math.max(this.shake, 0.2);
          break;
        }
        case 'leaves':
          for (let i = 0; i < 46; i++) {
            const [a, v] = [e.yaw + spread(0.55), 6 + rand() * 12];
            this.drops.add({ x: e.x + spread(0.8), y: p.y + 0.3 + rand() * 1.6, z: e.z + spread(0.8), vx: Math.sin(a) * v, vy: rand() * 2.5, vz: Math.cos(a) * v, size: 0.16 + rand() * 0.12, life: 1.4, fall: 1.2, drag: 1.6, color: i % 3 ? new THREE.Color('#6d7a3f') : GOLD, kind: 2 });
          }
          this.mist(e.x, p.y + 0.5, e.z, 10, PAPER, 1.4, 5);
          break;
        case 'duel': case 'duelLost': case 'duelWon': {
          const at = w.masters.find((n) => n.id === e.id);
          if (at) this.mist(at.x, w.floor(at.x, at.z, p.y + 3) + 0.4, at.z, 12, PAPER, 1.3, 2.4);
          break;
        }
        case 'cast': if (e.technique === 3) this.mist(p.x, p.y + 1.5, p.z, 10, GOLD, 0.8, 2); break;
        case 'heal': for (let i = 0; i < 14; i++) this.drops.add({ x: p.x + spread(0.6), y: p.y + rand(), z: p.z + spread(0.6), vy: 1 + rand() * 1.6, size: 0.14, life: 0.9, color: new THREE.Color('#5fa562'), drag: 1 }); break;
        case 'herb': case 'lotus':
          for (let i = 0; i < (e.type === 'lotus' ? 26 : 10); i++) this.drops.add({ x: p.x + spread(0.8), y: p.y + rand() * 1.4, z: p.z + spread(0.8), vx: spread(1.4), vy: 1.4 + rand() * 2, vz: spread(1.4), size: 0.16, life: 1.1, color: e.type === 'lotus' ? GOLD : new THREE.Color('#5fa562'), drag: 1.4 });
          break;
        case 'strike': this.land(e.strike, eye); break;
        case 'stagger': { const at = w.enemies.find((x) => x.id === e.enemy); if (at) this.ring(at.x, at.y + 1, at.z, 1.8, 0.45, VERMILION); break; }
        case 'rankUp':
          if (e.step !== 'tier') {
            const level = e.step === 'level';
            this.ring(p.x, p.y + 0.2, p.z, level ? 4.5 : 2.4, level ? 0.8 : 0.5, level ? GOLD : INK);
            for (let i = 0; i < (level ? 26 : 9); i++) this.drops.add({ x: p.x + spread(0.7), y: p.y + rand() * 1.2, z: p.z + spread(0.7), vx: spread(1), vy: 2 + rand() * (level ? 4 : 2), vz: spread(1), size: 0.16, life: 1, color: rand() < 0.7 ? GOLD : VERMILION, drag: 1.4 });
            if (level) this.flash = Math.max(this.flash, 0.18);
            break;
          }
        // falls through
        case 'breakthrough':
          this.flash = 1;
          this.shake = 0.8;
          for (let i = 0; i < 4; i++) this.ring(p.x, p.y + i * 0.5, p.z, 5 + i * 4, 1.1 + i * 0.25, i % 2 ? GOLD : INK);
          for (let i = 0; i < 70; i++) this.drops.add({ x: p.x + spread(1), y: p.y + rand() * 2, z: p.z + spread(1), vx: spread(5), vy: 2 + rand() * 7, vz: spread(5), size: 0.22, life: 1.8, color: rand() < 0.5 ? GOLD : VERMILION, drag: 1.2 });
          break;
        case 'beacon':
          this.flash = 0.6;
          for (let i = 0; i < 5; i++) this.ring(e.x, e.y - 3.8 + i * 0.4, e.z, 6 + i * 7, 1 + i * 0.3, i % 2 ? INK : GOLD);
          for (let i = 0; i < 80; i++) this.drops.add({ x: e.x + spread(1), y: e.y, z: e.z + spread(1), vx: spread(4), vy: 5 + rand() * 12, vz: spread(4), size: 0.2, life: 2.4, color: rand() < 0.7 ? GOLD : VERMILION, drag: 0.9 });
          break;
        case 'echo': {
          this.mist(e.x, e.y + 1, e.z, 12, INK, 1.1, 1.4);
          this.ring(e.x, e.y + 0.6, e.z, 1.6, 0.4, GOLD);
          const n = Math.round(Math.hypot(e.toX - e.x, e.toY - e.y, e.toZ - e.z) * 1.4);
          for (let i = 0; i < n; i++) {
            const k = i / n;
            this.drops.add({ x: e.x + (e.toX - e.x) * k + spread(0.25), y: e.y + 1 + (e.toY - e.y - 1) * k + spread(0.25), z: e.z + (e.toZ - e.z) * k + spread(0.25), vy: 0.3, size: i % 3 ? 0.2 : 0.55, life: 0.4 + k * 0.7, color: i % 3 ? GOLD : INK, alpha: 0.85, drag: 1 });
          }
          break;
        }
        case 'echoed': this.ring(p.x, p.y, p.z, 2.4, 0.5, GOLD); this.splat(p.x, p.y + 0.8, p.z, 16, GOLD, 5, 0.22); this.flash = Math.max(this.flash, 0.1); break;
        case 'paint': this.splat(p.x + Math.sin(p.yaw), p.y + 0.4, p.z + Math.cos(p.yaw), 12, INK, 4, 0.4); break;
        case 'faded':
          for (let i = 0; i < 40; i++) {
            const k = rand();
            const b = e.bridge;
            this.drops.add({ x: b.ax + (b.bx - b.ax) * k + spread(1), y: b.ay + (b.by - b.ay) * k, z: b.az + (b.bz - b.az) * k + spread(1), size: 0.2 + rand() * 0.35, fall: 9, life: 0.9 + rand() * 0.5, color: INK, alpha: 0.9 });
          }
          break;
        case 'bossPhase': this.shake = 0.9; this.flash = 0.5; break;
        case 'bossDown':
          this.flash = 1;
          this.shake = 1;
          for (let i = 0; i < 120; i++) this.drops.add({ x: p.x + spread(12), y: p.y + rand() * 8, z: p.z + spread(12), vx: spread(3), vy: rand() * 3, vz: spread(3), size: 0.3, life: 3.4, color: rand() < 0.6 ? VERMILION : GOLD, drag: 0.6, kind: 2 });
          break;
      }
    }
  }

  private land(s: Strike, eye: THREE.Vector3) {
    if (s.kind === 'lightning') {
      const b = this.bolts.find((x) => x.life <= 0) ?? this.bolts[0];
      b.start(s.x, s.y, s.z, eye);
      this.flash = Math.max(this.flash, 0.3);
      this.shake = Math.max(this.shake, 0.24);
      this.splat(s.x, s.y + 0.2, s.z, 12, INK, 6, 0.4);
      this.ring(s.x, s.y, s.z, s.size, 0.4, INK);
      return;
    }
    if (s.shape === 'circle') {
      this.ring(s.x, s.y, s.z, s.size, 0.45, INK);
      this.splat(s.x, s.y + 0.2, s.z, 14, INK, 5 + s.size * 0.4, 0.5);
      this.mist(s.x, s.y, s.z, 9, PAPER, 1.5, 3);
      this.shake = Math.max(this.shake, 0.12 + s.size * 0.045);
    } else if (s.shape === 'arc') {
      const c = this.free(this.foeCuts);
      c.mesh.position.set(s.x, s.y + 1.1, s.z);
      c.mesh.rotation.set(0.05, s.yaw, 0.15, 'YXZ');
      // The arc geometry spans one radian, so stretch it sideways to match.
      c.mesh.scale.set(s.size * Math.min(2.2, s.spread), 1, s.size);
      c.start(0.34, s.kind === 'brush' ? INK : new THREE.Color('#4a2a25'));
    } else {
      const n = Math.round(s.size * 1.6);
      for (let i = 0; i < n; i++) {
        const d = (i / n) * s.size;
        this.drops.add({ x: s.x + Math.sin(s.yaw) * d + spread(0.4), y: s.y + 0.4 + rand() * 0.6, z: s.z + Math.cos(s.yaw) * d + spread(0.4), vx: spread(1.5), vy: rand() * 2.4, vz: spread(1.5), size: s.spread * 0.42, grow: 0.5, life: 0.4 + rand() * 0.3, fall: 4 });
      }
    }
  }

  /** Petals and leaves that drift past wherever the player is. */
  private ambient(dt: number) {
    const p = this.w.player;
    this.leafWait -= dt;
    if (this.leafWait > 0) return;
    const winter = this.w.region.id === 'inkstone';
    const gale = this.w.windy ? 5 : 0;
    this.leafWait = winter ? (gale ? 0.03 : 0.12) : 0.22;
    if (FALL && this.w.region.id === 'valley' && Math.hypot(p.x - FALL.x, p.z - FALL.z) < 130) {
      // Spray where the waterfall strikes the lake.
      for (let i = 0; i < 2; i++) this.drops.add({ x: FALL.x - 1 + spread(1.5), y: 0.6, z: FALL.z + spread(FALL.width * 0.6), vx: -1 - rand(), vy: 1 + rand() * 1.6, vz: spread(1.4), size: 3 + rand() * 2, grow: 1.4, life: 1.8, color: PAPER, alpha: 0.5, kind: 1, drag: 0.8, spin: spread(0.4) });
    }
    const deep = this.w.forest(p.x, p.z);
    const color = this.w.tribulation ? INK : winter || p.y > 100 ? PAPER : deep > 0.4 ? new THREE.Color('#7f9468') : new THREE.Color('#dd9a90');
    this.drops.add({ x: p.x + spread(16) - gale * 1.5, y: p.y + 3 + rand() * 7, z: p.z + spread(16), vx: 1.2 + rand() + gale, vy: -0.6, vz: 0.8, size: (winter ? 0.09 : 0.16) + rand() * 0.08, life: 5.5, fall: winter ? 0.5 : 0.22, drag: 0.25, color, alpha: 0.85, kind: 2, spin: 1 + rand() * 2 });
    if (this.w.canBreakThrough && !this.w.tribulation) this.drops.add({ x: p.x + spread(0.6), y: p.y + rand() * 1.5, z: p.z + spread(0.6), vy: 1.2, size: 0.14, life: 1.1, color: GOLD, drag: 0.5 });
  }

  update(dt: number) {
    const p = this.w.player;
    this.ambient(dt);
    if (p.state === 'fly' && Math.hypot(p.vx, p.vz) > 14) this.drops.add({ x: p.x + spread(0.5), y: p.y, z: p.z + spread(0.5), size: 0.8, grow: 1.6, life: 0.7, color: PAPER, alpha: 0.4, kind: 1 });
    const speed = Math.hypot(p.vx, p.vz);
    if (p.state === 'ride' && p.grounded && speed > 5) {
      // Snow or water thrown up to both sides of the blade.
      const n = clamp(speed / 14, 0.4, 2.4);
      for (let i = 0; i < 2; i++) if (rand() < n / 2) {
        const side = i ? 1 : -1;
        const [ax, az] = [Math.cos(p.yaw) * side, -Math.sin(p.yaw) * side];
        this.drops.add({ x: p.x + ax * 0.3 - (p.vx / speed) * 0.9, y: p.y + 0.12, z: p.z + az * 0.3 - (p.vz / speed) * 0.9, vx: ax * (1.5 + rand() * 2.5) + p.vx * 0.25, vy: 1 + rand() * speed * 0.09, vz: az * (1.5 + rand() * 2.5) + p.vz * 0.25, size: 0.16 + rand() * 0.22, grow: 1.1, life: 0.35 + rand() * 0.35, fall: 6, drag: 1.4, color: SNOW, alpha: 0.5, kind: 1, spin: spread(0.6) });
      }
    }
    if (p.state === 'wall') {
      // Each step leaves a wet mark on the wall and a little dust.
      this.step -= dt;
      if (this.step <= 0) {
        this.step = 0.11;
        const [x, y, z] = [p.x - p.wallX * 0.55, p.y + 0.35, p.z - p.wallZ * 0.55];
        this.drops.add({ x, y, z, size: 0.42, life: 1.4, alpha: 0.75, drag: 9, spin: 0 });
        this.mist(x, y, z, 2, PAPER, 0.4, 0.9);
      }
    }
    if (p.state === 'plunge') this.drops.add({ x: p.x + spread(0.3), y: p.y + 1.5, z: p.z + spread(0.3), size: 0.5, life: 0.35, alpha: 0.7 });
    if (p.sprinting && p.grounded && !p.onWater && rand() < dt * 9) this.mist(p.x, p.y, p.z, 1, PAPER, 0.7, 0.5);
    if (p.swift > 0.5 && p.sprinting) {
      // The wind it makes: long dry strokes that stay behind, and dust from under the feet.
      if (rand() < dt * 26 * p.swift) {
        const [a, r] = [rand() * 6.283, 0.7 + rand() * 1.3];
        const [sx, sz] = [Math.cos(p.yaw), -Math.sin(p.yaw)];
        this.drops.add({ x: p.x + sx * Math.cos(a) * r + p.vx * 0.12, y: p.y + 1.1 + Math.sin(a) * r * 0.8, z: p.z + sz * Math.cos(a) * r + p.vz * 0.12, vx: -p.vx * 0.55, vz: -p.vz * 0.55, size: 0.36, life: 0.42, alpha: 0.6, drag: 1 });
      }
      if (p.grounded && rand() < dt * 14) this.mist(p.x, p.y + 0.1, p.z, 1, PAPER, 0.8, 0.7);
    }
    this.painted.update();
    this.great.update(dt);
    if (p.state === 'rise' || p.state === 'air') this.drops.add({ x: p.x + spread(0.4), y: p.y + 0.5 + rand(), z: p.z + spread(0.4), size: 0.35, life: 0.4, alpha: 0.6 });
    this.slash = Math.max(0, this.slash - dt * 1.5);
    this.drops.update(dt);
    for (const s of [...this.cuts, ...this.thrusts, ...this.rings, ...this.foeCuts]) s.update(dt);
    for (const b of this.bolts) b.update(dt);
    this.shake = Math.max(0, this.shake - dt * 1.9);
    this.flash = Math.max(0, this.flash - dt * 2.4);

    const live = new Set(this.w.strikes);
    for (const m of this.marks) if (m.strike && !live.has(m.strike)) m.clear();
    for (const s of this.w.strikes) {
      const known = this.marks.find((m) => m.strike === s);
      const m = known ?? this.marks.find((x) => !x.strike);
      if (m) m.set(s, this.w, !known || (s.owner > 0 && s.t / s.warn < 0.7));
    }

    const flying = new Set<number>();
    for (const s of this.w.shots) {
      flying.add(s.id);
      let o = this.shots.get(s.id);
      if (!o) {
        o = this.models[s.kind]();
        if (s.kind === 'crescent' && !s.friendly) ((o as THREE.Mesh).material as THREE.MeshBasicMaterial).color.copy(VERMILION);
        this.shots.set(s.id, o);
        this.group.add(o);
      }
      o.position.set(s.x, s.y, s.z);
      const flat = Math.hypot(s.vx, s.vz);
      if (s.kind === 'crescent') {
        // One that rests turns where it stands.
        o.rotation.set(0, s.way === 'rest' ? s.life * 14 : Math.atan2(s.vx, s.vz), s.way === 'rest' ? 0 : 0.22, 'YXZ');
        o.scale.setScalar(s.way === 'rest' ? 0.8 : s.friendly ? (1.15 * s.radius) / 1.3 : 1.15);
        if (rand() < 0.6) this.drops.add({ x: s.x + spread(0.8), y: s.y, z: s.z + spread(0.8), size: 0.35, life: 0.3, alpha: 0.7 });
      } else o.rotation.set(-Math.atan2(s.vy, flat), Math.atan2(s.vx, s.vz), 0, 'YXZ');
      if (s.kind === 'orb' && rand() < 0.5) this.drops.add({ x: s.x, y: s.y, z: s.z, size: 0.4, life: 0.35, color: INK, alpha: 0.6 });
    }
    for (const [id, o] of this.shots) {
      if (flying.has(id)) continue;
      if (o.position.y < this.w.player.y + 2) this.splat(o.position.x, o.position.y, o.position.z, 5, INK, 3, 0.25);
      this.group.remove(o);
      this.shots.delete(id);
    }
  }
}
