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
    { id: 'held', han: '蓄勢', name: 'Held Breath', rule: 'Hold Strike on the fifth stroke: the longer, the harder it lands' },
    { id: 'chain', han: '不斷', name: 'Unbroken', rule: 'A dodge no longer breaks the chain. Go on where you left off' },
    { id: 'tide', han: '引潮', name: 'Drawing Tide', rule: 'The third stroke draws in everyone before you, for the two that follow' },
  ] },
  { tier: 3, han: '墨影', move: 'Ink Shadow', options: [
    { id: 'burst', han: '墨爆', name: 'Bursting Ink', rule: 'The place you left bursts when time runs on' },
    { id: 'broken', han: '奪勢', name: 'Stolen Rhythm', rule: 'Time does not slow. Whoever missed you nearly falls to their knees' },
    { id: 'decoy', han: '留影', name: 'Left Behind', rule: 'Common foes go on fighting your shadow for two seconds' },
  ] },
  { tier: 5, han: '殘月', move: 'Crescent', options: [
    { id: 'back', han: '回月', name: 'Returning Moon', rule: 'It turns at the end of its way and cuts again, half as hard' },
    { id: 'stay', han: '駐月', name: 'Resting Moon', rule: 'It stops at the first foe and goes on cutting there' },
    { id: 'broad', han: '滿月', name: 'Full Moon', rule: 'Slow and wide. It passes through walls and wipes out missiles' },
  ] },
  { tier: 7, han: '守', move: 'Guard', options: [
    { id: 'blade', han: '還劍', name: 'Returned Blade', rule: 'Strike right after throwing back a blow to begin at the third stroke' },
    { id: 'walk', han: '行守', name: 'Walking Guard', rule: 'Guard at a walk and in the air, with a little less time to throw blows back' },
    { id: 'mountain', han: '如山', name: 'Like a Mountain', rule: 'Heavy blows can be blocked. Throw one back and its owner kneels' },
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
