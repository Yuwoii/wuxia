import { describe, expect, it } from 'vitest';
import { childrenOf, firstOf, FORMS, formOf, GATES, GRADES, STARTERS, tierOf } from '../src/beasts/forms';
import { formAttacks, LABELLED, label, skillAttacks } from '../src/beasts/attacks';
import { NAMED } from '../src/beasts/cost';
import { HUMAN, KNOWN, kitOf } from '../src/beasts/kits';
import { coat, EVENTS, type Mark, MARKS, noTally, paint } from '../src/beasts/marks';
import { BEAST_TIERS, CROSSINGS, GROWTHS, KEPT, OBSTACLES } from '../src/beasts/path';
import { LENGTH } from '../src/beasts/snake';
import { HAND, INNER, LESSONS, LIFESTEAL, NATURES, SETS, SKILLS } from '../src/beasts/hand';
import { CROSSED, FORM_SKILLS, GESTURES, ORDER, OWN, POSES, STEPS, TRAILS } from '../src/beasts/trails';
import { against, measure } from '../tools/beasts';

describe('the forms', () => {
  it('have names of their own, and a stage for every gate', () => {
    for (const s of STARTERS) expect([...new Set(FORMS.filter((f) => f.starter === s).map((f) => f.stage))]).toEqual(GATES[s].map((_, i) => i + 1));
    for (const key of ['id', 'title', 'han', 'trait', 'deed', 'rule'] as const) {
      const all = FORMS.filter((f) => f.stage > 1).map((f) => f[key]);
      expect(all.filter((x, i) => all.indexOf(x) !== i), key).toEqual([]);
    }
  });

  it('lead from every form to at least two others, and never to a dead end', () => {
    for (const f of FORMS) {
      for (const p of f.from) expect([formOf(p)?.starter, formOf(p)?.stage], f.id).toEqual([f.starter, f.stage - 1]);
      if (f.stage > 1) expect(f.from.length).toBeGreaterThan(0);
      if (f.stage < GATES[f.starter].length) expect(childrenOf(f.id).length, f.id).toBeGreaterThanOrEqual(2);
    }
  });

  it('keep a common form open after every form, and legends for the last gate', () => {
    for (const f of FORMS) {
      if (f.stage < GATES[f.starter].length) expect(childrenOf(f.id).some((c) => c.grade === 'common'), f.id).toBe(true);
      if (f.grade === 'legend') expect(f.stage).toBe(GATES[f.starter].length);
    }
    // Whoever only ever took common forms still comes to a better one without going back.
    for (const f of FORMS) if (f.starter === 'snake' && f.stage < 7) expect(childrenOf(f.id).concat(childrenOf(f.id).flatMap((c) => childrenOf(c.id))).some((c) => c.grade !== 'common'), f.id).toBe(true);
  });

  it('go in small steps: from the fourth body on a snake deepens a way that it already has, and it is a dragon only at the last gate', () => {
    for (const f of FORMS) if (f.starter === 'snake' && f.stage > 3) for (const p of f.from) expect(f.ways!.some((w) => formOf(p).ways!.includes(w)), `${p} to ${f.id}`).toBe(true);
    expect(tierOf(formOf('dragon'))).toBe(GATES.snake.at(-1));
    expect(LENGTH.length).toBe(GATES.snake.length);
  });

  it('gives at most a third of a starter\'s forms a body of their own', () => {
    for (const s of STARTERS) expect(FORMS.filter((f) => f.starter === s && f.body === 'own').length).toBeLessThanOrEqual(5);
    expect(firstOf('snake').id).toBe('hatchling');
  });

  it('uses no Chinese characters in anything a screen shows', () => {
    for (const f of FORMS) for (const [k, v] of Object.entries(f)) if (k !== 'han') expect(String(v)).not.toMatch(/\p{Script=Han}/u);
  });
});

const hide = (...parts: [Mark, number][]): Mark[] => parts.flatMap(([mark, n]) => Array<Mark>(n).fill(mark));

