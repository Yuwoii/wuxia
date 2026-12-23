import * as THREE from 'three';
import { clamp, dampAngle, dist2, lerp, makeRng, smooth } from '../sim/math';
import { ISLAND, LAKE } from '../sim/level';
import type { World } from '../sim/world';
import { inkMaterial, MIST_GLSL, shared } from './ink';
import { join, limb, paint } from './shapes';

/** Cranes over the lake and hens in the village. They matter to nobody but the player's eye. */

const WHITE = '#f3eee1';
const BLACK = '#26242a';
const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/** Flies towards +z with its wings along x. The shader beats the wings. */
function flyingCrane() {
  const parts = [
    paint(new THREE.SphereGeometry(0.2, 7, 5).scale(0.8, 0.75, 2.2), WHITE),
    paint(limb(v(0, 0.04, 0.35), v(0, 0.12, 1.15), 0.075, 0.04, 5), WHITE),
    paint(limb(v(0, 0.12, 1.1), v(0, 0.08, 1.45), 0.05, 0.008, 4), BLACK),
    paint(limb(v(0, 0.17, 1.02), v(0, 0.17, 1.14), 0.04, 0.03, 4), '#c9341f'),
    paint(limb(v(0.05, 0, -0.35), v(0.05, -0.05, -1.25), 0.025, 0.015, 3), BLACK),
    paint(limb(v(-0.05, 0, -0.35), v(-0.05, -0.05, -1.25), 0.025, 0.015, 3), BLACK),
  ];
  for (const s of [-1, 1]) {
    const g = new THREE.PlaneGeometry(1.5, 1, 5, 2).rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const out = p.getX(i) / 1.5 + 0.5;
      const back = p.getZ(i);
      p.setXYZ(i, s * (0.1 + out * 1.5), 0.08, lerp(0.22, 0.1, out) - (0.5 - back) * lerp(0.62, 0.34, out * out));
    }
    if (s < 0) for (let i = 0, ix = g.index!; i < ix.count; i += 3) {
      const a = ix.getX(i);
      ix.setX(i, ix.getX(i + 1));
      ix.setX(i + 1, a);
    }
    g.computeVertexNormals();
    parts.push(paint(g, WHITE, (x, _y, z) => (z < -0.12 - (1.6 - Math.abs(x)) * 0.16 ? 0.12 : 1)));
  }
  return join(parts);
}

function standingCrane() {
  const parts = [
    paint(new THREE.SphereGeometry(0.24, 8, 6).scale(0.75, 0.85, 1.7).rotateX(0.25).translate(0, 1.02, 0), WHITE),
    paint(new THREE.SphereGeometry(0.17, 7, 5).scale(0.95, 0.7, 1.5).rotateX(0.5).translate(0, 0.92, -0.36), BLACK),
    paint(limb(v(0, 1.12, 0.32), v(0, 1.45, 0.46), 0.085, 0.055, 5), WHITE),
    paint(limb(v(0, 1.45, 0.46), v(0, 1.78, 0.36), 0.055, 0.045, 5), BLACK),
    paint(new THREE.SphereGeometry(0.075, 6, 5).translate(0, 1.82, 0.39), WHITE),
    paint(new THREE.SphereGeometry(0.05, 5, 4).translate(0, 1.88, 0.38), '#c9341f'),
    paint(limb(v(0, 1.82, 0.44), v(0, 1.76, 0.74), 0.03, 0.006, 4), '#6b6a55'),
    paint(limb(v(0.07, 0.86, 0), v(0.07, 0, 0.02), 0.022, 0.018, 4), BLACK),
    paint(limb(v(-0.06, 0.86, 0), v(-0.03, 0.5, 0.2), 0.022, 0.018, 4), BLACK),
    paint(limb(v(-0.03, 0.5, 0.2), v(-0.03, 0.42, -0.08), 0.02, 0.014, 4), BLACK),
  ];
  return join(parts);
}

function hen() {
  return join([
    paint(new THREE.SphereGeometry(0.16, 7, 5).scale(0.8, 0.85, 1.15).translate(0, 0.24, 0), '#ffffff'),
    paint(limb(v(0, 0.3, 0.1), v(0, 0.45, 0.17), 0.08, 0.05, 5), '#ffffff'),
    paint(new THREE.SphereGeometry(0.055, 5, 4).translate(0, 0.47, 0.18), '#ffffff'),
    paint(new THREE.OctahedronGeometry(0.04).scale(0.4, 1, 1).translate(0, 0.54, 0.18), '#d02e1a'),
    paint(limb(v(0, 0.47, 0.22), v(0, 0.45, 0.29), 0.02, 0.004, 4), '#c9963a'),
    paint(new THREE.OctahedronGeometry(0.13).scale(0.35, 1, 0.7).rotateX(-0.6).translate(0, 0.36, -0.18), '#ffffff', () => 0.5),
    paint(limb(v(0.05, 0.12, 0), v(0.05, 0, 0.02), 0.014, 0.012, 3), '#c9963a'),
    paint(limb(v(-0.05, 0.12, 0), v(-0.05, 0, 0.02), 0.014, 0.012, 3), '#c9963a'),
  ]);
}

