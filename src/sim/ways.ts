import { PER_TIER } from './cultivation';

/** Ways (道): at some tiers the player settles how one move is used. One of three, and free to change outside a fight. */
export type WayId = 'held' | 'chain' | 'tide' | 'burst' | 'broken' | 'decoy' | 'back' | 'stay' | 'broad' | 'blade' | 'walk' | 'mountain';

export interface Way {
  /** The tier that opens it, counted from 0. */
  tier: number;
  han: string;
  move: string;
  options: { id: WayId; han: string; name: string; rule: string }[];
}

export const WAYS: Way[] = [
  { tier: 1, han: '五連', move: 'Five Linked Strokes', options: [
    { id: 'held', han: '蓄勢', name: 'Gathered Force', rule: 'Hold Strike on the fifth cut to gather force. After 0.8 seconds it deals 50% more damage' },
    { id: 'chain', han: '不斷', name: 'Unbroken Sword', rule: 'Dodging does not break your sword combo. Strike again right after the dodge to continue it' },
    { id: 'tide', han: '引潮', name: 'Tide Pull', rule: 'Your third cut pulls every enemy within 8 metres in front of you towards your blade' },
  ] },
  { tier: 3, han: '墨影', move: 'Ink Shadow', options: [
    { id: 'burst', han: '墨爆', name: 'Ink Burst', rule: 'When the slow time ends, the shadow you left behind explodes and damages enemies within 3.5 metres' },
    { id: 'broken', han: '奪勢', name: 'Stolen Momentum', rule: 'Time does not slow. Instead, the enemy who missed you loses most of his balance' },
    { id: 'decoy', han: '留影', name: 'Shadow Decoy', rule: 'Ordinary enemies within 12 metres attack your shadow for 2 seconds. Bosses and masters are not fooled' },
  ] },
  { tier: 5, han: '殘月', move: 'Crescent', options: [
    { id: 'back', han: '回月', name: 'Returning Moon', rule: 'The crescent flies back to you and cuts a second time for half damage' },
    { id: 'stay', han: '駐月', name: 'Still Moon', rule: 'The crescent stops at the first enemy it hits and keeps cutting there for 3 seconds' },
    { id: 'broad', han: '滿月', name: 'Full Moon', rule: 'The crescent flies slower and is much wider. It passes through walls and destroys arrows' },
  ] },
  { tier: 7, han: '守', move: 'Guard', options: [
    { id: 'blade', han: '還劍', name: 'Sword Counter', rule: 'Strike within half a second of deflecting, and your combo starts at the third cut' },
    { id: 'walk', han: '行守', name: 'Walking Guard', rule: 'You can guard while walking and in the air. The time to deflect is slightly shorter' },
    { id: 'mountain', han: '如山', name: 'Mountain Guard', rule: 'You can block heavy attacks. Deflect one, and the attacker falls to his knees. This works once every 10 seconds' },
  ] },
];

export const wayOpen = (i: number, rank: number) => rank >= WAYS[i].tier * PER_TIER;

export const WAY = {
  held: { at: 0.265, most: 0.8, damage: 0.5, poise: 40 },
  chain: 0.8,
  tide: { reach: 8, pull: 13, heavy: 3 },
  burst: { size: 3.5, damage: 20, poise: 40 },
  broken: 60,
  decoy: { time: 2, reach: 12 },
  back: { life: 0.9, share: 0.5 },
  stay: { life: 3, every: 0.5, damage: 5, poise: 6 },
  broad: { speed: 14, radius: 2.6, life: 1.5, time: 0.62 },
  blade: 0.5,
  walk: { speed: 0.8, window: 0.04 },
  mountain: { leak: 0.5, cost: 1.4, wait: 10 },
};

/** What a save says about ways, made safe: -1 where nothing is chosen. */
export const soundWays = (v: unknown, rank: number) => WAYS.map((w, i) => {
  const n = Array.isArray(v) ? v[i] : -1;
  return wayOpen(i, rank) && Number.isInteger(n) && n >= 0 && n < w.options.length ? (n as number) : -1;
});
