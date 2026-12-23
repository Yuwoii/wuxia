import { dist2, fbm, lerp, makeRng, smooth } from './math';

/** What a region is made of, and everything placed by hand in the first one. In metres. North is -z. */

export interface Region {
  id: 'valley' | 'farbank' | 'inkstone';
  name: string;
  /** Shown under the name on arrival. */
  motto: string;
  spawn: { x: number; z: number; yaw: number };
  /** Ground level of the town, where the props stand. */
  terrace: number;
  paths: Path[];
  mesas: Mesa[];
  stairs: Mesa[];
  decks: Deck[];
  shrines: Shrine[];
  buildings: Building[];
  props: Prop[];
  spawns: Spawn[];
  lotuses: Pickup[];
  herbs: Pickup[];
  npcs: Npc[];
  /** Height of the bare ground. `path` is the distance to the nearest path. */
  shape(x: number, z: number, path: number): number;
  /** Set where the sky is still blank paper. Each one lit paints the sky around it, and swords fly only there. */
  beacons?: Beacon[];
  /** Lamps that Echo Step can reach. */
  lamps?: Lamp[];
  /** Rocks in climbing order, each too high and too far to leap to from the one before. */
  piers?: Mesa[];
  /** Solid but not drawn as rock, for buildings with a look of their own. */
  walls?: Mesa[];
  /** Where the region's boss fights. */
  arena?: Arena;
  /** Lines the painter sketched and never inked. First Line can stand on them. */
  sketch?: Sketch[];
  /** Set where a freezing wind blows until the boss is beaten: no sword flies, and ink holds only on a sketched line. */
  wind?: boolean;
  /** How high a sword can climb. */
  ceiling?: number;
  /** Where the ferry waits. */
  ferry: { x: number; z: number; to: Region['id'] };
  /** A second boat, to the next region, that comes once this region's boss is beaten. */
  onward?: { x: number; z: number; to: Region['id'] };
  /** A slope to ride down to the edge of a gulf: where it starts, the way back up it, and its length. */
  run?: { x: number; z: number; dx: number; dz: number; long: number };
  /** 0..1, how deep in the bamboo a place is. */
  forest(x: number, z: number): number;
}

export interface Beacon {
  id: number;
  name: string;
  x: number;
  z: number;
  /** How far its sky reaches. */
  r: number;
  /** Set when it stands on a rock. */
  top?: number;
}

/** A round floor on top of a rock, and everything said while someone fights there. */
export interface Arena {
  x: number;
  z: number;
  r: number;
  top: number;
  boss: EnemyKind;
  /** Comes to help in the second phase. */
  helper: EnemyKind;
  /** Where the boss waits. */
  from: { x: number; z: number };
  /** Radius that is left in the last phase. */
  narrow: number;
  /** Beacons that must burn before the boss shows. */
  beacons?: number;
  name: string;
  opening: string;
  phases: [title: string, text: string][];
  won: [seal: string, title: string, text: string];
}

/** From a to b, and it can be inked from either end. */
export interface Sketch {
  ax: number; ay: number; az: number;
  bx: number; by: number; bz: number;
}

export interface Lamp {
  x: number;
  y: number;
  z: number;
  /** The beacon this lamp leads up to. */
  way?: 'bell';
}

/** A bridge or a platform: a level rectangle that can be walked over and under. */
export interface Deck {
  x: number;
  z: number;
  yaw: number;
  /** Across. */
  w: number;
  /** Along. */
  d: number;
  top: number;
  /** How far the middle hangs below the ends. */
  sag?: number;
  kind: 'rope' | 'quay';
}

export const VILLAGE = { x: 0, z: 165 };
export const LAKE = { x: 122, z: 38, r: 82 };
export const ISLAND = { x: 128, z: 30, r: 15 };
export const PEAK = { x: 28, z: -150, r: 31, top: 118 };
export const SPAWN = { x: 0, z: 192, yaw: Math.PI };

