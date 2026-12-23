import * as THREE from 'three';
import { lerp, makeRng, noise } from '../sim/math';
import { PAGODA, riverAt, TOWER } from '../sim/farbank';
import type { Deck } from '../sim/level';
import { deckHeight } from '../sim/terrain';
import type { World } from '../sim/world';
import { inkMaterial, MIST_GLSL, shared } from './ink';
import { box, join, limb, paint } from './shapes';

/** What only Lantern Gorge has: hanging bridges, the Unlit Tower, and lamps, on posts and on the river. */

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const LAMP = '#e0552c';

/** Colours above 1 stay bright in the dusk. */
export const lampGeometry = () => join([
  paint(new THREE.SphereGeometry(0.27, 9, 7).scale(1, 1.2, 1), LAMP, (_x, y) => 2.6 - Math.abs(y) * 3),
  paint(new THREE.CylinderGeometry(0.13, 0.13, 0.07, 8).translate(0, 0.32, 0), '#2a2422'),
  paint(new THREE.CylinderGeometry(0.12, 0.12, 0.06, 8).translate(0, -0.32, 0), '#2a2422'),
]);

function ropeBridge(d: Deck, lamps: THREE.Vector3[]) {
  const parts: THREE.BufferGeometry[] = [];
  const planks = Math.round(d.d / 0.55);
  const rail = (along: number) => 1.05 + 0.75 * Math.pow(Math.abs((2 * along) / d.d), 8);
  for (let i = 0; i < planks; i++) {
    const a = ((i + 0.5) / planks - 0.5) * d.d;
    const slope = (deckHeight(d, a + 0.2) - deckHeight(d, a - 0.2)) / 0.4;
    // A plank here and there has gone grey, or sits askew.
    const k = 0.75 + noise(i * 0.9, d.x) * 0.5;
    parts.push(paint(new THREE.BoxGeometry(d.w - 0.1, 0.09, 0.44).rotateX(-Math.atan(slope)).rotateY((noise(i * 1.7, d.z) - 0.5) * 0.09).translate(0, deckHeight(d, a) - 0.06, a), '#8a7558', () => k));
  }
  const posts = Math.max(6, Math.round(d.d / 3));
  for (const s of [-1, 1]) {
    const x = (s * d.w) / 2;
    for (let i = 0; i < posts; i++) {
      const a0 = (i / posts - 0.5) * d.d;
      const a1 = ((i + 1) / posts - 0.5) * d.d;
      parts.push(paint(limb(v(x, deckHeight(d, a0) + rail(a0), a0), v(x, deckHeight(d, a1) + rail(a1), a1), 0.04, 0.04, 4), '#5b4a3a'));
      parts.push(paint(limb(v(x, deckHeight(d, a0) - 0.08, a0), v(x, deckHeight(d, a1) - 0.08, a1), 0.05, 0.05, 4), '#4b3d31'));
      if (i) parts.push(paint(limb(v(x, deckHeight(d, a0) - 0.05, a0), v(x, deckHeight(d, a0) + rail(a0), a0), 0.022, 0.022, 3), '#6e5a46'));
    }
    for (const e of [-1, 1]) {
      const z = (e * d.d) / 2;
      parts.push(paint(limb(v(x, d.top - 1.5, z), v(x, d.top + 2.6, z), 0.16, 0.13, 7), '#7c3227'));
      parts.push(paint(box(0.42, 0.14, 0.42, x, d.top + 2.66, z), '#33363b'));
    }
  }
  const g = join(parts).rotateY(d.yaw).translate(d.x, 0, d.z);
  const put = (x: number, y: number, a: number) => lamps.push(v(x, y, a).applyAxisAngle(v(0, 1, 0), d.yaw).add(v(d.x, 0, d.z)));
  for (let i = 1; i < Math.round(d.d / 13); i++) {
    const a = (i / Math.round(d.d / 13) - 0.5) * d.d;
    const s = i % 2 ? 1 : -1;
    put((s * (d.w + 0.3)) / 2, deckHeight(d, a) + 0.55, a);
  }
  return g;
}

