import * as THREE from 'three';
import { boulder, box, limb, paint } from './shapes';

/** What joiners, tilers, founders and masons add to a building or a shrine. All of it is looks: nothing here is solid. */

type Parts = THREE.BufferGeometry[];
type Bar = readonly [number, number, number, number];
const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const ball = (r: number, x: number, y: number, z: number, n = 8) => new THREE.SphereGeometry(r, n, Math.max(4, n - 2)).translate(x, y, z);

/** The same bars again on the other side of the middle line, or of both. */
const twice = (bars: Bar[]) => bars.flatMap(([a, b, c, d]) => [[a, b, c, d], [-a, -b, -c, -d]] as Bar[]);

/** Window lattices, as lines in a square from -1 to 1. */
export const LATTICES = {
  /** 步步錦: bars that step inwards. */
  steps: twice([[-0.72, -1, -0.72, 1], [-0.72, 0.62, 0.72, 0.62], [-0.38, -0.62, -0.38, 0.62], [-0.38, 0.28, 0.38, 0.28], [-1, 0, -0.72, 0], [0, 0.62, 0, 1], [-0.72, 0, -0.38, 0], [0, 0.28, 0, 0.62]]),
  /** 冰裂紋: the cracks of thin ice. */
  ice: [
    [-1, 0.35, -0.45, 0.2], [-0.45, 0.2, -0.2, 1], [-0.45, 0.2, 0.1, 0.35], [0.1, 0.35, 0.55, 0.6], [0.55, 0.6, 0.5, 1], [0.55, 0.6, 1, 0.45], [0.1, 0.35, 0.4, -0.1],
    [0.4, -0.1, 1, 0.02], [-0.45, 0.2, -0.6, -0.35], [-0.6, -0.35, -1, -0.45], [-0.6, -0.35, -0.05, -0.3], [-0.05, -0.3, 0.4, -0.1], [-0.05, -0.3, 0.12, -0.7], [0.12, -0.7, -0.3, -1],
    [0.12, -0.7, 0.62, -0.58], [0.62, -0.58, 0.4, -0.1], [0.62, -0.58, 1, -0.7], [0.62, -0.58, 0.55, -1],
  ] as Bar[],
  /** 燈籠錦: an open middle for the lamp to show through. */
  lamp: twice([[-0.5, -0.56, -0.5, 0.56], [-0.5, 0.56, 0.5, 0.56], [-1, 0.56, -0.74, 0.56], [-0.74, 0.3, -0.74, 1], [-1, 0.3, -0.74, 0.3], [0.74, 0.3, 0.74, 1], [0.74, 0.56, 1, 0.56], [0.74, 0.3, 1, 0.3], [-1, 0, -0.5, 0], [0, 0.56, 0, 1], [-0.74, 0.78, -0.2, 0.78], [0.2, 0.78, 0.74, 0.78], [-0.2, 0.56, -0.2, 0.78], [0.2, 0.56, 0.2, 0.78]]),
};

