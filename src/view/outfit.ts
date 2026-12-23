import * as THREE from 'three';
import { clamp, lerp, smooth } from '../sim/math';
import { table, Tailor, tube, type Tie, type Vec } from './loft';
import { boulder, box, join, limb, paint } from './shapes';
import { ID, PANELS, REST, WAIST } from './skeleton';

/** What each person looks like. Every figure is one mesh, so each costs one draw call. */

export interface Outfit {
  robe: string;
  trim: string;
  sash: string;
  skin: string;
  hair: string;
  /** Shirt that shows at the neck. */
  inner?: string;
  trousers?: string;
  boots?: string;
  /** Length of the robe below the waist. */
  skirt?: number;
  /** Width of the sleeves: 0 is tied at the wrist, 1 is very wide. */
  sleeve?: number;
  hat?: 'straw' | 'hood' | 'scarf' | 'scholar';
  /** Cloth of a scarf tied over the hair. */
  scarf?: string;
  hairStyle?: 'knot' | 'long' | 'bald' | 'short';
  /** Colour of the ribbon in the hair. */
  ribbon?: string;
  beard?: string;
  /** Cloth over the mouth. */
  mask?: string;
  /** What the hands hold: a weapon or a tool. */
  weapon?: 'sabre' | 'bow' | 'staff' | 'brush' | 'lamp' | 'coldlamp' | 'tray' | 'snuffer' | 'sword' | 'longbrush' | 'seal' | 'pole' | 'broom' | 'swallows' | 'qinsword' | 'drybrush';
  /** Drawn in charcoal, with nothing between the lines. */
  sketch?: boolean;
  apron?: string;
  /** Rope carried over one shoulder. */
  coil?: string;
  /** No face at all. */
  blank?: boolean;
  legless?: boolean;
  stone?: boolean;
  bulk?: number;
  /** Ink that has soaked up from the hem and the cuffs. */
  stain?: string;
  /** Embroidery: waves of the sea along the hem, with this thread on their crests, and a line of it at the cuffs. */
  waves?: { thread: string; near: string; far: string };
  /** The collar between the shirt and the robe. */
  collar?: string;
  /** Sleeves of another cloth than the robe. */
  sleeves?: string;
  /** Ink on the right cuff only, from years at the desk: the House of Yong. */
  inky?: boolean;
  /** Hair looped up into two rings, with a pin of this colour through them and beads that hang from it. */
  loops?: string;
  /** A rain cape of straw. */
  cape?: string;
  /** A ring of jade that hangs from the belt. */
  jade?: string;
  /** How far up the stain has climbed, 0 to 1. */
  soak?: number;
  /** The hem hangs in rags. */
  torn?: boolean;
  beads?: string;
  /** Colour of the brows, and whether they hang down to the cheekbones. */
  brow?: string;
  longBrows?: boolean;
  /** A towel round the neck, with its ends on the chest. */
  towel?: string;
  /** Cloth sewn over a hole in the left sleeve. */
  patch?: string;
  /** Cord that ties the sleeves back, crossed behind the shoulders. */
  cords?: string;
  /** A ring in the left ear only. */
  earring?: string;
  /** Cloth tied over the eyes. */
  blindfold?: string;
  shawl?: string;
}

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

export function swordGeometry(length = 1.02, blade = '#dfe3e2') {
  // Points along +z from the hand, with its edges up and down.
  const edge = table([[0, 0.03, 0.006], [0.05, 0.027, 0.008], [0.86, 0.019, 0.005], [0.95, 0.013, 0.004], [1, 0.0005, 0.0005]]);
  const pos: number[] = [];
  const cuts = [0, 0.05, 0.45, 0.86, 0.95, 1];
  const ring = (v: number) => {
    const [w, t] = edge(v);
    const z = 0.13 + v * length;
    return [[0, w, z], [t, 0, z], [0, -w, z], [-t, 0, z]];
  };
  for (let i = 0; i + 1 < cuts.length; i++) {
    const a = ring(cuts[i]);
    const b = ring(cuts[i + 1]);
    for (let j = 0; j < 4; j++) {
      const n = (j + 1) % 4;
      pos.push(...a[j], ...b[j], ...a[n], ...a[n], ...b[j], ...b[n]);
    }
  }
  const steel = new THREE.BufferGeometry();
  steel.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  steel.computeVertexNormals();
  return join([
    paint(steel, blade, (x) => (x > 0 ? 1 : 0.82)),
    paint(box(0.04, 0.1, 0.035, 0, 0, 0.115), '#b08a3c'),
    paint(new THREE.ConeGeometry(0.022, 0.07, 4).rotateX(-0.9).translate(0, 0.055, 0.135), '#b08a3c'),
    paint(new THREE.ConeGeometry(0.022, 0.07, 4).rotateX(Math.PI + 0.9).translate(0, -0.055, 0.135), '#b08a3c'),
    paint(new THREE.CylinderGeometry(0.017, 0.015, 0.2, 6).rotateX(Math.PI / 2), '#2a2422'),
    paint(new THREE.SphereGeometry(0.027, 6, 5).scale(0.7, 1, 1).translate(0, 0, -0.115), '#b08a3c'),
  ]);
}

/** Hangs from the end of the hilt along -y: a red cord with a knot, a jade ring and a long fringe. */
export function tasselGeometry() {
  return join([
    paint(new THREE.CylinderGeometry(0.004, 0.004, 0.1, 4).translate(0, -0.05, 0), '#c9341f'),
    paint(new THREE.TorusGeometry(0.02, 0.008, 5, 10).translate(0, -0.122, 0), '#7fb59a'),
    paint(new THREE.SphereGeometry(0.015, 6, 5).scale(1.2, 0.8, 1).translate(0, -0.155, 0), '#d8a83e'),
    paint(new THREE.CylinderGeometry(0.013, 0.03, 0.22, 7, 3, true).translate(0, -0.27, 0), '#c9341f'),
  ]);
}

const HEAD = { y: 1.53, tall: 0.275, grow: 1.12 };
/** Chin to crown: half width, front and back of the skull. */
const skull = table([
  [0, 0.012, 0.062, -0.03], [0.05, 0.036, 0.079, 0.0], [0.16, 0.06, 0.088, 0.045], [0.34, 0.074, 0.089, 0.078],
  [0.55, 0.08, 0.091, 0.097], [0.72, 0.079, 0.09, 0.101], [0.88, 0.06, 0.068, 0.08], [0.97, 0.03, 0.034, 0.042], [1, 0.0005, 0.0005, 0.0005],
]);
const headAt = (t: number, angle: number, puff = 0): Vec => {
  const [w, f, b] = skull(clamp(t, 0, 1));
  const g = HEAD.grow;
  const c = Math.cos(angle);
  return [Math.sin(angle) * (w * g + puff), HEAD.y + t * HEAD.tall + (t > 0.9 ? puff * (t - 0.9) * 10 : 0), c * ((c > 0 ? f : b) * g + puff) + 0.012];
};
/** A place on the face, from the middle outwards. */
const face = (x: number, t: number, out = 0.0025): Vec => {
  const [w, f] = skull(t);
  const k = clamp(x / (w * HEAD.grow), -0.98, 0.98);
  return [x, HEAD.y + t * HEAD.tall, f * HEAD.grow * Math.sqrt(1 - k * k) + 0.012 + out];
};

const torso = table([
  [0.9, 0.137, 0.104], [1.0, 0.13, 0.1], [1.1, 0.135, 0.1], [1.22, 0.152, 0.112], [1.32, 0.168, 0.118], [1.39, 0.17, 0.112],
  [1.44, 0.138, 0.095], [1.48, 0.085, 0.075], [1.52, 0.054, 0.056],
]);

const INKED = new THREE.Color('#14141a');