interface Crane {
  /** Set when it has a place to stand, and otherwise it always circles. */
  home?: { x: number; y: number; z: number; yaw: number };
  aloft: boolean;
  t: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  ring: number;
  turn: number;
  high: number;
  pace: number;
}

interface Hen {
  x: number;
  z: number;
  homeX: number;
  homeZ: number;
  toX: number;
  toZ: number;
  yaw: number;
  wait: number;
  speed: number;
}

export class Life {
  readonly group = new THREE.Group();
  private readonly cranes: Crane[] = [];
  private readonly hens: Hen[] = [];
  private readonly wings: THREE.InstancedMesh;
  private readonly waders: THREE.InstancedMesh;
  private readonly flock: THREE.InstancedMesh;
  private readonly rng = makeRng(61);
  private readonly o = new THREE.Object3D();
  private last = 0;

  constructor(private readonly w: World) {
    const { rng } = this;
    for (let i = 0; i < 7; i++) this.cranes.push({ aloft: true, t: 0, x: 0, y: 0, z: 0, yaw: 0, ring: 62 + (i % 4) * 7 + rng() * 4, turn: (i / 7) * 1.1 + (i > 4 ? 3 : 0), high: 34 + rng() * 12 + (i > 4 ? 16 : 0), pace: i > 4 ? -0.075 : 0.085 });
    // Waders look for the shallows round the island and the west shore.
    for (let i = 0; i < 400 && this.cranes.length < 15; i++) {
      const island = this.cranes.length < 10;
      const a = rng() * 6.283;
      const c = island ? ISLAND : LAKE;
      const r = island ? ISLAND.r + 2 + rng() * 14 : LAKE.r - 14 + rng() * 16;
      const x = c.x + Math.cos(a) * r;
      const z = c.z + Math.sin(a) * r;
      const y = w.terrain.height(x, z);
      if (y < -0.4 || y > 0.35 || w.blocked(x, z, 0.4, 2)) continue;
      this.cranes.push({ home: { x, y: Math.max(y, -0.35), z, yaw: rng() * 6.28 }, aloft: false, t: 0, x, y, z, yaw: 0, ring: 0, turn: 0, high: 0, pace: 0 });
    }
    const beat = new THREE.ShaderMaterial({
      vertexColors: true, side: THREE.DoubleSide, uniforms: { ...shared },
      vertexShader: /* glsl */ `
        varying vec3 vWorld, vColor; varying float vLight; uniform float uTime;
        void main() {
          float own = float(gl_InstanceID) * 1.7;
          // A few beats, then a glide.
          float effort = smoothstep(-0.35, 0.5, sin(uTime * 0.55 + own));
          float out1 = max(abs(position.x) - 0.1, 0.0);
          float beat = sin(uTime * 5.2 + own - out1 * 0.9) * mix(0.1, 0.62, effort) + 0.12;
          vec3 at = position;
          at.y += out1 * beat;
          at.x *= 1.0 - abs(beat) * 0.18;
          vec4 world = modelMatrix * instanceMatrix * vec4(at, 1.0);
          vWorld = world.xyz; vColor = color; 
          // Against the sky a bird is a dark stroke, and against the water a pale one.
          vLight = mix(0.2, 0.95, smoothstep(-6.0, 10.0, cameraPosition.y - vWorld.y + 4.0));
          gl_Position = projectionMatrix * viewMatrix * world;
        }`,
      fragmentShader: `varying vec3 vWorld, vColor; varying float vLight; ${MIST_GLSL} void main() { gl_FragColor = vec4(mix(vColor * vLight, mistOver(vColor * vLight, vWorld, cameraPosition), 0.55), 1.0); }`,
    });
    this.wings = new THREE.InstancedMesh(flyingCrane(), beat, this.cranes.length);
    this.waders = new THREE.InstancedMesh(standingCrane(), inkMaterial({ vertexColors: true, wash: 0.1 }), this.cranes.length);
    this.flock = new THREE.InstancedMesh(hen(), inkMaterial({ vertexColors: true, wash: 0.1 }), 7);
    const tint = new THREE.Color();
    for (const [i, [x, z]] of [[-12, 170], [-10.5, 172], [-13, 168], [27, 159], [29, 160.5], [-25, 160], [-26, 158]].entries()) {
      this.hens.push({ x, z, homeX: x, homeZ: z, toX: x, toZ: z, yaw: i, wait: i * 0.4, speed: 0 });
      this.flock.setColorAt(i, tint.set(['#a4532f', '#e8dcc2', '#6b4632'][i % 3]));
    }
    for (const m of [this.wings, this.waders, this.flock]) {
      m.frustumCulled = false;
      this.group.add(m);
    }
    this.waders.castShadow = this.flock.castShadow = true;
  }

