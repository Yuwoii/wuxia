import { clamp, dist2, fbm, lerp, noise, smooth } from './math';
import type { Building, Mesa, Path, Prop, Region, Sketch, Spawn } from './level';

/** The Inkstone, above the gorge: a winter night, and the black lake that every line in the scroll was drawn from. */

/** The lake lies in the well of the stone, and the last stick of ink stands in the middle of it. */
export const WELL = { x: 0, z: -10, r: 78 };
export const STICK: Mesa = { x: WELL.x, z: WELL.z, r: 21, top: 84 };
export const WAYHOUSE = { x: -26, z: 146 };
/** The painter's terrace on the north wall, under the brush rack. */
export const STUDIO = { x: -18, z: -158, level: 42 };
const LOW = 6;
const SHOULDER = 72;
/** Compass bearings from the lake of the two cracks that part the terrace from the rest. */
const CRACKS = [0.84, -0.92];

/** Starts beside the shrine and points back up the hill. */
export const CHUTE = { x: 187, z: -88, dx: 0.669, dz: 0.743 };

const PATHS: Path[] = [
  [[0, 203], [-10, 176], [-22, 148], [20, 118], [74, 92], [132, 74], [178, 44], [196, 2], [192, -44], [190, -72]],
  [[-22, 148], [-20, 112], [-4, 84]],
  [[92, -168], [40, -172], [-18, -166], [-70, -152]],
];

/** 1 within `half` radians of a bearing, fading to 0 over `fade` more. */
const facing = (bearing: number, at: number, half: number, fade: number) => {
  const off = Math.abs(Math.atan2(Math.sin(bearing - at), Math.cos(bearing - at)));
  return smooth(half + fade, half, off);
};

function shape(x: number, z: number, path: number) {
  const rough = fbm(x / 44 - 7, z / 44 + 19) - 0.5;
  const fine = fbm(x / 14 + 31, z / 14, 3) - 0.5;
  const calm = smooth(2, 15, path);
  const dx = x - WELL.x;
  const dz = z - WELL.z;
  const d = Math.hypot(dx, dz) + rough * 12;
  const bearing = Math.atan2(dx, -dz);

  // South: low drifts between the lake and the river.
  let h = 3 + smooth(WELL.r + 4, WELL.r + 40, d) * (LOW - 3) + (rough * 7 + fine) * calm * smooth(WELL.r, WELL.r + 30, d);
  // West: a broken wall of ice.
  h = lerp(h, 50 + rough * 22 * calm + fine * 3, facing(bearing, -1.6, 0.62, 0.5) * smooth(WELL.r + 14, WELL.r + 36, d));
  // East: one long white slope, steep enough to run away with a sword.
  const slope = clamp((d - WELL.r - 8) / 108, 0, 1);
  h = lerp(h, 3 + (SHOULDER - 3) * slope + (rough * 5 + fine) * calm, facing(bearing, 1.72, 0.66, 0.42));
  // North: a sheer wall with the terrace on top.
  h = lerp(h, STUDIO.level + (rough * 5 + fine) * calm * smooth(20, 60, dist2(x, z, STUDIO.x, STUDIO.z)), facing(bearing, 0, 0.72, 0.2) * smooth(WELL.r + 5, WELL.r + 17, d));
  // A chute from the shoulder down to the crack, to leap it from.
  const [ox, oz] = [x - CHUTE.x, z - CHUTE.z];
  const down = -ox * CHUTE.dx - oz * CHUTE.dz;
  const aside = Math.abs(ox * CHUTE.dz - oz * CHUTE.dx);
  if (down > 0 && down < 70) h = Math.min(h, lerp(SHOULDER - 26 * smooth(-6, 40, down), h, smooth(9, 21, aside)));
  // And a hollow on the other side to come down in.
  else if (down > 0) h = lerp(STUDIO.level - 6, h, Math.max(smooth(12, 30, aside), smooth(92, 118, down)));

  // The cracks run from the lake to the mountains.
  let split = 99;
  for (const at of CRACKS) {
    if (dx * Math.sin(at) - dz * Math.cos(at) > 0) split = Math.min(split, Math.abs(dx * Math.cos(at) + dz * Math.sin(at) + rough * 9));
  }
  h = lerp(-5, h, smooth(19, 24, split));

  h = lerp(LOW, h, smooth(32, 56, dist2(x, z, WAYHOUSE.x, WAYHOUSE.z)));
  h = lerp(-7, h, smooth(WELL.r - 10, WELL.r + 8, d));
  // The frozen river to the south, and mountains everywhere else.
  h = lerp(h, -7, smooth(206, 224, z + rough * 8));
  const edge = Math.max(Math.abs(x), -z);
  h += smooth(212, 266, edge + rough * 22) * 86 * smooth(236, 190, z) * smooth(18, 32, split);
  return h + (noise(x / 6, z / 6) - 0.5) * 0.25 * smooth(3, 9, path) * smooth(4, 8, h);
}