describe('marks', () => {
  it('paints what was done most', () => {
    expect(paint({ ...noTally(), fang: 12, shadow: 3, hide: 1 })).toBe('fang');
    expect(paint(noTally(), 'breath')).toBe('breath');
    expect(new Set(EVENTS.map((e) => e.mark)).size).toBe(MARKS.length);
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
      expect(GROWTHS.filter((g) => g.starter === s).map((g) => g.tier)).toEqual([4, 6, 8]);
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
    const titles = [...pieces, ...CROSSED].map((p) => p.title).concat(STARTERS.flatMap((s) => [...OWN[s].skills, OWN[s].finisher]), Object.values(FORM_SKILLS).flat().map((k) => k.title));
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

describe('the texts', () => {
  const rules = [...FORMS.flatMap((f) => [f.rule, f.traitRule, f.price, f.deed]), ...[...TRAILS.flatMap((t) => t.pieces), ...CROSSED].flatMap((p) => [p.rule, ...p.twists]), ...STARTERS.flatMap((s) => OWN[s].rules ?? []), ...Object.values(FORM_SKILLS).flat().map((k) => k.rule)];

  // phish, 2026-12-23: "be concise", "measureable things like 2x damage", "same words for similar things like dash". docs/WRITING.md, "Fixed terms".
  it('are short, use digits and keep to the fixed terms', () => {
    for (const r of rules) {
      expect(r.split(' ').length, r).toBeLessThanOrEqual(30);
      expect(r, 'an unfilled number').not.toContain('{');
      expect(r).not.toMatch(/\b(teleport|thrown? back|hurl|fling|numb|stagger|burning|bleeding|tied|topple|lunge|provoke|lure|foes?|metres|seconds|illusions?|invisible|loops?|a (third|quarter|half|little)|briefly|two|three|four|five|six|seven|eight|nine|ten)\b(?! (gestures|deflecting))/i);
    }
  });

  // phish, 2026-12-24: "make sure aoe damage is mentioned aswell and everything properly labeled".
  it('stand beside labels that say whom an attack hits, where and how hard', () => {
    for (const id of LABELLED.forms) expect(formOf(id), id).toBeDefined();
    for (const [form, list] of Object.entries(FORM_SKILLS)) list.forEach((_, i) => (expect(formOf(form)).toBeDefined(), expect(skillAttacks(`${form}${i + 1}`).length, `${form} ${i + 1}`).toBe(1)));
    for (const p of [...TRAILS.flatMap((t) => t.pieces).filter((x) => x.slot === 'finisher'), ...CROSSED]) expect(skillAttacks(p.id).length, p.title).toBe(1);
    for (const a of [...FORMS.flatMap((f) => formAttacks(f.id)), ...LABELLED.skills.flatMap(skillAttacks)]) {
      expect(a.area).not.toBe('');
      expect(a.damage + a.balance > 0, label(a)).toBe(!a.instead);
      if (a.aoe) expect(a.target).toBe('Single target + AoE');
      if (/radius|cone/.test(a.area)) expect(a.target, label(a)).not.toBe('Single target');
    }
    expect(label(formAttacks('third')[0])).toMatch(/^Pounce: Single target \+ AoE, 3 m radius\. Damage [\d.]+x\. AoE damage [\d.]+x\. Balance damage 8x\. AoE balance damage 1\.6x \(with 3 Strokes\)$/);
  });

  it('give a skill about the worth of its qi, and never clearly more', () => {
    for (const p of [...TRAILS.flatMap((t) => t.pieces).filter((x) => x.slot === 'skill'), ...CROSSED]) for (const a of skillAttacks(p.id)) {
      const many = Number(/up to (\d)$|, (\d) carp$/.exec(a.per ?? '')?.slice(1).find(Boolean) ?? 1);
      expect((many * (a.damage + a.balance / 2)) / (2.2 * p.cost!), p.title).toBeLessThan(1.25);
    }
  });
});

describe('budgets', () => {
  it('name only forms that exist', () => { for (const id of NAMED) expect(formOf(id), id).toBeDefined(); });

  it('are there for every form', () => expect([...KNOWN].sort()).toEqual(FORMS.map((f) => f.id).sort()));

  // Few and short runs: tools/beasts.ts measures properly. This only catches a number that is far off.
  it('keep every form near the strength of its grade', () => {
    const man = measure(HUMAN, 40);
    for (const f of FORMS) {
      const m = measure(kitOf(f.starter, f.id), 10);
      const all = Object.keys(man).reduce((n, s) => n * against(m, man, s as keyof typeof man), 1) ** (1 / Object.keys(man).length) / GRADES[f.grade].whole;
      expect(all, f.id).toBeGreaterThan(0.7);
      expect(all, f.id).toBeLessThan(1.4);
    }
  });
});

describe('the snake picks her skills', () => {
  const find = (id: string) => SKILLS.find((k) => k.id === id)!;
  it('from texts that are short and names that stand once', () => {
    for (const r of [...SKILLS.flatMap((k) => [k.rule, k.hint, ...k.twists]), ...INNER.map((a) => a.rule)]) expect(r.split(' ').length, r).toBeLessThanOrEqual(30);
    for (const k of SKILLS) expect(k.hint.length, k.hint).toBeLessThanOrEqual(56);
    expect(new Set(SKILLS.map((k) => k.title)).size).toBe(SKILLS.length);
    expect(new Set(SKILLS.map((k) => k.id)).size).toBe(SKILLS.length);
    expect(JSON.stringify([SKILLS.map(({ han: _, ...k }) => k), NATURES, LESSONS])).not.toMatch(/\p{Script=Han}/u);
  });
  // phish, 2026-12-25: "maybe a few skills with lifesteal or snakes that have it".
  it('and few of them steal life, with the share in the text', () => {
    const shares = Object.entries(LIFESTEAL.skills);
    expect(shares.length).toBeLessThanOrEqual(3);
    for (const [id, share] of shares) for (const text of [find(id).rule, find(id).hint]) expect(text).toContain(`Lifesteal ${share * 100}%`);
    for (const k of SKILLS) if (!LIFESTEAL.skills[k.id]) expect(k.rule).not.toContain('Lifesteal');
    for (const b of LIFESTEAL.bodies.of) expect(formOf(b), b).toBeDefined();
  });
  it('with one Breath for every nature and every body of the story', () => {
    for (const [id, n] of Object.entries(NATURES)) { expect(find(n.breath)).toMatchObject({ group: 'breath', of: id }); for (const b of n.bodies) if (b !== 'hatchling') expect(formOf(b), b).toBeDefined(); }
    expect(SKILLS.filter((k) => k.group === 'breath').length).toBe(Object.keys(NATURES).length);
    const all = Object.values(NATURES).flatMap((n) => n.bodies);
    expect(new Set(all).size).toBe(all.length);
  });
  it('with as much for a close fighter as for a caster', () => {
    const standard = SKILLS.filter((k) => k.group === 'standard');
    // The Breath is the fourth spell that everybody has.
    expect(standard.filter((k) => k.kind === 'martial').length).toBe(standard.filter((k) => k.kind === 'spell').length + 1);
    const early = SKILLS.filter((k) => k.level && k.level <= 7 && k.group === 'standard');
    for (const kind of ['spell', 'martial']) expect(early.some((k) => k.kind === kind), kind).toBe(true);
    for (const body of ['blackpython', 'whitepython', 'shadowsnake']) for (const kind of ['spell', 'martial']) expect(SKILLS.some((k) => k.group === 'special' && k.of === body && k.kind === kind), `${body} ${kind}`).toBe(true);
  });
  it('in hands that follow the rule: three skills, one Breath at most, one finisher', () => {
    for (const x of SETS) {
      expect(new Set(x.skills).size).toBe(HAND.skills);
      expect(x.skills.filter((id) => find(id).group === 'breath').length).toBeLessThanOrEqual(HAND.breathsAtOnce);
      for (const id of x.skills) expect(find(id).group, id).not.toBe('finisher');
      expect(find(x.finisher).group).toBe('finisher');
      const kinds = x.skills.map((id) => find(id).kind);
      if (x.art === 'pill') expect(kinds, x.body).not.toContain('martial');
      if (x.art === 'sinew') expect(kinds, x.body).not.toContain('spell');
      if (x.art === 'circuit') expect(new Set(kinds).size, x.body).toBe(2);
    }
  });
});
