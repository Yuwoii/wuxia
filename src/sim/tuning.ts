import type { EnemyKind } from './level';

/** Every balance number in one place. */

export const TICK = 1 / 60;
export const GRAVITY = 25;
export const PLAYER_RADIUS = 0.45;

export interface Realm {
  name: string;
  seal: string;
  hp: number;
  qi: number;
  power: number;
  walk: number;
  run: number;
}

export const REALMS: Realm[] = [
  { name: 'Dust', seal: '塵', hp: 100, qi: 40, power: 1, walk: 4.6, run: 8 },
  { name: 'Cloud Step', seal: '雲', hp: 135, qi: 70, power: 1.35, walk: 4.8, run: 8.8 },
  { name: 'Still Water', seal: '水', hp: 175, qi: 95, power: 1.75, walk: 5, run: 9.6 },
  { name: 'Sword Heart', seal: '劍', hp: 225, qi: 125, power: 2.2, walk: 5, run: 10 },
  { name: 'Echo Step', seal: '影', hp: 270, qi: 145, power: 2.65, walk: 5, run: 10.4 },
  { name: 'Open Hand', seal: '撒', hp: 320, qi: 170, power: 3.1, walk: 5, run: 10.8 },
  { name: 'Wild Goose', seal: '鴻', hp: 370, qi: 190, power: 3.6, walk: 5, run: 11 },
  { name: 'First Line', seal: '一', hp: 425, qi: 215, power: 4.1, walk: 5, run: 11.2 },
];

export const JUMP = { mortal: 8.4, leap: 13.6, second: 12.4, buffer: 0.14, coyote: 0.12 };
export const DODGE = { time: 0.42, speed: 14.5, safe: 0.3, cooldown: 0.28 };
/** 神行, the swift step: `more` over the usual run, after `gather` seconds. From it a strike opens with the long third form. */
export const SWIFT = { more: 0.5, gather: 0.55, lose: 0.3, ready: 0.8, form: 2 };
/** Bamboo as a bow. `top` is how high on a stem the hands go, `lean` how far its tip is pulled, `far` how far off the next stem may be. */
export const BAMBOO = { reach: 1.9, top: 6.4, climb: 6, curve: 1.6, lean: 6.5, draw: 0.5, quick: 0.12, most: 1.1, up: 9.5, out: 14, least: 4, far: 13, cone: 0.75 };
/** Blows are thrown back only by a guard that had been down for `rest` seconds, so that tapping it does nothing. A blow thrown back frees it at once.
 *  `most`: the longest that the moment for it may become, before `ease`, which the settings add. `weave`: how long a guard raised out of a cut keeps the sword from the next one.
 *  `carry`: how long after a deflection the forms go on. */
export const GUARD = { deflect: 0.2, ease: 0.1, most: 0.28, rest: 0.35, leak: 0.25, qiPerDamage: 0.7, weave: 0.22, carry: 0.6 };
/** After kneeling, bosses and masters keep their balance better for a while: seconds, and the share that still counts. */
export const STEADY = { time: 4, share: 0.5 };
/** Seconds the player can stand on water before sinking. */
export const FLOAT = 1.5;
export const FLIGHT = { cruise: 21, fast: 34 };
/** Stepping through the air to a lamp. */
export const ECHO = { realm: 4, reach: 52, speed: 85, cone: 0.7, wait: 0.35 };
/** A bridge of ink. `rise` is the steepest it can be drawn, up or down, per metre. */
export const PAINT = { realm: 5, cost: 22, length: 24, reach: 29, width: 2.8, pace: 60, life: 8, wait: 0.5, rise: 0.36, aimRise: 0.55, cone: 0.5, most: 3 };
/** Riding the sword over the ground. `pull` is downhill, `drag` grows with the square of the speed, `push` gets going up to `cruise`. */
export const RIDE = { realm: 6, pull: 25, drag: 0.0052, rub: 1.2, push: 11, cruise: 16, brake: 20, turn: 1.7, jump: 11, gravity: 18, most: 52, ram: 17, damage: 30, poise: 60 };
/** Inking a line that the painter only sketched. */
export const LINE = { realm: 7, cost: 20, reach: 7, cone: 1.1, life: 13 };
export const HEAL = { share: 0.4, time: 0.7 };

