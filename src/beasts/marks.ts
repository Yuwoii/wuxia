/**
 * How a beast levels: marks, the coat, and what an evolution asks for. Knows nothing of the world, the screen or an engine.
 * docs/BEASTS.md says why. tools/beasts.ts plays it through.
 */
export const MARKS = ['fang', 'hide', 'shadow', 'breath', 'roam'] as const;
export type Mark = (typeof MARKS)[number];

export const MARK_TEXT: Record<Mark, { han: string; title: string; earned: string; each: string; closed: string }> = {
  fang: { han: '牙', title: 'Fang', earned: 'Blows that land, and foes brought to their knees', each: '+1.1% damage, but not on techniques', closed: 'Foes stay on their knees a third longer' },
  hide: { han: '皮', title: 'Hide', earned: 'Blows thrown back, blocked, or taken while you keep your hold', each: '-1% damage taken', closed: 'Once between rests, a fatal blow leaves you standing' },
  shadow: { han: '影', title: 'Shadow', earned: 'Dodges that avoid a blow, and foes struck before they saw you', each: '+1.2% damage for 2 s after an avoided blow', closed: 'A dodge in the last moment is ready again at once' },
  breath: { han: '息', title: 'Breath', earned: 'Techniques, and whatever is spat, sung, burned or poisoned', each: '+1.4% technique damage', closed: 'Techniques cost a quarter less' },
  roam: { han: '遊', title: 'Roam', earned: 'New ground, heights, water, inscriptions, and foes beaten far from the last one', each: '+2% breath regained', closed: 'A kill gives back 3% of your health' },
};

export const COAT = {
  /** The last marks that still show on the hide. Older ones have sunk in. */
  size: 50,
  /** So many of one kind in the coat close its pattern. */
  closes: 20,
  /** What every sunken mark gives, whatever its kind, and how many of them count. */
  sunk: { hp: 0.005, blow: 0.0028, most: 150 },
  /** What each mark in the coat gives, by its kind. */
  each: { fang: 0.011, hide: 0.01, shadow: 0.012, breath: 0.014, roam: 0.02 },
  /** From this tier on every grade paints a mark, not only every level, or a coat would take hours to change. */
  everyGradeFrom: 11,
};

/** How many of the last marks an evolution into each stage looks at, how many of its kind it asks for, and the tier whose gate opens it. */
export const STAGES = [
  { stage: 1, tier: 1, window: 0, asks: 0, even: 0 },
  { stage: 2, tier: 2, window: 10, asks: 3, even: 1 },
  { stage: 3, tier: 5, window: 30, asks: 8, even: 2 },
  { stage: 4, tier: 10, window: 50, asks: 13, even: 4 },
  { stage: 5, tier: 15, window: 50, asks: 13, even: 4 },
] as const;

/**
 * What one deed counts for, so that kinds can be compared at all. Guesses: they are right when an ordinary player ends a level with about a fifth of each kind,
 * and only logs of real fights can say so.
 */
export const EVENTS: { id: string; mark: (typeof MARKS)[number]; counts: number; what: string }[] = [
  { id: 'hit', mark: 'fang', counts: 1, what: 'A plain blow lands. Several foes in one blow count once' },
  { id: 'floor', mark: 'fang', counts: 5, what: 'A foe loses its balance' },
  { id: 'thrown', mark: 'hide', counts: 6, what: 'A blow is thrown back' },
  { id: 'held', mark: 'hide', counts: 4, what: 'A blow is blocked, or taken without letting go' },
  { id: 'avoided', mark: 'shadow', counts: 4, what: 'A dodge avoids a blow that would have hit' },
  { id: 'unseen', mark: 'shadow', counts: 6, what: 'A foe is struck that did not see you' },
  { id: 'technique', mark: 'breath', counts: 5, what: 'A technique hits' },
  { id: 'lingers', mark: 'breath', counts: 2, what: 'Venom, fire or song hurts a foe, once each time it is laid on' },
  { id: 'faraway', mark: 'roam', counts: 12, what: 'The first foe of a band falls more than 40 m from where the last band fell' },
  { id: 'found', mark: 'roam', counts: 25, what: 'New ground, an inscription, a height or a crossing, each once in a region and again in each repainting' },
];