function person(o: Outfit) {
  const t = new Tailor();
  const b = o.bulk ?? 1;
  const inner = o.inner ?? '#e9e2d2';
  const sleeve = o.sleeve ?? 0.5;
  const long = o.skirt ?? 0.6;
  const robe = new THREE.Color(o.robe);
  const trim = new THREE.Color(o.trim);
  const lining = new THREE.Color(inner);
  const stain = new THREE.Color(o.stain ?? o.robe);
  const body = (angle: number, y: number, out = 0): Vec => {
    const [w, d] = torso(y);
    return [Math.sin(angle) * (w * b + out), y, Math.cos(angle) * (d * b + out)];
  };
  const waist = (y: number): Tie => {
    const k = clamp((y - 0.99) / 0.13, 0, 1);
    return [[ID.spine, k], [ID.hips, 1 - k]];
  };

  t.sheet({
    rows: 12, cols: 16, closed: true, color: (v) => (v > 0.94 ? lining : robe),
    point: (v, u) => body(-u * Math.PI * 2, 0.92 + v * 0.58),
    shade: (v) => 0.88 + v * 0.14,
    tie: (_v, _u, p) => waist(p[1]),
  });

  // The robe crosses at the chest, and the left side lies on top.
  const band = (points: [angle: number, y: number][], width: number, out: number, color: string) => {
    const path = table(points.map(([a, y], i) => [i / (points.length - 1), a, y]));
    t.sheet({
      rows: 14, cols: 2, color,
      point: (v, u) => {
        const [a, y] = path(v);
        const [a0, y0] = path(Math.max(0, v - 0.03));
        const [a1, y1] = path(Math.min(1, v + 0.03));
        const [w, d] = torso(y);
        const along = [(a1 - a0) * (w + d) * 0.5, y1 - y0];
        const l = Math.hypot(along[0], along[1]) || 1;
        const k = (u - 0.5) * width;
        return body(a + ((-along[1] / l) * k) / ((w + d) * 0.5), y + (along[0] / l) * k, out + (u === 0.5 ? 0.006 : 0));
      },
      tie: (_v, _u, p) => waist(p[1]),
    });
  };
  t.sheet({
    rows: 6, cols: 6, color: inner, tie: ID.spine, shade: (v) => 0.9 + v * 0.1,
    point: (v, u) => body((u - 0.5) * 1.55 * Math.pow(v, 0.8), 1.27 + v * 0.215, 0.004),
  });
  if (!o.shawl) band([[-2.6, 1.478], [-1.5, 1.468], [-0.8, 1.425], [-0.25, 1.33], [0.0, 1.27]], 0.04, 0.006, o.collar ?? inner);
  band([[-3.1, 1.485], [-1.9, 1.475], [-1.0, 1.43], [-0.32, 1.31], [0.0, 1.23]], 0.052, 0.007, o.trim);
  band([[3.2, 1.485], [1.9, 1.475], [1.0, 1.43], [0.3, 1.31], [-0.35, 1.17], [-0.75, 1.06]], 0.056, 0.013, o.trim);

  t.sheet({
    rows: 3, cols: 16, closed: true, color: o.sash,
    point: (v, u) => body(-u * Math.PI * 2, 0.965 + v * 0.115, 0.014 + Math.sin(v * Math.PI) * 0.008),
    shade: (v, u) => 0.93 + Math.sin(v * 9 + u * 40) * 0.07,
    tie: (_v, _u, p) => waist(p[1] - 0.03),
  });
  t.sheet({
    rows: 1, cols: 16, closed: true, color: o.trim,
    point: (v, u) => body(-u * Math.PI * 2, 1.012 + v * 0.018, 0.024),
    tie: (_v, _u, p) => waist(p[1] - 0.03),
  });

  // The skirt is open at the front, with the left edge lying over the right.
  const lap = 0.1;
  const round = Math.PI * 2 + 0.42;
  const hung = (v: number, angle: number): Tie => {
    let i = 0;
    let a = clamp(angle, PANELS[0].angle - Math.PI * 2, PANELS[0].angle);
    const angles = PANELS.map((p) => (p.angle > 0 ? p.angle - Math.PI * 2 : p.angle));
    while (i < 4 && a < angles[i + 1]) i++;
    a = clamp((angles[i] - a) / (angles[i] - angles[i + 1]), 0, 1);
    const y = v * long;
    const hip = smooth(0.1, 0, y);
    const low = smooth(0.26, 0.46, y);
    const near = PANELS[i].name;
    const next = PANELS[i + 1].name;
    // Four bones at most: the hip share is dropped into the upper panel once the cloth hangs free.
    if (hip > 0) return [[ID.hips, hip], [ID[`${near}0`], (1 - hip) * (1 - a)], [ID[`${next}0`], (1 - hip) * a]];
    return [[ID[`${near}0`], (1 - low) * (1 - a)], [ID[`${near}1`], low * (1 - a)], [ID[`${next}0`], (1 - low) * a], [ID[`${next}1`], low * a]];
  };
  const rag = (u: number) => (o.torn ? Math.abs(Math.sin(u * 47) * 0.6 + Math.sin(u * 113) * 0.4) * 0.17 : 0);
  const skirt = (grow: number, length: number, color: (v: number, u: number) => THREE.Color) => t.sheet({
    rows: 9, cols: 44, color,
    point: (v, u) => {
      const angle = lap - u * round;
      const y = v * (length - rag(u) * smooth(0.6, 1, v));
      const pleat = 1 + Math.sin(u * 62) * 0.05 * smooth(0.05, 0.5, v);
      const r = (0.142 * b + y * (0.17 + (b - 1) * 0.1) + grow + u * 0.012) * pleat;
      return [Math.sin(angle) * r, WAIST - y, Math.cos(angle) * r * lerp(0.78, 0.86, v)];
    },
    shade: (v, u) => 0.93 + Math.sin(u * 62) * 0.1 * v + (1 - v) * 0.05,
    tie: (v, u) => hung(v * (length / long), lap - u * round),
  });
  const mixed = new THREE.Color();
  const border = 1 - 0.045 / long;
  skirt(0, long, (v, u) => {
    if (o.stain) return mixed.copy(robe).lerp(stain, smooth(0.45 - (o.soak ?? 0) * 0.25, 1 - (o.soak ?? 0) * 0.35, v + Math.sin(u * 31) * 0.09 + Math.sin(u * 83) * 0.05));
    return v > border - 0.03 || u < 0.01 || u > 0.97 ? trim : robe;
  });

  // A point on the outside of the skirt, `y` below the waist.
  const onSkirt = (u: number, y: number, out: number): Vec => {
    const angle = lap - u * round;
    const v = y / long;
    const rad = (0.142 * b + y * (0.17 + (b - 1) * 0.1) + u * 0.012 + out) * (1 + Math.sin(u * 62) * 0.05 * smooth(0.05, 0.5, v));
    return [Math.sin(angle) * rad, WAIST - y, Math.cos(angle) * rad * lerp(0.78, 0.86, v)];
  };
  if (o.waves) {
    const count = 15;
    const crest = (u: number, row: number) => Math.abs(Math.sin((u * count + row * 0.5) * Math.PI)) * 0.075;
    [[0.13, o.waves.far], [0.075, o.waves.near]].forEach(([top, color], row) => {
      const edge = (u: number) => long - (top as number) - crest(u, row);
      t.sheet({ rows: 1, cols: count * 8, color: color as string, shade: (v) => 1.1 - v * 0.25, tie: (_v, u, p) => hung((WAIST - p[1]) / long, lap - u * round),
        point: (v, u) => onSkirt(u, lerp(edge(u), long - 0.004, v), 0.004 + row * 0.003) });
      t.sheet({ rows: 1, cols: count * 8, color: o.waves!.thread, tie: (_v, u, p) => hung((WAIST - p[1]) / long, lap - u * round),
        point: (v, u) => onSkirt(u, edge(u) + v * 0.013 - 0.004, 0.006 + row * 0.003) });
    });
  }
  if (o.jade) {
    // On the left hip: a cord, the ring and its fringe.
    const angle = 0.62;
    const u = (lap - angle + Math.PI * 2) / round;
    const place = (y: number, out = 0.03) => onSkirt(u, y, out);
    const tie = (y: number) => hung(y / long, lap - u * round);
    const cord = (y0: number, y1: number, w0: number, w1: number, color: string) => t.sheet({ rows: 4, cols: 1, color, tie: (v) => tie(lerp(y0, y1, v)),
      point: (v, k) => { const p = place(lerp(y0, y1, v)); return [p[0] + (k - 0.5) * lerp(w0, w1, v), p[1], p[2] - (k - 0.5) * lerp(w0, w1, v) * 0.7]; } });
    cord(-0.03, 0.13, 0.01, 0.01, o.sash);
    const at = place(0.165);
    t.solid(new THREE.TorusGeometry(0.031, 0.012, 6, 14).rotateY(angle).translate(...at), o.jade, ID.frontL0);
    cord(0.2, 0.36, 0.014, 0.034, o.sash);
  }

  // Neck and head.
  t.sheet({
    rows: 2, cols: 9, closed: true, color: o.skin,
    point: (v, u) => [Math.sin(-u * 6.283) * lerp(0.05, 0.043, v), 1.47 + v * 0.11, Math.cos(u * 6.283) * lerp(0.05, 0.043, v) + v * 0.008],
    shade: () => 0.9, tie: (v) => [[ID.spine, 1 - v], [ID.head, v]],
  });
  t.sheet({ rows: 12, cols: 16, closed: true, color: o.skin, point: (v, u) => headAt(v, -u * Math.PI * 2), tie: ID.head });
  const stroke = (points: [number, number][], width: (v: number) => number, color: string, out = 0.003) => {
    const path = table(points.map((p, i) => [i / (points.length - 1), ...p]));
    t.sheet({
      rows: 6, cols: 1, color, tie: ID.head,
      point: (v, u) => {
        const [x, y] = path(v);
        return face(x, y + (u - 0.5) * width(v) / HEAD.tall, out);
      },
    });
  };
  if (!o.blank) {
    const old = !!o.beard;
    for (const s of [-1, 1]) {
      stroke([[s * 0.014, 0.6], [s * 0.04, 0.635], [s * 0.068, 0.615]], (v) => 0.013 * (1 - v * 0.75), o.brow ?? (old ? o.beard! : '#1c191b'));
      if (o.longBrows) t.sheet({ rows: 6, cols: 4, closed: true, color: o.brow ?? '#efece2', tie: ID.head, point: tube([[0, s * 0.052, HEAD.y + 0.172, 0.104, 0.01, 0.008], [0.4, s * 0.088, HEAD.y + 0.14, 0.094, 0.009, 0.008], [1, s * 0.094, HEAD.y + 0.045, 0.086, 0.002, 0.002]]) });
      // A long eye: lash line above, iris below.
      stroke([[s * 0.017, 0.5], [s * 0.038, 0.525], [s * 0.062, 0.522]], (v) => 0.004 + Math.sin(v * 3.14) * 0.007, '#191618', 0.0035);
      if (!old) stroke([[s * 0.031, 0.488], [s * 0.038, 0.49], [s * 0.045, 0.488]], (v) => Math.sin(v * 3.14) * 0.019, '#2b2220');
      t.solid(new THREE.SphereGeometry(0.02, 6, 5).scale(0.4, 1.1, 0.75).translate(s * 0.089, HEAD.y + 0.128, 0.004), o.skin, ID.head, () => 0.92);
    }
    t.solid(new THREE.ConeGeometry(0.014, 0.05, 4).rotateY(0.785).scale(0.8, 1, 1.1).rotateX(-0.16).translate(0, HEAD.y + 0.112, 0.109), o.skin, ID.head, () => 0.93);
    if (!o.mask) stroke([[-0.021, 0.212], [0, 0.206], [0.021, 0.212]], (v) => 0.003 + Math.sin(v * 3.14) * 0.005, '#8a4a3c');
  }
  if (o.blindfold) {
    t.sheet({
      rows: 3, cols: 20, closed: true, color: o.blindfold, tie: ID.head,
      point: (v, u) => headAt(0.44 + v * 0.2, -u * 6.283, 0.013 + Math.sin(v * 3.14) * 0.003),
      shade: (v, u) => 0.95 + Math.sin(v * 9 + u * 25) * 0.05,
    });
    for (const s of [-1, 1]) t.sheet({ rows: 6, cols: 1, color: o.blindfold, tie: (v) => [[ID.head, 1 - v * 0.6], [ID.hair0, v * 0.6]], shade: (v) => 1 - v * 0.1,
      point: (v, u) => [s * (0.015 + v * 0.055) + (u - 0.5) * 0.04, 1.68 - v * (s > 0 ? 0.34 : 0.26), -0.135 - Math.sin(v * 2.4) * 0.055] });
  }
  if (o.earring) t.solid(new THREE.TorusGeometry(0.017, 0.004, 5, 12).rotateY(Math.PI / 2).translate(0.097, HEAD.y + 0.088, 0.004), o.earring, ID.head);
  if (o.towel) {
    // A roll about the neck, then two flat ends.
    t.sheet({ rows: 18, cols: 7, closed: true, color: o.towel, tie: ID.spine, shade: (v, u) => 0.93 + Math.sin(v * 40 + u * 6) * 0.08,
      point: (v, u) => {
        const a = lerp(0.42, Math.PI * 2 - 0.42, v);
        const k = 0.1 + Math.cos(u * 6.283) * 0.026;
        return [Math.sin(a) * k * 1.12 * b, 1.475 - Math.max(0, Math.cos(a)) * 0.035 + Math.sin(u * 6.283) * 0.026, Math.cos(a) * k * b];
      } });
    for (const s of [-1, 1]) t.sheet({ rows: 7, cols: 2, color: (v) => (v > 0.8 && v < 0.93 ? new THREE.Color(o.sash) : new THREE.Color(o.towel)), tie: ID.spine,
      point: (v, u) => { const y = 1.45 - v * (s > 0 ? 0.3 : 0.24); const [w, d] = torso(y); const x = s * (0.05 + v * 0.03) + (u - 0.5) * 0.075; return [x, y, d * b * Math.sqrt(Math.max(0.1, 1 - (x / (w * b)) ** 2)) + 0.03]; } });
  }
  if (o.cords) {
    for (const s of [-1, 1]) {
      t.sheet({ rows: 14, cols: 5, closed: true, color: o.cords, tie: ID.spine,
        // From the top of one shoulder across the back to the other armpit.
        point: (v, u) => { const p = body(Math.PI - s * lerp(-1.15, 1.25, v), lerp(1.42, 1.2, v), 0.014); return [p[0] + Math.sin(u * 6.283) * 0.008, p[1] + Math.cos(u * 6.283) * 0.008, p[2]]; } });
      t.sheet({ rows: 10, cols: 5, closed: true, color: o.cords, tie: ID.spine,
        // Over the front of the shoulder.
        point: (v, u) => { const p = body(s * lerp(1.95, 1.05, v), 1.2 + Math.sin(v * 3.14) * 0.03 + v * 0.22, 0.02); return [p[0] + Math.sin(u * 6.283) * 0.008, p[1] + Math.cos(u * 6.283) * 0.008, p[2]]; } });
    }
    for (const s of [-1, 1]) t.solid(new THREE.TorusGeometry(0.03, 0.007, 4, 9).scale(1.4, 0.8, 1).rotateZ(s * 0.4).translate(s * 0.035, 1.315, -0.14), o.cords, ID.spine);
  }
  if (o.mask) {
    t.sheet({
      rows: 5, cols: 14, closed: true, color: o.mask, tie: ID.head,
      point: (v, u) => { const a = -u * 6.283; const p = headAt(0.02 + v * 0.34, a, 0.007); return v === 0 ? [p[0] * 1.3, p[1] - 0.05, p[2] * 0.95] : p; },
      shade: (v, u) => 0.9 + Math.sin(v * 12 + u * 9) * 0.1,
    });
  }

  if (o.hairStyle !== 'bald') {
    // The hairline is high over the brow, runs down before the ears and covers the nape.
    const line = (a: number) => lerp(lerp(0.77, 0.4, smooth(0.45, 1.25, a)), 0.16, smooth(1.35, 2.1, a));
    t.sheet({
      rows: 8, cols: 26, closed: true, color: o.hair, tie: ID.head,
      point: (v, u) => {
        let a = u * Math.PI * 2;
        if (a > Math.PI) a -= Math.PI * 2;
        const edge = line(Math.abs(a)) + (o.hairStyle === 'short' ? Math.sin(u * 60) * 0.03 : 0);
        return headAt(lerp(1, edge, v), -a, lerp(0.017, 0.009, v));
      },
      shade: (v, u) => 0.9 + Math.sin(u * 82) * 0.16 * v,
    });
  }
  if (o.hairStyle === 'knot') {
    t.solid(new THREE.SphereGeometry(0.047, 9, 7).scale(1, 1.15, 1).translate(0, 1.868, -0.045), o.hair, ID.head);
    t.solid(new THREE.CylinderGeometry(0.036, 0.043, 0.05, 8).translate(0, 1.825, -0.04), '#b08a3c', ID.head);
    t.solid(new THREE.CylinderGeometry(0.005, 0.005, 0.2, 5).rotateZ(Math.PI / 2).translate(0, 1.835, -0.04), '#d8c48a', ID.head);
  }
  if (o.hairStyle === 'knot' || o.hairStyle === 'long') {
    const wide = o.hairStyle === 'long' ? 0.105 : 0.062;
    const fall = (v: number): Tie => {
      const k = v * 3;
      const i = Math.min(2, Math.floor(k));
      const f = i < 2 ? smooth(0.6, 1, k - i) : 0;
      return [[ID[`hair${i}` as 'hair0'], 1 - f], [ID[`hair${Math.min(2, i + 1)}` as 'hair0'], f]];
    };
    const fallAt = table([[0, 1.78, -0.09], [0.33, 1.54, -0.13], [0.66, 1.34, -0.15], [1, 1.12, -0.155]]);
    t.sheet({
      rows: 10, cols: 10, closed: true, color: o.hair, tie: (v) => fall(v),
      point: (v, u) => {
        const [y, z] = fallAt(v);
        const a = u * 6.283;
        const w = wide * (0.75 + Math.sin(v * 2.6) * 0.45) * (1 - Math.pow(v, 5) * 0.95);
        return [Math.sin(a) * w, y - (v > 0.9 ? Math.cos(u * 31) * 0.03 : 0), z + Math.cos(a) * w * 0.34];
      },
      shade: (_v, u) => 0.88 + Math.sin(u * 50) * 0.18,
    });
    // A loose lock on each side of the face.
    for (const s of [-1, 1]) {
      const at = tube([[0, s * 0.082, 1.735, 0.05, 0.012, 0.014], [0.4, s * 0.099, 1.66, 0.055, 0.009, 0.013], [1, s * 0.09, o.hairStyle === 'long' ? 1.42 : 1.53, 0.085, 0.001, 0.001]]);
      t.sheet({ rows: 5, cols: 5, closed: true, color: o.hair, point: at, tie: ID.head });
    }
    if (o.ribbon) {
      for (const s of [-1, 1]) {
        t.sheet({
          rows: 9, cols: 1, color: o.ribbon, tie: (v) => fall(v * 0.7),
          point: (v, u) => { const [y, z] = fallAt(v * (s > 0 ? 0.72 : 0.6)); return [s * (0.012 + v * 0.05) + (u - 0.5) * 0.02, y + 0.03, z - 0.02 - Math.sin(v * 2.6) * 0.02]; },
          shade: (v) => 1 - v * 0.12,
        });
      }
    }
  }
  if (o.loops) {
    for (const s of [-1, 1]) {
      t.solid(new THREE.TorusGeometry(0.044, 0.015, 7, 16).scale(0.85, 1.15, 1).rotateZ(-s * 0.35).rotateY(s * 0.3).translate(s * 0.042, 1.862, -0.035), o.hair, ID.head);
      // Beads on a thread, beside the temple.
      for (let i = 0; i < 4; i++) t.solid(new THREE.SphereGeometry(i === 3 ? 0.011 : 0.007, 6, 5).translate(s * 0.118, 1.79 - i * 0.026, -0.01), i === 3 ? '#8fc4a6' : o.loops, ID.head);
      // A blossom where the pin comes out.
      for (let i = 0; i < 5; i++) t.solid(new THREE.SphereGeometry(0.011, 5, 4).scale(1, 1, 0.5).translate(Math.sin(i * 1.257) * 0.013, Math.cos(i * 1.257) * 0.013, 0).rotateY(s * 1.1).translate(s * 0.1, 1.812, 0.012), o.loops, ID.head);
    }
    t.solid(new THREE.CylinderGeometry(0.005, 0.005, 0.24, 5).rotateZ(Math.PI / 2).translate(0, 1.812, -0.01), o.loops, ID.head);
  }
  if (o.cape) {
    // Layers of straw, each with a ragged edge that stands off the one below.
    [[1.5, 0.52, 0.27], [1.51, 0.34, 0.25], [1.52, 0.17, 0.22]].forEach(([top, drop, wide], i) => t.sheet({
      rows: 5, cols: 46, closed: true, color: o.cape!, tie: ID.spine,
      point: (v, u) => {
        const a = u * 6.283;
        const k = lerp(0.062, wide, Math.pow(v, 0.55));
        const y = top - Math.pow(v, 1.35) * (drop + (v > 0.95 ? Math.sin(u * 151) * 0.035 : 0));
        // Open in front, so that the arms are free.
        const open = 1 - Math.max(0, Math.cos(a)) * 0.42;
        return [Math.sin(-a) * k * b, lerp(top, y, open), Math.cos(a) * k * 0.74 * b];
      },
      shade: (v, u) => 0.78 + i * 0.07 + Math.sin(u * 220) * 0.17 + v * 0.06,
    }));
  }
  if (o.beard) {
    t.sheet({ rows: 6, cols: 9, closed: true, color: o.beard, tie: (v) => [[ID.head, 1 - v * 0.3], [ID.spine, v * 0.3]], shade: (_v, u) => 0.92 + Math.sin(u * 44) * 0.1,
      point: tube([[0, 0, 1.59, 0.075, 0.045, 0.03], [0.4, 0, 1.52, 0.115, 0.042, 0.022], [1, 0, 1.31, 0.135, 0.002, 0.002]]) });
    for (const s of [-1, 1]) stroke([[s * 0.004, 0.265], [s * 0.022, 0.25], [s * 0.034, 0.17]], (v) => 0.013 - v * 0.007, o.beard, 0.006);
  }
  if (o.hat === 'straw') {
    const brim = table([[0, 0.002, 1.925], [0.12, 0.05, 1.895], [1, 0.34, 1.715]]);
    for (const under of [0, 1]) {
      t.sheet({
        rows: 6, cols: 22, closed: true, color: under ? '#6b5836' : '#b89b62', tie: ID.head,
        point: (v, u) => { const [r, y] = brim(v); return [Math.sin(u * 6.283) * r, y - under * 0.012, Math.cos(u * 6.283) * r + 0.005]; },
        shade: (v, u) => 0.9 + Math.sin(u * 138) * 0.07 - v * 0.08 + Math.sin(v * 24) * 0.04,
      });
    }
  }
  if (o.hat === 'hood') {
    t.sheet({
      rows: 9, cols: 20, color: o.trim, tie: (v) => [[ID.head, 1 - smooth(0.75, 1, v)], [ID.spine, smooth(0.75, 1, v)]],
      point: (v, u) => {
        const a = lerp(0.75, Math.PI * 2 - 0.75, u);
        if (v > 0.7) { const k = (v - 0.7) / 0.3; return [Math.sin(-a) * lerp(0.095, 0.2, k), lerp(1.56, 1.42, k), Math.cos(a) * lerp(0.095, 0.145, k)]; }
        const p = headAt(lerp(1, 0.12, v / 0.7), -a, 0.026);
        return [p[0], p[1], p[2] - 0.005];
      },
      shade: (v, u) => 0.92 + Math.sin(v * 14 + u * 5) * 0.08,
    });
  }
  if (o.hat === 'scholar') {
    // A stiff cap of black gauze with a wing on each side.
    const cap = '#15151b';
    t.sheet({ rows: 6, cols: 20, closed: true, color: cap, tie: ID.head, shade: (v, u) => 1 + Math.sin(u * 44 + v * 9) * 0.12,
      point: (v, u) => { const p = headAt(lerp(1, 0.66, v), -u * 6.283, 0.024); return [p[0], p[1] + 0.012, p[2]]; } });
    t.solid(new THREE.BoxGeometry(0.15, 0.1, 0.1).rotateX(-0.12).translate(0, 1.85, -0.05), cap, ID.head);
    for (const s of [-1, 1]) t.solid(new THREE.BoxGeometry(0.25, 0.012, 0.05).rotateZ(-s * 0.1).translate(s * 0.2, 1.775, -0.085), cap, ID.head);
  }
  if (o.hat === 'scarf') {
    const cloth = o.scarf ?? o.trim;
    const line = (a: number) => lerp(lerp(0.75, 0.52, smooth(0.5, 1.3, a)), 0.3, smooth(1.4, 2.3, a));
    t.sheet({
      rows: 7, cols: 22, closed: true, color: cloth, tie: ID.head,
      point: (v, u) => {
        const a = u < 0.5 ? u * 6.283 : (u - 1) * 6.283;
        return headAt(lerp(1, line(Math.abs(a)), v), -a, lerp(0.03, 0.021, v));
      },
      shade: (v, u) => 0.93 + Math.sin(v * 11 + Math.cos(u * 6.283) * 5) * 0.08,
    });
    // The knot at the nape and its two ends.
    t.solid(new THREE.SphereGeometry(0.03, 7, 5).translate(0, 1.635, -0.142), cloth, ID.head);
    for (const s of [-1, 1]) t.solid(new THREE.ConeGeometry(0.03, 0.13, 4).scale(1, 1, 0.3).rotateZ(s * 0.45).translate(s * 0.035, 1.575, -0.15), cloth, ID.head, () => 0.9);
  }
  if (o.apron) {
    t.sheet({
      rows: 8, cols: 8, color: o.apron,
      point: (v, u) => {
        const a = (u - 0.5) * lerp(1.7, 1.45, v);
        const y = 0.02 + v * 0.5;
        const d = 0.142 * b + y * (0.17 + (b - 1) * 0.1) + 0.03;
        return [Math.sin(a) * d, WAIST - y, Math.cos(a) * d * lerp(0.8, 0.86, v)];
      },
      shade: (v, u) => (v > 0.9 ? 0.82 : 0.98) + Math.sin(u * 19) * 0.04 * v,
      tie: (v, u) => {
        // One cloth across both front panels, so that it does not split with them.
        const left = smooth(0.15, 0.85, u);
        const hip = smooth(0.24, 0.02, v);
        const low = smooth(0.52, 0.92, v);
        if (hip > 0) return [[ID.hips, hip], [ID.frontR0, (1 - hip) * (1 - left)], [ID.frontL0, (1 - hip) * left]];
        return [[ID.frontR0, (1 - low) * (1 - left)], [ID.frontR1, low * (1 - left)], [ID.frontL0, (1 - low) * left], [ID.frontL1, low * left]];
      },
    });
  }
  if (o.coil) {
    // From the left shoulder to the right hip, four turns of it.
    for (let i = 0; i < 4; i++) {
      t.sheet({
        rows: 26, cols: 5, closed: true, color: o.coil, tie: (_v, _u, p) => waist(p[1]),
        point: (v, u) => {
          const a = v * Math.PI * 2;
          const y = 1.235 + Math.cos(a) * (0.215 + i * 0.006);
          const [w, d] = torso(y);
          const x = Math.cos(a) * 0.125 + (i - 1.5) * 0.019;
          const side = Math.sin(a);
          const z = side * (d * b * Math.sqrt(Math.max(0.12, 1 - Math.min(0.9, (x / (w * b)) ** 2))) + 0.024);
          const r = 0.0115;
          return [x + Math.sin(u * 6.283) * r, y + Math.cos(u * 6.283) * r * 0.6, z + Math.cos(u * 6.283) * r];
        },
        shade: (v, u) => 0.92 + Math.sin(v * 190 + u * 6.283) * 0.12,
      });
    }
  }
  if (o.shawl) {
    // Rough fur over the shoulders.
    t.sheet({
      rows: 5, cols: 30, closed: true, color: o.shawl, tie: ID.spine,
      point: (v, u) => {
        const a = u * 6.283;
        const k = lerp(0.07, 0.235, Math.pow(v, 0.7));
        return [Math.sin(-a) * k * b, 1.5 - Math.pow(v, 1.6) * 0.17 - (v > 0.9 ? Math.abs(Math.sin(u * 47)) * 0.07 : 0), Math.cos(a) * k * 0.72 * b];
      },
      shade: (v, u) => 0.85 + Math.sin(u * 94 + v * 7) * 0.16,
    });
  }
  if (o.beads) for (let i = 0; i < 17; i++) {
    const a = lerp(-2.2, 2.2, i / 16);
    const drop = Math.pow(Math.cos(a / 2.2 * 1.57), 0.8);
    const p = body(a * 0.62, 1.47 - drop * 0.25, 0.028);
    t.solid(new THREE.SphereGeometry(i === 8 ? 0.026 : 0.018, 6, 5).translate(...p), o.beads, ID.spine);
  }

  for (const s of [-1, 1]) {
    const R = s < 0;
    const arm = R ? ID.armR : ID.armL;
    const fore = R ? ID.foreR : ID.foreL;
    const hand = R ? ID.handR : ID.handL;
    const flap = R ? ID.sleeveR : ID.sleeveL;
    const x = REST.foreL[0] * s;
    const elbow = REST.foreL[1];
    const wrist = REST.handL[1];
    // One sleeve from collar to cuff, so that no joint shows.
    const w = 0.066 * b;
    const path = tube([
      [0, s * 0.1, 1.43, 0, 0.045 * b, 0.066 * b], [0.12, s * 0.15 * (0.5 + b / 2), 1.415, 0, 0.055 * b, 0.068 * b], [0.24, x, 1.34, 0, 0.056 * b, 0.066 * b],
      [0.55, x, elbow, 0, w * 0.88, 0.062 * b], [0.78, x, 1.0, 0, lerp(w * 0.72, 0.07, sleeve), lerp(0.05, 0.074, sleeve)],
      [1, x, wrist + 0.035, 0, lerp(0.036, 0.074, sleeve), lerp(0.038, 0.085, sleeve)],
    ]);
    const hang = 0.05 + sleeve * 0.24;
    const dyed = new THREE.Color();
    const cloth = o.sleeves ? new THREE.Color(o.sleeves) : robe;
    t.sheet({
      rows: 14, cols: 12, closed: true,
      color: (v) => (o.inky && R ? dyed.copy(v > 0.93 ? trim : cloth).lerp(INKED, smooth(0.66, 0.9, v) * 0.92) : o.stain ? dyed.copy(robe).lerp(stain, smooth(0.75 - (o.soak ?? 0) * 0.3, 1 - (o.soak ?? 0) * 0.28, v) * 0.9) : v > 0.93 ? trim : cloth),
      point: (v, u) => {
        const p = path(v, u);
        // The extra width hangs under the forearm.
        const k = smooth(0.55, 1, v) * Math.max(0, -Math.cos(u * 6.283));
        if (sleeve > 0) p[2] -= k * hang;
        return p;
      },
      shade: (v, u) => 0.94 + Math.sin(v * 34 + u * 6) * 0.05,
      tie: (v, u) => {
        if (v < 0.24) { const k = smooth(0.02, 0.22, v); return [[ID.spine, 1 - k], [arm, k]]; }
        const bend = smooth(0.47, 0.63, v);
        const loose = sleeve * smooth(0.6, 0.95, v) * Math.max(0, -Math.cos(u * 6.283));
        return [[arm, 1 - bend], [fore, bend * (1 - loose)], [flap, bend * loose]];
      },
    });
    if (o.waves && !(o.inky && R)) t.sheet({
      rows: 1, cols: 12, closed: true, color: o.waves.thread,
      point: (k, u) => {
        const v = 0.86 + k * 0.022;
        const p = path(v, u);
        p[0] = x + (p[0] - x) * 1.06;
        p[2] = p[2] * 1.05 - smooth(0.55, 1, v) * Math.max(0, -Math.cos(u * 6.283)) * hang * 1.03;
        return p;
      },
      tie: (_v, u) => { const loose = sleeve * 0.93 * Math.max(0, -Math.cos(u * 6.283)); return [[fore, 1 - loose], [flap, loose]]; },
    });
    if (o.patch && !R) t.sheet({ rows: 4, cols: 5, color: o.patch, shade: (v, u) => (v < 0.2 || v > 0.8 || u < 0.15 || u > 0.85 ? 0.7 : 1),
      point: (v, u) => { const p = path(0.36 + v * 0.17, 0.12 + u * 0.26); return [x + (p[0] - x) * 1.07, p[1], p[2] * 1.07]; }, tie: arm });
    if (o.cords) t.sheet({ rows: 2, cols: 9, closed: true, color: o.cords, point: tube([[0, x, 1.03, 0, 0.056 * b, 0.058 * b], [0.5, x, 1.018, 0, 0.061 * b, 0.063 * b], [1, x, 1.005, 0, 0.056 * b, 0.058 * b]]), tie: fore });
    if (sleeve < 0.2) t.sheet({ rows: 4, cols: 8, closed: true, color: o.trim, tie: fore, shade: (v) => 0.85 + Math.sin(v * 20) * 0.15,
      point: tube([[0, x, 1.03, 0, 0.051 * b, 0.053 * b], [1, x, wrist + 0.03, 0, 0.04 * b, 0.042 * b]]) });
    t.sheet({ rows: 1, cols: 7, closed: true, color: o.skin, point: tube([[0, x, 0.99, 0, 0.033, 0.035], [1, x, wrist - 0.01, 0, 0.026, 0.03]]), tie: fore });
    t.solid(new THREE.SphereGeometry(0.04, 8, 6).scale(0.8, 1.05, 1.05).translate(x, wrist - 0.035, 0.004), o.skin, hand);
    // The free hand points with two fingers, as sword dancers do.
    if (!R && !o.weapon && !o.blank) t.solid(limb(V(x, wrist - 0.05, 0.018), V(x, wrist - 0.155, 0.022), 0.017, 0.01, 5), o.skin, hand);
    if (o.legless || (o.blank && !R)) for (const f of [-0.024, 0, 0.024]) t.solid(limb(V(x, wrist - 0.05, f), V(x - s * 0.02, wrist - 0.17, f * 1.7), 0.011, 0.003, 4), o.skin, hand);
  }

  if (!o.legless) {
    const trousers = o.trousers ?? o.trim;
    const boots = o.boots ?? '#2a2422';
    for (const s of [-1, 1]) {
      const R = s < 0;
      const thigh = R ? ID.thighR : ID.thighL;
      const shin = R ? ID.shinR : ID.shinL;
      const foot = R ? ID.footR : ID.footL;
      const x = s * 0.09;
      t.sheet({
        rows: 9, cols: 9, closed: true, color: trousers, shade: (v) => 0.95 + Math.sin(v * 30) * 0.05,
        point: tube([[0, x, 0.98, 0, 0.088 * b, 0.092 * b], [0.35, x, 0.72, 0, 0.082 * b, 0.086 * b], [0.6, x, 0.51, 0, 0.068 * b, 0.07 * b], [0.8, x, 0.39, -0.004, 0.07 * b, 0.072 * b], [1, x, 0.29, 0, 0.05 * b, 0.052 * b]]),
        tie: (v) => { const k = smooth(0.52, 0.68, v); return [[thigh, 1 - k], [shin, k]]; },
      });
      t.sheet({
        rows: 5, cols: 9, closed: true, color: boots, shade: (v) => 0.95 + (v < 0.1 ? 0.5 : 0),
        point: tube([[0, x, 0.36, -0.002, 0.057 * b, 0.061 * b], [0.6, x, 0.17, 0, 0.044 * b, 0.049 * b], [1, x, 0.06, 0.002, 0.042 * b, 0.05 * b]]),
        tie: (v) => { const k = smooth(0.65, 0.95, v); return [[shin, 1 - k], [foot, k]]; },
      });
      const sole = table([[0, 0.02, 0.012, 0.03], [0.12, 0.036, 0.0, 0.07], [0.45, 0.04, 0.0, 0.082], [0.72, 0.046, 0.0, 0.052], [0.92, 0.032, 0.004, 0.042], [1, 0.01, 0.022, 0.034]]);
      t.sheet({
        rows: 8, cols: 8, closed: true, color: boots, tie: foot, shade: (_v, u) => (Math.cos(u * 6.283) < -0.5 ? 1.7 : 1),
        point: (v, u) => { const [w, lo, hi] = sole(v); const a = u * 6.283; return [x + Math.sin(a) * w * b, (lo + hi) / 2 + Math.cos(a) * (hi - lo) / 2, -0.06 + v * 0.255]; },
      });
    }
  }

  // Loose ends of the sash.
  for (const s of [-1, 1]) {
    t.sheet({
      rows: 9, cols: 1, color: o.sash, shade: (v) => (s > 0 ? 1 : 0.86) - v * 0.06,
      point: (v, u) => [0.055 + s * (0.018 + v * 0.04) + (u - 0.5) * (0.05 + v * 0.018), 1.02 - v * (s > 0 ? 0.68 : 0.58) - (v === 1 ? u * 0.05 : 0), -0.135 - v * 0.115 - (s > 0 ? 0.012 : 0)],
      tie: (v) => {
        const k = v * 3;
        const i = Math.min(2, Math.floor(k));
        const f = i < 2 ? smooth(0.6, 1, k - i) : 0;
        return [[ID[`sash${i}` as 'sash0'], 1 - f], [ID[`sash${Math.min(2, i + 1)}` as 'sash0'], f]];
      },
    });
  }
  t.solid(new THREE.SphereGeometry(0.032, 7, 5).scale(1.3, 0.8, 0.7).translate(0.05, 1.02, -0.135), o.sash, ID.hips);
  arm(t, o.weapon);
  return t.finish();
}