export type Path = [number, number][];
export const PATHS: Path[] = [
  [[0, 198], [0, 165], [-14, 128], [-44, 104], [-66, 76], [-88, 52]],
  [[-88, 52], [-104, 20], [-98, -14], [-96, -28]],
  [[-14, 128], [22, 104], [44, 78]],
];

export interface Mesa {
  x: number;
  z: number;
  r: number;
  top: number;
  /** Set for floating rocks. */
  bottom?: number;
}

/** The Stairs: every step is above a mortal's jump and within a double leap. */
export const STAIRS: Mesa[] = [
  { x: -98, z: -40, r: 9, top: 15.5 },
  { x: -112, z: -58, r: 8, top: 20.5 },
  { x: -100, z: -77, r: 9, top: 25.5 },
  { x: -80, z: -72, r: 8, top: 30.5 },
  { x: -63, z: -85, r: 11, top: 35.5 },
  { x: -78, z: -104, r: 8, top: 40.5 },
  { x: -61, z: -120, r: 9, top: 45.5 },
  { x: -38, z: -112, r: 15, top: 50.5 },
];

const FLOATING: Mesa[] = [
  { x: 78, z: -34, r: 7, top: 42, bottom: 34 },
  { x: 62, z: -72, r: 6, top: 62, bottom: 54 },
  { x: 84, z: -104, r: 7, top: 82, bottom: 73 },
  { x: 70, z: -140, r: 6, top: 104, bottom: 96 },
  { x: -4, z: -96, r: 6, top: 90, bottom: 82 },
];

export interface Shrine {
  id: number;
  name: string;
  /** The realm that ends here. Without it, the shrine is only a place to rest. */
  realm?: number;
  /** How many beacons must burn before the realm can end, in place of a rank. */
  beacons?: number;
  /** The character cut into the stone. */
  seal: string;
  x: number;
  z: number;
  /** Ground level, used when the shrine is on the terrain. */
  level: number;
  /** Set when the shrine is on a mesa. */
  top?: number;
}

export const SHRINES: Shrine[] = [
  { id: 0, name: 'Bamboo Shrine', realm: 0, seal: '雲', x: -88, z: 48, level: 9 },
  { id: 1, name: 'Cliff Shrine', realm: 1, seal: '水', x: -38, z: -114, level: 50.5, top: 50.5 },
  { id: 2, name: 'Island Shrine', realm: 2, seal: '劍', x: ISLAND.x, z: ISLAND.z, level: 2.2 },
];

export interface Building {
  x: number;
  z: number;
  yaw: number;
  w: number;
  d: number;
  base: number;
  eave: number;
  ridge: number;
  kind: 'house' | 'inn' | 'hall';
}

const house = (x: number, z: number, yaw: number, w = 9, d = 7, kind: Building['kind'] = 'house'): Building => ({
  x, z, yaw, w, d, base: 4, eave: kind === 'inn' ? 6.4 : 3.4, ridge: kind === 'inn' ? 9.4 : 5.8, kind,
});

export const BUILDINGS: Building[] = [
  house(-15, 180, 0.12),
  house(-27, 170, 1.4),
  house(-17, 156, -0.1, 11, 8),
  house(-29, 150, 0.5, 8, 6.5),
  house(16, 182, -0.15, 10, 7),
  house(20, 166, 1.62, 14, 10, 'inn'),
  house(33, 178, 0.3, 8, 7),
  house(14, 149, 0.2, 9, 7),
  house(28, 149, -0.35, 8, 6.5),
];

export type PropKind = 'well' | 'stall' | 'crates' | 'barrels' | 'cart' | 'wood' | 'hay' | 'rack' | 'pots' | 'lantern' | 'garden' | 'fence' | 'washing' | 'nets';

/** Village clutter. Only things with a radius stop anyone. */
export interface Prop {
  kind: PropKind;
  x: number;
  z: number;
  yaw: number;
  r?: number;
  h?: number;
}