/** Scraps of finished rock in the air round the stick. The painter sketched the way between them and never inked it. */
const SCRAPS: Mesa[] = ([[22, -88, 48], [48, -62, 54], [58, -24, 60], [49, 16, 66], [17, 42, 72], [-22, 40, 78]] as const).map(([x, z, top]) => ({ x, z, r: 4.2, top, bottom: top - 7 }));

/** A line between two rocks, from edge to edge. */
function line(a: Mesa, b: Mesa): Sketch {
  const d = dist2(a.x, a.z, b.x, b.z);
  const [dx, dz] = [(b.x - a.x) / d, (b.z - a.z) / d];
  return { ax: a.x + dx * (a.r - 1.2), ay: a.top, az: a.z + dz * (a.r - 1.2), bx: b.x - dx * (b.r - 1.2), by: b.top, bz: b.z - dz * (b.r - 1.2) };
}
/** Where the way up leaves the terrace. */
export const FIRST: Mesa = { x: 2, z: -110, r: 2, top: STUDIO.level };
const WAY = [FIRST, ...SCRAPS, STICK];
const SKETCH = WAY.slice(1).map((m, i) => line(WAY[i], m));

const PINNACLES: Mesa[] = [
  ...SCRAPS,
  { x: -112, z: 74, r: 8, top: 46 },
  { x: -140, z: 118, r: 11, top: 62 },
  { x: -168, z: 60, r: 9, top: 78 },
  { x: -106, z: -108, r: 9, top: 76 },
  { x: -120, z: -172, r: 13, top: 96 },
  { x: -176, z: -40, r: 11, top: 88 },
  { x: 60, z: -196, r: 9, top: 82 },
  { x: 118, z: 150, r: 10, top: 44 },
  { x: 168, z: 128, r: 12, top: 66 },
  { x: 204, z: 92, r: 8, top: 74 },
];

const house = (x: number, z: number, yaw: number, w: number, d: number, kind: Building['kind'] = 'house', base = LOW): Building => ({
  x, z, yaw, w, d, base, eave: kind === 'inn' ? 6.4 : 3.4, ridge: kind === 'inn' ? 9.4 : 5.8, kind,
});
const BUILDINGS: Building[] = [
  house(-40, 142, 1.35, 14, 9, 'inn'),
  house(-36, 160, 1.8, 9, 7),
  house(-37, 125, 0.35, 9, 7),
  house(0, 148, -0.5, 8, 6.5),
  // The painter's rooms.
  house(-18, -180, 0, 17, 10, 'inn', STUDIO.level),
  house(-42, -174, 0.45, 11, 8, 'house', STUDIO.level),
  house(8, -178, -0.35, 11, 8, 'house', STUDIO.level),
];

const PROPS: Prop[] = [
  { kind: 'wood', x: -31, z: 135, yaw: 1.4, r: 0.95, h: 1.15 },
  { kind: 'wood', x: -28.5, z: 162, yaw: 0.2, r: 0.95, h: 1.15 },
  { kind: 'well', x: -12, z: 133, yaw: 0.4, r: 1.05, h: 2.3 },
  { kind: 'cart', x: -14, z: 160, yaw: 0.9, r: 1.25, h: 1.05 },
  { kind: 'barrels', x: -31, z: 150.5, yaw: 1, r: 0.9, h: 1 },
  { kind: 'lantern', x: -4, z: 184, yaw: 0 },
  { kind: 'lantern', x: -14, z: 166, yaw: Math.PI },
  { kind: 'lantern', x: -29, z: 143, yaw: 0 },
  { kind: 'lantern', x: -14, z: 116, yaw: Math.PI },
  { kind: 'lantern', x: -26, z: -170, yaw: 0 },
  { kind: 'lantern', x: -10, z: -170, yaw: Math.PI },
];

