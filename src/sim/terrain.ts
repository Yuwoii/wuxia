import { clamp, dist2, fbm, lerp, makeRng, smooth } from './math';
import { ISLAND, LAKE, PATHS, SHRINES, SPAWNS, VILLAGE, type Building, type Mesa, BUILDINGS, MESAS, PROPS } from './level';

export const WORLD_SIZE = 560;
export const CELLS = 224;
export const CELL = WORLD_SIZE / CELLS;
const HALF = WORLD_SIZE / 2;
const N = CELLS + 1;

function segmentDistance(px: number, pz: number, ax: number, az: number, bx: number, bz: number) {
  const dx = bx - ax;
  const dz = bz - az;
  const t = clamp(((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz), 0, 1);
  return dist2(px, pz, ax + dx * t, az + dz * t);
}

export function pathDistance(x: number, z: number) {
  let best = Infinity;
  for (const path of PATHS) {
    for (let i = 1; i < path.length; i++) {
      best = Math.min(best, segmentDistance(x, z, path[i - 1][0], path[i - 1][1], path[i][0], path[i][1]));
    }
  }
  return best;
}

function shape(x: number, z: number) {
  const rough = fbm(x / 46 + 3, z / 46 - 8) - 0.5;
  const fine = fbm(x / 13, z / 13, 3) - 0.5;
  const calm = smooth(2, 16, pathDistance(x, z));
  let h = 4 + 6 * smooth(130, -60, z) + rough * lerp(5, 13, calm) + fine * 1.6 * calm;
  h = Math.max(h, 1.6);

  // The village sits on a level terrace.
  h = lerp(4, h, smooth(36, 62, dist2(x, z, VILLAGE.x, VILLAGE.z)));

  // Lake basin with an island in it.
  const lakeD = dist2(x, z, LAKE.x, LAKE.z) + (fbm(x / 30, z / 30, 2) - 0.5) * 16;
  h = lerp(-7, h, smooth(LAKE.r - 14, LAKE.r + 12, lakeD));
  h = lerp(2.2, h, smooth(ISLAND.r - 3, ISLAND.r + 19, dist2(x, z, ISLAND.x, ISLAND.z)));

  // The river the ferry crosses closes off the south.
  h = lerp(h, -7, smooth(204, 224, z + rough * 8));

  // Steep hills close off the other sides.
  const edge = Math.max(Math.abs(x), -z);
  h += smooth(214, 268, edge + rough * 24) * 74 * smooth(236, 190, z);

  for (const s of SHRINES) {
    if (s.top !== undefined) continue;
    h = lerp(s.level, h, smooth(15, 30, dist2(x, z, s.x, s.z)));
  }
  return h;
}

export class Terrain {
  readonly heights = new Float32Array(N * N);

  constructor() {
    for (let j = 0; j < N; j++) {
      for (let i = 0; i < N; i++) this.heights[j * N + i] = shape(i * CELL - HALF, j * CELL - HALF);
    }
  }

  /** Height of the drawn triangles, so feet meet the visible ground. */
  height(x: number, z: number) {
    const gx = clamp((x + HALF) / CELL, 0, CELLS - 0.001);
    const gz = clamp((z + HALF) / CELL, 0, CELLS - 0.001);
    const i = Math.floor(gx);
    const j = Math.floor(gz);
    const fx = gx - i;
    const fz = gz - j;
    const a = this.heights[j * N + i];
    const b = this.heights[j * N + i + 1];
    const c = this.heights[(j + 1) * N + i];
    const d = this.heights[(j + 1) * N + i + 1];
    return fx + fz <= 1 ? a + (b - a) * fx + (c - a) * fz : d + (c - d) * (1 - fx) + (b - d) * (1 - fz);
  }

  slope(x: number, z: number): [number, number] {
    const e = 0.8;
    return [
      (this.height(x + e, z) - this.height(x - e, z)) / (2 * e),
      (this.height(x, z + e) - this.height(x, z - e)) / (2 * e),
    ];
  }
}

/** Position in a building's own axes. */
export function toLocal(b: Building, x: number, z: number): [number, number] {
  const c = Math.cos(b.yaw);
  const s = Math.sin(b.yaw);
  const dx = x - b.x;
  const dz = z - b.z;
  return [dx * c - dz * s, dx * s + dz * c];
}

export function roofHeight(b: Building, lz: number) {
  return b.base + lerp(b.ridge, b.eave, clamp(Math.abs(lz) / (b.d / 2), 0, 1));
}

export interface Solid {
  /** Height of the surface at the point, or undefined when the point is outside it. */
  topAt(x: number, z: number): number | undefined;
  /** Nothing below this height collides. Floating rocks use it. */
  bottom: number;
  x: number;
  z: number;
  reach: number;
}

const mesaSolid = (m: Mesa): Solid => ({
  x: m.x,
  z: m.z,
  reach: m.r,
  bottom: m.bottom ?? -Infinity,
  topAt: (x, z) => (dist2(x, z, m.x, m.z) < m.r ? m.top : undefined),
});

const buildingSolid = (b: Building): Solid => ({
  x: b.x,
  z: b.z,
  reach: Math.hypot(b.w, b.d) / 2,
  bottom: -Infinity,
  topAt: (x, z) => {
    const [lx, lz] = toLocal(b, x, z);
    return Math.abs(lx) < b.w / 2 && Math.abs(lz) < b.d / 2 ? roofHeight(b, lz) : undefined;
  },
});

/** Props stand on the village terrace, which is level. */
const TERRACE = 4;
const propSolids = PROPS.flatMap((p) => (p.r ? [mesaSolid({ x: p.x, z: p.z, r: p.r, top: TERRACE + (p.h ?? 1) })] : []));

export const SOLIDS: Solid[] = [...MESAS.map(mesaSolid), ...BUILDINGS.map(buildingSolid), ...propSolids];

export interface Bamboo {
  x: number;
  y: number;
  z: number;
  turn: number;
  scale: number;
}

/** 0..1, how deep in the bamboo forest a place is. */
export function forest(x: number, z: number) {
  const d = Math.min(dist2(x, z, -92, 62), dist2(x, z, -62, 48) + 14, dist2(x, z, -112, 20) + 16);
  return smooth(64, 34, d + (fbm(x / 22 + 5, z / 22, 2) - 0.5) * 34);
}

const STEM = 0.14;
const BUCKET = 4;

/** Bamboo stems, looked up by place so that the player bumps into them. */
export class Grove {
  readonly stems: Bamboo[] = [];
  private readonly buckets = new Map<number, Bamboo[]>();

  constructor(t: Terrain) {
    const rng = makeRng(55);
    for (let i = 0; i < 5200; i++) {
      const x = -175 + rng() * 165;
      const z = -20 + rng() * 150;
      if (rng() > forest(x, z) * 0.62) continue;
      const y = t.height(x, z);
      if (y < 1.5 || pathDistance(x, z) < 3.4) continue;
      if (SHRINES.some((s) => dist2(x, z, s.x, s.z) < 17) || SPAWNS.some((s) => dist2(x, z, s.x, s.z) < 4.5)) continue;
      if (SOLIDS.some((s) => dist2(x, z, s.x, s.z) < s.reach + 2) || this.near(x, z, 1.3)) continue;
      const stem = { x, y, z, turn: rng() * 6.28, scale: 0.85 + rng() * 0.5 };
      this.stems.push(stem);
      const key = this.key(x, z);
      const list = this.buckets.get(key);
      if (list) list.push(stem);
      else this.buckets.set(key, [stem]);
    }
  }

  private key(x: number, z: number) {
    return Math.floor((x + 300) / BUCKET) * 1000 + Math.floor((z + 300) / BUCKET);
  }

  /** The closest stem within r, if any. */
  near(x: number, z: number, r: number): Bamboo | null {
    for (let i = -1; i <= 1; i++) {
      for (let j = -1; j <= 1; j++) {
        for (const s of this.buckets.get(this.key(x + i * BUCKET, z + j * BUCKET)) ?? []) if (dist2(x, z, s.x, s.z) < r) return s;
      }
    }
    return null;
  }

  /** Pushes a body of radius r out of a stem. */
  push(body: { x: number; y: number; z: number }, r: number) {
    const s = this.near(body.x, body.z, r + STEM);
    if (!s || body.y > s.y + 9 * s.scale) return;
    const d = dist2(body.x, body.z, s.x, s.z) || 0.01;
    body.x = s.x + ((body.x - s.x) / d) * (r + STEM);
    body.z = s.z + ((body.z - s.z) / d) * (r + STEM);
  }
}
