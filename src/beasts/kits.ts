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
  /** How much of its great thing is ready as a fight begins, because it falls on foes or lies in wait. */
  ready: number;
}

const base: Kit = { chain: 25, poise: 26, charge: 'strike', need: 5, burst: 40, burstPoise: 50, burstTime: 1, spread: 0, sweep: 0.2, answer: 0, answerPoise: 0, thorns: 0, turned: 0, evade: 1, hurt: 1, hp: 1, reach: 0.8, mend: 0, drink: 0, herbs: 1, ready: 0 };

/** What techniques and the great art add for everybody alike, a second. */
export const EXTRA = { damage: 14, poise: 8 };

/** The swordsman as built, measured with the same stick. */
export const HUMAN: Kit = { ...base, chain: 29.7, poise: 31, need: 14, burst: 60, burstPoise: 60, burstTime: 0.9, spread: 0.6, sweep: 0.35, answer: 6, answerPoise: 22 };

const START: Record<Starter, Kit> = {
  // Winds, squeezes, lets venom work. The long body is hit more often and hurt less.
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
  yongzhou: { thorns: 0.6, chain: 26, burst: 42, burstPoise: 50, herbs: 0.67, spread: 0.2 },
  hooktail: { sweep: 0.55, chain: 28, need: 4.5, spread: 0.2 },
  twoheads: { answer: 10, answerPoise: 14, evade: 1.03, chain: 25, hurt: 0.93 },
  mistwinder: { evade: 1.05, reach: 0.78, burst: 50, need: 4.2, burstTime: 1.3 },
  swallower: { mend: 0.06, need: 7, burst: 60, spread: 0.7, reach: 0.75 },
  flood: { hurt: 0.76, burst: 44, burstPoise: 70, chain: 25 },
  feet: { reach: 0.86, need: 4.8, burst: 48, burstTime: 1.6, sweep: 0.4 },
  house: { answer: 5, answerPoise: 22, thorns: 0.15, hurt: 0.8, chain: 23, sweep: 0.45 },
  dragon: { need: 3, burst: 36, burstPoise: 26, burstTime: 0.8, spread: 0.7, chain: 22, hurt: 0.95 },
  torch: { need: 6, burst: 84, burstPoise: 50, spread: 0.5, herbs: 0, mend: 0.04, drink: 0.06, evade: 1.03 },
  ashline: { charge: 'avoid', need: 2, burst: 40, burstPoise: 50, burstTime: 0.7, spread: 0.6, hp: 0.95 },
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

/** Found by `npx tsx tools/beasts.ts tune`: the factor on all of a form's own damage that brings it level with the swordsman over the scenes. */
export const BLOW: Record<string, number> = { hatchling: 1.38, viper: 1.21, python: 1.5, grass: 1.28, yongzhou: 1.38, hooktail: 1.22, twoheads: 0.94, mistwinder: 1.13, swallower: 1.47, flood: 1.36, feet: 1.25, house: 1.03, dragon: 1.43, torch: 1.25, ashline: 1.1, wildfox: 0.92, motley: 0.92, purple: 0.9, black: 1.05, skull: 0.8, pearl: 0.9, usher: 0.74, icefox: 0.77, unseen: 0.73, drought: 0.85, steed: 0.87, mound: 0.81, ninetail: 0.75, heavenfox: 0.95, mangy: 0.77, cub: 1.2, third: 0.97, climber: 1.11, bigbug: 1.18, general: 0.94, notadog: 1.02, warden: 1.14, son: 1, contrary: 1.04, unteachable: 1.25, bane: 1.04, whitebrow: 0.9, hilllord: 1.25, ninefold: 0.92, boneless: 0.95, happyspider: 1.21, weaver: 1.38, flytiger: 1.41, doorkeeper: 1.08, cloth: 1.37, oilfoot: 1.09, cinnabar: 1.36, coin: 0.91, seaspider: 1.25, zither: 1.46, oxtail: 0.92, guest: 1.09, slingshot: 1.47, teacher: 1.31, joy: 0.88, sparrow: 1.26, harrier: 0.85, swallow: 1.04, dove: 0.91, owl: 1.16, clam: 1, magpie: 1.3, bifang: 0.77, paired: 1.1, jingwei: 0.88, mirage: 1.15, doubleeye: 0.8, quail: 1.11, peng: 1.07, phoenix: 1.22 };

export function kitOf(starter: Starter, id: string, blow = BLOW[id] ?? 1): Kit {
  const k = { ...START[starter], ...CHANGES[id] };
  for (const key of ['chain', 'burst', 'answer'] as const) k[key] *= blow;
  return k;
}
export const KNOWN = Object.keys(CHANGES);
