import * as THREE from 'three';
import { makeRng, noise } from '../sim/math';
import { STICK, STUDIO, WELL } from '../sim/inkstone';
import type { World } from '../sim/world';
import { inkMaterial } from './ink';
import { glowTexture, glyph } from './marks';
import { boulder, box, join, limb, paint } from './shapes';

/** What only the Inkstone has: the last stick of ink, the brush rack over the studio, and ice on the black lake. */

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const GILT = '#b98a3a';
const LACQUER = '#6e2a20';

/** Eight sides of pressed ink with gilded edges. Its foot has been worn away by grinding. */
function stick() {
  const { r, top } = STICK;
  const side = r * 1.04;
  const body = new THREE.CylinderGeometry(side, side, top + 8, 8, 24).translate(0, (top - 8) / 2, 0);
  const p = body.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i);
    if (y > top - 1) continue;
    const a = Math.atan2(p.getZ(i), p.getX(i));
    // Bites out of the foot, where the stick was rubbed on the stone.
    const worn = Math.max(0, 1 - y / 26) * (0.1 + 0.3 * noise(Math.cos(a) * 2 + 5, Math.sin(a) * 2 + y * 0.12));
    p.setXYZ(i, p.getX(i) * (1 - worn), y, p.getZ(i) * (1 - worn));
  }
  body.computeVertexNormals();
  const parts = [paint(body, '#23242b', (_x, y) => 0.75 + (y / top) * 0.55)];
  for (const y of [top - 3, top - 5.2, 30]) parts.push(paint(new THREE.CylinderGeometry(side + 0.25, side + 0.25, 0.7, 8, 1, true).translate(0, y, 0), GILT));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    parts.push(paint(limb(v(Math.sin(a) * side, 30, Math.cos(a) * side), v(Math.sin(a) * side, top - 5, Math.cos(a) * side), 0.3, 0.3, 5), GILT));
  }
  return join(parts);
}

/** Five brushes, each as tall as a tower, hanging tip down from one beam. */
function rack() {
  const parts: THREE.BufferGeometry[] = [];
  const high = 62;
  for (const s of [-1, 1]) {
    parts.push(paint(limb(v(s * 44, -8, 0), v(s * 41, high + 5, 0), 2, 1.5, 8), LACQUER));
    parts.push(paint(limb(v(s * 44, 0, -9), v(s * 42.4, 24, 0), 1.1, 0.8, 7), LACQUER), paint(limb(v(s * 44, 0, 9), v(s * 42.4, 24, 0), 1.1, 0.8, 7), LACQUER));
    parts.push(paint(box(5, 1.6, 5, s * 41, high + 6, 0), '#33363b'));
  }
  // The beam lifts at its ends like a gate's.
  for (let i = 0; i < 12; i++) {
    const at = (k: number) => v((k / 12 - 0.5) * 98, high + Math.pow(Math.abs(k / 6 - 1), 3) * 4, 0);
    parts.push(paint(limb(at(i), at(i + 1), 1.5, 1.5, 8), LACQUER));
  }
  for (const [i, x] of [-30, -15.5, 1, 15, 29].entries()) {
    const thick = [1.1, 1.7, 1.3, 2, 0.9][i];
    const long = [21, 25, 18, 24, 20][i];
    const top = high - 5 - (i % 2) * 2;
    const foot = top - long;
    parts.push(paint(limb(v(x, high, 0), v(x, top, 0), 0.16, 0.16, 5), '#2a2422'));
    parts.push(paint(limb(v(x, top, 0), v(x, foot, 0), thick * 0.85, thick, 9), ['#a08150', '#3b2b27', '#8c8f6a', '#5b2f26', '#b49a68'][i]));
    parts.push(paint(limb(v(x, foot + 1.6, 0), v(x, foot - 1.2, 0), thick * 1.12, thick * 1.2, 9), '#d8cfb8'));
    const hair = new THREE.LatheGeometry([[0, -11], [0.25, -9.4], [0.95, -6], [1.32, -3], [1.15, -1], [1.05, 0]].map(([a, b]) => new THREE.Vector2(a * thick * 1.15 + 0.01, b * (0.7 + thick * 0.2))), 10);
    // Dry hair above, and ink still in the tip.
    parts.push(paint(hair.translate(x, foot - 1.2, 0), '#8d7c68', (_x, y) => (y < foot - 5 ? 0.16 : 1)));
  }
  return join(parts);
}

