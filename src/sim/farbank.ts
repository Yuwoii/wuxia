import { clamp, dist2, fbm, lerp, noise, smooth } from './math';
import type { Building, Deck, Lamp, Mesa, Path, Prop, Region, Spawn } from './level';

/** Lantern Gorge, on the far bank: evening, autumn, and a river running east between two cliffs. */

const QUAY = 3;
/** Middle of the river at a given x. */
export const riverAt = (x: number) => Math.sin(x / 78) * 26 + Math.sin(x / 31 + 2) * 5;
/** The town stands where the north bank is widest. */
export const TOWN = { x: -30, z: riverAt(-30) - 44 };
/** The rock the Unlit Tower stands on. The tower keeps to one side, and leaves a floor to fight on. */
export const TOWER = { x: 190, z: -150, r: 32, top: 67 };
export const PAGODA = { x: 203, z: -163, r: 9.5 };
/** Height of the ground above each cliff. */
const NORTH = 31;
const SOUTH = 36;

const PATHS: Path[] = [
  [[-206, riverAt(-206) - 27], [-160, riverAt(-160) - 27], [-110, riverAt(-110) - 28], [-70, riverAt(-70) - 30], [-30, riverAt(-30) - 32], [14, riverAt(14) - 30], [60, riverAt(60) - 28]],
  [[60, riverAt(60) - 28], [84, -20], [104, -52], [92, -84], [112, -112], [150, -128]],
  [[92, -84], [66, -92], [36, -112], [-20, -122], [-64, -120]],
  [[-64, 21], [-58, 50], [-34, 84], [0, 96], [40, 88], [66, 56]],
  [[40, 88], [90, 96], [132, 84]],
];

function shape(x: number, z: number, path: number) {
  const rough = fbm(x / 40 + 11, z / 40 + 3) - 0.5;
  const fine = fbm(x / 12 + 5, z / 12, 3) - 0.5;
  const side = z - riverAt(x) + rough * 7;
  const d = Math.abs(side);
  const calm = smooth(2, 14, path);
  let h: number;
  if (side < 0) {
    // North: a quay, wide at the town, and then the cliff.
    const wide = 38 + 34 * smooth(105, 55, Math.abs(x - TOWN.x));
    h = lerp(QUAY, NORTH + rough * 10 * calm + fine * 1.5, smooth(wide, wide + 13, d));
    // Rice terraces climb out of the gorge in the east, each step low enough to walk.
    const field = smooth(48, 74, x) * smooth(176, 146, x);
    if (field > 0) {
      const ramp = clamp((d - 30) / 74, 0, 1) * (NORTH - QUAY) + QUAY + rough * 2.4;
      const step = 1.7;
      const k = ramp / step;
      const terraced = (Math.floor(k) + smooth(0.72, 1, k - Math.floor(k))) * step;
      h = lerp(h, lerp(ramp, terraced, smooth(1.5, 5, path)), field);
    }
  } else {
    // South: a sheer wall straight out of a strip of shingle.
    h = lerp(1.2 + fine, SOUTH + rough * 12 * calm + fine * 2, smooth(28, 38, d));
  }
  h = lerp(-7, h, smooth(15, 25, d));
  // Hills close off the north, the south and both ends.
  const edge = Math.max(Math.abs(z), Math.abs(x) - 6);
  h += smooth(206, 262, edge + rough * 22) * 80 * smooth(16, 60, d + Math.max(0, Math.abs(x) - 262) * 0.5);
  return h;
}

/** The way up to the tower: rocks that only a painted bridge can join. */
const PIERS: Mesa[] = [
  { x: 124, z: -150, r: 4.5, top: 40 },
  { x: 127, z: -178, r: 4.5, top: 49 },
  { x: 154, z: -190, r: 5, top: 58 },
];
/** And up to the Bell Beacon: each is one step from the last, for whoever can step to a lamp. */
const BELL_WAY: Mesa[] = [
  { x: -10, z: 128, r: 5, top: 52 },
  { x: -34, z: 142, r: 9, top: 74 },
  { x: 2, z: 160, r: 5.5, top: 86 },
  { x: 38, z: 150, r: 12, top: 96 },
];

