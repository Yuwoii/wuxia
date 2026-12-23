import type { EnemyKind } from './level';

/** Ways to paint a beaten region anew (改畫). Each changes one rule of the fight. The boss is spared from those marked so. */
export type TwistId = 'splash' | 'seals' | 'breath' | 'night' | 'guests' | 'outline' | 'thunder' | 'edgeless';

export interface Twist {
  id: TwistId;
  han: string;
  name: string;
  rule: string;
  /** The tier, counted from 0, that teaches it. */
  tier: number;
  /** How much more its foes teach, for being harder. */
  teach: number;
}

export const TWISTS: Twist[] = [
  { id: 'splash', han: '潑墨', name: 'Splitting Ink', rule: 'Every enemy you kill splits into two small ink droplets that attack you', tier: 2, teach: 1 },
  { id: 'guests', han: '客串', name: 'Uninvited Guests', rule: 'Enemies from other regions take the place of the usual ones', tier: 3, teach: 1.05 },
  { id: 'seals', han: '落印', name: 'Burning Ground', rule: 'The ground where an enemy dies bursts into flame twice. Step away from it', tier: 4, teach: 1.05 },
  { id: 'night', han: '夜行', name: 'Night Raid', rule: 'Enemies see less than half as far. Strike one that has not noticed you for 4 times the damage', tier: 5, teach: 1 },
  { id: 'breath', han: '一氣呵成', name: 'Single Breath', rule: 'You cannot eat herbs and your qi does not recover. Every kill restores health and qi', tier: 6, teach: 1.2 },
  { id: 'outline', han: '白描', name: 'Phantom Bodies', rule: 'You can only hurt enemies while they attack or stagger', tier: 7, teach: 1.25 },
  { id: 'thunder', han: '天雷', name: 'Heavenly Thunder', rule: 'Lightning strikes every 4 seconds during a fight. It hits enemies too', tier: 8, teach: 1.15 },
  { id: 'edgeless', han: '無鋒', name: 'Blunt Blades', rule: 'Your cuts deal very little damage, but break balance twice as fast. Kill enemies while they kneel', tier: 9, teach: 1.2 },
];
export const twistOf = (id: TwistId | null) => TWISTS.find((t) => t.id === id) ?? null;

/** Insight for a painting that is not one of the last few. */
export const FRESH = { bonus: 1.25, kept: 3 };

/** Who comes instead, of about the same weight. */
export const GUESTS: Partial<Record<EnemyKind, EnemyKind>> = {
  bandit: 'draft', archer: 'husk', wolf: 'moth', guardian: 'sealer', moth: 'wolf', husk: 'archer', snuffer: 'guardian', draft: 'bandit', blot: 'snuffer', sealer: 'guardian',
};

/** The realm in which each kind was meant to be met. Repainted, it is brought up to the player's. */
export const NATIVE: Partial<Record<EnemyKind, number>> = {
  bandit: 0, archer: 0, wolf: 1, guardian: 1, wraith: 2, shade: 3, abbot: 3, snuffer: 3, moth: 4, husk: 4, lastlamp: 5, draft: 5, blot: 6, droplet: 6, sealer: 6, copyist: 7,
};

export const THUNDER = { every: 4, damage: 45, poise: 60 };
export const EDGELESS = { share: 0.15, poise: 2.2 };
export const BREATH = { qi: 25, hp: 0.1 };
export const NIGHT = { sight: 0.4, damage: 4 };
