/** The furnace: how hot it burns, and what comes out. The fire is fed by hand. */

export type PillKind = 'barrier' | 'bone' | 'heart';
/** 0 is slag, 3 is perfect. */
export type Grade = 0 | 1 | 2 | 3;

export const RECIPES: Record<PillKind, { herbs: number; silver: number }> = {
  barrier: { herbs: 3, silver: 8 },
  bone: { herbs: 3, silver: 4 },
  heart: { herbs: 2, silver: 6 },
};
export const PILLS = Object.keys(RECIPES) as PillKind[];

export const BREW = {
  time: 18,
  /** Seconds at the start that are not judged, to get the fire going. */
  grace: 3,
  /** Half the width of the good heat. */
  band: 0.13,
  up: 1.5, down: 1.15, drag: 2.2,
  /** Share of the time in the good heat that each grade asks for. */
  grades: [0.35, 0.62, 0.88],
};
/** By grade: how much a pill does, and the poison it leaves. */
export const STRENGTH = [0, 0.6, 1, 1.5];
export const POISON = [0, 16, 7, 0];

export interface Brew {
  pill: PillKind;
  t: number;
  heat: number;
  speed: number;
  /** Middle of the good heat. */
  want: number;
  good: number;
  /** Turns the way the good heat wanders, so no two are the same. */
  turn: number;
}

export const startBrew = (pill: PillKind, turn: number): Brew => ({ pill, t: 0, heat: 0.1, speed: 0, want: 0.45, good: 0, turn });

export const inBand = (b: Brew) => Math.abs(b.heat - b.want) < BREW.band;

/** Civil fire first, martial fire later: the good heat wanders faster as the pill sets. */
export function stepBrew(b: Brew, fed: boolean, dt: number): Grade | null {
  b.t += dt;
  const k = b.t / BREW.time;
  b.want = 0.5 + 0.22 * Math.sin(b.turn + b.t * (0.45 + k * 0.35)) + 0.08 * Math.sin(b.turn * 3 + b.t * 1.3);
  b.speed += ((fed ? BREW.up : -BREW.down) - b.speed * BREW.drag) * dt;
  b.heat += b.speed * dt;
  if (b.heat < 0 || b.heat > 1) {
    b.heat = b.heat < 0 ? 0 : 1;
    b.speed = 0;
  }
  if (b.t > BREW.grace && inBand(b)) b.good += dt;
  if (b.t < BREW.time) return null;
  const share = b.good / (BREW.time - BREW.grace);
  return BREW.grades.filter((g) => share >= g).length as Grade;
}