/** Flat bars on a wall that faces +z, or -z when `side` is -1. */
export function lattice(bars: Bar[], x: number, y: number, z: number, w: number, h: number, side: number, color: string, thick = 0.026) {
  const pos: number[] = [];
  for (const [ax, ay, bx, by] of bars) {
    const [x0, y0, x1, y1] = [(ax * w) / 2, (ay * h) / 2, (bx * w) / 2, (by * h) / 2];
    const len = Math.hypot(x1 - x0, y1 - y0);
    const nx = (-(y1 - y0) / len) * thick;
    const ny = ((x1 - x0) / len) * thick;
    pos.push(x0 - nx, y0 - ny, 0, x1 - nx, y1 - ny, 0, x1 + nx, y1 + ny, 0, x0 - nx, y0 - ny, 0, x1 + nx, y1 + ny, 0, x0 + nx, y0 + ny, 0);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  if (side < 0) g.rotateY(Math.PI);
  return paint(g.translate(x, y, z), color);
}

/** Two studded leaves with ring knockers, in the opening `w` by `h` whose foot is at `y`. The face looks to +z. */
export function doubleDoor(x: number, y: number, z: number, w: number, h: number, fine: boolean): Parts {
  const brass = '#b98d3e';
  const out: Parts = [
    paint(box(w + 0.26, h + 0.16, 0.1, x, y + h / 2 + 0.06, z - 0.02), '#4a2c22'),
    paint(box(w + 0.3, 0.16, 0.24, x, y + 0.06, z + 0.03), '#4a2c22'),
  ];
  for (const s of [-1, 1]) {
    const leaf = w / 2 - 0.015;
    const cx = x + (s * w) / 4;
    out.push(paint(box(leaf, h, 0.08, cx, y + h / 2, z + 0.03), '#7c2f22'));
    // The studs keep to the top and the foot, so that paper can be pasted between them.
    for (const row of [0.1, 0.2, 0.8, 0.9]) for (let i = 0; i < 4; i++) {
      const sx = cx + ((i - 1.5) / 4) * leaf * 0.96;
      out.push(paint(fine ? new THREE.SphereGeometry(0.036, 6, 3, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2).translate(sx, y + h * row, z + 0.07) : new THREE.CircleGeometry(0.036, 4).translate(sx, y + h * row, z + 0.078), brass));
    }
    const kx = x + s * 0.15;
    out.push(paint(new THREE.CircleGeometry(0.07, 8).translate(kx, y + h * 0.48, z + 0.08), brass));
    if (fine) out.push(paint(new THREE.TorusGeometry(0.07, 0.013, 5, 12).translate(kx, y + h * 0.48 - 0.06, z + 0.1), brass));
    // Pins that hold the lintel.
    out.push(paint(new THREE.CylinderGeometry(0.07, 0.07, 0.16, 6).rotateX(Math.PI / 2).translate(x + s * 0.32, y + h + 0.07, z + 0.09), '#a8742f'));
  }
  return out;
}

const RIDGE = '#33363b';

/** 鴟吻: the creature that bites the end of the ridge and swallows fire. Its tail curls back over the roof. */
function chiwen(scale: number) {
  const s = new THREE.Shape(([[-0.2, 0], [0.42, 0], [0.62, 0.14], [0.4, 0.2], [0.6, 0.36], [0.28, 0.44], [0.2, 0.66], [0.3, 0.86], [0.56, 0.9], [0.4, 1.1], [0.1, 1.08], [-0.14, 0.8], [-0.24, 0.42]] as const).map(([x, y]) => new THREE.Vector2(x * scale, y * scale)));
  const thick = 0.26 * scale;
  return new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: false }).translate(0, 0, -thick / 2);
}

/**
 * Everything that sits on a roof: raised ridges down the gables, creatures, horns at the corners,
 * and in the fine picture the rows of round tiles with a disc on each end. `top` is the roof's own surface.
 */