const PINNACLES: Mesa[] = [
  // Pillars left standing in the river.
  { x: -128, z: riverAt(-128) + 6, r: 6, top: 25 },
  { x: 66, z: riverAt(66) + 8, r: 7, top: 33 },
  { x: 118, z: riverAt(118) + 2, r: 8, top: 41 },
  { x: 176, z: riverAt(176) - 6, r: 6.5, top: 29 },
  { x: 214, z: riverAt(214) + 10, r: 9, top: 52 },
  // And on the heights behind.
  { x: -150, z: -118, r: 12, top: 72 },
  { x: -96, z: -150, r: 9, top: 86 },
  { x: -34, z: -168, r: 13, top: 78 },
  { x: 34, z: -158, r: 8, top: 92 },
  { x: 68, z: -178, r: 11, top: 70 },
  { x: -176, z: 96, r: 10, top: 78 },
  { x: -112, z: 132, r: 13, top: 90 },
  { x: 108, z: 142, r: 9, top: 80 },
  { x: 176, z: 116, r: 12, top: 88 },
  ...BELL_WAY,
  ...PIERS,
  { x: TOWER.x, z: TOWER.z, r: TOWER.r, top: TOWER.top },
];

/** A lamp at the edge of a rock, on the side of whoever comes from (x, z). */
function perch(m: Mesa, x: number, z: number, way?: Lamp['way']): Lamp {
  const d = dist2(m.x, m.z, x, z);
  return { x: m.x + ((x - m.x) / d) * (m.r - 1.5), y: m.top + 5.4, z: m.z + ((z - m.z) / d) * (m.r - 1.5), way };
}

const LAMPS: Lamp[] = [
  ...BELL_WAY.map((m, i) => perch(m, i ? BELL_WAY[i - 1].x : 6, i ? BELL_WAY[i - 1].z : 104, 'bell')),
  ...PINNACLES.filter((m) => !BELL_WAY.includes(m) && !PIERS.includes(m) && m.x !== TOWER.x).map((m) => perch(m, m.x * 0.8, m.z < -100 ? -90 : m.z > 90 ? 90 : m.z - 30)),
];

/** A bridge between two points at the same height. */
function span(ax: number, az: number, bx: number, bz: number, top: number, sag: number, w = 2.6): Deck {
  return { x: (ax + bx) / 2, z: (az + bz) / 2, yaw: Math.atan2(bx - ax, bz - az), w, d: dist2(ax, az, bx, bz), top, sag, kind: 'rope' };
}

export const BRIDGES: Deck[] = [
  // From the heights over the town to the south side, by way of a pillar.
  span(-64, -116, -64, 17, 36, 9),
  span(66, -86, 66, riverAt(66) + 1.6, 33, 5),
  span(66, riverAt(66) + 14.4, 66, 52, 33, 1.2),
];
/** Level ground where a bridge comes down. */
const LANDINGS: [number, number, number][] = [[-64, -120, 36], [-64, 21, 36], [66, -90, 33], [66, 56, 33]];
const QUAYS: Deck[] = [-52, -30, -8].map((x) => ({ x, z: riverAt(x) - 22, yaw: 0, w: 3, d: 13, top: 1.5, kind: 'quay' }));

const at = (x: number, back: number, yaw: number, w: number, d: number, kind: Building['kind'] = 'house'): Building => ({
  x, z: riverAt(x) - back, yaw, w, d, base: QUAY, eave: kind === 'inn' ? 6.4 : 3.4, ridge: kind === 'inn' ? 9.4 : 5.8, kind,
});
const BUILDINGS: Building[] = [
  at(-84, 42, 0.12, 9, 7), at(-72, 52, 0.05, 10, 7, 'inn'), at(-58, 43, -0.08, 9, 7), at(-45, 43, 0.06, 9, 7.5), at(-46, 57, 0.1, 13, 8.5, 'inn'),
  at(-14, 43, -0.05, 10, 7), at(-1, 44, 0.08, 9, 7), at(-10, 57, -0.08, 12, 8, 'inn'), at(13, 46, 0.12, 10, 7), at(9, 58, 0, 9, 7), at(-88, 56, 0.2, 9, 7),
];

const PROPS: Prop[] = [
  { kind: 'stall', x: -56, z: riverAt(-56) - 35, yaw: 0.05, r: 1.35, h: 2.5 },
  { kind: 'stall', x: -40, z: riverAt(-40) - 36, yaw: -0.1, r: 1.35, h: 2.5 },
  { kind: 'stall', x: -9, z: riverAt(-9) - 36, yaw: 0.1, r: 1.35, h: 2.5 },
  { kind: 'well', x: -28, z: riverAt(-28) - 42, yaw: 0.8, r: 1.05, h: 2.3 },
  { kind: 'crates', x: -50, z: riverAt(-50) - 28, yaw: 0.4, r: 0.8, h: 1.2 },
  { kind: 'barrels', x: -11.5, z: riverAt(-11.5) - 28, yaw: 1.2, r: 0.9, h: 1 },
  { kind: 'cart', x: 4, z: riverAt(4) - 36, yaw: 1.2, r: 1.25, h: 1.05 },
  { kind: 'pots', x: -51.2, z: riverAt(-51) - 38, yaw: 1, r: 0.6, h: 0.8 },
  { kind: 'wood', x: -65, z: riverAt(-65) - 44, yaw: 1.5, r: 0.95, h: 1.15 },
  { kind: 'nets', x: -34, z: riverAt(-34) - 27.5, yaw: 0.2 },
  { kind: 'rack', x: -17, z: riverAt(-17) - 28, yaw: 0.1 },
  { kind: 'washing', x: -22, z: riverAt(-22) - 62, yaw: 0.1 },
  ...Array.from({ length: 17 }, (_, i): Prop => {
    const x = -104 + i * 8.6;
    return { kind: 'lantern', x, z: riverAt(x) - (i % 2 ? 26.5 : 34), yaw: i % 2 ? Math.PI / 2 : -Math.PI / 2 };
  }),
];

