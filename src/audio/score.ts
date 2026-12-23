import type { ManualId } from '../sim/duels';
import type { Region } from '../sim/level';
import { Bus, type Synth, type Tone, type Voice } from './synth';

/**
 * The written music. In the valley one tune, "The Mountain", runs through the game: quiet in the village, chopped up
 * in fights, bowed and heavy for the boss, and whole only once the painting is finished.
 * Lantern Gorge belongs to another scroll and has its own, "Ten Thousand Lamps". It leans on G where the
 * Mountain leans on D, so the same strings sound like evening. Lute and fiddle carry it.
 * The Inkstone's is "The First Line". Its verses all stop on A, as if waiting, and its boss fights to the other two
 * regions' tunes. Only when he draws a stroke of his own is the line that answers them heard, and it comes home to F.
 * Duels with hidden masters have "Guest and Host". The master asks two bars on an instrument of their own, and the
 * zither, which is the player, answers. Once the master is in earnest nobody waits for an answer any more.
 */

export type Place = 'village' | 'forest' | 'stairs' | 'lake' | 'sky' | 'peak' | 'town' | 'river' | 'terraces' | 'heights' | 'tower' | 'lamplit' | 'wayhouse' | 'shore' | 'slope' | 'studio' | 'stick' | 'glide';
export type Mood = 'still' | 'calm' | 'fight' | 'storm' | 'boss' | 'duel';

export interface Scene {
  mood: Mood;
  place: Place;
  /** How dangerous a fight is, 0..1. */
  heat: number;
  /** Boss phase 0..2. */
  phase: number;
  /** The master in a duel. The phase is 1 once they are in earnest. */
  master?: ManualId;
  /** How far through a tribulation, 0..1. */
  storm: number;
  /** This region's boss is beaten, and its painting is finished. */
  whole: boolean;
  /** Each region fights to a tune of its own. */
  region: Region['id'];
}

// D minor pentatonic, as a guzheng is often tuned. Step 0 is D3 and step 5 is D4.
const STEPS = [0, 3, 5, 7, 10];
const note = (step: number) => 50 + 12 * Math.floor(step / 5) + STEPS[((step % 5) + 5) % 5];
export const midi = note;

const REST = -99;
/** [step, length in eighths] */
type Phrase = [number, number][];
/** Three steps that sound well together, lowest first. */
const CHORDS: Record<string, [number, number, number]> = { D: [0, 3, 5], F: [1, 4, 6], G: [2, 5, 7], A: [3, 5, 8], C: [-1, 2, 4] };

interface Part {
  tune: Phrase;
  chords: string;
}

const P = (chords: string, ...tune: number[]): Part => {
  const out: Phrase = [];
  for (let i = 0; i < tune.length; i += 2) out.push([tune[i], tune[i + 1]]);
  return { chords, tune: out };
};

// Four bars each. A bar is eight eighths, or six in the forest.
const TUNES: Record<string, Part> = {
  // The Mountain: asks, answers, climbs, comes home.
  M1: P('DFGD', 7, 3, 8, 1, 10, 4, 9, 2, 8, 1, 7, 1, 8, 4, 7, 2, 5, 2, 6, 3, 7, 1, 5, 6, REST, 2),
  M2: P('DAFD', 10, 3, 11, 1, 12, 2, 10, 2, 9, 2, 10, 1, 9, 1, 8, 4, 7, 1, 8, 1, 9, 2, 8, 2, 6, 2, 5, 6, REST, 2),
  M3: P('GDFC', 12, 3, 13, 1, 12, 2, 10, 2, 11, 2, 10, 1, 9, 1, 10, 4, 8, 2, 9, 1, 8, 1, 7, 2, 6, 2, 7, 6, REST, 2),
  M4: P('DCAD', 8, 2, 7, 1, 6, 1, 5, 4, 4, 2, 5, 1, 6, 1, 7, 4, 8, 1, 10, 1, 8, 1, 7, 1, 6, 2, 7, 2, 5, 6, REST, 2),
  // Bamboo, in three.
  B1: P('DDGA', 5, 3, 6, 1, 7, 2, 8, 6, 7, 2, 6, 2, 5, 2, 3, 6),
  B2: P('DGCA', 5, 3, 7, 1, 8, 2, 10, 6, 9, 2, 8, 2, 7, 2, 8, 6),
  B3: P('DFGD', 10, 2, 9, 2, 8, 2, 9, 3, 8, 1, 7, 2, 6, 2, 7, 2, 6, 2, 5, 6),
  // The Stairs: long notes and wide steps.
  S1: P('DGDF', 10, 4, 13, 4, 12, 2, 11, 2, 10, 4, 8, 4, 10, 4, 9, 6, REST, 2),
  S2: P('DGGD', 10, 4, 13, 4, 15, 4, 13, 2, 12, 2, 11, 2, 12, 2, 10, 4, 10, 6, REST, 2),
  // The lake: hardly moves.
  L1: P('DFGD', 8, 6, 7, 2, 6, 4, 5, 4, 7, 6, 6, 2, 5, 6, REST, 2),
  L2: P('DFCD', 10, 6, 9, 2, 8, 4, 9, 4, 7, 3, 8, 1, 6, 4, 5, 6, REST, 2),
  // The blank peak: the tune, with most of it rubbed out.
  X1: P('DDDD', 7, 3, 8, 1, REST, 12, 7, 2, REST, 14),
  X2: P('DDDD', 10, 3, REST, 13, 8, 4, REST, 12),
  // Ten Thousand Lamps: three lines, always home to G.
  N1: P('GCFG', 7, 3, 9, 1, 10, 4, 9, 2, 8, 1, 7, 1, 9, 4, 8, 2, 6, 2, 8, 3, 9, 1, 7, 6, REST, 2),
  N2: P('GDCG', 10, 3, 12, 1, 10, 2, 9, 2, 8, 3, 9, 1, 10, 4, 9, 1, 8, 1, 7, 2, 6, 2, 9, 2, 7, 6, REST, 2),
  N3: P('FCDG', 11, 3, 10, 1, 9, 2, 8, 2, 9, 3, 10, 1, 9, 4, 8, 2, 7, 1, 6, 1, 5, 4, 6, 1, 8, 1, 7, 4, REST, 2),
  // On the river: the same tune at half the pace.
  R1: P('GGCC', 7, 6, 9, 2, 10, 8, 9, 4, 8, 2, 7, 2, 9, 6, REST, 2),
  R2: P('FFGG', 8, 4, 6, 4, 8, 6, 9, 2, 7, 8, REST, 8),
  // On the bridges: wide steps over a drop.
  H1: P('GGFD', 7, 4, 10, 4, 12, 6, 10, 2, 9, 4, 8, 4, 10, 6, REST, 2),
  H2: P('CDFG', 12, 4, 14, 4, 13, 3, 12, 1, 10, 4, 9, 2, 10, 2, 8, 4, 7, 6, REST, 2),
  // At the Unlit Tower: the lamps that did not catch are notes that do not come.
  T1: P('GGGG', 7, 3, 9, 1, REST, 6, 8, 1, REST, 13, 7, 2, REST, 6),
  T2: P('GGGG', 10, 3, REST, 8, 9, 1, REST, 20),
  // The Inkstone: verses that stop before they are finished.
  K1: P('AFCA', 8, 4, 10, 1, 9, 3, 8, 2, 6, 2, 9, 4, 9, 2, 7, 2, 6, 1, 7, 3, 8, 6, REST, 2),
  K2: P('DCFA', 10, 3, 12, 1, 10, 4, 9, 2, 10, 1, 9, 1, 7, 4, 6, 2, 8, 2, 9, 2, 11, 2, 8, 6, REST, 2),
  K3: P('AADA', 8, 6, 13, 2, 12, 8, 10, 4, 9, 4, 8, 6, REST, 2),
  // The First Line, which answers them.
  O1: P('FCDF', 6, 1, 7, 1, 8, 1, 9, 1, 11, 4, 9, 2, 8, 1, 7, 1, 9, 4, 10, 3, 8, 1, 10, 2, 12, 2, 11, 6, REST, 2),
  O2: P('GFCF', 12, 3, 10, 1, 12, 2, 13, 2, 11, 2, 10, 2, 8, 4, 9, 1, 10, 1, 9, 1, 7, 1, 9, 4, 6, 6, REST, 2),
  // On the ink stick: somebody starts to copy a line, and stops.
  Y1: P('AAAA', 6, 1, 7, 1, 8, 1, 9, 1, REST, 12, 8, 2, REST, 14),
  Y2: P('AAAA', 8, 3, REST, 13, 10, 1, 9, 3, REST, 12),
};

