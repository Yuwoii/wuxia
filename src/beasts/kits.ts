import type { Starter } from './forms';

/**
 * What each form does in a fight, boiled down to a few numbers, so that a bot can compare all of them. They are budgets for whoever builds the moves, not the moves themselves.
 * Damage and balance at equal rank, seconds, shares. tools/beasts.ts fight measures them.
 */
export interface Kit {
  /** Damage and balance a second while striking plainly. */
  chain: number;
  poise: number;
  /** The one great thing it does, and what fills it: time spent striking, blows avoided, or time in which the foe is committed to a blow. */
  charge: 'strike' | 'avoid' | 'blind';
  /** Seconds, or number of avoided blows, until it is ready. */
  need: number;
  burst: number;
  burstPoise: number;
  burstTime: number;
  /** Share of the burst that others nearby take, and share of the chain. */
  spread: number;
  sweep: number;
  /** Damage and balance answered to an avoided blow, and to a blow taken or stopped. */
  answer: number;
  answerPoise: number;
  thorns: number;
  /** Share of a foe's own blow that another foe takes when it is avoided. */
  turned: number;
  /** Factor on the chance to avoid, on damage taken, on health. */
  evade: number;
  hurt: number;
  hp: number;
  /** Share of its time in a fight in which it can strike at all. */
  reach: number;
  /** Share of health that a kill gives back, and that the great thing gives back. */
  mend: number;
  drink: number;
  /** How much of a herb still works. */
  herbs: number;
  /** The great thing is a hold: its damage runs over `burstTime`, common foes cannot act meanwhile, and `burstPoise` goes to the others nearby. */
  hold: boolean;
  /** How much of its great thing is ready as a fight begins, because it falls on foes or lies in wait. */
  ready: number;
}

const base: Kit = { chain: 25, poise: 26, charge: 'strike', need: 5, burst: 40, burstPoise: 50, burstTime: 1, spread: 0, sweep: 0.2, answer: 0, answerPoise: 0, thorns: 0, turned: 0, evade: 1, hurt: 1, hp: 1, reach: 0.8, mend: 0, drink: 0, herbs: 1, ready: 0, hold: false };

/** What techniques and the finisher add for everybody alike, a second. */
export const EXTRA = { damage: 14, poise: 8 };

/** The swordsman as built, measured with the same stick. */
export const HUMAN: Kit = { ...base, chain: 29.7, poise: 31, need: 14, burst: 60, burstPoise: 60, burstTime: 0.9, spread: 0.6, sweep: 0.35, answer: 6, answerPoise: 22 };

const START: Record<Starter, Kit> = {
  // Coils, squeezes, lets venom work. The long body is hit more often and hurt less.
  snake: { ...base, chain: 27, poise: 24, need: 4, burst: 46, burstPoise: 66, burstTime: 1.7, spread: 0.1, sweep: 0.35, hurt: 0.86, evade: 0.97, answerPoise: 6 },
  // Short bites, but whoever strikes at the lie strikes the others, or loses balance.
  fox: { ...base, chain: 27, poise: 24, charge: 'avoid', need: 3, burst: 34, burstPoise: 30, burstTime: 0.6, answer: 8, answerPoise: 26, turned: 0.9, evade: 1.06, hp: 0.85, sweep: 0.1 },
  // Lives in the time that a foe is committed.
  tiger: { ...base, ready: 0.4, chain: 20, poise: 20, charge: 'blind', need: 1.8, burst: 78, burstPoise: 80, burstTime: 1.1, sweep: 0.3, evade: 0.97, reach: 0.85 },
  spider: { ...base, chain: 27, poise: 23, charge: 'avoid', need: 2, burst: 44, burstPoise: 46, burstTime: 0.5, hp: 0.9, sweep: 0.05, spread: 0.1, answer: 4, answerPoise: 6 },
  bird: { ...base, ready: 0.8, chain: 17, poise: 14, need: 1.6, burst: 40, burstPoise: 30, burstTime: 0.6, evade: 1.08, hurt: 1.15, reach: 0.8, sweep: 0.05 },
};

