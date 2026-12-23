import * as THREE from 'three';
import { clamp, lerp, makeRng, smooth } from '../sim/math';
import { ART } from '../sim/tuning';
import type { World } from '../sim/world';
import { swordGeometry } from './figure';
import { GOLD, shared } from './ink';

/** The great moments: the ink double of a late dodge, and the sky full of swords. */

const COUNT = 48;
const rand = makeRng(5);

/** Eight trigrams round the turning yin and yang, as light on the ground. */
function baguaTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d')!;
  g.translate(256, 256);
  g.strokeStyle = g.fillStyle = '#fff';
  for (const [r, w] of [[248, 5], [236, 2], [150, 3], [92, 3]]) {
    g.lineWidth = w;
    g.beginPath();
    g.arc(0, 0, r, 0, 7);
    g.stroke();
  }
  // From the outside in, 1 is a whole line and 0 a broken one: the order of the Later Heaven.
  ['101', '000', '011', '111', '010', '100', '001', '110'].forEach((lines, i) => {
    g.save();
    g.rotate((i / 8) * Math.PI * 2);
    [...lines].forEach((l, k) => {
      const y = -222 + k * 22;
      if (l === '1') g.fillRect(-36, y, 72, 11);
      else {
        g.fillRect(-36, y, 30, 11);
        g.fillRect(6, y, 30, 11);
      }
    });
    g.restore();
  });
  g.beginPath();
  g.arc(0, 0, 84, Math.PI / 2, -Math.PI / 2);
  g.arc(0, -42, 42, -Math.PI / 2, Math.PI / 2);
  g.arc(0, 42, 42, -Math.PI / 2, Math.PI / 2, true);
  g.fill();
  g.beginPath();
  g.arc(0, -42, 12, 0, 7);
  g.fill();
  g.globalCompositeOperation = 'destination-out';
  g.beginPath();
  g.arc(0, 42, 12, 0, 7);
  g.fill();
  return new THREE.CanvasTexture(c);
}

/** One enemy or empty spot that a sword is meant for. */
interface Aim { x: number; y: number; z: number }

export class Spectacle {
  readonly group = new THREE.Group();
  /** 0..1, how dark the world goes under the great art. */
  dark = 0;
  private readonly double: { mesh: THREE.Mesh; mat: THREE.ShaderMaterial; left: number };
  private readonly swords: THREE.InstancedMesh;
  private readonly great: THREE.Mesh;
  private readonly circle: THREE.Mesh;
  private aims: Aim[] = [];
  private from = { x: 0, y: 0, z: 0 };
  private readonly m = new THREE.Matrix4();
  private readonly q = new THREE.Quaternion();
  private readonly roll = new THREE.Quaternion();
  private readonly at = new THREE.Vector3();
  private readonly size = new THREE.Vector3();
  private readonly way = new THREE.Vector3();
  private readonly turn = Array.from({ length: COUNT }, () => rand());
  private t = 99;