const SPAWNS: Spawn[] = [
  // Round the lake.
  { kind: 'blot', x: 12, z: 92 },
  { kind: 'blot', x: -44, z: 88 },
  // Up the long slope.
  { kind: 'draft', x: 72, z: 96 },
  { kind: 'draft', x: 108, z: 84 },
  { kind: 'blot', x: 126, z: 70 },
  { kind: 'sealer', x: 152, z: 60 },
  { kind: 'draft', x: 182, z: 34 },
  { kind: 'draft', x: 190, z: 26 },
  { kind: 'blot', x: 194, z: -10 },
  { kind: 'sealer', x: 194, z: -40 },
  // On the terrace.
  { kind: 'draft', x: 84, z: -164 },
  { kind: 'draft', x: 76, z: -172 },
  { kind: 'sealer', x: 48, z: -156 },
  { kind: 'blot', x: 28, z: -132 },
  { kind: 'draft', x: -62, z: -146 },
  { kind: 'sealer', x: -74, z: -158 },
  { kind: 'blot', x: -48, z: -128 },
];

export const INKSTONE: Region = {
  id: 'inkstone', name: 'The Inkstone', motto: 'Where every line was wet once', terrace: LOW,
  spawn: { x: 0, z: 198, yaw: Math.PI },
  paths: PATHS, mesas: PINNACLES, stairs: [], decks: [], walls: [STICK], piers: SCRAPS, sketch: SKETCH,
  shrines: [
    { id: 0, name: 'Shoulder Shrine', realm: 5, seal: '雪', x: 190, z: -80, level: SHOULDER },
    { id: 1, name: 'Studio Shrine', realm: 6, seal: '稿', x: -18, z: -150, level: STUDIO.level },
  ],
  buildings: BUILDINGS, props: PROPS, spawns: SPAWNS, lotuses: [],
  herbs: ([[14, 128], [-6, 98], [66, 100], [150, 60], [186, 24], [30, -164], [-60, -148]] as const).map(([x, z], i) => ({ id: 200 + i, x, z })),
  arena: {
    x: STICK.x, z: STICK.z, r: 20, top: STICK.top, boss: 'copyist', helper: 'draft', from: { x: STICK.x + 2, z: STICK.z - 7 }, narrow: 13, name: 'The Copyist', opening: '"I have copied every sword art under heaven. Now show me yours."',
    phases: [['He has learned your moves', '"I have your sword art now. Try to beat yourself!"'], ['He has nothing left to copy', 'For the first time he paints a stroke of his own']],
    won: ['始', 'The first line is drawn', 'Mo Lin looks at the first stroke that he has ever painted himself, and laughs until the tears run. The wind over the lake dies down.'],
  },
  wind: true, run: { ...CHUTE, long: 43 },
  ferry: { x: -6, z: 203, to: 'farbank' },
  npcs: [
    {
      id: 'wayhouse', look: 'tea', name: 'Grandmother Yin, wayhouse keeper', x: -31, z: 146.5, yaw: 1.4,
      after: ['The wind has stopped. It has not been so quiet here since I was a girl.', 'Mo Lin came down this morning and asked for one sheet of paper. He wants to paint something of his own. I gave him the best I had.', 'And look at my chart! I have inked the last stroke. Spring is coming.'],
      talks: [
        ['Come in, quickly, and shut the door! Tonight is the winter solstice, so there are dumplings. Eat, or your ears will freeze off.', 'You want to go out on the lake? Many swordsmen have sat at this table and said that. None of them came back.'],
        ['That black mountain in the lake is an ink stick, the last ink of the painter. It was much higher when I was young.', 'This is my winter chart. I ink one stroke every day from the solstice on, and with the last one spring comes. But that day never comes. It has been winter here for years.'],
        ['A light still burns in the studio on the mountain. The painter left it seven hundred years ago.', 'That is Mo Lin. He was a student of the Black Pool Academy, and he could copy any picture and any sword art. I asked him once to paint something of his own. He held the brush all night, and the paper stayed empty.'],
      ],
    },
  ],
  shape: (x, z, path) => {
    let h = shape(x, z, path);
    h = lerp(SHOULDER, h, smooth(13, 28, dist2(x, z, 190, -80)));
    h = lerp(STUDIO.level, h, smooth(5, 12, dist2(x, z, FIRST.x, FIRST.z)));
    h = lerp(STUDIO.level, h, smooth(38, 54, dist2(x, z, STUDIO.x, STUDIO.z - 8)));
    return h;
  },
  forest: () => 0,
};