export const PROPS: Prop[] = [
  { kind: 'well', x: 5, z: 158, yaw: 0.4, r: 1.05, h: 2.3 },
  { kind: 'stall', x: 11, z: 172, yaw: -1.45, r: 1.35, h: 2.5 },
  { kind: 'stall', x: 11.5, z: 164.5, yaw: -1.65, r: 1.35, h: 2.5 },
  { kind: 'crates', x: 12.6, z: 168.3, yaw: 0.3, r: 0.8, h: 1.2 },
  { kind: 'barrels', x: 10.8, z: 176.8, yaw: 1, r: 0.9, h: 1 },
  { kind: 'barrels', x: -9.6, z: 176.6, yaw: 2, r: 0.9, h: 1 },
  { kind: 'crates', x: -11.2, z: 197.5, yaw: 0.7, r: 0.8, h: 1.2 },
  { kind: 'cart', x: -20.5, z: 164, yaw: 0.9, r: 1.25, h: 1.05 },
  { kind: 'wood', x: -10, z: 153.4, yaw: 1.45, r: 0.95, h: 1.15 },
  { kind: 'wood', x: 22.2, z: 145.2, yaw: 0.1, r: 0.95, h: 1.15 },
  { kind: 'hay', x: -34, z: 160, yaw: 0, r: 1.3, h: 1.9 },
  { kind: 'hay', x: -36.6, z: 162.2, yaw: 2, r: 1.05, h: 1.5 },
  { kind: 'hay', x: 38, z: 163, yaw: 1, r: 1.3, h: 1.9 },
  { kind: 'rack', x: 4.5, z: 199, yaw: 1.5 },
  { kind: 'rack', x: 8, z: 198, yaw: 1.7 },
  { kind: 'nets', x: -13.5, z: 201, yaw: 0.4 },
  { kind: 'pots', x: -19.6, z: 175.6, yaw: 0, r: 0.6, h: 0.8 },
  { kind: 'pots', x: 11.4, z: 154, yaw: 2, r: 0.6, h: 0.8 },
  { kind: 'pots', x: 30, z: 172.8, yaw: 4, r: 0.6, h: 0.8 },
  { kind: 'garden', x: -36, z: 171, yaw: 0.15 },
  { kind: 'garden', x: 37, z: 153, yaw: -0.3 },
  { kind: 'fence', x: -36, z: 167.6, yaw: 0.15 },
  { kind: 'fence', x: -36.9, z: 174.4, yaw: 0.15 },
  { kind: 'fence', x: 36, z: 149.6, yaw: -0.3 },
  { kind: 'washing', x: 25, z: 186.5, yaw: 0.25 },
  { kind: 'washing', x: -23.5, z: 146, yaw: 0.5 },
  ...([[-4.5, 187], [4.5, 187], [-5, 168], [-6.5, 146], [-14, 140.5], [-6.2, 141.5]] as const).map(([x, z]): Prop => ({ kind: 'lantern', x, z, yaw: x < 0 ? 0 : Math.PI })),
];

function scatterPinnacles(): Mesa[] {
  const rng = makeRng(77);
  const out: Mesa[] = [];
  const near = (x: number, z: number, r: number) =>
    [...STAIRS, ...FLOATING, PEAK, ...out].some((m) => dist2(x, z, m.x, m.z) < r + m.r + 7) ||
    PATHS.some((p) => p.some(([px, pz]) => dist2(x, z, px, pz) < r + 20)) ||
    SHRINES.some((s) => dist2(x, z, s.x, s.z) < r + 30) ||
    dist2(x, z, VILLAGE.x, VILLAGE.z) < 85 ||
    dist2(x, z, LAKE.x, LAKE.z) < LAKE.r - 22;
  for (let tries = 0; tries < 900 && out.length < 34; tries++) {
    const r = 5 + rng() * 9;
    const x = (rng() - 0.5) * 420;
    const z = -205 + rng() * 330;
    if (near(x, z, r)) continue;
    const north = (125 - z) / 330;
    out.push({ x, z, r, top: 20 + north * 46 + rng() * 26 });
  }
  return out;
}

