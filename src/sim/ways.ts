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
    { id: 'held', han: '蓄勢', name: 'Gathered Force', rule: 'Hold on cut 5 for up to 0.8 s. Up to 1.5x its damage and 2x its balance damage' },
    { id: 'chain', han: '不斷', name: 'Unbroken Sword', rule: 'A dodge does not break your combo. Attack within 0.8 s after it to continue' },
    { id: 'tide', han: '引潮', name: 'Tide Pull', rule: 'Cut 3 applies Pull to all enemies within 8 m in front of you. Heavy enemies barely move' },
  ] },
  { tier: 3, han: '墨影', move: 'Ink Shadow', options: [
    { id: 'burst', han: '墨爆', name: 'Ink Burst', rule: 'When the slow time ends, your shadow explodes. 2x damage and 4x balance damage within 3.5 m' },
    { id: 'broken', han: '奪勢', name: 'Stolen Momentum', rule: 'Time does not slow. The attacker takes 6x balance damage' },
    { id: 'decoy', han: '留影', name: 'Shadow Decoy', rule: 'Common enemies within 12 m attack your shadow for 2 s' },
  ] },
  { tier: 5, han: '殘月', move: 'Crescent', options: [
    { id: 'back', han: '回月', name: 'Returning Moon', rule: 'The crescent flies back to you and deals 50% damage' },
    { id: 'stay', han: '駐月', name: 'Still Moon', rule: 'The crescent stops at the first enemy and deals 0.5x damage every 0.5 s for 3 s' },
    { id: 'broad', han: '滿月', name: 'Full Moon', rule: '2x radius and 50% speed. Passes through walls and destroys arrows' },
  ] },
  { tier: 7, han: '守', move: 'Guard', options: [
    { id: 'blade', han: '還劍', name: 'Sword Counter', rule: 'Attack within 0.5 s after you deflect to start your combo at cut 3' },
    { id: 'walk', han: '行守', name: 'Walking Guard', rule: 'Guard while walking at 80% speed and in the air. 0.04 s less time to deflect' },
    { id: 'mountain', han: '如山', name: 'Mountain Guard', rule: 'You can block heavy attacks. Deflect one to make the attacker Kneel, once every 10 s' },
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
