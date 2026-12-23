/**
 * The ladder: 20 tiers of 10 levels, each with a low, a mid and a high grade. A rank is one number from 0 to 599.
 * Nothing in here knows about the world, the screen or any other file, so it could move to another engine as it is.
 * docs/CULTIVATION.md explains the numbers, and tools/pacing.ts shows what they lead to.
 */
export const TIER_COUNT = 20;
export const LEVELS = 10;
export const GRADE_COUNT = 3;
export const PER_TIER = LEVELS * GRADE_COUNT;
export const RANKS = TIER_COUNT * PER_TIER;
export const TOP = RANKS - 1;

export const LADDER = {
  /** Every tier is this many times as strong as the one below it. */
  perTier: 10,
  /** How much of that comes at once, at the breakthrough into the tier. */
  leap: 3,
  /** How much more a level gives than a grade. */
  level: 4,
  /** What a newcomer's might is shown as. */
  start: 100,
  /** Insight for the first step of all, and for a step in the last tier, in worth of foes at the same rank. */
  first: 70,
  last: 700,
  /** Steps grow dearer through a tier, and are cheap again after a breakthrough. */
  rise: [0.55, 1.45] as [number, number],
};

export interface Place {
  tier: number;
  /** 0 to 9. */
  level: number;
  /** 0 to 2. */
  grade: number;
}

const whole = (rank: number) => Math.min(TOP, Math.max(0, Math.floor(rank) || 0));

export function place(rank: number): Place {
  const r = whole(rank);
  return { tier: Math.floor(r / PER_TIER), level: Math.floor((r % PER_TIER) / GRADE_COUNT), grade: r % GRADE_COUNT };
}
export const rankOf = (tier: number, level = 0, grade = 0) => tier * PER_TIER + level * GRADE_COUNT + grade;

export type Step = 'grade' | 'level' | 'tier';
/** What kind of step leads into this rank. */
export const stepInto = (rank: number): Step => (rank % PER_TIER === 0 ? 'tier' : rank % GRADE_COUNT === 0 ? 'level' : 'grade');
/** The next step is a breakthrough into another tier, and has to be won. */
export const atGate = (rank: number) => rank < TOP && stepInto(rank + 1) === 'tier';

// The factors of all steps in a tier multiply to exactly perTier.
const grades = LEVELS * (GRADE_COUNT - 1);
const unit = Math.log(LADDER.perTier / LADDER.leap) / (grades + (LEVELS - 1) * LADDER.level);
const LOG = { grade: unit, level: unit * LADDER.level, tier: Math.log(LADDER.leap) };
/** Natural logarithm of might, by rank. Kept as logs so that comparing two ranks stays exact at any height. */
const logs = [0];
for (let r = 1; r < RANKS; r++) logs.push(logs[r - 1] + LOG[stepInto(r)]);

/** How strong a rank is, with the first rank as 1. */
export const might = (rank: number) => Math.exp(logs[whole(rank)]);
/** How many times as strong rank a is as rank b. */
export const edge = (a: number, b: number) => Math.exp(logs[whole(a)] - logs[whole(b)]);

/** What insight from a foe of this rank counts for. It grows with the root of might, so weak foes soon teach little. */
export const worth = (rank: number) => Math.exp(logs[whole(rank)] / 2);
/** The same for a player of rank `own`: whoever is weaker teaches less still, so that nobody gains by staying shallow. */
export const lesson = (rank: number, own: number) => worth(rank) * Math.min(1, Math.sqrt(edge(rank, own)));

/** How many foes' worth of insight a step takes, as the sum of their base values. */
export function effort(rank: number) {
  const { tier } = place(rank);
  const base = LADDER.first * (LADDER.last / LADDER.first) ** (tier / (TIER_COUNT - 1));
  const [from, to] = LADDER.rise;
  const within = (rank % PER_TIER) / (PER_TIER - 1);
  return (base * (from + (to - from) * within));
}
/** What a whole level takes, in the same measure. */
export const levelEffort = (rank: number) => {
  const from = whole(rank) - (whole(rank) % GRADE_COUNT);
  return effort(from) + effort(from + 1) + effort(from + 2);
};
/** Insight needed to go from this rank to the next. */
export const need = (rank: number) => (rank >= TOP ? Infinity : Math.max(1, Math.round(effort(rank) * worth(rank))));

const UNITS: [number, string][] = [[1e20, '垓'], [1e16, '京'], [1e12, '兆'], [1e8, '億'], [1e4, '萬']];
const LATIN: [number, string][] = [[1e21, 'sextillion'], [1e18, 'quintillion'], [1e15, 'quadrillion'], [1e12, 'trillion'], [1e9, 'billion'], [1e6, 'million']];
const digits = (n: number) => (n >= 100 ? String(Math.floor(n)) : n >= 10 ? (Math.floor(n * 10) / 10).toString() : (Math.floor(n * 100) / 100).toString());

/** 34200 is 3.42萬. Each unit is ten thousand of the one before. */
export function count(n: number) {
  n *= 1 + 1e-9;
  for (const [size, name] of UNITS) if (n >= size) return digits(n / size) + name;
  return String(Math.round(n));
}
const SHORT: [number, string][] = [[1e21, 'Sx'], [1e18, 'Qi'], [1e15, 'Qa'], [1e12, 'T'], [1e9, 'B'], [1e6, 'M'], [1e4, 'K']];
/** The same for the screens, which keep to English: 34200 is 34.2K. */
export function brief(n: number) {
  n *= 1 + 1e-9;
  for (const [size, name] of SHORT) if (n >= size) return digits(n / (name === 'K' ? 1e3 : size)) + name;
  return String(Math.round(n));
}
/** The same in English words. */
export function spell(n: number) {
  n *= 1 + 1e-9;
  for (const [size, name] of LATIN) if (n >= size) return `${digits(n / size)} ${name}`;
  return Math.round(n).toLocaleString('en-US');
}
/** Might as it is shown. */
export const shown = (rank: number) => might(rank) * LADDER.start;