function quay(d: Deck) {
  const parts: THREE.BufferGeometry[] = [];
  const n = Math.round(d.d / 0.8);
  for (let i = 0; i < n; i++) parts.push(paint(box(d.w, 0.14, 0.72, 0, d.top - 0.08, ((i + 0.5) / n - 0.5) * d.d), '#8a7558', () => 0.8 + (i % 3) * 0.12));
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) parts.push(paint(box(0.2, 7, 0.2, (s * d.w) / 2, d.top - 3, (i / 3 - 0.5) * (d.d - 0.6)), '#5b4a3a'));
  return join(parts).rotateY(d.yaw).translate(d.x, 0, d.z);
}

/** Seven storeys on the last rock, and not one lamp in it. */
function tower() {
  const parts: THREE.BufferGeometry[] = [paint(new THREE.CylinderGeometry(9.5, 10.5, 1.2, 8).translate(0, 0.4, 0), '#7f7a72')];
  let y = 1;
  for (let i = 0; i < 7; i++) {
    const r = 6.6 - i * 0.62;
    const h = 4.4 - i * 0.22;
    parts.push(paint(new THREE.CylinderGeometry(r * 0.94, r, h, 8).translate(0, y + h / 2, 0), '#a59a86', (_x, py) => 0.72 + ((py - y) / h) * 0.2));
    for (let k = 0; k < 8; k++) {
      const a = ((k + 0.5) / 8) * Math.PI * 2;
      parts.push(paint(box(0.42, h, 0.42, 0, y + h / 2, r * 0.99).rotateY(a), '#5b2f26'));
      const door = (k / 8) * Math.PI * 2;
      parts.push(paint(box(r * 0.3, h * 0.5, 0.14, 0, y + h * 0.48, r * 0.9).rotateY(door), '#1c1b20'));
    }
    y += h;
    // The eaves flick up at the corners.
    const eave = new THREE.CylinderGeometry(r * 0.72, r + 2.1, 1.5, 8, 3).translate(0, y + 0.55, 0);
    const p = eave.attributes.position;
    for (let k = 0; k < p.count; k++) {
      const out = Math.hypot(p.getX(k), p.getZ(k));
      const a = (Math.atan2(p.getX(k), p.getZ(k)) / (Math.PI / 4)) % 1;
      const corner = Math.pow(Math.abs(Math.abs(a) - 0.5) * 2, 3);
      p.setY(k, p.getY(k) - Math.sin(((out - r * 0.72) / (r * 0.28 + 2.1)) * Math.PI) * 0.28 + (out > r + 1.6 ? corner * 0.5 : 0));
    }
    eave.computeVertexNormals();
    parts.push(paint(eave, '#454950'));
    y += 1.15;
  }
  parts.push(paint(limb(v(0, y, 0), v(0, y + 6, 0), 0.4, 0.06, 7), '#8a6a35'));
  for (let i = 0; i < 4; i++) parts.push(paint(new THREE.SphereGeometry(0.75 - i * 0.14, 8, 5).scale(1, 0.4, 1).translate(0, y + 1 + i * 1.1, 0), '#8a6a35'));
  return join(parts);
}

