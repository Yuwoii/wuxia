import { describe, expect, it } from 'vitest';
import { childrenOf, firstOf, FORMS, formOf, STARTERS } from '../src/beasts/forms';
import { HUMAN, KNOWN, kitOf } from '../src/beasts/kits';
import { coat, countMarks, type Mark, markOf, MARKS, marksFit, noTally, openTo, STAGES } from '../src/beasts/marks';
import { BEAST_TIERS, CROSSINGS, GROWTHS, KEPT, OBSTACLES } from '../src/beasts/path';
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

describe('marks', () => {
  it('paints what was done most, or what is aimed for if enough of it was done', () => {
    const t = { ...noTally(), fang: 12, shadow: 3, hide: 1 };
    expect(markOf(t)).toBe('fang');
    expect(markOf(t, 'shadow')).toBe('shadow');
    expect(markOf(t, 'hide')).toBe('fang');
    expect(markOf(t, 'even', { ...noTally(), fang: 4 })).toBe('shadow');
  });

  it('looks only at the last ones', () => {
    const marks: Mark[] = [...Array(40).fill('fang'), ...Array(8).fill('roam')];
    expect(countMarks(marks, 30).roam).toBe(8);
    expect(marksFit(marks, 'roam', 3)).toBe(true);
    expect(marksFit(marks.slice(0, 47), 'roam', 3)).toBe(false);
    expect(STAGES.map((s) => s.tier)).toEqual([1, 2, 5, 10, 15]);
  });

  it('never leaves anybody at a gate with nothing to become', () => {
    for (const f of FORMS) if (f.stage < 5) for (const m of MARKS) expect(openTo(childrenOf(f.id), Array(150).fill(m), f.stage + 1).length, `${f.id} ${m}`).toBeGreaterThan(0);
  });

  it('closes two patterns at most, and gives no more for one kind than another build could answer', () => {
    const marks: Mark[] = [...Array(150).fill('hide'), ...Array(25).fill('fang'), ...Array(25).fill('shadow')];
    expect(coat(marks).closed).toEqual(['fang', 'shadow']);
    expect(coat(Array(200).fill('fang')).blow / coat(Array(200).fill('hide')).blow).toBeCloseTo(1.3, 6);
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

describe('budgets', () => {
  it('are there for every form', () => expect([...KNOWN].sort()).toEqual(FORMS.map((f) => f.id).sort()));

  // Few and short runs: tools/beasts.ts measures properly. This only catches a number that is far off.
  it('keep every form near the swordsman', () => {
    const man = measure(HUMAN, 40);
    for (const f of FORMS) {
      const m = measure(kitOf(f.starter, f.id), 12);
      const all = Object.keys(man).reduce((n, s) => n * against(m, man, s as keyof typeof man), 1) ** (1 / Object.keys(man).length);
      expect(all, f.id).toBeGreaterThan(0.7);
      expect(all, f.id).toBeLessThan(1.4);
    }
  });
});
