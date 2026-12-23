/**
 * How a beast levels: marks and the coat. What it turns into stands in forms.ts and snake.ts. Knows nothing of the world, the screen or an engine.
 * docs/BEASTS.md says why. tools/beasts.ts plays it through.
 */
export const MARKS = ['fang', 'hide', 'shadow', 'breath', 'roam'] as const;
export type Mark = (typeof MARKS)[number];

export const MARK_TEXT: Record<Mark, { han: string; title: string; earned: string; each: string; closed: string }> = {
  fang: { han: '牙', title: 'Fang', earned: 'Blows that land, and foes brought to their knees', each: '+0.8% damage, but not on techniques', closed: 'Foes stay on their knees a third longer' },
  hide: { han: '皮', title: 'Hide', earned: 'Blows thrown back, blocked, or taken while you keep your hold', each: '-0.7% damage taken', closed: 'Once between rests, a fatal blow leaves you standing' },
  shadow: { han: '影', title: 'Shadow', earned: 'Dodges that avoid a blow, and foes struck before they saw you', each: '+0.9% damage for 2 s after an avoided blow', closed: 'A dodge in the last moment is ready again at once' },
  breath: { han: '息', title: 'Breath', earned: 'Techniques, and whatever is spat, sung, burned or poisoned', each: '+1% technique damage', closed: 'Techniques cost a quarter less' },
  roam: { han: '遊', title: 'Roam', earned: 'New ground, heights, water, inscriptions, and foes beaten far from the last one', each: '+1.4% breath regained', closed: 'A kill gives back 3% of your health' },
};

export const COAT = {
  /** The last marks that still show on the hide. Older ones have sunk in. */
  size: 50,
  /** So many of one kind in the coat close its pattern. */
  closes: 20,
  /** What every sunken mark gives, whatever its kind, and how many of them count. */
  sunk: { hp: 0.005, blow: 0.0028, most: 150 },
  /** What each mark in the coat gives, by its kind. */
  each: { fang: 0.008, hide: 0.007, shadow: 0.009, breath: 0.01, roam: 0.014 },
  /** From this tier on every grade paints a mark, not only every level, or a coat would take hours to change. */
  everyGradeFrom: 11,
};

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

export type Tally = Record<Mark, number>;
export const noTally = (): Tally => ({ fang: 0, hide: 0, shadow: 0, breath: 0, roam: 0 });

/** What a level leaves on the hide: the mark of what was done most. A level in which nothing happened takes the kind of the last one. */
export const paint = (tally: Tally, last: Mark = 'fang'): Mark => (MARKS.some((m) => tally[m] > 0) ? MARKS.reduce((a, b) => (tally[b] > tally[a] ? b : a)) : last);

/** What the coat and the sunken marks give. `strike` is for everything but techniques, `art` for techniques. */
export function coat(marks: readonly Mark[]) {
  const n = noTally();
  for (const m of marks.slice(-COAT.size)) n[m]++;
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