/** Guest and Host: in each, two bars of question and two of answer. */
const GUEST: Part[] = [
  P('DGAD', 10, 1, 10, 1, 12, 2, 13, 2, 12, 2, 10, 3, 9, 1, 8, 4, 7, 1, 8, 1, 10, 2, 9, 2, 8, 2, 7, 2, 6, 2, 5, 4),
  P('FCAD', 13, 3, 12, 1, 13, 2, 15, 2, 12, 2, 10, 1, 12, 1, 11, 4, 10, 2, 12, 1, 10, 1, 9, 2, 8, 2, 7, 1, 8, 1, 9, 2, 10, 4),
];

type Under = 'reeds' | 'none' | 'sparse' | 'broken' | 'roll' | 'drone' | 'lamps' | 'row';
interface Verse {
  tune: string;
  /** `band` is everybody, each with flowers of their own on the same tune. */
  lead: 'zheng' | 'flute' | 'both' | 'fiddle' | 'lute' | 'duet' | 'xiao' | 'qin' | 'suona' | 'band';
  under: Under;
  /** Moves the lead by whole octaves. */
  up?: number;
}
interface Song {
  /** Seconds for an eighth note. */
  beat: number;
  bar: 6 | 8;
  /** Seconds of only wind and birds after each song. */
  hush: [number, number];
  songs: Verse[][];
}

const v = (tune: string, lead: Verse['lead'], under: Under, up = 0): Verse => ({ tune, lead, under, up });

const PLACES: Record<Place, Song> = {
  village: {
    beat: 0.4, bar: 8, hush: [9, 18],
    songs: [
      [v('M1', 'zheng', 'broken'), v('M2', 'zheng', 'broken'), v('M3', 'flute', 'reeds'), v('M4', 'band', 'broken')],
      [v('M3', 'lute', 'sparse'), v('M4', 'flute', 'reeds')],
      [v('M1', 'flute', 'sparse'), v('M4', 'zheng', 'broken')],
    ],
  },
  forest: {
    beat: 0.46, bar: 6, hush: [12, 24],
    songs: [
      [v('B1', 'xiao', 'sparse'), v('B2', 'flute', 'broken'), v('B3', 'flute', 'broken')],
      [v('B1', 'zheng', 'none'), v('B3', 'zheng', 'sparse')],
      [v('B2', 'zheng', 'broken'), v('B1', 'flute', 'broken'), v('B3', 'both', 'broken')],
    ],
  },
  stairs: {
    beat: 0.45, bar: 8, hush: [12, 22],
    songs: [
      [v('S1', 'xiao', 'drone'), v('S2', 'xiao', 'sparse')],
      [v('M1', 'qin', 'none'), v('S2', 'both', 'broken')],
    ],
  },
  lake: {
    beat: 0.36, bar: 8, hush: [8, 16],
    songs: [
      [v('L1', 'flute', 'roll'), v('L2', 'flute', 'roll')],
      [v('L1', 'zheng', 'roll', 1), v('L2', 'fiddle', 'roll'), v('L1', 'flute', 'roll')],
    ],
  },
  sky: {
    beat: 0.31, bar: 8, hush: [3, 6],
    songs: [
      [v('M3', 'flute', 'roll'), v('S2', 'flute', 'roll'), v('M4', 'both', 'roll')],
      [v('S1', 'flute', 'roll'), v('S2', 'both', 'roll'), v('M2', 'flute', 'roll')],
    ],
  },
  town: {
    beat: 0.37, bar: 8, hush: [9, 17],
    songs: [
      [v('N1', 'lute', 'row'), v('N2', 'lute', 'row'), v('N3', 'fiddle', 'reeds'), v('N1', 'band', 'row')],
      [v('N3', 'lute', 'lamps'), v('N2', 'fiddle', 'row')],
      [v('N1', 'fiddle', 'lamps'), v('N3', 'lute', 'row'), v('N2', 'band', 'reeds')],
    ],
  },
  river: {
    beat: 0.42, bar: 8, hush: [12, 22],
    songs: [
      [v('R1', 'xiao', 'row'), v('R2', 'xiao', 'row')],
      [v('R1', 'fiddle', 'lamps'), v('R2', 'lute', 'lamps')],
    ],
  },
  terraces: {
    beat: 0.4, bar: 8, hush: [12, 24],
    songs: [
      [v('N3', 'flute', 'sparse'), v('N1', 'flute', 'row')],
      [v('N2', 'lute', 'sparse'), v('R2', 'fiddle', 'sparse')],
    ],
  },
  heights: {
    beat: 0.46, bar: 8, hush: [12, 22],
    songs: [
      [v('H1', 'fiddle', 'drone'), v('H2', 'flute', 'lamps')],
      [v('H1', 'xiao', 'drone'), v('R2', 'duet', 'drone')],
    ],
  },
  // Flying again, under sky that the beacons brought back.
  lamplit: {
    beat: 0.31, bar: 8, hush: [3, 6],
    songs: [
      [v('N3', 'flute', 'roll'), v('H2', 'flute', 'roll'), v('N1', 'both', 'roll')],
      [v('H1', 'flute', 'roll'), v('N2', 'duet', 'roll'), v('N3', 'both', 'roll')],
    ],
  },
  wayhouse: {
    beat: 0.42, bar: 8, hush: [10, 18],
    songs: [
      [v('K1', 'zheng', 'broken'), v('K2', 'flute', 'broken'), v('K1', 'both', 'broken')],
      [v('K2', 'lute', 'sparse'), v('K1', 'fiddle', 'broken')],
    ],
  },
  shore: {
    beat: 0.5, bar: 8, hush: [12, 24],
    songs: [
      [v('K1', 'xiao', 'lamps'), v('K3', 'fiddle', 'lamps')],
      [v('K3', 'zheng', 'lamps', 1), v('K1', 'fiddle', 'drone')],
    ],
  },
  slope: {
    beat: 0.45, bar: 8, hush: [12, 22],
    songs: [
      [v('K3', 'xiao', 'drone'), v('K2', 'xiao', 'sparse')],
      [v('K3', 'fiddle', 'drone'), v('K1', 'both', 'sparse')],
    ],
  },
  studio: {
    beat: 0.46, bar: 8, hush: [10, 20],
    songs: [
      [v('K2', 'qin', 'none'), v('K1', 'qin', 'none')],
      [v('K1', 'xiao', 'none'), v('K2', 'duet', 'sparse')],
    ],
  },
  stick: { beat: 0.5, bar: 8, hush: [6, 11], songs: [[v('Y1', 'qin', 'drone')], [v('Y2', 'flute', 'none')]] },
  // On the sword, downhill.
  glide: {
    beat: 0.27, bar: 8, hush: [3, 6],
    songs: [
      [v('K3', 'flute', 'roll'), v('K2', 'both', 'roll'), v('K1', 'flute', 'roll')],
      [v('K1', 'both', 'roll'), v('K3', 'fiddle', 'roll'), v('K2', 'flute', 'roll')],
    ],
  },
  tower: { beat: 0.5, bar: 8, hush: [7, 12], songs: [[v('T1', 'qin', 'drone')], [v('T2', 'fiddle', 'none')]] },
  peak: { beat: 0.5, bar: 8, hush: [6, 10], songs: [[v('X1', 'qin', 'drone')], [v('X2', 'xiao', 'none')]] },
};