/** Weapons lie along +z from the right hand, except the bow, which stands along +z in the left. */
function arm(t: Tailor, kind: Outfit['weapon']) {
  const put = (g: THREE.BufferGeometry, color: string, shade?: (x: number, y: number, z: number) => number) => t.solid(g.translate(...(REST.handR as Vec)).translate(0, -0.035, 0), color, ID.heldR, shade);
  switch (kind) {
    case 'sabre': {
      // A broad curved blade, widest near its tip.
      const g = new THREE.BoxGeometry(0.012, 0.05, 0.86, 1, 1, 10).translate(0, 0, 0.54);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const k = (p.getZ(i) - 0.11) / 0.86;
        const wide = k > 0.99 ? 0.1 : 0.85 + Math.sin(k * 2.7) * 0.7;
        p.setY(i, p.getY(i) * wide + k * k * 0.15 + (k > 0.99 ? 0.03 : 0));
        if (p.getY(i) < k * k * 0.15) p.setX(i, p.getX(i) * 0.15);
      }
      g.computeVertexNormals();
      put(g, '#c9ccca');
      put(new THREE.CylinderGeometry(0.016, 0.018, 0.22, 6).rotateX(Math.PI / 2), '#3a2a22');
      put(new THREE.CylinderGeometry(0.055, 0.055, 0.014, 9).rotateX(Math.PI / 2).translate(0, 0, 0.11), '#5a5148');
      put(new THREE.TorusGeometry(0.03, 0.007, 4, 9).rotateY(Math.PI / 2).translate(0, 0, -0.14), '#5a5148');
      break;
    }
    case 'staff':
      put(new THREE.CylinderGeometry(0.02, 0.026, 1.8, 6).rotateX(Math.PI / 2).translate(0, 0, -0.13), '#5b4a3a', (_x, _y, z) => 0.9 + Math.sin(z * 21) * 0.1);
      put(boulder(1, 4, 0.5).scale(0.05, 0.05, 0.07).translate(0, 0.01, 0.78), '#5b4a3a');
      break;
    case 'pole': {
      // Flat mulberry wood, bent a little by the loads of forty years, with a peg at each end to hold the ropes.
      const g = new THREE.BoxGeometry(0.028, 0.062, 2, 1, 1, 12).translate(0, 0, 0.35);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const k = p.getZ(i) - 0.35;
        p.setY(i, p.getY(i) * (1 - k * k * 0.42) - k * k * 0.06);
      }
      g.computeVertexNormals();
      put(g, '#7a4f2e', (_x, _y, z) => 0.92 + Math.sin(z * 37) * 0.1);
      for (const z of [-0.6, 1.3]) {
        put(new THREE.CylinderGeometry(0.01, 0.01, 0.1, 5).translate(0, -0.03, z), '#4a2f1e');
        put(new THREE.CylinderGeometry(0.038, 0.038, 0.05, 7).rotateX(Math.PI / 2).translate(0, -0.048, z - Math.sign(z) * 0.045), '#c8b48a');
      }
      put(new THREE.CylinderGeometry(0.034, 0.034, 0.22, 7).rotateX(Math.PI / 2).scale(0.8, 1.1, 1).translate(0, 0, 0.35), '#5b6b72');
      break;
    }
    case 'broom': {
      put(new THREE.CylinderGeometry(0.016, 0.018, 1.45, 7).rotateX(Math.PI / 2).translate(0, 0, 0.12), '#a99a5c', (_x, _y, z) => (Math.abs(((z + 9) % 0.24) - 0.12) < 0.014 ? 0.65 : 1));
      // Bamboo twigs, bound twice, that spread flat.
      for (let i = 0; i < 26; i++) {
        const a = (i / 25 - 0.5) * 2;
        const lift = Math.sin(i * 2.4) * 0.03;
        put(limb(V(a * 0.02, lift * 0.4, 0.76), V(lift * 1.4, a * 0.2, 1.24 - a * a * 0.07 + Math.sin(i * 5.1) * 0.03), 0.009, 0.003, 3), i % 3 ? '#8b7442' : '#6d5a34');
      }
      for (const z of [0.8, 0.9]) put(new THREE.CylinderGeometry(0.036, 0.036, 0.03, 8).rotateX(Math.PI / 2).scale(1, 1 + (z - 0.8) * 4, 1).translate(0, 0, z), '#4b4233');
      break;
    }
    case 'swallows': {
      for (const side of [-1, 1]) {
        const [bone, at] = side < 0 ? [ID.handR, REST.handR] : [ID.handL, REST.handL];
        const lay = (g: THREE.BufferGeometry, color: string) => t.solid(g.translate(...(at as Vec)).translate(0, -0.035, 0), color, bone);
        const g = new THREE.BoxGeometry(0.01, 0.046, 0.46, 1, 1, 7).translate(0, 0, 0.32);
        const p = g.attributes.position;
        for (let i = 0; i < p.count; i++) {
          // Bent back like a wing.
          const k = (p.getZ(i) - 0.09) / 0.46;
          p.setY(i, p.getY(i) * (k > 0.99 ? 0.08 : 0.9 + Math.sin(k * 3) * 0.25) + k * k * 0.1);
        }
        g.computeVertexNormals();
        lay(g, '#d3d9d8');
        lay(new THREE.TorusGeometry(0.05, 0.009, 5, 9, Math.PI).rotateY(Math.PI / 2).translate(0, 0, 0.075), '#b08a3c');
        lay(new THREE.CylinderGeometry(0.015, 0.015, 0.15, 6).rotateX(Math.PI / 2), '#8f2a1f');
        lay(new THREE.TorusGeometry(0.022, 0.006, 4, 9).rotateY(Math.PI / 2).translate(0, 0, -0.095), '#b08a3c');
      }
      // One cord from ring to ring, which hangs in a bow between the hands.
      const [a, c] = [REST.handR, REST.handL];
      t.sheet({ rows: 18, cols: 4, closed: true, color: '#c9341f', tie: (v) => [[ID.handR, 1 - v], [ID.handL, v]],
        point: (v, u) => [lerp(a[0], c[0], v) + Math.sin(u * 6.283) * 0.007, a[1] - 0.035 - Math.sin(v * 3.14) * 0.32 + Math.cos(u * 6.283) * 0.007, a[2] - 0.1 + Math.cos(u * 6.283) * 0.005] });
      break;
    }
    case 'qinsword': {
      put(new THREE.BoxGeometry(0.01, 0.036, 0.92).translate(0, 0, 0.55), '#dbe0e2');
      put(new THREE.CylinderGeometry(0.013, 0.015, 0.2, 6).rotateX(Math.PI / 2), '#231f22');
      put(new THREE.SphereGeometry(0.019, 6, 5).translate(0, 0, -0.105), '#e6dcc6');
      // The zither, held by its head. It is hollow, and runs back from the left hand.
      const [x, y, z] = REST.handL;
      const wide = table([[0, 0.088], [0.12, 0.1], [0.2, 0.1], [0.3, 0.078], [0.4, 0.094], [0.72, 0.088], [0.8, 0.07], [0.9, 0.078], [1, 0.074]]);
      const lay = (g: THREE.BufferGeometry, color: string) => t.solid(g.translate(x, y - 0.035, z), color, ID.handL);
      t.sheet({ rows: 24, cols: 12, closed: true, color: '#4b231b', tie: ID.handL, shade: (v, u) => 0.95 + Math.sin(v * 70 + u * 4) * 0.06,
        point: (v, u) => { const a = u * 6.283; const end = v === 0 || v === 1 ? 0.02 : 1; const [c, q] = [Math.cos(a), Math.sin(a)]; return [x + q * 0.034 * end, y - 0.035 + Math.sign(c) * Math.pow(Math.abs(c), 0.45) * wide(v)[0] * end, z + 0.06 - v * 1.16]; } });
      // Thirteen marks of shell, the bridge, and no strings.
      for (let i = 0; i < 13; i++) lay(new THREE.SphereGeometry(i === 6 ? 0.009 : 0.006, 5, 4).scale(0.5, 1, 1).translate(0.031, 0.055, -0.12 - i * 0.072), '#efe7d6');
      lay(new THREE.BoxGeometry(0.02, 0.17, 0.016).translate(0.034, 0, -0.03), '#1d1618');
      lay(new THREE.CylinderGeometry(0.008, 0.02, 0.2, 5).translate(0.02, -0.16, -0.02), '#6f8f93');
      break;
    }
    case 'lamp':
    case 'coldlamp': {
      // A tall pole, with a paper lamp that hangs clear of it in front.
      const lit = kind === 'lamp';
      put(new THREE.CylinderGeometry(0.016, 0.021, 2.15, 6).rotateX(Math.PI / 2).translate(0, 0, -0.02), '#4a3226');
      put(new THREE.TorusGeometry(0.15, 0.011, 5, 10, Math.PI).rotateY(Math.PI / 2).rotateX(Math.PI / 2).translate(0, -0.15, 1.05), '#3a3330');
      const hang = 0.78;
      put(new THREE.CylinderGeometry(0.004, 0.004, 0.14, 3).rotateX(Math.PI / 2).translate(0, -0.3, hang + 0.2), '#3a3330');
      const paper = new THREE.LatheGeometry(Array.from({ length: 11 }, (_, i) => { const k = i / 10; return new THREE.Vector2(0.045 + Math.sin(k * Math.PI) * 0.082 + (i % 2) * 0.004, k * 0.26 - 0.13); }), 12);
      put(paper.rotateX(Math.PI / 2).translate(0, -0.3, hang), lit ? '#e0552c' : '#d9d0bd', (_x, _y, z) => (lit ? 2.7 - Math.abs(z - (REST.handR[2] + hang)) * 9 : 0.92));
      for (const s of [-1, 1]) put(new THREE.CylinderGeometry(0.052, 0.052, 0.022, 9).rotateX(Math.PI / 2).translate(0, -0.3, hang + s * 0.137), '#2a2422');
      put(new THREE.ConeGeometry(0.02, 0.16, 5).rotateX(Math.PI / 2).translate(0, -0.3, hang - 0.23), lit ? '#c9341f' : '#8d877a');
      break;
    }
    case 'tray': {
      const x = 0.16;
      put(new THREE.CylinderGeometry(0.2, 0.185, 0.02, 16).translate(x, 0.03, 0.05), '#5b3a28');
      put(new THREE.TorusGeometry(0.2, 0.009, 4, 18).rotateX(Math.PI / 2).translate(x, 0.045, 0.05), '#7a4d33');
      put(new THREE.SphereGeometry(0.066, 10, 7).scale(1, 0.82, 1).translate(x + 0.055, 0.095, 0.02), '#4d6a66');
      put(limb(V(x + 0.09, 0.09, 0.06), V(x + 0.13, 0.135, 0.12), 0.016, 0.009, 5), '#4d6a66');
      put(new THREE.TorusGeometry(0.042, 0.007, 4, 9, Math.PI).translate(x + 0.055, 0.145, 0.02), '#3a3330');
      put(new THREE.SphereGeometry(0.014, 5, 4).translate(x + 0.055, 0.155, 0.02), '#3a3330');
      for (const [cx, cz] of [[-0.09, 0.11], [-0.1, 0], [-0.02, -0.07]]) {
        put(new THREE.CylinderGeometry(0.027, 0.018, 0.04, 8, 1, true).translate(x + cx, 0.06, 0.05 + cz), '#efe7d6');
        put(new THREE.CircleGeometry(0.023, 8).rotateX(-Math.PI / 2).translate(x + cx, 0.073, 0.05 + cz), '#8a5a2c');
      }
      break;
    }
    case 'snuffer':
      // A candle snuffer as long as a spear.
      put(new THREE.CylinderGeometry(0.015, 0.02, 2.6, 6).rotateX(Math.PI / 2).translate(0, 0, 0.2), '#2f2a2c');
      put(new THREE.TorusGeometry(0.1, 0.013, 5, 9, Math.PI * 0.9).rotateY(Math.PI / 2).rotateX(Math.PI * 0.4).translate(0, -0.1, 1.5), '#4a4245');
      put(new THREE.LatheGeometry([[0.012, 0.3], [0.05, 0.26], [0.085, 0.14], [0.13, 0.02], [0.16, 0]].map(([r, y]) => new THREE.Vector2(r, y)), 12).translate(0, -0.44, 1.56), '#4a4245', (_x, y) => 0.75 + (y - 0.4) * 1.1);
      break;
    case 'sword':
      put(new THREE.BoxGeometry(0.008, 0.05, 0.98).translate(0, 0, 0.62), '#c9d0da');
      put(new THREE.BoxGeometry(0.03, 0.13, 0.03).translate(0, 0, 0.12), '#3c404a');
      put(new THREE.CylinderGeometry(0.017, 0.015, 0.2, 6).rotateX(Math.PI / 2), '#2a2c33');
      break;
    case 'longbrush':
      put(new THREE.CylinderGeometry(0.022, 0.019, 1.05, 8).rotateX(Math.PI / 2).translate(0, 0, 0.27), '#7d2a22');
      for (const z of [-0.24, 0.7, 0.78]) put(new THREE.CylinderGeometry(0.031, 0.031, 0.03, 9).rotateX(Math.PI / 2).translate(0, 0, z), '#d9cfb0');
      put(new THREE.TorusGeometry(0.03, 0.005, 4, 9).rotateY(Math.PI / 2).translate(0, 0, -0.29), '#b4322a');
      put(new THREE.LatheGeometry([[0.026, 0], [0.066, 0.09], [0.074, 0.17], [0.056, 0.27]].map(([r, y]) => new THREE.Vector2(r, y)), 11).rotateX(Math.PI / 2).translate(0, 0, 0.8), '#cfd3d8');
      put(new THREE.LatheGeometry([[0.057, 0.265], [0.036, 0.36], [0.013, 0.44], [0.001, 0.52]].map(([r, y]) => new THREE.Vector2(r, y)), 11).rotateX(Math.PI / 2).translate(0, 0, 0.8), '#0e0e13');
      break;
    case 'seal': {
      // Held by the knob on its back, with the cut face away from the hand.
      put(boulder(1, 9, 0.35).scale(0.13, 0.13, 0.1).translate(0, 0, 0.08), '#8d8674');
      put(new THREE.BoxGeometry(0.5, 0.5, 0.48).translate(0, 0, 0.38), '#a39b87', (x, y) => 0.9 + (x + y) * 0.12);
      put(new THREE.BoxGeometry(0.47, 0.47, 0.03).translate(0, 0, 0.63), '#b3261c');
      const cut = (x: number, y: number, w: number, h: number) => put(new THREE.BoxGeometry(w, h, 0.012).translate(x, y, 0.645), '#ead9c4');
      for (const s of [-1, 1]) {
        cut(s * 0.2, 0, 0.025, 0.42);
        cut(0, s * 0.2, 0.42, 0.025);
        cut(s * 0.09, -0.02, 0.028, 0.25);
      }
      for (const y of [-0.1, 0.02, 0.13]) cut(0, y, 0.24, 0.026);
      break;
    }
    case 'brush':
    case 'drybrush':
      put(new THREE.CylinderGeometry(0.03, 0.026, 1.7, 8).rotateX(Math.PI / 2).translate(0, 0, 0.32), '#4a3226');
      if (kind === 'drybrush') put(new THREE.CylinderGeometry(0.026, 0.022, 0.52, 8).rotateX(Math.PI / 2).translate(0, 0, -0.76), '#4a3226');
      for (const z of [-0.5, 1.05, 1.18]) put(new THREE.CylinderGeometry(0.04, 0.04, 0.045, 9).rotateX(Math.PI / 2).translate(0, 0, z), '#b08a3c');
      put(new THREE.LatheGeometry([[0.035, 0], [0.085, 0.1], [0.1, 0.22], [0.08, 0.36]].map(([r, y]) => new THREE.Vector2(r, y)), 11).rotateX(Math.PI / 2).translate(0, 0, 1.2), '#efe7d6');
      put(new THREE.LatheGeometry([[0.08, 0.36], [0.05, 0.48], [0.018, 0.58], [0.001, 0.68]].map(([r, y]) => new THREE.Vector2(r, y)), 11).rotateX(Math.PI / 2).translate(0, 0, 1.2), kind === 'brush' ? '#17161a' : '#d8cdb4');
      // Never wet: the hairs stand apart.
      if (kind === 'drybrush') for (let i = 0; i < 11; i++) put(limb(V(Math.sin(i * 0.571) * 0.07, Math.cos(i * 0.571) * 0.07, 1.5), V(Math.sin(i * 0.571) * (0.07 + (i % 3) * 0.018), Math.cos(i * 0.571) * (0.07 + (i % 3) * 0.018), 1.74 + (i % 4) * 0.03), 0.012, 0.002, 3), '#c9bd9f');
      break;
    case 'bow': {
      const [hx, hy] = REST.handL;
      const y = hy - 0.035;
      // The belly faces the archer, who is towards +y from the hand.
      const stave = table([[0, 0.13, -0.68], [0.08, 0.115, -0.6], [0.3, 0.0, -0.33], [0.5, 0.0, 0], [0.7, 0.0, 0.33], [0.92, 0.115, 0.6], [1, 0.13, 0.68]]);
      t.sheet({ rows: 18, cols: 5, closed: true, color: '#4a3226', tie: ID.heldL,
        point: (v, u) => { const [d, z] = stave(v); const r = 0.009 + Math.sin(v * 3.14) * 0.012; return [hx + Math.sin(u * 6.283) * r, y + d + Math.cos(u * 6.283) * r, z]; } });
      for (const s of [-1, 1]) {
        t.sheet({ rows: 1, cols: 3, closed: true, color: '#d8cfb8', tie: (v) => [[v ? ID.nock : ID.heldL, 1]],
          point: (v, u) => [hx + Math.sin(u * 6.283) * 0.004, y + lerp(0.125, 0.185, v), lerp(s * 0.64, 0, v) + Math.cos(u * 6.283) * 0.004] });
      }
      const n = REST.arrow;
      t.solid(new THREE.CylinderGeometry(0.007, 0.007, 0.78, 4).translate(n[0], n[1] - 0.39, 0), '#6b5836', ID.arrow);
      t.solid(new THREE.ConeGeometry(0.018, 0.07, 4).rotateX(Math.PI).translate(n[0], n[1] - 0.81, 0), '#8a8d8c', ID.arrow);
      t.solid(box(0.05, 0.11, 0.004, n[0], n[1] - 0.07, 0), '#efe7d6', ID.arrow);
      t.solid(new THREE.CylinderGeometry(0.05, 0.042, 0.46, 8).rotateZ(-0.45).translate(-0.05, 1.27, -0.17), '#4a3226', ID.spine);
      for (let i = 0; i < 4; i++) t.solid(new THREE.CylinderGeometry(0.018, 0.012, 0.12, 4).rotateZ(-0.45).translate(0.055 + (i % 2) * 0.03, 1.52 + i * 0.01, -0.185 + (i > 1 ? 0.03 : 0)), '#efe7d6', ID.spine);
      break;
    }
  }
}