type Change = Partial<Kit>;
/** What differs from the starter's first form. */
const CHANGES: Record<string, Change> = {
  // Snake
  hatchling: {},
  viper: { burst: 58, burstPoise: 34, burstTime: 1, chain: 29, hp: 0.97 },
  python: { need: 4.5, burst: 50, burstPoise: 86, burstTime: 2, thorns: 0.12, evade: 0.9, hurt: 0.8 },
  grass: { chain: 25, need: 5.5, burst: 70, burstPoise: 70, evade: 1.03 },
  fivepace: { burst: 62, burstPoise: 30, burstTime: 0.8, chain: 30, hp: 0.97 },
  bamboo: { burst: 60, burstPoise: 40, need: 4.4, burstTime: 0.8, evade: 1.05, chain: 24, reach: 0.78 },
  blackpython: { need: 4.4, burst: 52, burstPoise: 92, burstTime: 2, evade: 0.9, hurt: 0.78 },
  whitepython: { need: 4.4, burst: 50, burstPoise: 84, burstTime: 1.9, thorns: 0.2, evade: 0.92, hurt: 0.8, drink: 0.02 },
  watersnake: { hurt: 0.82, burst: 46, sweep: 0.45, spread: 0.2 },
  shadowsnake: { chain: 25, need: 5, burst: 72, burstPoise: 64, evade: 1.07, hp: 0.8 },
  yongzhou: { thorns: 0.6, chain: 26, burst: 42, burstPoise: 50, herbs: 0.67, spread: 0.2 },
  barrel: { chain: 30, need: 4.6, burst: 54, burstPoise: 90, burstTime: 1.6, evade: 0.88, hurt: 0.76 },
  bowshadow: { charge: 'avoid', need: 3, burst: 56, burstPoise: 46, burstTime: 0.8, answer: 9, answerPoise: 16, evade: 1.07, turned: 0.3 },
  bladeeater: { sweep: 0.55, chain: 28, need: 4.5, spread: 0.2 },
  mistwinder: { evade: 1.05, reach: 0.78, burst: 50, need: 4.2, burstTime: 1.3 },
  blackli: { evade: 1.05, hurt: 0.86, burst: 52, spread: 0.2, sweep: 0.4 },
  assassin: { charge: 'avoid', need: 2.6, burst: 66, burstPoise: 34, burstTime: 0.7, evade: 1.09, chain: 22, hp: 0.9 },
  twoheads: { answer: 10, answerPoise: 14, evade: 1.03, chain: 25, hurt: 0.93 },
  king: { burst: 54, spread: 0.55, burstPoise: 40, burstTime: 1, chain: 28, evade: 0.96, hurt: 0.88 },
  molten: { need: 4.6, burst: 54, burstPoise: 100, burstTime: 1.9, thorns: 0.12, evade: 0.93, hurt: 0.76 },
  nightsnake: { need: 4.6, burst: 72, burstPoise: 60, evade: 1.07, hp: 0.92, chain: 25 },
  river: { hurt: 0.78, burst: 46, burstPoise: 66, sweep: 0.4, answerPoise: 12 },
  house: { answer: 5, answerPoise: 22, thorns: 0.15, hurt: 0.8, chain: 23, sweep: 0.45 },
  feet: { reach: 0.86, need: 4.8, burst: 48, burstTime: 1.6, sweep: 0.4 },
  sleeve: { evade: 1.12, turned: 0.6, charge: 'avoid', need: 3, burst: 58, burstTime: 0.7, chain: 23, hp: 0.9 },
  needle: { burst: 66, spread: 0.6, need: 5, burstTime: 0.9, evade: 1.05, chain: 25 },
  castskin: { spread: 0.45, need: 4.2, burst: 48, burstPoise: 76, burstTime: 1.4, hurt: 0.92 },
  lampeater: { evade: 1.09, burst: 58, need: 4.6, spread: 0.2, hp: 0.95 },
  swallower: { mend: 0.06, need: 7, burst: 60, spread: 0.7, reach: 0.75 },
  flood: { hurt: 0.76, burst: 44, burstPoise: 70, chain: 25 },
  nineheads: { sweep: 0.75, spread: 0.6, chain: 26, burst: 42, burstPoise: 46, burstTime: 1.2 },
  blackserpent: { evade: 1.07, burst: 58, need: 4.6, burstPoise: 44, spread: 0.2 },
  hillgirdle: { spread: 0.5, burst: 48, burstPoise: 84, burstTime: 1.7, hurt: 0.8, evade: 0.94 },
  horned: { reach: 0.86, burst: 50, need: 4, hurt: 0.82, burstTime: 1.3 },
  marsh: { spread: 0.7, burst: 44, burstPoise: 36, burstTime: 0.9, chain: 26, hurt: 0.86 },
  moonless: { charge: 'avoid', need: 2.4, burst: 66, burstPoise: 40, burstTime: 0.6, evade: 1.1, chain: 21, hp: 0.88 },
  longserpent: { sweep: 0.7, burst: 50, burstPoise: 80, burstTime: 1.7, hurt: 0.78, evade: 0.92 },
  ashline: { charge: 'avoid', need: 2, burst: 40, burstPoise: 50, burstTime: 0.7, spread: 0.6, hp: 0.95 },
  dusk: { need: 5.4, burst: 74, burstPoise: 44, spread: 0.3, evade: 1.06 },
  hornless: { reach: 0.84, evade: 1.03, need: 3.6, burst: 46, spread: 0.4, burstTime: 1, hurt: 0.86 },
  nameless: { evade: 1.03, need: 4.4, burst: 56, burstPoise: 64, spread: 0.25 },
  moundcoiler: { need: 5, burst: 60, burstPoise: 100, burstTime: 1.8, spread: 0.5, hurt: 0.78, evade: 0.94 },
  torch: { need: 6, burst: 84, burstPoise: 50, spread: 0.5, herbs: 0, mend: 0.04, drink: 0.06, evade: 1.03 },
  dragon: { need: 3, burst: 38, burstPoise: 34, burstTime: 0.8, spread: 0.7, chain: 22, hurt: 0.92 },
  // Fox
  wildfox: {},
  motley: { turned: 1.2, chain: 25, answerPoise: 28 },
  purple: { burst: 42, need: 2.6, spread: 0.3, turned: 0.7 },
  black: { hurt: 0.85, evade: 0.98, answerPoise: 34, turned: 0.5 },
  skull: { burst: 60, burstPoise: 50, need: 3, spread: 0.4 },
  pearl: { charge: 'strike', need: 4, burst: 46, spread: 0.5, burstTime: 0.5, chain: 24 },
  usher: { evade: 1.12, turned: 1.1, answerPoise: 34, chain: 25 },
  icefox: { answer: 18, answerPoise: 22, turned: 1, need: 3.4 },
  unseen: { evade: 1.14, turned: 0.6, answer: 12, answerPoise: 20 },
  drought: { evade: 1.1, hurt: 1.1, herbs: 0.67, spread: 0.5, chain: 29 },
  steed: { charge: 'strike', need: 1.8, burst: 30, burstPoise: 40, burstTime: 0.6, spread: 0.5, chain: 12, turned: 0.5, hp: 1 },
  mound: { evade: 1.1, answer: 9, answerPoise: 28 },
  ninetail: { sweep: 0.8, chain: 28, turned: 0.4, answerPoise: 18, hp: 1 },
  heavenfox: { answerPoise: 40, answer: 10, turned: 1, evade: 1 },
  mangy: { answer: 24, answerPoise: 26, turned: 0.6, evade: 1, hp: 0.95 },
  // Tiger
  cub: {},
  third: { need: 1.7, spread: 0.2, burstTime: 1 },
  climber: { need: 1.6, evade: 1, chain: 17 },
  bigbug: { sweep: 0.5, burst: 70, burstPoise: 84, need: 1.7 },
  general: { evade: 1.08, need: 2, burst: 72, turned: 0.3 },
  notadog: { evade: 1.06, need: 1.5, burst: 62, burstPoise: 62 },
  warden: { need: 1.55, burst: 72 },
  son: { hurt: 0.85, burst: 70, spread: 0.15 },
  contrary: { burst: 88, need: 2, spread: 0.3 },
  unteachable: { charge: 'strike', need: 5, burst: 84, burstPoise: 100, burstTime: 1.3, chain: 21, spread: 0.3 },
  bane: { hurt: 0.8, answerPoise: 20, need: 1.9, evade: 0.93, chain: 21 },
  whitebrow: { evade: 1.1, need: 1.9, spread: 0 },
  hilllord: { charge: 'avoid', need: 2, burst: 78, evade: 1 },
  ninefold: { hurt: 0.8, answer: 8, answerPoise: 20, sweep: 0.6, need: 2.3, reach: 0.75 },
  boneless: { evade: 1.14, need: 1.9, hp: 0.86, burst: 80 },
  // Spider
  happyspider: {},
  weaver: { need: 1.7, evade: 0.97 },
  flytiger: { charge: 'strike', need: 3, burst: 38, burstPoise: 40, burstTime: 0.6, chain: 24 },
  doorkeeper: { hurt: 0.85, answer: 10, need: 2.4 },
  cloth: { mend: 0.04, hurt: 0.88, need: 2.2, chain: 25 },
  oilfoot: { turned: 0.7, hurt: 0.85, need: 2.4, answerPoise: 14 },
  cinnabar: { charge: 'strike', need: 4, burst: 60, burstPoise: 50, burstTime: 0.7, spread: 0.6, chain: 24 },
  coin: { evade: 1.1, burst: 42 },
  seaspider: { burstPoise: 70, burst: 48, hp: 1, evade: 0.94 },
  zither: { charge: 'strike', need: 3.6, burst: 44, burstTime: 0.8, spread: 0.7, chain: 22 },
  oxtail: { answer: 18, answerPoise: 8, burst: 36, spread: 0.4 },
  guest: { answer: 6, answerPoise: 12, need: 1.9, sweep: 0.2 },
  slingshot: { charge: 'strike', need: 2.6, burst: 48, burstPoise: 46, burstTime: 0.9, spread: 0.4, chain: 16 },
  teacher: { spread: 0.8, need: 2.1, burst: 40 },
  joy: { evade: 1.18, hp: 0.65, chain: 30, answer: 6 },
  // Bird
  sparrow: {},
  harrier: { burst: 44, burstPoise: 34, spread: 0.35, need: 1.8 },
  swallow: { need: 1.3, burst: 32, burstPoise: 24, burstTime: 0.45, spread: 0.3 },
  dove: { answerPoise: 26, spread: 0.1, chain: 18 },
  owl: { evade: 1.14, burst: 46, need: 1.9 },
  clam: { hurt: 0.8, evade: 0.94, answer: 10, burst: 42 },
  magpie: { reach: 0.84, need: 1.7 },
  bifang: { spread: 0.6, burst: 38, answer: 5 },
  paired: { burst: 48, need: 1.8, burstPoise: 40 },
  jingwei: { burst: 40, spread: 0.3, answerPoise: 12, reach: 0.82 },
  mirage: { evade: 1.1, turned: 0.7, need: 2.2, hurt: 1 },
  doubleeye: { chain: 24, burst: 38, spread: 0.4, sweep: 0.3 },
  quail: { need: 1, burst: 27, burstPoise: 22, burstTime: 0.5, turned: 0.6, evade: 1.1 },
  peng: { need: 0.6, burst: 17, burstPoise: 16, burstTime: 0.4, spread: 0.9, chain: 14, evade: 0.92, hurt: 0.95 },
  phoenix: { ready: 0, need: 6, burst: 90, burstPoise: 90, burstTime: 0.8, spread: 0.7, chain: 28, poise: 24, hurt: 1.05 },
};