/** Each region's tune from end to end, for when its boss is beaten. */
const MOUNTAIN: Verse[] = [v('M1', 'zheng', 'broken'), v('M2', 'both', 'broken'), v('M3', 'flute', 'reeds'), v('M4', 'band', 'broken'), v('M3', 'band', 'reeds'), v('M4', 'zheng', 'sparse')];
const ALL_LAMPS: Verse[] = [v('N1', 'lute', 'row'), v('N2', 'duet', 'row'), v('N3', 'both', 'reeds'), v('N1', 'band', 'row'), v('N3', 'band', 'reeds'), v('N1', 'lute', 'lamps')];
const FIRST_LINE: Verse[] = [v('O1', 'xiao', 'none'), v('K1', 'qin', 'sparse'), v('O2', 'both', 'broken'), v('K2', 'duet', 'reeds'), v('O1', 'band', 'broken'), v('O2', 'zheng', 'sparse')];
/** `like` is the place whose pace it takes. */
const WHOLE: Record<Region['id'], { song: Verse[]; like: Place }> = {
  valley: { song: MOUNTAIN, like: 'village' }, farbank: { song: ALL_LAMPS, like: 'town' }, inkstone: { song: FIRST_LINE, like: 'wayhouse' },
};

/** Drum patterns in sixteenths. Capitals are accents. */
interface Beat {
  drum: string;
  tom: string;
  block: string;
}
const BEATS: Record<'low' | 'mid' | 'high' | 'fill' | 'heavy' | 'skip' | 'race' | 'trudge' | 'gale', Beat> = {
  low: { drum: 'X.......x.......', tom: '......x.....x.x.', block: '....x.......x...' },
  mid: { drum: 'X.....x.x..x....', tom: '...x....X.....xx', block: '....x..x....x...' },
  high: { drum: 'X..x..X.x..x..x.', tom: '..x.x..xX.x.xxxx', block: 'x...x.x.x...x.xx' },
  heavy: { drum: 'X.......X..x....', tom: '......xx......x.', block: '............x...' },
  // The gorge counts three, three, two.
  skip: { drum: 'X.....x.....x...', tom: '...x....X..x..x.', block: 'x..x..x.x..x..x.' },
  race: { drum: 'X..x..X.x..x..X.', tom: '..xx.xx.X.xx.xxx', block: 'x..x..x.x..x..x.' },
  // The Inkstone: four, three, three, two, four.
  trudge: { drum: 'X...x..X..x.x...', tom: '..x...x..x....xx', block: '....x..x..x.x...' },
  gale: { drum: 'X..xX..X..x.X.x.', tom: 'x.x..xx.xx.x.xxx', block: '..x.x..x..x.x.x.' },
  fill: { drum: 'X...x...X.X.X.X.', tom: 'x.xxX.xxX.xxXxXX', block: 'x...x...x...x...' },
};

/**
 * Strokes of the opera's percussion, as its players write them: c is cang (all the metal at once), q is cai (cymbals),
 * t is tai (small gong), d is da (the leader's drum). One letter to a step, and a dot waits.
 */
const OPERA = {
  /** Four Blows: an actor strides in, turns, and freezes on the last one. */
  four: '..dtc...c.qtctqtc...',
  /** Sudden Wind: danger, war. */
  wind: 'cqcqcqcq',
  /** Rushing Head: feet and blades, turn by turn. */
  rush: 'c.q.t.q.c.q.tqtq',
  /** And stop. */
  close: 'dtc.q.t.c...',
};

// Lute figures for one bar of sixteenths, as places in the chord.
const FIGURES = ['0.0.1.0.2.0.1.0.', '0.010.2.0.012.1.', '0.2.1.2.0.2.1.21'];

/** Eight bars of lead for a fight: scraps of the Mountain, in eighths. */
const RIFFS: Part[] = [
  P('DDFGDDCA', 10, 3, 11, 1, 12, 2, 10, 2, REST, 8, 9, 2, 10, 1, 9, 1, 8, 4, 7, 3, 8, 1, 7, 4, 10, 3, 11, 1, 12, 2, 13, 2, REST, 4, 12, 2, 10, 2, 9, 2, 8, 1, 7, 1, 9, 4, 8, 6, REST, 2),
  P('DFGDDFAD', 7, 3, 8, 1, 10, 4, 9, 2, 8, 1, 7, 1, 8, 4, REST, 4, 7, 2, 6, 2, 5, 6, REST, 2, 10, 1, 10, 1, 11, 2, 13, 4, 11, 2, 10, 1, 9, 1, 11, 4, 8, 2, 10, 2, 9, 2, 8, 2, 10, 6, REST, 2),
];

/** The same for the gorge: scraps of Ten Thousand Lamps. */
const LAMP_RIFFS: Part[] = [
  P('GGCFGDCG', 7, 3, 9, 1, 10, 2, 9, 2, REST, 8, 9, 2, 10, 1, 9, 1, 7, 4, 8, 3, 6, 1, 8, 4, 7, 3, 9, 1, 10, 2, 12, 2, REST, 4, 10, 2, 8, 2, 9, 2, 7, 1, 6, 1, 4, 4, 7, 6, REST, 2),
  P('GFCGFCDG', 10, 3, 12, 1, 10, 4, 11, 2, 10, 1, 9, 1, 8, 4, REST, 4, 9, 2, 7, 2, 7, 6, REST, 2, 8, 1, 8, 1, 9, 2, 11, 4, 9, 2, 10, 1, 9, 1, 7, 4, 8, 2, 10, 2, 12, 1, 10, 1, 8, 2, 7, 6, REST, 2),
];

/** And for the Inkstone. */
const INK_RIFFS: Part[] = [
  P('AFCADGCA', 8, 1, 8, 1, 10, 2, 9, 1, 8, 1, 6, 2, REST, 8, 9, 2, 7, 1, 9, 1, 10, 2, 9, 2, 8, 6, REST, 2, 10, 3, 12, 1, 13, 2, 12, 2, 10, 4, REST, 4, 9, 2, 10, 1, 9, 1, 7, 2, 6, 2, 8, 6, REST, 2),
  P('AADFCGDA', 13, 3, 12, 1, 10, 4, REST, 4, 8, 2, 9, 2, 10, 1, 10, 1, 12, 2, 10, 4, 9, 2, 8, 2, 6, 4, REST, 4, 7, 2, 9, 2, 10, 3, 9, 1, 7, 4, 8, 2, 10, 2, 9, 1, 7, 1, 6, 2, 8, 6, REST, 2),
];

interface FightStyle {
  riffs: Part[];
  mid: keyof typeof BEATS;
  high: keyof typeof BEATS;
  /** Lead when it is hot, and in turns when it is not. */
  leads: [hot: Verse['lead'], first: Verse['lead'], second: Verse['lead']];
}
const FIGHTS: Record<Region['id'], FightStyle> = {
  valley: { riffs: RIFFS, mid: 'mid', high: 'high', leads: ['suona', 'zheng', 'flute'] },
  farbank: { riffs: LAMP_RIFFS, mid: 'skip', high: 'race', leads: ['suona', 'lute', 'fiddle'] },
  inkstone: { riffs: INK_RIFFS, mid: 'trudge', high: 'gale', leads: ['both', 'fiddle', 'zheng'] },
};

