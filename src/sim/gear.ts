import type { Bonus } from './meridians';
import { place } from './cultivation';
import { GLOW } from './tuning';
import type { GameEvent, Player } from './types';

/**
 * Swords and robes. Each has one trait and is earned once, by a deed that stands in the list from the start: no drops, no doubles, no chance.
 * They have no strength of their own, since everything follows the player's rank, so an early favourite never grows old.
 * How they look is described in docs/CLIMB.md and is up to whoever draws them.
 */
export type SwordId = 'pole' | 'broad' | 'heron' | 'blunt' | 'broken';
export type RobeId = 'jacket' | 'sleeves' | 'undyed';

/** What the player has done so far towards the deeds. Nothing of it is saved: a deed is done in one go. */
export interface Tally {
  /** Strong foes brought to their knees since the last rest. */
  knees: number;
  /** The same boss brought to its knees in one fight. */
  bossKnees: number;
  /** Walls, heads and stems since the feet were last on the ground. */
  high: number;
  /** Blows thrown back since the last one that hurt. */
  thrown: number;
  /** Techniques used in this fight, one bit for each. */
  arts: number;
  /** A herb was eaten in this boss fight. */
  herb: boolean;
}
export const noTally = (): Tally => ({ knees: 0, bossKnees: 0, high: 0, thrown: 0, arts: 0, herb: false });

interface Piece<Id> {
  id: Id;
  han: string;
  name: string;
  trait: string;
  deed: string;
  /** Factors and seconds that go through the same limits as every other gift. */
  gives?: Partial<Bonus>;
  done: (t: Tally, e: GameEvent) => boolean;
}

export interface Sword extends Piece<SwordId> {
  /** How long a cut takes, how far it reaches, and how hard it lands from the ground and from the air. */
  time?: number;
  range?: number;
  ground?: number;
  air?: number;
}

export const SWORDS: Sword[] = [
  { id: 'pole', han: '挑刀', name: 'Porter\'s Blade', trait: 'Enemies stay on their knees 20% longer', deed: 'Yours from the start', gives: { kneel: 1.2 }, done: () => true },
  { id: 'broad', han: '闊山', name: 'Broad Mountain Sword', trait: 'Your cuts are 18% slower, but deal 20% more damage and break balance 20% faster', deed: 'Bring 5 strong enemies to their knees without resting', time: 1.18, gives: { blade: 1.2, poise: 1.2 }, done: (t) => t.knees >= 5 },
  { id: 'heron', han: '白鷺', name: 'White Heron Sword', trait: 'Cuts from the air deal 35% more damage, cuts from the ground 8% less', deed: 'Leap from 8 walls, heads or bamboo stems without touching the ground', ground: 0.92, air: 1.35, done: (t) => t.high >= 8 },
  { id: 'blunt', han: '無鋒', name: 'Edgeless Sword', trait: 'Your cuts deal 25% less damage, but break balance 55% faster', deed: 'Bring the same boss to its knees 4 times in one fight', gives: { blade: 0.75, poise: 1.55 }, done: (t) => t.bossKnees >= 4 },
  { id: 'broken', han: '斷劍', name: 'Broken Sword', trait: 'Your reach is 18% shorter. You have more time to deflect, and each deflection wounds the attacker', deed: 'Deflect 7 attacks in a row without being hurt', range: 0.82, gives: { deflect: 0.04, riposte: 18 }, done: (t) => t.thrown >= 7 },
];

export const ROBES: Piece<RobeId>[] = [
  { id: 'jacket', han: '短褐', name: 'Porter\'s Jacket', trait: 'Being hit does not stop you from eating a herb', deed: 'Yours from the start', done: () => true },
  { id: 'sleeves', han: '長袖', name: 'Flowing Sleeve Robe', trait: 'You can dodge as soon as a technique is released', deed: 'Use all 3 techniques in one fight', done: (t) => t.arts === 7 },
  { id: 'undyed', han: '素衣', name: 'Plain White Robe', trait: 'Blocking uses up sword intent first, and qi only when that runs out', deed: 'Defeat a boss without eating a herb', done: (t, e) => e.type === 'bossDown' && !t.herb },
];

/** The tiers, counted from 0, from which there is a choice. What was earned before that is kept. */
export const GEAR = { swords: 4, robes: 8, intent: 0.5 };
export const swordsOpen = (rank: number) => place(rank).tier >= GEAR.swords;
export const robesOpen = (rank: number) => place(rank).tier >= GEAR.robes;

/** What is in the hand and on the back. Before there is a choice, these are plain things without a trait. */
export const swordOf = (p: Player) => (swordsOpen(p.rank) ? SWORDS.find((s) => s.id === p.sword) : undefined);
export const wears = (p: Player, id: RobeId) => robesOpen(p.rank) && p.robe === id;
export const gearGifts = (p: Player): Partial<Bonus> => swordOf(p)?.gives ?? {};

/** How hard a cut lands with this sword, from where the player is. */
export const swing = (p: Player) => {
  const s = swordOf(p);
  return (p.grounded && p.state !== 'land' ? s?.ground : s?.air) ?? 1;
};

const PIECES = [...SWORDS, ...ROBES];
export type GearId = SwordId | RobeId;
const FIRST: GearId[] = ['pole', 'jacket'];
export const soundEarned = (v: unknown): GearId[] => PIECES.filter((g) => FIRST.includes(g.id) || (Array.isArray(v) && v.includes(g.id))).map((g) => g.id);
export const soundSword = (v: unknown, earned: GearId[]): SwordId => SWORDS.find((s) => s.id === v && earned.includes(s.id))?.id ?? 'pole';
export const soundRobe = (v: unknown, earned: GearId[]): RobeId => ROBES.find((r) => r.id === v && earned.includes(r.id))?.id ?? 'jacket';
export const pieceOf = (id: GearId) => PIECES.find((g) => g.id === id)!;

/** Counts one thing that happened, and names whatever it earned. `foe` is the one it happened to. */
export function count(p: Player, e: GameEvent, foe: { kind: string; boss: boolean } | null): GearId[] {
  const t = p.tally;
  switch (e.type) {
    case 'rest': case 'respawn': p.tally = noTally(); return [];
    case 'bossStart': t.bossKnees = 0; t.herb = false; return [];
    case 'stagger':
      if (foe?.boss) t.bossKnees++;
      if (foe && (foe.boss || (GLOW.strong as string[]).includes(foe.kind))) t.knees++;
      break;
    case 'wall': case 'tread': case 'stem': t.high++; break;
    case 'deflect': t.thrown++; break;
    case 'hurt': t.thrown = 0; return [];
    case 'cast': t.arts |= 1 << (e.technique - 1); break;
    case 'heal': t.herb = true; return [];
    case 'bossDown': break;
    default: return [];
  }
  const won = PIECES.filter((g) => !p.earned.includes(g.id) && g.done(t, e)).map((g) => g.id);
  p.earned.push(...won);
  return won;
}
