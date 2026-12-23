import type { EnemyKind, Region } from './level';

export type SectId = 'yong' | 'sleeves' | 'borrowed' | 'beggars';
export type Way = 'right' | 'crooked' | 'dark';

/** What multiplies what. 1 changes nothing. */
export interface Mods {
  hp: number;
  qi: number;
  power: number;
  essence: number;
  karma: number;
  envy: number;
  silver: number;
}

export interface TrialRule {
  /** Win: beat them all. Return: throw back this many blows. Endure: be hit this often and never strike. */
  rule: 'win' | 'return' | 'endure';
  need: number;
  seconds: number;
  foes: EnemyKind[];
  /** Where it is held, or wherever the asker stands. */
  at?: { x: number; z: number };
}

export interface Sect {
  id: SectId;
  region: Region['id'];
  /** The npc who lets people in. */
  npc: string;
  way?: Way;
  mods: Partial<Mods>;
  trial: TrialRule;
  bribe: number;
  /** Will not have anyone with more karma than this, or with less. */
  most?: number;
  least?: number;
  /** Most herbs a member can carry. */
  herbs?: number;
  /** Kills of the kneeling that end a membership. */
  mercy?: number;
}

export const SECTS: Record<SectId, Sect> = {
  yong: { id: 'yong', region: 'valley', npc: 'elder', way: 'right', mods: { qi: 1.15, karma: 0.75 }, trial: { rule: 'return', need: 3, seconds: 75, foes: ['guardian'], at: { x: 64, z: 134 } }, bribe: 30, most: 60, mercy: 2 },
  sleeves: { id: 'sleeves', region: 'valley', npc: 'sleeve', way: 'crooked', mods: { silver: 2, envy: 0.75, essence: 0.9 }, trial: { rule: 'win', need: 3, seconds: 60, foes: ['bandit', 'bandit', 'bandit'] }, bribe: 20 },
  borrowed: { id: 'borrowed', region: 'valley', npc: 'borrower', way: 'dark', mods: { essence: 1.3, power: 1.1, karma: 2 }, trial: { rule: 'win', need: 4, seconds: 50, foes: ['wolf', 'wolf', 'wolf', 'wolf'] }, bribe: 40, least: 5 },
  // Only disadvantages, as phish wants it. A test keeps it that way.
  beggars: { id: 'beggars', region: 'valley', npc: 'beggar', mods: { hp: 0.9, qi: 0.9, power: 0.9, essence: 0.9, silver: 0 }, trial: { rule: 'endure', need: 3, seconds: 60, foes: ['bandit'] }, bribe: 0, herbs: 3 },
};
export const SECT_OF_NPC = Object.fromEntries(Object.values(SECTS).map((s) => [s.npc, s])) as Record<string, Sect | undefined>;