interface Stage {
  beat: number;
  beats: (keyof typeof BEATS)[];
  tunes: string[];
  lead: Verse['lead'];
  up: number;
}
const BOSS: Stage[] = [
  { beat: 0.146, beats: ['heavy', 'heavy', 'heavy', 'mid'], tunes: ['M1', 'M2', 'M1', 'M4'], lead: 'fiddle', up: 0 },
  { beat: 0.117, beats: ['mid', 'mid', 'high', 'mid'], tunes: ['M3', 'M4', 'M2', 'M1'], lead: 'both', up: 0 },
  { beat: 0.104, beats: ['high', 'mid', 'high', 'high'], tunes: ['M2', 'M3', 'M2', 'M4'], lead: 'suona', up: 0 },
];
/** The Last Lamplighter: slow and wide while the lamps burn, then the tune itself, then the tune with holes in it. */
const LAMPLIGHTER: Stage[] = [
  { beat: 0.15, beats: ['heavy', 'skip', 'heavy', 'skip'], tunes: ['H1', 'N1', 'H2', 'N1'], lead: 'duet', up: 0 },
  { beat: 0.121, beats: ['skip', 'skip', 'race', 'skip'], tunes: ['N1', 'N2', 'N3', 'N2'], lead: 'both', up: 0 },
  { beat: 0.108, beats: ['race', 'skip', 'race', 'race'], tunes: ['N2', 'N3', 'N2', 'N1'], lead: 'fiddle', up: 1 },
];
/** The Copyist: the abbot's tune, then the lamplighter's, and at last one that nobody has played before. */
const COPYIST: Stage[] = [
  { beat: 0.135, beats: ['heavy', 'mid', 'heavy', 'mid'], tunes: ['M1', 'M2', 'M3', 'M4'], lead: 'zheng', up: 0 },
  { beat: 0.12, beats: ['skip', 'race', 'skip', 'race'], tunes: ['N1', 'N2', 'N3', 'N1'], lead: 'duet', up: 0 },
  { beat: 0.112, beats: ['trudge', 'gale', 'trudge', 'gale'], tunes: ['O1', 'O2', 'O1', 'O2'], lead: 'suona', up: 0 },
];
/** Each master's instrument and pace. `calm` and `hard` are the drums before and after they are in earnest; without any, only a wooden fish counts. */
interface Style {
  beat: number;
  lead: Verse['lead'];
  up: number;
  calm: keyof typeof BEATS | null;
  hard: keyof typeof BEATS;
}
const MASTER_STYLES: Record<ManualId, Style> = {
  // A porter's shawm, and a load on every first beat.
  leisandan: { beat: 0.138, lead: 'suona', up: 0, calm: 'heavy', hard: 'mid' },
  // The temple: breath and wood.
  kuzhu: { beat: 0.146, lead: 'xiao', up: 0, calm: null, hard: 'low' },
  yanjiu: { beat: 0.116, lead: 'lute', up: 0, calm: 'skip', hard: 'race' },
  // His strings are gone, so what is heard is the qin he remembers.
  liuwuxian: { beat: 0.154, lead: 'qin', up: 0, calm: null, hard: 'heavy' },
  lubushu: { beat: 0.132, lead: 'fiddle', up: 0, calm: 'heavy', hard: 'trudge' },
};

const STAGES: Record<Region['id'], Stage[]> = { valley: BOSS, farbank: LAMPLIGHTER, inkstone: COPYIST };

export class Score {
  private bus: Bus | null = null;
  private mood: Mood = 'still';
  private phase = 0;
  /** When the next piece of music is due. */
  private next = 0;
  private bar = 0;
  private verse = 0;
  private song: Verse[] = [];
  private place: Place = 'village';
  private readonly turn: Partial<Record<Place, number>> = {};
  /** When danger was last seen, so that a fight does not end between two enemies. */
  private danger = -9;
  private riff = 0;
  private finale = false;

  constructor(private readonly synth: Synth, private readonly out: AudioNode) {
    // Notes most likely to come first.
    synth.want('zheng', ...[0, 5, 7, 8, 10, 3, 9, 6, 2, 1, 4, -5, -3, -2, -4, 11, 12, 13].map(note));
    synth.want('drum');
    synth.want('tom');
    synth.want('block');
    synth.want('lute', ...[-5, -4, -3, -2, -1, -6, 0, 1, 2, 3].map(note));
    for (const name of ['daluo', 'xiaoluo', 'naobo', 'twist']) synth.want(name);
    synth.want('pipa', ...[7, 8, 9, 10, 6, 5, 11, 12, 13].map(note));
    synth.want('qin', ...[0, 3, 5, 6, 7, 8, 9, 10].map(note));
    synth.want('gong');
    synth.want('cymbal');
    // The slower music's notes can wait until fights are ready.
    synth.want('float', ...[5, 7, 8, 9, 10, 11, 12, 13, 14, 15].map(note));
    synth.want('qin', ...[1, 2, 4, 11, 12, -5, -2].map(note));
    synth.want('zhong', ...[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 13].map(note));
    synth.want('muyu');
    synth.want('bright');
    synth.want('bell');
  }

  /** Nothing plays until this time, to leave room for a moment such as a breakthrough. */
  hold(seconds: number) {
    const now = this.synth.ctx.currentTime;
    this.close(0.5);
    this.next = now + seconds;
    this.mood = 'still';
  }

  /** Drops what was playing, for a journey to another region. Its first song comes after `seconds`. */
  depart(seconds: number) {
    this.hold(seconds);
    this.song = [];
    this.verse = 0;
    this.finale = false;
  }

  /**
   * Each beacon lit brings back one more bar of the gorge's tune, and the last one brings it all, sung.
   * The notes go to the given bus, over the music that this silences. Returns how long it takes.
   */
  kindle(bus: Bus, lit: number, all: number) {
    const whole = lit >= all;
    return this.proclaim(bus, 'N1', 1.1, whole ? 32 : Math.min(lit, 4) * 8, whole);
  }

  /**
   * The end of a region, played by everybody. In the gorge the beacons only ever gave the tune's first line, and this is
   * its last. On the Inkstone it is the line that the other verses were waiting for.
   */
  crown(bus: Bus, after: number, name: 'N3' | 'O2') {
    const { tune, chords } = TUNES[name];
    const beat = 0.29;
    const at = this.synth.ctx.currentTime + after;
    const seconds = this.proclaim(bus, name, after, 32, true, 1.5);
    // Everybody plays: the flute above the fiddle, and strings rolling underneath.
    let pos = 0;
    const high: Tone[] = [];
    for (const [step, len] of tune) {
      if (step !== REST) high.push({ at: pos * beat, dur: len * beat, midi: note(step + 5) });
      pos += len;
    }
    this.synth.line(bus, 'flute', at, high, 0.1, 0.18);
    [...chords].forEach((name, i) => {
      const [a, b, c] = CHORDS[name];
      this.synth.drone(bus, at + i * 8 * beat, 8.8 * beat, note(a - 5), 0.09, 800);
      [a, b, c, a + 5, c, b, a, b].forEach((n, k) => this.synth.shot(bus, 'zheng', note(n), { at: at + (i * 8 + k) * beat, gain: k ? 0.2 : 0.42, pan: (n - 5) * 0.05, wet: 0.25 }));
    });
    for (const [i, bar] of [0, 1, 2, 3, 3.5].entries()) this.synth.shot(bus, 'drum', 0, { at: at + bar * 8 * beat, gain: 0.42 + i * 0.06, wet: 0.25 });
    this.synth.shot(bus, 'cymbal', 0, { at: at + 28 * beat, gain: 0.3, wet: 0.4 });
    return seconds;
  }

  /** Plays the first `end` eighths of a tune on glass and strings, `after` seconds from now, over a silence. */
  private proclaim(bus: Bus, name: string, after: number, end: number, sung: boolean, loud = 1) {
    const beat = 0.29;
    const at = this.synth.ctx.currentTime + after;
    const notes: Tone[] = [];
    let pos = 0;
    for (const [step, len] of TUNES[name].tune) {
      if (pos >= end) break;
      if (step !== REST) {
        const t = at + pos * beat;
        this.synth.shot(bus, 'chime', note(step + 5), { at: t, gain: 0.1 * loud, wet: 0.35 });
        this.synth.shot(bus, 'zheng', note(step), { at: t, gain: 0.34 * loud, wet: 0.3 });
        notes.push({ at: pos * beat, dur: len * beat, midi: note(step) });
      }
      pos += len;
    }
    if (sung) this.synth.line(bus, 'fiddle', at, notes, 0.12 * loud, -0.15);
    const seconds = after + end * beat;
    this.hold(seconds + 3);
    return seconds;
  }