export function roofTrim(w: number, d: number, ridge: number, top: (x: number, z: number) => number, fine: boolean): Parts {
  const out: Parts = [];
  const scale = Math.min(1, 0.45 + d * 0.08);
  for (const s of [-1, 1]) {
    const beast = chiwen(scale);
    // It faces the middle of the ridge.
    if (s > 0) beast.rotateY(Math.PI);
    out.push(paint(beast.translate(s * (w * 0.485), ridge + 0.1, 0), RIDGE));
    const x = s * (w / 2 - 0.16);
    for (const e of [-1, 1]) {
      const n = fine ? 6 : 3;
      const at = (i: number) => v(x, top(x, (e * i * d) / 2 / n) + 0.06, (e * i * d) / 2 / n);
      for (let i = 0; i < n; i++) out.push(paint(limb(at(i), at(i + 1), 0.1 * scale + 0.02, 0.1 * scale + 0.02, 4), RIDGE));
      // The corner goes on past the eave and turns up.
      const c = v(s * (w / 2 - 0.05), top(s * w / 2, (e * d) / 2) - 0.02, e * (d / 2 - 0.05));
      const m = v(c.x + s * 0.3 * scale, c.y + 0.2 * scale, c.z + e * 0.3 * scale);
      const tip = v(m.x + s * 0.12 * scale, m.y + 0.36 * scale, m.z + e * 0.12 * scale);
      out.push(paint(limb(c, m, 0.13 * scale, 0.09 * scale, 5), RIDGE), paint(limb(m, tip, 0.09 * scale, 0.015, 5), RIDGE));
      if (!fine || d < 4) continue;
      // Three small beasts walk down towards the corner.
      for (let i = 0; i < 3; i++) {
        const z = e * (d / 2) * (0.66 + i * 0.1);
        const y = top(x, z) + 0.13;
        out.push(paint(new THREE.ConeGeometry(0.09, 0.26, 6).translate(x, y + 0.13, z), RIDGE), paint(ball(0.065, x, y + 0.28, z + e * 0.03, 6), RIDGE));
      }
    }
  }
  if (!fine) return out;
  const step = 0.4;
  const n = Math.floor((w - 0.7) / step);
  const pos: number[] = [];
  for (let i = 0; i <= n; i++) {
    const x = (i - n / 2) * step;
    for (const e of [-1, 1]) {
      const rows = 7;
      for (let k = 0; k < rows; k++) {
        const z0 = (e * d * (0.03 + (k / rows) * 0.97)) / 2;
        const z1 = (e * d * (0.03 + ((k + 1) / rows) * 0.97)) / 2;
        for (const s of [-1, 1]) {
          const a = [x + s * 0.085, top(x, z0) - 0.01, z0];
          const b = [x, top(x, z0) + 0.075, z0];
          const c = [x + s * 0.085, top(x, z1) - 0.01, z1];
          const f = [x, top(x, z1) + 0.075, z1];
          pos.push(...(s * e > 0 ? [...a, ...f, ...b, ...a, ...c, ...f] : [...a, ...b, ...f, ...a, ...f, ...c]));
        }
      }
      const end = new THREE.CircleGeometry(0.1, 8);
      if (e < 0) end.rotateY(Math.PI);
      out.push(paint(end.translate(x, top(x, (e * d) / 2) - 0.01, e * (d / 2 + 0.02)), '#7b7f82'));
    }
  }
  const tiles = new THREE.BufferGeometry();
  tiles.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  tiles.computeVertexNormals();
  out.push(paint(tiles, '#5a5f66'));
  return out;
}

/** A guardian lion on its block, looking to +z. The male rests a paw on a ball, the female on her cub. */
export function lion(male: boolean, fine: boolean): Parts {
  const n = fine ? 12 : 7;
  const stone = '#a29d90';
  const deep = '#837e73';
  const s = male ? 1 : -1;
  const shade = (_x: number, y: number) => 0.78 + y * 0.18;
  const put = (g: THREE.BufferGeometry, color = stone) => paint(g, color, shade);
  const out: Parts = [
    put(box(0.78, 0.4, 1, 0, 0.2, 0), deep), put(box(0.9, 0.08, 1.12, 0, 0.42, 0)), put(box(0.9, 0.08, 1.12, 0, 0.04, 0)),
    // Haunches, a back that rises, and the chest.
    put(new THREE.SphereGeometry(0.3, n, n - 2).scale(1.05, 0.9, 1.1).translate(0, 0.72, -0.2)),
    put(new THREE.SphereGeometry(0.26, n, n - 2).scale(1, 1.55, 0.95).rotateX(-0.28).translate(0, 0.94, 0.06)),
    put(ball(0.27, 0, 1.36, 0.17, n)),
    // A broad muzzle, open below.
    put(box(0.3, 0.13, 0.2, 0, 1.36, 0.42)), put(box(0.24, 0.06, 0.17, 0, 1.2, 0.38)), put(box(0.2, 0.06, 0.1, 0, 1.27, 0.38), '#4b423c'),
    put(ball(0.055, 0, 1.44, 0.5, 6), deep),
  ];
  for (const e of [-1, 1]) {
    const raised = e === s;
    out.push(put(limb(v(e * 0.17, 1.05, 0.16), v(e * 0.19, raised ? 0.68 : 0.5, 0.4), 0.1, 0.075, 7)), put(ball(0.1, e * 0.19, raised ? 0.7 : 0.52, 0.44, 7)));
    out.push(put(new THREE.SphereGeometry(0.17, n, n - 2).scale(0.8, 1.1, 1.3).translate(e * 0.26, 0.6, -0.1)), put(ball(0.09, e * 0.27, 0.51, 0.16, 6)));
    out.push(put(ball(0.05, e * 0.11, 1.47, 0.4, 6), '#3f3a35'), put(box(0.13, 0.04, 0.08, e * 0.11, 1.54, 0.4)));
  }
  out.push(male ? put(ball(0.14, s * 0.2, 0.58, 0.44, n), deep) : put(boulder(1, 4, 0.2).scale(0.15, 0.13, 0.2).translate(s * 0.2, 0.56, 0.44), deep));
  // The mane is rows of tight curls.
  for (let row = 0; row < 3; row++) {
    const m = fine ? 9 : 5;
    for (let i = 0; i < m; i++) {
      const a = (i / (m - 1) - 0.5) * 4.3;
      const y = 1.58 - row * 0.17;
      const r = 0.2 + row * 0.055;
      out.push(put(ball(fine ? 0.075 : 0.1, Math.sin(a) * r, y, 0.12 - Math.cos(a) * r * 0.9, fine ? 6 : 4), deep));
    }
  }
  out.push(put(limb(v(0, 0.75, -0.42), v(0, 1.12, -0.5), 0.05, 0.11, 6), deep));
  return out;
}