/** Found by `npx tsx tools/beasts.ts tune`: the factor on all of a form's own damage that brings it to the strength of its grade over the scenes, where a common form equals the swordsman. */
export const BLOW: Record<string, number> = { hatchling: 1.55, viper: 1.21, python: 1.58, grass: 1.28, yongzhou: 1.36, bladeeater: 1.38, twoheads: 1.44, mistwinder: 1.26, swallower: 1.73, flood: 1.69, feet: 1.56, house: 1.26, dragon: 1.87, torch: 1.58, ashline: 1.08, wildfox: 0.9, motley: 0.89, purple: 0.88, black: 1.05, skull: 0.77, pearl: 0.88, usher: 0.72, icefox: 0.74, unseen: 0.7, drought: 0.84, steed: 0.83, mound: 0.78, ninetail: 0.74, heavenfox: 0.96, mangy: 0.77, cub: 1.19, third: 0.97, climber: 1.11, bigbug: 1.18, general: 0.91, notadog: 1.01, warden: 1.13, son: 0.99, contrary: 1.04, unteachable: 1.25, bane: 1.04, whitebrow: 0.89, hilllord: 1.24, ninefold: 0.92, boneless: 0.92, happyspider: 1.22, weaver: 1.36, flytiger: 1.42, doorkeeper: 1.08, cloth: 1.37, oilfoot: 1.08, cinnabar: 1.36, coin: 0.9, seaspider: 1.25, zither: 1.48, oxtail: 0.92, guest: 1.09, slingshot: 1.48, teacher: 1.32, joy: 0.85, sparrow: 1.24, harrier: 0.83, swallow: 1.01, dove: 0.9, owl: 1.12, clam: 0.99, magpie: 1.29, bifang: 0.75, paired: 1.09, jingwei: 0.87, mirage: 1.14, doubleeye: 0.78, quail: 1.08, peng: 1.05, phoenix: 1.19, fivepace: 1.14, bamboo: 1.33, blackpython: 1.58, whitepython: 1.67, watersnake: 1.46, shadowsnake: 1.35, barrel: 1.47, bowshadow: 0.66, blackli: 1.21, assassin: 1.36, king: 1.26, molten: 1.45, nightsnake: 1.19, river: 1.55, sleeve: 1.09, needle: 1.09, castskin: 1.58, lampeater: 1.22, nineheads: 1.65, blackserpent: 1.14, hillgirdle: 1.52, horned: 1.54, marsh: 1.48, moonless: 1.36, longserpent: 1.37, dusk: 1.24, hornless: 1.19, nameless: 1.38, moundcoiler: 1.58 };