  /** A book changes hands: the question of a duel, asked by the master alone, and then the answer with everybody in it. */
  handOver(bus: Bus, master: ManualId, whole: boolean) {
    const { synth } = this;
    const now = synth.ctx.currentTime + 0.1;
    const beat = 0.22;
    const tone = (step: number, at: number, gain: number) => {
      synth.shot(bus, 'zheng', note(step), { at, gain, wet: 0.3 });
      synth.shot(bus, 'chime', note(step + 5), { at, gain: gain * 0.28, wet: 0.4 });
    };
    if (!whole) {
      [7, 8, 10].forEach((s, i) => tone(s, now + i * beat, 0.3));
      this.hold(3);
      return;
    }
    const { tune } = GUEST[1];
    let pos = 0;
    const turn = tune.findIndex(([, len]) => (pos += len) > 16);
    const answer: Tone[] = [];
    pos = 0;
    for (const [step, len] of tune.slice(turn)) {
      // The last note is held.
      answer.push({ at: pos * beat, dur: (pos >= 12 ? 9 : len) * beat, midi: note(step) });
      tone(step, now + 0.9 + pos * beat, 0.4);
      pos += len;
    }
    const at = now + 0.9;
    const lead = { leisandan: 'suona', kuzhu: 'xiao', yanjiu: 'flute', liuwuxian: 'xiao', lubushu: 'fiddle' }[master] as Voice;
    synth.line(bus, lead, at, answer, lead === 'suona' ? 0.09 : 0.14, 0.15);
    synth.shot(bus, 'zhong', note(2), { at: now, gain: 0.36, wet: 0.45 });
    synth.reeds(bus, at + 12 * beat, 9 * beat, [note(5), note(8), note(10)], 0.09);
    for (const [i, k] of [0, 8, 12].entries()) {
      synth.shot(bus, 'drum', 0, { at: at + k * beat, gain: 0.3 + i * 0.08, wet: 0.25 });
      synth.shot(bus, 'zhong', note([3, 1, 0][i] + 5), { at: at + k * beat, gain: 0.26, wet: 0.45 });
    }
    synth.shot(bus, 'qing', note(15), { at: at + 14 * beat, gain: 0.14, wet: 0.5 });
    this.hold(0.9 + 23 * beat + 3);
  }

  /** The next calm song is the whole tune. */
  finish() {
    this.finale = true;
  }

  /** Plays opera percussion. Returns how long it takes. */
  opera(bus: Bus, name: keyof typeof OPERA, at: number, step: number, loud = 1): number {
    const strokes = [...OPERA[name]];
    const hit = (what: string, t: number, gain: number, pan: number, rate = 1) =>
      this.synth.shot(bus, what, 0, { at: t + Math.random() * 0.006, gain: gain * loud * (0.92 + Math.random() * 0.16), rate, pan, wet: 0.14 });
    strokes.forEach((c, i) => {
      const t = at + i * step;
      if (c === 'c') {
        hit('daluo', t, 0.42, 0.1);
        hit('naobo', t, 0.2, -0.2);
      } else if (c === 'q') hit('naobo', t, 0.17, -0.2);
      else if (c === 't') hit('xiaoluo', t, 0.17, 0.3);
      else if (c === 'd') hit('tom', t, 0.3, -0.05, 1.9);
    });
    return strokes.length * step;
  }

  private close(seconds: number) {
    this.bus?.close(seconds);
    this.bus = null;
  }

  private open(wet: number) {
    this.close(0.6);
    this.bus = new Bus(this.synth.ctx, this.out, this.synth.hall, wet);
    this.bar = 0;
  }

  update(s: Scene) {
    const now = this.synth.ctx.currentTime;
    const rough = s.mood === 'fight' || s.mood === 'boss' || s.mood === 'storm' || s.mood === 'duel';
    if (rough) this.danger = now;
    let mood = s.mood;
    if (mood === 'calm' && this.mood === 'fight' && now - this.danger < 2.2) mood = 'fight';
    if (mood !== this.mood) this.change(mood, now, s);
    else if (mood === 'boss' && s.phase !== this.phase) {
      this.phase = s.phase;
      this.open(0.2);
      this.next = now + 1.6;
    } else if (mood === 'calm' && (s.place === 'sky' || s.place === 'lamplit' || s.place === 'glide') && this.place !== s.place && this.verse >= this.song.length && !this.finale) {
      // Taking off in a silence starts the music at once.
      this.next = Math.min(this.next, now + 0.3);
    }
    if (mood === 'still') return;
    // After a pause or a stutter, do not rush through what was missed.
    if (this.next < now - 0.3) this.next = now + 0.05;
    while (this.next < now + 0.3) this.write(mood, s);
  }

  private change(mood: Mood, now: number, s: Scene) {
    const before = this.mood;
    this.mood = mood;
    const free = Math.max(now + 0.05, before === 'still' ? this.next : 0);
    if (mood === 'still') {
      this.close(2.4);
      return;
    }
    if (mood === 'calm') {
      this.close(1.6);
      this.song = [];
      this.verse = 0;
      if (before === 'fight') {
        // The opera's full stop, and one low strum.
        this.open(0.35);
        this.opera(this.bus!, 'close', now + 0.05, 0.115, 0.6);
        [-5, 0, 3, 5].forEach((n, i) => this.pluck(n, now + 1.4 + i * 0.09, 0.42 - i * 0.05));
        this.synth.shot(this.bus!, 'drum', 0, { at: now + 1.4, gain: 0.4 });
        this.next = now + 8 + Math.random() * 5;
      } else this.next = free + (this.finale ? 0 : 1.5);
      return;
    }
    this.open(mood === 'storm' ? 0.3 : 0.18);
    this.next = free;
    this.phase = s.phase;
    if (mood === 'fight') {
      this.riff = Math.floor(Math.random() * FIGHTS[s.region].riffs.length);
      // A pickup into the first bar.
      const b = 0.119;
      this.opera(this.bus!, 'wind', free, b / 2, 0.75);
      this.next = free + 4 * b;
    }
  }

  private write(mood: Mood, s: Scene) {
    if (mood === 'calm') this.calm(s);
    else if (mood === 'fight') this.fight(s);
    else if (mood === 'storm') this.storm(s);
    else if (mood === 'duel') this.duel(s);
    else this.boss(s);
  }

  private pluck(step: number, at: number, gain: number, more: { bend?: number; glide?: number; pan?: number } = {}) {
    // Low strings lie to the left of the player, as on the real thing.
    this.synth.shot(this.bus!, 'zheng', note(step), { at: at + Math.random() * 0.012, gain: gain * (0.9 + Math.random() * 0.2), pan: more.pan ?? Math.max(-0.45, Math.min(0.45, (step - 5) * 0.05)), bend: more.bend, glide: more.glide });
  }

  // --- Calm ---