export interface Cut {
  time: number;
  hit: number;
  damage: number;
  range: number;
  arc: number;
  lunge: number;
  poise: number;
  /** Second at which the push forward begins. */
  from?: number;
}
export const COMBO: Cut[] = [
  { time: 0.42, hit: 0.13, damage: 10, range: 2.9, arc: 2.2, lunge: 5, poise: 10 },
  { time: 0.42, hit: 0.12, damage: 11, range: 2.9, arc: 2.4, lunge: 5, poise: 10 },
  { time: 0.66, hit: 0.24, damage: 16, range: 3.5, arc: 2.9, lunge: 9, poise: 16 },
  { time: 0.62, hit: 0.27, damage: 18, range: 3.6, arc: 5.6, lunge: 9, poise: 18, from: 0.08 },
  { time: 0.86, hit: 0.36, damage: 34, range: 5.4, arc: 1.1, lunge: 21, poise: 40, from: 0.27 },
];
/** Ink Shadow: a dodge this late slows the world. `open` is how long the next strike flashes to the attacker. */
export const SHADOW = { window: 0.2, slow: 1.2, pace: 0.18, wait: 2.5, open: 1.4, qi: 15 };
export const FLASH = { time: 0.36, travel: 0.13, hit: 0.16, reach: 9, damage: 34, poise: 60 };
/** Rising Dragon: strike held this long. Only enemies with less poise than `most` leave the ground. */
export const RISE = { realm: 1, hold: 0.24, time: 0.5, hit: 0.14, up: 10.5, lift: 9.4, damage: 16, poise: 30, range: 3.4, arc: 2.4, most: 75 };
/** Along a wall and up it: how far a foot reaches for one, for how long, and what a kick away gives. `spare` stays free for that kick. */
export const WALL = { realm: 1, reach: 0.85, near: 0.6, up: 0.8, along: 3, sag: 6.5, pace: 1.08, time: 0.95, climb: 9.5, tire: 13, timeUp: 0.5, kick: 11, away: 8.5, over: 8, spare: 1.2, most: 3 };
export const AIR = { cuts: 3, time: 0.34, hit: 0.1, damage: 13, poise: 8, range: 4, arc: 3, up: 3, lift: 2.7, fall: 0.4 };
/** Last Stroke, on an enemy that has lost all poise. `wait` keeps it rare on common enemies. */
export const FINISH = { time: 1.25, from: 0.42, hit: 0.5, reach: 4.2, damage: 95, wait: 8, pace: 0.12 };
/** Springing off a head. */
export const TREAD = { realm: 1, poise: 30 };
/** Sword Intent, and what earns it. */
export const INTENT = { realm: 1, full: 100, hit: 1.5, deflect: 9, shadow: 16, finish: 12 };
/** A Thousand Swords, One Line. */
export const ART = { time: 2.6, from: 1.5, waves: 6, gap: 0.12, last: 2.35, reach: 22, damage: 24, poise: 22, end: 80, pace: 0.12 };
export const PLUNGE = { speed: 30, radius: 4, damage: 26, poise: 40, recover: 0.38 };

export const TECHNIQUES = [
  { name: 'Crescent', cost: 14, time: 0.42, at: 0.16, damage: 20, poise: 18 },
  { name: 'Ripple', cost: 24, time: 0.6, at: 0.26, damage: 26, poise: 60 },
  { name: 'Sword Rain', cost: 38, time: 0.7, at: 0.3, damage: 13, poise: 14 },
];

export type StrikeShape = 'arc' | 'circle' | 'line';

export interface Attack {
  name: string;
  shape: StrikeShape;
  /** Radius of an arc or circle, or length of a line. */
  size: number;
  /** Arc angle, or line width. */
  spread: number;
  windup: number;
  recover: number;
  damage: number;
  /** Used only from this distance range. */
  min: number;
  max: number;
  /** Forward speed while striking. */
  dash?: number;
  shot?: number;
  /** The blow that follows at once. */
  next?: string;
  /** Used only from this phase of a boss fight on. */
  phase?: number;
  /** Cannot be guarded. */
  heavy?: boolean;
  weight: number;
}