export const PINNACLES = scatterPinnacles();
export const MESAS: Mesa[] = [...STAIRS, ...FLOATING, PEAK, ...PINNACLES];

export type EnemyKind = 'bandit' | 'archer' | 'wolf' | 'guardian' | 'wraith' | 'shade' | 'abbot' | 'snuffer' | 'moth' | 'husk' | 'lastlamp' | 'draft' | 'blot' | 'droplet' | 'sealer' | 'copyist'
  | 'leisandan' | 'kuzhu' | 'yanjiu' | 'liuwuxian' | 'lubushu' | 'demon';

export interface Spawn {
  kind: EnemyKind;
  x: number;
  z: number;
}

const camp = (x: number, z: number, ...members: [EnemyKind, number, number][]): Spawn[] =>
  members.map(([kind, dx, dz]) => ({ kind, x: x + dx, z: z + dz }));

export const SPAWNS: Spawn[] = [
  ...camp(-20, 118, ['bandit', 0, 0]),
  ...camp(-50, 98, ['bandit', -2, 2], ['bandit', 3, -3]),
  ...camp(-34, 72, ['wolf', 0, 0], ['wolf', 4, 2], ['wolf', -3, 4]),
  ...camp(-74, 82, ['bandit', 0, 0], ['archer', -9, -3]),
  ...camp(-118, 66, ['bandit', 0, 0], ['bandit', 4, 3], ['archer', -4, 6]),
  ...camp(-60, 40, ['wolf', 0, 0], ['wolf', 3, -4]),
  ...camp(-120, 24, ['bandit', 0, 0], ['archer', -5, -4]),
  ...camp(24, 100, ['wolf', 0, 0], ['wolf', 3, 3]),
  ...camp(-90, 4, ['guardian', 0, 0]),
  ...camp(-112, -10, ['archer', 0, 0], ['bandit', 5, 2]),
  ...camp(-112, -58, ['archer', 0, -2]),
  ...camp(-100, -77, ['bandit', 0, 0], ['bandit', 3, 3]),
  ...camp(-63, -85, ['guardian', 0, 0]),
  ...camp(-61, -120, ['archer', -2, 0], ['bandit', 2, 2]),
  ...camp(74, 62, ['wraith', 0, 0], ['wraith', 6, -7]),
  ...camp(112, 8, ['wraith', 0, 0], ['wraith', 8, -6]),
  ...camp(146, 58, ['wraith', 0, 0], ['wraith', -8, 5]),
  ...camp(20, 60, ['guardian', 0, 0], ['bandit', 6, 4]),
];

export interface Pickup {
  id: number;
  x: number;
  z: number;
  /** Given when it stands on something other than the terrain. */
  y?: number;
}

const roof = (i: number): Omit<Pickup, 'id'> => ({ x: BUILDINGS[i].x, z: BUILDINGS[i].z, y: BUILDINGS[i].base + BUILDINGS[i].ridge });
const onMesa = (m: Mesa): Omit<Pickup, 'id'> => ({ x: m.x, z: m.z, y: m.top });

/** Spirit lotuses give a lot of essence, once each. */
export const LOTUSES: Pickup[] = [
  { x: -122, z: 78 },
  { x: -46, z: 58 },
  { x: -70, z: 18 },
  roof(5),
  roof(2),
  onMesa(STAIRS[1]),
  onMesa(STAIRS[5]),
  { x: 64, z: 92 },
  { x: ISLAND.x + 9, z: ISLAND.z - 5 },
  onMesa(FLOATING[0]),
  onMesa(FLOATING[1]),
  onMesa(FLOATING[2]),
  onMesa(FLOATING[3]),
  onMesa(FLOATING[4]),
].map((p, id) => ({ id, ...p }));