  private calm(s: Scene) {
    if (this.verse >= this.song.length) {
      this.place = s.place;
      this.verse = 0;
      const whole = WHOLE[s.region].song;
      if (this.finale) {
        this.song = whole;
        this.finale = false;
      } else if (s.whole && Math.random() < 0.5) this.song = whole;
      else {
        const list = PLACES[s.place].songs;
        const n = this.turn[s.place] ?? 0;
        this.turn[s.place] = n + 1;
        this.song = list[n % list.length];
      }
      this.open(['peak', 'tower', 'stick'].includes(s.place) ? 0.7 : ['village', 'town', 'wayhouse'].includes(s.place) ? 0.26 : 0.42);
    }
    const p = PLACES[Object.values(WHOLE).find((o) => o.song === this.song)?.like ?? this.place];
    const verse = this.song[this.verse++];
    const part = TUNES[verse.tune];
    const first = this.verse === 1 && this.song.length > 1 && this.place !== 'glide' && this.place !== 'sky' && this.place !== 'lamplit';
    const at = this.next + (first && Math.random() < 0.6 ? this.prelude(this.next, part.tune[0][0], verse.lead === 'qin' || verse.lead === 'xiao') : 0);
    // Written in eights except the forest, so each part says how long its bars are.
    const bar = part.tune.reduce((n, [, len]) => n + len, 0) / 4;
    const { beat } = p;
    this.under(verse.under, part.chords, at, beat, bar);
    this.lead(verse, part.tune, at, beat);
    this.next = at + bar * 4 * beat;
    if (this.verse >= this.song.length) {
      this.next += p.hush[0] + Math.random() * (p.hush[1] - p.hush[0]);
      // The last string rings on under the wind.
      const home = CHORDS[part.chords[3]][0];
      this.pluck(home > 0 ? home - 5 : -5, at + bar * 4 * beat, 0.3);
      this.pluck(home > 0 ? home : 0, at + bar * 4 * beat + 0.12, 0.2);
    }
  }

  /**
   * Free time before the beat begins, as the old pieces open: a low string, one note struck slowly and then
   * faster until it blurs, and a sweep into the tune. The qin floats up on harmonics instead.
   */
  private prelude(at: number, step: number, qin: boolean): number {
    const low = step >= 10 ? step - 10 : step - 5;
    if (qin) {
      this.silk(low, at, 0.5);
      [low + 5, low + 7, low + 8, low + 10, low + 8, low + 10].forEach((n, i) => this.synth.shot(this.bus!, 'float', note(n), { at: at + 1.1 + i * 0.42 + (i > 3 ? 0.3 : 0), gain: 0.2 - i * 0.012, pan: (i - 3) * 0.08, wet: 0.35 }));
      return 4.6;
    }
    this.pluck(low, at, 0.46);
    let t = at + 0.9;
    for (let i = 0; i < 13; i++) {
      this.pluck(step, t, 0.2 + 0.18 * Math.sin((Math.PI * i) / 13));
      t += 0.075 + 0.4 * 0.74 ** i;
    }
    this.sweep(step - 6, step - 1, t + 0.15, 0.2);
    return t - at + 0.55;
  }

  /** A nail drawn over the strings. */
  private sweep(from: number, to: number, at: number, gain: number) {
    const way = Math.sign(to - from);
    for (let i = 0; i <= Math.abs(to - from); i++) this.pluck(from + i * way, at + i * 0.042, gain * (0.7 + (0.5 * i) / Math.abs(to - from)));
  }

  /** A note on the qin, often slid into from the string below, and shaken as it dies. */
  private silk(step: number, at: number, gain: number, slide = false) {
    this.synth.shot(this.bus!, 'qin', note(step), { at, gain, pan: -0.05, wet: 0.2, glide: slide ? note(step) - note(step - 1) : undefined, bend: slide ? undefined : Math.random() < 0.5 ? 0.35 : undefined });
  }

  /** Adds flowers: every player fills the long notes of the same tune with turns of their own. */
  private flowers(tune: Phrase): Phrase {
    const out: Phrase = [];
    tune.forEach(([step, len], i) => {
      const next = tune[i + 1]?.[0] ?? REST;
      const r = Math.random();
      if (step === REST || len < 2 || r < 0.3) out.push([step, len]);
      else if (len === 2) out.push([step, 1], [next === REST || next === step ? step + 1 : step + Math.sign(next - step), 0.5], [step, 0.5]);
      else out.push([step, len - 2], [step + 1, 0.5], [step, 0.5], [step - 1, 0.5], [step, 0.5]);
    });
    return out;
  }

  private lead(verse: Verse, tune: Phrase, at: number, beat: number, loud = 1) {
    const up = (verse.up ?? 0) * 5;
    if (verse.lead === 'qin') {
      let t = at;
      for (const [i, [step, len]] of tune.entries()) {
        if (step !== REST) this.silk(step + up - (Math.max(...tune.map(([n]) => n)) > 10 ? 5 : 0), t, (len >= 3 ? 0.62 : 0.5) * loud, i > 0 && len >= 2 && Math.random() < 0.4);
        // Every phrase ends on a touched string.
        if (step !== REST && len >= 6) this.synth.shot(this.bus!, 'float', note(step + 5), { at: t + 2.5 * beat, gain: 0.16 * loud, wet: 0.35 });
        t += len * beat;
      }
      return;
    }
    if (verse.lead === 'xiao' || verse.lead === 'suona') {
      this.sing(verse.lead, verse.lead === 'suona' ? this.flowers(tune) : tune, at, beat, up, (verse.lead === 'xiao' ? 0.12 : 0.075) * loud);
      if (verse.lead === 'suona') this.picked(tune, at, beat, up, 0.36 * loud);
      return;
    }
    if (verse.lead === 'band') {
      this.strings(tune, at, beat, up, 0.3 * loud);
      this.picked(this.flowers(tune), at, beat, up, 0.26 * loud);
      this.sing('flute', this.flowers(tune), at, beat, up + (Math.max(...tune.map(([n]) => n)) + up <= 12 ? 5 : 0), 0.036 * loud);
      this.sing('fiddle', this.flowers(tune), at, beat, up, 0.08 * loud);
      return;
    }
    const flute = verse.lead === 'flute' || verse.lead === 'both';
    if (verse.lead === 'zheng' || verse.lead === 'both') this.strings(tune, at, beat, up, (flute ? 0.34 : 0.5) * loud);
    if (verse.lead === 'lute' || verse.lead === 'duet') this.picked(tune, at, beat, up, (verse.lead === 'duet' ? 0.42 : 0.58) * loud);
    if (verse.lead === 'zheng' || verse.lead === 'lute') return;
    // With the zither the flute doubles an octave above, unless that would be shrill.
    const lift = verse.lead === 'both' && Math.max(...tune.map(([n]) => n)) + up <= 12 ? 5 : 0;
    this.sing(flute ? 'flute' : 'fiddle', tune, at, beat, up + lift, (!flute ? 0.13 : lift ? 0.06 : 0.085) * loud);
  }

  /** The tune on the zither, with the grace notes, shakes and rolls that a player adds to long notes. */
  private strings(tune: Phrase, at: number, beat: number, up: number, gain: number) {
    let t = at;
    for (const [i, [step, len]] of tune.entries()) {
      if (step !== REST) {
        const n = step + up;
        const strong = i === 0 || len >= 3;
        const seconds = len * beat;
        const r = Math.random();
        if (len >= 4 && r < 0.4) {
          // A roll: the same string over and over, growing and fading.
          const every = 0.092;
          const count = Math.floor((seconds * 0.8) / every);
          this.pluck(n, t, gain);
          for (let k = 2; k < count; k++) this.pluck(n, t + k * every, gain * (0.22 + 0.3 * Math.sin((Math.PI * k) / count)));
        } else {
          if (strong && r > 0.72) {
            this.pluck(n - 1, t - 0.075, gain * 0.5);
          }
          // Pressed up from the string below, or shaken by the left hand.
          const slid = i > 0 && len >= 2 && r < 0.3;
          this.pluck(n, t, gain * (strong ? 1 : 0.8), { glide: slid ? note(n) - note(n - 1) : undefined, bend: !slid && len >= 3 && r > 0.45 ? 0.45 : undefined });
        }
        if (strong && Math.random() < 0.5) this.pluck(n - 5, t + 0.01, gain * 0.55);
      }
      // The hand sweeps the strings while the tune takes its breath.
      else if (len === 2 && Math.random() < 0.45) this.sweep(7, 1, t + 0.1, gain * 0.36);
      t += len * beat;
    }
  }