/** Soft points of light that fade with the mist. */
class Glows {
  readonly points: THREE.Points;
  private readonly at: THREE.BufferAttribute;
  constructor(count: number, size: number, color: [number, number, number]) {
    const g = new THREE.BufferGeometry();
    this.at = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
    g.setAttribute('position', this.at);
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { ...shared },
      vertexShader: /* glsl */ `
        uniform float uTime; varying float vFade;
        void main() {
          vec4 world = modelMatrix * vec4(position, 1.0);
          vec4 at = viewMatrix * world;
          float d = -at.z;
          vFade = exp(-d * 0.0075) * (0.86 + 0.14 * sin(uTime * 3.1 + world.x * 2.3 + world.z * 1.7));
          gl_Position = projectionMatrix * at;
          gl_PointSize = clamp(${size.toFixed(1)} * projectionMatrix[1][1] * 260.0 / d, 2.0, 420.0);
        }`,
      fragmentShader: `varying float vFade; void main() { float r = length(gl_PointCoord - 0.5) * 2.0; if (r > 1.0) discard; float k = 1.0 - r; gl_FragColor = vec4(vec3(${color.map((c) => c.toFixed(2)).join(',')}) * vFade * (k * k * 0.5 + pow(k, 7.0) * 0.8), 1.0); }`,
    }));
    this.points.frustumCulled = false;
    this.points.renderOrder = 3;
  }
  set(i: number, x: number, y: number, z: number) {
    this.at.setXYZ(i, x, y, z);
    this.at.needsUpdate = true;
  }
}

interface Boat {
  x: number;
  side: number;
  pace: number;
}

export class Gorge {
  readonly group = new THREE.Group();
  private readonly boats: Boat[] = [];
  private readonly afloat: THREE.InstancedMesh;
  private readonly shine: Glows;
  private readonly o = new THREE.Object3D();
  private readonly fires: { id: number; lit: THREE.Object3D; glow: number }[] = [];
  private last = 0;
  private readonly lights = new Glows(56, 3.2, [1, 0.6, 0.22]);
  private readonly windows = new THREE.Group();
  /** The dark that closes in on whoever fights at the tower. */
  private readonly night = { ...shared, uFloor: { value: 99 }, uThere: { value: 0 } };
  private readonly dark = new THREE.Mesh();

  /** `lamps` are the places where a lamp already hangs, on posts and houses. */
  constructor(private readonly w: World, lamps: THREE.Vector3[], detail: number) {
    const wood = inkMaterial({ vertexColors: true, wash: 0.26 });
    const hung: THREE.Vector3[] = [];
    for (const d of w.region.decks) {
      const mesh = new THREE.Mesh(d.kind === 'rope' ? ropeBridge(d, hung) : quay(d), wood);
      mesh.castShadow = mesh.receiveShadow = true;
      this.group.add(mesh);
    }
    // Lines of lamps over the street.
    const lines: THREE.BufferGeometry[] = [];
    for (const x of [-76, -62, -48, -34, -20, -6, 8]) {
      const z = riverAt(x);
      const a = v(x - 3, 8.6, z - 40);
      const b = v(x + 4, 6.2, z - 25.5);
      let before = a;
      for (let i = 1; i <= 10; i++) {
        const t = i / 10;
        const p = v(lerp(a.x, b.x, t), lerp(a.y, b.y, t) - Math.sin(t * Math.PI) * 1.1, lerp(a.z, b.z, t));
        lines.push(paint(limb(before, p, 0.018, 0.018, 3), '#2a2422'));
        if (i % 2 && i < 10) hung.push(p.clone().add(v(0, -0.42, 0)));
        before = p;
      }
      lines.push(paint(limb(v(b.x, 2.8, b.z), b, 0.08, 0.05, 5), '#5b4233'));
    }
    this.group.add(new THREE.Mesh(join(lines), wood));
    const bulbs = new THREE.InstancedMesh(lampGeometry(), inkMaterial({ vertexColors: true, wash: 0.05 }), hung.length);
    hung.forEach((p, i) => bulbs.setMatrixAt(i, this.o.matrix.makeTranslation(p.x, p.y, p.z)));
    bulbs.frustumCulled = false;
    this.group.add(bulbs);

    const all = [...lamps, ...hung];
    const glow = new Glows(all.length, 2.3, [1, 0.5, 0.16]);
    all.forEach((p, i) => glow.set(i, p.x, p.y, p.z));
    this.group.add(glow.points, this.pools(all));

    const t = new THREE.Mesh(tower(), wood);
    t.position.set(PAGODA.x, TOWER.top - 0.2, PAGODA.z);
    t.castShadow = t.receiveShadow = true;
    this.group.add(t);

    this.addBeacons(wood);
    this.group.add(this.dark, this.lights.points);
    this.lightTower();
    this.addPerches(wood);
    const rng = makeRng(71);
    const count = Math.round(lerp(46, 90, detail));
    for (let i = 0; i < count; i++) this.boats.push({ x: -250 + rng() * 500, side: (rng() - 0.5) * 26, pace: 0.55 + rng() * 0.45 });
    const paper = join([
      paint(new THREE.CylinderGeometry(0.2, 0.17, 0.34, 6).translate(0, 0.24, 0), '#ffb45e', (_x, y) => 2.4 - y * 2.2),
      paint(new THREE.CylinderGeometry(0.34, 0.26, 0.08, 8).translate(0, 0.03, 0), '#6e5642'),
    ]);
    this.afloat = new THREE.InstancedMesh(paper, inkMaterial({ vertexColors: true, wash: 0.05 }), count);
    this.afloat.frustumCulled = false;
    this.shine = new Glows(count, 1.7, [1, 0.56, 0.2]);
    this.group.add(this.afloat, this.shine.points);
  }