const SPAWNS: Spawn[] = [
  // The road from the landing.
  { kind: 'husk', x: -164, z: riverAt(-164) - 29 },
  { kind: 'moth', x: -138, z: riverAt(-138) - 27 },
  { kind: 'moth', x: -134, z: riverAt(-134) - 32 },
  { kind: 'snuffer', x: -116, z: riverAt(-116) - 29 },
  // Beyond the town, and up the terraces.
  { kind: 'snuffer', x: 98, z: -40 },
  { kind: 'moth', x: 82, z: -24 },
  { kind: 'moth', x: 90, z: -30 },
  { kind: 'husk', x: 106, z: -56 },
  { kind: 'snuffer', x: 90, z: -96 },
  { kind: 'snuffer', x: 108, z: -94 },
  // Along the heights.
  { kind: 'husk', x: 64, z: -96 },
  { kind: 'moth', x: 38, z: -108 },
  { kind: 'moth', x: 30, z: -118 },
  { kind: 'snuffer', x: -14, z: -120 },
  { kind: 'husk', x: -36, z: -124 },
  { kind: 'snuffer', x: -44, z: -116 },
  // The south side.
  { kind: 'moth', x: -58, z: 52 },
  { kind: 'snuffer', x: -38, z: 80 },
  { kind: 'husk', x: -30, z: 92 },
  { kind: 'moth', x: 36, z: 84 },
  { kind: 'moth', x: 44, z: 94 },
  { kind: 'snuffer', x: 66, z: 60 },
  { kind: 'husk', x: 92, z: 98 },
  { kind: 'snuffer', x: 126, z: 86 },
  { kind: 'moth', x: 132, z: 80 },
  // Below the tower.
  { kind: 'snuffer', x: 116, z: -116 },
  { kind: 'husk', x: 138, z: -120 },
  { kind: 'moth', x: 146, z: -132 },
  { kind: 'moth', x: 152, z: -124 },
];

