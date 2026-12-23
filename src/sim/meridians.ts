import { PER_TIER } from './cultivation';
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
  /** Only for gifts. No vessel gives it, since everybody would have to take that one. */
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
  /** Balance taken from foes, how long they kneel, and whether kneeling spreads to those around. */
  poise: number;
  kneel: number;
  topple: boolean;
  /** Sword intent kept after the great art, and held after a rest. */
  keep: number;
  ready: number;
  shadowWait: number;
}

/** What each vessel gives: for every point, at 10 and at 25. Same order as VESSELS in the lore. */
export const VESSEL_TEXT: { each: string; ten: string; full: string }[] = [
  { each: '+2% health', ten: 'Every kill restores 3% of your health', full: 'Once between rests, you survive a fatal blow' },
  { each: '+1.5% sword damage', ten: 'The fourth and fifth cut deal 25% more damage', full: 'Kneeling enemies take 30% more damage' },
  { each: '+2% technique damage', ten: 'Techniques cost 25% less qi', full: 'Two smaller crescents fly beside the first' },
  { each: '0.6% less damage taken', ten: 'You have more time to deflect', full: 'Deflecting also wounds the attacker' },
  { each: '+3% qi', ten: 'Your cuts restore 50% more qi', full: 'Your qi recovers three times as fast' },
  { each: '+2% balance damage', ten: 'Enemies stay on their knees 35% longer', full: 'When an enemy falls to its knees, up to three enemies nearby fall too' },
  { each: '+3% sword intent', ten: 'You start with a third of your sword intent after resting', full: 'Your great art uses up only two thirds of your sword intent' },
  { each: '+3% Ink Shadow damage', ten: 'You have more time to trigger Ink Shadow', full: 'Ink Shadow recovers twice as fast' },
];

/** The circuit 周天: the knot at 25 works only in vessels that lie on it. The tiers, counted from 0, that open its places. */
export const CIRCUIT = [2, 5, 13];
export const circuitPlaces = (rank: number) => CIRCUIT.filter((t) => rank >= t * PER_TIER).length;

/** Keeps full vessels only, as many as there are places. Without a choice, the first full ones. */
export function soundCircuit(c: unknown, v: Vessels, rank: number): number[] {
  const full = v.flatMap((n, i) => (n >= VESSEL_MAX ? [i] : []));
  return full.filter((i) => !Array.isArray(c) || c.includes(i)).slice(0, circuitPlaces(rank));
}

export function bonus(v: Vessels, circuit: number[] = []): Bonus {
  const at = (i: number, n: number) => (v[i] ?? 0) >= n && (n < VESSEL_MAX || circuit.includes(i));
  const n = (i: number) => v[i] ?? 0;
  return {
    hp: 1 + 0.02 * n(0), mend: at(0, 10) ? 0.03 : 0, cling: at(0, 25),
    blade: 1 + 0.015 * n(1), finisher: at(1, 10) ? 1.25 : 1, kneeling: at(1, 25) ? 1.3 : 1,
    art: 1 + 0.02 * n(2), cost: at(2, 10) ? 0.75 : 1, crescents: at(2, 25) ? 3 : 1,
    hurt: 1 - 0.006 * n(3), deflect: at(3, 10) ? 0.05 : 0, riposte: at(3, 25) ? 30 : 0,
    qi: 1 + 0.03 * n(4), sip: at(4, 10) ? 1.5 : 1, breath: at(4, 25) ? 3 : 1,
    insight: 1, poise: 1 + 0.02 * n(5), kneel: at(5, 10) ? 1.35 : 1, topple: at(5, 25),
    intent: 1 + 0.03 * n(6), ready: at(6, 10) ? 1 / 3 : 0, keep: at(6, 25) ? 1 / 3 : 0,
    flash: 1 + 0.03 * n(7), shadow: at(7, 10) ? 0.06 : 0, shadowWait: at(7, 25) ? 0.5 : 1,
  };
}

/** What starts at nothing and is added up. All other numbers are factors. */
const ADDED: (keyof Bonus)[] = ['mend', 'deflect', 'riposte', 'shadow', 'keep', 'ready'];

/** All gifts together may make this much of a difference to any one factor, and insight a little more. */
export const GIFT_LIMIT = { factor: 1.6, insight: 2 };

/** Lays gifts from other sources over what the vessels give. Gifts add up among themselves, so ten small ones stay small. */
export function combine(first: Bonus, ...more: Partial<Bonus>[]): Bonus {
  const sum: Partial<Record<keyof Bonus, number>> = {};
  const out = { ...first } as Record<keyof Bonus, number | boolean>;
  for (const gift of more) for (const [k, v] of Object.entries(gift) as [keyof Bonus, number | boolean][]) {
    const had = out[k];
    out[k] = typeof v === 'boolean' ? had || v : ADDED.includes(k) ? (had as number) + v : had;
    if (typeof v === 'number' && !ADDED.includes(k)) sum[k] = (sum[k] ?? 0) + v - 1;
  }
  for (const [k, more] of Object.entries(sum) as [keyof Bonus, number][]) {
    const most = k === 'insight' ? GIFT_LIMIT.insight : GIFT_LIMIT.factor;
    out[k] = (first[k] as number) * Math.min(most, Math.max(1 / most, 1 + more));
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