const glow = (color: string, size: number) => {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending }));
  s.scale.setScalar(size);
  return s;
};

export class Winter {
  readonly group = new THREE.Group();
  private readonly floes: THREE.InstancedMesh;
  private readonly places: { a: number; r: number; size: number }[] = [];
  private readonly o = new THREE.Object3D();

  constructor(w: World, lamps: THREE.Vector3[], detail: number) {
    const ink = new THREE.Mesh(stick(), inkMaterial({ vertexColors: true, wash: 0.5, strokes: 0.4 }));
    ink.position.set(STICK.x, 0, STICK.z);
    ink.rotation.y = Math.PI / 8;
    this.group.add(ink);
    // "Ten thousand forms, not yet begun", cut and gilded on every other side, with the maker's seal below.
    const signs = [...'萬象未始'].map((c) => new THREE.MeshBasicMaterial({ map: glyph(c, '#c79a48'), transparent: true, polygonOffset: true, polygonOffsetFactor: -2 }));
    const seal = new THREE.MeshBasicMaterial({ map: glyph('印', '#d63a22'), transparent: true, polygonOffset: true, polygonOffsetFactor: -2 });
    const out = STICK.r * 1.04 * Math.cos(Math.PI / 8) + 0.12;
    for (let k = 0; k < 4; k++) {
      const face = new THREE.Group();
      face.position.set(STICK.x, 0, STICK.z);
      face.rotation.y = (k * Math.PI) / 2;
      signs.forEach((m, i) => {
        const mesh = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 9.5), m);
        mesh.position.set(0, 71 - i * 9.6, out);
        face.add(mesh);
      });
      const mark = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.6), seal);
      mark.position.set(0, 33.5, out);
      face.add(mark);
      this.group.add(face);
    }

    const brushes = new THREE.Mesh(rack(), inkMaterial({ vertexColors: true, wash: 0.3, snow: true }));
    brushes.position.set(STUDIO.x, STUDIO.level, -194);
    this.group.add(brushes);

    const rng = makeRng(83);
    const count = Math.round(70 + 60 * detail);
    this.floes = new THREE.InstancedMesh(paint(boulder(1, 9, 0.5).scale(1, 0.16, 1), '#c3cfdd'), inkMaterial({ vertexColors: true, wash: 0.2 }), count);
    this.floes.frustumCulled = false;
    for (let i = 0; i < count; i++) this.places.push({ a: rng() * 6.283, r: 29 + Math.sqrt(rng()) * (WELL.r - 36), size: 0.7 + rng() * rng() * 4.2 });
    this.group.add(this.floes);
    for (const p of lamps) {
      const g = glow('#ff9a48', 5);
      g.position.copy(p);
      this.group.add(g);
    }
    void w;
  }

  update(time: number) {
    for (const [i, f] of this.places.entries()) {
      const a = f.a + time * 0.0016;
      this.o.position.set(WELL.x + Math.cos(a) * f.r, 0.04 + Math.sin(time * 0.6 + i) * 0.03, WELL.z + Math.sin(a) * f.r);
      this.o.rotation.set(0, i + time * 0.004, 0);
      this.o.scale.set(f.size, f.size * 0.6, f.size * (0.6 + (i % 5) * 0.12));
      this.o.updateMatrix();
      this.floes.setMatrixAt(i, this.o.matrix);
    }
    this.floes.instanceMatrix.needsUpdate = true;
  }
}
