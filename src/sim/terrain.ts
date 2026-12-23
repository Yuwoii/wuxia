import { clamp, dist2, lerp, makeRng } from './math';
import type { Building, Deck, Mesa, Path, Region } from './level';
import { STONES, type Stone } from '../lore/stones';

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

function pathDistance(paths: Path[], x: number, z: number) {
  let best = Infinity;
  for (const path of paths) {
    for (let i = 1; i < path.length; i++) {
      best = Math.min(best, segmentDistance(x, z, path[i - 1][0], path[i - 1][1], path[i][0], path[i][1]));
    }
  }
  return best;
}

export class Terrain {
  readonly heights = new Float32Array(N * N);

  constructor(region: Region) {
    for (let j = 0; j < N; j++) {
      for (let i = 0; i < N; i++) {
        const x = i * CELL - HALF;
        const z = j * CELL - HALF;
        this.heights[j * N + i] = region.shape(x, z, pathDistance(region.paths, x, z));
      }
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

/** Height of a deck's planks, given the distance along it from its middle. */
export const deckHeight = (d: Deck, along: number) => d.top - (d.sag ?? 0) * (1 - Math.pow((2 * along) / d.d, 2));

const deckSolid = (d: Deck): Solid => {
  const c = Math.cos(d.yaw);
  const s = Math.sin(d.yaw);
  return {
    x: d.x,
    z: d.z,
    reach: Math.hypot(d.w, d.d) / 2,
    bottom: d.top - (d.sag ?? 0) - 0.5,
    topAt: (x, z) => {
      const dx = x - d.x;
      const dz = z - d.z;
      const along = dx * s + dz * c;
      return Math.abs(dx * c - dz * s) < d.w / 2 && Math.abs(along) < d.d / 2 ? deckHeight(d, along) : undefined;
    },
  };
};

const solidsOf = (r: Region): Solid[] => [
  ...r.mesas.map(mesaSolid),
  ...r.buildings.map(buildingSolid),
  ...r.props.flatMap((p) => (p.r ? [mesaSolid({ x: p.x, z: p.z, r: p.r, top: r.terrace + (p.h ?? 1) })] : [])),
  ...(r.walls ?? []).map(mesaSolid),
  ...r.decks.map(deckSolid),
  ...(r.beacons ?? []).map((b) => mesaSolid({ x: b.x, z: b.z, r: 1.5, top: (b.top ?? r.shape(b.x, b.z, pathDistance(r.paths, b.x, b.z))) + 5 })),
];

export interface Bamboo {
  x: number;
  y: number;
  z: number;
  turn: number;
  scale: number;
}

const STEM = 0.14;
const BUCKET = 4;

/** Bamboo stems, looked up by place so that the player bumps into them. */
export class Grove {
  readonly stems: Bamboo[] = [];
  private readonly buckets = new Map<number, Bamboo[]>();

  constructor(region: Region, t: Terrain, solids: Solid[]) {
    if (region.id !== 'valley') return;
    const rng = makeRng(55);
    for (let i = 0; i < 5200; i++) {
      const x = -175 + rng() * 165;
      const z = -20 + rng() * 150;
      if (rng() > region.forest(x, z) * 0.62) continue;
      const y = t.height(x, z);
      if (y < 1.5 || pathDistance(region.paths, x, z) < 3.4) continue;
      if (region.shrines.some((s) => dist2(x, z, s.x, s.z) < 17) || region.spawns.some((s) => dist2(x, z, s.x, s.z) < 4.5)) continue;
      if (solids.some((s) => dist2(x, z, s.x, s.z) < s.reach + 2) || this.near(x, z, 1.3)) continue;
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

  /** Every stem within r. */
  around(x: number, z: number, r: number): Bamboo[] {
    const n = Math.ceil(r / BUCKET);
    const out: Bamboo[] = [];
    for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) {
      for (const s of this.buckets.get(this.key(x + i * BUCKET, z + j * BUCKET)) ?? []) if (dist2(x, z, s.x, s.z) < r) out.push(s);
    }
    return out;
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

/** A region with its ground worked out. Slow to build, so each is made once. */
export class Land {
  private static readonly made = new Map<string, Land>();
  readonly terrain: Terrain;
  readonly solids: Solid[];
  readonly grove: Grove;

  private constructor(readonly region: Region) {
    this.terrain = new Terrain(region);
    this.solids = solidsOf(region);
    this.grove = new Grove(region, this.terrain, this.solids);
    // Last, so that they neither move the bamboo nor stand on each other.
    this.solids.push(...STONES[region.id].map((s) => mesaSolid({ x: s.x, z: s.z, r: 0.6, top: this.stoneBase(s) + 2.6 })));
  }

  /** What an inscription stands on: the ground, or the rock it was put on. */
  stoneBase(s: Stone) {
    const ground = this.terrain.height(s.x, s.z);
    return this.region.mesas.reduce((y, m) => (dist2(s.x, s.z, m.x, m.z) < m.r ? Math.max(y, m.top) : y), Math.max(ground, ...(this.region.walls ?? []).filter((m) => dist2(s.x, s.z, m.x, m.z) < m.r).map((m) => m.top)));
  }

  static of(region: Region) {
    let land = Land.made.get(region.id);
    if (!land) Land.made.set(region.id, (land = new Land(region)));
    return land;
  }

  pathDistance(x: number, z: number) {
    return pathDistance(this.region.paths, x, z);
  }
}