export interface EnemyDef {
  name: string;
  hp: number;
  speed: number;
  radius: number;
  height: number;
  essence: number;
  poise: number;
  sight: number;
  /** Distance it likes to keep. */
  keep: number;
  rest: [number, number];
  attacks: Attack[];
}

const atk = (a: Partial<Attack> & Pick<Attack, 'name' | 'windup' | 'damage'>): Attack => ({
  shape: 'arc', size: 2.6, spread: 1.8, recover: 0.6, min: 0, max: 2.4, weight: 1, ...a,
});

export const ENEMIES: Record<EnemyKind, EnemyDef> = {
  bandit: {
    name: 'Bandit', hp: 42, speed: 4.6, radius: 0.45, height: 1.8, essence: 9, poise: 22, sight: 17, keep: 2, rest: [0.7, 1.7],
    attacks: [
      atk({ name: 'slash', windup: 0.55, damage: 11 }),
      atk({ name: 'lunge', shape: 'line', size: 5.5, spread: 1.4, windup: 0.75, recover: 0.8, damage: 16, min: 2.5, max: 5.5, dash: 15 }),
    ],
  },
  archer: {
    name: 'Bandit archer', hp: 30, speed: 4.2, radius: 0.45, height: 1.8, essence: 10, poise: 14, sight: 26, keep: 12, rest: [1.2, 2.4],
    attacks: [
      atk({ name: 'shoot', shape: 'line', size: 22, spread: 0.35, windup: 0.9, recover: 0.5, damage: 13, max: 24, shot: 27 }),
    ],
  },
  wolf: {
    name: 'Ink wolf', hp: 24, speed: 7.4, radius: 0.5, height: 1.1, essence: 6, poise: 12, sight: 20, keep: 4, rest: [0.8, 2],
    attacks: [atk({ name: 'pounce', shape: 'line', size: 6, spread: 1.3, windup: 0.5, recover: 0.75, damage: 10, max: 6, dash: 17 })],
  },
  guardian: {
    name: 'Stone guardian', hp: 150, speed: 2.7, radius: 0.95, height: 3, essence: 34, poise: 80, sight: 16, keep: 2.6, rest: [0.7, 1.5],
    attacks: [
      atk({ name: 'sweep', size: 4.4, spread: 2.8, windup: 0.85, recover: 0.8, damage: 22, max: 4 }),
      atk({ name: 'slam', shape: 'circle', size: 5, windup: 1.1, recover: 1.1, damage: 30, max: 5, heavy: true }),
    ],
  },
  wraith: {
    name: 'Lake wraith', hp: 58, speed: 5, radius: 0.5, height: 2, essence: 16, poise: 26, sight: 24, keep: 8, rest: [0.9, 2],
    attacks: [
      atk({ name: 'spit', shape: 'line', size: 20, spread: 0.6, windup: 0.7, recover: 0.5, damage: 16, min: 3, max: 20, shot: 18 }),
      atk({ name: 'swirl', shape: 'circle', size: 3.4, windup: 0.65, recover: 0.7, damage: 18, max: 3.4 }),
    ],
  },
  shade: {
    name: 'Blank shade', hp: 60, speed: 5.4, radius: 0.45, height: 1.8, essence: 0, poise: 20, sight: 60, keep: 2, rest: [0.8, 1.8],
    attacks: [
      atk({ name: 'slash', windup: 0.55, damage: 17 }),
      atk({ name: 'lunge', shape: 'line', size: 6, spread: 1.4, windup: 0.75, recover: 0.8, damage: 21, min: 2.5, max: 6, dash: 16 }),
    ],
  },
  // Lantern Gorge. First guesses, to be tuned once the fights are in.
  snuffer: {
    name: 'Lamp snuffer', hp: 170, speed: 3.4, radius: 0.55, height: 2.25, essence: 40, poise: 60, sight: 20, keep: 4, rest: [0.8, 1.7],
    attacks: [
      atk({ name: 'hook', shape: 'line', size: 6, spread: 1.2, windup: 0.85, recover: 0.9, damage: 30, min: 2.5, max: 6 }),
      atk({ name: 'reap', size: 4.2, spread: 2.6, windup: 0.75, recover: 0.75, damage: 27, max: 3.8 }),
      atk({ name: 'douse', shape: 'circle', size: 4.4, windup: 1.1, recover: 1, damage: 40, max: 4.4, heavy: true }),
    ],
  },
  moth: {
    name: 'Paper moth', hp: 75, speed: 6.6, radius: 0.6, height: 2.1, essence: 22, poise: 20, sight: 24, keep: 5.5, rest: [0.9, 2],
    attacks: [
      atk({ name: 'dive', shape: 'line', size: 8, spread: 1.6, windup: 0.65, recover: 0.8, damage: 25, min: 2, max: 8, dash: 18 }),
      atk({ name: 'dust', shape: 'circle', size: 3.6, windup: 0.8, recover: 0.8, damage: 21, max: 3.6 }),
    ],
  },
  husk: {
    name: 'Husk lantern', hp: 110, speed: 3.6, radius: 0.5, height: 2, essence: 28, poise: 34, sight: 26, keep: 10, rest: [1, 2.2],
    attacks: [
      atk({ name: 'gaze', shape: 'line', size: 20, spread: 0.6, windup: 0.95, recover: 0.6, damage: 27, min: 3, max: 22, shot: 20 }),
      atk({ name: 'flare', shape: 'circle', size: 4.2, windup: 1, recover: 1, damage: 36, max: 4, heavy: true }),
    ],
  },
  lastlamp: {
    name: 'The Last Lamplighter', hp: 7600, speed: 5.2, radius: 0.8, height: 2.9, essence: 0, poise: 420, sight: 80, keep: 3.8, rest: [0.45, 1],
    attacks: [
      atk({ name: 'sweep', size: 5.4, spread: 2.8, windup: 0.62, recover: 0.7, damage: 25, max: 5, weight: 2 }),
      atk({ name: 'lance', shape: 'line', size: 12, spread: 1.8, windup: 0.75, recover: 0.75, damage: 29, min: 4, max: 12, dash: 22, weight: 2 }),
      atk({ name: 'wheel', shape: 'circle', size: 5.6, windup: 0.8, recover: 1.1, damage: 27, max: 5.6 }),
      atk({ name: 'toll', shape: 'circle', size: 7.5, windup: 1.05, recover: 1, damage: 37, max: 7.5, heavy: true }),
      atk({ name: 'lamps', shape: 'circle', size: 0, windup: 0.9, recover: 0.8, damage: 23, min: 5, max: 60 }),
    ],
  },
  // The Inkstone. First guesses.
  draft: {
    name: 'Draft', hp: 190, speed: 5.4, radius: 0.45, height: 1.85, essence: 42, poise: 50, sight: 20, keep: 2.4, rest: [0.5, 1.2],
    attacks: [
      atk({ name: 'slash', size: 3, spread: 2, windup: 0.62, recover: 0.8, damage: 34, max: 2.8 }),
      atk({ name: 'lunge', shape: 'line', size: 7, spread: 1.4, windup: 0.8, recover: 0.95, damage: 41, min: 2.6, max: 7, dash: 18 }),
    ],
  },
  blot: {
    name: 'Blot', hp: 210, speed: 4, radius: 0.8, height: 1.9, essence: 32, poise: 55, sight: 22, keep: 5, rest: [0.8, 1.8],
    attacks: [
      atk({ name: 'leap', shape: 'circle', size: 3.4, windup: 1, recover: 0.9, damage: 38, min: 2, max: 10 }),
      atk({ name: 'spit', shape: 'line', size: 18, spread: 0.6, windup: 0.8, recover: 0.6, damage: 30, min: 5, max: 18, shot: 18 }),
    ],
  },
  droplet: {
    name: 'Droplet', hp: 80, speed: 5.6, radius: 0.5, height: 1.2, essence: 7, poise: 16, sight: 24, keep: 3.5, rest: [0.8, 1.9],
    attacks: [atk({ name: 'leap', shape: 'circle', size: 2.3, windup: 0.85, recover: 0.8, damage: 24, max: 8 })],
  },
  sealer: {
    name: 'Seal bearer', hp: 620, speed: 2.7, radius: 1, height: 3.1, essence: 72, poise: 130, sight: 18, keep: 3, rest: [0.6, 1.4],
    attacks: [
      atk({ name: 'stamp', shape: 'circle', size: 5, windup: 1.15, recover: 1.15, damage: 52, max: 5.5, heavy: true }),
      atk({ name: 'shove', size: 4.8, spread: 2.8, windup: 0.85, recover: 0.8, damage: 37, max: 4.4 }),
    ],
  },
  copyist: {
    name: 'The Copyist', hp: 7600, speed: 5.6, radius: 0.8, height: 2.9, essence: 0, poise: 480, sight: 80, keep: 3.6, rest: [0.5, 1.05],
    attacks: [
      // The player's own three cuts, one after another.
      atk({ name: 'cut', size: 4.8, spread: 2.2, windup: 0.6, recover: 0.12, damage: 23, max: 4.8, weight: 3, dash: 9, next: 'cut1' }),
      atk({ name: 'cut1', size: 4.8, spread: 2.4, windup: 0.42, recover: 0.12, damage: 23, max: 0, weight: 0, dash: 9, next: 'cut2' }),
      atk({ name: 'cut2', size: 5.8, spread: 2.9, windup: 0.6, recover: 0.95, damage: 32, max: 0, weight: 0, dash: 12 }),
      atk({ name: 'crescent', shape: 'line', size: 24, spread: 1.6, windup: 0.75, recover: 0.6, damage: 26, min: 5, max: 40, shot: 25, weight: 2 }),
      atk({ name: 'ripple', shape: 'circle', size: 7.5, windup: 1, recover: 1, damage: 38, max: 7, heavy: true }),
      atk({ name: 'rain', shape: 'circle', size: 0, windup: 0.9, recover: 0.8, damage: 25, min: 5, max: 60 }),
      atk({ name: 'echo', shape: 'line', size: 17, spread: 2.4, windup: 0.8, recover: 0.8, damage: 32, min: 6, max: 18, dash: 46, weight: 3, phase: 1 }),
      // The only one that is his.
      atk({ name: 'stroke', shape: 'line', size: 44, spread: 5, windup: 1.35, recover: 1.5, damage: 52, max: 60, weight: 3, heavy: true, phase: 2 }),
    ],
  },
  // Hidden masters. Health is for the first realm: a duel gives them as much more as the player is stronger.
  leisandan: {
    name: 'Iron Shoulder Lei Shan', hp: 1850, speed: 4.6, radius: 0.55, height: 1.85, essence: 0, poise: 290, sight: 60, keep: 2.8, rest: [0.6, 1.2],
    attacks: [
      atk({ name: 'sweep', size: 4.4, spread: 3, windup: 0.7, recover: 0.7, damage: 19, max: 4.2, weight: 2 }),
      atk({ name: 'load', shape: 'line', size: 7, spread: 1.6, windup: 0.85, recover: 0.8, damage: 23, min: 2.5, max: 7.5, dash: 15, weight: 2 }),
      atk({ name: 'drop', shape: 'circle', size: 4.6, windup: 1.1, recover: 1.1, damage: 32, max: 4.6, heavy: true }),
    ],
  },
  kuzhu: {
    name: 'Abbess Kuzhu', hp: 1700, speed: 5, radius: 0.45, height: 1.6, essence: 0, poise: 240, sight: 60, keep: 2.8, rest: [0.6, 1.2],
    attacks: [
      atk({ name: 'brush', size: 3.8, spread: 2.4, windup: 0.5, recover: 0.12, damage: 17, max: 3.8, weight: 3, next: 'brush2' }),
      atk({ name: 'brush2', size: 4.2, spread: 2.6, windup: 0.4, recover: 0.75, damage: 19, max: 0, weight: 0, dash: 7 }),
      atk({ name: 'gust', shape: 'line', size: 14, spread: 3, windup: 0.85, recover: 0.7, damage: 24, min: 4, max: 15, weight: 2 }),
      atk({ name: 'leaves', shape: 'circle', size: 5, windup: 0.95, recover: 0.9, damage: 26, max: 5 }),
    ],
  },
  yanjiu: {
    name: 'Night Swallow Yan Jiu', hp: 1600, speed: 6.6, radius: 0.45, height: 1.7, essence: 0, poise: 200, sight: 60, keep: 2.6, rest: [0.35, 0.9],
    attacks: [
      atk({ name: 'slash', size: 3, spread: 2, windup: 0.45, recover: 0.1, damage: 15, max: 3.2, weight: 3, dash: 6, next: 'slash2' }),
      atk({ name: 'slash2', size: 3.2, spread: 2.2, windup: 0.32, recover: 0.7, damage: 15, max: 0, weight: 0, dash: 6 }),
      atk({ name: 'leap', shape: 'circle', size: 2.8, windup: 0.8, recover: 0.65, damage: 24, min: 4, max: 13, weight: 3 }),
      atk({ name: 'cord', shape: 'line', size: 9.5, spread: 1, windup: 0.65, recover: 0.6, damage: 20, min: 3.5, max: 9.5, weight: 2 }),
    ],
  },
  liuwuxian: {
    name: 'Zither Ghost Liu Wuxian', hp: 1550, speed: 4, radius: 0.45, height: 1.8, essence: 0, poise: 220, sight: 60, keep: 5, rest: [0.7, 1.5],
    attacks: [
      atk({ name: 'note', size: 3.6, spread: 2, windup: 0.5, recover: 0.6, damage: 19, max: 3.6, weight: 2 }),
      atk({ name: 'draw', shape: 'line', size: 12, spread: 1.8, windup: 1.1, recover: 1, damage: 36, min: 3, max: 13, dash: 40, weight: 3 }),
      atk({ name: 'hush', shape: 'circle', size: 5.5, windup: 1.15, recover: 1, damage: 32, max: 5.5, heavy: true }),
    ],
  },
  lubushu: {
    name: 'Iron Brush Lu Bushu', hp: 1800, speed: 4.8, radius: 0.45, height: 1.8, essence: 0, poise: 290, sight: 60, keep: 3.4, rest: [0.5, 1.1],
    attacks: [
      atk({ name: 'heng', shape: 'line', size: 15, spread: 2.2, windup: 0.85, recover: 0.8, damage: 23, min: 3.5, max: 16, weight: 2 }),
      atk({ name: 'pie', size: 4.8, spread: 2.2, windup: 0.65, recover: 0.12, damage: 17, max: 4.8, weight: 3, next: 'na' }),
      atk({ name: 'na', size: 5.4, spread: 2.6, windup: 0.45, recover: 0.9, damage: 19, max: 0, weight: 0, dash: 9 }),
      atk({ name: 'leap', shape: 'circle', size: 3.4, windup: 0.95, recover: 0.8, damage: 25, min: 4, max: 14, weight: 2 }),
    ],
  },
  // The player's own forms, in the player's own robe.
  demon: {
    name: 'Heart demon', hp: 1500, speed: 5.6, radius: 0.45, height: 1.8, essence: 0, poise: 300, sight: 60, keep: 2.8, rest: [0.5, 1.1],
    attacks: [
      atk({ name: 'cut', size: 3.2, spread: 2.2, windup: 0.55, recover: 0.12, damage: 15, max: 3.4, weight: 3, dash: 8, next: 'cut1' }),
      atk({ name: 'cut1', size: 3.2, spread: 2.3, windup: 0.42, recover: 0.12, damage: 15, max: 0, weight: 0, dash: 8, next: 'cut2' }),
      atk({ name: 'cut2', size: 4, spread: 2.8, windup: 0.55, recover: 0.95, damage: 22, max: 0, weight: 0, dash: 11 }),
      atk({ name: 'crescent', shape: 'line', size: 20, spread: 1.4, windup: 0.75, recover: 0.6, damage: 19, min: 5, max: 40, shot: 24, weight: 1.5 }),
      atk({ name: 'echo', shape: 'line', size: 14, spread: 2, windup: 0.8, recover: 0.8, damage: 23, min: 5, max: 15, dash: 40, weight: 2 }),
    ],
  },
  abbot: {
    name: 'The Pale Abbot', hp: 4600, speed: 5, radius: 1, height: 3.6, essence: 0, poise: 320, sight: 80, keep: 3.4, rest: [0.45, 1],
    attacks: [
      atk({ name: 'sweep', size: 5.6, spread: 3, windup: 0.62, recover: 0.5, damage: 22, max: 5.2, weight: 2 }),
      atk({ name: 'thrust', shape: 'line', size: 13, spread: 2, windup: 0.75, recover: 0.6, damage: 27, min: 4, max: 13, dash: 22, weight: 2 }),
      atk({ name: 'slam', shape: 'circle', size: 7, windup: 1, recover: 0.9, damage: 34, max: 7, heavy: true }),
      atk({ name: 'rain', shape: 'circle', size: 0, windup: 0.9, recover: 0.8, damage: 22, min: 5, max: 60 }),
      atk({ name: 'cross', shape: 'line', size: 0, windup: 0.9, recover: 0.9, damage: 25, max: 60 }),
    ],
  },
};