  private put(m: THREE.InstancedMesh, i: number, x: number, y: number, z: number, yaw: number, pitch = 0, roll = 0, scale = 1) {
    this.o.position.set(x, y, z);
    this.o.rotation.set(pitch, yaw, roll, 'YXZ');
    this.o.scale.setScalar(scale);
    this.o.updateMatrix();
    m.setMatrixAt(i, this.o.matrix);
  }

  update(time: number) {
    const dt = clamp(time - this.last, 0, 0.1);
    this.last = time;
    const p = this.w.player;
    let up = 0;
    let down = 0;
    this.waders.visible = this.wings.visible = p.x > -60 || p.y > 30;
    if (this.wings.visible) for (const [i, c] of this.cranes.entries()) {
      if (!c.home) {
        const a = c.turn + time * c.pace;
        const s = Math.sign(c.pace);
        this.put(this.wings, up++, LAKE.x + Math.cos(a) * c.ring, c.high + Math.sin(a * 2 + i) * 3, LAKE.z + Math.sin(a) * c.ring * 0.85, s > 0 ? -a : Math.PI - a, 0, s * 0.16, 2);
        continue;
      }
      const d = dist2(p.x, p.z, c.home.x, c.home.z);
      if (!c.aloft) {
        if (d < 13 && p.y < 12) {
          c.aloft = true;
          c.t = -((i * 7) % 5) * 0.09;
          c.yaw = Math.atan2(c.home.x - p.x, c.home.z - p.z) + Math.sin(i * 5) * 0.5;
          Object.assign(c, { x: c.home.x, y: c.home.y + 1, z: c.home.z });
        }
        const dip = Math.pow(Math.max(0, Math.sin(time * 0.5 + i * 2.1)), 12);
        this.put(this.waders, down++, c.home.x, c.home.y, c.home.z, c.home.yaw + Math.sin(time * 0.13 + i) * 0.5, dip * 0.55, 0, 1.15);
        continue;
      }
      c.t += dt;
      const speed = smooth(0, 1.6, c.t) * 11;
      c.yaw += dt * 0.12 * (i % 2 ? 1 : -1) * smooth(3, 8, c.t);
      c.x += Math.sin(c.yaw) * speed * dt;
      c.z += Math.cos(c.yaw) * speed * dt;
      c.y += dt * (c.t < 9 ? 4.2 * smooth(0, 0.8, c.t) : 0);
      this.put(this.wings, up++, c.x, c.y, c.z, c.yaw, -0.28 * smooth(9, 6, c.t), 0, 1.35);
      if (c.t > 26 && d > 55) c.aloft = false;
    }
    this.wings.count = up;
    this.waders.count = down;
    this.wings.instanceMatrix.needsUpdate = this.waders.instanceMatrix.needsUpdate = true;

    this.flock.visible = dist2(p.x, p.z, 0, 165) < 75;
    if (!this.flock.visible) return;
    for (const [i, h] of this.hens.entries()) {
      const scare = dist2(p.x, p.z, h.x, h.z);
      h.wait -= dt;
      if (scare < 2.6 && p.y < 7) {
        const a = Math.atan2(h.x - p.x, h.z - p.z) + (this.rng() - 0.5);
        h.toX = h.x + Math.sin(a) * 3;
        h.toZ = h.z + Math.cos(a) * 3;
        h.speed = 4;
        h.wait = 1.4;
      } else if (h.wait < 0) {
        h.toX = h.homeX + (this.rng() - 0.5) * 5;
        h.toZ = h.homeZ + (this.rng() - 0.5) * 5;
        h.speed = 0.8;
        h.wait = 2 + this.rng() * 5;
      }
      const d = dist2(h.x, h.z, h.toX, h.toZ);
      const moving = d > 0.15;
      if (moving) {
        h.yaw = dampAngle(h.yaw, Math.atan2(h.toX - h.x, h.toZ - h.z), 9, dt);
        const nx = h.x + Math.sin(h.yaw) * h.speed * dt;
        const nz = h.z + Math.cos(h.yaw) * h.speed * dt;
        if (this.w.blocked(nx, nz, 4, 0.5)) h.toX = h.x, h.toZ = h.z;
        else {
          h.x = nx;
          h.z = nz;
        }
      }
      const peck = moving ? 0 : Math.max(0, Math.sin(time * 5 + i * 2)) * Math.max(0, Math.sin(time * 0.8 + i * 1.7)) * 0.7;
      this.put(this.flock, i, h.x, this.w.terrain.height(h.x, h.z) + (moving ? Math.abs(Math.sin(time * h.speed * 6 + i)) * 0.04 : 0), h.z, h.yaw, peck, 0, 1.15);
    }
    this.flock.instanceMatrix.needsUpdate = true;
  }
}