  /** The tune on the lute. Its notes are short, so long ones are kept alive with a rolling hand. */
  private picked(tune: Phrase, at: number, beat: number, up: number, gain: number) {
    const play = (step: number, t: number, g: number) => this.synth.shot(this.bus!, 'pipa', note(step), { at: t + Math.random() * 0.008, gain: g, pan: -0.18, wet: 0.05 });
    let t = at;
    for (const [step, len] of tune) {
      if (step !== REST) {
        const n = step + up;
        const seconds = len * beat;
        if (len === 2 && Math.random() < 0.2) play(n + 1, t - 0.07, gain * 0.45);
        play(n, t, gain);
        if (len >= 3) {
          // The wheel: five fingers, one after another, without end.
          const every = 0.064;
          const count = Math.floor((seconds * 0.86) / every);
          for (let k = 2; k < count; k++) play(n, t + k * every, gain * (0.3 + 0.34 * Math.sin((Math.PI * k) / count)));
        }
      }
      t += len * beat;
    }
  }

  private sing(kind: Voice, tune: Phrase, at: number, beat: number, up: number, gain: number) {
    let t = 0;
    let breath: Tone[] = [];
    const flush = () => {
      if (breath.length) this.synth.line(this.bus!, kind, at, breath, gain, { flute: 0.18, xiao: 0.1, fiddle: -0.15, suona: 0.05 }[kind]);
      breath = [];
    };
    for (const [step, len] of tune) {
      const dur = len * beat;
      if (step === REST) flush();
      else {
        const m = note(step + up);
        // A quick turn from the note above now and then, as a flute player would.
        if (kind === 'flute' && len >= 4 && Math.random() < 0.4) {
          // A finger trill that runs down into a plain long note.
          const top = note(step + up + 1);
          let k = 0;
          for (; k < 8; k++) breath.push({ at: t + k * 0.062, dur: 0.062, midi: k % 2 ? top : m });
          breath.push({ at: t + k * 0.062, dur: dur - k * 0.062, midi: m });
        } else if (kind === 'flute' && len >= 3 && breath.length && Math.random() < 0.35) {
          breath.push({ at: t, dur: 0.07, midi: note(step + up + 1) }, { at: t + 0.07, dur: dur - 0.07, midi: m });
        } else breath.push({ at: t, dur, midi: m });
        if (t > 0 && breath.length > 5 && len >= 4) flush();
      }
      t += dur;
    }
    flush();
  }

  private under(kind: Under, chords: string, at: number, beat: number, bar: number) {
    [...chords].forEach((name, i) => {
      const [a, b, c] = CHORDS[name];
      const t = at + i * bar * beat;
      const play = (step: number, pos: number, gain: number) => this.pluck(step, t + pos * beat, gain);
      if (kind === 'reeds') {
        this.synth.reeds(this.bus!, t, bar * beat * 1.02, [note(a + 5), note(b + 5), note(c + 5)], 0.045);
        play(a - 5 < -5 ? a : a - 5, 0, 0.32);
        play(b, bar / 2, 0.16);
      } else if (kind === 'drone') {
        if (i % 2 === 0) this.synth.drone(this.bus!, t, bar * beat * 2.1, note(a - 5), 0.05);
        if (i === 0) play(a - 5, 0, 0.3);
      } else if (kind === 'sparse') {
        play(a - 5 < -5 ? a : a - 5, 0, 0.34);
        play(i % 2 ? b : c, bar / 2, 0.2);
      } else if (kind === 'broken') {
        const low = a - 5 < -5 ? a : a - 5;
        const notes = bar === 6 ? [low, b, c, b, c, b] : i % 2 ? [low, a, b, c, b, REST, a, b] : [low, a, b, REST, c, b, a, REST];
        notes.forEach((n, k) => n !== REST && play(n, k, k === 0 ? 0.34 : 0.15 + (k === bar / 2 ? 0.05 : 0)));
      } else if (kind === 'row') {
        // An oar's pull and glide.
        const low = a - 5 < -5 ? a : a - 5;
        play(low, 0, 0.36);
        play(b, 2, 0.13);
        play(c, 3, 0.16);
        play(a, 4, 0.24);
        play(i % 2 ? c : b, 6, 0.13);
      } else if (kind === 'lamps') {
        // One after another, small and high, as if somebody were lighting them.
        play(a - 5 < -5 ? a : a - 5, 0, 0.32);
        for (const pos of [1, 3, 4, 6, 7]) {
          if (Math.random() < 0.45) continue;
          const tone = [a, b, c][Math.floor(Math.random() * 3)] + 10;
          this.synth.shot(this.bus!, 'chime', note(tone), { at: t + (pos + Math.random() * 0.15) * beat, gain: 0.05 + Math.random() * 0.03, pan: Math.random() * 1.2 - 0.6, wet: 0.2 });
        }
      } else if (kind === 'roll') {
        const low = a - 5 < -5 ? a : a - 5;
        [low, a, b, c, a + 5, c, b, a].forEach((n, k) => play(n, k, k === 0 ? 0.32 : 0.13 + 0.05 * Math.sin((k / 7) * Math.PI)));
      }
    });
  }

  // --- Danger ---

  private drums(beat: Beat, at: number, step: number, loud: number, wet = 0.08) {
    for (const name of ['drum', 'tom', 'block'] as const) {
      const level = { drum: 0.62, tom: 0.34, block: 0.13 }[name];
      [...beat[name]].forEach((c, i) => {
        if (c === '.') return;
        this.synth.shot(this.bus!, name, 0, {
          at: at + i * step + Math.random() * 0.005, gain: level * loud * (c === 'X' ? 1 : 0.62) * (0.92 + Math.random() * 0.16),
          rate: 0.985 + Math.random() * 0.03, pan: { drum: 0, tom: 0.22, block: -0.3 }[name], wet,
        });
      });
    }
  }

  private lutes(chord: string, figure: number, at: number, step: number, gain: number) {
    const tones = CHORDS[chord];
    [...FIGURES[figure]].forEach((c, i) => {
      if (c === '.') return;
      const n = tones[Number(c)] - 5 < -6 ? tones[Number(c)] : tones[Number(c)] - 5;
      this.synth.shot(this.bus!, 'lute', note(n), { at: at + i * step, gain: gain * (i % 4 ? 0.7 : 1), pan: -0.25 });
    });
  }

  private fight(s: Scene) {
    const step = 0.119;
    const at = this.next;
    const n = this.bar % 8;
    const { riffs, mid, high, leads } = FIGHTS[s.region];
    const riff = riffs[this.riff % riffs.length];
    const hot = s.heat > 0.6;
    this.drums(n === 7 ? BEATS.fill : hot ? BEATS[high] : s.heat > 0.3 || this.bar >= 8 ? BEATS[mid] : BEATS.low, at, step, 0.9);
    this.lutes(riff.chords[n], hot ? 1 + (n % 2) : n % 2, at, step, 0.42);
    if (n === 0) {
      this.synth.shot(this.bus!, 'daluo', 0, { at, gain: 0.26, pan: 0.1, wet: 0.2 });
      this.pluck(-5, at, 0.5);
      // Rest from the tune every third time round, so that it does not wear out.
      const round = Math.floor(this.bar / 8);
      if (round % 3 !== 2) {
        const lead = leads[hot ? 0 : 1 + (round % 2)];
        const verse: Verse = { tune: '', lead, under: 'none' };
        this.lead(verse, riff.tune, at, step * 2, 0.95);
      }
    }
    if (hot && n % 4 === 1) this.opera(this.bus!, 'rush', at, step, 0.42);
    if (hot && n % 4 === 3) this.synth.shot(this.bus!, 'twist', 0, { at: at + 8 * step, gain: 0.2, pan: -0.3, wet: 0.1 });
    if (n === 7) this.opera(this.bus!, 'wind', at + 8 * step, step, 0.5);
    if (n === 7) this.riff += Math.floor(this.bar / 8) % 2;
    this.bar++;
    this.next = at + 16 * step;
  }