/** Herbs are kept for healing and grow back after a rest. */
export const HERBS: Pickup[] = ([
  [-8, 140], [-30, 114], [-56, 88], [-78, 66], [-100, 58], [-92, 34], [-108, 12], [-94, -8], [-84, -22],
  [12, 116], [32, 92], [40, 70], [-24, 88], [-52, 28], [118, 24], [136, 38], [6, 72],
] as [number, number][]).map(([x, z], id) => ({ id, x, z }));

export interface Npc {
  /** Also names the outfit, unless `look` does. */
  id: string;
  look?: string;
  /** What they say, one talk after another. The valley's people speak by realm instead, in story.ts. */
  /** Said once the region's boss is beaten. */
  after?: string[];
  talks?: string[][];
  name: string;
  x: number;
  z: number;
  yaw: number;
}

export const NPCS: Npc[] = [
  { id: 'elder', name: 'Elder Wen', x: 3.5, z: 172, yaw: 0.2 },
  { id: 'ferryman', name: 'Old Bao, ferryman', x: -5, z: 197, yaw: 1.2 },
  { id: 'healer', name: 'Sister Lan, healer', x: -9, z: 163, yaw: 1.3 },
  { id: 'cook', name: 'Aunt Qiu, noodle seller', x: 12.8, z: 172.2, yaw: -1.45 },
  { id: 'watchman', name: 'Rong, night watchman', x: -7.4, z: 135.5, yaw: 0.35 },
  { id: 'porter', name: 'Young Tao, porter', x: -9.2, z: 199, yaw: 0.6 },
  { id: 'weaver', name: 'Weaver Shu', x: 23, z: 188.4, yaw: 2.4 },
  // The doors of three houses. The fourth is Elder Wen's.
  { id: 'sleeve', name: 'White Viper Meng Sanniang', x: -14, z: 126, yaw: 0.8 },
  { id: 'borrower', name: 'Old Devil Jie', x: 30, z: -20, yaw: 0.6 },
  { id: 'beggar', name: 'Nine-Bag Elder', x: 8.4, z: 156.4, yaw: 0.9 },
];

function valleyShape(x: number, z: number, path: number) {
  const rough = fbm(x / 46 + 3, z / 46 - 8) - 0.5;
  const fine = fbm(x / 13, z / 13, 3) - 0.5;
  const calm = smooth(2, 16, path);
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

/** 0..1, how deep in the bamboo forest a place is. */
function forest(x: number, z: number) {
  const d = Math.min(dist2(x, z, -92, 62), dist2(x, z, -62, 48) + 14, dist2(x, z, -112, 20) + 16);
  return smooth(64, 34, d + (fbm(x / 22 + 5, z / 22, 2) - 0.5) * 34);
}

export const VALLEY: Region = {
  id: 'valley', name: 'Ferry Village', motto: 'At the foot of an unfinished mountain', spawn: SPAWN, terrace: 4,
  paths: PATHS, mesas: MESAS, stairs: STAIRS, decks: [], shrines: SHRINES, buildings: BUILDINGS, props: PROPS, spawns: SPAWNS,
  lotuses: LOTUSES, herbs: HERBS, npcs: NPCS, shape: valleyShape, forest,
  arena: {
    ...PEAK, boss: 'abbot', helper: 'shade', from: { x: PEAK.x, z: PEAK.z - 8 }, narrow: 19, name: 'The Pale Abbot', opening: '"Where nothing is painted, all is wonder. Come. Let me finish."',
    phases: [['He draws himself again', '"Form is a habit. I have others."'], ['The edges are going', 'Stay where there is still ground']],
    won: ['成', 'The peak is painted', 'He looks at the line you drew, and bows to it. The valley can see its summit again.'],
  },
  ferry: { x: -8, z: 203, to: 'farbank' },
};