/** Seconds on the knees after losing all poise, where it is not the usual 0.9. */
/** Duels with hidden masters. `leave` is how far a guest may back off, `hold` how far a master can be driven, `mercy` the share of health after a defeat, `bow` the seconds before the book changes hands. */
export const DUEL = { leave: 26, hold: 15, mercy: 0.5, bow: 2.6 };
/** What the manuals add to the moves they are about. */
export const MANUAL = {
  /** The fifth cut goes all the way round. */
  sweep: { arc: 6.3, range: 1, share: 1.25 },
  /** A deflected blow goes on through whoever stands behind the one who struck. */
  leaves: { reach: 8, damage: 22, poise: 45, push: 12 },
  /** Heads in a row, each leap higher, and the next one is found without looking. */
  swallow: { heads: 3, more: 0.12, seek: 11 },
  /** The slow moment for those who look away. */
  wind: { away: 0.9, share: 1.9 },
  /** The Last Stroke as a line of ink. */
  grave: { reach: 6 },
};
export const REEL: Partial<Record<EnemyKind, number>> = { abbot: 2.6, lastlamp: 2.6, copyist: 2.6, guardian: 1.8, sealer: 1.8, leisandan: 1.7, kuzhu: 1.7, yanjiu: 1.7, liuwuxian: 1.7, lubushu: 1.7, demon: 2.2 };
/** Bosses who do not die, and stay where they were beaten. */
export const SPARED: EnemyKind[] = ['lastlamp', 'copyist'];
/** Added per tier. */
export const TIER = { hp: 0.5, damage: 0.35 };

