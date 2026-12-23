/**
 * How a beast levels: marks, the coat, and what an evolution asks for. Knows nothing of the world, the screen or an engine.
 * docs/BEASTS.md says why. tools/beasts.ts plays it through.
 */
export const MARKS = ['fang', 'hide', 'shadow', 'breath', 'roam'] as const;
export type Mark = (typeof MARKS)[number];

export const MARK_TEXT: Record<Mark, { han: string; title: string; earned: string; each: string; closed: string }> = {
  fang: { han: '牙', title: 'Fang', earned: 'Blows that land, and foes brought to their knees', each: '+0.6% damage', closed: 'Foes stay on their knees a third longer' },
  hide: { han: '皮', title: 'Hide', earned: 'Blows thrown back, blocked, or taken while you keep your hold', each: '-0.4% damage taken', closed: 'Once between rests, a fatal blow leaves you standing' },
  shadow: { han: '影', title: 'Shadow', earned: 'Dodges that avoid a blow, and foes struck before they saw you', each: '+0.8% damage for 2 s after an avoided blow', closed: 'A dodge in the last moment is ready again at once' },
  breath: { han: '息', title: 'Breath', earned: 'Techniques, and whatever is spat, sung, burned or poisoned', each: '+0.8% technique damage', closed: 'Techniques cost a quarter less' },
  roam: { han: '遊', title: 'Roam', earned: 'New ground, heights, water, inscriptions, and foes beaten far from the last one', each: '+1% breath regained', closed: 'A kill gives back 3% of your health' },
};

export const COAT = {
  /** The last marks that still show on the hide. Older ones have sunk in. */
  size: 50,
  /** So many of one kind in the coat close its pattern. */
  closes: 20,
  /** What every sunken mark gives, whatever its kind. */
  sunk: { hp: 0.004, blow: 0.002 },
};

/** How many of the last marks an evolution into each stage looks at, how many of its kind it asks for, and the tier whose gate opens it. */
export const STAGES = [
  { stage: 1, tier: 1, window: 0, asks: 0, even: 0 },
  { stage: 2, tier: 2, window: 10, asks: 3, even: 1 },
  { stage: 3, tier: 5, window: 30, asks: 8, even: 3 },
  { stage: 4, tier: 10, window: 50, asks: 13, even: 5 },
  { stage: 5, tier: 15, window: 50, asks: 13, even: 5 },
] as const;

/** A form that is aimed for gets its mark from any level in which at least this share was played its way. */
export const AIM = 0.1;

export type Tally = Record<Mark, number>;
export const noTally = (): Tally => ({ fang: 0, hide: 0, shadow: 0, breath: 0, roam: 0 });

/** What a form asks of the marks: many of one kind, some of every kind, or nothing. */
export type Ask = Mark | 'even' | null;

/** The mark that a level leaves, from how it was played and what is being aimed for. `held` are the marks in the window of the next stage. */
export function markOf(tally: Tally, aim: Ask = null, held: Tally = noTally()): Mark {
  const all = MARKS.reduce((n, m) => n + tally[m], 0);
  const most = MARKS.reduce((a, b) => (tally[b] > tally[a] ? b : a));
  if (!all || !aim) return most;
  const enough = MARKS.filter((m) => tally[m] / all >= AIM);
  if (aim === 'even') return enough.reduce((a, b) => (held[b] < held[a] ? b : a), enough[0] ?? most);
  return enough.includes(aim) ? aim : most;
}

export const countMarks = (marks: readonly Mark[], window: number) => {
  const n = noTally();
  if (window > 0) for (const m of marks.slice(-window)) n[m]++;
  return n;
};

export function marksFit(marks: readonly Mark[], ask: Ask, stage: number) {
  const s = STAGES[stage - 1];
  if (!ask) return true;
  const n = countMarks(marks, s.window);
  return ask === 'even' ? MARKS.every((m) => n[m] >= s.even) : n[ask] >= s.asks;
}

/** How far the marks still are from what is asked, as a number of levels. */
export function missing(marks: readonly Mark[], ask: Ask, stage: number) {
  const s = STAGES[stage - 1];
  const n = countMarks(marks, s.window);
  return !ask ? 0 : ask === 'even' ? MARKS.reduce((sum, m) => sum + Math.max(0, s.even - n[m]), 0) : Math.max(0, s.asks - n[ask]);
}

/** Which of these forms the marks allow. If none, the nearest one lets it pass, so that nobody stands at a gate with nothing to become. */
export function openTo<F extends { marks: Ask }>(kids: readonly F[], marks: readonly Mark[], stage: number): F[] {
  const fits = kids.filter((k) => marksFit(marks, k.marks, stage));
  if (fits.length || !kids.length) return fits;
  const least = Math.min(...kids.map((k) => missing(marks, k.marks, stage)));
  return kids.filter((k) => missing(marks, k.marks, stage) === least).slice(0, 1);
}

/** What the coat and the sunken marks give. */
export function coat(marks: readonly Mark[]) {
  const n = countMarks(marks, COAT.size);
  const sunk = Math.max(0, marks.length - COAT.size);
  return {
    hp: 1 + COAT.sunk.hp * sunk,
    blow: (1 + COAT.sunk.blow * sunk) * (1 + 0.006 * n.fang),
    hurt: 1 - 0.004 * n.hide,
    afterDodge: 1 + 0.008 * n.shadow,
    art: 1 + 0.008 * n.breath,
    qi: 1 + 0.01 * n.roam,
    closed: MARKS.filter((m) => n[m] >= COAT.closes),
  };
}