/**
 * Snakes that win by holding. Since phish played it (2026-12-24) a coil is one long press that drains health, and no longer a second press that also costs balance.
 * So a third of the old balance became damage. Those numbers were 10, 17 and 36 a second. Since phish found the drain too fast it is 7.5, 12 and 22 in the game, 6.5, 10.5 and 19 for jade. The model has not been fitted to that.
 */
const HOLDS = new Set(['hatchling', 'python', 'blackpython', 'whitepython', 'watersnake', 'barrel', 'bladeeater', 'twoheads', 'molten', 'river', 'house', 'feet', 'castskin', 'swallower', 'flood', 'nineheads', 'hillgirdle', 'horned', 'longserpent', 'nameless', 'moundcoiler']);
const THIRD = new Set(['python', 'blackpython', 'whitepython', 'barrel', 'molten', 'castskin', 'hillgirdle', 'longserpent', 'moundcoiler']);

export function kitOf(starter: Starter, id: string, blow = BLOW[id] ?? 1): Kit {
  const k = { ...START[starter], ...CHANGES[id] };
  if (HOLDS.has(id)) Object.assign(k, { hold: true, burst: k.burst + 0.3 * k.burstPoise, burstPoise: THIRD.has(id) ? 20 : 0, burstTime: 4 });
  for (const key of ['chain', 'burst', 'answer'] as const) k[key] *= blow;
  return k;
}
export const KNOWN = Object.keys(CHANGES);