  /** Great stone lamps. Each one lit sends up a column of light and brings back a piece of sky. */
  private addBeacons(wood: THREE.Material) {
    const { region, litBeacons } = this.w;
    const stone: THREE.BufferGeometry[] = [
      paint(new THREE.CylinderGeometry(1.5, 1.8, 0.5, 8).translate(0, 0.2, 0), '#8a847a'),
      paint(new THREE.CylinderGeometry(0.42, 0.62, 2.3, 8).translate(0, 1.55, 0), '#9a9388'),
      paint(new THREE.CylinderGeometry(1.15, 0.5, 0.5, 8).translate(0, 2.9, 0), '#8a847a'),
      paint(new THREE.CylinderGeometry(0.12, 1.65, 0.85, 8).translate(0, 4.75, 0), '#4d5157'),
      paint(new THREE.SphereGeometry(0.22, 7, 5).translate(0, 5.25, 0), '#8a6a35'),
    ];
    for (let i = 0; i < 4; i++) stone.push(paint(box(0.18, 1.3, 0.18, 0.75, 3.75, 0).rotateY((i / 4) * 6.283 + 0.785), '#7c3227'));
    const body = join(stone);
    const flame = paint(new THREE.SphereGeometry(0.55, 9, 7).scale(1, 1.15, 1).translate(0, 3.7, 0), '#ffa84e', (_x, y) => 3 - (y - 3.1) * 0.9);
    const fire = inkMaterial({ vertexColors: true, wash: 0.05 });
    const beam = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { ...shared },
      vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `varying vec2 vUv; uniform sampler2D uNoise; uniform float uTime; void main() { float n = texture2D(uNoise, vec2(vUv.x * 2.0, vUv.y * 0.9 - uTime * 0.05)).g; gl_FragColor = vec4(vec3(1.0, 0.6, 0.25) * smoothstep(0.35, 0.8, n) * pow(1.0 - vUv.y, 1.4) * 0.3, 1.0); }`,
    });
    for (const b of region.beacons ?? []) {
      const y = this.w.beaconBase(b);
      const mesh = new THREE.Mesh(body, wood);
      mesh.castShadow = mesh.receiveShadow = true;
      const lit = new THREE.Group();
      const halo = new Glows(1, 7, [1, 0.5, 0.16]);
      halo.set(0, 0, 3.7, 0);
      lit.add(new THREE.Mesh(flame, fire), new THREE.Mesh(new THREE.CylinderGeometry(3.4, 0.7, 90, 16, 1, true).translate(0, 49, 0), beam), halo.points);
      const all = new THREE.Group();
      all.position.set(b.x, y, b.z);
      all.add(mesh, lit);
      this.group.add(all);
      this.fires.push({ id: b.id, lit, glow: litBeacons.has(b.id) ? 1 : 0 });
    }
  }

  /** Every window of the tower, for when somebody has lit it again. */
  private lightTower() {
    const parts: THREE.BufferGeometry[] = [];
    let y = 1;
    let n = 0;
    for (let i = 0; i < 7; i++) {
      const r = 6.6 - i * 0.62;
      const h = 4.4 - i * 0.22;
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        parts.push(paint(box(r * 0.28, h * 0.46, 0.1, 0, y + h * 0.48, r * 0.9 + 0.06).rotateY(a), '#ffa84e', (_x, py) => 2.4 - ((py - y) / h) * 0.9));
        this.lights.set(n++, PAGODA.x + Math.sin(a) * (r + 0.4), TOWER.top - 0.2 + y + h * 0.48, PAGODA.z + Math.cos(a) * (r + 0.4));
      }
      y += h + 1.15;
    }
    this.windows.add(new THREE.Mesh(join(parts), inkMaterial({ vertexColors: true, wash: 0.05 })));
    this.windows.position.set(PAGODA.x, TOWER.top - 0.2, PAGODA.z);
    this.group.add(this.windows);

    const { arena } = this.w.region;
    if (!arena) return;
    this.dark.geometry = new THREE.CircleGeometry(arena.r + 2, 64).rotateX(-Math.PI / 2);
    this.dark.material = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, uniforms: this.night,
      vertexShader: `varying vec2 vAt; void main() { vAt = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `
        varying vec2 vAt; uniform sampler2D uNoise; uniform float uTime, uFloor, uThere;
        void main() {
          float r = length(vAt);
          float n = texture2D(uNoise, vAt * 0.05 + uTime * 0.006).r - 0.5;
          float edge = r + n * 2.6 - uFloor;
          float night = smoothstep(0.0, 1.2, edge) * 0.93;
          float rim = smoothstep(1.3, 0.0, abs(edge + 0.3));
          vec3 color = mix(vec3(0.012, 0.011, 0.018), vec3(1.0, 0.42, 0.1), rim * 0.8);
          float a = max(night, rim * 0.7) * uThere * smoothstep(${(arena.r + 2).toFixed(1)}, ${(arena.r + 0.5).toFixed(1)}, r);
          if (a < 0.01) discard;
          gl_FragColor = vec4(color, a);
        }`,
    });
    this.dark.position.set(arena.x, arena.top + 0.05, arena.z);
    this.dark.renderOrder = 2;
  }

  /** Lamps on crooked posts at the edge of a rock, large enough to be seen from the next one. */
  private addPerches(wood: THREE.Material) {
    const list = this.w.region.lamps ?? [];
    const post = join([
      paint(limb(v(0, -5.6, 0), v(0.15, -1, 0), 0.16, 0.12, 6), '#5b2f26'),
      paint(limb(v(0.15, -1, 0), v(-0.1, 1.5, 0), 0.12, 0.09, 6), '#5b2f26'),
      paint(limb(v(-0.1, 1.5, 0), v(1.1, 1.75, 0), 0.09, 0.05, 5), '#5b2f26'),
      paint(limb(v(1, 1.72, 0), v(1, 0.9, 0), 0.02, 0.02, 3), '#2a2422'),
    ]).translate(-1, 0, 0);
    const posts = new THREE.InstancedMesh(post, wood, list.length);
    const bulbs = new THREE.InstancedMesh(lampGeometry().scale(1.8, 1.8, 1.8), inkMaterial({ vertexColors: true, wash: 0.05 }), list.length);
    const halo = new Glows(list.length, 6, [1, 0.6, 0.22]);
    list.forEach((l, i) => {
      posts.setMatrixAt(i, this.o.matrix.makeRotationY(i * 2.1).setPosition(l.x, l.y, l.z));
      bulbs.setMatrixAt(i, this.o.matrix.makeTranslation(l.x, l.y, l.z));
      halo.set(i, l.x, l.y, l.z);
    });
    posts.frustumCulled = bulbs.frustumCulled = false;
    this.group.add(posts, bulbs, halo.points);
  }

  /** Lamplight on the ground, laid over it as warm washes. */
  private pools(lamps: THREE.Vector3[]) {
    const { w, o } = this;
    const near = lamps.map((p) => ({ p, y: Math.max(0.05, w.floor(p.x, p.z, p.y - 0.3)) })).filter(({ p, y }) => p.y - y < 7 && w.land.pathDistance(p.x, p.z) < 60);
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, uniforms: { ...shared },
      vertexShader: `varying vec2 vUv; varying vec3 vWorld; void main() { vUv = uv * 2.0 - 1.0; vec4 at = modelMatrix * instanceMatrix * vec4(position, 1.0); vWorld = at.xyz; gl_Position = projectionMatrix * viewMatrix * at; }`,
      fragmentShader: `varying vec2 vUv; varying vec3 vWorld; uniform sampler2D uNoise; ${MIST_GLSL}
        void main() { float r = length(vUv); float n = texture2D(uNoise, vWorld.xz * 0.06).r - 0.5; float k = smoothstep(1.0, 0.0, r + n * 0.5);
        gl_FragColor = vec4(vec3(0.36, 0.165, 0.045) * k * k * exp(-distance(vWorld, cameraPosition) * 0.008), 1.0); }`,
    });
    const mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), m, near.length);
    near.forEach(({ p, y }, i) => {
      const [sx, sz] = y > 1 && y < 5 ? w.terrain.slope(p.x, p.z) : [0, 0];
      o.position.set(p.x, y + 0.07, p.z);
      o.rotation.set(Math.atan(sz), 0, -Math.atan(sx));
      o.scale.setScalar(lerp(3.4, 5.2, Math.min(1, (p.y - y) / 5)));
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
    });
    o.rotation.set(0, 0, 0);
    o.scale.setScalar(1);
    mesh.frustumCulled = false;
    mesh.renderOrder = 2;
    return mesh;
  }

  update(time: number) {
    const dt = Math.min(0.1, Math.max(0, time - this.last));
    this.last = time;
    const p = this.w.player;
    const { boss } = this.w;
    this.night.uThere.value += ((boss ? 1 : 0) - this.night.uThere.value) * Math.min(1, dt * 2);
    if (boss) this.night.uFloor.value = boss.floor;
    this.dark.visible = this.night.uThere.value > 0.02;
    this.windows.visible = this.lights.points.visible = this.w.fallen.has('farbank');
    for (const f of this.fires) {
      f.glow += ((this.w.litBeacons.has(f.id) ? 1 : 0) - f.glow) * Math.min(1, dt * 1.6);
      f.lit.visible = f.glow > 0.02;
      f.lit.scale.set(1, f.glow, 1);
    }
    for (const [i, b] of this.boats.entries()) {
      b.x += b.pace * dt;
      if (b.x > 256) b.x = -256;
      const x = b.x;
      let z = riverAt(x) + b.side + Math.sin(time * 0.2 + i) * 0.8;
      // Runners send them bobbing aside.
      const dx = x - p.x;
      const dz = z - p.z;
      const d = Math.hypot(dx, dz);
      if (d < 3 && p.y < 2) z += (dz / (d || 1)) * (3 - d) * 0.6;
      const y = Math.sin(time * 1.3 + i * 1.9) * 0.04;
      this.o.position.set(x, y, z);
      this.o.rotation.set(Math.sin(time + i) * 0.06, i, Math.cos(time * 0.8 + i) * 0.06);
      this.o.updateMatrix();
      this.afloat.setMatrixAt(i, this.o.matrix);
      this.shine.set(i, x, y + 0.3, z);
    }
    this.afloat.instanceMatrix.needsUpdate = true;
  }
}
