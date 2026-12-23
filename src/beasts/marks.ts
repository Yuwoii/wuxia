/**
 * How a beast levels: marks and the coat. What it turns into stands in forms.ts and snake.ts. Knows nothing of the world, the screen or an engine.
 * docs/BEASTS.md says why. tools/beasts.ts plays it through.
 */
export const MARKS = ['fang', 'hide', 'shadow', 'breath', 'roam'] as const;
export type Mark = (typeof MARKS)[number];

export const MARK_TEXT: Record<Mark, { han: string; title: string; earned: string; each: string; closed: string }> = {
  fang: { han: '牙', title: 'Fang', earned: 'Land strikes and make enemies kneel', each: '+0.8% damage, but not for skills', closed: 'Enemies kneel a third longer' },
  hide: { han: '皮', title: 'Hide', earned: 'Deflect and block, or take a blow without letting go of an enemy', each: '-0.7% damage taken', closed: 'Once between rests, you survive a fatal blow' },
  shadow: { han: '影', title: 'Shadow', earned: 'Dodge blows and strike enemies who have not seen you', each: '+0.9% damage for 2 seconds after you dodge a blow', closed: 'After a last-moment dodge you can dodge again at once' },
  breath: { han: '氣', title: 'Qi', earned: 'Use skills, venom, fire and song', each: '+1% skill damage', closed: 'Skills cost a quarter less qi' },
  roam: { han: '遊', title: 'Roam', earned: 'Find new ground, heights, waters and inscriptions, and hunt far from your last fight', each: '+1.4% qi regained', closed: 'Each kill restores 3% of your health' },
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
  { id: 'hit', mark: 'fang', counts: 1, what: 'A strike lands. Several enemies hit by one strike count once' },
  { id: 'floor', mark: 'fang', counts: 5, what: 'An enemy kneels' },
  { id: 'thrown', mark: 'hide', counts: 6, what: 'You deflect a blow' },
  { id: 'held', mark: 'hide', counts: 4, what: 'You block a blow, or take it without letting go' },
  { id: 'avoided', mark: 'shadow', counts: 4, what: 'You dodge a blow that would have hit' },
  { id: 'unseen', mark: 'shadow', counts: 6, what: 'You strike an enemy who has not seen you' },
  { id: 'technique', mark: 'breath', counts: 5, what: 'A skill hits' },
  { id: 'lingers', mark: 'breath', counts: 2, what: 'Venom, fire or song hurts an enemy, once for each use' },
  { id: 'faraway', mark: 'roam', counts: 12, what: 'The first enemy of a group falls more than 40 metres from the last group' },
  { id: 'found', mark: 'roam', counts: 25, what: 'You find new ground, an inscription, a height or a crossing. Each counts once in a region, and again each time the region is repainted' },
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
