/**
 * The eight extraordinary vessels. Every level of the ladder gives one point, and 200 levels fill 8 vessels of 25.
 * Each realm opens one more vessel. Points can be taken back at any time and cost nothing to move.
 */
export const VESSEL_COUNT = 8;
export const VESSEL_MAX = 25;
/** The points at which a vessel gives something new. */
export const KNOTS = [10, 25] as const;

export type Vessels = number[];
export const noVessels = (): Vessels => Array(VESSEL_COUNT).fill(0);

/** What the points do, as factors and switches for the rules of combat. */
export interface Bonus {
  hp: number;
  /** Blade, techniques, and the moves out of an Ink Shadow. */
  blade: number;
  art: number;
  flash: number;
  /** Damage taken. */
  hurt: number;
  qi: number;
  intent: number;
  insight: number;
  /** Share of health that a kill gives back. */
  mend: number;
  /** One fatal blow between two rests leaves a sliver of life. */
  cling: boolean;
  /** Against foes who have lost their balance. */
  kneeling: number;
  finisher: number;
  /** What techniques cost. */
  cost: number;
  crescents: number;
  /** Seconds added to the moment for a deflection, and for an Ink Shadow. */
  deflect: number;
  shadow: number;
  /** Damage that a deflected foe takes. */
  riposte: number;
  /** Qi for each hit, and how fast it comes back by itself. */
  sip: number;
  breath: number;
  /** Insight from foes above the player's own rank, and from bosses. */
  bold: number;
  boss: number;
  /** Sword intent kept after the great art, and held after a rest. */
  keep: number;
  ready: number;
  shadowWait: number;
}

/** What each vessel gives: for every point, at 10 and at 25. Same order as VESSELS in the lore. */
export const VESSEL_TEXT: { each: string; ten: string; full: string }[] = [
  { each: '+3% health', ten: 'Every kill gives back 3% of your health', full: 'Once between rests, a fatal blow leaves you standing' },
  { each: '+2% sword damage', ten: 'The last two of the five strokes hit 25% harder', full: 'Kneeling foes take 30% more' },
  { each: '+3% technique damage', ten: 'Techniques cost a quarter less qi', full: 'Crescent flies three at a time' },
  { each: '1% less damage taken', ten: 'More time to throw a blow back', full: 'A blow thrown back also wounds' },
  { each: '+3% qi', ten: 'Hits give half as much qi again', full: 'Qi comes back three times as fast' },
  { each: '+2% insight', ten: '25% more insight from foes above your rank', full: 'Bosses teach twice as much' },
  { each: '+3% sword intent', ten: 'You rise from rest with a third of your intent', full: 'The great art leaves a third behind' },
  { each: '+4% damage out of an Ink Shadow', ten: 'More time to leave an Ink Shadow', full: 'Ink Shadow is ready twice as soon' },
];

export function bonus(v: Vessels): Bonus {
  const at = (i: number, n: number) => (v[i] ?? 0) >= n;
  const n = (i: number) => v[i] ?? 0;
  return {
    hp: 1 + 0.03 * n(0), mend: at(0, 10) ? 0.03 : 0, cling: at(0, 25),
    blade: 1 + 0.02 * n(1), finisher: at(1, 10) ? 1.25 : 1, kneeling: at(1, 25) ? 1.3 : 1,
    art: 1 + 0.03 * n(2), cost: at(2, 10) ? 0.75 : 1, crescents: at(2, 25) ? 3 : 1,
    hurt: 1 - 0.01 * n(3), deflect: at(3, 10) ? 0.05 : 0, riposte: at(3, 25) ? 30 : 0,
    qi: 1 + 0.03 * n(4), sip: at(4, 10) ? 1.5 : 1, breath: at(4, 25) ? 3 : 1,
    insight: 1 + 0.02 * n(5), bold: at(5, 10) ? 1.25 : 1, boss: at(5, 25) ? 2 : 1,
    intent: 1 + 0.03 * n(6), ready: at(6, 10) ? 1 / 3 : 0, keep: at(6, 25) ? 1 / 3 : 0,
    flash: 1 + 0.04 * n(7), shadow: at(7, 10) ? 0.06 : 0, shadowWait: at(7, 25) ? 0.5 : 1,
  };
}

/** What starts at nothing and is added up. All other numbers are factors. */
const ADDED: (keyof Bonus)[] = ['mend', 'deflect', 'riposte', 'shadow', 'keep', 'ready'];

/** Lays gifts from other sources over what the vessels give. */
export function combine(first: Bonus, ...more: Partial<Bonus>[]): Bonus {
  const out = { ...first } as Record<keyof Bonus, number | boolean>;
  for (const gift of more) for (const [k, v] of Object.entries(gift) as [keyof Bonus, number | boolean][]) {
    const had = out[k];
    out[k] = typeof v === 'boolean' ? had || v : ADDED.includes(k) ? (had as number) + v : (had as number) * v;
  }
  return out as unknown as Bonus;
}

export const spent = (v: Vessels) => v.reduce((a, b) => a + b, 0);
/** One point for every level reached, the first one included. */
export const pointsAt = (rank: number) => Math.floor(rank / 3) + 1;

/** Makes sure that what a save holds could have been earned. */
export function sound(v: unknown, rank: number): Vessels {
  const out = noVessels();
  if (!Array.isArray(v)) return out;
  let left = pointsAt(rank);
  for (let i = 0; i < VESSEL_COUNT; i++) {
    out[i] = Math.min(left, VESSEL_MAX, Math.max(0, Math.floor(Number(v[i]) || 0)));
    left -= out[i];
  }
  return out;
}