/** A pinned form gets its dot from any level in which at least this share was played its way. */
export const AIM = 0.15;

/** What a level leaves: the mark of what was done most, which is seen on the hide, and beside it perhaps a dot, which only the pinned form counts. */
export interface Painted {
  mark: Mark;
  dot?: Mark;
}

export type Tally = Record<Mark, number>;
export const noTally = (): Tally => ({ fang: 0, hide: 0, shadow: 0, breath: 0, roam: 0 });

/** What a form asks of the marks: many of one kind, some of every kind, or nothing. */
export type Ask = Mark | 'even' | null;

/** What a level leaves, from how it was played and what is pinned. `held` is the count in the window of the next stage. A level in which nothing happened takes the kind of the last one. */
export function paint(tally: Tally, pinned: Ask = null, held: Tally = noTally(), last: Mark = 'fang'): Painted {
  const all = MARKS.reduce((n, m) => n + tally[m], 0);
  const mark = all ? MARKS.reduce((a, b) => (tally[b] > tally[a] ? b : a)) : last;
  if (!all || !pinned) return { mark };
  // Whoever is after some of everything has five things to do in one level, so half as much of each will do.
  const enough = MARKS.filter((m) => m !== mark && tally[m] / all >= (pinned === 'even' ? AIM / 2 : AIM));
  const dot = pinned === 'even' ? enough.reduce<Mark | undefined>((a, b) => (a === undefined || held[b] < held[a] ? b : a), undefined) : enough.find((m) => m === pinned);
  return dot ? { mark, dot } : { mark };
}

/** How many of the last levels hold each kind, as a mark or as a dot. Without dots it is what the coat counts. */
export const countMarks = (hide: readonly Painted[], window: number, dots = true) => {
  const n = noTally();
  if (window > 0) for (const { mark, dot } of hide.slice(-window)) {
    n[mark]++;
    if (dots && dot) n[dot]++;
  }
  return n;
};

export function marksFit(marks: readonly Painted[], ask: Ask, stage: number) {
  const s = STAGES[stage - 1];
  if (!ask) return true;
  const n = countMarks(marks, s.window);
  return ask === 'even' ? MARKS.every((m) => n[m] >= s.even) : n[ask] >= s.asks;
}

/** How far the marks still are from what is asked, as a number of levels. */
export function missing(marks: readonly Painted[], ask: Ask, stage: number) {
  const s = STAGES[stage - 1];
  const n = countMarks(marks, s.window);
  return !ask ? 0 : ask === 'even' ? MARKS.reduce((sum, m) => sum + Math.max(0, s.even - n[m]), 0) : Math.max(0, s.asks - n[ask]);
}

/** Which of these forms the marks allow. If none, the nearest one lets it pass, so that nobody stands at a gate with nothing to become. */
export function openTo<F extends { marks: Ask }>(kids: readonly F[], marks: readonly Painted[], stage: number): F[] {
  const fits = kids.filter((k) => marksFit(marks, k.marks, stage));
  if (fits.length || !kids.length) return fits;
  const least = Math.min(...kids.map((k) => missing(marks, k.marks, stage)));
  return kids.filter((k) => missing(marks, k.marks, stage) === least).slice(0, 1);
}

/** What the coat and the sunken marks give. `strike` is for everything but techniques, `art` for techniques. */
export function coat(marks: readonly Painted[]) {
  const n = countMarks(marks, COAT.size, false);
  const sunk = Math.min(COAT.sunk.most, Math.max(0, marks.length - COAT.size));
  const { each } = COAT;
  const all = 1 + COAT.sunk.blow * sunk;
  return {
    hp: 1 + COAT.sunk.hp * sunk,
    strike: all * (1 + each.fang * n.fang),
    art: all * (1 + each.breath * n.breath),
    hurt: 1 - each.hide * n.hide,
    afterDodge: 1 + each.shadow * n.shadow,
    breath: 1 + each.roam * n.roam,
    closed: MARKS.filter((m) => n[m] >= COAT.closes),
  };
}
