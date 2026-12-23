import type { EnemyKind, Region } from './level';

export type SectId = 'yong' | 'sleeves' | 'borrowed' | 'beggars';
/** The three ways to treat whoever kneels, and what a player who keeps to one of them is called. */
export type Path = 'right' | 'crooked' | 'dark';

export interface TrialRule {
  /** Win: beat them all. Return: throw back this many blows. Endure: be hit this often and never strike. */
  rule: 'win' | 'return' | 'endure';
  need: number;
  seconds: number;
  foes: EnemyKind[];
}

export interface Sect {
  id: SectId;
  region: Region['id'];
  /** Who lets people in. */
  npc: string;
  /** Joining is a deed of this kind. */
  path?: Path;
  trial: TrialRule;
  /** Silver for a place without a trial. */
  bribe: number;
  /** Will not have anyone with more karma than this. */
  most?: number;
  /** Kills of the kneeling that end a membership. */
  mercy?: number;
}

export const SECTS: Record<SectId, Sect> = {
  yong: { id: 'yong', region: 'valley', npc: 'elder', path: 'right', trial: { rule: 'return', need: 3, seconds: 75, foes: ['guardian'] }, bribe: 30, most: 40, mercy: 2 },
  sleeves: { id: 'sleeves', region: 'valley', npc: 'sleeve', path: 'crooked', trial: { rule: 'win', need: 3, seconds: 60, foes: ['bandit', 'bandit', 'bandit'] }, bribe: 20 },
  borrowed: { id: 'borrowed', region: 'valley', npc: 'borrower', path: 'dark', trial: { rule: 'win', need: 4, seconds: 50, foes: ['wolf', 'wolf', 'wolf', 'wolf'] }, bribe: 40 },
  // Only disadvantages, as phish wants it. A test keeps it that way.
  beggars: { id: 'beggars', region: 'valley', npc: 'beggar', trial: { rule: 'endure', need: 3, seconds: 60, foes: ['bandit'] }, bribe: 0 },
};
export const SECT_OF_NPC = Object.fromEntries(Object.values(SECTS).map((s) => [s.npc, s])) as Record<string, Sect | undefined>;