/** The same skeleton dressed as piled boulders. */
function stoneman(o: Outfit) {
  const t = new Tailor();
  const stone = o.robe || '#85847d';
  const moss = o.trim || '#73806a';
  let seed = 1;
  const rock = (x: number, y: number, z: number, sx: number, sy: number, sz: number, bone: number, color = stone) => {
    const g = boulder(1, seed++ * 5.3, 0.42).scale(sx, sy * 1.25, sz).translate(x, y, z);
    g.computeVertexNormals();
    t.solid(g, color, bone, (_x, h) => 0.82 + h * 0.16);
  };
  rock(0, 0.98, 0, 0.25, 0.19, 0.21, ID.hips);
  rock(0, 1.29, -0.02, 0.35, 0.27, 0.26, ID.spine);
  rock(0.13, 1.47, -0.1, 0.19, 0.14, 0.17, ID.spine, moss);
  rock(-0.16, 1.45, -0.08, 0.17, 0.13, 0.15, ID.spine);
  rock(0, 1.63, 0.09, 0.14, 0.12, 0.14, ID.head);
  rock(0, 1.69, 0.13, 0.13, 0.045, 0.1, ID.head, moss);
  for (const s of [-1, 1]) {
    const R = s < 0;
    const x = s * 0.24;
    rock(s * 0.29, 1.41, 0, 0.165, 0.15, 0.17, R ? ID.armR : ID.armL);
    rock(x, 1.23, 0, 0.1, 0.15, 0.115, R ? ID.armR : ID.armL);
    rock(x, 1.01, 0, 0.14, 0.17, 0.145, R ? ID.foreR : ID.foreL);
    rock(x, 0.81, 0.01, 0.175, 0.15, 0.175, R ? ID.handR : ID.handL);
    rock(s * 0.13, 0.74, 0, 0.14, 0.2, 0.15, R ? ID.thighR : ID.thighL);
    rock(s * 0.13, 0.32, 0, 0.145, 0.2, 0.155, R ? ID.shinR : ID.shinL);
    rock(s * 0.13, 0.07, 0.05, 0.155, 0.075, 0.21, R ? ID.footR : ID.footL);
    t.solid(new THREE.OctahedronGeometry(0.026).scale(1.4, 0.7, 1).translate(s * 0.05, 1.64, 0.225), '#ff5a2a', ID.head);
  }
  if (o.weapon === 'seal') {
    // Snow on the shoulders, and a stele on the back.
    for (const s of [-1, 1]) rock(s * 0.29, 1.54, 0, 0.13, 0.045, 0.14, s < 0 ? ID.armR : ID.armL, moss);
    t.solid(new THREE.BoxGeometry(0.62, 1.05, 0.13).rotateX(0.14).translate(0, 1.36, -0.31), '#30343e', ID.spine, (_x, y) => 0.7 + y * 0.3);
    t.solid(new THREE.BoxGeometry(0.72, 0.1, 0.22).rotateX(0.14).translate(0, 1.9, -0.23), moss, ID.spine);
    arm(t, 'seal');
    return t.finish();
  }
  // A seal on the chest that the player learns to aim for.
  t.solid(new THREE.CircleGeometry(0.1, 14).translate(0, 1.32, 0.262), '#c9341f', ID.spine);
  t.solid(new THREE.RingGeometry(0.118, 0.134, 16).translate(0, 1.32, 0.258), '#c9341f', ID.spine);
  return t.finish();
}

