import { describe, expect, it } from 'vitest';
import { childrenOf, firstOf, FORMS, formOf, STARTERS } from '../src/beasts/forms';
import { NAMED } from '../src/beasts/cost';
import { HUMAN, KNOWN, kitOf } from '../src/beasts/kits';
import { coat, countMarks, EVENTS, type Mark, MARKS, marksFit, noTally, openTo, paint, type Painted, STAGES } from '../src/beasts/marks';
import { BEAST_TIERS, CROSSINGS, GROWTHS, KEPT, OBSTACLES } from '../src/beasts/path';
import { CROSSED, GESTURES, ORDER, OWN, POSES, STEPS, TRAILS } from '../src/beasts/trails';
import { against, measure } from '../tools/beasts';

describe('the forms', () => {
  it('has fifteen for each starter, in five stages, each with a name of its own', () => {
    for (const s of STARTERS) expect([1, 2, 3, 4, 5].map((n) => FORMS.filter((f) => f.starter === s && f.stage === n).length)).toEqual([1, 3, 4, 4, 3]);
    for (const key of ['id', 'title', 'han', 'trait'] as const) expect(new Set(FORMS.map((f) => f[key])).size).toBe(FORMS.length);
  });

  it('leads from every form to at least two others, and never to a dead end', () => {
    for (const f of FORMS) {
      for (const p of f.from) expect([formOf(p).starter, formOf(p).stage]).toEqual([f.starter, f.stage - 1]);
      if (f.stage > 1) expect(f.from.length).toBeGreaterThan(0);
      if (f.stage < 5) expect(childrenOf(f.id).length, f.id).toBeGreaterThanOrEqual(2);
      // Two children never want the same thing, or the choice would be no choice.
      const wants = childrenOf(f.id).map((c) => c.marks);
      expect(new Set(wants).size, f.id).toBe(wants.length);
    }
  });

  it('keeps one form open in the second and the fourth stage to whoever never looked at the book', () => {
    for (const f of FORMS) if (f.stage === 1 || f.stage === 3) expect(childrenOf(f.id).some((c) => c.marks === null), f.id).toBe(true);
  });

  it('gives at most a third of a starter\'s forms a body of their own', () => {
    for (const s of STARTERS) expect(FORMS.filter((f) => f.starter === s && f.body === 'own').length).toBeLessThanOrEqual(5);
    expect(firstOf('snake').id).toBe('hatchling');
  });

  it('uses no Chinese characters in anything a screen shows', () => {
    for (const f of FORMS) for (const [k, v] of Object.entries(f)) if (k !== 'han') expect(String(v)).not.toMatch(/\p{Script=Han}/u);
  });
});

const hide = (...parts: [Mark, number][]): Painted[] => parts.flatMap(([mark, n]) => Array<Painted>(n).fill({ mark }));

describe('marks', () => {
  it('paints what was done most, and leaves a dot for what is pinned if enough of it was done', () => {
    const t = { ...noTally(), fang: 12, shadow: 3, hide: 1 };
    expect(paint(t)).toEqual({ mark: 'fang' });
    expect(paint(t, 'shadow')).toEqual({ mark: 'fang', dot: 'shadow' });
    expect(paint(t, 'hide')).toEqual({ mark: 'fang' });
    expect(paint(t, 'even', { ...noTally(), shadow: 1 }).dot).toBe('shadow');
    expect(paint(noTally(), 'roam', noTally(), 'breath')).toEqual({ mark: 'breath' });
    expect(new Set(EVENTS.map((e) => e.mark)).size).toBe(MARKS.length);
  });

  it('counts dots for an evolution, and never for the coat', () => {
    const marks = Array<Painted>(30).fill({ mark: 'fang', dot: 'roam' });
    expect(marksFit(marks, 'roam', 3)).toBe(true);
    expect(coat(marks).closed).toEqual(['fang']);
    expect(coat(marks).breath).toBe(1);
  });

  it('looks only at the last ones', () => {
    const marks = hide(['fang', 40], ['roam', 8]);
    expect(countMarks(marks, 30).roam).toBe(8);
    expect(marksFit(marks, 'roam', 3)).toBe(true);
    expect(marksFit(marks.slice(0, 47), 'roam', 3)).toBe(false);
    expect(STAGES.map((s) => s.tier)).toEqual([1, 2, 5, 10, 15]);
  });

  it('never leaves anybody at a gate with nothing to become', () => {
    for (const f of FORMS) if (f.stage < 5) for (const m of MARKS) expect(openTo(childrenOf(f.id), hide([m, 150]), f.stage + 1).length, `${f.id} ${m}`).toBeGreaterThan(0);
  });

  it('closes two patterns at most, and stops counting old marks', () => {
    expect(coat(hide(['hide', 150], ['fang', 25], ['shadow', 25])).closed).toEqual(['fang', 'shadow']);
    expect(coat(hide(['fang', 400]))).toEqual(coat(hide(['fang', 200])));
  });
});