export const FARBANK: Region = {
  id: 'farbank', name: 'Lantern Gorge', motto: 'Where the lamps are lit before the dark', terrace: QUAY,
  spawn: { x: -204, z: riverAt(-204) - 27, yaw: Math.PI / 2 },
  paths: PATHS, mesas: PINNACLES, stairs: [], decks: [...BRIDGES, ...QUAYS],
  shrines: [
    { id: 0, name: 'Lantern Shrine', realm: 3, beacons: 3, seal: '燈', x: TOWN.x, z: TOWN.z - 10, level: QUAY },
    { id: 1, name: 'Bell Shrine', realm: 4, beacons: 4, seal: '鐘', x: 6, z: 104, level: SOUTH },
    // Only to rest at, so that a lost fight does not cost the whole climb.
    { id: 2, name: 'Tower Shrine', seal: '塔', x: 166, z: -165, level: TOWER.top, top: TOWER.top },
  ],
  beacons: [
    { id: 0, name: 'Quay Beacon', x: 24, z: riverAt(24) - 31, r: 78 },
    { id: 1, name: 'Terrace Beacon', x: 98, z: -80, r: 30 },
    { id: 2, name: 'Height Beacon', x: -56, z: -126, r: 84 },
    { id: 3, name: 'Bell Beacon', x: 41, z: 153, r: 86, top: 96 },
    { id: 4, name: 'Tower Beacon', x: 176, z: -169, r: 84, top: TOWER.top },
  ],
  lamps: LAMPS, piers: PIERS, walls: [{ ...PAGODA, top: TOWER.top + 46 }], ceiling: 110,
  arena: {
    x: 180, z: -140, r: 20, top: TOWER.top, boss: 'lastlamp', helper: 'moth', from: { x: 184, z: -148 }, narrow: 13, beacons: 5, name: 'The Last Lamplighter', opening: '"Everyone asks for the light. Nobody has ever asked the wick."',
    phases: [['She puts out the small lamps', 'What rises from the wicks has wings'], ['Only her lamp is left', 'Stay inside its light']],
    won: ['燈', 'The tower is lit', 'She has set down her pole. The gorge will be there in the morning.'],
  },
  ferry: { x: -206, z: riverAt(-206) - 25, to: 'valley' },
  onward: { x: -184, z: riverAt(-184) - 25, to: 'inkstone' },
  buildings: BUILDINGS, props: PROPS, spawns: SPAWNS,
  lotuses: [],
  herbs: ([[-150, riverAt(-150) - 31], [-84, riverAt(-84) - 33], [78, -24], [100, -62], [40, -106], [-30, -116], [-52, 58], [20, 98], [-22, 118], [118, -124]] as const).map(([x, z], i) => ({ id: 100 + i, x, z })),
  npcs: [
    {
      id: 'lamplighter', name: 'Old Song, lamplighter', x: -25, z: riverAt(-25) - 36, yaw: 0.3,
      after: ['I saw it from here. Seven floors, all of them lit.', 'She came down this morning and asked for tea. I said, I am glad you are here. It took me the whole pot to say it. Then we counted lamps.', 'There is an ice boat at the landing. The river should not have ice on it this month. Whoever sent it writes a hand like yours.'],
      talks: [
        ['You came over the water. Nobody has come over the water since there was water. Have you eaten? You have not eaten.', 'You find us on the Double Ninth. We drink chrysanthemum wine, we climb the heights, we count heads. This year we counted twice.', 'Stay in the light after the bell. What the lamps do not touch is not always there in the morning.'],
        ['Ten thousand lamps. I am the head of the Lampkeepers, so I light the first. The youngest lights the last, up in the tower. That is my daughter. Song Wan.', 'She has not lit it for nine nights. She wrote to me. It said, Father, I am tired. I corrected her brushwork and sent it back.', 'I would give the tower and the gorge with it to have that letter again.'],
        ['Look up. That is not cloud. That is bare paper, and a flying sword finds nothing there to hold. Light the beacons, and the sky comes back in pieces.', 'You know where ink comes from? Lamps. We brush the soot from the bowls and pound it with glue, ten thousand strokes of the pestle. Every mountain you ever stood on was somebody\'s evening.'],
      ],
    },
    {
      id: 'tea', name: 'Mother Ha, tea seller', x: -56, z: riverAt(-56) - 36.4, yaw: 0,
      talks: [
        ['Sit, sit. Chestnut or barley? Barley, for you. You look as if you have been struck by lightning.', 'Three times? Then two cups. And I tap the table for you, since your fingers are still shaking. That is how a guest says thank you here.'],
        ['There were four bridges when I was a girl. I remember walking on the fourth, with a boy who had a kite. Nobody else does. Not the bridge, not the boy.', 'So I float a lamp for him. I write on it, the one with the kite. It always burns longest.'],
        ['You have seen the snuffers? Black coats, quiet shoes. They were lampkeepers. They only wanted one night of sleep. Do not hate them. Do hit them.'],
      ],
    },
    {
      id: 'bridgekeeper', name: 'Uncle Dao, bridge keeper', x: 45, z: riverAt(45) - 30, yaw: -1.2,
      talks: [
        ['The terraces are the only way up on foot. The bridges start at the top.', 'Hold the rope. It is older than the town, and in a worse temper. And step in the middle. The sides are for ghosts, it is only polite.'],
        ['I oil the planks and count them. One hundred and six. Tell me if you count fewer.', 'My surname is Dao. It means knife. In the rivers and lakes they called me Uncle Knife, and I was good at it. Now I am good at rope. Rope is harder.'],
      ],
    },
  ],
  shape: (x, z, path) => {
    let h = shape(x, z, path);
    h = lerp(QUAY, h, smooth(12, 20, dist2(x, z, TOWN.x, TOWN.z - 10)));
    h = lerp(SOUTH, h, smooth(13, 26, dist2(x, z, 6, 104)));
    for (const [lx, lz, top] of LANDINGS) h = lerp(top, h, smooth(5, 13, dist2(x, z, lx, lz)));
    // Keep the lip of the cliff out from under the planks, or feet would catch on it.
    for (const b of BRIDGES) {
      const along = (x - b.x) * Math.sin(b.yaw) + (z - b.z) * Math.cos(b.yaw);
      const across = Math.abs((x - b.x) * Math.cos(b.yaw) - (z - b.z) * Math.sin(b.yaw));
      const left = b.d / 2 - Math.abs(along);
      if (left > 0 && across < 5) h = Math.min(h, b.top - (b.sag ?? 0) * (1 - Math.pow((2 * along) / b.d, 2)) - 1.3 * smooth(0, 5, left));
    }
    return h + (noise(x / 5, z / 5) - 0.5) * 0.2 * smooth(3, 9, path) * smooth(4, 8, h);
  },
  forest: () => 0,
};