/** 鼎: three legs, two ears, ash inside, and three sticks of incense that somebody has lit. */
export function incenseBurner(fine: boolean): Parts {
  const n = fine ? 20 : 10;
  const bronze = '#5d5f48';
  const green = '#5f7f6c';
  const shade = (x: number, y: number, z: number) => 0.85 + 0.25 * Math.abs(Math.sin(Math.atan2(z, x) * 4)) * (y > 0.6 && y < 0.8 ? 1 : 0.3);
  const profile = [[0.05, 0.36], [0.28, 0.4], [0.42, 0.55], [0.44, 0.72], [0.38, 0.84], [0.46, 0.9], [0.46, 0.95], [0.36, 0.95], [0.34, 0.88], [0.01, 0.88]].map(([r, y]) => new THREE.Vector2(r, y));
  const out: Parts = [
    paint(new THREE.LatheGeometry(profile, n), bronze, shade),
    paint(new THREE.TorusGeometry(0.44, 0.022, 4, n).rotateX(Math.PI / 2).translate(0, 0.64, 0), green),
    paint(new THREE.CircleGeometry(0.33, n).rotateX(-Math.PI / 2).translate(0, 0.9, 0), '#b9b2a4'),
  ];
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + Math.PI / 2;
    const leg = (r: number, y: number) => v(Math.cos(a) * r, y, Math.sin(a) * r);
    out.push(paint(limb(leg(0.3, 0.52), leg(0.4, 0.24), 0.1, 0.055, 6), bronze), paint(limb(leg(0.4, 0.26), leg(0.38, 0), 0.055, 0.075, 6), bronze));
    const x = (i - 1) * 0.07;
    out.push(paint(limb(v(x, 0.88, 0), v(x * 1.7, 1.3, 0.02 * i), 0.009, 0.009, 3), '#8c3a26'), paint(new THREE.OctahedronGeometry(0.016).translate(x * 1.7, 1.31, 0.02 * i), '#ff8a3c', () => 2.4));
  }
  for (const s of [-1, 1]) {
    for (const z of [-0.1, 0.1]) out.push(paint(box(0.05, 0.26, 0.05, s * 0.43, 1.05, z), bronze));
    out.push(paint(box(0.05, 0.05, 0.25, s * 0.43, 1.19, 0), bronze));
  }
  return out;
}

/**
 * A beacon of stone: a lotus foot, a pillar with a dragon wound about it, an eight-sided lamp house
 * under two roofs, and a gourd on top. The flame inside burns at a height of 3.7.
 */