describe('the way', () => {
  it('has something for every tier, every starter and every obstacle, in English', () => {
    expect(BEAST_TIERS.length).toBe(20);
    for (const s of STARTERS) {
      expect(CROSSINGS[s].length).toBe(OBSTACLES.length);
      expect(GROWTHS.filter((g) => g.starter === s).map((g) => g.tier)).toEqual([6, 7, 8]);
    }
    expect(JSON.stringify([BEAST_TIERS.map((t) => [t.title, t.brings]), CROSSINGS, GROWTHS, KEPT])).not.toMatch(/\p{Script=Han}/u);
  });
});

describe('the trails', () => {
  const pieces = TRAILS.flatMap((t) => t.pieces);

  it('have three skills, a finisher and a habit each, all with a name of their own', () => {
    for (const t of TRAILS) {
      expect(t.pieces.map((p) => p.slot).sort(), t.id).toEqual(['finisher', 'habit', 'skill', 'skill', 'skill']);
      // One of each kind of gesture at most, or a trail would look like one skill.
      const gestures = t.pieces.filter((p) => p.slot === 'skill').map((p) => p.body);
      expect(new Set(gestures).size, t.id).toBe(3);
    }
    for (const p of [...pieces, ...CROSSED]) {
      if (!('slot' in p)) expect(GESTURES).toContain(p.body);
      else if (p.slot !== 'habit') expect<readonly unknown[]>(p.slot === 'skill' ? GESTURES : POSES).toContain(p.body);
    }
    const titles = [...pieces, ...CROSSED].map((p) => p.title).concat(STARTERS.flatMap((s) => [...OWN[s].skills, OWN[s].finisher]));
    expect(titles.filter((t, i) => titles.indexOf(t) !== i)).toEqual([]);
  });

  it('teach each piece before its twists, and something new to do at every other step at the latest', () => {
    expect(new Set(ORDER.map(String)).size).toBe(10);
    for (const n of [1, 2, 3, 4, 5]) expect(ORDER.findIndex(([p, w]) => p === n && w === 'piece')).toBeLessThan(ORDER.findIndex(([p, w]) => p === n && w === 'twists'));
    ORDER.forEach(([, what], i) => { if (i > 0 && what === 'twists') expect(ORDER[i - 1][1] === 'piece' || i === ORDER.length - 1).toBe(true); });
  });

  it('are half learned by the ending, and the whole climb has a use for every step', () => {
    const steps = (tier: number) => ((tier + 1 - STEPS.fromTier) * 10) / STEPS.everyLevels;
    const all = 4 + TRAILS.length * ORDER.length + CROSSED.length * 2;
    expect(steps(9)).toBe(40);
    expect(all).toBeGreaterThanOrEqual(steps(20));
    expect(all).toBeLessThan(steps(20) + 5);
    // Whoever comes to a new tier always finds more open than they have steps for.
    for (let tier = 2; tier <= 20; tier++) expect(4 + TRAILS.filter((t) => t.tier <= tier).length * 10 + CROSSED.filter((c) => c.tier <= tier).length * 2, `tier ${tier}`).toBeGreaterThan(steps(tier));
  });

  it('cross only where both trails can be finished, and speak English', () => {
    for (const c of CROSSED) for (const id of c.from) expect(TRAILS.find((t) => t.id === id)!.tier).toBeLessThan(c.tier);
    expect(JSON.stringify([TRAILS.map(({ han: _, ...t }) => t), CROSSED, OWN])).not.toMatch(/\p{Script=Han}/u);
  });
});

describe('budgets', () => {
  it('name only forms that exist', () => { for (const id of NAMED) expect(formOf(id), id).toBeDefined(); });

  it('are there for every form', () => expect([...KNOWN].sort()).toEqual(FORMS.map((f) => f.id).sort()));

  // Few and short runs: tools/beasts.ts measures properly. This only catches a number that is far off.
  it('keep every form near the swordsman', () => {
    const man = measure(HUMAN, 40);
    for (const f of FORMS) {
      const m = measure(kitOf(f.starter, f.id), 10);
      const all = Object.keys(man).reduce((n, s) => n * against(m, man, s as keyof typeof man), 1) ** (1 / Object.keys(man).length);
      expect(all, f.id).toBeGreaterThan(0.7);
      expect(all, f.id).toBeLessThan(1.4);
    }
  });
});