const cache = new Map<string, THREE.BufferGeometry>();
export function dress(key: string, o: Outfit) {
  let g = cache.get(key);
  if (!g) cache.set(key, (g = o.stone ? stoneman(o) : person(o)));
  return g;
}

export const OUTFITS: Record<string, Outfit> = {
  player: { robe: '#39455a', trim: '#e6dcc6', sash: '#c9341f', skin: '#dcb893', hair: '#1f1c20', trousers: '#4a4a50', hairStyle: 'knot', ribbon: '#c9341f', skirt: 0.76, sleeve: 0.8, collar: '#b8352a', inky: true, jade: '#8fc4a6', waves: { thread: '#d9b25a', near: '#5f86a0', far: '#2f5672' } },
  bandit: { robe: '#7d5f45', trim: '#3d3029', sash: '#4a3a2c', skin: '#b98d68', hair: '#2a2220', inner: '#5a4636', trousers: '#51463c', hat: 'straw', hairStyle: 'short', mask: '#3d3029', weapon: 'sabre', skirt: 0.36, sleeve: 0.16, sleeves: '#e8e1d0', bulk: 1.14, cape: '#a08a58' },
  archer: { robe: '#69704d', trim: '#4b5138', sash: '#3d3029', skin: '#b98d68', hair: '#2a2220', inner: '#8a8462', trousers: '#4d463a', hat: 'scarf', scarf: '#3f4636', mask: '#e8e1d0', hairStyle: 'short', weapon: 'bow', skirt: 0.4, sleeve: 0.16, sleeves: '#e8e1d0' },
  wraith: { robe: '#a9bcc2', trim: '#7e969e', sash: '#5f7a84', skin: '#cfd8d6', hair: '#17171c', hairStyle: 'long', legless: true, skirt: 1, sleeve: 1, blank: true, stain: '#2c4048', torn: true },
  shade: { robe: '#efe9da', trim: '#d5cdb9', sash: '#b9b09b', skin: '#f2eddf', hair: '#cfc7b4', hairStyle: 'short', weapon: 'sabre', skirt: 0.62, sleeve: 0.35, blank: true, stain: '#3a383c', torn: true, trousers: '#8d877a' },
  abbot: { robe: '#f0eadb', trim: '#b8ae97', sash: '#1f1d22', skin: '#f3eee1', hair: '#ffffff', hairStyle: 'bald', weapon: 'brush', skirt: 0.92, sleeve: 0.95, blank: true, trousers: '#d5cdb9', stain: '#1c1b20', beads: '#1f1d22' },
  guardian: { robe: '', trim: '', sash: '', skin: '', hair: '', stone: true },
  elder: { robe: '#6d6f6a', trim: '#e6dcc6', sash: '#3f4a55', skin: '#cda67f', hair: '#d9d6cc', hairStyle: 'knot', beard: '#e3e0d6', weapon: 'staff', skirt: 0.88, sleeve: 0.9, inky: true, jade: '#a9bfae' },
  ferryman: { robe: '#5f6b70', trim: '#8c8571', sash: '#8a7558', skin: '#b98d68', hair: '#6d6862', hat: 'straw', hairStyle: 'short', trousers: '#7d7564', skirt: 0.34, sleeve: 0.05, cape: '#94845c' },
  healer: { robe: '#8fa88f', trim: '#efe7d6', sash: '#d9a07f', skin: '#dfbe9b', hair: '#1f1c20', hairStyle: 'long', ribbon: '#d9a07f', skirt: 0.9, sleeve: 0.8, loops: '#d8b25c', jade: '#7fb59a', collar: '#d9a07f', waves: { thread: '#efe0b0', near: '#5f8f78', far: '#76a08a' } },
  cook: { robe: '#a0674c', trim: '#e6dcc6', sash: '#e6dcc6', skin: '#d3a77f', hair: '#2a2422', hairStyle: 'knot', skirt: 0.8, sleeve: 0.12, bulk: 1.1 },
  watchman: { robe: '#4f565c', trim: '#a08a5e', sash: '#7c3227', skin: '#b98d68', hair: '#3a3634', hairStyle: 'knot', beard: '#4a4542', trousers: '#4a4a50', weapon: 'staff', skirt: 0.5, sleeve: 0.1, bulk: 1.08 },
  // Doors of three houses.
  sleeve: { robe: '#4a3a40', trim: '#e8e1d0', sash: '#8a7558', skin: '#c99f78', hair: '#8d8780', inner: '#efe7d6', hairStyle: 'knot', ribbon: '#e8e1d0', skirt: 0.86, sleeve: 0.95, sleeves: '#f1ecdf', bulk: 1.08, stain: '#1f1d22', collar: '#efe7d6' },
  borrower: { robe: '#17161a', trim: '#4b464f', sash: '#7c3227', skin: '#ded3c4', hair: '#17161a', inner: '#3a363e', hat: 'scholar', hairStyle: 'long', beard: '#17161a', skirt: 0.95, sleeve: 1, stain: '#0c0b0e', soak: 1, inky: true },
  beggar: { robe: '#7d745f', trim: '#5f5746', sash: '#8a7558', skin: '#a97a55', hair: '#b7b0a2', hairStyle: 'short', beard: '#c9c2b4', trousers: '#6a604f', weapon: 'staff', coil: '#a08a58', skirt: 0.4, sleeve: 0.1, stain: '#4a4438', torn: true },
  // The player, as the player would rather not be seen.
  demon: { robe: '#17161b', trim: '#5a1f1a', sash: '#c9341f', skin: '#cfc8bd', hair: '#0f0e12', trousers: '#17161b', hairStyle: 'knot', ribbon: '#c9341f', skirt: 0.76, sleeve: 0.8, collar: '#b8352a', inky: true, weapon: 'sword', stain: '#c9341f' },
  // Lantern Gorge.
  lamplighter: { robe: '#8a5a3a', trim: '#3d3a44', sash: '#c98a3a', skin: '#c99f78', hair: '#d9d6cc', inner: '#d9cdb4', hat: 'scarf', scarf: '#3d3a44', hairStyle: 'short', beard: '#e3e0d6', trousers: '#4d4a50', weapon: 'lamp', skirt: 0.58, sleeve: 0.28 },
  tea: { robe: '#5f7f78', trim: '#33474a', sash: '#c9783f', skin: '#d3a77f', hair: '#57504e', inner: '#efe0c4', hat: 'scarf', scarf: '#b5532f', hairStyle: 'short', apron: '#e2d3b4', weapon: 'tray', skirt: 0.84, sleeve: 0.08, bulk: 1.12 },
  bridgekeeper: { robe: '#4d5a4c', trim: '#b08f5a', sash: '#7c3227', skin: '#a97a55', hair: '#2a2422', inner: '#c9b78f', hairStyle: 'knot', ribbon: '#7c3227', trousers: '#5d5346', weapon: 'staff', coil: '#c2a469', skirt: 0.4, sleeve: 0, bulk: 1.16 },
  // Tall, slow and without a face. It reaches for lamps with a candle snuffer as long as a spear.
  snuffer: { robe: '#4b464f', trim: '#38343c', sash: '#6b6068', skin: '#17161a', hair: '#17161a', inner: '#25232a', hat: 'hood', hairStyle: 'short', blank: true, weapon: 'snuffer', skirt: 0.92, sleeve: 0.9, stain: '#c4b7a8', torn: true, trousers: '#38343c' },
  // The daughter who stopped lighting the tower. Half of her has been rubbed out, and she carries a cold lamp.
  lastlamp: { robe: '#23222b', trim: '#8f3a22', sash: '#c9541f', skin: '#e6d2bb', hair: '#141318', inner: '#8f3a22', hairStyle: 'long', ribbon: '#c9541f', loops: '#c98a3a', weapon: 'coldlamp', skirt: 0.92, sleeve: 1, stain: '#efe7d6', torn: true, trousers: '#23222b' },
  // The Inkstone.
  draft: { robe: '#a9b1c0', trim: '#33363f', sash: '#a33328', skin: '#d3d6da', hair: '#22242a', inner: '#e4e8ee', hairStyle: 'knot', ribbon: '#a33328', weapon: 'sword', skirt: 0.62, sleeve: 0.4, trousers: '#5b606b', sketch: true },
  sealer: { robe: '#4d525f', trim: '#dfe7f1', sash: '', skin: '', hair: '', stone: true, weapon: 'seal' },
  // He has traced every stroke and drawn none, and the ink has climbed up his sleeves.
  copyist: { robe: '#d5dbe3', trim: '#4a5468', sash: '#3a4256', skin: '#e2d9cd', hair: '#1b1b21', inner: '#f2f3f4', hat: 'scholar', hairStyle: 'long', beard: '#25252c', weapon: 'longbrush', skirt: 0.92, sleeve: 0.95, stain: '#12131a', soak: 1, trousers: '#4a5468' },
  // The hidden masters, as src/lore/masters.ts describes them.
  leisandan: { robe: '#8a6f4d', trim: '#5a4632', sash: '#4c6470', skin: '#b07f58', hair: '#8b867d', inner: '#cdbf9f', hairStyle: 'knot', beard: '#b9b4a8', trousers: '#6a604f', boots: '#c0a266', weapon: 'pole', skirt: 0.34, sleeve: 0.04, bulk: 1.24, towel: '#ebe5d6' },
  kuzhu: { robe: '#8d8f8c', trim: '#6b6d6c', sash: '#5c5a57', skin: '#d6b08c', hair: '#d9d6cc', inner: '#e4dfd2', hairStyle: 'bald', brow: '#bdb9b0', beads: '#5b3a28', trousers: '#77756f', boots: '#55524d', weapon: 'broom', skirt: 0.84, sleeve: 0.6, bulk: 0.95, patch: '#a88a5c' },
  yanjiu: { robe: '#2f3d3f', trim: '#c9341f', sash: '#c9341f', skin: '#d9ae86', hair: '#17151a', inner: '#efe7d6', hairStyle: 'knot', ribbon: '#c9341f', trousers: '#23282c', boots: '#1d1a1c', weapon: 'swallows', skirt: 0.46, sleeve: 0, sleeves: '#efe7d6', bulk: 0.96, cords: '#c9341f', earring: '#e0b64a', jade: '#d98a3a' },
  liuwuxian: { robe: '#dfe3df', trim: '#7d9298', sash: '#5f767d', skin: '#dcbd9d', hair: '#201e24', inner: '#f2efe6', hairStyle: 'long', blindfold: '#f6f3ea', trousers: '#aab4b4', weapon: 'qinsword', skirt: 0.92, sleeve: 0.85, stain: '#8fa5ab', collar: '#5f767d' },
  lubushu: { robe: '#4f5a6b', trim: '#e6dcc6', sash: '#23262e', skin: '#cfa681', hair: '#e6e3da', inner: '#efe7d6', hat: 'scholar', hairStyle: 'short', beard: '#eeebe2', brow: '#f2f0e8', longBrows: true, trousers: '#6d6f74', weapon: 'drybrush', skirt: 0.92, sleeve: 0.95, bulk: 0.88, inky: true },
  porter: { robe: '#8c7f62', trim: '#5b5141', sash: '#5f6b70', skin: '#c4976f', hair: '#1f1c20', hat: 'scarf', scarf: '#5f6b70', hairStyle: 'short', trousers: '#5d5a52', skirt: 0.3, sleeve: 0 },
  weaver: { robe: '#5d7391', trim: '#efe7d6', sash: '#c98a6a', skin: '#dfbe9b', hair: '#4a4542', hairStyle: 'knot', ribbon: '#c98a6a', skirt: 0.9, sleeve: 0.45, collar: '#c98a6a', waves: { thread: '#efe7d6', near: '#2f4a72', far: '#44608a' } },
};