  /** A heartbeat that quickens. It leaves the middle and the top free for the warnings of the bolts. */
  private storm(s: Scene) {
    const at = this.next;
    const step = 0.17 - 0.065 * s.storm;
    const n = this.bar;
    const bus = this.bus!;
    this.synth.shot(bus, 'drum', 0, { at, gain: 0.6, wet: 0.2 });
    this.synth.shot(bus, 'drum', 0, { at: at + 3 * step, gain: 0.42, rate: 0.94, wet: 0.2 });
    if (n >= 2) this.synth.shot(bus, 'tom', 0, { at: at + 6 * step, gain: 0.2 + 0.15 * s.storm, wet: 0.15 });
    if (s.storm > 0.5) for (const k of [5, 7]) this.synth.shot(bus, 'tom', 0, { at: at + k * step, gain: 0.22, pan: 0.3, wet: 0.15 });
    if (n % 4 === 0) this.synth.shot(bus, 'gong', 0, { at, gain: 0.2 + 0.1 * s.storm, rate: 0.9 });
    // A low string climbs one step at a time as the sky closes in.
    const climb = [0, 1, 2, 3, 4, 5][Math.min(5, Math.floor(s.storm * 6))];
    this.synth.drone(bus, at, step * 8 * 1.25, note(climb - 5), 0.09, 700);
    for (let k = 0; k < 8; k++) this.pluck(climb + (k % 2 ? 5 : 0), at + k * step, 0.08 + 0.14 * s.storm * (k / 8));
    this.bar++;
    this.next = at + 8 * step;
  }

  private duel(s: Scene) {
    const style = MASTER_STYLES[s.master ?? 'leisandan'];
    const hard = s.phase > 0;
    const step = style.beat * (hard ? 0.88 : 1);
    const at = this.next;
    const n = this.bar % 10;
    const bus = this.bus!;
    this.bar++;
    this.next = at + 16 * step;
    const beats = hard ? style.hard : style.calm;
    const eighth = step * 2;
    if (n >= 8 && !hard) {
      // They circle. Nobody plays, and only the clapper and a few strokes of the opera say that it is not over.
      for (const k of n === 9 ? [0, 4, 8, 10, 12, 13, 14, 15] : [0, 8]) this.synth.shot(bus, 'block', 0, { at: at + k * step, gain: 0.1 + 0.004 * k, pan: -0.3, wet: 0.2 });
      if (n === 8) this.synth.drone(bus, at, step * 33, note(-5), 0.1, 600);
      if (n === 8) this.opera(bus, 'close', at, step, 0.35);
      return;
    }
    const part = GUEST[n >= 8 ? 0 : Math.floor(n / 4)];
    if (beats) this.drums(n === 7 ? BEATS.fill : BEATS[beats], at, step, hard ? 0.95 : 0.8, 0.12);
    else {
      for (const k of [0, 4, 8, 12]) this.synth.shot(bus, 'muyu', 0, { at: at + k * step, gain: k ? 0.13 : 0.22, wet: 0.2 });
      if (n % 2 === 0) this.synth.shot(bus, 'drum', 0, { at, gain: 0.35, rate: 0.85, wet: 0.25 });
    }
    if (beats || hard) this.lutes(part.chords[n % 4], hard ? 1 + (n % 2) : 0, at, step, hard ? 0.42 : 0.32);
    if (hard && n % 4 === 3) this.synth.shot(bus, 'twist', 0, { at: at + 8 * step, gain: 0.2, pan: -0.3, wet: 0.1 });
    if (hard && n % 4 === 1) this.opera(bus, 'rush', at, step, 0.36);
    if (n % 4 !== 0) return;
    this.synth.shot(bus, hard || n ? 'bright' : 'gong', 0, { at, gain: n ? 0.16 : 0.24, wet: 0.25, pan: 0.2 });
    this.synth.drone(bus, at, step * 66, note(CHORDS[part.chords[0]][0] - 5), 0.07, 700);
    const host: Verse = { tune: '', lead: style.lead, under: 'none', up: style.up };
    const guest: Verse = { tune: '', lead: 'zheng', under: 'none' };
    if (hard) {
      this.lead(host, part.tune, at, eighth, 1.1);
      // One bar behind, and closing.
      this.lead(guest, part.tune, at + 8 * step, eighth, 0.6);
      return;
    }
    let pos = 0;
    const turn = part.tune.findIndex(([, len]) => (pos += len) > 16);
    this.lead(host, part.tune.slice(0, turn), at, eighth, 1.25);
    this.lead(guest, part.tune.slice(turn), at + 32 * step, eighth, 1.05);
  }

  private boss(s: Scene) {
    const b = STAGES[s.region][Math.min(2, s.phase)];
    const at = this.next;
    const n = this.bar % 16;
    const verse = Math.floor(n / 4);
    const part = TUNES[b.tunes[verse]];
    const bus = this.bus!;
    this.bar++;
    this.next = at + 16 * b.beat;
    // In the last phase the music is rubbed out too: a bar with one note left in it.
    const last = s.phase === 2 && s.region;
    if (last === 'inkstone' && this.bar <= 4) {
      // His own line, drawn once by one flute over a single drum, before everybody joins.
      this.synth.shot(bus, 'drum', 0, { at, gain: 0.5 + 0.1 * n, wet: 0.3 });
      if (n === 3) for (let k = 8; k < 16; k += 2) this.synth.shot(bus, 'tom', 0, { at: at + k * b.beat, gain: 0.14 + 0.03 * k, wet: 0.15 });
      if (n % 2 === 0) this.synth.drone(bus, at, b.beat * 34, note(CHORDS[part.chords[n]][0] - 5), 0.1, 700);
      if (n === 0) this.lead({ tune: '', lead: 'flute', under: 'none' }, part.tune, at, b.beat * 2, 2);
      return;
    }
    if (last === 'farbank' && n % 8 === 7) {
      // Here twice as often, and the note is glass, because her blows ring the bell.
      this.synth.shot(bus, 'chime', note(n === 15 ? 12 : 15), { at, gain: 0.2, wet: 0.6 });
      return;
    }
    if (last === 'valley' && n === 15) {
      this.synth.shot(bus, 'bell', 0, { at, gain: 0.3, rate: 2, wet: 0.5 });
      return;
    }
    this.drums(n % 8 === 7 ? BEATS.fill : BEATS[b.beats[n % 4]], at, b.beat, 1, 0.14);
    this.lutes(part.chords[n % 4], s.phase === 0 ? 0 : 1 + (n % 2), at, b.beat, s.phase === 0 ? 0.4 : 0.46);
    if (n % 8 === 7) this.opera(bus, 'wind', at + 8 * b.beat, b.beat, 0.6);
    else if (s.phase > 0 && n % 4 === 1) this.opera(bus, 'rush', at, b.beat, 0.4);
    if (n % 8 === 0) this.synth.shot(bus, 'gong', 0, { at, gain: 0.32, wet: 0.2 });
    else if (n % 4 === 0) this.synth.shot(bus, 'bright', 0, { at, gain: 0.15, glide: 2, pan: 0.3, wet: 0.2 });
    if (n % 2 === 0) this.synth.drone(bus, at, b.beat * 34, note(CHORDS[part.chords[n % 4]][0] - 5), s.phase === 0 ? 0.1 : 0.06, 900);
    if (n % 4 === 0) {
      const holed = (last === 'valley' && n === 12) || (last === 'farbank' && n % 8 === 4);
      const tune = holed ? part.tune.filter((_, i, all) => all.slice(0, i).reduce((x, [, l]) => x + l, 0) < 24) : part.tune;
      this.lead({ tune: '', lead: b.lead, under: 'none', up: b.up }, tune, at, b.beat * 2, 1.15);
      // While he copies, a second voice follows the first, half a bar behind.
      if (s.region === 'inkstone' && !last) this.lead({ tune: '', lead: s.phase ? 'flute' : 'fiddle', under: 'none' }, tune, at + 8 * b.beat, b.beat * 2, 0.7);
    }
  }
}