export function stoneLamp(fine: boolean): Parts {
  const pale = '#9a9388';
  const deep = '#847e74';
  const tile = '#4d5157';
  const out: Parts = [
    paint(new THREE.CylinderGeometry(1.55, 1.8, 0.4, 8).translate(0, 0.15, 0), deep),
    paint(new THREE.CylinderGeometry(1.25, 1.35, 0.2, 8).translate(0, 0.42, 0), pale),
    paint(new THREE.CylinderGeometry(0.33, 0.4, 2.1, 10).translate(0, 1.6, 0), pale),
    paint(new THREE.CylinderGeometry(1.1, 0.95, 0.16, 8).translate(0, 3.02, 0), pale),
  ];
  // Petals turned down under the pillar, and up under the lamp house.
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const petal = () => new THREE.SphereGeometry(0.24, 7, 5).scale(0.85, 0.38, 1.35);
    out.push(paint(petal().rotateX(0.5).translate(0, 0.62, 0.66).rotateY(a), pale, (_x, y) => 0.7 + y * 0.4));
    out.push(paint(petal().rotateX(-0.6).translate(0, 2.8, 0.62).rotateY(a + 0.26), pale, (_x, y) => y * 0.34));
  }
  // The dragon goes up in three turns.
  const n = fine ? 36 : 16;
  const at = (i: number) => {
    const k = i / n;
    const a = k * Math.PI * 2 * 2.6;
    const r = 0.45 - k * 0.04;
    return v(Math.cos(a) * r, 0.72 + k * 1.85, Math.sin(a) * r);
  };
  for (let i = 0; i < n; i++) {
    const r = 0.035 + 0.055 * Math.sin(Math.min(1, (i + 1) / n * 1.3) * Math.PI * 0.55);
    out.push(paint(limb(at(i), at(i + 1), r, r, 5), deep));
    if (fine) out.push(paint(new THREE.ConeGeometry(0.035, 0.1, 4).translate(at(i).x * 1.12, at(i).y + r + 0.03, at(i).z * 1.12), deep));
  }
  const head = at(n);
  out.push(paint(new THREE.SphereGeometry(0.13, 7, 5).scale(1, 0.85, 1.3).translate(head.x * 1.15, head.y, head.z * 1.15), deep));
  // The lamp house is open on all sides.
  for (let i = 0; i < 8; i++) out.push(paint(box(0.13, 1.2, 0.13, 0.86, 3.68, 0).rotateY((i / 8) * Math.PI * 2 + Math.PI / 8), '#7c3227'));
  const roof = (r0: number, r1: number, y: number, h: number) => {
    const g = new THREE.CylinderGeometry(r0, r1, h, 32, 3).translate(0, y + h / 2, 0);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const [x, z] = [p.getX(i), p.getZ(i)];
      const r = Math.hypot(x, z);
      if (r < 0.01) continue;
      const out8 = Math.abs((((Math.atan2(x, z) / (Math.PI / 4)) % 1) + 1) % 1 - 0.5) * 2;
      const k = (r - r0) / (r1 - r0);
      // Straight between the corners, hollow on the slope, and lifted at each corner.
      const flat = 1 - 0.07 * (1 - out8) * k;
      p.setXYZ(i, x * flat, p.getY(i) - Math.sin(Math.max(0, k) * Math.PI) * h * 0.16 + Math.pow(out8, 2) * Math.pow(Math.max(0, k), 3) * 0.17, z * flat);
    }
    g.computeVertexNormals();
    out.push(paint(g, tile));
  };
  roof(0.75, 1.75, 4.25, 0.5);
  out.push(paint(new THREE.CylinderGeometry(0.6, 0.6, 0.3, 8).translate(0, 4.85, 0), '#7c3227'));
  roof(0.16, 1.2, 4.95, 0.6);
  const gourd = [[0.01, 0], [0.16, 0.02], [0.2, 0.16], [0.07, 0.3], [0.13, 0.42], [0.03, 0.56], [0.01, 0.72]].map(([r, y]) => new THREE.Vector2(r, y));
  out.push(paint(new THREE.LatheGeometry(gourd, 10).translate(0, 5.5, 0), '#8a6a35'));
  return out;
}