  constructor(private readonly w: World, private readonly body: () => THREE.SkinnedMesh) {
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: true, uniforms: { ...shared, uAge: { value: 0 } },
      vertexShader: /* glsl */ `
        varying vec3 vAt; varying float vRim; uniform float uAge;
        void main() {
          vAt = position; vec3 n = normalize(normal);
          vec3 p = position + n * (0.02 + uAge * 0.1);
          vec4 at = modelViewMatrix * vec4(p, 1.0);
          vRim = 1.0 - abs(dot(normalize(normalMatrix * n), normalize(-at.xyz)));
          gl_Position = projectionMatrix * at;
        }`,
      fragmentShader: /* glsl */ `
        varying vec3 vAt; varying float vRim; uniform sampler2D uNoise; uniform float uAge;
        void main() {
          float n = texture2D(uNoise, vAt.xy * 0.35 + vAt.z * 0.21).g * 0.65 + texture2D(uNoise, vAt.zy * 1.3).r * 0.35;
          if (n < uAge * 0.95 + 0.08) discard;
          gl_FragColor = vec4(mix(vec3(0.006, 0.006, 0.01), vec3(0.09, 0.09, 0.12), vRim), 0.93);
        }`,
    });
    this.double = { mesh: new THREE.Mesh(new THREE.BufferGeometry(), mat), mat, left: 0 };
    this.double.mesh.visible = false;
    this.double.mesh.frustumCulled = false;

    // Brighter than white, so that they shine through the dark and glow in the fine picture.
    const bright = new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(1.7, 1.25, 0.62) });
    this.swords = new THREE.InstancedMesh(swordGeometry(1.5, '#fff1c9'), bright, COUNT);
    this.swords.frustumCulled = false;
    this.swords.visible = false;
    this.great = new THREE.Mesh(swordGeometry(1.5, '#fff1c9'), bright);
    this.great.frustumCulled = false;
    this.great.visible = false;
    this.circle = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ map: baguaTexture(), color: GOLD, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 }),
    );
    this.circle.visible = false;
    this.circle.renderOrder = 3;
    this.group.add(this.double.mesh, this.swords, this.great, this.circle);
  }

  /** Leaves the player's shape behind as ink that runs. */
  leave(x: number, z: number) {
    const body = this.body();
    const src = body.geometry;
    const { double: d } = this;
    body.updateMatrixWorld(true);
    const n = src.attributes.position.count;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      body.getVertexPosition(i, this.at);
      this.at.applyMatrix4(body.matrixWorld);
      this.at.toArray(pos, i * 3);
    }
    const p = this.w.player;
    d.mesh.geometry.dispose();
    const g = new THREE.BufferGeometry();
    // Positions are kept near zero, so that the noise stays fine.
    for (let i = 0; i < n; i++) {
      pos[i * 3] -= p.x;
      pos[i * 3 + 1] -= p.y;
      pos[i * 3 + 2] -= p.z;
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setIndex(src.index);
    g.computeVertexNormals();
    d.mesh.geometry = g;
    d.mesh.position.set(x, p.y, z);
    d.mesh.visible = true;
    d.left = 1.5;
  }

  start() {
    const p = this.w.player;
    this.t = 0;
    this.from = { x: p.x, y: p.y, z: p.z };
    this.aims = [];
  }

  private aim() {
    const p = this.w.player;
    const foes = this.w.enemies.filter((e) => e.state !== 'dead' && Math.hypot(e.x - p.x, e.z - p.z) < ART.reach);
    this.aims = this.turn.map((r, i) => {
      const e = foes[i % Math.max(1, foes.length)];
      const a = r * 6.283;
      const away = e ? 0.4 + ((r * 7.7) % 1) * 2.6 : 3 + ((r * 7.7) % 1) * 9;
      const at = e ?? { x: p.x + Math.sin(p.yaw) * 7, y: p.y, z: p.z + Math.cos(p.yaw) * 7 };
      return { x: at.x + Math.sin(a) * away, y: at.y, z: at.z + Math.cos(a) * away };
    });
  }

  update(dt: number) {
    const { double: d } = this;
    if (d.left > 0) {
      d.left -= dt;
      d.mat.uniforms.uAge.value = smooth(1.25, 0, d.left);
      if (d.left <= 0) d.mesh.visible = false;
    }
    const p = this.w.player;
    const on = this.t < 4.2;
    this.dark += ((p.state === 'art' && p.t < ART.last ? 1 : 0) - this.dark) * Math.min(1, dt * (p.state === 'art' ? 4 : 7));
    if (this.dark < 0.003) this.dark = 0;
    this.swords.visible = this.great.visible = this.circle.visible = on;
    if (!on) return;
    // The clock of the move while it runs, and its own afterwards.
    this.t = p.state === 'art' ? p.t : Math.max(this.t, ART.time) + dt;
    const { t, from } = this;
    if (t > ART.from - 0.12 && !this.aims.length) this.aim();

    const c = this.circle;
    c.position.set(from.x, from.y + 0.12, from.z);
    c.rotation.y = t * 0.7;
    c.scale.setScalar(15 * smooth(0, 0.7, t) + 0.01);
    (c.material as THREE.MeshBasicMaterial).opacity = smooth(0, 0.4, t) * smooth(ART.time + 0.5, ART.last, t) * 0.95;

    for (let i = 0; i < COUNT; i++) {
      const ring = i % 3;
      const shown = smooth(0.25 + (i / COUNT) * 0.85, 0.55 + (i / COUNT) * 0.85, t);
      const angle = (i / COUNT) * Math.PI * 2 * 1 + ring * 0.13 + t * (ring === 1 ? -0.55 : 0.55);
      const r = 9.5 + ring * 2.4;
      const home = this.at.set(from.x + Math.sin(angle) * r, from.y + 4.6 + ring * 2.3 + Math.sin(t * 2 + i) * 0.15, from.z + Math.cos(angle) * r);
      // Upright in the ring, points outward and up. Then over, and down.
      const tip = smooth(1.05, 1.45, t);
      this.way.set(Math.sin(angle) * (1 - tip), lerp(0.9, -1.4, tip), Math.cos(angle) * (1 - tip));
      const go = ART.from + (i % ART.waves) * ART.gap;
      const k = clamp((t - go + 0.1) / 0.13, 0, 1);
      if (this.aims.length && k > 0) {
        const a = this.aims[i];
        this.way.set(a.x - home.x, a.y - home.y, a.z - home.z).normalize();
        home.lerp(this.size.set(a.x, a.y + 0.75, a.z), k * k);
      }
      this.q.setFromUnitVectors(FORWARD, this.way.normalize()).multiply(this.roll.setFromAxisAngle(FORWARD, i * 1.3));
      const gone = smooth(ART.time + 1.5, ART.time + 0.5, t);
      this.m.compose(home, this.q, this.size.set(3, 3, 1.35).multiplyScalar(Math.max(0.001, shown * gone * 1.9)));
      this.swords.setMatrixAt(i, this.m);
    }
    this.swords.instanceMatrix.needsUpdate = true;

    // The last one is as tall as a tower.
    const mid = this.aims.length ? this.aims.reduce((s, a) => ({ x: s.x + a.x / COUNT, y: Math.min(s.y, a.y), z: s.z + a.z / COUNT }), { x: 0, y: 999, z: 0 }) : from;
    const drop = clamp((t - ART.last + 0.2) / 0.2, 0, 1);
    this.great.visible = t > ART.last - 0.75 && t < ART.time + 1.5;
    this.great.position.set(mid.x, mid.y + lerp(26, 6.5, drop * drop), mid.z);
    this.great.rotation.set(Math.PI / 2, 0, 0.6 + (1 - drop) * 0.5);
    this.great.scale.set(2.4, 2.4, 1).multiplyScalar(9 * smooth(ART.last - 0.75, ART.last - 0.3, t) * smooth(ART.time + 1.5, ART.time + 0.9, t) + 0.001);
  }

  /** Where the great sword stands. */
  get middle() {
    return this.great.position;
  }
}

const FORWARD = new THREE.Vector3(0, 0, 1);