export const TRIBULATION = {
  radius: 15,
  seconds: [16, 20, 24, 24, 24, 24, 24],
  /** The shorter storm before a new tier of the ladder. */
  gate: 13,
  /** Seconds that a bolt thrown back takes off it. */
  deflected: 1.2,
  /** Seconds between strikes at the start and at the end. */
  gap: [[1.15, 0.72], [0.95, 0.56], [0.82, 0.46], [0.86, 0.5], [0.86, 0.5], [0.92, 0.55], [0.92, 0.55]] as [number, number][],
  damageShare: 0.24,
  strikeRadius: 2.7,
  warn: 0.95,
};

export const BOSS_PHASES = [0.66, 0.33];
/** 精氣: essence is no count to fill. For some seconds of fighting it makes foes teach `share` as much, and it goes out with a death. */
export const GLOW = { share: 1.5, lotus: 60, stone: 15, foe: 15, most: 90, strong: ['guardian', 'snuffer', 'sealer'] as EnemyKind[] };

/**
 * The ladder in the world. `span` is the rank of the first and the last foes of a region on the way through the story.
 * `floor` is the rank of a player who comes there from an old save, and `realm` the rank at which each realm can be broken into.
 */
export const RANKING = {
  span: { valley: [0, 18], farbank: [24, 40], inkstone: [49, 58] } as Record<'valley' | 'farbank' | 'inkstone', [number, number]>,
  floor: { valley: 0, farbank: 24, inkstone: 49 } as Record<'valley' | 'farbank' | 'inkstone', number>,
  realm: [0, 7, 15, 20, 34, 41, 53, 57],
  /** How many levels above the player a region may be painted. */
  reach: 10,
};
/** Insight, in worth of a foe of the same rank. Common foes give as much as their essence. */
export const INSIGHT = { boss: 60, story: 300, first: 0.12, shade: 8, lotus: 60, stone: 40, beacon: 60, realm: 150 };
